document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-button');
  const projectCards = document.querySelectorAll('.project-card');

  const applyFilter = (category) => {
    filterButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.filter === category);
    });

    projectCards.forEach((card) => {
      const isMatch = category === 'all' || card.dataset.category === category;
      card.style.display = isMatch ? 'block' : 'none';

      if (isMatch) {
        requestAnimationFrame(() => card.classList.add('visible'));
      } else {
        card.classList.remove('visible');
      }
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => applyFilter(button.dataset.filter));
  });

  applyFilter('all');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -80px 0px' }
  );

  document.querySelectorAll('.portfolio-hero, .section-heading, .filter-bar, .project-card, .cta-section').forEach((element) => {
    observer.observe(element);
  });
});
