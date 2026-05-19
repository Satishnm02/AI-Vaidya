"""
backend/api.py — AI Vaidya Final
FastAPI server — serves frontend correctly + all REST endpoints
"""
import os, shutil, logging
from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, HTMLResponse
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

from ingest    import ingest_file, get_collection
from retriever import retrieve, format_context
from generator import generate_answer

app = FastAPI(title="AI Vaidya API", version="3.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Frontend path ──────────────────────────────────────────────
FRONTEND = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend"))
logger.info(f"Serving frontend from: {FRONTEND}")

# ── Serve index.html at root ───────────────────────────────────
@app.get("/", response_class=HTMLResponse)
def root():
    idx = os.path.join(FRONTEND, "index.html")
    if os.path.exists(idx):
        with open(idx, "r", encoding="utf-8") as f:
            return HTMLResponse(content=f.read())
    return HTMLResponse(content="<h1>Frontend not found</h1>", status_code=404)

# ── Serve CSS files ────────────────────────────────────────────
@app.get("/css/{filename}")
def serve_css(filename: str):
    path = os.path.join(FRONTEND, "css", filename)
    if os.path.exists(path):
        return FileResponse(path, media_type="text/css")
    raise HTTPException(404, f"CSS file not found: {filename}")

# ── Serve JS files ─────────────────────────────────────────────
@app.get("/js/{filename}")
def serve_js(filename: str):
    path = os.path.join(FRONTEND, "js", filename)
    if os.path.exists(path):
        return FileResponse(path, media_type="application/javascript")
    raise HTTPException(404, f"JS file not found: {filename}")

# ── Serve any other static file ────────────────────────────────
@app.get("/assets/{filepath:path}")
def serve_assets(filepath: str):
    path = os.path.join(FRONTEND, filepath)
    if os.path.exists(path):
        return FileResponse(path)
    raise HTTPException(404, f"File not found: {filepath}")

# ── Auth ───────────────────────────────────────────────────────
class LoginReq(BaseModel):
    username: str
    password: str

DEMO_USERS = {
    "vaidya": "ayurveda123",
    "demo":   "demo123",
    "admin":  "admin123",
}

@app.post("/api/login")
def login(req: LoginReq):
    if req.username in DEMO_USERS and DEMO_USERS[req.username] == req.password:
        return {"success": True, "username": req.username}
    raise HTTPException(status_code=401, detail="Invalid credentials")

# ── Config ─────────────────────────────────────────────────────
@app.get("/api/config")
def get_config():
    return {
        "gemini_api_key": os.getenv("GEMINI_API_KEY", ""),
        "version": "3.0.0",
    }

# ── Upload ─────────────────────────────────────────────────────
@app.post("/api/upload")
async def upload(
    file: UploadFile = File(...),
    source_lang: str  = Form("auto"),
):
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in [".pdf", ".txt"]:
        raise HTTPException(400, "Only PDF and TXT files are supported")
    tmp = f"/tmp/aivaidya_{file.filename}"
    try:
        with open(tmp, "wb") as f:
            shutil.copyfileobj(file.file, f)
        result = ingest_file(tmp, source_name=file.filename, source_lang=source_lang)
        return {"success": True, **result}
    except Exception as e:
        logger.error(f"Upload error: {e}")
        raise HTTPException(500, str(e))
    finally:
        if os.path.exists(tmp):
            os.remove(tmp)

# ── Query ──────────────────────────────────────────────────────
class QueryReq(BaseModel):
    question: str

@app.post("/api/query")
def query(req: QueryReq):
    if not req.question.strip():
        raise HTTPException(400, "Question cannot be empty")
    collection = get_collection()
    has_pdf    = collection.count() > 0
    chunks     = retrieve(req.question, k=4) if has_pdf else []
    context    = format_context(chunks) if chunks else ""
    answer     = generate_answer(req.question, context, has_pdf=has_pdf)
    return {
        "answer":      answer,
        "has_pdf":     has_pdf,
        "chunks_used": len(chunks),
        "top_source":  chunks[0]["source"]  if chunks else None,
        "relevance":   chunks[0]["score"]   if chunks else None,
        "translated":  chunks[0].get("translated", False) if chunks else False,
    }

# ── Status ─────────────────────────────────────────────────────
@app.get("/api/status")
def status():
    try:
        coll = get_collection()
        return {"ready": coll.count() > 0, "chunks": coll.count()}
    except Exception:
        return {"ready": False, "chunks": 0}

# ── Health ─────────────────────────────────────────────────────
@app.get("/api/health")
def health():
    return {"status": "ok", "version": "3.0.0"}

# ── Run ────────────────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    logger.info(f"🪷 AI Vaidya API starting on http://0.0.0.0:{port}")
    uvicorn.run("api:app", host="0.0.0.0", port=port, reload=False)

# ── Vision Analysis (Groq Vision) ─────────────────────────────
from vision_groq import analyze_image as groq_vision

class VisionReq(BaseModel):
    image:  str   # base64 encoded
    prompt: str
    module: str

@app.post("/api/vision")
def vision(req: VisionReq):
    """Analyze image using Groq vision model — no Gemini needed"""
    if not req.image or not req.prompt:
        raise HTTPException(400, "Image and prompt are required")
    try:
        result = groq_vision(req.image, req.prompt)
        return {"success": True, "result": result}
    except Exception as e:
        logger.error(f"Vision error: {e}")
        raise HTTPException(500, str(e))