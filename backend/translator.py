"""
backend/translator.py
Detects language and translates non-English text to English
Uses deep-translator (free, no API key needed) + langdetect
"""
import logging
logger = logging.getLogger(__name__)

try:
    from deep_translator import GoogleTranslator
    from langdetect import detect, DetectorFactory
    DetectorFactory.seed = 42
    TRANSLATION_AVAILABLE = True
    logger.info("Translation libraries loaded ✓")
except ImportError:
    TRANSLATION_AVAILABLE = False
    logger.warning("deep-translator / langdetect not installed. Translation disabled.")

LANG_NAMES = {
    "sa": "Sanskrit", "ta": "Tamil", "te": "Telugu", "kn": "Kannada",
    "hi": "Hindi", "mr": "Marathi", "gu": "Gujarati", "ml": "Malayalam",
    "bn": "Bengali", "ar": "Arabic", "zh-cn": "Chinese", "zh-tw": "Chinese",
    "fr": "French", "de": "German", "es": "Spanish", "ja": "Japanese",
    "ko": "Korean", "ru": "Russian", "en": "English",
}

def detect_language(text: str) -> str:
    """Detect language code of text. Returns 'en' if detection fails."""
    if not TRANSLATION_AVAILABLE:
        return "en"
    try:
        sample = text[:2000]
        lang = detect(sample)
        return lang
    except Exception:
        return "en"

def translate_to_english(text: str, source_lang: str = "auto") -> tuple[str, str, bool]:
    """
    Translate text to English.
    Returns: (translated_text, detected_lang, was_translated)
    """
    if not TRANSLATION_AVAILABLE:
        return text, "en", False

    # Detect language if auto
    detected = detect_language(text) if source_lang == "auto" else source_lang
    if detected in ("en", "english"):
        return text, "en", False

    logger.info(f"Translating from {detected} to English ({len(text):,} chars)...")

    try:
        # Translate in chunks (GoogleTranslator has a 5000 char limit per call)
        CHUNK = 4500
        chunks = [text[i:i+CHUNK] for i in range(0, len(text), CHUNK)]
        translated_chunks = []
        for chunk in chunks:
            translated = GoogleTranslator(source=detected, target='en').translate(chunk)
            translated_chunks.append(translated or chunk)
        result = " ".join(translated_chunks)
        lang_name = LANG_NAMES.get(detected, detected.upper())
        logger.info(f"Translation complete: {detected} → English")
        return result, lang_name, True
    except Exception as e:
        logger.warning(f"Translation failed: {e}. Using original text.")
        return text, detected, False
