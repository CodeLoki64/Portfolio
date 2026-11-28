/* ==========================================================================
   FARHAN ANWAR WALI — UNIFIED PORTFOLIO SCRIPT
   Editorial Hero interactions + Full Section scroll & interactive dynamics
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. SELF-WRITING EDITORIAL DISPATCH TYPEWRITER
  const dispatchTextEl = document.getElementById('dispatch-typewriter-text');
  const dispatchCounterEl = document.getElementById('dispatch-counter');

  const dispatches = [
    {
      counter: 'DISPATCH 01 / 03',
      text: 'Building high-throughput, resilient distributed backends with FastAPI and PostgreSQL.'
    },
    {
      counter: 'DISPATCH 02 / 03',
      text: 'Pioneering autonomous computer vision telemetry pipelines and Agentic AI workflows with YOLOv8.'
    },
    {
      counter: 'DISPATCH 03 / 03',
      text: 'Engineering multi-sensor robotic rovers and competing across national robotics and cybersecurity fests.'
    }
  ];

  let currentMsgIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 38;

  function typeWriter() {
    if (!dispatchTextEl) return;
    const current = dispatches[currentMsgIndex];

    if (dispatchCounterEl) {
      dispatchCounterEl.textContent = current.counter;
    }

    if (isDeleting) {
      dispatchTextEl.textContent = current.text.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 18;
    } else {
      dispatchTextEl.textContent = current.text.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 38;
    }

    if (!isDeleting && charIndex === current.text.length) {
      isDeleting = true;
      typingSpeed = 3200; // Pause at end of sentence
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      currentMsgIndex = (currentMsgIndex + 1) % dispatches.length;
      typingSpeed = 400;
    }

    setTimeout(typeWriter, typingSpeed);
  }

  typeWriter();

  // 2. 3D BOOK HOVER & TILT EFFECT (Hardcover 3D Perspective)
  const bookCard = document.querySelector('.hardcover-card-container');
  const bookObj = document.getElementById('interactive-book');

  if (bookCard && bookObj) {
    bookCard.addEventListener('mousemove', (e) => {
      const rect = bookCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPct = (x / rect.width) * 2 - 1;
      const yPct = (y / rect.height) * 2 - 1;

      const tiltY = -14 + xPct * 18;
      const tiltX = 4 - yPct * 12;

      bookObj.style.transform = `rotateY(${tiltY}deg) rotateX(${tiltX}deg) scale(1.06)`;
    });

    bookCard.addEventListener('mouseleave', () => {
      bookObj.style.transform = 'rotateY(-22deg) rotateX(6deg) scale(1)';
    });
  }

  // 3. 3D FLIP CARDS INTERACTION (Click & Tap Support for Projects Section)
  const flipCards = document.querySelectorAll('.flip-card');
  flipCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't toggle flip if clicking an external link or repo button inside the card back
      if (e.target.closest('a') || e.target.closest('button')) {
        return;
      }
      card.classList.toggle('flipped');
    });
  });

  // 4. NAVBAR SCROLL EFFECT & ACTIVE LINK SCROLL SPY
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll Spy
    let currentId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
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

  // 5. MOBILE MENU TOGGLE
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

  // 6. AWARDS & ACHIEVEMENTS FILTER (Supports both .filter-btn and .hud-filter-btn)
  const filterBtns = document.querySelectorAll('.filter-btn, .hud-filter-btn');
  const awardCards = document.querySelectorAll('.award-card, .hud-card');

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
          }, 40);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 7. TOAST NOTIFICATION UTILITY
  const toast = document.getElementById('toast');
  function showToast(message, duration = 3000) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  // 8. COPY EMAIL BUTTON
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

  // 9. RESUME BUTTON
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

  // 10. CONTACT FORM SUBMISSION HANDLER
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

  // 11. THEME / PALETTE DRAWER & SWITCHER
  const themeBtn = document.getElementById('theme-btn');
  const paletteDrawer = document.getElementById('palette-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const closeDrawerBtn = document.getElementById('close-drawer-btn');
  const paletteOpts = document.querySelectorAll('.palette-opt');

  function openDrawer() {
    if (paletteDrawer) paletteDrawer.classList.add('open');
    if (drawerBackdrop) drawerBackdrop.classList.add('active');
  }

  function closeDrawer() {
    if (paletteDrawer) paletteDrawer.classList.remove('open');
    if (drawerBackdrop) drawerBackdrop.classList.remove('active');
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
