

// Scroll Animation Observer
document.addEventListener('DOMContentLoaded', () => {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observer pour les cartes de projets
  document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    observer.observe(card);
  });

  // Observer pour les cartes de compétences
  document.querySelectorAll('.skill-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    observer.observe(card);
  });

  // Observer pour les sections
  document.querySelectorAll('#about, #projects, #skills, #contact, footer').forEach(section => {
    observer.observe(section);
  });

  // CSS Animations lors du scroll
  const style = document.createElement('style');
  style.textContent = `
    .animate-in {
      animation: floatIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards !important;
    }

    .project-card.animate-in {
      animation: scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards !important;
    }

    .skill-card.animate-in {
      animation: slideInLeft 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards !important;
    }

    .skill-card:nth-child(even).animate-in {
      animation: slideInRight 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards !important;
    }

    #about.animate-in,
    #projects.animate-in,
    #skills.animate-in,
    #contact.animate-in,
    footer.animate-in {
      animation: fadeInUp 0.8s ease forwards !important;
    }
  `;
  document.head.appendChild(style);

  // Level badge animation
  const levelBadge = document.querySelector('.level-badge');
  if (levelBadge) {
    levelBadge.style.animation = 'scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s both';
  }

  const currency = document.querySelector('.currency');
  if (currency) {
    currency.style.animation = 'fadeInUp 0.6s ease 0.4s both';
  }
});

// Smooth scroll
function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
  // Fermer le menu après navigation
  closeMenu();
}

// Hamburger Menu Toggle
function toggleMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.overlay');

  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  overlay.classList.toggle('open');
  
  // Accessibility
  const isOpen = hamburger.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
}

function closeMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.overlay');

  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  overlay.classList.remove('open');
  hamburger.setAttribute('aria-expanded', false);
}

// Event listeners for hamburger menu
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const overlay = document.querySelector('.overlay');
  const mobileMenuButtons = document.querySelectorAll('.mobile-menu .tab');

  // Toggle menu on hamburger click
  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }

  // Close menu on overlay click
  if (overlay) {
    overlay.addEventListener('click', closeMenu);
  }

  // Close menu on menu item click
  mobileMenuButtons.forEach(button => {
    button.addEventListener('click', closeMenu);
  });
});
