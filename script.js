// Enable CSS scroll-reveal animations safely
document.documentElement.classList.add('js-anim');

// Mobile menu toggle + outside click & Escape close
const header = document.querySelector('.header');
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

function closeMenu() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

document.addEventListener('click', e => {
  if (nav.classList.contains('open') && !header.contains(e.target)) {
    closeMenu();
  }
});

// Sticky header shrink, scroll progress bar & active menu link highlight
const navLinks = [...nav.querySelectorAll('a[href^="#"]:not(.btn)')];
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 30);

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
  header.style.setProperty('--scroll', progress.toFixed(4));

  // Highlight current section in menu
  const marker = y + 160;
  let currentId = '';
  for (const sec of sections) {
    if (sec.offsetTop <= marker) currentId = '#' + sec.id;
  }
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === currentId);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Scroll-reveal animations with automatic stagger for grids/lists
const revealGroups = [
  ['.trust-item', '', 80],
  ['.section-head', '', 0],
  ['.feature', '', 110],
  ['.mini', '', 80],
  ['.steps li', '', 100],
  ['.about-logo', 'reveal-left', 0],
  ['.about-grid > div:last-child', '', 120],
  ['.gallery-item', 'reveal-scale', 85],
  ['.area-grid > div', '', 0],
  ['.towns li', '', 45],
  ['.cta-inner', '', 0],
  ['.contact-grid > div', '', 0],
  ['.form', '', 120]
];

const revealTargets = [];
for (const [selector, variant, stagger] of revealGroups) {
  document.querySelectorAll(selector).forEach((el, idx) => {
    el.classList.add('reveal');
    if (variant) el.classList.add(variant);
    if (stagger) el.style.setProperty('--delay', `${(idx % 9) * stagger}ms`);
    revealTargets.push(el);
  });
}

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}

// Gallery Lightbox animation
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('.lightbox-img');
const lightboxCap = lightbox.querySelector('.lightbox-caption');
const lightboxClose = lightbox.querySelector('.lightbox-close');

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const cap = item.querySelector('figcaption');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCap.textContent = cap ? cap.textContent : img.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeMenu();
    closeLightbox();
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Estimate form -> opens the visitor's email app (no server needed).
// EDIT: change this to the real business email.
const BUSINESS_EMAIL = 'info@gossnerconstruction.com';

document.getElementById('estimate-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = `Estimate Request: ${f.get('service')} (${f.get('town') || 'Sonoma County'})`;
  const body =
`Name: ${f.get('name')}
Phone: ${f.get('phone')}
Email: ${f.get('email')}
Town: ${f.get('town')}
Service: ${f.get('service')}

${f.get('message')}`;
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
