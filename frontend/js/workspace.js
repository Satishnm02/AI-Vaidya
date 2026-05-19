/* ═══════════════════════════════════════════
   js/workspace.js — AI Vaidya Final
   Workspace: upload, chat, voice, sidebar
═══════════════════════════════════════════ */

let isQuerying  = false;
let recognition = null;
let isListening = false;
let kbSources   = [];

document.addEventListener('DOMContentLoaded', () => {
  setupUpload();
  setupChat();
  setupVoice();
  setupSidebar();
  setupSampleQuestions();
  setupTopbarButtons();
});

/* ── Upload ─────────────────────────────── */
function setupUpload() {
  const drop  = document.getElementById('uploadDrop');
  const input = document.getElementById('fileInput');
  const btn   = document.getElementById('btnIngest');
  if (!drop) return;
  drop.addEventListener('dragover',  e => { e.preventDefault(); drop.classList.add('drag-over'); });
  drop.addEventListener('dragleave', ()  => drop.classList.remove('drag-over'));
  drop.addEventListener('drop', e => {
    e.preventDefault(); drop.classList.remove('drag-over');
    if (e.dataTransfer.files[0]) handleFileSelected(e.dataTransfer.files[0]);
  });
  input?.addEventListener('change', e => { if (e.target.files[0]) handleFileSelected(e.target.files[0]); });
  btn?.addEventListener('click', doIngest);
}

function onFileSelect(e) { if (e.target.files[0]) handleFileSelected(e.target.files[0]); }

function handleFileSelected(file) {
  const info = document.getElementById('selectedFile');
  const btn  = document.getElementById('btnIngest');
  if (info) { info.style.display = 'block'; info.textContent = `📄 ${file.name} (${(file.size/1024/1024).toFixed(1)} MB)`; }
  if (btn)  { btn.disabled = false; btn._file = file; }
}

async function doIngest() {
  const btn  = document.getElementById('btnIngest');
  const file = btn?._file;
  if (!file) return;
  const status  = document.getElementById('ingestStatus');
  const progWrap= document.getElementById('ingestProgress');
  const progTxt = document.getElementById('ingestProgressText');
  const ring    = document.getElementById('progressRingFill');
  const circ    = 69.1;
  const setRing = pct => { if (ring) ring.style.strokeDashoffset = circ - (pct/100)*circ; };

  btn.disabled = true; btn.textContent = 'Processing…';
  progWrap?.classList.add('show');
  if (status) { status.className = 'ingest-status'; status.textContent = ''; }
  setProgress(10); setRing(10);
  if (progTxt) progTxt.textContent = 'Extracting text…';

  const fd = new FormData();
  fd.append('file', file);
  fd.append('source_lang', document.getElementById('srcLang')?.value || 'auto');

  try {
    setRing(40); setProgress(40);
    if (progTxt) progTxt.textContent = 'Embedding chunks…';
    const res  = await fetch(`${API}/api/upload`, { method:'POST', body:fd });
    const data = await res.json();
    setRing(100); setProgress(100);
    if (data.success) {
      let msg = `✅ ${data.source} · ${data.pages} pages · ${data.chunks} chunks`;
      if (data.translated) msg += ` · Translated from ${data.detected_lang}`;
      if (status) { status.className = 'ingest-status ok'; status.textContent = msg; }
      if (!kbSources.includes(data.source)) { kbSources.push(data.source); addKbItem(data.source, data.translated); }
      updateStatusDot(true, data.chunks);
      showToast(`📜 ${data.source} ingested!`, 'success');
      if (data.translated) showToast(`🌐 Translated from ${data.detected_lang}`, 'info');
    } else {
      if (status) { status.className = 'ingest-status err'; status.textContent = '❌ ' + (data.detail||'Error'); }
    }
  } catch (e) {
    if (status) { status.className = 'ingest-status err'; status.textContent = '❌ Backend offline. Run: python api.py'; }
    showToast('Backend not running.', 'error');
  }
  btn.textContent = '⬆ Ingest Sacred Text'; btn.disabled = false;
  progWrap?.classList.remove('show');
  setTimeout(() => setProgress(0), 600);
}

function addKbItem(name, translated=false) {
  const list = document.getElementById('kbList');
  if (!list) return;
  const empty = list.querySelector('.kb-empty');
  if (empty) empty.remove();
  const el = document.createElement('div'); el.className = 'kb-item';
  el.innerHTML = `<div class="kb-dot"></div><span class="kb-name">${name}${translated?' 🌐':''}</span>`;
  list.appendChild(el);
}

/* ── Chat ───────────────────────────────── */
function setupChat() {
  document.getElementById('chatInput')?.addEventListener('keydown', e => { if (e.key==='Enter'&&!e.shiftKey) { e.preventDefault(); sendMessage(); }});
  document.getElementById('chatInput')?.addEventListener('input', e => autoResize(e.target));
  document.getElementById('btnSend')?.addEventListener('click', sendMessage);
}

async function sendMessage(overrideText) {
  const input = document.getElementById('chatInput');
  const text  = overrideText || input?.value.trim();
  if (!text || isQuerying) return;
  isQuerying = true;
  if (input && !overrideText) { input.value = ''; autoResize(input); }
  document.getElementById('btnSend').disabled = true;
  const welcome = document.getElementById('chatWelcome');
  if (welcome) welcome.style.display = 'none';
  appendUserMsg(text);
  const typing = appendTyping();
  scrollChat(); setProgress(30);
  try {
    const res  = await fetch(`${API}/api/query`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({question:text}) });
    const data = await res.json();
    typing.remove(); setProgress(100);
    appendAiMsg(data.answer, data.top_source, data.relevance);
  } catch {
    typing.remove(); setProgress(0);
    appendAiMsg('⚠️ Backend offline.\n\nRun:\n\ncd backend\npython api.py\n\nThen refresh.');
  }
  scrollChat(); setTimeout(()=>setProgress(0),500);
  isQuerying = false;
  document.getElementById('btnSend').disabled = false;
}

