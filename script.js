/* =============================================
   ENERGY UNIVERSE — SCRIPTS
   ============================================= */

// ── PRELOADER ────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
    initParticles();
  }, 1200);
});

// ── NAVBAR SCROLL ────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── CANVAS PARTICLES ─────────────────────────
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');

  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  const COLORS = ['#FF6B00', '#00D4FF', '#00FF88', '#AA00FF', '#FF2244', '#88CCFF'];
  const particles = [];

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 10;
      this.size = Math.random() * 2 + 0.5;
      this.speed = Math.random() * 0.6 + 0.2;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.opacity = Math.random() * 0.6 + 0.1;
      this.vx = (Math.random() - 0.5) * 0.3;
    }
    update() {
      this.y -= this.speed;
      this.x += this.vx;
      if (this.y < -10) this.reset(false);
    }
    draw() {
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
}

// ── SCROLL REVEAL ─────────────────────────────
function initReveal() {
  const els = document.querySelectorAll(
    '.drink-card, .stat-item, .section-header, .spot-left, .spot-right, .cta-inner'
  );
  els.forEach((el, i) => {
    el.classList.add('reveal');
    el.classList.add(`reveal-delay-${(i % 6) + 1}`);
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
}
document.addEventListener('DOMContentLoaded', initReveal);

// ── COUNTER ANIMATION ─────────────────────────
function animateCounter(el, target, duration = 1600) {
  const start = performance.now();
  const isLarge = target >= 10000;
  const step = ts => {
    const progress = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(ease * target);
    el.textContent = isLarge ? (val / 1000000 >= 1
      ? (val / 1000000).toFixed(1) + 'M'
      : val.toLocaleString('ru'))
      : val;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = isLarge && target >= 1000000
      ? (target / 1000000).toFixed(1) + 'M'
      : target;
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const val = parseInt(el.dataset.val, 10);
    animateCounter(el, val);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-val]').forEach(el => counterObserver.observe(el));

// ── COUNTDOWN TIMER ───────────────────────────
(function startCountdown() {
  let total = 23 * 3600 + 47 * 60 + 12;
  const el = document.getElementById('countdown');
  if (!el) return;
  setInterval(() => {
    if (total <= 0) total = 86399;
    total--;
    const h = String(Math.floor(total / 3600)).padStart(2, '0');
    const m = String(Math.floor((total % 3600) / 60)).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    el.textContent = `${h}:${m}:${s}`;
  }, 1000);
})();

// ── SPARKS RANDOM DIRECTION ───────────────────
document.querySelectorAll('.spark').forEach(s => {
  s.style.setProperty('--sx', Math.random().toFixed(2));
  s.style.setProperty('--sy', Math.random().toFixed(2));
});

// ── 3D TILT on drink cards ─────────────────────
document.querySelectorAll('.drink-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `
      translateY(-10px) scale(1.01)
      rotateX(${-y * 10}deg)
      rotateY(${x * 10}deg)
    `;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── SMOOTH ANCHOR SCROLL ──────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── CTA MINI CANS HOVER STAGGER ───────────────
document.querySelectorAll('.cta-can').forEach((can, i) => {
  can.addEventListener('mouseenter', () => {
    can.style.transitionDelay = '0ms';
  });
  can.addEventListener('mouseleave', () => {
    can.style.transitionDelay = `${i * 30}ms`;
  });
});

// ── BUTTON RIPPLE ─────────────────────────────
document.querySelectorAll('.btn, .card-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const ripple = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    ripple.style.cssText = `
      position:absolute;
      width:${size}px;height:${size}px;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top - size/2}px;
      background:rgba(255,255,255,0.25);
      border-radius:50%;
      transform:scale(0);
      animation:ripple 0.6s ease-out;
      pointer-events:none;
    `;
    if (!btn.style.position) btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// inject ripple keyframe
const style = document.createElement('style');
style.textContent = `@keyframes ripple{to{transform:scale(1);opacity:0;}}`;
document.head.appendChild(style);

// ── MAMONTOV SPOTLIGHT PARALLAX ───────────────
window.addEventListener('scroll', () => {
  const scene = document.querySelector('.spot-can-scene');
  if (!scene) return;
  const rect = scene.getBoundingClientRect();
  const center = window.innerHeight / 2;
  const offset = (rect.top + rect.height / 2 - center) * 0.04;
  document.querySelector('.spot-can-3d').style.transform =
    `rotate(${-3 + offset}deg) translateY(${offset * 5}px)`;
});
