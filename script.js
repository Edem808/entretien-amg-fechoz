// ============================
// SPOTLIGHT CURSOR
// ============================
const spotlight = document.getElementById('spotlight');

document.addEventListener('mousemove', (e) => {
  spotlight.style.left = e.clientX + 'px';
  spotlight.style.top = e.clientY + 'px';
  document.documentElement.style.setProperty('--cx', e.clientX + 'px');
  document.documentElement.style.setProperty('--cy', e.clientY + 'px');
});

// ============================
// CURTAIN INTRO
// ============================
function openCurtain() {
  const curtain = document.getElementById('curtain');
  const main = document.getElementById('mainWrapper');

  curtain.classList.add('curtain--open');
  main.classList.add('visible');

  setTimeout(() => {
    curtain.classList.add('curtain--hidden');
    initScrollReveal();
    initChecklist();
    initNav();
  }, 1400);
}

// Auto-open after short delay for accessibility
setTimeout(() => {
  const curtain = document.getElementById('curtain');
  if (!curtain.classList.contains('curtain--open')) {
    // Keep curtain — user can click
  }
}, 100);

// ============================
// NAVIGATION SCROLL EFFECT
// ============================
function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
    } else {
      nav.style.boxShadow = 'none';
    }
  });

  // Active link tracking
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--gold-light)';
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
}

// ============================
// Q&A TOGGLE
// ============================
function toggleQA(el) {
  const isOpen = el.classList.contains('open');

  // Close all in same phase
  const phase = el.closest('.qa-phase');
  phase.querySelectorAll('.qa-item.open').forEach(item => {
    item.classList.remove('open');
  });

  if (!isOpen) {
    el.classList.add('open');
  }
}

// ============================
// SCROLL REVEAL
// ============================
function initScrollReveal() {
  // Add reveal class to elements
  const elements = document.querySelectorAll(
    '.card, .atout-card, .qa-item, .question-card, .idea-card, .posture-card, .ref-item, .insight-box, .pitch-box, .references-block, .section-header, .qa-phase, .questions-grid, .ideas-section, .checklist-wrapper, .posture-grid'
  );

  elements.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 6) * 0.07}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => observer.observe(el));
}

// ============================
// CHECKLIST PROGRESS
// ============================
function initChecklist() {
  const checkboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]');
  const bar = document.getElementById('progressBar');
  const label = document.getElementById('progressLabel');
  const total = checkboxes.length;

  function updateProgress() {
    const checked = document.querySelectorAll('.checklist-item input:checked').length;
    const pct = (checked / total) * 100;
    bar.style.width = pct + '%';
    label.textContent = `${checked} / ${total} complété${checked > 1 ? 's' : ''}`;

    if (checked === total) {
      bar.style.background = 'linear-gradient(90deg, #4ecdc4 0%, #44cf6c 100%)';
      bar.style.boxShadow = '0 0 12px #4ecdc4';
      label.textContent = '✓ Tout est prêt ! Bonne chance 🎭';
    } else {
      bar.style.background = '';
      bar.style.boxShadow = '';
    }
  }

  checkboxes.forEach(cb => {
    cb.addEventListener('change', updateProgress);
  });

  updateProgress();
}

// ============================
// TOGGLE PROGRESS PANEL
// ============================
function toggleProgress() {
  const wrap = document.getElementById('progressWrap');
  wrap.style.display = wrap.style.display === 'none' ? 'block' : 'none';
}

// ============================
// SMOOTH ANCHOR LINKS
// ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================
// FLOATING PARTICLES
// ============================
function createParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: rgba(176, 141, 87, ${Math.random() * 0.4 + 0.1});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      pointer-events: none;
      animation: float ${Math.random() * 10 + 8}s ease-in-out infinite;
      animation-delay: ${Math.random() * -10}s;
    `;
    hero.appendChild(p);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes float {
      0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.3; }
      25% { transform: translateY(-${Math.random() * 30 + 10}px) translateX(${Math.random() * 20 - 10}px); opacity: 0.8; }
      50% { transform: translateY(-${Math.random() * 20 + 5}px) translateX(${Math.random() * 30 - 15}px); opacity: 0.5; }
      75% { transform: translateY(${Math.random() * 15 + 5}px) translateX(${Math.random() * 20 - 10}px); opacity: 0.7; }
    }
  `;
  document.head.appendChild(style);
}

createParticles();
