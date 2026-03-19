/* ════════════════════════════════════════════════════════════
   PORTFOLIO — script.js
   Sections: Data · Works render · Navbar · Hero anim ·
             ServiceSummary scrub · Services anim · About ·
             Testimonials · Stats counter · Contact · Helpers
   ════════════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────
   1. GSAP SETUP
────────────────────────────────────────── */
gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────
   2. PROJECT DATA
────────────────────────────────────────── */
const projects = [
  {
    id: 1,
    name: 'Lumivance — Tech & Gadgets E-commerce',
    href: 'https://lumivance-ecommerce.vercel.app/',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=80',
    frameworks: ['Next.js', 'MongoDB', 'Tailwind CSS', 'Redux Toolkit', 'SSL Commerz'],
  },
  {
    id: 2,
    name: 'Pulse Fitness — Full Responsive Gymnasium Website',
    href: 'https://pulse-fitness-gym.vercel.app/',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80',
    frameworks: ['Next.js', 'Stripe', 'Tailwind CSS', 'Framer Motion', 'Relume AI'],
  },
  {
    id: 3,
    name: 'Devion Ark — SEO Optimized Agency Website',
    href: 'https://devion-ark-website.vercel.app/',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=900&q=80',
    frameworks: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Stripe'],
  },
  {
    id: 4,
    name: 'Real Estate Management System',
    href: 'https://sikder-foundation.vercel.app/',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80',
    frameworks: ['React', 'Laravel', 'PostgreSQL', 'Tailwind CSS', 'Redux Toolkit'],
  },
  {
    id: 5,
    name: 'Treatos BD — Pet Shop with POS System',
    href: 'https://treatosbd.com/',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=900&q=80',
    frameworks: ['React', 'Laravel', 'PostgreSQL', 'Material UI', 'SSL Commerz'],
  },
  {
    id: 6,
    name: 'OmniQ — Online Car Rental Platform',
    href: 'https://omniq-rent.vercel.app/',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    frameworks: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Zustand', 'Tailwind CSS'],
  },
];

