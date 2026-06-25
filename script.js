/* ============================================
   Muhammad Zohaib Khan - Trading Portfolio
   Vanilla JavaScript — All Interactions
   ============================================ */

/* ---- Loading Screen ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const ls = document.getElementById('loading-screen');
    if (ls) ls.classList.add('hidden');
  }, 1900);
});

/* ---- Scroll Progress Bar ---- */
window.addEventListener('scroll', () => {
  const progress = document.getElementById('scroll-progress');
  const total = document.documentElement.scrollHeight - window.innerHeight;
  if (progress && total > 0) {
    progress.style.width = (window.scrollY / total * 100) + '%';
  }
});

/* ---- Navbar Scroll Effect ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  // Back to Top
  const bt = document.getElementById('back-top');
  if (window.scrollY > 400) {
    bt.classList.add('visible');
  } else {
    bt.classList.remove('visible');
  }
});

/* ---- Hamburger Menu ---- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('active', open);
  hamburger.setAttribute('aria-expanded', open.toString());
});
// Close mobile menu when link clicked
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ---- Typing Effect ---- */
const typingEl = document.getElementById('typing-text');
const phrases = ['Spot Trader', 'Chart Analyst', 'Crypto Trader', 'Price Action Student'];
let phraseIdx = 0, charIdx = 0, deleting = false;
function typeLoop() {
  const current = phrases[phraseIdx];
  if (!deleting) {
    typingEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typingEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 60 : 90);
}
setTimeout(typeLoop, 2100);

/* ---- Fade-In on Scroll (Intersection Observer) ---- */
const fadeEls = document.querySelectorAll('.fade-in');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
fadeEls.forEach(el => fadeObserver.observe(el));

/* ---- Animated Skill Bars ---- */
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const target = fill.getAttribute('data-width');
      setTimeout(() => {
        fill.style.width = target + '%';
      }, 150);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });
skillFills.forEach(fill => skillObserver.observe(fill));

/* ---- Counter Animation ---- */
function animateCounter(el, target, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const interval = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + (target === 100 ? '' : '');
      clearInterval(interval);
      return;
    }
    el.textContent = Math.floor(start);
  }, 16);
}
const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'));
      animateCounter(el, target, 1200);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

/* ---- Ripple Button Effect ---- */
function ripple(e, btn) {
  const r = document.createElement('span');
  r.className = 'ripple';
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size/2}px;top:${e.clientY - rect.top - size/2}px`;
  btn.appendChild(r);
  setTimeout(() => r.remove(), 700);
}

/* ---- Modal ---- */
function openModal(src, title, subtitle) {
  const overlay = document.getElementById('modal-overlay');
  const img = document.getElementById('modal-img');
  const titleEl = document.getElementById('modal-title-text');
  img.src = src;
  img.alt = title;
  titleEl.textContent = title + (subtitle ? ' · ' + subtitle : '');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}
function closeModalOnBg(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ---- Contact Form Simulation ---- */
function sendMessage(e, btn) {
  ripple(e, btn);
  const name = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  const subject = document.getElementById('cf-subject').value.trim();
  const message = document.getElementById('cf-message').value.trim();
  if (!name || !email || !message) {
    btn.textContent = '⚠️ Please fill required fields';
    btn.style.background = '#FF6B35';
    setTimeout(() => {
      btn.textContent = 'Send Message 🚀';
      btn.style.background = '';
    }, 2000);
    return;
  }
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '✅ Sent!';
    document.getElementById('form-success').style.display = 'block';
    document.getElementById('cf-name').value = '';
    document.getElementById('cf-email').value = '';
    document.getElementById('cf-subject').value = '';
    document.getElementById('cf-message').value = '';
    setTimeout(() => {
      btn.textContent = 'Send Message 🚀';
      btn.disabled = false;
      btn.style.background = '';
      document.getElementById('form-success').style.display = 'none';
    }, 4000);
  }, 1500);
}

/* ---- Animated Candlestick Canvas Background ---- */
(function() {
  const canvas = document.getElementById('candlestickCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let candles = [];
  let W, H;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    initCandles();
  }

  function randomBetween(a, b) { return a + Math.random() * (b - a); }

  function initCandles() {
    candles = [];
    const count = Math.floor(W / 28);
    for (let i = 0; i < count; i++) {
      candles.push(makeCandle(i * 28 + 14, true));
    }
  }

  function makeCandle(x, positioned) {
    const bullish = Math.random() > 0.4;
    const bodyH = randomBetween(14, 50);
    const y = positioned ? randomBetween(H * 0.15, H * 0.85) : H + 80;
    return {
      x,
      y,
      bodyH,
      wickTop: randomBetween(4, 18),
      wickBot: randomBetween(4, 18),
      bullish,
      speed: randomBetween(0.18, 0.45),
      opacity: randomBetween(0.04, 0.13),
      width: randomBetween(8, 14),
    };
  }

  function drawCandle(c) {
    const halfW = c.width / 2;
    ctx.save();
    ctx.globalAlpha = c.opacity;
    const color = c.bullish ? '#00E676' : '#FF5252';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.2;
    // Wick
    ctx.beginPath();
    ctx.moveTo(c.x, c.y - c.bodyH / 2 - c.wickTop);
    ctx.lineTo(c.x, c.y + c.bodyH / 2 + c.wickBot);
    ctx.stroke();
    // Body
    ctx.fillRect(c.x - halfW, c.y - c.bodyH / 2, c.width, c.bodyH);
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    candles.forEach((c, i) => {
      drawCandle(c);
      c.y -= c.speed;
      if (c.y + c.bodyH / 2 + c.wickBot < -10) {
        // Reset candle to bottom
        const newC = makeCandle(c.x, false);
        candles[i] = newC;
      }
    });
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  resize();
  animate();
})();

/* ---- Smooth scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});