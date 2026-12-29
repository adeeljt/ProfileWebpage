/* Shared script for every page of the site. Page-specific features
   (copy email, contact form) only run when their elements exist. */
(function () {
  var CONTACT_EMAIL = 'adeel.arif@ucp.edu.pk'; // used by the contact form

  // ----- Old single-page links (index.html#projects etc.) → new pages -----
  var MOVED = {
    about: 'about.html', honors: 'honors.html', research: 'research.html',
    'join-title': 'research.html#join-title', publications: 'publications.html',
    projects: 'projects.html', services: 'services.html', courses: 'courses.html',
    contact: 'contact.html'
  };
  var hash = window.location.hash.slice(1);
  if (hash && MOVED[hash] && !document.getElementById(hash)) {
    window.location.replace(MOVED[hash]);
    return;
  }

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // ----- Mobile menu -----
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-links');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('open') && !e.target.closest('.site-header')) setMenu(false);
  });

  // ----- Header shadow + back-to-top visibility -----
  var header = document.querySelector('.site-header');
  var toTop = document.getElementById('to-top');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 8);
    toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0 });
    document.querySelector('.brand').focus({ preventScroll: true });
  });

  // Active nav link: each page marks its own link with class="active" and
  // aria-current="page" in the HTML, so it works without JavaScript too.

  // ----- Fade-in on scroll -----
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  // ----- Copy email (contact page) -----
  var copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var label = copyBtn.querySelector('span');
      function done() {
        copyBtn.classList.add('copied'); label.textContent = 'Copied';
        setTimeout(function () { copyBtn.classList.remove('copied'); label.textContent = 'Copy'; }, 2000);
      }
      function fallback() {
        var t = document.createElement('textarea');
        t.value = CONTACT_EMAIL; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); done(); } catch (err) { label.textContent = 'Press Ctrl+C'; }
        document.body.removeChild(t);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(CONTACT_EMAIL).then(done, fallback);
      } else { fallback(); }
    });
  }

  // ----- Contact form → mailto (contact page) -----
  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fName = document.getElementById('cf-name');
      var fEmail = document.getElementById('cf-email');
      var fMsg = document.getElementById('cf-message');
      var name = fName.value.trim();
      var email = fEmail.value.trim();
      var subject = document.getElementById('cf-subject').value;
      var message = fMsg.value.trim();
      var firstInvalid = null;
      [fName, fEmail, fMsg].forEach(function (f) {
        var bad = !f.value.trim() || (f.type === 'email' && !f.checkValidity());
        f.setAttribute('aria-invalid', bad ? 'true' : 'false');
        if (bad && !firstInvalid) firstInvalid = f;
      });
      if (firstInvalid) {
        status.style.color = '#a3261b';
        status.textContent = 'Please fill in your name, a valid email, and a message.';
        firstInvalid.focus();
        return;
      }
      var body = message + '\n\n—\n' + name + '\n' + email;
      var href = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent('[' + subject + '] ' + name) +
        '&body=' + encodeURIComponent(body);
      status.style.color = '';
      status.textContent = 'Opening your email app…';
      window.location.href = href;
    });
  }
})();
