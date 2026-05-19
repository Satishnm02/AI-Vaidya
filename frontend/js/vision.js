/* ═══════════════════════════════════════════
   js/vision.js  —  AI Vaidya Final
   AI Vision Analysis — 4 Modules
   Gemini key loaded from backend .env
   Pipeline: Image → Gemini → RAG → Answer
═══════════════════════════════════════════ */

/* ── Vision uses Groq backend — no Gemini key needed ── */
let geminiApiKey = 'groq-backend'; // kept for UI compatibility

async function loadGeminiKey() {
  // Groq vision runs on backend — no key needed in frontend
  geminiApiKey = 'groq-backend';
}

/* ── Module Definitions ─────────────────── */
const VISION_MODULES = {
  tongue: {
    id: 'tongue', icon: '👅', color: '#e8834a', colorDark: '#b85f2a',
    colorBg: 'rgba(232,131,74,0.1)', colorBorder: 'rgba(232,131,74,0.35)',
    title: 'Tongue Analysis',
    subtitle: 'Jihva Pariksha — Identify Ayurvedic imbalances from tongue patterns',
    uploadTitle: 'Upload a clear tongue photo',
    uploadHint: 'Stick tongue out fully · Good lighting · Straight-on angle · No food 30 min before',
    wrongImageMsg: 'Please upload a clear photo of your tongue (mouth open, tongue extended).',
    tips: [
      'Use natural daylight or bright white light',
      'Extend tongue fully and keep it relaxed',
      'Take photo straight-on, not at an angle',
      'Avoid eating or drinking 30 minutes before',
      'Morning photo gives most accurate results',
    ],
    prompt: `You are an expert Ayurvedic physician with mastery of Jihva Pariksha (tongue diagnosis).
Analyze this tongue image with clinical precision.

IMPORTANT: If the image does NOT show a human tongue clearly, respond with:
{"error": "No tongue visible. Please upload a clear photo of your tongue with mouth open."}

If tongue is visible, examine:
1. COLOR: Overall color (pale, pink, red, purple, yellow, dark, bluish)
2. COATING: Thickness, color (white/yellow/gray/brown), distribution (full/partial/none)
3. TEXTURE: Cracks, fissures, scalloped edges, bumps, papillae condition
4. MOISTURE: Dry, moist, or excessively wet/glossy
5. SIZE & SHAPE: Swollen, thin, trembling, deviated, pointed

Provide:
- DOSHA IMBALANCE scores (0-10 each, 10=severe)
- AMA PRESENCE (toxin accumulation) from coating
- ORGAN CORRELATIONS (Ayurvedic tongue zone mapping)
- AYURVEDIC FINDINGS: Full clinical interpretation
- SEARCH QUERY: 5-7 specific Ayurvedic medical terms for text retrieval

Respond ONLY as valid JSON:
{
  "error": null,
  "observations": {
    "color": "string",
    "coating": "string",
    "texture": "string",
    "moisture": "string",
    "shape": "string"
  },
  "doshaImbalance": { "vata": 0, "pitta": 0, "kapha": 0, "dominant": "vata|pitta|kapha" },
  "amaPresence": "none|mild|moderate|significant",
  "organCorrelations": ["string"],
  "severity": "mild|moderate|significant",
  "ayurvedicFindings": "string",
  "remedies": ["string"],
  "searchQuery": "string",
  "disclaimer": "string"
}`,
  },

  skin: {
    id: 'skin', icon: '🫱', color: '#c8862a', colorDark: '#8b5e1a',
    colorBg: 'rgba(200,134,42,0.1)', colorBorder: 'rgba(200,134,42,0.35)',
    title: 'Skin Analysis',
    subtitle: 'Twak Pariksha — Detect skin conditions and get herbal remedies',
    uploadTitle: 'Upload a photo of the affected skin area',
    uploadHint: 'Natural light · 6-8 inches from skin · Clean skin without makeup · Focus on affected area',
    wrongImageMsg: 'Please upload a clear photo of the skin area you want analyzed.',
    tips: [
      'Use natural or bright white light',
      'Hold camera 6-8 inches from skin',
      'Clean skin without makeup for accuracy',
      'Focus clearly on the area of concern',
      'Include surrounding area for context',
    ],
    prompt: `You are an expert Ayurvedic dermatologist specializing in Twak Pariksha (skin examination).
Analyze this skin image with clinical precision.

IMPORTANT: If the image does NOT clearly show human skin, respond with:
{"error": "No skin visible. Please upload a clear photo of the skin area you want analyzed."}

If skin is visible, examine:
1. SKIN TYPE: Dry/rough (Vata), oily/inflamed (Pitta), or thick/moist (Kapha)
2. VISIBLE CONDITIONS: Acne, rashes, redness, inflammation, dryness, patches, lesions, discoloration
3. TEXTURE: Smoothness, roughness, pore size, fine lines
4. COLOR & TONE: Unusual coloration, uneven tone, redness patterns
5. MOISTURE: Dry, normal, oily, or combination

Provide clinical Ayurvedic assessment with specific herbal recommendations.

Respond ONLY as valid JSON:
{
  "error": null,
  "observations": {
    "skinType": "string",
    "visibleConditions": ["string"],
    "texture": "string",
    "colorTone": "string",
    "moistureLevel": "string"
  },
  "doshaImbalance": { "vata": 0, "pitta": 0, "kapha": 0, "dominant": "vata|pitta|kapha" },
  "ayurvedicCondition": "string",
  "severity": "mild|moderate|significant",
  "immediateHerbs": ["string"],
  "externalRemedies": ["string"],
  "ayurvedicFindings": "string",
  "searchQuery": "string",
  "disclaimer": "string"
}`,
  },

  herb: {
    id: 'herb', icon: '🌿', color: '#6a9e3f', colorDark: '#3d6020',
    colorBg: 'rgba(106,158,63,0.1)', colorBorder: 'rgba(106,158,63,0.35)',
    title: 'Herb Identification',
    subtitle: 'Dravyaguna — Identify medicinal plants and their Ayurvedic properties',
    uploadTitle: 'Upload a photo of the plant or herb',
    uploadHint: 'Full leaf in frame · Both sides if possible · Include flowers/fruits · Natural daylight',
    wrongImageMsg: 'Please upload a clear photo of a plant, leaf, herb, or flower for identification.',
    tips: [
      'Include the full leaf or plant in frame',
      'Capture both sides of the leaf if possible',
      'Include flowers or fruits if present',
      'Natural daylight gives best results',
      'Avoid blurry or dark photos',
    ],
    prompt: `You are an expert Ayurvedic botanist and Dravyaguna (pharmacology) specialist.
Analyze this plant/herb image with botanical precision.

IMPORTANT: If the image does NOT show a plant, leaf, herb, or botanical specimen, respond with:
{"error": "No plant visible. Please upload a clear photo of a plant, leaf, or herb.", "notFound": true}

If plant is visible but cannot be identified, set notFound: true with explanation.

Identify and provide:
1. Common name, Sanskrit name, Latin binomial
2. Confidence level and botanical features observed
3. Complete Ayurvedic pharmacological profile
4. Classical formulations containing this herb

Respond ONLY as valid JSON:
{
  "error": null,
  "notFound": false,
  "identification": {
    "commonName": "string",
    "sanskritName": "string",
    "latinName": "string",
    "confidence": "high|medium|low",
    "botanicalFeatures": "string",
    "similarPlants": ["string"]
  },
  "ayurvedicProfile": {
    "rasa": ["string"],
    "virya": "heating|cooling",
    "vipaka": "string",
    "doshaAction": { "balances": ["string"], "aggravates": ["string"] },
    "traditionalUses": ["string"],
    "partsUsed": ["string"],
    "classicalFormulations": ["string"]
  },
  "modernResearch": "string",
  "cautions": "string",
  "searchQuery": "string"
}`,
  },

  symptom: {
    id: 'symptom', icon: '🔍', color: '#7eb8d4', colorDark: '#4a8aaa',
    colorBg: 'rgba(126,184,212,0.1)', colorBorder: 'rgba(126,184,212,0.35)',
    title: 'Symptom Detection',
    subtitle: 'Nidana Pariksha — Analyze visible symptoms and get Ayurvedic guidance',
    uploadTitle: 'Upload a photo showing the affected area or symptoms',
    uploadHint: 'Show affected area clearly · Include surrounding context · Multiple angles help · Good lighting essential',
    wrongImageMsg: 'Please upload a clear photo of the affected body area or visible symptoms you want analyzed.',
    tips: [
      'Show the affected area clearly and fully',
      'Include surrounding area for context',
      'Multiple angles improve accuracy',
      'Good lighting is essential for accuracy',
      'Note any relevant symptoms in your question',
    ],
    prompt: `You are an expert Ayurvedic physician specializing in Nidana (diagnosis) and Rogi Pariksha (patient examination).
Analyze this image for visible symptoms and health indicators.

IMPORTANT: If the image does NOT show a body part, visible symptom, or health-related area, respond with:
{"error": "No visible symptoms detected. Please upload a photo of the affected body area or symptoms."}

If visible symptoms are present, examine:
1. VISIBLE SYMPTOMS: Swelling, discoloration, rashes, lesions, abnormalities
2. PATTERN & LOCATION: Ayurvedic significance of the region
3. DOSHA INDICATORS: Which dosha characteristics are visible
4. SAMPRAPTI: How this condition likely developed
5. URGENT FLAGS: Any symptoms requiring immediate medical attention

Respond ONLY as valid JSON:
{
  "error": null,
  "visibleSymptoms": ["string"],
  "bodyRegion": "string",
  "doshaImbalance": { "vata": 0, "pitta": 0, "kapha": 0, "dominant": "vata|pitta|kapha" },
  "probableCondition": {
    "ayurvedicName": "string",
    "description": "string",
    "samprapti": "string"
  },
  "severity": "mild|moderate|significant|urgent",
  "chikitsaApproach": "string",
  "urgentFlags": ["string"],
  "ayurvedicFindings": "string",
  "searchQuery": "string",
  "disclaimer": "string"
}`,
  },
};

