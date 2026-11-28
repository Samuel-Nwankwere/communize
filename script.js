// CommuniZe marketing site: app links, footer contact, screenshots, mobile menu, header shadow, scroll reveal.
(function () {
  // Where the web app lives. Change this one value when the app's live address is known.
  // 127.0.0.1:5500 is the local dev address (the dev API's CORS only allows that origin).
  var APP_URL = 'https://communize-web.vercel.app';

  // Footer contact details. Leave empty until confirmed: the footer column stays hidden
  // until at least one is set, so no placeholder or dead link is ever published.
  var SUPPORT_EMAIL = '';
  var SOCIAL_LINKS = [
    // { label: 'Instagram', url: 'https://instagram.com/...' },
  ];

  document.querySelectorAll('[data-app]').forEach(function (a) {
    a.href = APP_URL.replace(/\/$/, '') + '/' + a.getAttribute('data-app');
  });

  var contact = document.getElementById('footerContact');
  if (contact && (SUPPORT_EMAIL || SOCIAL_LINKS.length)) {
    if (SUPPORT_EMAIL) {
      var mail = document.getElementById('supportEmail');
      mail.href = 'mailto:' + SUPPORT_EMAIL;
      mail.textContent = SUPPORT_EMAIL;
      mail.hidden = false;
    }
    if (SOCIAL_LINKS.length) {
      var socials = document.getElementById('socialLinks');
      SOCIAL_LINKS.forEach(function (s) {
        var a = document.createElement('a');
        a.href = s.url; a.textContent = s.label; a.rel = 'noopener'; a.target = '_blank';
        socials.appendChild(a);
      });
      socials.hidden = false;
    }
    contact.hidden = false;
  }

  // Product screenshots: until a real screenshot exists in assets/screens/,
  // show a labelled placeholder frame instead of a broken image.
  document.querySelectorAll('.shot img').forEach(function (img) {
    function pending() { img.closest('.shot').classList.add('is-pending'); }
    if (img.complete && !img.naturalWidth) pending();
    else img.addEventListener('error', pending);
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // Header border once the page scrolls
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Fade sections in as they scroll into view
  if ('IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.section-head, .feature, .feature-row, .step, .control-item, .problem-list li, .faq details, .member-visual, .members .two-col > div:last-child, .problem h2, .serve-item, .start-card'
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -60px 0px' });
    targets.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 3) * 80 + 'ms';
      io.observe(el);
    });
  }
})();
