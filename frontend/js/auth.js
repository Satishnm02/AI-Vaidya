/* ═══════════════════════════════════════════
   js/auth.js
   Login page — form handling, API call,
   offline demo fallback
═══════════════════════════════════════════ */

/* Demo credentials (fallback when backend is offline) */
const DEMO_USERS = {
  vaidya: 'ayurveda123',
  demo:   'demo123',
  admin:  'admin123',
};

/* ── Main login function ────────────────── */
function doLogin() {
  const username = document.getElementById('loginUser').value.trim();
  const password = document.getElementById('loginPass').value;
  const errEl    = document.getElementById('loginError');
  const btn      = document.getElementById('btnLogin');

  // Validate inputs
  if (!username || !password) {
    showError('Please enter your username and password.');
    return;
  }

  // Show loading state
  btn.textContent = 'Entering…';
  btn.disabled    = true;
  errEl.style.display = 'none';
  setProgress(50);

  // Try backend first
  fetch(`${API}/api/login`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ username, password }),
  })
    .then(r => r.json())
    .then(data => {
      if (data.success) {
        onLoginSuccess();
      } else {
        showError('Invalid credentials.');
        resetBtn();
      }
    })
    .catch(() => {
      // Backend offline — use demo credentials
      if (DEMO_USERS[username] === password) {
        onLoginSuccess();
      } else {
        showError('Invalid credentials. Try: vaidya / ayurveda123');
        resetBtn();
      }
    });
}

function onLoginSuccess() {
  setProgress(100);
  setTimeout(() => {
    showPage('page-landing');
    setProgress(0);
  }, 350);
}

function showError(msg) {
  const errEl = document.getElementById('loginError');
  errEl.textContent   = msg;
  errEl.style.display = 'block';
}

function resetBtn() {
  const btn = document.getElementById('btnLogin');
  btn.textContent = 'ENTER THE ASHRAMA';
  btn.disabled    = false;
  setProgress(0);
}

/* ── Event bindings ─────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Button click
  document.getElementById('btnLogin')
    ?.addEventListener('click', doLogin);

  // Enter key on inputs
  ['loginUser', 'loginPass'].forEach(id => {
    document.getElementById(id)
      ?.addEventListener('keydown', e => {
        if (e.key === 'Enter') doLogin();
      });
  });
});
