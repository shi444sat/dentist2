/**
 * BrightSmile Dental Clinic – script.js
 * Handles: navbar scroll, mobile menu, smooth scroll active links,
 *          contact form validation, back-to-top button, scroll animations.
 */

/* ─── NAVBAR: scroll styling + mobile menu ────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  // Add "scrolled" class once user scrolls past 60px
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  // Show / hide back-to-top button
  backToTop.classList.toggle('visible', window.scrollY > 400);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  // Prevent body scroll while menu is open
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ─── ACTIVE NAV LINK on scroll ─────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

const observerOptions = { rootMargin: '-50% 0px -49% 0px' };

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, observerOptions);

sections.forEach(s => sectionObserver.observe(s));

/* ─── BACK TO TOP ────────────────────────────────────────────────── */
const backToTop = document.getElementById('backToTop');

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── CONTACT FORM VALIDATION ───────────────────────────────────── */
const form       = document.getElementById('contactForm');
const submitBtn  = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

/**
 * Validate a required text / textarea field.
 * Returns true if valid.
 */
function validateField(input, errorId, errorMsg) {
  const error = document.getElementById(errorId);
  if (!input.value.trim()) {
    input.classList.add('invalid');
    error.textContent = errorMsg;
    return false;
  }
  input.classList.remove('invalid');
  error.textContent = '';
  return true;
}

/**
 * Validate email format.
 */
function validateEmail(input) {
  const error = document.getElementById('emailError');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.value.trim()) {
    input.classList.add('invalid');
    error.textContent = 'Email is required.';
    return false;
  }
  if (!emailRegex.test(input.value.trim())) {
    input.classList.add('invalid');
    error.textContent = 'Please enter a valid email address.';
    return false;
  }
  input.classList.remove('invalid');
  error.textContent = '';
  return true;
}

// Clear individual field error on input
['name', 'email', 'message'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', () => {
    el.classList.remove('invalid');
    const errEl = document.getElementById(`${id}Error`);
    if (errEl) errEl.textContent = '';
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameInput    = document.getElementById('name');
  const emailInput   = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const isNameValid    = validateField(nameInput,    'nameError',    'Full name is required.');
  const isEmailValid   = validateEmail(emailInput);
  const isMessageValid = validateField(messageInput, 'messageError', 'Please write a short message.');

  if (!isNameValid || !isEmailValid || !isMessageValid) return;

  // Simulate sending (no backend required)
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';

  setTimeout(() => {
    form.reset();
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
    formSuccess.hidden = false;
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Hide success message after 6 seconds
    setTimeout(() => { formSuccess.hidden = true; }, 6000);
  }, 1800);
});

/* ─── SCROLL-IN ANIMATIONS ───────────────────────────────────────── */
// Animate elements when they enter the viewport
const animateOnScrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animateOnScrollObserver.unobserve(entry.target); // animate once
      }
    });
  },
  { threshold: 0.12 }
);

// We inject the animation CSS via JS so the HTML stays clean
const animStyles = document.createElement('style');
animStyles.textContent = `
  .anim-fade {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .anim-fade.visible {
    opacity: 1;
    transform: none;
  }
`;
document.head.appendChild(animStyles);

// Apply fade-in animation to key elements
const animTargets = document.querySelectorAll(
  '.service-card, .testimonial-card, .about-content, .about-img-wrapper, .contact-info, .contact-form, .info-item'
);

animTargets.forEach((el, i) => {
  el.classList.add('anim-fade');
  // Stagger siblings within the same parent
  el.style.transitionDelay = `${(i % 3) * 0.1}s`;
  animateOnScrollObserver.observe(el);
});
