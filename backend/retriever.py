"""backend/retriever.py — semantic retrieval from ChromaDB"""
from ingest import get_embedder, get_collection
import logging
logger = logging.getLogger(__name__)

def retrieve(query: str, k: int = 4) -> list[dict]:
    embedder   = get_embedder()
    collection = get_collection()
    if collection.count() == 0:
        return []
    vec = embedder.encode([query]).tolist()
    res = collection.query(
        query_embeddings=vec,
        n_results=min(k, collection.count()),
        include=["documents", "metadatas", "distances"]
    )
    return [
        {
            "text":        d,
            "source":      m.get("source", "Unknown"),
            "chunk_index": m.get("chunk_index", -1),
            "score":       round(1 - dist, 4),
            "translated":  m.get("translated", "False") == "True",
        }
        for d, m, dist in zip(
            res["documents"][0],
            res["metadatas"][0],
            res["distances"][0]
        )
    ]

def format_context(chunks: list[dict]) -> str:
    parts = []
    for i, c in enumerate(chunks, 1):
        parts.append(
            f"[Passage {i} | Source: {c['source']} | Relevance: {c['score']:.2f}]\n{c['text']}"
        )
    return "\n\n---\n\n".join(parts)
