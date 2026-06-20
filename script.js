/* ---- Navbar scroll state ---- */
const navbar = document.getElementById('navbar');
function updateNavbar() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

/* ---- Hamburger / Mobile Menu ---- */
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');
const mobLinks    = document.querySelectorAll('.mob-link');

function toggleMenu(open) {
  hamburger.classList.toggle('open', open);
  mobileMenu.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open.toString());
  document.body.style.overflow = open ? 'hidden' : '';
}

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('open');
  toggleMenu(!isOpen);
});

mobLinks.forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

// Close mobile menu on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false);
});

/* ---- Smooth scroll for all anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---- Scroll Reveal ---- */
const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => observer.observe(el));

/* ---- Contact Form → WhatsApp ---- */
function handleFormSubmit() {
  const name     = document.getElementById('f-name').value.trim();
  const email    = document.getElementById('f-email').value.trim();
  const mobile   = document.getElementById('f-mobile').value.trim();
  const product  = document.getElementById('f-product').value || 'Not specified';
  const qty      = document.getElementById('f-qty').value.trim()    || 'Not specified';
  const message  = document.getElementById('f-msg').value.trim()    || 'No additional details';

  // Validation
  if (!name || !email || !mobile) {
    const btn = document.getElementById('submitBtn');
    btn.textContent = 'Please fill required fields';
    btn.style.background = '#ef4444';
    setTimeout(() => {
      btn.textContent = 'Send Enquiry →';
      btn.style.background = '';
    }, 2500);
    return;
  }

  // Build the WhatsApp message
  const waMessage =
`🛍️ *New Enquiry – Yes Flexo Grafix Website*

👤 *Name:* ${name}
📧 *Email:* ${email}
📱 *Mobile:* ${mobile}
📦 *Product Required:* ${product}
🔢 *Quantity:* ${qty}
💬 *Message:* ${message}

_Sent from yesflex ogr afix.com contact form_`;

  // Your WhatsApp business number (country code + number, no + or spaces)
  const waNumber = '919840854039';
  const waURL = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

  // Open WhatsApp in a new tab
  window.open(waURL, '_blank');

  // Show success state
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  form.style.display = 'none';
  success.classList.add('active');
}

/* ---- Video Player ---- */
function playVideo() {
  const video   = document.getElementById('facilityVideo');
  const overlay = document.getElementById('videoOverlay');
  video.controls = true;
  video.play();
  overlay.classList.add('hidden');
}
// Keyboard accessibility for play button
document.getElementById('videoOverlay').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playVideo(); }
});

/* ---- Map iframe error handling ---- */
const mapIframe  = document.querySelector('.map-box iframe');
const mapFallback = document.getElementById('mapFallback');
if (mapIframe) {
  mapIframe.addEventListener('error', () => {
    mapIframe.style.display = 'none';
    if (mapFallback) mapFallback.style.display = 'flex';
  });
}