/* ── State ──────────────────────────────── */
let vActiveModule  = 'tongue';
let vUploadedImage = null;
let vUploadedB64   = null;
let vResult        = null;

/* ══════════════════════════════════════════
   RENDER VISION PAGE
══════════════════════════════════════════ */
function renderVisionPage() {
  loadGeminiKey();
  const page = document.getElementById('page-vision');
  if (!page) return;
  const mod = VISION_MODULES[vActiveModule];

  page.innerHTML = `
    <div class="vision-wrap">
      <div class="vision-header">
        <button class="btn-back-vision" onclick="showPage('page-workspace')">← Back</button>
        <div class="vision-header-center">
          <div class="vision-header-title">🔬 AI Vision Analysis</div>
          <div class="vision-header-sub">Groq Vision AI + Ayurvedic RAG Pipeline</div>
        </div>
<div class="vheader-badge">⚡ Groq Vision Active</div>
      </div>

      <div class="vision-modules">
        ${Object.values(VISION_MODULES).map(m => `
          <button class="vision-module-btn ${vActiveModule === m.id ? 'vmod-active' : ''}"
            onclick="vSwitchModule('${m.id}')"
            style="${vActiveModule === m.id ? `--mc:${m.color};border-color:${m.color};background:${m.colorBg};color:${m.color}` : ''}">
            <span class="vm-icon">${m.icon}</span>
            <span class="vm-label">${m.title}</span>
          </button>
        `).join('')}
      </div>

      <div class="vision-body">
        <div class="vision-left">
          <div class="vcard">
            <div class="vcard-hero" style="border-color:${mod.colorBorder};background:linear-gradient(135deg,${mod.colorBg},transparent)">
              <div class="vcard-hero-icon">${mod.icon}</div>
              <div>
                <div class="vcard-hero-title" style="color:${mod.color}">${mod.title}</div>
                <div class="vcard-hero-sub">${mod.subtitle}</div>
              </div>
            </div>

            <div class="vision-upload-zone ${vUploadedImage ? 'has-image' : ''}"
              id="visionZone"
              onclick="document.getElementById('visionInput').click()"
              ondragover="event.preventDefault();this.classList.add('vdrag')"
              ondragleave="this.classList.remove('vdrag')"
              ondrop="vHandleDrop(event)">
              <input type="file" id="visionInput" accept="image/jpeg,image/png,image/webp,image/gif" onchange="vHandleFile(event)" style="display:none"/>
              ${vUploadedImage ? `
                <img src="${vUploadedImage}" class="vpreview-img" alt="Uploaded"/>
                <div class="vpreview-overlay">
                  <button class="btn-clear-img" onclick="vClearImage(event)">✕ Remove</button>
                </div>
              ` : `
                <div class="vupload-placeholder">
                  <div class="vup-icon">${mod.icon}</div>
                  <div class="vup-title">${mod.uploadTitle}</div>
                  <div class="vup-hint">${mod.uploadHint}</div>
                  <div class="vup-types">JPG · PNG · WEBP · up to 10MB</div>
                </div>
              `}
            </div>

            <div class="vtips-box">
              <div class="vtips-header">📸 Photo Tips for Best Results</div>
              ${mod.tips.map(t => `
                <div class="vtip-row">
                  <span class="vtip-bullet" style="background:${mod.color}"></span>
                  <span>${t}</span>
                </div>
              `).join('')}
            </div>

            <button class="btn-analyze-now" id="btnAnalyzeNow" onclick="vRunAnalysis()"
              style="--ac:${mod.color};--acd:${mod.colorDark}"
              ${!vUploadedImage ? 'disabled' : ''}>
              ${!vUploadedImage ? '📸 Upload Image to Analyze' : '🔬 Analyze with Groq Vision AI'}
            </button>
          </div>
        </div>

        <div class="vision-right">
          <div class="vresults-panel" id="vResultsPanel">
            ${vResult ? vRenderResults() : vRenderPlaceholder()}
          </div>
        </div>
      </div>
    </div>

<!-- No API key modal needed - using Groq backend -->
  `;
}