function appendUserMsg(text) {
  const area = document.getElementById('chatArea');
  const div  = document.createElement('div'); div.className = 'msg msg-user';
  div.innerHTML = `<div class="msg-bubble msg-bubble-user">${formatText(text)}</div><div class="msg-avatar msg-avatar-user">🙏</div>`;
  area.appendChild(div);
}

function appendAiMsg(text, source, relevance) {
  const area = document.getElementById('chatArea');
  const div  = document.createElement('div'); div.className = 'msg';
  let extra = '';
  if (source && relevance) extra = `<div class="msg-source">🔍 <strong>${source}</strong> · ${Math.round(relevance*100)}% match</div>`;
  div.innerHTML = `<div class="msg-avatar msg-avatar-ai">🪷</div><div class="msg-bubble">${formatText(text)}${extra}</div>`;
  area.appendChild(div);
}

function appendTyping() {
  const area = document.getElementById('chatArea');
  const div  = document.createElement('div'); div.className = 'msg';
  div.innerHTML = `<div class="msg-avatar msg-avatar-ai">🪷</div><div class="msg-bubble"><div class="typing-indicator"><div></div><div></div><div></div></div></div>`;
  area.appendChild(div); return div;
}

function scrollChat() { const a=document.getElementById('chatArea'); setTimeout(()=>a?.scrollTo({top:a.scrollHeight,behavior:'smooth'}),50); }

/* ── Sample questions ───────────────────── */
function setupSampleQuestions() {
  document.querySelectorAll('.sample-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.textContent.replace(/^[\S]+\s/,'').trim();
      sendMessage(q);
      closeSidebar();
    });
  });
}

/* ── Voice ──────────────────────────────── */
function setupVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const vBtn = document.getElementById('btnVoice');
  const sBtn = document.getElementById('btnStopVoice');
  if (!SR) { if(vBtn){vBtn.title='Use Chrome or Edge for voice';vBtn.style.opacity='.4';} return; }
  recognition = new SR();
  recognition.continuous = false; recognition.interimResults = true; recognition.lang = 'en-US';
  recognition.onresult = e => {
    let interim='', final='';
    for (let i=e.resultIndex;i<e.results.length;i++) {
      if (e.results[i].isFinal) final+=e.results[i][0].transcript;
      else interim+=e.results[i][0].transcript;
    }
    const txt = final||interim;
    const el = document.getElementById('voiceTranscript');
    if (el) el.textContent = txt||'Listening…';
    if (final) { const inp=document.getElementById('chatInput'); if(inp) inp.value=final; stopVoice(); }
  };
  recognition.onend   = () => { if(isListening) stopVoice(); };
  recognition.onerror = e  => { stopVoice(); showToast('Voice error: '+e.error,'error'); };
  vBtn?.addEventListener('click', toggleVoice);
  sBtn?.addEventListener('click', stopVoice);
}

function toggleVoice() { if(!recognition){showToast('Use Chrome or Edge for voice','error');return;} isListening?stopVoice():startVoice(); }
function startVoice() {
  isListening=true;
  document.getElementById('btnVoice')?.classList.add('listening');
  document.getElementById('voiceOverlay')?.classList.add('show');
  document.getElementById('voiceTranscript').textContent='Listening…';
  try{recognition.start();}catch(e){}
}
function stopVoice() {
  isListening=false;
  document.getElementById('btnVoice')?.classList.remove('listening');
  document.getElementById('voiceOverlay')?.classList.remove('show');
  try{recognition.stop();}catch(e){}
  const inp=document.getElementById('chatInput');
  if(inp?.value.trim()) setTimeout(sendMessage,200);
}

/* ── Topbar buttons ─────────────────────── */
function setupTopbarButtons() {
  document.getElementById('btnVision')?.addEventListener('click', () => { renderVisionPage(); showPage('page-vision'); });
  document.getElementById('btnPrakriti')?.addEventListener('click', () => { renderPrakritiPage(); showPage('page-prakriti'); });
  document.getElementById('btnClearChat')?.addEventListener('click', clearChat);
  document.getElementById('btnBackLanding')?.addEventListener('click', () => showPage('page-landing'));
}

function clearChat() {
  const area = document.getElementById('chatArea');
  if (!area) return;
  area.innerHTML = '';
  const w = document.createElement('div'); w.className='chat-welcome'; w.id='chatWelcome';
  w.innerHTML='<div class="welcome-icon">🪷</div><div class="welcome-title">Chat cleared</div><div class="welcome-sub">Ask a new question or upload a new text.</div>';
  area.appendChild(w);
}

/* ── Sidebar ────────────────────────────── */
function setupSidebar() {
  document.getElementById('mobileMenuBtn')?.addEventListener('click', toggleSidebar);
  document.getElementById('sidebarOverlay')?.addEventListener('click', closeSidebar);
}
function toggleSidebar() { document.getElementById('wsSidebar')?.classList.toggle('open'); document.getElementById('sidebarOverlay')?.classList.toggle('vis'); }
function closeSidebar()  { document.getElementById('wsSidebar')?.classList.remove('open'); document.getElementById('sidebarOverlay')?.classList.remove('vis'); }
