/* ==========================================================================
   PORTFOLIO INTERACTIVE SCRIPTS
   Touch flip support, dynamic typing, category filtering, theme switcher
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DYNAMIC TYPING EFFECT
  const typedTextEl = document.getElementById('typed-text');
  const phrases = [
    'Building Intelligent Systems & Agentic AI',
    'Crafting Robust Backends with FastAPI & PostgreSQL',
    'Algorithmic Problem Solving in Java (~100+ LeetCode)',
    'Leading High-Performance Tech & Robotics Teams',
    'Investigating Hidden Vulnerabilities & CTFs'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 75;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
      typedTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 35;
    } else {
      typedTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 75;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typingDelay = 1800; // Pause at end of phrase
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingDelay = 400; // Pause before typing new phrase
    }

    setTimeout(typeEffect, typingDelay);
  }
  if (typedTextEl) {
    typeEffect();
  }

  // 2. 3D FLIP CARDS INTERACTION (Click & Tap Support for Mobile / Desktop)
  const flipCards = document.querySelectorAll('.flip-card');
  flipCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't toggle flip if clicking an external link inside the back card
      if (e.target.closest('a')) {
        return;
      }
      card.classList.toggle('flipped');
    });
  });

  // 3. NAVBAR SCROLL EFFECT & ACTIVE LINK SPY
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll Spy
    let currentId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });

  // 4. MOBILE MENU TOGGLE
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  // 5. AWARDS & ACHIEVEMENTS FILTER
  const filterBtns = document.querySelectorAll('.filter-btn');
  const awardCards = document.querySelectorAll('.award-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      awardCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 6. TOAST NOTIFICATION UTILITY
  const toast = document.getElementById('toast');
  function showToast(message, duration = 3000) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  // 7. COPY EMAIL BUTTON
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('codeloki64@gmail.com').then(() => {
        showToast('✓ Copied to clipboard: codeloki64@gmail.com');
      }).catch(() => {
        showToast('Email: codeloki64@gmail.com');
      });
    });
  }

  // 8. RESUME BUTTON
  const resumeBtn = document.getElementById('resume-btn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const resumeUrl = 'assets/resume.pdf';
      fetch(resumeUrl, { method: 'HEAD' })
        .then(response => {
          if (response.ok) {
            window.open(resumeUrl, '_blank');
          } else {
            showToast('📄 Add resume.pdf to D:/Portfolio/assets to view it directly.');
          }
        })
        .catch(() => {
          showToast('📄 Add resume.pdf to D:/Portfolio/assets to view it directly.');
        });
    });
  }

  // 9. CONTACT FORM SUBMISSION HANDLER
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      showToast(`⚡ Message ready! Opening email client...`);

      setTimeout(() => {
        const mailtoLink = `mailto:codeloki64@gmail.com?subject=${encodeURIComponent(subject + ' — from ' + name)}&body=${encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message)}`;
        window.location.href = mailtoLink;
      }, 500);
    });
  }

  // 10. LIGHT / DARK MODE TOGGLE
  const themeBtn = document.getElementById('theme-btn');
  const themeIcon = document.getElementById('theme-icon');

  function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    if (themeIcon) {
      if (theme === 'light') {
        themeIcon.className = 'fa-solid fa-moon';
        if (themeBtn) themeBtn.setAttribute('title', 'Switch to Dark Mode');
      } else {
        themeIcon.className = 'fa-solid fa-sun';
        if (themeBtn) themeBtn.setAttribute('title', 'Switch to Light Mode');
      }
    }
  }

  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.body.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      showToast(next === 'light' ? '☀️ Switched to Light Mode' : '🌙 Switched to Dark Mode');
    });
  }
});


/* ==========================================================================
   11. ABOUT ME AUTO-TYPING TERMINAL (STARTS ON PAGE LOAD)
   ========================================================================== */