/* ── Placeholder ────────────────────────── */
function vRenderPlaceholder() {
  const mod = VISION_MODULES[vActiveModule];
  return `
    <div class="vplaceholder">
      <div class="vph-icon" style="filter:drop-shadow(0 0 24px ${mod.color}55)">${mod.icon}</div>
      <div class="vph-title">${mod.title}</div>
      <div class="vph-desc">Upload an image to receive AI-powered Ayurvedic analysis using Gemini Vision connected to your knowledge base.</div>
      <div class="vph-pipeline">
        <div class="vpp-step"><div class="vpp-icon">📸</div><div class="vpp-label">Upload</div></div>
        <div class="vpp-arrow">→</div>
        <div class="vpp-step"><div class="vpp-icon">🔬</div><div class="vpp-label">Gemini</div></div>
        <div class="vpp-arrow">→</div>
        <div class="vpp-step"><div class="vpp-icon">📚</div><div class="vpp-label">RAG Search</div></div>
        <div class="vpp-arrow">→</div>
        <div class="vpp-step"><div class="vpp-icon">🪷</div><div class="vpp-label">Remedies</div></div>
      </div>
    </div>
  `;
}

/* ── Switch Module ──────────────────────── */
function vSwitchModule(id) {
  vActiveModule = id;
  vResult       = null;
  renderVisionPage();
}

