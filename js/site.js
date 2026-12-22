// TKO Suites homepage: hero carousel, Locations dropdown, mobile menu, search.
(function () {
  // ---------- Hero carousel: fades every 5 seconds, dots jump to a slide ----------
  var slides = document.querySelectorAll('.slide');
  var dots = document.querySelectorAll('.dot');
  var labels = document.querySelectorAll('.slide-label');
  var current = 0, timer = null;
  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) { s.classList.toggle('active', n === current); s.setAttribute('aria-hidden', n === current ? 'false' : 'true'); });
    dots.forEach(function (d, n) { d.classList.toggle('active', n === current); d.setAttribute('aria-current', n === current ? 'true' : 'false'); });
    labels.forEach(function (l, n) { l.hidden = n !== current || l.dataset.empty === 'true'; });
  }
  function start() { stop(); timer = setInterval(function () { show(current + 1); }, 5000); }
  function stop() { if (timer) clearInterval(timer); }
  dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); start(); }); });
  // Keeps cycling on its own (no pause on hover); restarts the timer when the tab becomes visible again.
  document.addEventListener('visibilitychange', function () { if (!document.hidden && slides.length) start(); });
  if (slides.length) { show(0); start(); }

  // ---------- Desktop Locations dropdown ----------
  var locBtn = document.getElementById('loc-btn');
  var locPanel = document.getElementById('loc-panel');
  var closeTimer;
  function setLoc(open) {
    locPanel.classList.toggle('open', open);
    locBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (locBtn && locPanel) {
    var openedByHover = 0;
    locBtn.addEventListener('click', function () {
      // If hovering just opened it, a click keeps it open instead of closing it again.
      if (Date.now() - openedByHover < 600) { setLoc(true); return; }
      setLoc(locBtn.getAttribute('aria-expanded') !== 'true');
    });
    [locBtn, locPanel].forEach(function (el) {
      el.addEventListener('mouseenter', function () { clearTimeout(closeTimer); if (window.matchMedia('(hover: hover)').matches && locBtn.getAttribute('aria-expanded') !== 'true') { setLoc(true); openedByHover = Date.now(); } });
      el.addEventListener('mouseleave', function () { closeTimer = setTimeout(function () { setLoc(false); }, 200); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setLoc(false); setMenu(false); } });
    document.addEventListener('click', function (e) { if (!locPanel.contains(e.target) && !locBtn.contains(e.target)) setLoc(false); });
  }

  // ---------- Mobile menu ----------
  var menu = document.getElementById('mobile-menu');
  var openBtn = document.getElementById('menu-open');
  var closeBtn = document.getElementById('menu-close');
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle('open', open);
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeBtn.focus(); else openBtn.focus({ preventScroll: true });
  }
  if (openBtn) openBtn.addEventListener('click', function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
  var acc = document.getElementById('mm-loc');
  if (acc) acc.addEventListener('click', function () {
    var open = acc.getAttribute('aria-expanded') !== 'true';
    acc.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.getElementById('mm-states').classList.toggle('open', open);
  });

  // ---------- Search: send people to the matching page on tkosuites.com ----------
  var form = document.getElementById('search');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var state = form.elements.state.value, type = form.elements.type.value;
    var base = 'https://www.tkosuites.com';
    var url;
    if (type === 'office') url = state ? base + '/office-space/' + state : base + '/office-space';
    else if (type === 'virtual') url = base + '/virtual-spaces';
    else if (type === 'meeting') url = base + '/meeting-room';
    else url = base + '/results';
    window.location.href = url;
  });
})();
