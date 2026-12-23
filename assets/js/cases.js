/* Case pages: remember which cases were opened in this visit, point to the next unseen one,
   and after all four send the visitor back to the home, right after the cases (#more). */
(function () {
  var KEY = 'cases_seen';
  function seen() { try { return JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(a) { try { sessionStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }

  /* ---- home: old #case anchors go to the case page; opened cases get a "seen" tick ---- */
  var cards = document.querySelectorAll('#work a.wk[data-id]');
  if (cards.length) {
    var m = location.hash.slice(1).match(/^([a-z-]+?)(?:-(\d))?$/), byId = {};
    Array.prototype.forEach.call(cards, function (a) { byId[a.getAttribute('data-id')] = a; });
    if (m && byId[m[1]]) { location.replace(byId[m[1]].href + (m[2] ? '#s' + m[2] : '')); return; }
    var mark = function () {
      var s = seen();
      Array.prototype.forEach.call(cards, function (a) {
        var on = s.indexOf(a.getAttribute('data-id')) > -1, t = a.querySelector('.wk-seen');
        a.classList.toggle('is-seen', on); if (t) t.hidden = !on;
      });
    };
    mark(); addEventListener('pageshow', mark);
    addEventListener('hashchange', function () {
      var h = location.hash.slice(1).match(/^([a-z-]+?)(?:-(\d))?$/);
      if (h && byId[h[1]]) location.replace(byId[h[1]].href + (h[2] ? '#s' + h[2] : ''));
    });
    // arriving from the last case: land exactly where the cases end, even if the page grew while loading
    var back = null; try { back = sessionStorage.getItem('cases_return'); sessionStorage.removeItem('cases_return'); } catch (e) {}
    var more = document.getElementById('more');
    if (back && more && location.hash === '#more') {
      var pin = function () { more.scrollIntoView({ block: 'start' }); };
      addEventListener('load', function () { requestAnimationFrame(pin); setTimeout(pin, 250); });
    }
  }

  /* ---- case page ---- */
  var nx = document.querySelector('.nx[data-cur]');
  if (!nx) return;
  try { sessionStorage.setItem('seen', '1'); } catch (e) {}  // skip the home intro loader on the way back
  var cur = nx.getAttribute('data-cur'), seq = JSON.parse(nx.getAttribute('data-seq')), s = seen();
  if (s.indexOf(cur) < 0) { s.push(cur); save(s); }
  var i0 = seq.indexOf(cur), next = null;
  for (var k = 1; k < seq.length; k++) { var id = seq[(i0 + k) % seq.length]; if (s.indexOf(id) < 0) { next = id; break; } }
  var on = nx.querySelector('.nx-on'), done = nx.querySelector('.nx-done'), pull = nx.querySelector('.nx-pull');
  if (next) {
    Array.prototype.forEach.call(nx.querySelectorAll('.nx-card'), function (a) { a.hidden = a.getAttribute('data-id') !== next; });
    return;
  }
  on.hidden = true; done.hidden = false; pull.hidden = false; nx.classList.add('is-done');
  var go = nx.querySelector('.nx-go');
  go.addEventListener('click', function () { try { sessionStorage.setItem('cases_return', '1'); } catch (e) {} });
  var bar = pull.querySelector('.nx-bar i'), root = document.documentElement;
  var armed = false, timer = 0, gone = false;
  function tick() {
    var r = pull.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight - r.top) / r.height));
    if (scrollY >= root.scrollHeight - innerHeight - 2) p = 1;
    if (p < 0.5) armed = true;
    bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    pull.classList.toggle('full', p >= 0.985);
    if (armed && !gone && p >= 0.985) {
      if (!timer) timer = setTimeout(function () { gone = true; try { sessionStorage.setItem('cases_return', '1'); } catch (e) {} location.href = go.href; }, 420);
    } else if (timer && p < 0.985) { clearTimeout(timer); timer = 0; }
  }
  addEventListener('scroll', tick, { passive: true });
  addEventListener('resize', tick);
  addEventListener('pageshow', function (e) { if (e.persisted) { armed = false; gone = false; clearTimeout(timer); timer = 0; tick(); } });
  tick();
})();
