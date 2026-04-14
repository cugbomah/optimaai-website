/**
 * OptimaAI — main.js
 * Handles: navigation, scroll animations, FAQ accordion,
 *          chat widget, cookie banner, mobile menu
 *
 * ─────────────────────────────────────────────────────────
 * TIDIO CHAT INTEGRATION (commented out — activate when ready)
 * Steps:
 *  1. Sign up at https://www.tidio.com
 *  2. Create a project, go to Settings → Developer → Public Key
 *  3. Copy the script shown and replace the placeholder below
 *  4. Uncomment the <script> tag in the <head> of each HTML page
 *
 * <!-- TODO: Replace YOUR_TIDIO_KEY with your actual Tidio key -->
 * <!-- <script src="//code.tidio.co/YOUR_TIDIO_KEY.js" async></script> -->
 * ─────────────────────────────────────────────────────────
 */

(function () {
  'use strict';

  /* ─── UTILS ─────────────────────────────────────────── */
  function $(selector, context) {
    return (context || document).querySelector(selector);
  }
  function $$(selector, context) {
    return Array.from((context || document).querySelectorAll(selector));
  }

  /* ─── NAVIGATION ─────────────────────────────────────── */
  function initNav() {
    var nav = $('.nav');
    if (!nav) return;

    // Scroll: add frosted glass effect
    function onScroll() {
      if (window.scrollY > 20) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Active nav link highlighting (multi-page — highlight by current page)
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    $$('.nav__links a, .nav__mobile a').forEach(function (link) {
      var href = link.getAttribute('href') || '';
      if (
        href === currentPage ||
        (currentPage === '' && href === 'index.html') ||
        (currentPage === 'index.html' && href === 'index.html')
      ) {
        link.classList.add('active');
      }
    });
  }

  /* ─── MOBILE MENU ────────────────────────────────────── */
  function initMobileMenu() {
    var hamburger = $('.nav__hamburger');
    var mobileMenu = $('.nav__mobile');
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu when a link is clicked
    $$('.nav__mobile a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
      }
    });
  }

  /* ─── SCROLL ANIMATIONS ──────────────────────────────── */
  function initScrollAnimations() {
    var elements = $$('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      // Fallback: show all immediately
      elements.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(function (el) { observer.observe(el); });
  }

  /* ─── PROCESS TIMELINE ANIMATIONS ───────────────────── */
  function initTimelineAnimations() {
    var steps = $$('.timeline-step');
    if (!steps.length) return;

    if (!('IntersectionObserver' in window)) {
      steps.forEach(function (s) { s.classList.add('active'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    steps.forEach(function (step) { observer.observe(step); });
  }

  /* ─── FAQ ACCORDION ──────────────────────────────────── */
  function initFaq() {
    var items = $$('.faq-item');
    if (!items.length) return;

    items.forEach(function (item) {
      var question = item.querySelector('.faq-question');
      if (!question) return;

      question.addEventListener('click', function () {
        var isActive = item.classList.contains('active');

        // Close all others
        items.forEach(function (other) {
          if (other !== item) other.classList.remove('active');
        });

        item.classList.toggle('active', !isActive);
      });

      // Keyboard accessibility
      question.setAttribute('tabindex', '0');
      question.setAttribute('role', 'button');
      question.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          question.click();
        }
      });
    });
  }

  /* ─── CHAT WIDGET ────────────────────────────────────── */
  function initChatWidget() {
    var launcher = $('.chat-launcher__btn');
    var popup = $('.chat-popup');
    if (!launcher || !popup) return;

    launcher.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = popup.classList.toggle('open');
      launcher.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      launcher.setAttribute('aria-label', isOpen ? 'Close chat menu' : 'Open chat menu');
    });

    // Close popup on outside click
    document.addEventListener('click', function (e) {
      if (!launcher.contains(e.target) && !popup.contains(e.target)) {
        popup.classList.remove('open');
        launcher.setAttribute('aria-expanded', 'false');
      }
    });

    // Keyboard accessibility
    launcher.setAttribute('aria-label', 'Open chat menu');
    launcher.setAttribute('aria-expanded', 'false');
  }

  /* ─── COOKIE BANNER ──────────────────────────────────── */
  function initCookieBanner() {
    var banner = $('.cookie-banner');
    if (!banner) return;

    // Don't show if already accepted/declined
    if (localStorage.getItem('optimaai_cookies')) {
      banner.style.display = 'none';
      return;
    }

    // Show after 2 seconds
    setTimeout(function () {
      banner.classList.add('show');
    }, 2000);

    var acceptBtn = banner.querySelector('.btn-accept');
    var declineBtn = banner.querySelector('.btn-decline');

    function dismiss(choice) {
      banner.classList.remove('show');
      localStorage.setItem('optimaai_cookies', choice);
      setTimeout(function () { banner.style.display = 'none'; }, 500);
    }

    if (acceptBtn) acceptBtn.addEventListener('click', function () { dismiss('accepted'); });
    if (declineBtn) declineBtn.addEventListener('click', function () { dismiss('declined'); });
  }

  /* ─── SMOOTH ANCHOR SCROLLING ────────────────────────── */
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = link.getAttribute('href');
        if (targetId === '#') return;
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ─── THEME TOGGLE ──────────────────────────────────── */
  function initThemeToggle() {
    var html = document.documentElement;
    var buttons = $$('.theme-toggle');
    if (!buttons.length) return;

    // Restore saved preference (default is dark)
    var saved = localStorage.getItem('optimaai_theme');
    if (saved === 'light') {
      html.setAttribute('data-theme', 'light');
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var current = html.getAttribute('data-theme');
        var next = current === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', next);
        localStorage.setItem('optimaai_theme', next);
      });
    });
  }

  /* ─── CONTACT FORM FEEDBACK ──────────────────────────── */
  function initContactForm() {
    var form = $('.contact-form');
    if (!form) return;

    // Basic client-side validation before FormSubmit sends
    form.addEventListener('submit', function (e) {
      var nameField = form.querySelector('[name="name"]');
      var emailField = form.querySelector('[name="email"]');
      var valid = true;

      [nameField, emailField].forEach(function (field) {
        if (!field) return;
        if (!field.value.trim()) {
          field.style.borderColor = 'var(--color-error)';
          valid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      if (!valid) {
        e.preventDefault();
        var errorMsg = form.querySelector('.form-error');
        if (!errorMsg) {
          errorMsg = document.createElement('p');
          errorMsg.className = 'form-error';
          errorMsg.style.cssText = 'color:var(--color-error);font-size:0.85rem;margin-top:0.5rem;';
          errorMsg.textContent = 'Please fill in all required fields.';
          form.appendChild(errorMsg);
        }
      }
    });
  }

  /* ─── INIT ───────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initNav();
    initMobileMenu();
    initScrollAnimations();
    initTimelineAnimations();
    initFaq();
    initChatWidget();
    initCookieBanner();
    initSmoothScroll();
    initContactForm();
  });

})();
