/* =============================================
   SUSHANK CHANDEL — PORTFOLIO SCRIPT
   ============================================= */

/* ---- Loader ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2000);
});

/* ---- Year ---- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---- Custom Cursor ---- */
const dot   = document.getElementById('cursorDot');
const ring  = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  dot.style.left  = mouseX + 'px';
  dot.style.top   = mouseY + 'px';
});
(function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a, button, .glass-card').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('expanded'));
  el.addEventListener('mouseleave', () => ring.classList.remove('expanded'));
});

/* ---- Particles Canvas ---- */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.4 + 0.05;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59,130,246,${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 100; i++) particles.push(new Particle());

  function connect() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 100) {
          ctx.strokeStyle = `rgba(59,130,246,${0.06 * (1 - d / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    connect();
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ---- Typing Animation ---- */
(function typingEffect() {
  const phrases = [
    'Oracle APEX Applications',
    'SQL & PL/SQL Solutions',
    'Oracle Cloud Environments',
    'Responsive Web Experiences',
    'Enterprise EBS Solutions',
    'BI Publisher Reports'
  ];
  const el = document.getElementById('typedText');
  let pi = 0, ci = 0, deleting = false;

  function type() {
    const phrase = phrases[pi];
    el.textContent = deleting
      ? phrase.substring(0, ci--)
      : phrase.substring(0, ci++);

    if (!deleting && ci === phrase.length + 1) {
      setTimeout(() => { deleting = true; type(); }, 2000);
      return;
    }
    if (deleting && ci === 0) {
      deleting = false;
      pi = (pi + 1) % phrases.length;
    }
    setTimeout(type, deleting ? 40 : 80);
  }
  type();
})();

/* ---- Navbar Scroll ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
  updateActiveNav();
});

/* ---- Active Nav ---- */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  links.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
}

/* ---- Hamburger ---- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(l => {
  l.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* ---- Theme Toggle ---- */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const savedTheme  = localStorage.getItem('sc-theme') || 'dark';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : '');
  themeIcon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
  localStorage.setItem('sc-theme', theme);
}
applyTheme(savedTheme);
themeToggle.addEventListener('click', () => {
  const current = localStorage.getItem('sc-theme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

/* ---- Back to Top ---- */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---- Intersection Observer: Reveal ---- */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right')
  .forEach(el => revealObserver.observe(el));

/* ---- Skill Bars ---- */
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      skillObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skills-column')
  .forEach(col => skillObserver.observe(col));

/* ---- Counter Animation ---- */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  let current = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 40);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-target]').forEach(animateCounter);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.about-stats, .resume-stats')
  .forEach(el => counterObserver.observe(el));

/* ---- Resume Modal ---- */
const resumeModal   = document.getElementById('resumeModal');
const viewResumeBtn = document.getElementById('viewResumeBtn');
const viewCvHero    = document.getElementById('viewCvHero');
const closeModal    = document.getElementById('closeModal');
const openFullPdf   = document.getElementById('openFullPdf');

function openModal() { resumeModal.classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeModalFn() { resumeModal.classList.remove('active'); document.body.style.overflow = ''; }

viewResumeBtn && viewResumeBtn.addEventListener('click', openModal);
viewCvHero    && viewCvHero.addEventListener('click', openModal);
closeModal    && closeModal.addEventListener('click', closeModalFn);
resumeModal   && resumeModal.addEventListener('click', e => { if (e.target === resumeModal) closeModalFn(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModalFn(); });

/* ---- Open PDF in new tab ---- */
openFullPdf && openFullPdf.addEventListener('click', () => {
  window.open('assets/resume/Sushank_Chandel_Resume.pdf', '_blank');
});

/* ---- Download button icon animation ---- */
const dlBtn  = document.getElementById('downloadResumeBtn');
const dlIcon = document.getElementById('dlIcon');
if (dlBtn && dlIcon) {
  dlBtn.addEventListener('click', () => {
    dlIcon.className = 'fas fa-check';
    dlBtn.style.background = 'rgba(34,197,94,0.15)';
    dlBtn.style.borderColor = 'rgba(34,197,94,0.4)';
    dlBtn.style.color = '#22c55e';
    setTimeout(() => {
      dlIcon.className = 'fas fa-download';
      dlBtn.style.background = '';
      dlBtn.style.borderColor = '';
      dlBtn.style.color = '';
    }, 2500);
  });
}

/* ---- PDF iframe fallback ---- */
const pdfIframe  = document.getElementById('resumeIframe');
const pdfFallback = document.getElementById('pdfFallback');
if (pdfIframe) {
  pdfIframe.addEventListener('error', () => {
    pdfIframe.style.display = 'none';
    pdfFallback && pdfFallback.classList.add('show');
  });
}

/* =============================================
   EMAILJS CONTACT FORM
   ============================================= */

/*
  ┌─────────────────────────────────────────────────────┐
  │            EMAILJS SETUP INSTRUCTIONS               │
  │                                                     │
  │  1. Go to https://www.emailjs.com/ and create       │
  │     a free account.                                 │
  │                                                     │
  │  2. Add an Email Service (Gmail recommended):       │
  │     Dashboard → Email Services → Add New Service    │
  │     → Gmail → Connect your Gmail account            │
  │     Note your SERVICE_ID (e.g. "service_abc123")    │
  │                                                     │
  │  3. Create an Email Template:                       │
  │     Dashboard → Email Templates → Create New        │
  │     Template content:                               │
  │       To: sushankchandel004@gmail.com               │
  │       Subject: {{subject}}                          │
  │       Body:                                         │
  │         From: {{from_name}} <{{from_email}}>        │
  │         Message: {{message}}                        │
  │     Note your TEMPLATE_ID (e.g. "template_xyz789") │
  │                                                     │
  │  4. Get your Public Key:                            │
  │     Account → General → Public Key                  │
  │     (e.g. "abcDEF123ghiJKL")                       │
  │                                                     │
  │  5. Replace the three placeholder values below      │
  │     with your actual IDs and save.                  │
  └─────────────────────────────────────────────────────┘
*/

const EMAILJS_PUBLIC_KEY  = 'h2K22iKCS4fN8a-94';     // ← replace
const EMAILJS_SERVICE_ID  = 'service_p06z9wv';     // ← replace
const EMAILJS_TEMPLATE_ID = 'template_cwrqbvw';    // ← replace

emailjs.init(EMAILJS_PUBLIC_KEY);

const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('formStatus');
const submitBtn   = document.getElementById('submitBtn');
const btnText     = document.getElementById('btnText');
const btnLoader   = document.getElementById('btnLoader');

function setLoading(loading) {
  btnText.style.display   = loading ? 'none' : 'flex';
  btnLoader.style.display = loading ? 'flex' : 'none';
  submitBtn.disabled = loading;
}
function showStatus(msg, type) {
  formStatus.textContent = msg;
  formStatus.className   = 'form-status ' + type;
  setTimeout(() => { formStatus.className = 'form-status'; }, 5000);
}

function validateForm(data) {
  if (!data.from_name.trim())  return 'Please enter your name.';
  if (!data.from_email.trim()) return 'Please enter your email.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.from_email)) return 'Please enter a valid email.';
  if (!data.subject.trim())    return 'Please enter a subject.';
  if (!data.message.trim())    return 'Please enter a message.';
  return null;
}

contactForm && contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const data = {
    from_name:  document.getElementById('fromName').value,
    from_email: document.getElementById('fromEmail').value,
    subject:    document.getElementById('subject').value,
    message:    document.getElementById('message').value
  };

  const error = validateForm(data);
  if (error) { showStatus(error, 'error'); return; }

  if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
    showStatus('⚙️ EmailJS not configured yet. Please follow the setup instructions in script.js.', 'error');
    return;
  }

  setLoading(true);

  // sendForm passes the DOM form so EmailJS reads `name` attrs directly — more reliable than a plain object
  emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
    .then(() => {
      setLoading(false);
      showStatus('✅ Message sent successfully! I\'ll get back to you soon.', 'success');
      contactForm.reset();
    })
    .catch(err => {
      setLoading(false);

      // Surface real error code for diagnosis
      const code   = err && (err.status || err.code)   || '';
      const detail = err && (err.text  || err.message) || JSON.stringify(err);
      console.error('EmailJS error | status:', code, '| detail:', detail);
      if (code === 400) console.warn('EmailJS 400 → template variable names may not match field name= attributes.');
      if (code === 401) console.warn('EmailJS 401 → Public Key wrong or account suspended.');
      if (code === 402) console.warn('EmailJS 402 → Monthly quota exceeded (free plan = 200/mo).');
      if (code === 403) console.warn('EmailJS 403 → Service not linked to template. Check dashboard.emailjs.com/admin');
      if (code === 422) console.warn('EmailJS 422 → Gmail needs re-authorization at dashboard.emailjs.com/admin/email-services');

      const mailto = 'mailto:sushankchandel004@gmail.com'
        + '?subject=' + encodeURIComponent(data.subject)
        + '&body=' + encodeURIComponent(
            'From: ' + data.from_name + ' <' + data.from_email + '>\n\n' + data.message
          );
      formStatus.innerHTML =
        '❌ Could not send automatically'
        + (code ? ' <span class="err-code">(error ' + code + ')</span>' : '') + '. '
        + '<a href="' + mailto + '" class="mailto-fallback">Click here to email directly ↗</a>'
        + ' — your message is pre-filled.';
      formStatus.className = 'form-status error';
      setTimeout(() => { formStatus.className = 'form-status'; }, 15000);
    });
});

/* ---- Smooth scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

/* ---- Stagger reveal delays for grids ---- */
document.querySelectorAll('.projects-grid .project-card, .services-grid .service-card, .certs-grid .cert-card').forEach((el, i) => {
  el.style.transitionDelay = (i * 0.08) + 's';
});
