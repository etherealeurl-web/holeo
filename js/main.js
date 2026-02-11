/* ========================================
   LIPIFLUID - Main JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollReveal();
  initContactForm();
  initSmoothScroll();
});

/* --- Navigation --- */
function initNavigation() {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');

  // Scroll effect
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    updateActiveLink();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/* --- Active link on scroll --- */
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  const scrollY = window.scrollY + 100;

  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
}

/* --- Scroll Reveal Animations --- */
function initScrollReveal() {
  const revealElements = [
    ...document.querySelectorAll('.section__header'),
    ...document.querySelectorAll('.about__content'),
    ...document.querySelectorAll('.about__timeline'),
    ...document.querySelectorAll('.product-card'),
    ...document.querySelectorAll('.cert-card'),
    ...document.querySelectorAll('.conseil-card'),
    ...document.querySelectorAll('.contact__info-card'),
    ...document.querySelectorAll('.contact__form-wrapper'),
    ...document.querySelectorAll('.hero__card'),
  ];

  revealElements.forEach(el => {
    el.classList.add('reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add stagger delay for grid items
        const parent = entry.target.parentElement;
        if (parent) {
          const siblings = [...parent.children].filter(child => child.classList.contains('reveal'));
          const index = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = `${index * 100}ms`;
        }
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* --- Smooth scroll for anchor links --- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* --- Contact Form --- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Simple validation
    if (!data.name || !data.email || !data.message) {
      showFormMessage('Veuillez remplir tous les champs obligatoires.', 'error');
      return;
    }

    if (!isValidEmail(data.email)) {
      showFormMessage('Veuillez entrer une adresse email valide.', 'error');
      return;
    }

    // Simulate form submission
    const btn = form.querySelector('button[type="submit"]');
    const originalContent = btn.innerHTML;
    btn.innerHTML = '<span>Envoi en cours...</span>';
    btn.disabled = true;

    setTimeout(() => {
      showFormMessage('Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais.', 'success');
      form.reset();
      btn.innerHTML = originalContent;
      btn.disabled = false;
    }, 1500);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormMessage(message, type) {
  // Remove existing message
  const existing = document.querySelector('.form__message');
  if (existing) existing.remove();

  const msgEl = document.createElement('div');
  msgEl.className = `form__message form__message--${type}`;
  msgEl.textContent = message;
  msgEl.style.cssText = `
    padding: 1rem 1.5rem;
    border-radius: 0.75rem;
    margin-bottom: 1.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    animation: fadeIn 0.3s ease;
    ${type === 'success'
      ? 'background: #d8f3dc; color: #1b4332; border: 1px solid #b7e4c7;'
      : 'background: #fef3e2; color: #a05e1c; border: 1px solid #e8b86d;'}
  `;

  const form = document.getElementById('contactForm');
  form.insertBefore(msgEl, form.firstChild);

  setTimeout(() => {
    msgEl.style.opacity = '0';
    msgEl.style.transition = 'opacity 0.3s ease';
    setTimeout(() => msgEl.remove(), 300);
  }, 5000);
}
