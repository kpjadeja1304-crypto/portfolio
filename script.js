const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('nav-open');
    toggle.classList.toggle('open');
  });
}

const observerOptions = {
  threshold: 0.12,
};

const revealItems = document.querySelectorAll('.section, .featured-card, .feature-card, .project-card, .skills-list li, .contact-panel');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

revealItems.forEach((item) => revealObserver.observe(item));
