/* ──────────────────────────────────────────
   12. CONTACT ROWS — staggered slide-in
────────────────────────────────────────── */
function initContact() {
  const rows = document.querySelectorAll('.contact-row');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || '0', 10);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
        }
      });
    },
    { threshold: 0.15 }
  );

  rows.forEach((row) => io.observe(row));
}

/* ──────────────────────────────────────────
   13. CSS ::before OVERRIDE for work items
   (We inject real overlay divs in renderWorks,
    so we disable the CSS pseudo-element)
────────────────────────────────────────── */
function patchWorkItemPseudo() {
  /* Inject a style rule to nullify the CSS ::before when JS is running */
  const style = document.createElement('style');
  style.textContent = `.work-item::before { display: none !important; }`;
  document.head.appendChild(style);
}

/* ──────────────────────────────────────────
   14. INIT (run after DOM is ready)
────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  patchWorkItemPseudo();   /* must run before renderWorks */
  renderWorks();
  initNavbar();
  initHero();
  initServiceSummary();
  initServices();
  initAbout();
  initSectionHeaders();
  initTestimonials();
  initStats();
  initContact();

  /* Refresh ScrollTrigger after all DOM changes */
  ScrollTrigger.refresh();
});