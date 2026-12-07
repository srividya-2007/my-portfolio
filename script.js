/* ============================================================
   Lanka Srividya Portfolio — script.js
   Handles: sticky nav, mobile menu, active link, scroll fade-in
   ============================================================ */

(function () {
  'use strict';

  const navbar    = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  const navItems  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('section[id], footer[id]');
  const fadeEls   = document.querySelectorAll('.fade-in');

  /* ---- 1. Sticky navbar shadow on scroll ---- */
  function handleNavScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  /* ---- 2. Active nav link highlight ---- */
  function updateActiveLink() {
    let current = 'home';
    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;

    if (nearBottom && sections.length) {
      current = sections[sections.length - 1].getAttribute('id');
    } else {
      sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
          current = section.getAttribute('id');
        }
      });
    }

    navItems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  /* ---- 3. Scroll-triggered fade-in ---- */
  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Stagger sibling cards slightly
          const delay = entry.target.closest('.projects-grid, .skills-grid')
            ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 80
            : 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
  );
  fadeEls.forEach(el => fadeObserver.observe(el));

  /* ---- 4. Mobile menu toggle ---- */
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  /* Close mobile menu when a link is clicked */
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---- 5. Smooth scroll polyfill for anchor links (safety net) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 64; // navbar height
        const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  /* ---- 6. Scroll event listener (throttled) ---- */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleNavScroll();
        updateActiveLink();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  /* ---- 7. Initial call on page load ---- */
  handleNavScroll();
  updateActiveLink();

  /* ---- 8. Skill cards — subtle entrance stagger ---- */
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.skill-card');
          cards.forEach((card, i) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            card.style.transition = `opacity 0.35s ${i * 60}ms ease, transform 0.35s ${i * 60}ms ease`;
            requestAnimationFrame(() => {
              setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
              }, 50);
            });
          });
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  document.querySelectorAll('.skill-category').forEach(cat => skillObserver.observe(cat));

  /* ---- 9. Project card Read More toggle ---- */
  document.querySelectorAll('.read-more-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const wrap = btn.closest('.project-desc-wrap');
      const extra = wrap ? wrap.querySelector('.project-bullets-extra') : null;
      if (!extra) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      extra.hidden = isExpanded;
      btn.setAttribute('aria-expanded', String(!isExpanded));
      btn.textContent = isExpanded ? 'Read more' : 'Show less';
    });
  });

})();
