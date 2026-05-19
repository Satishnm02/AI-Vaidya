"""
backend/ingest.py
PDF/TXT extraction → optional translation → chunking → embeddings → ChromaDB
"""
import fitz
import chromadb
from chromadb.config import Settings
from sentence_transformers import SentenceTransformer
from pathlib import Path
import hashlib, re, logging
from translator import translate_to_english

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

CHROMA_PATH   = "./chroma_db"
COLLECTION    = "ayurveda_knowledge"
EMBED_MODEL   = "sentence-transformers/all-MiniLM-L6-v2"
CHUNK_SIZE    = 500
CHUNK_OVERLAP = 100

_embedder   = None
_collection = None

def get_embedder():
    global _embedder
    if _embedder is None:
        logger.info("Loading sentence-transformers model…")
        _embedder = SentenceTransformer(EMBED_MODEL)
        logger.info("Embedder ready ✓")
    return _embedder

def get_collection():
    global _collection
    if _collection is None:
        client = chromadb.PersistentClient(
            path=CHROMA_PATH,
            settings=Settings(anonymized_telemetry=False)
        )
        _collection = client.get_or_create_collection(
            name=COLLECTION,
            metadata={"hnsw:space": "cosine"}
        )
    return _collection

def extract_text(file_path: str) -> str:
    ext = Path(file_path).suffix.lower()
    if ext == ".pdf":
        doc = fitz.open(file_path)
        pages = []
        for i, page in enumerate(doc):
            txt = page.get_text("text").strip()
            if txt:
                pages.append(f"[Page {i+1}]\n{txt}")
        doc.close()
        return "\n\n".join(pages)
    else:
        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            return f.read()

def clean_text(text: str) -> str:
    text = re.sub(r'\n{3,}', '\n\n', text)
    text = re.sub(r'[ \t]{2,}', ' ', text)
    return text.strip()

def chunk_text(text: str):
    words = text.split()
    chunks, i = [], 0
    while i < len(words):
        chunk = " ".join(words[i:i+CHUNK_SIZE])
        if len(chunk.strip()) > 60:
            chunks.append(chunk)
        i += CHUNK_SIZE - CHUNK_OVERLAP
    return chunks

def ingest_file(file_path: str, source_name: str = None, source_lang: str = "auto") -> dict:
    source_name = source_name or Path(file_path).name

    # 1. Extract
    raw = extract_text(file_path)
    clean = clean_text(raw)
    if len(clean) < 200:
        raise ValueError("Document appears empty or has no extractable text.")

    # 2. Translate if needed
    translated_text, detected_lang, was_translated = translate_to_english(clean, source_lang)
    final_text = translated_text if was_translated else clean

    # 3. Chunk
    chunks = chunk_text(final_text)

    # 4. Embed
    embedder = get_embedder()
    logger.info(f"Embedding {len(chunks)} chunks…")
    embeddings = embedder.encode(chunks, show_progress_bar=True, batch_size=32).tolist()

    # 5. Store in ChromaDB
    collection = get_collection()
    ids, metas = [], []
    for idx, chunk in enumerate(chunks):
        uid = hashlib.md5(f"{source_name}_{idx}_{chunk[:40]}".encode()).hexdigest()
        ids.append(uid)
        metas.append({
            "source": source_name,
            "chunk_index": idx,
            "translated": str(was_translated),
            "detected_lang": detected_lang
        })

    for start in range(0, len(chunks), 500):
        collection.upsert(
            ids=ids[start:start+500],
            documents=chunks[start:start+500],
            embeddings=embeddings[start:start+500],
            metadatas=metas[start:start+500],
        )

    logger.info(f"Stored {len(chunks)} chunks ✓")
    return {
        "source":        source_name,
        "pages":         raw.count("[Page "),
        "chunks":        len(chunks),
        "characters":    len(clean),
        "translated":    was_translated,
        "detected_lang": detected_lang,
    }
