/* ═══════════════════════════════════════════
   js/utils.js
   Shared helpers used by all other JS files
═══════════════════════════════════════════ */

const API = 'http://localhost:8000';

/* ── Page Switching ─────────────────────── */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.classList.add('hidden');
  });
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('active');

  // scroll landing back to top
  if (id === 'page-landing') {
    const s = document.getElementById('landingScroll');
    if (s) s.scrollTop = 0;
  }

  // check KB status when entering workspace
  if (id === 'page-workspace') {
    checkStatus();
  }
}

/* ── Top Progress Bar ───────────────────── */
function setProgress(pct) {
  const el = document.getElementById('topProgress');
  if (!el) return;
  el.style.width   = pct + '%';
  el.style.opacity = (pct === 0 || pct === 100) ? '0' : '1';
}

/* ── Toast Notification ─────────────────── */
function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent  = msg;
  t.className    = 'toast' + (type ? ' ' + type : '');
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 4500);
}

/* ── Status dot in topbar ───────────────── */
function checkStatus() {
  fetch(`${API}/api/status`)
    .then(r => r.json())
    .then(d => updateStatusDot(d.ready, d.chunks))
    .catch(() => updateStatusDot(false, 0));
}

function updateStatusDot(ready, chunks) {
  const dot  = document.getElementById('statusDot');
  const txt  = document.getElementById('statusText');
  if (!dot || !txt) return;
  dot.classList.toggle('ready', ready);
  txt.textContent = ready ? `${chunks || '?'} chunks loaded` : 'No PDF loaded';
}

/* ── Auto-resize textarea ───────────────── */
function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 110) + 'px';
}

/* ── Format chat message text ───────────── */
function formatText(text) {
  return text
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code style="background:rgba(200,134,42,.1);padding:1px 5px;border-radius:4px;font-size:.9em">$1</code>');
}
