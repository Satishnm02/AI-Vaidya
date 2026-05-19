@echo off
echo ============================================
echo  AI Vaidya v2 - Windows Setup
echo ============================================
echo.
python -m pip install --upgrade pip
echo.
echo [1/5] Installing PyMuPDF (pre-built wheel)...
pip install PyMuPDF==1.23.26 --only-binary=:all:
echo.
echo [2/5] Installing PyTorch CPU-only...
pip install torch==2.2.2 --index-url https://download.pytorch.org/whl/cpu
echo.
echo [3/5] Installing core backend...
pip install fastapi==0.110.0 "uvicorn[standard]==0.29.0" groq==0.5.0 python-dotenv==1.0.1 python-multipart==0.0.9 pydantic==2.7.0 numpy==1.26.4 aiofiles==23.2.1
echo.
echo [4/5] Installing AI/ML libraries...
pip install sentence-transformers==2.7.0 chromadb==0.4.24
echo.
echo [5/5] Installing translation libraries...
pip install deep-translator==1.11.4 langdetect==1.0.9
echo.
echo ============================================
echo  Setup complete!
echo.
echo  Next steps:
echo  1. copy .env.example .env
echo  2. Open .env and paste your GROQ_API_KEY
echo     (Get free key at: https://console.groq.com)
echo  3. python api.py
echo  4. Open http://localhost:8000
echo ============================================
pause
