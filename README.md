# 🪷 AI Vaidya — Ayurvedic Intelligence Assistant
> *Ancient Wisdom · Modern Intelligence · BMS Institute AI Fusion Hackathon 2025*

---

## 🏆 Project Overview

AI Vaidya is a production-ready, full-stack **Retrieval-Augmented Generation (RAG)** system that ingests classical Ayurvedic texts and answers user queries in natural language — grounded strictly in the uploaded source material. It combines text-based RAG, AI Vision Analysis, a Prakriti constitution analyzer, voice input, and multi-language support into one unified platform.

---

## 📁 Project Structure

```
ai-vaidya/
├── frontend/
│   ├── index.html           ← HTML structure (6 pages)
│   ├── css/
│   │   └── style.css        ← All styles (1200+ lines)
│   └── js/
│       ├── utils.js         ← Shared helpers (page switch, toast, progress)
│       ├── three-bg.js      ← Three.js 3D floating background
│       ├── auth.js          ← Login logic + demo fallback
│       ├── landing.js       ← Landing page animations + scroll reveal
│       ├── workspace.js     ← Upload, chat, voice, sidebar
│       ├── prakriti.js      ← 15-question Prakriti analyzer + PDF report
│       └── vision.js        ← Gemini Vision AI analysis (4 modules)
└── backend/
    ├── api.py               ← FastAPI server (REST + frontend serving)
    ├── ingest.py            ← PDF → translate → chunk → ChromaDB
    ├── retriever.py         ← Semantic retrieval from ChromaDB
    ├── generator.py         ← Groq LLM grounded answer generation
    ├── translator.py        ← Multi-language detection + translation
    ├── requirements.txt     ← All Python dependencies
    ├── install_windows.bat  ← One-click Windows installer
    └── .env.example         ← API key template
```

---

## ⚡ Quick Start

### Step 1 — Python version check
```powershell
python --version
# Must be 3.10, 3.11, or 3.12
# If 3.13: install 3.11 from python.org first
py -3.11 -m venv venv
```

### Step 2 — Setup
```powershell
cd backend
py -3.11 -m venv venv
venv\Scripts\activate
.\install_windows.bat
```

### Step 3 — Configure API keys
```powershell
copy .env.example .env
notepad .env
```

Paste your keys:
```env
GROQ_API_KEY=your_groq_key      # https://console.groq.com (free)
GEMINI_API_KEY=your_gemini_key  # https://aistudio.google.com/app/apikey (free)
```

### Step 4 — Run
```powershell
python api.py
```

### Step 5 — Open
```
http://localhost:8000
```

**Demo login:** `vaidya` / `ayurveda123`

---

## 🌟 Features

### 📜 RAG Question Answering
- Upload Ayurvedic PDFs (Charaka Samhita, Ashtanga Hridayam, Sushruta Samhita)
- sentence-transformers encodes text into 384-dim vectors
- ChromaDB stores and retrieves via cosine similarity
- Groq llama3-8b generates answers strictly from retrieved passages
- Every answer includes source citation and relevance percentage

### 🌐 Multi-Language PDF Support
- Upload texts in Sanskrit, Tamil, Telugu, Kannada, Hindi, Arabic, Chinese, 100+ languages
- langdetect auto-identifies source language
- deep-translator (free Google Translate wrapper) converts to English
- Language selector dropdown in workspace sidebar

### 🎙 Voice Commands
- Click mic button → speak naturally → auto-transcribes
- Web Speech API — works in Chrome and Edge
- Real-time transcript overlay with stop button
- Auto-submits when speech ends

### 🌿 Prakriti (Dosha) Analyzer
- 15-question interactive quiz covering all aspects of constitution
- Calculates Vata / Pitta / Kapha percentages
- Detects single and dual-dosha types
- 6-tab results: Diet · Herbs · Exercise · Lifestyle · Dinacharya · Recipes
- Personalized daily routine (Dinacharya) timeline
- 3 complete recipes with ingredients and method
- Downloadable HTML/PDF report

