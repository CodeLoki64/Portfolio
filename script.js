/* ==========================================================================
   PORTFOLIO INTERACTIVE SCRIPTS
   Touch flip support, dynamic typing, category filtering, theme switcher
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DYNAMIC TYPING EFFECT (Hero Dispatch Note & Terminal)
  const dispatchEl = document.getElementById('ea-typing-dispatch');
  const typedTextEl = document.getElementById('typed-text');
  
  const dispatchMessages = [
    'Building high-throughput, resilient distributed backends with FastAPI and PostgreSQL.',
    'Pioneering autonomous vision pipelines and Agentic AI workflows with YOLOv8.',
    'Engineering telemetry networks and competitive robotics systems under real-world constraints.'
  ];
  let dispatchIdx = 0;
  let dispatchCharIdx = 0;
  let dispatchDeleting = false;

  function typeDispatch() {
    if (!dispatchEl) return;
    const currentMsg = dispatchMessages[dispatchIdx];
    if (dispatchDeleting) {
      dispatchEl.textContent = currentMsg.substring(0, dispatchCharIdx - 1);
      dispatchCharIdx--;
      setTimeout(typeDispatch, 25);
    } else {
      dispatchEl.textContent = currentMsg.substring(0, dispatchCharIdx + 1);
      dispatchCharIdx++;
      if (dispatchCharIdx === currentMsg.length) {
        dispatchDeleting = true;
        setTimeout(typeDispatch, 3200);
        return;
      }
      setTimeout(typeDispatch, 45);
    }

    if (dispatchDeleting && dispatchCharIdx === 0) {
      dispatchDeleting = false;
      dispatchIdx = (dispatchIdx + 1) % dispatchMessages.length;
      setTimeout(typeDispatch, 500);
    }
  }
  if (dispatchEl) {
    typeDispatch();
  }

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
    if (!typedTextEl) return;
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

  // 10. THEME / PALETTE DRAWER & SWITCHER
  const themeBtn = document.getElementById('theme-btn');
  const paletteDrawer = document.getElementById('palette-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const closeDrawerBtn = document.getElementById('close-drawer-btn');
  const paletteOpts = document.querySelectorAll('.palette-opt');

  function openDrawer() {
    paletteDrawer.classList.add('open');
    drawerBackdrop.classList.add('active');
  }

  function closeDrawer() {
    paletteDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('active');
  }

  if (themeBtn && paletteDrawer) {
    themeBtn.addEventListener('click', openDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

    // Load saved theme or default to motorsport
    const savedTheme = localStorage.getItem('portfolio-theme') || 'motorsport';
    setTheme(savedTheme);

    paletteOpts.forEach(opt => {
      opt.addEventListener('click', () => {
        const selectedTheme = opt.getAttribute('data-set-theme');
        setTheme(selectedTheme);
        showToast(`🎨 Theme: ${selectedTheme.toUpperCase()}`);
        closeDrawer();
      });
    });
  }

  function setTheme(themeName) {
    document.body.setAttribute('data-theme', themeName);
    localStorage.setItem('portfolio-theme', themeName);

    paletteOpts.forEach(opt => {
      if (opt.getAttribute('data-set-theme') === themeName) {
        opt.classList.add('active');
      } else {
        opt.classList.remove('active');
      }
    });
  }
});
