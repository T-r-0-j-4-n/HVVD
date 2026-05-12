/* ============================================================
   VEDIC DARSANA — PREMIUM INTERACTIONS
   Smooth reveals · Parallax · Staggered animations · Haptic feel
   ============================================================ */

(function () {
  'use strict';

  // ===== QnA Accordion =====
  document.addEventListener('click', function (e) {
    var q = e.target.closest('.qna-q');
    if (!q) return;
    var item = q.parentElement;
    document.querySelectorAll('.qna-item.open').forEach(function (el) {
      if (el !== item) el.classList.remove('open');
    });
    item.classList.toggle('open');
  });

  // ===== Back to Top =====
  var btn = document.querySelector('.back-top');
  if (btn) {
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== Scroll Progress Bar =====
  var progressBar = document.querySelector('.scroll-progress');

  function onScroll() {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    // progress bar
    if (progressBar && docHeight > 0) {
      progressBar.style.width = ((scrollTop / docHeight) * 100) + '%';
    }
    // back-to-top button
    if (btn) {
      btn.style.display = scrollTop > 400 ? 'flex' : 'none';
    }
    // navbar subtle bg shift
    var nav = document.querySelector('.navbar');
    if (nav) {
      if (scrollTop > 60) {
        nav.style.background = 'rgba(5,5,16,.92)';
        nav.style.borderBottomColor = 'rgba(124,58,237,.15)';
      } else {
        nav.style.background = 'rgba(5,5,16,.82)';
        nav.style.borderBottomColor = 'rgba(255,255,255,.08)';
      }
    }
  }

  // throttle scroll events for 60fps
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () { onScroll(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });

  // ===== Hamburger Menu =====
  var hamburger = document.querySelector('.hamburger');
  var navLinks = document.querySelector('.nav-links');
  var navOverlay = document.querySelector('.nav-overlay');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
      if (navOverlay) navOverlay.classList.toggle('show');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
    if (navOverlay) {
      navOverlay.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        navOverlay.classList.remove('show');
        document.body.style.overflow = '';
      });
    }
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        if (navOverlay) navOverlay.classList.remove('show');
        document.body.style.overflow = '';
      });
    });
  }

  // ===== Intersection Observer — Staggered Reveals =====
  var revealElements = document.querySelectorAll(
    '.section, .unit-card, .icon-card, .timeline-item, .qna-item, .toc, .info-box'
  );

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // stagger children within grids
          var parent = entry.target.parentElement;
          if (parent && (parent.classList.contains('units-grid') ||
              parent.classList.contains('icon-grid') ||
              parent.classList.contains('timeline'))) {
            var siblings = Array.from(parent.children);
            var idx = siblings.indexOf(entry.target);
            entry.target.style.transitionDelay = (idx * 0.07) + 's';
          }
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(function (el) {
      // set initial hidden state if not already in CSS
      if (!el.classList.contains('section')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity .55s ease-out, transform .55s ease-out';
      }
      observer.observe(el);
    });

    // visible class handler for non-section elements
    var style = document.createElement('style');
    style.textContent = '.icon-card.visible,.timeline-item.visible,.qna-item.visible,.toc.visible,.unit-card.visible,.info-box.visible{opacity:1!important;transform:translateY(0)!important;}';
    document.head.appendChild(style);
  } else {
    // fallback: show everything
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ===== Smooth anchor scrolling for TOC =====
  document.querySelectorAll('.toc-list a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // flash the target section
        target.style.boxShadow = '0 0 30px rgba(124,58,237,.2)';
        setTimeout(function () { target.style.boxShadow = ''; }, 1200);
      }
    });
  });

  // ===== Keyboard Accessibility for Q&A =====
  document.querySelectorAll('.qna-q').forEach(function (q) {
    q.setAttribute('tabindex', '0');
    q.setAttribute('role', 'button');
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        q.click();
      }
    });
  });

})();