(function () {
  function initAboutTerminal() {
    const outputEl = document.getElementById('about-terminal-output');
    const replayBtn = document.getElementById('replay-terminal-btn');
    if (!outputEl) return;

    const segments = [
      { text: '> Curious Developer, Problem Solver, Team Catalyst\n\n', cls: 't-heading' },
      { text: 'I am an undergraduate CSE student at ' },
      { text: 'Techno International Newtown', cls: 't-highlight' },
      { text: ' (Batch 2024-2028), working at the crossroads of robust backend engineering, disciplined ' },
      { text: 'Java DSA', cls: 't-highlight' },
      { text: ', and exploratory ML systems.\n\n' },
      { text: 'In high-stakes environments, I spearhead backend pipelines for ' },
      { text: 'Neurasync', cls: 't-highlight' },
      { text: ' (border security ML), pilot robotic arms with ' },
      { text: '"404 Bots Not Found"', cls: 't-highlight' },
      { text: ' at Jadavpur University, and crack hidden layers in cybersecurity CTFs.\n\n' },
      { text: 'Current trajectory: ' },
      { text: 'Agentic AI architectures', cls: 't-highlight' },
      { text: ' & ' },
      { text: 'high-precision Image Recognition', cls: 't-highlight' },
      { text: ' — building autonomous systems that act in real-world contexts.' }
    ];

    let typingTimer = null;

    function runTyping() {
      if (typingTimer) clearTimeout(typingTimer);
      outputEl.innerHTML = '';

      let segIdx = 0;
      let charIdx = 0;
      let currentSpan = null;

      function step() {
        if (segIdx >= segments.length) return;

        const seg = segments[segIdx];
        if (charIdx === 0) {
          if (seg.cls) {
            currentSpan = document.createElement('span');
            currentSpan.className = seg.cls;
            outputEl.appendChild(currentSpan);
          } else {
            currentSpan = document.createTextNode('');
            outputEl.appendChild(currentSpan);
          }
        }

        const ch = seg.text[charIdx];
        if (seg.cls) {
          currentSpan.textContent += ch;
        } else {
          currentSpan.nodeValue += ch;
        }

        charIdx++;
        if (charIdx >= seg.text.length) {
          segIdx++;
          charIdx = 0;
        }

        // Fast, crisp terminal cadence
        const delay = ch === '\n' ? 70 : (ch === '.' || ch === ',' ? 36 : 13);
        typingTimer = setTimeout(step, delay);
      }

      step();
    }

    // Start typing immediately on page load
    runTyping();

    if (replayBtn) {
      replayBtn.addEventListener('click', runTyping);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAboutTerminal);
  } else {
    initAboutTerminal();
  }
})();

/* ==========================================================================
   12. FASCINATING SCROLL CHOREOGRAPHY (PROGRESS BAR, STAGGERED REVEALS, PARALLAX)
   ========================================================================== */
(function () {
  function initFascinatingScroll() {
    const progressBar = document.getElementById('scroll-progress');
    const glows = document.querySelectorAll('.ambient-glow');
    const heroVisual = document.querySelector('.hero-visual');

    // A. Staggered Scroll Reveals via IntersectionObserver
    const revealSelectors = [
      '.section-header',
      '.metric-card',
      '.about-terminal',
      '.pillar-card',
      '.academic-card',
      '.sem-box',
      '.skill-category',
      '.flip-card',
      '.award-card',
      '.timeline-card',
      '.contact-card',
      '.contact-form-card'
    ];

    const targets = document.querySelectorAll(revealSelectors.join(', '));
    targets.forEach((el) => {
      el.classList.add('reveal-item');
    });

    // Apply subtle stagger delay based on sibling index in grids
    const grids = document.querySelectorAll('.metrics-grid, .about-cards-col, .sem-grid, .skills-grid, .projects-grid, .awards-grid');
    grids.forEach((grid) => {
      Array.from(grid.children).forEach((child, idx) => {
        if (child.classList.contains('reveal-item')) {
          child.style.transitionDelay = Math.min(idx * 75, 360) + 'ms';
        }
      });
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
      );

      targets.forEach((el) => observer.observe(el));
    } else {
      targets.forEach((el) => el.classList.add('revealed'));
    }

    // B. Scroll Progress & Smooth Depth Parallax
    let ticking = false;
    function updateScrollEffects() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (progressBar) {
        progressBar.style.width = pct.toFixed(2) + '%';
      }

      // Subtle atmospheric depth shift on ambient glows
      glows.forEach((glow, idx) => {
        const speed = idx % 2 === 0 ? 0.08 : -0.06;
        glow.style.transform = 'translate3d(0, ' + (scrollTop * speed).toFixed(1) + 'px, 0)';
      });

      // Gentle hero visual float when scrolling past the fold
      if (heroVisual && window.innerWidth >= 992) {
        const clamped = Math.min(scrollTop, 700);
        heroVisual.style.transform = 'translate3d(0, ' + (clamped * 0.06).toFixed(1) + 'px, 0)';
      }

      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateScrollEffects);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateScrollEffects();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFascinatingScroll);
  } else {
    initFascinatingScroll();
  }
})();

