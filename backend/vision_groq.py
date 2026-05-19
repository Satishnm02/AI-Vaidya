"""
backend/vision_groq.py
Image analysis using Groq vision model
Same API key as text — no new key needed
"""
import os, base64, logging
from groq import Groq
from dotenv import load_dotenv
load_dotenv()

logger = logging.getLogger(__name__)

VISION_MODEL = "meta-llama/llama-4-scout-17b-16e-instruct"

_client = None
def get_client():
    global _client
    if _client is None:
        _client = Groq(api_key=os.getenv("GROQ_API_KEY"))
    return _client

def analyze_image(base64_image: str, prompt: str) -> str:
    """Send image + prompt to Groq vision model"""
    try:
        resp = get_client().chat.completions.create(
            model=VISION_MODEL,
            max_tokens=2048,
            temperature=0.1,
            messages=[{
                "role": "user",
                "content": [
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": f"data:image/jpeg;base64,{base64_image}"
                        }
                    },
                    {
                        "type": "text",
                        "text": prompt
                    }
                ]
            }]
        )
        return resp.choices[0].message.content.strip()
    except Exception as e:
        logger.error(f"Groq vision error: {e}")
        raise Exception(str(e))