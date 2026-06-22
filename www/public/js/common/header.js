// Update active nav based on current section
function updateActiveNav() {
  const scrollPos = window.scrollY + 100;
  
  const sections = [
    { id: 'home', selector: '#heropres' },
    { id: 'about', selector: '#about' },
    { id: 'projects', selector: '#projects' },
    { id: 'skills', selector: '#skills' },
    { id: 'contact', selector: '#contact' }
  ];

  let activeId = 'home'; // HOME par défaut

  // Chercher quelle section est atteinte (en order décroissant)
  for (let i = sections.length - 1; i >= 1; i--) {
    const el = document.querySelector(sections[i].selector);
    if (el && scrollPos >= el.offsetTop) {
      activeId = sections[i].id;
      break;
    }
  }

  // Mettre à jour les boutons
  const tabs = document.querySelectorAll('.tabs .tab');
  tabs.forEach((tab, index) => {
    if (sections[index].id === activeId) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });
}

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

  // Update active nav on scroll
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
});
