/* ============================================================
   SHIVAMANI PORTFOLIO — MAIN JAVASCRIPT (ENHANCED UNIQUE)
   ============================================================ */

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursor-trail');
let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  // Mouse spotlight follows cursor
  const spotlight = document.getElementById('mouse-spotlight');
  if (spotlight) {
    spotlight.style.left = e.clientX + 'px';
    spotlight.style.top = e.clientY + 'px';
  }
});

function animateCursorTrail() {
  cursorTrail.style.left = mouseX + 'px';
  cursorTrail.style.top = mouseY + 'px';
  requestAnimationFrame(animateCursorTrail);
}
animateCursorTrail();

// Hover effect on interactive elements
document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card, .about-card, .contact-link-item').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// ===== UNIQUE: SCROLL PROGRESS BAR =====
const scrollProgress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (window.scrollY / scrollHeight) * 100;
  scrollProgress.style.width = scrolled + '%';
});

// ===== UNIQUE: DYNAMIC TIME-BASED GREETING =====
(function setGreeting() {
  const hour = new Date().getHours();
  const el = document.getElementById('heroGreeting');
  let greeting = '';
  if (hour >= 5 && hour < 12) greeting = 'Good Morning ☀️';
  else if (hour >= 12 && hour < 17) greeting = 'Good Afternoon 🌤️';
  else if (hour >= 17 && hour < 21) greeting = 'Good Evening 🌆';
  else greeting = 'Hey, Night Owl 🌙';
  if (el) el.textContent = greeting;
})();

// ===== NEURAL NETWORK PARTICLES (with connections) =====
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
const CONNECTION_DISTANCE = 120;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.8 + 0.4;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.5 + 0.15;
    this.color = Math.random() > 0.5 ? '59,130,246' : '34,211,238';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    // Mouse repulsion (unique)
    const dx = this.x - mouseX;
    const dy = this.y - mouseY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 150) {
      this.x += (dx / dist) * 1.5;
      this.y += (dy / dist) * 1.5;
    }
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = `rgba(${this.color},1)`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < 90; i++) particles.push(new Particle());

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < CONNECTION_DISTANCE) {
        const opacity = (1 - dist / CONNECTION_DISTANCE) * 0.15;
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.strokeStyle = 'rgba(59,130,246,1)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== TYPED TEXT =====
const roles = [
  'Machine Learning Engineer',
  'AI Developer',
  'Data Scientist',
  'Deep Learning Builder'
];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typed-text');

function typeEffect() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.slice(0, charIndex--);
  } else {
    typedEl.textContent = current.slice(0, charIndex++);
  }
  let delay = isDeleting ? 40 : 85;
  if (!isDeleting && charIndex > current.length) {
    isDeleting = true; delay = 2000;
  } else if (isDeleting && charIndex < 0) {
    isDeleting = false; charIndex = 0;
    roleIndex = (roleIndex + 1) % roles.length; delay = 500;
  }
  setTimeout(typeEffect, delay);
}
typeEffect();

// ===== STAT COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.hero-stat-num').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const isDecimal = target % 1 !== 0;
    const duration = 2000;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = isDecimal ? val.toFixed(2) : Math.floor(val);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}
const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) { animateCounters(); heroObserver.disconnect(); }
}, { threshold: 0.5 });
heroObserver.observe(document.getElementById('hero'));

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.skill-level-fill').forEach(fill => {
        fill.style.width = fill.dataset.w + '%';
      });
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
  revealObserver.observe(el);
});

// ===== UNIQUE: 3D TILT EFFECT ON CARDS =====
function init3DTilt() {
  const cards = document.querySelectorAll('.project-card, .about-card, .cert-card');
  cards.forEach(card => {
    card.classList.add('tilt-card');
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    });
  });
}
init3DTilt();

// ===== UNIQUE: MAGNETIC BUTTON EFFECT =====
document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0,0)';
  });
});

// ===== SKILLS TABS =====
function switchTab(id, btn) {
  document.querySelectorAll('.skills-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.skills-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const panel = document.getElementById('panel-' + id);
  panel.classList.add('active');
  panel.querySelectorAll('.skill-level-fill').forEach(fill => {
    fill.style.width = '0';
    setTimeout(() => { fill.style.width = fill.dataset.w + '%'; }, 50);
  });
  panel.querySelectorAll('.reveal, .reveal-scale').forEach(el => {
    el.classList.remove('visible');
    setTimeout(() => el.classList.add('visible'), 100);
  });
}

// ===== NAV SCROLL EFFECT + ACTIVE LINK =====
const nav = document.getElementById('nav');
const allSections = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  // Nav opacity
  nav.style.background = window.scrollY > 80 ? 'rgba(5,5,9,0.95)' : 'rgba(5,5,9,0.7)';
  // Back to top
  const btt = document.getElementById('backToTop');
  if (window.scrollY > 500) btt.classList.add('visible');
  else btt.classList.remove('visible');
  // Active nav link
  let current = '';
  allSections.forEach(section => {
    const top = section.offsetTop - 200;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  allNavLinks.forEach(link => {
    link.classList.remove('active-nav');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active-nav');
  });
});

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== BACK TO TOP =====
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== CONTACT FORM =====
function handleForm(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    document.getElementById('contactForm').reset();
    btn.textContent = 'Send Message →';
    btn.disabled = false;
    const success = document.getElementById('form-success');
    success.style.display = 'block';
    setTimeout(() => { success.style.display = 'none'; }, 5000);
  }, 1200);
}

// ===== INIT SKILL BARS =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('#panel-ml .skill-level-fill').forEach(fill => {
      fill.style.width = fill.dataset.w + '%';
    });
  }, 600);
});

// ===== SMOOTH ANCHOR SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== UNIQUE: EASTER EGG (Konami Code) =====
const konamiCode = [38,38,40,40,37,39,37,39,66,65];
let konamiIndex = 0;
document.addEventListener('keydown', (e) => {
  if (e.keyCode === konamiCode[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konamiCode.length) {
      konamiIndex = 0;
      document.body.style.animation = 'none';
      document.querySelectorAll('.hero-name, .section-title').forEach(el => {
        el.style.background = 'linear-gradient(90deg, var(--c1), var(--c2), var(--c4), var(--c3))';
        el.style.backgroundClip = 'text';
        el.style.webkitBackgroundClip = 'text';
        el.style.color = 'transparent';
        el.style.backgroundSize = '200% auto';
        el.style.animation = 'gradient-rotate 3s linear infinite';
      });
      console.log('%c 🎮 KONAMI CODE ACTIVATED! Rainbow mode! ', 'color:#FF6B6B;font-size:14px;font-weight:bold;background:#0A0A12;padding:8px;border-radius:4px;');
    }
  } else {
    konamiIndex = 0;
  }
});

console.log('%c 🧠 Siddhardha Vanam — Portfolio', 'color:#00FFB3;font-family:monospace;font-size:18px;font-weight:bold;');
console.log('%c Machine Learning Engineer · AI Developer · Data Scientist | IIIT Sri City', 'color:#00D4FF;font-family:monospace;');
console.log('%c Try the Konami Code! ↑↑↓↓←→←→BA', 'color:#7B5EA7;font-family:monospace;font-size:11px;');