/* ── File Handling ──────────────────────── */
function vHandleFile(e) {
  const f = e.target.files[0];
  if (f) vProcessFile(f);
}
function vHandleDrop(e) {
  e.preventDefault();
  document.getElementById('visionZone').classList.remove('vdrag');
  const f = e.dataTransfer.files[0];
  if (f && f.type.startsWith('image/')) vProcessFile(f);
  else showToast('Please drop an image file (JPG, PNG, WEBP)', 'error');
}
function vProcessFile(file) {
  if (file.size > 10 * 1024 * 1024) { showToast('Image too large. Max 10MB.', 'error'); return; }
  const reader = new FileReader();
  reader.onload = e => {
    vUploadedImage = e.target.result;
    vUploadedB64   = e.target.result.split(',')[1];
    vResult        = null;
    renderVisionPage();
  };
  reader.readAsDataURL(file);
}
function vClearImage(e) {
  e.stopPropagation();
  vUploadedImage = null;
  vUploadedB64   = null;
  vResult        = null;
  renderVisionPage();
}

/* ══════════════════════════════════════════
   CORE ANALYSIS PIPELINE
══════════════════════════════════════════ */
async function vRunAnalysis() {
  if (!vUploadedB64) { showToast('Please upload an image first.', 'error'); return; }
  // Groq vision runs on backend — no API key check needed
  if (!vUploadedB64) { showToast('Please upload an image first.', 'error'); return; }

  const mod   = VISION_MODULES[vActiveModule];
  const panel = document.getElementById('vResultsPanel');
  panel.innerHTML = vRenderLoading();

  try {
    // STEP 1: Gemini Vision
    vUpdateStep(1);
    const rawText = await vCallGemini(mod.prompt, vUploadedB64);

    // STEP 2: Parse JSON
    vUpdateStep(2);
    let parsed;
    try {
      const match = rawText.match(/\{[\s\S]*\}/);
      if (!match) throw new Error('No JSON found');
      parsed = JSON.parse(match[0]);
    } catch {
      parsed = { ayurvedicFindings: rawText, searchQuery: `${mod.title} Ayurveda treatment remedies`, severity: 'mild' };
    }

    // Check for wrong image error from Gemini
    if (parsed.error) {
      panel.innerHTML = vRenderWrongImage(parsed.error || mod.wrongImageMsg, mod);
      return;
    }

    // STEP 3: RAG Query
    vUpdateStep(3);
    const query = parsed.searchQuery || `${mod.title} Ayurveda`;
    let ragAnswer = null;
    try {
      const r = await fetch(`${API}/api/query`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: query }),
      });
      const d = await r.json();
      ragAnswer = { answer: d.answer, source: d.top_source, relevance: d.relevance };
    } catch { ragAnswer = { answer: null }; }

    // STEP 4: Render
    vUpdateStep(4);
    await new Promise(r => setTimeout(r, 350));
    vResult = { parsed, ragAnswer, module: vActiveModule };
    panel.innerHTML = vRenderResults();

  } catch (err) {
    panel.innerHTML = vRenderError(err.message);
  }
}

