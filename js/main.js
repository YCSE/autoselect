/* ═══════════════════════════════════════════════
   AutoSelect (오토셀렉트) — Main JavaScript
   Gallery, FAQ, Animations, Mobile Menu,
   Sticky CTA, Scroll-to-Top, Focus Trap
   ═══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── Gallery Pagination ─── */
  var GALLERY_IMAGES = [
    'IMG_0064.JPEG','IMG_0369.JPEG','IMG_0424.JPEG','IMG_0468.JPEG',
    'IMG_0521.JPEG','IMG_0661.JPEG','IMG_0855.JPEG','IMG_0979.JPEG',
    'IMG_2757.JPEG','IMG_2884.JPEG','IMG_3734.JPEG','IMG_4322.JPEG',
    'IMG_4429.JPEG','IMG_4565.JPEG','IMG_4740.JPEG','IMG_5268.JPEG',
    'IMG_5325.JPEG','IMG_5563.JPEG','IMG_5674.JPEG','IMG_5902.JPEG',
    'IMG_5972.JPEG','IMG_6097.JPEG','IMG_6288.JPG', 'IMG_6509.JPEG',
    'IMG_6550.JPEG','IMG_6613.JPEG','IMG_6719.JPEG','IMG_6826.JPEG',
    'IMG_7040.JPEG','IMG_7336.JPEG','IMG_7535.JPEG','IMG_7647.JPEG',
    'IMG_7756.JPEG','IMG_8053.JPEG','IMG_8167.JPEG','IMG_8222.JPEG',
    'IMG_8442.JPEG','IMG_8510.JPEG','IMG_8708.JPEG','IMG_8861.JPEG',
    'IMG_8917.JPEG','IMG_9045.JPEG','IMG_9249.JPEG','IMG_9304.JPEG',
    'IMG_9473.JPEG'
  ];

  var PER_PAGE = 8;
  var currentPage = 1;
  var totalPages = Math.ceil(GALLERY_IMAGES.length / PER_PAGE);

  function renderGallery(page) {
    var grid = document.getElementById('gallery-grid');
    if (!grid) return;

    grid.classList.add('fade-out');
    grid.classList.remove('fade-in');

    setTimeout(function () {
      var start = (page - 1) * PER_PAGE;
      var end = start + PER_PAGE;
      var images = GALLERY_IMAGES.slice(start, end);

      grid.innerHTML = images.map(function (img, index) {
        var num = start + index + 1;
        return '<div class="gallery-item" data-label="차량 #' + num + '">' +
          '<img src="images/gallery/' + img + '" alt="오토셀렉트 차량 ' + num + '" loading="lazy" width="400" height="300">' +
          '</div>';
      }).join('');

      grid.classList.remove('fade-out');
      grid.classList.add('fade-in');
    }, 200);

    renderPagination(page);
    currentPage = page;
  }

  function renderPagination(active) {
    var pag = document.getElementById('gallery-pagination');
    if (!pag) return;

    var html = '';

    html += '<button class="page-prev"' + (active === 1 ? ' disabled' : '') + ' aria-label="이전 페이지">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>' +
      '</button>';

    for (var i = 1; i <= totalPages; i++) {
      html += '<button class="page-num' + (i === active ? ' active' : '') + '" data-page="' + i + '">' + i + '</button>';
    }

    html += '<button class="page-next"' + (active === totalPages ? ' disabled' : '') + ' aria-label="다음 페이지">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>' +
      '</button>';

    pag.innerHTML = html;
  }

  function initGallery() {
    var pag = document.getElementById('gallery-pagination');
    if (!pag) return;

    pag.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn || btn.disabled) return;

      if (btn.classList.contains('page-prev')) {
        renderGallery(currentPage - 1);
      } else if (btn.classList.contains('page-next')) {
        renderGallery(currentPage + 1);
      } else if (btn.dataset.page) {
        renderGallery(parseInt(btn.dataset.page, 10));
      }
    });

    renderGallery(1);
  }

  /* ─── FAQ Accordion ─── */
  function initFAQ() {
    var faqList = document.getElementById('faq-list');
    if (!faqList) return;

    faqList.addEventListener('click', function (e) {
      var question = e.target.closest('.faq-question');
      if (!question) return;

      var item = question.parentElement;
      var answer = item.querySelector('.faq-answer');
      var isOpen = question.getAttribute('aria-expanded') === 'true';

      faqList.querySelectorAll('.faq-question[aria-expanded="true"]').forEach(function (q) {
        if (q !== question) {
          q.setAttribute('aria-expanded', 'false');
          q.parentElement.querySelector('.faq-answer').style.maxHeight = '0';
        }
      });

      if (isOpen) {
        question.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = '0';
      } else {
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  }

  /* ─── Scroll Animations ─── */
  function initScrollAnimations() {
    var elements = document.querySelectorAll('.animate-on-scroll');
    if (!elements.length) return;

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      elements.forEach(function (el) { el.classList.add('animate-in'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(function (el) { observer.observe(el); });
  }

  /* ─── Mobile Menu with Focus Trap ─── */
  function initMobileMenu() {
    var hamburger = document.getElementById('hamburger');
    var menu = document.getElementById('mobile-menu');
    if (!hamburger || !menu) return;

    function getFocusableElements() {
      return menu.querySelectorAll('a, button');
    }

    function trapFocus(e) {
      if (e.key !== 'Tab' || !menu.classList.contains('active')) return;
      var focusable = getFocusableElements();
      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    function openMenu() {
      hamburger.classList.add('active');
      menu.classList.add('active');
      document.body.classList.add('menu-open');
      hamburger.setAttribute('aria-expanded', 'true');
      var firstLink = menu.querySelector('a');
      if (firstLink) firstLink.focus();
    }

    function closeMenu() {
      hamburger.classList.remove('active');
      menu.classList.remove('active');
      document.body.classList.remove('menu-open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.focus();
    }

    hamburger.addEventListener('click', function () {
      if (hamburger.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('active')) {
        closeMenu();
      }
      trapFocus(e);
    });
  }

  /* ─── Header Scroll Effect ─── */
  function initHeaderScroll() {
    var header = document.getElementById('header');
    if (!header) return;

    var scrolled = false;

    function checkScroll() {
      var shouldBeScrolled = window.scrollY > 50;
      if (shouldBeScrolled !== scrolled) {
        scrolled = shouldBeScrolled;
        header.classList.toggle('scrolled', scrolled);
      }
    }

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
  }

  /* ─── Mobile Sticky CTA ─── */
  function initMobileStickyCTA() {
    var sticky = document.getElementById('mobile-sticky-cta');
    if (!sticky) return;

    var visible = false;

    function checkSticky() {
      var shouldShow = window.scrollY > window.innerHeight;
      if (shouldShow !== visible) {
        visible = shouldShow;
        sticky.classList.toggle('visible', visible);
      }
    }

    window.addEventListener('scroll', checkSticky, { passive: true });
    checkSticky();
  }

  /* ─── Scroll to Top ─── */
  function initScrollToTop() {
    var btn = document.getElementById('scroll-top');
    if (!btn) return;

    var visible = false;

    function checkVisibility() {
      var shouldShow = window.scrollY > 600;
      if (shouldShow !== visible) {
        visible = shouldShow;
        btn.classList.toggle('visible', visible);
      }
    }

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', checkVisibility, { passive: true });
    checkVisibility();
  }

  /* ─── Hero Parallax ─── */
  function initHeroParallax() {
    var heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    var ticking = false;

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          var scrollY = window.scrollY;
          if (scrollY < window.innerHeight) {
            heroBg.style.transform = 'translateY(' + (scrollY * 0.3) + 'px)';
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ─── Smooth Scroll for Anchor Links ─── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          history.pushState(null, '', href);
        }
      });
    });
  }

  /* ─── Initialize Everything ─── */
  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initMobileMenu();
    initSmoothScroll();
    initGallery();
    initFAQ();
    initScrollAnimations();
    initMobileStickyCTA();
    initScrollToTop();
    initHeroParallax();
  });
})();
