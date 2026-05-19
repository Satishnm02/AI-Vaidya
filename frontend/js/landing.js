/* ═══════════════════════════════════════════
   js/landing.js
   Landing page — scroll reveal animations,
   button bindings, loading screen timer
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Loading screen → Login after 3.4s ── */
  setTimeout(() => showPage('page-login'), 3400);

  /* ── Scroll reveal (IntersectionObserver) */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('vis');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  // Observe feature cards and step rows
  document.querySelectorAll('.feat-card, .step-row')
    .forEach(el => observer.observe(el));

  /* ── Landing page button bindings ─────── */

  // Nav CTA
  document.getElementById('navWorkspaceBtn')
    ?.addEventListener('click', () => showPage('page-workspace'));

  // Hero CTA
  document.getElementById('heroWorkspaceBtn')
    ?.addEventListener('click', () => showPage('page-workspace'));

  // Bottom CTA
  document.getElementById('ctaWorkspaceBtn')
    ?.addEventListener('click', () => showPage('page-workspace'));

  /* ── Smooth scroll for nav anchor links ── */
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        const scroll = document.getElementById('landingScroll');
        const offset = target.offsetTop - 80; // account for sticky nav
        scroll?.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

});