/* ── Vision API Call — routes through Groq backend ── */
async function vCallGemini(prompt, b64) {
  const res = await fetch(`${API}/api/vision`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      image:  b64,
      prompt: prompt,
      module: vActiveModule,
    }),
  });
  if (!res.ok) {
    const e = await res.json();
    const msg = e.detail || `Vision API error ${res.status}`;
    if (res.status === 429) throw new Error('Rate limit reached. Please wait a moment and try again.');
    if (res.status === 500) throw new Error('Vision analysis failed. Check backend logs.');
    throw new Error(msg);
  }
  const data = await res.json();
  return data.result || '';
}

/* ── Loading ────────────────────────────── */
function vRenderLoading() {
  return `
    <div class="vloading">
      <div class="vload-steps">
        <div class="vls" id="vls1"><div class="vls-icon">🔬</div><div class="vls-text">Groq Vision analyzing image...</div><div class="vls-spin"></div></div>
        <div class="vls" id="vls2"><div class="vls-icon">🧠</div><div class="vls-text">Building semantic query...</div></div>
        <div class="vls" id="vls3"><div class="vls-icon">📚</div><div class="vls-text">Searching Ayurvedic texts...</div></div>
        <div class="vls" id="vls4"><div class="vls-icon">🪷</div><div class="vls-text">Generating remedies...</div></div>
      </div>
      <div class="vload-quote">"Observation is the foundation of all Ayurvedic diagnosis" — Charaka Samhita</div>
    </div>
  `;
}

function vUpdateStep(n) {
  for (let i = 1; i <= 4; i++) {
    const el = document.getElementById(`vls${i}`);
    if (!el) continue;
    el.className = 'vls' + (i < n ? ' vls-done' : i === n ? ' vls-active' : '');
  }
}

/* ══════════════════════════════════════════
   RESULTS RENDERER
══════════════════════════════════════════ */
function vRenderResults() {
  if (!vResult) return vRenderPlaceholder();
  const { parsed, ragAnswer, module: mod } = vResult;
  const m = VISION_MODULES[mod];

  const bodyRenderers = { tongue: vBodyTongue, skin: vBodySkin, herb: vBodyHerb, symptom: vBodySymptom };
  const bodyHtml = (bodyRenderers[mod] || (() => ''))(parsed, m);

  return `
    <div class="vresults">
      <div class="vr-badge" style="background:${m.colorBg};border-color:${m.colorBorder};color:${m.color}">
        ${m.icon} &nbsp;${m.title} Complete
        ${parsed.severity ? `<span class="vr-sev sev-${parsed.severity}">${parsed.severity.toUpperCase()}</span>` : ''}
      </div>

      ${vUploadedImage ? `<img src="${vUploadedImage}" class="vr-thumb"/>` : ''}

      ${bodyHtml}

      ${ragAnswer?.answer ? `
        <div class="vr-rag">
          <div class="vr-rag-header">
            <span>📖</span>
            <div>
              <div class="vr-rag-title">From Classical Ayurvedic Texts</div>
              ${ragAnswer.source ? `<div class="vr-rag-src">📄 ${ragAnswer.source} · ${Math.round((ragAnswer.relevance||0)*100)}% match</div>` : ''}
            </div>
          </div>
          <div class="vr-rag-text">${formatText(ragAnswer.answer)}</div>
        </div>
      ` : `
        <div class="vr-rag vr-rag-empty">
          <div class="vr-rag-header"><span>📖</span>
            <div class="vr-rag-title">Upload an Ayurvedic PDF for deeper insights</div>
          </div>
          <div class="vr-rag-text" style="color:var(--muted);font-style:italic;font-size:13px">
            Go to the Workspace → upload a classical Ayurvedic text → come back for source-cited remedies matched to this analysis.
          </div>
        </div>
      `}

      <div class="vr-disclaimer">
        ⚠️ ${parsed.disclaimer || 'This AI analysis is for educational purposes only. Always consult a qualified Ayurvedic practitioner for diagnosis and treatment.'}
      </div>

      <div class="vr-actions">
        <button class="vr-btn-retry" onclick="vRunAnalysis()">🔄 Re-analyze</button>
        <button class="vr-btn-new" onclick="vClearImage({stopPropagation:()=>{}});renderVisionPage()">📸 New Image</button>
      </div>
    </div>
  `;
}