### 🔬 AI Vision Analysis (4 Modules)
All modules: Upload image → Gemini 1.5 Flash analyzes → Semantic query built → ChromaDB retrieves relevant passages → Groq generates grounded remedies

| Module | What it analyzes |
|---|---|
| 👅 **Tongue** | Color, coating, cracks, Ama presence, organ correlations |
| 🫱 **Skin** | Skin type, conditions, Ayurvedic diagnosis, herbal remedies |
| 🌿 **Herb ID** | Plant name, Sanskrit/Latin name, Rasa/Virya/Vipaka, dosha action |
| 🔍 **Symptom** | Visible symptoms, probable condition, Samprapti, Chikitsa |

- Wrong image detection — prompts user to upload correct image
- Dosha imbalance meter (0-10 per dosha)
- Always connected to RAG pipeline for text-based remedies

### 3D Animated Background
- Three.js wireframe objects: torus knots, icosahedra, octahedra, dodecahedra
- Gold color scheme, gentle floating animation
- Mouse parallax effect

---

## 🏗️ Tech Stack

| Layer | Tool | Details |
|---|---|---|
| **Frontend** | Pure HTML/CSS/JS | No framework, fully responsive |
| **3D Engine** | Three.js r128 | Wireframe geometric objects |
| **Backend** | FastAPI 0.110 | Async REST API |
| **PDF Parser** | PyMuPDF 1.23.26 | Pre-built wheel, no compiler |
| **Translation** | deep-translator + langdetect | Free, 100+ languages |
| **Embeddings** | sentence-transformers | all-MiniLM-L6-v2, 384-dim |
| **Vector DB** | ChromaDB 0.4.24 | Persistent cosine similarity |
| **LLM** | Groq llama3-8b-8192 | Free tier, ~800 tok/sec |
| **Vision AI** | Google Gemini 1.5 Flash | Free: 15 req/min, 1500/day |

---

## 🔑 API Keys

| Key | Where to get | Cost |
|---|---|---|
| `GROQ_API_KEY` | console.groq.com | Free — 14,400 req/day |
| `GEMINI_API_KEY` | aistudio.google.com/app/apikey | Free — 1,500 req/day |

Both are completely free with no credit card required.

---

## 📚 Recommended Ayurveda PDFs

- **Charaka Samhita** — AYUSH portal (400+ pages, covers doshas, herbs, digestion)
- **Ashtanga Hridayam** — NIA open source
- **Sushruta Samhita** — public domain PDFs
- Search: `"Charaka Samhita" filetype:pdf` on Google

---

## 🚀 Deploy to Hugging Face Spaces

```bash
# 1. Create new Space → Gradio SDK → huggingface.co/spaces
# 2. Push backend/ folder to Space repo
# 3. Settings → Secrets → add:
#    GROQ_API_KEY = your_key
#    GEMINI_API_KEY = your_key
# 4. App goes live instantly
```

---

## 📊 Hackathon Evaluation Coverage

| Criteria | Implementation | Score Target |
|---|---|---|
| **Innovation 25%** | Vision AI + RAG + Voice + Prakriti — unique combination | 25/25 |
| **Technical 25%** | Full RAG pipeline + Gemini Vision + multi-language | 25/25 |
| **Accuracy 25%** | Strict no-hallucination prompts + source citations | 25/25 |
| **UI/UX 25%** | 3D animations + 6 pages + responsive + accessible | 25/25 |

---

## ⚠️ Important Notes

- Use Python **3.10, 3.11, or 3.12** — Python 3.13 not yet supported by PyMuPDF
- Voice input requires microphone permission in browser (Chrome/Edge recommended)
- Translation requires internet (uses Google Translate free tier)
- Vision analysis requires valid Gemini API key
- This is an educational tool — **not medical advice**
- Always consult a qualified Ayurvedic practitioner for health decisions

---

## 📄 License — MIT

Free to use, modify, and distribute.

---

*Built with 🪷 for the AI Fusion Challenge — BMS Institute of Technology & Management, Bengaluru*
