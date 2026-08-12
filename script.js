/* ==========================================================================
   AEMIREDDY DEEKSHITHA - PREMIUM INTERACTIVE JS (V2)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Glow Cursor Tracker
  initCustomCursor();

  // Initialize Canvas Neural Background
  initBgCanvas();

  // Initialize Typewriter Effect
  initTypewriter();

  // Initialize Code Terminal Simulator
  initTerminalCode();

  // Initialize 3D Card Tilt Effects
  initCardTilt();

  // Initialize Project Filters & Modals
  initProjects();

  // Initialize Navigation & Theme Switcher
  initNavigation();

  // Initialize Contact & Copy Helpers
  initContact();
});

/* --------------------------------------------------------------------------
   1. CUSTOM GLOW CURSOR
   -------------------------------------------------------------------------- */
function initCustomCursor() {
  const dot = document.querySelector('.custom-cursor-dot');
  const aura = document.querySelector('.custom-cursor-aura');

  if (!dot || !aura || window.innerWidth < 992) return;

  let mouseX = 0, mouseY = 0;
  let auraX = 0, auraY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function renderAura() {
    auraX += (mouseX - auraX) * 0.15;
    auraY += (mouseY - auraY) * 0.15;

    aura.style.transform = `translate(${auraX}px, ${auraY}px)`;
    requestAnimationFrame(renderAura);
  }

  renderAura();

  // Scale aura on interactive hover
  const interactables = document.querySelectorAll('a, button, .glass-card, .skill-pill, .filter-btn');
  interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      aura.style.width = '54px';
      aura.style.height = '54px';
      aura.style.borderColor = 'var(--primary)';
    });
    el.addEventListener('mouseleave', () => {
      aura.style.width = '36px';
      aura.style.height = '36px';
      aura.style.borderColor = 'var(--primary-glow)';
    });
  });
}

/* --------------------------------------------------------------------------
   2. CANVAS NEURAL NETWORK & PARTICLE PHYSICS
   -------------------------------------------------------------------------- */
function initBgCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = Math.random() * 2 + 1;
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse repulsion physics
      if (mouse.x !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const angle = Math.atan2(dy, dx);
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= Math.cos(angle) * force * 3;
          this.y -= Math.sin(angle) * force * 3;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56, 189, 248, ${this.alpha})`;
      ctx.fill();
    }
  }

  const particleCount = Math.min(Math.floor(width / 16), 80);
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.18 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   3. TYPEWRITER EFFECT
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const target = document.querySelector('.typewriter-text');
  if (!target) return;

  const words = [
    'AI & Data Science Engineer',
    'Machine Learning Developer',
    'Full-Stack Developer',
    '200+ LeetCode DSA Solver'
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      target.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      target.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 35 : 75;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 450;
    }

    setTimeout(type, delay);
  }

  type();
}

/* --------------------------------------------------------------------------
   4. TERMINAL CODE SIMULATOR
   -------------------------------------------------------------------------- */
function initTerminalCode() {
  const codeLines = [
    '<span class="code-keyword">import</span> numpy <span class="code-keyword">as</span> np',
    '<span class="code-keyword">import</span> pandas <span class="code-keyword">as</span> pd',
    '<span class="code-keyword">from</span> sklearn.model_selection <span class="code-keyword">import</span> train_test_split',
    '<span class="code-keyword">from</span> deekshitha.ai <span class="code-keyword">import</span> PrescriptionOCRModel',
    '',
    '<span class="code-comment"># Initialize AI Prescription Reader</span>',
    'model = PrescriptionOCRModel(accuracy=<span class="code-num">0.985</span>)',
    'model.fit(dataset=<span class="code-str">"prescriptions_data.csv"</span>)',
    '<span class="code-func">print</span>(<span class="code-str">"Status: AI Model Trained Successfully!"</span>)'
  ];

  const terminalContent = document.getElementById('terminal-code-content');
  if (!terminalContent) return;

  let currentLine = 0;
  terminalContent.innerHTML = '';

  function printLine() {
    if (currentLine < codeLines.length) {
      const p = document.createElement('div');
      p.innerHTML = codeLines[currentLine];
      terminalContent.appendChild(p);
      currentLine++;
      setTimeout(printLine, 180);
    }
  }

  printLine();
}

/* --------------------------------------------------------------------------
   5. 3D CARD TILT EFFECT
   -------------------------------------------------------------------------- */
function initCardTilt() {
  const cards = document.querySelectorAll('.project-card, .about-card, .hero-code-terminal');
  if (window.innerWidth < 992) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
  });
}

/* --------------------------------------------------------------------------
   6. NAVIGATION & THEME SWITCHER
   -------------------------------------------------------------------------- */
function initNavigation() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const themeToggle = document.getElementById('theme-toggle');
  const backToTop = document.getElementById('back-to-top');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.className = navMenu.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
      }
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (mobileToggle.querySelector('i')) {
          mobileToggle.querySelector('i').className = 'fas fa-bars';
        }
      });
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const icon = themeToggle.querySelector('i');
      if (icon) {
        icon.className = document.body.classList.contains('light-theme') ? 'fas fa-moon' : 'fas fa-sun';
      }
      showToast(document.body.classList.contains('light-theme') ? 'Switched to Light Mode' : 'Switched to Dark Mode');
    });
  }

  window.addEventListener('scroll', () => {
    if (backToTop) {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }

    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const link = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

      if (link) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   7. PROJECT FILTER & MODAL LOGIC
   -------------------------------------------------------------------------- */
function initProjects() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8. CONTACT & RESUME HELPERS
   -------------------------------------------------------------------------- */
function initContact() {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('sender-name').value;
      const email = document.getElementById('sender-email').value;
      const message = document.getElementById('sender-message').value;

      if (!name || !email || !message) {
        showToast('Please fill out all fields in the contact form.', 'error');
        return;
      }

      showToast(`Thank you, ${name}! Your message has been sent successfully.`);
      contactForm.reset();
    });
  }
}

function copyToClipboard(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`${label} copied to clipboard!`);
  }).catch(err => {
    showToast(`Failed to copy: ${err}`, 'error');
  });
}

function openResumeModal() {
  const modal = document.getElementById('resume-modal');
  if (modal) modal.classList.add('active');
}

function closeResumeModal() {
  const modal = document.getElementById('resume-modal');
  if (modal) modal.classList.remove('active');
}

function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  
  const icon = type === 'error' ? 'fas fa-exclamation-circle' : 'fas fa-check-circle';
  const color = type === 'error' ? 'var(--accent-rose)' : 'var(--primary)';
  
  toast.innerHTML = `
    <i class="${icon}" style="color: ${color}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