/* ── Tongue body ────────────────────────── */
function vBodyTongue(p, m) {
  return `
    ${p.observations ? vObsGrid(p.observations) : ''}
    ${vDoshaMeter(p.doshaImbalance, m)}
    ${p.amaPresence ? `
      <div class="vr-card" style="border-color:${m.colorBorder}">
        <div class="vr-card-label" style="color:${m.color}">Ama (Toxin) Presence</div>
        <span class="ama-chip ama-${p.amaPresence}">${p.amaPresence.toUpperCase()}</span>
      </div>` : ''}
    ${p.organCorrelations?.length ? `
      <div class="vr-card" style="border-color:${m.colorBorder}">
        <div class="vr-card-label" style="color:${m.color}">Organ Correlations</div>
        <div class="vtag-row">${p.organCorrelations.map(o=>`<span class="vchip">${o}</span>`).join('')}</div>
      </div>` : ''}
    ${p.remedies?.length ? `
      <div class="vr-card" style="border-color:${m.colorBorder}">
        <div class="vr-card-label" style="color:${m.color}">Recommended Remedies</div>
        <div class="vtag-row">${p.remedies.map(r=>`<span class="vchip vchip-green">${r}</span>`).join('')}</div>
      </div>` : ''}
    ${p.ayurvedicFindings ? vMainFinding(p.ayurvedicFindings) : ''}
  `;
}

/* ── Skin body ──────────────────────────── */
function vBodySkin(p, m) {
  return `
    ${p.observations ? vObsGrid({
      'Skin Type': p.observations.skinType,
      'Texture': p.observations.texture,
      'Color & Tone': p.observations.colorTone,
      'Moisture': p.observations.moistureLevel,
      'Conditions': Array.isArray(p.observations.visibleConditions) ? p.observations.visibleConditions.join(', ') : p.observations.visibleConditions,
    }) : ''}
    ${vDoshaMeter(p.doshaImbalance, m)}
    ${p.ayurvedicCondition ? `
      <div class="vr-card" style="border-color:${m.colorBorder}">
        <div class="vr-card-label" style="color:${m.color}">Ayurvedic Condition</div>
        <div class="vr-condition-name">${p.ayurvedicCondition}</div>
      </div>` : ''}
    ${p.immediateHerbs?.length ? `
      <div class="vr-card" style="border-color:${m.colorBorder}">
        <div class="vr-card-label" style="color:${m.color}">Internal Herbal Support</div>
        <div class="vtag-row">${p.immediateHerbs.map(h=>`<span class="vchip vchip-green">${h}</span>`).join('')}</div>
      </div>` : ''}
    ${p.externalRemedies?.length ? `
      <div class="vr-card" style="border-color:${m.colorBorder}">
        <div class="vr-card-label" style="color:${m.color}">External Applications</div>
        <div class="vtag-row">${p.externalRemedies.map(r=>`<span class="vchip">${r}</span>`).join('')}</div>
      </div>` : ''}
    ${p.ayurvedicFindings ? vMainFinding(p.ayurvedicFindings) : ''}
  `;
}

