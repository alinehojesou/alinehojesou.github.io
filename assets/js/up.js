/* Dec 2026 upgrade: motion + micro-interactions on top of main.js */
(function () {
  var d = document, root = d.documentElement, pt = /^pt/i.test(root.lang);
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };

  /* arrows leave in the direction they point */
  $$('.pill span[aria-hidden]').forEach(function (s) {
    var v = { '↓': ['0%', '110%'], '↗': ['90%', '-90%'], '←': ['-110%', '0%'], '→': ['110%', '0%'] }[s.textContent.trim()];
    if (v) { s.style.setProperty('--ax', v[0]); s.style.setProperty('--ay', v[1]); }
  });
  $$('#navlist li').forEach(function (l, i) { l.style.setProperty('--i', i); });

  /* header hides on the way down */
  var last = scrollY, menu = d.querySelector('.menu-btn');
  addEventListener('scroll', function () {
    var y = scrollY;
    if (Math.abs(y - last) < 6) return;
    root.classList.toggle('hd', y > last && y > 300 && !(menu && menu.getAttribute('aria-expanded') === 'true'));
    last = y;
  }, { passive: true });
  var top = d.querySelector('.top'); if (top) top.addEventListener('focusin', function () { root.classList.remove('hd'); });

  /* letters lean away from the cursor */
  function letters(host, els) {
    if (!els.length) return;
    var st = els.map(function () { return { y: 0, r: 0, vy: 0, vr: 0 }; }), pos = [], on = false, px = 0, py = 0, run = false;
    function measure() { var h = host.getBoundingClientRect(); pos = els.map(function (e, i) { var b = e.getBoundingClientRect(); return [b.left - h.left + b.width / 2, b.top - h.top + b.height / 2 - st[i].y, b.height]; }); }
    function frame() {
      var live = false;
      els.forEach(function (e, i) {
        var p = pos[i], dx = p[0] - px, dy = p[1] - py, R = p[2] * 1.15, f = on ? Math.exp(-(dx * dx + dy * dy) / (R * R)) : 0, s = st[i];
        s.vy += (-f * p[2] * .13 - s.y) * .14; s.vy *= .74; s.y += s.vy;
        s.vr += (f * Math.max(-1, Math.min(1, dx / R * 2)) * 11 - s.r) * .14; s.vr *= .74; s.r += s.vr;
        if (Math.abs(s.vy) + Math.abs(s.vr) + (on ? 0 : Math.abs(s.y) + Math.abs(s.r)) > .04) live = true;
        e.style.translate = '0 ' + s.y.toFixed(2) + 'px'; e.style.rotate = s.r.toFixed(2) + 'deg';
      });
      run = live; if (live) requestAnimationFrame(frame);
    }
    host.addEventListener('pointerenter', function () { measure(); on = true; });
    host.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; if (!pos.length) measure(); on = true; var h = host.getBoundingClientRect(); px = e.clientX - h.left; py = e.clientY - h.top; if (!run) { run = true; requestAnimationFrame(frame); } });
    host.addEventListener('pointerleave', function () { on = false; if (pos.length && !run) { run = true; requestAnimationFrame(frame); } });
  }
  var h1 = d.querySelector('.hero h1');
  if (fine && !reduce) {
    if (h1) letters(h1, $$('.lt', h1));
    var wm = d.querySelector('.wordmark'); if (wm) letters(wm, $$('.ch', wm));
  }

  /* "actually ships." ships */
  var em = h1 && h1.querySelector('em');
  if (em && !reduce) {
    em.setAttribute('data-cur', pt ? 'Manda ver ✦' : 'Ship it ✦');
    em.addEventListener('click', function () { if (em.classList.contains('ship')) return; em.classList.add('ship'); });
    em.addEventListener('animationend', function (e) {
      if (e.animationName !== 'ship') return; em.classList.remove('ship');
      var r = em.getBoundingClientRect(); if (window.__confetti) window.__confetti(r.left + r.width / 2, r.top + r.height / 2);
    });
  }

  /* case cards: stack order, video while on screen, slight tilt, grow into the case page */
  var cards = $$('a.wk[href]');
  $$('#work .wk').forEach(function (c, i) { c.style.setProperty('--n', i); });
  cards.forEach(function (c) {
    c.setAttribute('data-cur', pt ? 'Abrir case ↗' : 'Open case ↗');
    var shot = c.querySelector('.wk-shot'), v = c.querySelector('video');
    if (v && !reduce && !(navigator.connection && navigator.connection.saveData)) {
      v.addEventListener('playing', function () { v.classList.add('on'); });
      new IntersectionObserver(function (es) {
        if (es[es.length - 1].isIntersecting) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
      }, { threshold: .5 }).observe(shot);
    }
    if (fine && !reduce) {
      c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); shot.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 7 + 'deg'); shot.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 6 + 'deg'); });
      c.addEventListener('pointerleave', function () { shot.style.removeProperty('--rx'); shot.style.removeProperty('--ry'); });
    }
    c.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      $$('.wk-big').forEach(function (b) { b.style.viewTransitionName = 'none'; });
      cards.forEach(function (x) { x.style.viewTransitionName = ''; }); c.style.viewTransitionName = 'case-card';
    });
  });
  addEventListener('pageshow', function () { cards.concat($$('.wk-big')).forEach(function (x) { x.style.viewTransitionName = ''; }); });

  /* phones: first 12 archive pieces, the rest on tap */
  var grid = d.querySelector('.grid'), btn = d.querySelector('.more-btn');
  if (grid && btn) {
    $$('.card', grid).forEach(function (c, i) { if (i > 12 && !c.classList.contains('big')) c.classList.add('x'); });
    grid.classList.add('short');
    var open = function () { grid.classList.remove('short'); };
    btn.addEventListener('click', open);
    $$('.filter').forEach(function (f) { f.addEventListener('click', open); });
  }

  /* copy email */
  var mail = d.querySelector('.big-mail'), SITE = window.SITE || {};
  if (mail && SITE.email && navigator.clipboard) {
    var row = d.createElement('div'), b = d.createElement('button'), t; row.className = 'mail-row';
    b.type = 'button'; b.className = 'pill copy'; b.textContent = pt ? 'Copiar' : 'Copy'; b.setAttribute('aria-live', 'polite');
    mail.parentNode.insertBefore(row, mail); row.appendChild(mail); row.appendChild(b);
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(SITE.email).then(function () {
        b.textContent = pt ? 'Copiado ✓' : 'Copied ✓'; b.classList.add('ok'); clearTimeout(t);
        t = setTimeout(function () { b.textContent = pt ? 'Copiar' : 'Copy'; b.classList.remove('ok'); }, 2200);
        if (window.gtag) window.gtag('event', 'email_copy', { link_location: 'contact', page_language: root.lang });
      }, function () { location.href = 'mailto:' + SITE.email; });
    });
  }
  $$('#cform input:not(.hp), #cform textarea').forEach(function (i) { i.placeholder = ' '; });

  /* case pages: media arrives piece by piece */
  if (!reduce && 'IntersectionObserver' in window) {
    var els = $$('.cs-media>*:not(.gens):not(.bts):not(.stiles), .bts-i, .gen, .stiles li').filter(function (e) { return e.getBoundingClientRect().top > innerHeight; });
    var io = new IntersectionObserver(function (es) {
      es.filter(function (e) { return e.isIntersecting; }).forEach(function (e, i) { io.unobserve(e.target); setTimeout(function () { e.target.classList.remove('pre'); }, i * 80); });
    }, { rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { e.classList.add('pre'); io.observe(e); });
  }

  /* demos only move while on screen */
  if ('IntersectionObserver' in window) {
    var dio = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('play', e.isIntersecting); }); }, { threshold: .2 });
    $$('.dm').forEach(function (x) { dio.observe(x); });
  }

  /* experience: one job open at a time */
  var jobs = $$('.xi');
  jobs.forEach(function (j) {
    var b = j.querySelector('button');
    b.addEventListener('click', function () {
      var open = !j.classList.contains('open'), y = b.getBoundingClientRect().top;
      jobs.forEach(function (o) { var on = o === j && open; o.classList.toggle('open', on); o.querySelector('button').setAttribute('aria-expanded', on); });
      // keep the clicked row under the pointer while the one above closes
      var t0 = performance.now();
      (function hold(now) { var d = b.getBoundingClientRect().top - y; if (Math.abs(d) > .5) scrollBy({ top: d, behavior: 'instant' }); if (now - t0 < 560) requestAnimationFrame(hold); })(t0);
    });
  });
})();