/* ──────────────────────────────────────────
   3. RENDER WORKS LIST
────────────────────────────────────────── */
function renderWorks() {
  const list    = document.getElementById('worksList');
  const preview = document.getElementById('workPreview');
  const previewImg = document.getElementById('previewImg');

  if (!list) return;

  projects.forEach((project) => {
    /* Build DOM */
    const item = document.createElement('div');
    item.className = 'work-item';
    item.setAttribute('data-id', project.id);

    item.innerHTML = `
      <div class="work-item-inner">
        <div class="work-name-row">
          <h3 class="work-name">${project.name}</h3>
          <a
            href="${project.href}"
            target="_blank"
            rel="noopener noreferrer"
            class="work-arrow"
            aria-label="Open ${project.name}"
          >↗</a>
        </div>
        <div class="work-divider"></div>
        <div class="work-frameworks">
          ${project.frameworks.map((f) => `<span>${f}</span>`).join('')}
        </div>
        <div class="work-mobile-preview">
          <img src="${project.image}" alt="${project.name} preview" loading="lazy" />
        </div>
      </div>
    `;

    list.appendChild(item);

    /* ——— Desktop hover overlay (GSAP clip-path) ——— */
    if (window.innerWidth >= 768) {
      const overlay = item.querySelector('::before') ?? item; // we animate item::before via direct el ref trick
      // We animate the item's ::before via a class toggle + CSS, but GSAP can't target ::before directly.
      // Instead we inject a real div as the overlay inside the item.
      const overlayEl = document.createElement('div');
      overlayEl.style.cssText = `
        position: absolute;
        inset: 0;
        background: #000;
        clip-path: polygon(0 100%, 100% 100%, 100% 100%, 0 100%);
        z-index: 0;
        pointer-events: none;
      `;
      item.insertBefore(overlayEl, item.firstChild);
      // Remove the CSS ::before that was set in style.css for this item
      item.style.setProperty('--no-pseudo', '1');

      item.addEventListener('mouseenter', () => {
        gsap.killTweensOf(overlayEl);
        gsap.fromTo(
          overlayEl,
          { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' },
          { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)', duration: 0.18, ease: 'power2.out' }
        );

        previewImg.src = project.image;
        gsap.to(preview, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' });
      });

      item.addEventListener('mouseleave', () => {
        gsap.killTweensOf(overlayEl);
        gsap.to(overlayEl, {
          clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
          duration: 0.22,
          ease: 'power2.in',
        });
        gsap.to(preview, { opacity: 0, scale: 0.95, duration: 0.3, ease: 'power2.out' });
      });
    }
  });

  /* ——— Floating preview follows mouse ——— */
  if (window.innerWidth >= 768 && preview) {
    const moveX = gsap.quickTo(preview, 'x', { duration: 1.5, ease: 'power3.out' });
    const moveY = gsap.quickTo(preview, 'y', { duration: 2.0, ease: 'power3.out' });

    list.addEventListener('mousemove', (e) => {
      moveX(e.clientX + 24);
      moveY(e.clientY + 24);
    });
  }

  /* ——— Staggered entrance animation on scroll ——— */
  gsap.from('.work-item', {
    y: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: 'back.out(1.4)',
    scrollTrigger: {
      trigger: '#worksList',
      start: 'top 80%',
    },
  });
}

/* ──────────────────────────────────────────
   4. NAVBAR
────────────────────────────────────────── */
function initNavbar() {
  const burger      = document.getElementById('burgerBtn');
  const navbar      = document.getElementById('navbar');
  const logo        = document.querySelector('.logo');
  const navLinks    = document.querySelectorAll('.nav-link');
  const navContact  = document.querySelector('.nav-contact-group');
  const topLine     = document.getElementById('topLine');
  const bottomLine  = document.getElementById('bottomLine');

  if (!burger || !navbar) return;

  /* Initial states */
  gsap.set(navbar,     { x: '100%' });
  gsap.set(navLinks,   { autoAlpha: 0, x: -24 });
  gsap.set(navContact, { autoAlpha: 0, x: -24 });

  /* Slide timeline */
  const tl = gsap.timeline({ paused: true })
    .to(navbar, { x: 0, duration: 1, ease: 'power3.out' })
    .to(navLinks, { autoAlpha: 1, x: 0, stagger: 0.09, duration: 0.5, ease: 'power2.out' }, '<')
    .to(navContact, { autoAlpha: 1, x: 0, duration: 0.5, ease: 'power2.out' }, '<+0.15');

  /* Burger icon morph */
  const iconTl = gsap.timeline({ paused: true })
    .to(topLine,    { rotate: 45,  y:  4, duration: 0.28, ease: 'power2.inOut' })
    .to(bottomLine, { rotate: -45, y: -4, duration: 0.28, ease: 'power2.inOut' }, '<');

  let isOpen = false;

  function toggle() {
    if (isOpen) {
      tl.reverse();
      iconTl.reverse();
      navbar.setAttribute('aria-hidden', 'true');
    } else {
      tl.play();
      iconTl.play();
      navbar.removeAttribute('aria-hidden');
    }
    isOpen = !isOpen;
  }

  burger.addEventListener('click', toggle);

  /* Close when a nav link is clicked */
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (isOpen) toggle();

      /* Smooth scroll to target section */
      const target = link.getAttribute('href');
      if (target && target.startsWith('#')) {
        const el = document.querySelector(target);
        if (el) {
          setTimeout(() => {
            el.scrollIntoView({ behavior: 'smooth' });
          }, 500); /* wait for nav to close */
        }
      }
    });
  });

  /* ——— Hide / show burger on scroll ——— */
  let lastScrollY = window.scrollY;

  function onScroll() {
    if (isOpen) {
      burger.classList.remove('hidden');
      logo.classList.remove('hidden');
      return;
    }
    const current = window.scrollY;
    const scrollingUp = current <= lastScrollY || current < 20;

    burger.classList.toggle('hidden', !scrollingUp);
    logo.classList.toggle('hidden', !scrollingUp);

    lastScrollY = current;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ──────────────────────────────────────────
   5. HERO ANIMATIONS
────────────────────────────────────────── */
function initHero() {
  gsap.timeline({ delay: 0.25 })
    .to('.hero-subtitle', { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' })
    .to('.hero-title',    { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out' }, '<+0.15')
    .to('.hero-text',     { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '<+0.25');
}

/* ──────────────────────────────────────────
   6. SERVICE SUMMARY — horizontal scrub
────────────────────────────────────────── */
function initServiceSummary() {
  const rows = [
    { id: '#sw1', xPercent:  20 },
    { id: '#sw2', xPercent: -30 },
    { id: '#sw3', xPercent:  60 },
    { id: '#sw4', xPercent: -40 },
  ];

  rows.forEach(({ id, xPercent }) => {
    gsap.to(id, {
      xPercent,
      ease: 'none',
      scrollTrigger: {
        trigger: id,
        scrub: true,
      },
    });
  });
}

/* ──────────────────────────────────────────
   7. SERVICES CARDS — slide up on scroll
────────────────────────────────────────── */
function initServices() {
  gsap.utils.toArray('.service-card').forEach((card) => {
    gsap.from(card, {
      y: 200,
      duration: 1,
      ease: 'circ.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 80%',
      },
    });
  });
}

/* ──────────────────────────────────────────
   8. ABOUT — image clip-path reveal + scale
────────────────────────────────────────── */
function initAbout() {
  const imgWrap = document.getElementById('aboutImgWrap');

  /* Image reveal via IntersectionObserver (CSS transition) */
  if (imgWrap) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(imgWrap);
  }

  /* Section scale-down on scroll out */
  gsap.to('#about', {
    scale: 0.95,
    ease: 'power1.inOut',
    scrollTrigger: {
      trigger: '#about',
      start: 'bottom 80%',
      end: 'bottom 20%',
      scrub: true,
    },
  });
}

/* ──────────────────────────────────────────
   9. SECTION HEADER REVEALS (all sections)
────────────────────────────────────────── */
function initSectionHeaders() {
  gsap.utils.toArray('.section-subtitle, .section-title, .section-text').forEach((el) => {
    gsap.from(el, {
      y: 40,
      autoAlpha: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
      },
    });
  });
}

/* ──────────────────────────────────────────
   10. TESTIMONIALS — staggered fade-in
────────────────────────────────────────── */
function initTestimonials() {
  const cards = document.querySelectorAll('.testimonial-card');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || '0', 10);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  cards.forEach((card) => io.observe(card));
}

/* ──────────────────────────────────────────
   11. STATS COUNTER ANIMATION
────────────────────────────────────────── */
function initStats() {
  const statItems = document.querySelectorAll('.stat-item');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');

        const valueEl = entry.target.querySelector('.stat-value');
        if (!valueEl) return;

        const target  = parseFloat(valueEl.dataset.target || '0');
        const suffix  = valueEl.dataset.suffix || '';
        const duration = 2200; /* ms */
        const startTime = performance.now();

        function tick(now) {
          const elapsed  = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          /* ease-out cubic */
          const eased   = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(target * eased);
          valueEl.textContent = current + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.35 }
  );

  statItems.forEach((item) => io.observe(item));
}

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