/* ── Herb body ──────────────────────────── */
function vBodyHerb(p, m) {
  const id = p.identification || {};
  const ap = p.ayurvedicProfile || {};
  if (p.notFound) {
    return `<div class="vr-not-found">🔍 Plant could not be identified with confidence. Try a clearer photo with better lighting.</div>`;
  }
  return `
    <div class="vr-herb-id" style="border-color:${m.colorBorder}">
      <div class="vhi-names">
        <div class="vhi-common">${id.commonName || 'Unknown'}</div>
        <div class="vhi-sanskrit">${id.sanskritName || ''}</div>
        <div class="vhi-latin">${id.latinName || ''}</div>
      </div>
      <span class="vhi-conf conf-${id.confidence || 'low'}">${(id.confidence||'LOW').toUpperCase()}</span>
    </div>
    ${id.botanicalFeatures ? `<div class="vr-card" style="border-color:${m.colorBorder}"><div class="vr-card-label" style="color:${m.color}">Botanical Features</div><div style="font-family:'Lora',serif;font-size:13px;color:var(--muted);line-height:1.7">${id.botanicalFeatures}</div></div>` : ''}
    ${ap.rasa?.length || ap.virya ? `
      <div class="vr-card" style="border-color:${m.colorBorder}">
        <div class="vr-card-label" style="color:${m.color}">Ayurvedic Properties</div>
        <div class="vprop-grid">
          ${ap.rasa?.length ? `<div class="vprop"><div class="vprop-k">Rasa</div><div class="vprop-v">${ap.rasa.join(', ')}</div></div>` : ''}
          ${ap.virya ? `<div class="vprop"><div class="vprop-k">Virya</div><div class="vprop-v">${ap.virya}</div></div>` : ''}
          ${ap.vipaka ? `<div class="vprop"><div class="vprop-k">Vipaka</div><div class="vprop-v">${ap.vipaka}</div></div>` : ''}
        </div>
      </div>` : ''}
    ${ap.doshaAction ? `
      <div class="vr-card" style="border-color:${m.colorBorder}">
        <div class="vr-card-label" style="color:${m.color}">Dosha Action</div>
        ${ap.doshaAction.balances?.length ? `<div style="margin-bottom:8px"><span style="font-family:'Cinzel',serif;font-size:9px;color:var(--green);letter-spacing:1px">BALANCES: </span>${ap.doshaAction.balances.map(d=>`<span class="vchip vchip-green">${d}</span>`).join('')}</div>` : ''}
        ${ap.doshaAction.aggravates?.length ? `<div><span style="font-family:'Cinzel',serif;font-size:9px;color:#e88080;letter-spacing:1px">AGGRAVATES: </span>${ap.doshaAction.aggravates.map(d=>`<span class="vchip vchip-red">${d}</span>`).join('')}</div>` : ''}
      </div>` : ''}
    ${ap.traditionalUses?.length ? `
      <div class="vr-main-finding">
        <div class="vrmf-label" style="color:${m.color}">Traditional Ayurvedic Uses</div>
        <ul class="vr-uses">${ap.traditionalUses.map(u=>`<li>${u}</li>`).join('')}</ul>
      </div>` : ''}
    ${ap.classicalFormulations?.length ? `
      <div class="vr-card" style="border-color:${m.colorBorder}">
        <div class="vr-card-label" style="color:${m.color}">Classical Formulations</div>
        <div class="vtag-row">${ap.classicalFormulations.map(f=>`<span class="vchip">${f}</span>`).join('')}</div>
      </div>` : ''}
    ${p.cautions ? `<div class="vr-caution">⚠️ ${p.cautions}</div>` : ''}
  `;
}

/* ── Symptom body ───────────────────────── */
function vBodySymptom(p, m) {
  const pc = p.probableCondition || {};
  return `
    ${p.visibleSymptoms?.length ? `
      <div class="vr-card" style="border-color:${m.colorBorder}">
        <div class="vr-card-label" style="color:${m.color}">Visible Symptoms Detected</div>
        <div class="vtag-row">${p.visibleSymptoms.map(s=>`<span class="vchip">${s}</span>`).join('')}</div>
      </div>` : ''}
    ${vDoshaMeter(p.doshaImbalance, m)}
    ${pc.ayurvedicName ? `
      <div class="vr-card" style="border-color:${m.colorBorder}">
        <div class="vr-card-label" style="color:${m.color}">Probable Condition</div>
        <div class="vr-condition-name">${pc.ayurvedicName}</div>
        ${pc.description ? `<div style="font-family:'Lora',serif;font-size:13px;color:var(--muted);line-height:1.7;margin-top:6px">${pc.description}</div>` : ''}
        ${pc.samprapti ? `<div style="font-family:'Lora',serif;font-size:12px;color:var(--faint);font-style:italic;margin-top:6px"><strong>Samprapti:</strong> ${pc.samprapti}</div>` : ''}
      </div>` : ''}
    ${p.urgentFlags?.filter(f=>f?.trim()).length ? `
      <div class="vr-urgent">
        <div class="vu-title">⚠️ Attention Required</div>
        ${p.urgentFlags.filter(f=>f?.trim()).map(f=>`<div class="vu-item">• ${f}</div>`).join('')}
      </div>` : ''}
    ${p.chikitsaApproach ? vMainFinding(p.chikitsaApproach, 'Chikitsa (Treatment Approach)') : ''}
    ${p.ayurvedicFindings ? vMainFinding(p.ayurvedicFindings) : ''}
  `;
}

