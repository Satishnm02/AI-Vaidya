"""backend/generator.py — Groq LLM grounded answer generation"""
import os, logging
from groq import Groq
from dotenv import load_dotenv
load_dotenv()
logger = logging.getLogger(__name__)

_client = None
def get_client():
    global _client
    if _client is None:
        key = os.getenv("GROQ_API_KEY")
        if not key:
            raise ValueError("GROQ_API_KEY not set in .env")
        _client = Groq(api_key=key)
    return _client

SYSTEM_WITH_PDF = """You are AI Vaidya, a deeply learned Ayurvedic scholar and healer with mastery of classical texts.

STRICT RULES:
- Answer ONLY from the provided Ayurvedic text passages below.
- If context is insufficient, say clearly: "The uploaded texts do not contain enough information on this topic. Please upload additional Ayurvedic references."
- NEVER hallucinate or fabricate facts.
- Use Sanskrit terminology with English translations in parentheses where relevant.
- Speak with warmth, scholarly depth, and precision — like a knowledgeable Vaidya.
- Structure answers clearly with paragraphs.
- End EVERY answer with:
  📖 Source Reference: "[exact quote from passage]" — [Source name]"""

SYSTEM_GENERAL = """You are AI Vaidya, a wise Ayurvedic scholar with deep knowledge of classical Ayurveda.
Answer thoughtfully from your Ayurvedic knowledge. Use Sanskrit terminology with English translations.
At the end, gently suggest uploading an Ayurvedic PDF for source-cited, grounded answers."""

def generate_answer(query: str, context: str, has_pdf: bool = True) -> str:
    if has_pdf and context:
        system  = SYSTEM_WITH_PDF
        content = f"Ayurvedic Text Passages:\n{context}\n\n---\n\nQuestion: {query}\n\nAnswer strictly from the passages above."
    else:
        system  = SYSTEM_GENERAL
        content = f"Question about Ayurveda: {query}"
    try:
        resp = get_client().chat.completions.create(
            model="llama-3.1-8b-instant",
            max_tokens=1024,
            temperature=0.3,
            messages=[
                {"role": "system", "content": system},
                {"role": "user",   "content": content},
            ]
        )
        return resp.choices[0].message.content.strip()
    except Exception as e:
        logger.error(f"Groq error: {e}")
        return f"⚠️ Error generating answer: {str(e)}"