/* ==========================================================================
   13. ASCII CHARACTER-WAKE CURSOR TRAIL (OFF BY DEFAULT, TOGGLED VIA BUTTON)
   - Dark Mode: Fluorescent Yellow (#DFFF00)
   - Light Mode: Electric Violet (#7C3AED)
   ========================================================================== */
(function () {
  function initAsciiWakeTrail() {
    let canvas = document.getElementById('ascii-wake-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'ascii-wake-canvas';
      document.body.appendChild(canvas);
    }

    const trailBtn = document.getElementById('trail-btn');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const RAMP = ' .:-=+*#%@';
    const cellSize = 13;

    let isTrailEnabled = false; // OFF by default per user request

    const getThemeColor = () => {
      const isLight = document.body.getAttribute('data-theme') === 'light';
      return isLight ? '#7C3AED' : '#DFFF00';
    };

    let fg = getThemeColor();
    const monoFont = "'JetBrains Mono', ui-monospace, monospace";

    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let heat = new Float32Array(0);
    let rate = new Float32Array(0);
    let ambient = new Float32Array(0);
    let raf = 0;
    let last = 0;
    const pointer = { x: -1, y: -1, t: 0, has: false };

    function mulberry32(seed) {
      let a = seed >>> 0;
      return function () {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = cellSize * 0.9 + 'px ' + monoFont;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      cols = Math.max(1, Math.ceil(width / cellSize));
      rows = Math.max(1, Math.ceil(height / cellSize));
      const n = cols * rows;
      heat = new Float32Array(n);
      rate = new Float32Array(n).fill(1.2);
      ambient = new Float32Array(n);

      const rand = mulberry32(0xa53f9c1 ^ (cols * 71 + rows));
      for (let i = 0; i < n; i++) {
        if (rand() < 0.025) ambient[i] = 0.08 + rand() * 0.12;
      }
    };

    const draw = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);
      if (!isTrailEnabled) return;

      ctx.fillStyle = fg;
      ctx.shadowColor = fg;
      ctx.shadowBlur = 6;

      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          const idx = gy * cols + gx;
          const lum = Math.max(ambient[idx], heat[idx]);
          if (lum <= 0.03) continue;

          const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(lum * (RAMP.length - 1)))];
          if (ch === ' ') continue;

          ctx.globalAlpha = Math.min(1, 0.22 + lum * 0.78);
          ctx.fillText(ch, gx * cellSize + cellSize / 2, gy * cellSize + cellSize / 2);
        }
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    };

    const stamp = (px, py, radiusCells, decayRate) => {
      const cx = px / cellSize;
      const cy = py / cellSize;
      const r = Math.max(1.2, radiusCells);
      const minGx = Math.max(0, Math.floor(cx - r));
      const maxGx = Math.min(cols - 1, Math.ceil(cx + r));
      const minGy = Math.max(0, Math.floor(cy - r));
      const maxGy = Math.min(rows - 1, Math.ceil(cy + r));

      for (let gy = minGy; gy <= maxGy; gy++) {
        for (let gx = minGx; gx <= maxGx; gx++) {
          const d = Math.hypot(gx + 0.5 - cx, gy + 0.5 - cy);
          if (d > r) continue;
          const falloff = 1 - (d / r) * 0.8;
          const idx = gy * cols + gx;
          if (falloff > heat[idx]) {
            heat[idx] = falloff;
            rate[idx] = decayRate;
          }
        }
      }
    };

    const targetSelector =
      '#hero, .hero-section, .hero-container, .hero-content, .hero-visual, .metric-card, .academic-card, .sem-box, .flip-card, .flip-card-inner, .project-card, .award-card, .timeline-card, .skill-category, .contact-card, .contact-form-card, .avatar-card-wrapper, .avatar-frame, .about-terminal, .pillar-card';

    const isTargetZone = (x, y, target) => {
      if (target && target instanceof Element && target.closest(targetSelector)) {
        return true;
      }
      const el = document.elementFromPoint(x, y);
      return !!(el && el.closest(targetSelector));
    };

    const handlePointerMove = (clientX, clientY, target) => {
      if (!isTrailEnabled) return;
      if (!isTargetZone(clientX, clientY, target)) {
        pointer.has = false;
        return;
      }

      const x = clientX;
      const y = clientY;
      const now = performance.now();

      if (pointer.has) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const dt = Math.max(1, now - pointer.t);
        const speed = dist / dt;

        const radiusCells = Math.max(1.5, Math.min(3.8, 3.2 / (1 + speed * 1.2)));
        const decayRate = Math.max(0.6, Math.min(2.5, 0.9 + speed * 1.8));

        const steps = Math.max(1, Math.ceil(dist / (cellSize * 0.4)));
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          stamp(pointer.x + dx * t, pointer.y + dy * t, radiusCells, decayRate);
        }
      } else {
        stamp(x, y, 2.2, 1.2);
      }

      pointer.x = x;
      pointer.y = y;
      pointer.t = now;
      pointer.has = true;
    };

    const onPointer = (e) => handlePointerMove(e.clientX, e.clientY, e.target);
    const onLeave = () => {
      pointer.has = false;
    };

    const loop = (now) => {
      if (!isTrailEnabled) {
        raf = 0;
        return;
      }
      const dt = last ? Math.min(64, now - last) / 1000 : 1 / 60;
      last = now;

      for (let i = 0; i < heat.length; i++) {
        if (heat[i] > 0) {
          heat[i] -= rate[i] * dt;
          if (heat[i] < 0) heat[i] = 0;
        }
      }

      draw();
      raf = requestAnimationFrame(loop);
    };

    function setTrailState(enabled) {
      isTrailEnabled = enabled;
      if (trailBtn) {
        trailBtn.classList.toggle('active', enabled);
        trailBtn.setAttribute('aria-pressed', String(enabled));
        trailBtn.setAttribute('title', enabled ? 'Disable Cursor Trail' : 'Enable Cursor Trail');
      }

      if (enabled) {
        last = 0;
        if (!raf) raf = requestAnimationFrame(loop);
      } else {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        heat.fill(0);
        pointer.has = false;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }

    resize();
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('mousemove', onPointer, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('mouseleave', onLeave, { passive: true });

    if (trailBtn) {
      trailBtn.addEventListener('click', () => {
        const next = !isTrailEnabled;
        setTrailState(next);
        const toast = document.getElementById('toast');
        if (toast) {
          toast.textContent = next
            ? '✨ Cursor Trail Activated (Hero & Cards)'
            : 'Cursor Trail Disabled';
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 2600);
        }
      });
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeTimer = null;
        resize();
      }, 120);
    });

    const themeObserver = new MutationObserver(() => {
      fg = getThemeColor();
    });
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initAsciiWakeTrail();
  } else {
    document.addEventListener('DOMContentLoaded', initAsciiWakeTrail);
  }
})();