/* ── Shared Helpers ─────────────────────── */
function vObsGrid(obs) {
  const entries = Object.entries(obs).filter(([,v]) => v);
  if (!entries.length) return '';
  return `
    <div class="vobs-grid">
      ${entries.map(([k,v]) => `
        <div class="vobs-item">
          <div class="vobs-key">${k.replace(/([A-Z])/g,' $1').trim()}</div>
          <div class="vobs-val">${Array.isArray(v) ? v.join(', ') : v}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function vDoshaMeter(di, m) {
  if (!di || (!di.vata && !di.pitta && !di.kapha)) return '';
  return `
    <div class="vr-dosha-meter">
      <div class="vr-card-label" style="color:var(--gold);margin-bottom:12px">Dosha Imbalance Analysis</div>
      <div class="vdm-row"><span style="color:#8dcfea">🌬 Vata</span><div class="vdm-track"><div class="vdm-fill" style="width:${(di.vata||0)*10}%;background:#7eb8d4"></div></div><span class="vdm-num">${di.vata||0}/10</span></div>
      <div class="vdm-row"><span style="color:#eda06a">🔥 Pitta</span><div class="vdm-track"><div class="vdm-fill" style="width:${(di.pitta||0)*10}%;background:#eda06a"></div></div><span class="vdm-num">${di.pitta||0}/10</span></div>
      <div class="vdm-row"><span style="color:#80b84e">🌿 Kapha</span><div class="vdm-track"><div class="vdm-fill" style="width:${(di.kapha||0)*10}%;background:#80b84e"></div></div><span class="vdm-num">${di.kapha||0}/10</span></div>
    </div>
  `;
}

function vMainFinding(text, label = 'Ayurvedic Assessment') {
  return `
    <div class="vr-main-finding">
      <div class="vrmf-label">${label}</div>
      <div class="vrmf-text">${text}</div>
    </div>
  `;
}

function vRenderWrongImage(msg, m) {
  return `
    <div class="vwrong-image">
      <div class="vwi-icon">${m.icon}</div>
      <div class="vwi-title">Image Not Recognized</div>
      <div class="vwi-msg">${msg}</div>
      <div class="vwi-hint">Please upload a clear, well-lit photo of the correct subject.</div>
      <button class="vr-btn-new" onclick="vClearImage({stopPropagation:()=>{}});renderVisionPage()">📸 Upload Correct Image</button>
    </div>
  `;
}

function vRenderError(msg) {
  return `
    <div class="verror-state">
      <div style="font-size:36px;margin-bottom:12px">⚠️</div>
      <div class="verr-title">Analysis Failed</div>
      <div class="verr-msg">${msg}</div>
      <div class="verr-hints">
        <div>• Verify your Gemini API key is correct</div>
        <div>• Ensure image is clear and well-lit</div>
        <div>• Try JPG or PNG format</div>
        <div>• Check your internet connection</div>
      </div>
      <button class="vr-btn-retry" onclick="vRunAnalysis()" style="margin-top:16px">Try Again</button>
    </div>
  `;
}

/* ── API Key Modal ──────────────────────── */
function showKeyModal() {
  document.getElementById('vKeyModal').classList.add('show');
  setTimeout(() => document.getElementById('vKeyInput')?.focus(), 100);
}
function vSaveKey() {
  const key = document.getElementById('vKeyInput').value.trim();
  if (!key || key.length < 20) { showToast('Please enter a valid Gemini API key.', 'error'); return; }
  geminiApiKey = key;
  localStorage.setItem('gemini_api_key', key);
  document.getElementById('vKeyModal').classList.remove('show');
  showToast('🔑 Gemini API key saved successfully!', 'success');
  renderVisionPage();
}