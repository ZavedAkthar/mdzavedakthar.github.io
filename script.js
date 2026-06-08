/* ===== CUSTOM CURSOR ===== */
const dot = document.createElement('div');
dot.className = 'cursor-dot';
const ring = document.createElement('div');
ring.className = 'cursor-ring';
document.body.appendChild(dot);
document.body.appendChild(ring);

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = mouseX + 'px';
  dot.style.top  = mouseY + 'px';
});

(function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card, .contact-card, .tags span').forEach(el => {
  el.addEventListener('mouseenter', () => { dot.classList.add('hovered'); ring.classList.add('hovered'); });
  el.addEventListener('mouseleave', () => { dot.classList.remove('hovered'); ring.classList.remove('hovered'); });
});

/* ===== GLITTER PARTICLES ===== */
const canvas = document.createElement('canvas');
canvas.id = 'glitter-canvas';
document.body.prepend(canvas);
const ctx = canvas.getContext('2d');

canvas.width  = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
});

const COLORS = [
  'rgba(192,57,43,',
  'rgba(255,100,80,',
  'rgba(123,28,28,',
  'rgba(255,200,180,',
  'rgba(220,80,60,',
];

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x     = Math.random() * canvas.width;
    this.y     = Math.random() * canvas.height;
    this.size  = Math.random() * 2.2 + 0.4;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.alpha = Math.random() * 0.7 + 0.1;
    this.blinkSpeed = Math.random() * 0.02 + 0.005;
    this.blinkDir   = 1;
    this.twinkle    = Math.random() > 0.5;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.twinkle) {
      this.alpha += this.blinkSpeed * this.blinkDir;
      if (this.alpha > 0.9 || this.alpha < 0.05) this.blinkDir *= -1;
    }
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color + this.alpha + ')';
    ctx.fill();

    // star glint on bigger particles
    if (this.size > 1.5) {
      ctx.beginPath();
      ctx.moveTo(this.x - this.size * 2.5, this.y);
      ctx.lineTo(this.x + this.size * 2.5, this.y);
      ctx.moveTo(this.x, this.y - this.size * 2.5);
      ctx.lineTo(this.x, this.y + this.size * 2.5);
      ctx.strokeStyle = this.color + (this.alpha * 0.4) + ')';
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
  }
}

const particles = Array.from({ length: 120 }, () => new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ===== MOUSE BURST ===== */
document.addEventListener('click', e => {
  for (let i = 0; i < 10; i++) {
    const burst = new Particle();
    burst.x = e.clientX;
    burst.y = e.clientY;
    burst.size = Math.random() * 3 + 1;
    burst.speedX = (Math.random() - 0.5) * 4;
    burst.speedY = (Math.random() - 0.5) * 4;
    burst.alpha = 0.9;
    particles.push(burst);
    setTimeout(() => particles.splice(particles.indexOf(burst), 1), 1000);
  }
});

/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* ===== HAMBURGER ===== */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ===== ACTIVE NAV HIGHLIGHT ===== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
      entry.target.classList.add('section-active');
    } else {
      entry.target.classList.remove('section-active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => navObserver.observe(s));

/* ===== SCROLL REVEAL ===== */
document.querySelectorAll('.section > *:not(.section-label)').forEach(el => {
  el.classList.add('reveal');
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));