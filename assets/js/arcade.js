/* ============================================================
   Bonus level: a little arcade below the footer, a screensaver,
   and a note in the console. Vanilla JS, no dependencies.
   Theme: the future as we pictured it in 1999.
   ============================================================ */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var PT = /^pt/i.test(root.lang || '');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = matchMedia('(pointer: coarse)').matches;
  var EMAIL = (window.SITE && window.SITE.email) || 'hojesoualine@gmail.com';
  var W = 640, H = 480;
  var C = { bg: '#fbfaf4', ink: '#111', orange: '#ff5a1f', blue: '#1479ff', peach: '#ffa76f', pink: '#ffb1ea', lime: '#e2e800', sky: '#6fc3ff', navy: '#0b2a8f', white: '#fff' };

  /* ---------------- strings ---------------- */
  var T = PT ? {
    hint: 'psiu — o site não acaba aqui. Continue descendo <b>↓</b>',
    lvl: 'Fase bônus · você achou', h2: 'Boas-vindas ao <em>futuro</em>',
    sub: 'A internet de amanhã, do jeitinho que a gente imaginava em 1999. Escolha um CD: os jogos são por conta da casa.',
    snd: ['Som: off', 'Som: on'], screen: 'Tela do jogo', discs: 'CDs de jogos',
    keys: 'Setas ou WASD movem · Espaço = A · X = B · P = start', sel: 'Select', start: 'Start',
    top: '↑ Voltar pro portfólio', made: 'Feito à mão em Florianópolis · os recordes ficam só neste navegador',
    ready: 'Pronto.', pick: 'Escolha um CD aqui embaixo, ou use ◀ ▶ e o botão A.',
    loading: 'Carregando', ok: 'OK', mem: 'Memória: 640K — mais que suficiente',
    pressA: coarse ? 'Toque em A pra começar' : 'Aperte A ou Espaço pra começar',
    over: 'Fim de jogo', win: 'Você venceu!', score: 'Pontos', rec: 'Recorde', newRec: 'Novo recorde!', again: 'A = jogar de novo · B = menu',
    paused: 'Pausado', cont: 'A = continuar · B = menu',
    lives: 'Vidas', lvlS: 'Fase', noRec: 'sem recorde', moves: 'jogadas', soon: 'em breve',
    g: {
      maze: ['Caça-Pixel', 'Coma todos os pixels e fuja dos bugs. O café vira o jogo.', 'Setas/WASD ou deslize na tela'],
      run: ['Corre que é Prazo', 'Pule os bugs e se abaixe pros e-mails de última hora.', 'Espaço/↑ pula · ↓ abaixa · toque pra pular'],
      mem: ['Memória do Portfólio', 'Encontre os pares de projetos reais do meu arquivo.', 'Clique em duas cartas · setas + A também'],
      snake: ['Cobrinha 99', 'O clássico do celular tijolão. Cada mordida é uma skill nova.', 'Setas/WASD ou deslize · não bata na parede'],
      pet: ['Pixo', 'Um bichinho virtual que mora neste site. Não esqueça de dar comida pra ele.', '◀ ▶ escolhe · A confirma']
    },
    memWin: function (m, s) { return 'Todos os pares em ' + m + ' jogadas e ' + s + 's.'; },
    memSee: 'Esses projetos estão no arquivo ↑', memRec: function (m) { return 'Recorde ' + m + ' jogadas'; },
    skills: ['Figma', 'Webflow', 'WordPress', 'HubSpot', 'Branding', 'Landing pages', 'E-mail marketing', 'Decks de vendas', 'eBooks', 'Campanhas', 'IA no processo', 'Social media', 'Eventos', 'Design systems', 'Liderança'],
    pet: {
      bars: ['Comida', 'Diversão', 'Energia'], acts: ['Comer', 'Brincar', 'Dormir', 'Carinho'], wake: 'Acordar',
      name: 'Dê um nome pro seu bichinho', namePh: 'PIXO', adopt: 'Adotar', age: function (d) { return d < 1 ? 'recém-chegado' : d === 1 ? '1 dia' : d + ' dias'; },
      notYet: 'ainda não adotado', feed: 'Nham! Pão de queijo.', full: 'Tô cheio, valeu!', play: 'Uhuu! Mais uma!', tired: 'Tô cansado demais…',
      sleep: 'Boa noite…', woke: 'Bom dia!', pet: 'Adorei o carinho ♥', shh: 'Shhh, tá dormindo.', hungry: 'Tô com fome…', bored: 'Bora brincar?', sleepy: 'Que soninho…', hi: function (n) { return 'Oi! Eu sou ' + n + '.'; }, back: function (n) { return n + ' sentiu sua falta!'; }
    },
    ss: [coarse ? 'Protetor de tela · toque pra voltar' : 'Protetor de tela · mexa o mouse pra voltar', 'Cantinhos acertados'], open: 'aberta a novas vagas ✦'
  } : {
    hint: 'psst — the site doesn’t end here. Keep scrolling <b>↓</b>',
    lvl: 'Bonus level · you found it', h2: 'Welcome to the <em>future</em>',
    sub: 'The internet of tomorrow, exactly how we pictured it in 1999. Pick a disc — the games are on the house.',
    snd: ['Sound: off', 'Sound: on'], screen: 'Game screen', discs: 'Game discs',
    keys: 'Arrows or WASD move · Space = A · X = B · P = start', sel: 'Select', start: 'Start',
    top: '↑ Back to the portfolio', made: 'Hand-made in Florianópolis · high scores live only in this browser',
    ready: 'Ready.', pick: 'Pick a disc below, or use ◀ ▶ and the A button.',
    loading: 'Loading', ok: 'OK', mem: 'Memory: 640K — more than enough',
    pressA: coarse ? 'Tap A to start' : 'Press A or Space to start',
    over: 'Game over', win: 'You win!', score: 'Score', rec: 'Record', newRec: 'New record!', again: 'A = again · B = menu',
    paused: 'Paused', cont: 'A = continue · B = menu',
    lives: 'Lives', lvlS: 'Level', noRec: 'no record yet', moves: 'moves', soon: 'coming soon',
    g: {
      maze: ['Pixel Hunt', 'Eat every pixel and dodge the bugs. Coffee turns the tables.', 'Arrows/WASD or swipe'],
      run: ['Deadline Dash', 'Jump the bugs, duck the last-minute emails.', 'Space/↑ jump · ↓ duck · tap to jump'],
      mem: ['Portfolio Memory', 'Match pairs of real projects from my archive.', 'Click two cards · arrows + A work too'],
      snake: ['Snake 99', 'The brick-phone classic. Every bite is a new skill.', 'Arrows/WASD or swipe · mind the walls'],
      pet: ['Pixo', 'A virtual pet that lives on this site. Don’t forget to feed it.', '◀ ▶ choose · A to do it']
    },
    memWin: function (m, s) { return 'All pairs in ' + m + ' moves and ' + s + 's.'; },
    memSee: 'These projects live in the archive ↑', memRec: function (m) { return 'Record ' + m + ' moves'; },
    skills: ['Figma', 'Webflow', 'WordPress', 'HubSpot', 'Branding', 'Landing pages', 'Email marketing', 'Sales decks', 'eBooks', 'Campaigns', 'AI in the flow', 'Social media', 'Events', 'Design systems', 'Team lead'],
    pet: {
      bars: ['Food', 'Fun', 'Energy'], acts: ['Feed', 'Play', 'Sleep', 'Pet'], wake: 'Wake',
      name: 'Name your pet', namePh: 'PIXO', adopt: 'Adopt', age: function (d) { return d < 1 ? 'brand new' : d === 1 ? '1 day old' : d + ' days old'; },
      notYet: 'not adopted yet', feed: 'Yum! A cheese bread.', full: 'I’m full, thanks!', play: 'Wheee! Again!', tired: 'Too tired…',
      sleep: 'Good night…', woke: 'Good morning!', pet: 'Loved that ♥', shh: 'Shh, it’s sleeping.', hungry: 'I’m hungry…', bored: 'Wanna play?', sleepy: 'So sleepy…', hi: function (n) { return 'Hi! I’m ' + n + '.'; }, back: function (n) { return n + ' missed you!'; }
    },
    ss: [coarse ? 'Screensaver · tap to come back' : 'Screensaver · move the mouse to come back', 'Corners hit'], open: 'open to new roles ✦'
  };

  /* ---------------- helpers ---------------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('arc:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('arc:' + k, JSON.stringify(v)); } catch (e) {} }
  };
  function track(name, p) { try { if (typeof window.gtag === 'function') window.gtag('event', name, p || {}); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function irnd(n) { return Math.floor(Math.random() * n); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = irnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pad(n, l) { n = String(Math.floor(n)); while (n.length < l) n = '0' + n; return n; }
  var DV = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  var OPP = { up: 'down', down: 'up', left: 'right', right: 'left' };

  function px(ctx, rows, pal, x, y, s, flip) {
    for (var r = 0; r < rows.length; r++) {
      var row = rows[r];
      for (var c = 0; c < row.length; c++) {
        var col = pal[row[c]]; if (!col) continue;
        ctx.fillStyle = col; ctx.fillRect(Math.round(x + (flip ? row.length - 1 - c : c) * s), Math.round(y + r * s), s, s);
      }
    }
  }
  function svgPix(rows, pal) {
    var w = rows[0].length, h = rows.length, out = '';
    rows.forEach(function (row, y) { for (var x = 0; x < row.length; x++) if (pal[row[x]]) out += '<rect x="' + x + '" y="' + y + '" width="1.02" height="1.02" fill="' + pal[row[x]] + '"/>'; });
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + out + '</svg>';
  }

  /* ---------------- sound (off by default) ---------------- */
  var Snd = {
    on: !!store.get('snd', false), ac: null,
    tone: function (f, d, type, v, slide) {
      if (!this.on) return;
      try {
        if (!this.ac) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; this.ac = new AC(); }
        if (this.ac.state === 'suspended') this.ac.resume();
        var ac = this.ac, o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
        o.type = type || 'square'; o.frequency.setValueAtTime(f, t);
        if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
        g.gain.setValueAtTime(v || 0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + 0.03);
      } catch (e) {}
    }
  };
  var sfx = {
    blip: function () { Snd.tone(880, 0.05, 'square', 0.035); },
    eat: function () { Snd.tone(620, 0.05, 'square', 0.03); },
    good: function () { Snd.tone(988, 0.07, 'square', 0.04); setTimeout(function () { Snd.tone(1319, 0.16, 'square', 0.04); }, 70); },
    bad: function () { Snd.tone(330, 0.5, 'square', 0.05, 60); },
    jump: function () { Snd.tone(320, 0.14, 'square', 0.04, 720); },
    flip: function () { Snd.tone(700, 0.04, 'triangle', 0.07); },
    boot: function () { Snd.tone(196, 0.12, 'square', 0.04); setTimeout(function () { Snd.tone(392, 0.12, 'square', 0.04); }, 110); setTimeout(function () { Snd.tone(784, 0.22, 'square', 0.04); }, 220); },
    power: function () { Snd.tone(220, 0.35, 'sawtooth', 0.04, 880); }
  };

  /* ---------------- pixel art (all original) ---------------- */
  var ICON_PAL = { K: C.ink, W: C.white, O: C.orange, L: C.lime, P: C.pink, B: C.blue, S: '#9cc6ff' };
  var ICONS = {
    maze: ['K.........', 'KK........', 'KWK.......', 'KWWK......', 'KWWWK.....', 'KWWWWK....', 'KWWWWWK...', 'KWWKKKK...', 'KK.KWK....', 'K...KWK...', '.....KK...'],
    run: ['...KKKK...', '....KK....', '..KKKKKK..', '.KWWWWWWK.', 'KWWWKWWWWK', 'KWWWKWWWWK', 'KWWWKKKWWK', 'KWWWWWWWWK', '.KWWWWWWK.', '..KKKKKK..'],
    mem: ['KKKKKK....', 'KSSSSK....', 'KSKKKKKK..', 'KSKWWWWK..', 'KSKWOOWK..', 'KKKWOOWK..', '..KWWWWK..', '..KKKKKK..'],
    snake: ['..........', 'KKKKKKKK..', '.......K..', '..KKKKKK..', '..K.......', '..KKKKKKKO', '..........'],
    pet: ['....OO....', '.....K....', '..KKKKKK..', '.KLLLLLLK.', 'KLWKLLWKLK', 'KLKKLLKKLK', 'KLLLKKLLLK', '.KLLLLLLK.', '..KK..KK..']
  };

  /* ============================================================
     DOM
     ============================================================ */
  var contact = doc.querySelector('.contact');
  var main = doc.querySelector('main') || doc.body;
  var foot = doc.querySelector('.foot');
  if (foot) {
    var hint = doc.createElement('a'); hint.className = 'arc-hint mono'; hint.href = '#arcade'; hint.innerHTML = T.hint; foot.insertBefore(hint, foot.firstChild);
  }
  var ORDER = ['maze', 'run', 'mem', 'snake', 'pet'];
  function avail() { return ORDER.filter(function (id) { return !!GAMES[id]; }); }
  var DISC_C = { maze: C.lime, run: C.orange, mem: C.pink, snake: '#9cc6ff', pet: C.peach };
  var sparkle = '<svg viewBox="0 0 24 24"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill="currentColor"/></svg>';
  var globe = '<svg viewBox="0 0 300 300" fill="none" stroke="currentColor" stroke-width="3"><circle cx="150" cy="150" r="110"/>' +
    '<g><ellipse class="m" cx="150" cy="150" rx="110" ry="110"/><ellipse class="m" cx="150" cy="150" rx="110" ry="110"/><ellipse class="m" cx="150" cy="150" rx="110" ry="110"/><ellipse class="m" cx="150" cy="150" rx="110" ry="110"/></g>' +
    '<line x1="40" y1="150" x2="260" y2="150"/><ellipse cx="150" cy="95" rx="95" ry="12"/><ellipse cx="150" cy="205" rx="95" ry="12"/><ellipse cx="150" cy="60" rx="62" ry="7"/><ellipse cx="150" cy="240" rx="62" ry="7"/>' +
    '<g class="ring"><ellipse cx="150" cy="150" rx="148" ry="42" stroke="' + C.orange + '" stroke-width="4" transform="rotate(-24 150 150)"/><circle cx="286" cy="92" r="10" fill="' + C.lime + '" stroke="' + C.ink + '" stroke-width="3"/></g></svg>';

  var sec = doc.createElement('section');
  sec.className = 'arc'; sec.id = 'arcade'; sec.setAttribute('aria-labelledby', 'arc-h');
  var discs = ORDER.map(function (id) {
    return '<button type="button" class="disc" data-g="' + id + '" aria-pressed="false" style="--cc:' + DISC_C[id] + '">' +
      '<span class="disc-cd">' + svgPix(ICONS[id], ICON_PAL) + '</span><b>' + esc(T.g[id][0]) + '</b><small>' + esc(T.g[id][1]) + '</small><em data-rec="' + id + '"></em></button>';
  }).join('');
  var btn = function (cls, k, label, inner) { return '<button type="button" class="' + cls + '" data-k="' + k + '" aria-label="' + label + '">' + inner + '</button>'; };
  sec.innerHTML =
    '<div class="arc-in">' +
    '<div class="arc-deco" aria-hidden="true">' +
      '<div class="arc-globe">' + globe + '</div>' +
      '<span class="arc-spark" style="left:8%;top:12%;--s:30px;--c:' + C.orange + '">' + sparkle + '</span>' +
      '<span class="arc-spark" style="left:16%;top:24%;--s:16px;--c:' + C.blue + ';--d:-.8s">' + sparkle + '</span>' +
      '<span class="arc-spark" style="right:30%;top:7%;--s:20px;--c:' + C.pink + ';--d:-1.4s">' + sparkle + '</span>' +
      '<span class="arc-spark" style="left:5%;top:58%;--s:22px;--c:' + C.blue + ';--d:-.4s">' + sparkle + '</span>' +
      '<span class="arc-spark" style="right:6%;top:52%;--s:28px;--c:' + C.orange + ';--d:-2s">' + sparkle + '</span>' +
      '<span class="arc-spark" style="right:12%;bottom:12%;--s:18px;--c:' + C.pink + ';--d:-1s">' + sparkle + '</span>' +
      '<span class="arc-bub" style="left:3%;top:30%;--s:90px;--c:rgba(255,177,234,.55);--t:13s"></span>' +
      '<span class="arc-bub" style="left:12%;top:70%;--s:54px;--c:rgba(20,121,255,.35);--t:11s;--d:-3s;--x:-30px"></span>' +
      '<span class="arc-bub" style="right:4%;top:66%;--s:110px;--c:rgba(226,232,0,.5);--t:16s;--d:-5s"></span>' +
      '<span class="arc-bub" style="right:18%;top:30%;--s:40px;--c:rgba(255,90,31,.35);--t:10s;--d:-2s;--x:-14px"></span>' +
    '</div>' +
    '<header class="arc-head"><p class="arc-lvl mono"><i></i>' + T.lvl + '</p><h2 id="arc-h">' + T.h2 + '</h2><p class="arc-sub">' + T.sub + '</p></header>' +
    '<div class="arc-machine">' +
      '<div class="arc-top"><span class="arc-pwr" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3v8M6.6 6.6a8 8 0 1 0 10.8 0"/></svg></span>' +
        '<span class="arc-url" aria-hidden="true">http://<b>www.aline.2000</b></span><span class="arc-lights" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '<button type="button" class="arc-btn" data-snd aria-pressed="false"></button></div>' +
      '<div class="arc-bezel"><div class="arc-screen" tabindex="0" role="application" aria-roledescription="game" aria-label="' + esc(T.screen) + '">' +
        '<canvas width="' + W + '" height="' + H + '"></canvas><div class="arc-mem" hidden></div><div class="arc-pet" hidden></div>' +
        '<div class="arc-hud"></div><div class="arc-ov" aria-live="polite"></div><div class="arc-scan" aria-hidden="true"></div></div></div>' +
      '<div class="arc-deck">' +
        '<div class="dpad" role="group" aria-label="D-pad">' + btn('u', 'up', '↑', '▲') + btn('l', 'left', '←', '◀') + btn('r', 'right', '→', '▶') + btn('d', 'down', '↓', '▼') + '</div>' +
        '<div class="arc-mid"><div class="row"><button type="button" class="mid-b" data-k="select"><i></i>' + T.sel + '</button><button type="button" class="mid-b" data-k="start"><i></i>' + T.start + '</button></div><p class="arc-keys">' + T.keys + '</p></div>' +
        '<div class="ab">' + btn('b', 'b', 'B', 'B') + btn('a', 'a', 'A', 'A') + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="arc-discs" role="group" aria-label="' + esc(T.discs) + '">' + discs + '</div>' +
    '<p class="arc-end mono"><a href="#main">' + T.top + '</a><span>' + T.made + '</span></p>' +
    '</div>';
  if (contact && contact.parentNode) contact.parentNode.insertBefore(sec, contact.nextSibling); else main.appendChild(sec);

  var $ = function (s) { return sec.querySelector(s); };
  var machine = $('.arc-machine'), scr = $('.arc-screen'), cv = $('canvas'), ctx = cv.getContext('2d');
  var ov = $('.arc-ov'), hud = $('.arc-hud'), memEl = $('.arc-mem'), petEl = $('.arc-pet'), sndBtn = $('[data-snd]');
  ctx.imageSmoothingEnabled = false;

  function sndLabel() { sndBtn.textContent = T.snd[Snd.on ? 1 : 0]; sndBtn.setAttribute('aria-pressed', Snd.on ? 'true' : 'false'); }
  sndLabel();
  sndBtn.addEventListener('click', function () { Snd.on = !Snd.on; store.set('snd', Snd.on); sndLabel(); sfx.blip(); });

  /* ---------------- records ---------------- */
  var HI = store.get('hi', {});
  function record(id, val, lower) {
    var old = HI[id], better = val > 0 && (old == null || (lower ? val < old : val > old));
    if (better) { HI[id] = val; store.set('hi', HI); }
    paintRecords(); return better;
  }
  function paintRecords() {
    sec.querySelectorAll('[data-rec]').forEach(function (el) {
      var id = el.getAttribute('data-rec'), v = HI[id], txt;
      if (!GAMES[id]) txt = T.soon;
      else if (id === 'pet') { var p = store.get('pet', null); txt = p ? p.name + ' · ' + T.pet.age(petAge(p)) : T.pet.notYet; }
      else if (id === 'mem') txt = v ? T.memRec(v) : T.noRec;
      else txt = v ? T.rec + ' ' + v : T.noRec;
      el.textContent = txt;
    });
  }

  /* ============================================================
     CONTROLLER
     ============================================================ */
  var A = { g: null, st: 'attract', vis: false, raf: 0, last: 0, t: 0, pick: 0, hot: false };
  var GAMES = {};

  function ovShow(html, dim) { ov.innerHTML = html; ov.hidden = false; ov.classList.toggle('dim', !!dim); ov.classList.remove('att'); }
  function ovHide() { ov.hidden = true; ov.innerHTML = ''; }
  function setHud(l, r) { hud.innerHTML = (l || r) ? '<span>' + (l || '') + '</span><span>' + (r || '') + '</span>' : ''; }
  function screenMode(m) { scr.classList.toggle('lcd', m === 'lcd'); scr.classList.toggle('day', m === 'day'); }

  function frame(now) {
    A.raf = 0;
    if (!A.vis || doc.hidden) return;
    var dt = A.last ? Math.min(0.05, (now - A.last) / 1000) : 0.016; A.last = now; A.t += dt;
    if (A.g) { if (A.st === 'play' && A.g.update) A.g.update(dt); if (A.g.draw) A.g.draw(ctx, dt); }
    else drawAttract(dt);
    A.raf = requestAnimationFrame(frame);
  }
  function kick() { if (!A.raf && A.vis && !doc.hidden) { A.last = 0; A.raf = requestAnimationFrame(frame); } }

  /* attract screen: 1999-style boot screen with a spinning wire globe */
  var stars = []; for (var i = 0; i < 70; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, s: rnd(1, 3), p: Math.random() * 6 });
  function bgBlue(ctx) {
    var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1647c9'); g.addColorStop(1, '#061a63');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  function wireGlobe(ctx, x, y, r, t, col) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    for (var k = 0; k < 4; k++) { var a = (t * 0.6 + k * Math.PI / 4) % Math.PI; var rx = Math.abs(Math.cos(a)) * r; ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.5, rx), r, 0, 0, Math.PI * 2); ctx.stroke(); }
    [-0.6, -0.3, 0, 0.3, 0.6].forEach(function (f) { var yy = y + f * r, rr = Math.sqrt(1 - f * f) * r; ctx.beginPath(); ctx.ellipse(x, yy, rr, rr * 0.12, 0, 0, Math.PI * 2); ctx.stroke(); });
    ctx.restore();
  }
  function drawAttract() {
    bgBlue(ctx);
    stars.forEach(function (s) { ctx.globalAlpha = 0.35 + 0.35 * Math.sin(A.t * 2 + s.p); ctx.fillStyle = '#cfe2ff'; ctx.fillRect(s.x, s.y, s.s, s.s); });
    ctx.globalAlpha = 1;
    wireGlobe(ctx, W / 2, 128, 64, A.t, 'rgba(255,255,255,.85)');
    ctx.save(); ctx.translate(W / 2, 128); ctx.rotate(-0.4); ctx.strokeStyle = C.orange; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 102, 24, 0, 0, Math.PI * 2); ctx.stroke();
    var sa = A.t * 1.4; ctx.fillStyle = C.lime; ctx.beginPath(); ctx.arc(Math.cos(sa) * 102, Math.sin(sa) * 24, 7, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  function attractOverlay() {
    var av = avail(), id = av[A.pick % av.length];
    ovShow('<p class="k">ALINE·OS 2000</p><p class="t">' + T.ready + '</p><p class="d">' + T.pick + '</p><p class="p">◀ ' + esc(T.g[id][0]) + ' ▶</p>', false);
    ov.classList.add('att');
  }
  function toAttract() {
    if (A.g && A.g.destroy) A.g.destroy();
    A.g = null; A.st = 'attract'; setHud(''); screenMode(''); scr.classList.remove('lock');
    memEl.hidden = true; petEl.hidden = true;
    sec.querySelectorAll('.disc').forEach(function (d) { d.setAttribute('aria-pressed', 'false'); });
    attractOverlay(); kick();
  }

  var bootTimer = 0;
  function select(id) {
    if (!GAMES[id]) return;
    if (A.g && A.g.destroy) A.g.destroy();
    clearTimeout(bootTimer);
    A.g = GAMES[id]; A.pick = Math.max(0, avail().indexOf(id)); A.st = 'boot';
    sec.querySelectorAll('.disc').forEach(function (d) { d.setAttribute('aria-pressed', d.getAttribute('data-g') === id ? 'true' : 'false'); });
    memEl.hidden = true; petEl.hidden = true; setHud(''); scr.classList.remove('lock'); screenMode(A.g.mode || '');
    track('arcade_select', { game: id });
    try { scr.focus({ preventScroll: true }); } catch (e) { scr.focus(); }
    A.hot = true; sfx.boot();
    var name = T.g[id][0].toUpperCase().replace(/[^A-Z0-9À-Ü ]/g, '').replace(/ /g, '_');
    var lines = ['C:\\&gt; RUN ' + name + '.EXE', T.loading + ' ' + name + '… <b>' + T.ok + '</b>', T.mem];
    var n = 0, step = reduce ? 0 : 230;
    A.g.init();
    (function type() {
      ovShow('<div class="boot">' + lines.slice(0, n + 1).join('<br>') + '</div>', true);
      if (n < lines.length - 1) { n++; bootTimer = setTimeout(type, step); }
      else bootTimer = setTimeout(toTitle, step + 160);
    })();
    kick();
  }
  function toTitle() {
    if (!A.g) return;
    if (A.g.noTitle) { start(); return; }
    A.st = 'title';
    var g = T.g[A.g.id], rec = HI[A.g.id];
    ovShow('<p class="k">' + T.rec + ': ' + (rec ? (A.g.id === 'mem' ? rec + ' ' + T.moves : rec) : T.noRec) + '</p><p class="t"><span>' + esc(g[0]) + '</span></p><p class="d">' + esc(g[1]) + '</p><p class="h">' + esc(g[2]) + '</p><p class="p">' + T.pressA + '</p>', true);
  }
  function start() {
    A.st = 'play'; ovHide();
    if (A.g.lock) scr.classList.add('lock');
    A.g.start();
    track('arcade_play', { game: A.g.id });
    kick();
  }
  function gameOver(score, label, won) {
    A.st = 'over'; scr.classList.remove('lock');
    var lower = A.g.id === 'mem', isNew = record(A.g.id, score, lower);
    ovShow('<p class="k">' + (won ? T.win : T.over) + '</p><p class="s">' + (label || (T.score + ' ' + score)) + '</p>' + (isNew ? '<p class="n">' + T.newRec + '</p>' : '<p class="h">' + T.rec + ' ' + (HI[A.g.id] || 0) + '</p>') + (A.g.extra ? A.g.extra() : '') + '<p class="p">' + T.again + '</p>', true);
    track('arcade_over', { game: A.g.id, score: score });
  }
  function pause() { if (A.st !== 'play' || !A.g || A.g.noPause) return; A.st = 'pause'; ovShow('<p class="t"><span>' + T.paused + '</span></p><p class="p">' + T.cont + '</p>', true); }
  function resume() { A.st = 'play'; ovHide(); kick(); }

  function press(k, down) {
    if (!down) { if (A.g && A.st === 'play' && A.g.input) A.g.input(k, false); return; }
    if (k === 'select') { toAttract(); return; }
    switch (A.st) {
      case 'attract':
        var av = avail();
        if (k === 'left' || k === 'right') { A.pick = (A.pick + (k === 'left' ? av.length - 1 : 1)) % av.length; sfx.blip(); attractOverlay(); }
        else if (k === 'a' || k === 'start') select(av[A.pick % av.length]);
        break;
      case 'title': if (k === 'a' || k === 'start') { sfx.blip(); start(); } else if (k === 'b') toAttract(); break;
      case 'play': if (k === 'start') pause(); else if (A.g.input) A.g.input(k, true); break;
      case 'pause': if (k === 'a' || k === 'start') resume(); else if (k === 'b') toAttract(); break;
      case 'over': if (k === 'a' || k === 'start') { A.g.init(); start(); } else if (k === 'b') toAttract(); break;
    }
  }

  /* keyboard: only while the machine (or a disc) has focus */
  var KEYS = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'a', Enter: 'a', KeyZ: 'a', KeyJ: 'a', KeyX: 'b', KeyK: 'b', Escape: 'b', KeyP: 'start' };
  function engaged() { var a = doc.activeElement; return !!a && machine.contains(a); }
  doc.addEventListener('keydown', function (e) {
    if (!engaged() || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var k = KEYS[e.code]; if (!k) return;
    e.preventDefault(); if (!e.repeat) press(k, true);
  });
  doc.addEventListener('keyup', function (e) { if (!engaged()) return; var k = KEYS[e.code]; if (k) press(k, false); });

  /* on-screen buttons */
  sec.querySelectorAll('[data-k]').forEach(function (b) {
    var k = b.getAttribute('data-k'), held = false;
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); held = true; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (x) {} if (doc.activeElement !== scr && !machine.contains(doc.activeElement)) try { scr.focus({ preventScroll: true }); } catch (x) {} press(k, true); });
    var up = function () { if (!held) return; held = false; b.classList.remove('on'); press(k, false); };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('lostpointercapture', up);
    b.addEventListener('click', function (e) { if (e.detail === 0) { press(k, true); press(k, false); } });
  });
  sec.querySelectorAll('.disc').forEach(function (d) { d.addEventListener('click', function () { select(d.getAttribute('data-g')); }); });

  /* swipe / tap on the screen */
  var sw = null;
  scr.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button,input,a,form')) return;
    sw = { x: e.clientX, y: e.clientY };
    if (A.st === 'play' && A.g && A.g.tapHold) { A.g.input('a', true); }
  });
  scr.addEventListener('pointerup', function (e) {
    if (!sw) return;
    var dx = e.clientX - sw.x, dy = e.clientY - sw.y, far = Math.max(Math.abs(dx), Math.abs(dy)) > 24; sw = null;
    if (A.st === 'play' && A.g && A.g.tapHold) { A.g.input('a', false); if (far && dy > 0 && Math.abs(dy) > Math.abs(dx)) { A.g.input('down', true); setTimeout(function () { if (A.g && A.g.input) A.g.input('down', false); }, 450); } return; }
    if (far) { var d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); press(d, true); press(d, false); }
    else if (A.st !== 'play') { press('a', true); press('a', false); }
  });

  /* visibility: run only on screen; pause when scrolled away */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (en) { A.vis = en.isIntersecting; if (A.vis) kick(); else if (A.st === 'play') pause(); });
    }, { threshold: 0.3 }).observe(machine);
    new IntersectionObserver(function (es) {
      es.forEach(function (en) { sec.classList.toggle('on', en.isIntersecting); doc.body.classList.toggle('arc-in-view', en.isIntersecting && en.intersectionRatio > 0.12); });
    }, { threshold: [0, 0.12, 0.3] }).observe(sec);
  } else { A.vis = true; }
  doc.addEventListener('visibilitychange', function () { if (doc.hidden) pause(); else kick(); });

  /* ============================================================
     GAME: PIXO (virtual pet)
     ============================================================ */
  var PIXO = [
    '......OO........',
    '......OO........',
    '.......K........',
    '.....KKKKK......',
    '...KKLLLLLKK....',
    '..KLLLLLLLLLK...',
    '.KLLLLLLLLLLLK..',
    '.KLLLLLLLLLLLK..',
    '.KLLLLLLLLLLLK..',
    '.KLLLLLLLLLLLK..',
    '.KLLLLLLLLLLLK..',
    '..KLLLLLLLLLK...',
    '...KKKLLLKKK....',
    '...KK.....KK....'
  ];
  var PIXO_PAL = { O: C.orange, K: C.ink, L: C.lime };
  var HEART = ['.KK.KK.', 'KPPKPPK', 'KPPPPPK', '.KPPPK.', '..KPK..', '...K...'];
  function petAge(p) { return Math.floor((Date.now() - p.born) / 86400000); }
  var RATE = { h: 0.035, f: 0.028, e: 0.02, eS: 0.25 };
  function decay(p, secs) {
    secs = Math.min(secs, 3 * 86400);
    if (p.sleep) { p.e = clamp(p.e + RATE.eS * secs, 0, 100); p.h = clamp(p.h - RATE.h * 0.5 * secs, 0, 100); p.f = clamp(p.f - RATE.f * 0.3 * secs, 0, 100); if (p.e >= 100) p.sleep = false; }
    else { p.h = clamp(p.h - RATE.h * secs, 0, 100); p.f = clamp(p.f - RATE.f * secs, 0, 100); p.e = clamp(p.e - RATE.e * secs, 0, 100); }
  }
  GAMES.pet = (function () {
    var g = { id: 'pet', noTitle: true, noPause: true, mode: 'day' }, p = null, sel = 0, x = W / 2, tx = W / 2, face = 1, anim = null, msgT = 0, saveT = 0, idleT = 3, fx = [], ui = {};
    function save() { if (p) { p.last = Date.now(); store.set('pet', p); } }
    function say(s) { ui.msg.textContent = s; msgT = 3.2; }
    function build() {
      petEl.innerHTML = '<div class="pet-top"><div><b class="pet-name"></b><span class="pet-age"></span></div><div class="pet-bars">' +
        T.pet.bars.map(function (b) { return '<div class="pet-bar"><em>' + b + '</em><span>' + '<i></i>'.repeat(10) + '</span></div>'; }).join('') + '</div></div>' +
        '<p class="pet-msg" aria-live="polite"></p><div class="pet-acts">' + T.pet.acts.map(function (a, i) { return '<button type="button" data-i="' + i + '">' + a + '</button>'; }).join('') + '</div>';
      ui.name = petEl.querySelector('.pet-name'); ui.age = petEl.querySelector('.pet-age'); ui.msg = petEl.querySelector('.pet-msg');
      ui.bars = petEl.querySelectorAll('.pet-bar'); ui.acts = petEl.querySelectorAll('.pet-acts button');
      ui.acts.forEach(function (b) { b.addEventListener('click', function (e) { if (e.detail === 0) return; sel = +b.getAttribute('data-i'); act(sel); paint(); }); b.addEventListener('focus', function () { sel = +b.getAttribute('data-i'); paint(); }); });
    }
    function paint() {
      if (!p) return;
      ui.name.textContent = p.name; ui.age.textContent = T.pet.age(petAge(p));
      [p.h, p.f, p.e].forEach(function (v, i) { var n = Math.ceil(v / 10); ui.bars[i].classList.toggle('low', v < 25); ui.bars[i].querySelectorAll('i').forEach(function (el, j) { el.classList.toggle('f', j < n); }); });
      ui.acts.forEach(function (b, i) { b.classList.toggle('sel', i === sel); });
      ui.acts[2].textContent = p.sleep ? T.pet.wake : T.pet.acts[2];
    }
    function act(i) {
      if (!p || anim && anim.lock) return;
      if (p.sleep && i !== 2) { say(T.pet.shh); sfx.blip(); return; }
      if (i === 0) { if (p.h > 92) { say(T.pet.full); return; } p.h = clamp(p.h + 28, 0, 100); p.e = clamp(p.e + 2, 0, 100); anim = { k: 'eat', t: 1.4, lock: true }; say(T.pet.feed); sfx.eat(); }
      else if (i === 1) { if (p.e < 15) { say(T.pet.tired); return; } p.f = clamp(p.f + 25, 0, 100); p.e = clamp(p.e - 8, 0, 100); p.h = clamp(p.h - 4, 0, 100); anim = { k: 'play', t: 2, lock: true }; say(T.pet.play); sfx.jump(); }
      else if (i === 2) { p.sleep = !p.sleep; say(p.sleep ? T.pet.sleep : T.pet.woke); sfx.blip(); }
      else { p.f = clamp(p.f + 10, 0, 100); anim = { k: 'love', t: 1.3 }; for (var k = 0; k < 4; k++) fx.push({ x: x + rnd(-50, 50), y: 250 + rnd(-10, 20), v: rnd(40, 70), t: 1.6 }); say(T.pet.pet); sfx.good(); }
      track('arcade_pet', { action: ['feed', 'play', 'sleep', 'pet'][i] });
      save(); paint(); paintRecords();
    }
    g.init = function () { p = store.get('pet', null); if (p) decay(p, (Date.now() - p.last) / 1000); build(); petEl.hidden = true; };
    g.start = function () {
      if (!p) {
        A.st = 'name';
        ovShow('<p class="t"><span>Pixo</span></p><p class="d">' + T.pet.name + '</p><form class="arc-name"><input maxlength="10" aria-label="' + esc(T.pet.name) + '" placeholder="' + T.pet.namePh + '" autocomplete="off"><button type="submit" class="bub">' + T.pet.adopt + '</button></form>', true);
        var f = ov.querySelector('form'), inp = f.querySelector('input');
        setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 50);
        f.addEventListener('submit', function (e) {
          e.preventDefault();
          var n = (inp.value || '').trim().slice(0, 10) || 'Pixo';
          p = { name: n, born: Date.now(), last: Date.now(), h: 80, f: 80, e: 90, sleep: false };
          save(); ovHide(); A.st = 'play'; petEl.hidden = false; paint(); say(T.pet.hi(n)); paintRecords(); sfx.good();
          try { scr.focus({ preventScroll: true }); } catch (x) {}
          track('arcade_pet', { action: 'adopt' });
        });
        return;
      }
      petEl.hidden = false; paint(); say(T.pet.back(p.name));
    };
    g.input = function (k, down) {
      if (!down || !p) return;
      if (k === 'left') { sel = (sel + 3) % 4; sfx.blip(); paint(); }
      else if (k === 'right') { sel = (sel + 1) % 4; sfx.blip(); paint(); }
      else if (k === 'a') act(sel);
    };
    g.update = function (dt) {
      if (!p) return;
      decay(p, dt);
      saveT -= dt; if (saveT <= 0) { saveT = 5; save(); paint(); }
      if (msgT > 0) { msgT -= dt; if (msgT <= 0) ui.msg.textContent = ''; }
      if (anim) { anim.t -= dt; if (anim.t <= 0) { anim = null; paint(); } }
      if (!p.sleep && !anim) {
        idleT -= dt;
        if (idleT <= 0) {
          idleT = rnd(2.5, 5); tx = clamp(x + rnd(-150, 150), 150, W - 150);
          if (!msgT) { if (p.h < 30) say(T.pet.hungry); else if (p.f < 30) say(T.pet.bored); else if (p.e < 20) say(T.pet.sleepy); }
        }
        var d = tx - x; if (Math.abs(d) > 2) { face = d > 0 ? 1 : -1; x += clamp(d, -60 * dt, 60 * dt); }
      }
      fx.forEach(function (f) { f.y -= f.v * dt; f.t -= dt; }); fx = fx.filter(function (f) { return f.t > 0; });
    };
    g.draw = function (ctx) {
      var t = A.t, sleep = p && p.sleep;
      var wall = ctx.createLinearGradient(0, 0, 0, 380); wall.addColorStop(0, '#ffe3f3'); wall.addColorStop(1, '#ffd0ea');
      ctx.fillStyle = wall; ctx.fillRect(0, 0, W, 380);
      ctx.fillStyle = 'rgba(255,255,255,.5)'; for (var i = 0; i < W; i += 40) ctx.fillRect(i, 0, 18, 380);
      ctx.fillStyle = '#ffa76f'; ctx.fillRect(0, 380, W, H - 380); ctx.fillStyle = 'rgba(17,17,17,.12)'; for (i = 0; i < W; i += 64) ctx.fillRect(i, 380, 2, H - 380);
      ctx.fillStyle = C.ink; ctx.fillRect(0, 378, W, 4);
      // window with sky and a tiny globe
      ctx.fillStyle = C.ink; ctx.fillRect(452, 108, 132, 112); ctx.fillStyle = sleep ? '#1b2a6b' : '#8fd0ff'; ctx.fillRect(458, 114, 120, 100);
      if (sleep) { ctx.fillStyle = '#fff'; [[480, 130], [540, 150], [510, 190], [560, 128]].forEach(function (s) { ctx.fillRect(s[0], s[1], 3, 3); }); ctx.fillStyle = C.lime; ctx.beginPath(); ctx.arc(552, 170, 14, 0, Math.PI * 2); ctx.fill(); }
      else { ctx.fillStyle = '#fff'; ctx.fillRect(470, 150, 46, 14); ctx.fillRect(480, 140, 26, 12); ctx.fillRect(530, 176, 40, 12); }
      ctx.fillStyle = C.ink; ctx.fillRect(516, 108, 6, 112); ctx.fillRect(452, 160, 132, 6);
      // rug
      ctx.fillStyle = 'rgba(20,121,255,.35)'; ctx.beginPath(); ctx.ellipse(W / 2, 418, 210, 30, 0, 0, Math.PI * 2); ctx.fill();
      if (!p) return;
      var hop = anim && anim.k === 'play' ? Math.abs(Math.sin(t * 9)) * 50 : anim && anim.k === 'love' ? Math.abs(Math.sin(t * 14)) * 8 : sleep ? 0 : Math.abs(Math.sin(t * 3)) * 5;
      var s = 9, w = 16 * s, h = 14 * s, px0 = x - w / 2, py0 = 380 - h - hop;
      ctx.fillStyle = 'rgba(17,17,17,.18)'; ctx.beginPath(); ctx.ellipse(x, 384, 60 - hop * 0.4, 10, 0, 0, Math.PI * 2); ctx.fill();
      px(ctx, PIXO, PIXO_PAL, px0, py0, s);
      // face (drawn on the 16-px grid)
      var mood = sleep ? 'sleep' : Math.min(p.h, p.f, p.e) < 25 ? 'sad' : (p.h > 60 && p.f > 60 && p.e > 40) ? 'happy' : 'ok';
      var blink = !sleep && (t % 4) < 0.12, look = face > 0 ? 1 : 0;
      function cell(cx, cy, col) { ctx.fillStyle = col; ctx.fillRect(px0 + cx * s, py0 + cy * s, s, s); }
      [4, 9].forEach(function (ex) {
        if (sleep || blink) { cell(ex, 7, C.ink); cell(ex + 1, 7, C.ink); }
        else { cell(ex, 6, '#fff'); cell(ex + 1, 6, '#fff'); cell(ex, 7, '#fff'); cell(ex + 1, 7, '#fff'); cell(ex + look, 7, C.ink); cell(ex + look, 6, C.ink); }
      });
      cell(3, 9, C.pink); cell(11, 9, C.pink);
      var eating = anim && anim.k === 'eat';
      if (eating && Math.floor(t * 7) % 2) { cell(6, 9, C.ink); cell(7, 9, C.ink); cell(8, 9, C.ink); cell(6, 10, C.ink); cell(7, 10, C.pink); cell(8, 10, C.ink); }
      else if (mood === 'happy' || (anim && anim.k !== 'eat')) { cell(6, 9, C.ink); cell(8, 9, C.ink); cell(7, 10, C.ink); }
      else if (mood === 'sad') { cell(7, 9, C.ink); cell(6, 10, C.ink); cell(8, 10, C.ink); if ((t % 3) < 1.5) cell(10, 8 + Math.floor((t % 1.5) * 2), C.sky); }
      else if (mood === 'sleep') { cell(7, 10, C.ink); }
      else { cell(6, 10, C.ink); cell(7, 10, C.ink); cell(8, 10, C.ink); }
      // props
      if (eating) { var fy = Math.min(py0 + 90, 120 + (1.4 - anim.t) * 400); ctx.fillStyle = '#f2c879'; ctx.beginPath(); ctx.arc(x + 4, fy, 14, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = '#c98a2e'; ctx.fillRect(x - 2, fy - 4, 4, 4); ctx.fillRect(x + 8, fy + 2, 4, 4); }
      if (anim && anim.k === 'play') { var bx = x + Math.sin(t * 4.5) * 120, by = 330 - Math.abs(Math.sin(t * 9 + 1)) * 150; ctx.fillStyle = C.lime; ctx.beginPath(); ctx.arc(bx, by, 16, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.beginPath(); ctx.arc(bx, by, 16, -0.6, 0.9); ctx.strokeStyle = C.blue; ctx.stroke(); }
      fx.forEach(function (f) { ctx.globalAlpha = clamp(f.t, 0, 1); px(ctx, HEART, { K: C.ink, P: C.pink }, f.x, f.y, 5); }); ctx.globalAlpha = 1;
      if (!sleep && !anim && p.h < 30) { ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x + 100, py0 - 10, 34, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 66, py0 + 22, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f2c879'; ctx.beginPath(); ctx.arc(x + 100, py0 - 10, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      if (sleep) {
        ctx.fillStyle = 'rgba(10,16,60,.45)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fff'; ctx.font = '800 28px Spartan, Arial Black, sans-serif';
        for (var z = 0; z < 3; z++) { var zt = (t * 0.6 + z / 3) % 1; ctx.globalAlpha = 1 - zt; ctx.fillText('z', x + 50 + zt * 50, py0 - zt * 90); }
        ctx.globalAlpha = 1;
      }
    };
    g.destroy = function () { save(); petEl.hidden = true; petEl.innerHTML = ''; };
    return g;
  })();

  /* ============================================================
     GAME: SNAKE 99 (brick-phone LCD)
     ============================================================ */
  GAMES.snake = (function () {
    var g = { id: 'snake', mode: 'lcd', lock: true }, COLS = 30, ROWS = 20, CS = 20, X0 = 20, Y0 = 56;
    var LCD = '#c9d05a', OFF = '#bec64f', ON = '#20240a';
    var body, dir, q, tick, step, food, bonus, eaten, score, skill, dead, flash;
    function free() { var c; do { c = { x: irnd(COLS), y: irnd(ROWS) }; } while (body.some(function (b) { return b.x === c.x && b.y === c.y; })); return c; }
    g.init = function () { body = [{ x: 9, y: 10 }, { x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }]; dir = 'right'; q = []; tick = 0; step = 0.12; food = free(); bonus = null; eaten = 0; score = 0; skill = ''; dead = 0; flash = 0; hudP(); };
    function hudP() { setHud(T.score + ' <b>' + pad(score, 4) + '</b>', skill ? '+ ' + esc(skill) : T.rec + ' ' + (HI.snake || 0)); }
    g.start = function () { hudP(); };
    g.input = function (k, down) { if (!down || !DV[k]) return; var last = q.length ? q[q.length - 1] : dir; if (k !== last && k !== OPP[last] && q.length < 3) q.push(k); };
    g.update = function (dt) {
      if (dead) { dead -= dt; if (dead <= 0) gameOver(score); return; }
      if (bonus) { bonus.t -= dt; if (bonus.t <= 0) bonus = null; }
      tick += dt;
      while (tick >= step && !dead) {
        tick -= step;
        if (q.length) dir = q.shift();
        var hd = { x: body[0].x + DV[dir][0], y: body[0].y + DV[dir][1] };
        var grow = hd.x === food.x && hd.y === food.y, bon = bonus && hd.x === bonus.x && hd.y === bonus.y;
        var hitSelf = body.slice(0, grow || bon ? body.length : body.length - 1).some(function (b) { return b.x === hd.x && b.y === hd.y; });
        if (hd.x < 0 || hd.y < 0 || hd.x >= COLS || hd.y >= ROWS || hitSelf) { dead = 1; sfx.bad(); return; }
        body.unshift(hd);
        if (grow) { eaten++; score += 10; step = Math.max(0.055, step - 0.003); skill = T.skills[(eaten - 1) % T.skills.length]; food = free(); sfx.eat(); if (eaten % 5 === 0) { bonus = free(); bonus.t = 5; } hudP(); }
        else if (bon) { score += 50; bonus = null; sfx.good(); hudP(); }
        else body.pop();
      }
    };
    g.draw = function (ctx) {
      ctx.fillStyle = LCD; ctx.fillRect(0, 0, W, H);
      for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) { ctx.fillStyle = OFF; ctx.fillRect(X0 + x * CS + 1, Y0 + y * CS + 1, CS - 2, CS - 2); }
      ctx.strokeStyle = ON; ctx.lineWidth = 3; ctx.strokeRect(X0 - 5, Y0 - 5, COLS * CS + 10, ROWS * CS + 10);
      var vis = !dead || Math.floor(dead * 8) % 2;
      if (vis) body.forEach(function (b, i) {
        ctx.fillStyle = ON; ctx.fillRect(X0 + b.x * CS + 1, Y0 + b.y * CS + 1, CS - 2, CS - 2);
        if (i === 0) { ctx.fillStyle = LCD; var ex = dir === 'left' ? 4 : dir === 'right' ? 12 : 8, ey = dir === 'up' ? 4 : dir === 'down' ? 12 : 6; ctx.fillRect(X0 + b.x * CS + ex, Y0 + b.y * CS + ey, 4, 4); }
      });
      if (Math.floor(A.t * 4) % 2 || A.st !== 'play') { ctx.fillStyle = ON; var fx0 = X0 + food.x * CS, fy0 = Y0 + food.y * CS; ctx.fillRect(fx0 + 7, fy0 + 2, 6, 16); ctx.fillRect(fx0 + 2, fy0 + 7, 16, 6); }
      if (bonus) { ctx.fillStyle = ON; var bx = X0 + bonus.x * CS, by = Y0 + bonus.y * CS; ctx.fillRect(bx + 1, by + 1, 18, 18); ctx.fillStyle = LCD; ctx.fillRect(bx + 5, by + 5, 10, 10); ctx.fillStyle = ON; ctx.fillRect(bx + 8, by + 8, 4, 4); ctx.fillRect(X0, Y0 + ROWS * CS + 10, (bonus.t / 5) * COLS * CS, 4); }
    };
    return g;
  })();

  /* ============================================================
     GAME: PORTFOLIO MEMORY (real projects from the archive)
     ============================================================ */
  GAMES.mem = (function () {
    var g = { id: 'mem' }, cards = [], open = [], lock = false, moves = 0, found = 0, t = 0, cur = 0, picked = [];
    function pool() {
      var seen = {}, out = [];
      doc.querySelectorAll('.grid .card a[data-slug]').forEach(function (a) {
        var s = a.getAttribute('data-slug'), img = a.querySelector('img');
        if (!seen[s] && img) { seen[s] = 1; out.push({ slug: s, title: a.getAttribute('data-title') || s, src: img.currentSrc || img.src }); }
      });
      return out;
    }
    function hudP() { setHud(T.moves + ' <b>' + moves + '</b>', found + '/6 · ' + Math.floor(t) + 's'); }
    g.init = function () { memEl.hidden = true; memEl.innerHTML = ''; moves = 0; found = 0; t = 0; cur = 0; open = []; lock = false; };
    g.start = function () {
      var p = shuffle(pool()).slice(0, 6); picked = p;
      if (p.length < 6) { gameOver(0); return; }
      cards = shuffle(p.concat(p).map(function (c) { return { slug: c.slug, title: c.title, src: c.src }; }));
      memEl.innerHTML = cards.map(function (c, i) { return '<button type="button" class="mc" data-i="' + i + '" aria-label="' + (i + 1) + '"><i class="bk">A©</i><i class="fr"><img src="' + esc(c.src) + '" alt="" draggable="false"></i></button>'; }).join('');
      memEl.hidden = false;
      memEl.querySelectorAll('.mc').forEach(function (b) { b.addEventListener('click', function () { cur = +b.getAttribute('data-i'); flip(cur); mark(); }); b.addEventListener('focus', function () { cur = +b.getAttribute('data-i'); mark(); }); });
      mark(); hudP();
    };
    function el(i) { return memEl.querySelector('[data-i="' + i + '"]'); }
    function mark() { memEl.querySelectorAll('.mc').forEach(function (b, i) { b.classList.toggle('cur', i === cur); }); }
    function flip(i) {
      if (lock || A.st !== 'play') return;
      var c = cards[i], b = el(i); if (!c || c.ok || c.up) return;
      c.up = true; b.classList.add('up'); b.setAttribute('aria-label', c.title); sfx.flip(); open.push(i);
      if (open.length < 2) return;
      moves++; lock = true; var a = cards[open[0]], bb = cards[open[1]], ia = open[0], ib = open[1]; open = []; hudP();
      if (a.slug === bb.slug) {
        setTimeout(function () {
          a.ok = bb.ok = true; el(ia).classList.add('ok'); el(ib).classList.add('ok'); found++; lock = false; sfx.good();
          setHud(T.moves + ' <b>' + moves + '</b>', '✦ ' + esc(a.title));
          if (found === 6) setTimeout(win, 700);
        }, 300);
      } else {
        el(ia).classList.add('no'); el(ib).classList.add('no');
        setTimeout(function () { [ia, ib].forEach(function (k) { cards[k].up = false; var e = el(k); if (e) { e.classList.remove('up', 'no'); e.setAttribute('aria-label', String(k + 1)); } }); lock = false; }, 900);
      }
    }
    function win() { gameOver(moves, T.memWin(moves, Math.floor(t)), true); }
    g.extra = function () { return found === 6 ? '<a class="lnk" href="#more">' + T.memSee + '</a>' : ''; };
    g.input = function (k, down) {
      if (!down) return;
      if (DV[k]) { var c = cur % 4, r = Math.floor(cur / 4); c = (c + DV[k][0] + 4) % 4; r = (r + DV[k][1] + 3) % 3; cur = r * 4 + c; mark(); var b = el(cur); if (b) try { b.focus({ preventScroll: true }); } catch (e) {} }
      else if (k === 'a') flip(cur);
    };
    g.update = function (dt) { if (found < 6) { var before = Math.floor(t); t += dt; if (Math.floor(t) !== before && !lock && open.length === 0) hudP(); } };
    g.draw = function (ctx) {
      bgBlue(ctx);
      ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1;
      for (var x = 0; x < W; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (var y = 0; y < H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      if (A.st !== 'play') wireGlobe(ctx, W / 2, H / 2, 120, A.t, 'rgba(255,255,255,.18)');
    };
    g.destroy = function () { memEl.hidden = true; memEl.innerHTML = ''; };
    return g;
  })();

  /* ============================================================
     GAME: PIXEL HUNT (maze) — a cursor eats pixels, bugs chase it
     ============================================================ */
  GAMES.maze = (function () {
    var MAP = [
      '####################',
      '#........##........#',
      '#o##.###.##.###.##o#',
      '#..................#',
      '#.##.#.######.#.##.#',
      '#....#...##...#....#',
      '####.###.##.###.####',
      '#......#....#......#',
      '#.####.#.##.#.####.#',
      '#.#..............#.#',
      '#.#.##.######.##.#.#',
      '#o.......##.......o#',
      '#.##.###.##.###.##.#',
      '#..................#',
      '####################'
    ];
    var CS = 32, g = { id: 'maze', lock: true }, grid, dots, score, lives, level, pl, bugs, scared, combo, ready, dying, clear, wallC, flashOn;
    var BUGC = [C.orange, C.pink, C.peach];
    function open(x, y) { return y >= 0 && y < grid.length && x >= 0 && x < grid[0].length && grid[y][x] !== '#'; }
    var wallN, wallH;
    function buildWalls(hi) {
      var wallC = doc.createElement('canvas'); wallC.width = W; wallC.height = H; var w = wallC.getContext('2d');
      var bg = w.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0d2470'); bg.addColorStop(1, '#071645'); w.fillStyle = bg; w.fillRect(0, 0, W, H);
      for (var y = 0; y < grid.length; y++) for (var x = 0; x < grid[0].length; x++) {
        if (grid[y][x] !== '#') continue;
        w.fillStyle = hi ? '#3a66ff' : '#163a9e'; w.fillRect(x * CS, y * CS, CS, CS);
        w.fillStyle = hi ? '#fff' : '#7fd6ff';
        if (open(x, y - 1)) w.fillRect(x * CS, y * CS, CS, 3);
        if (open(x, y + 1)) w.fillRect(x * CS, y * CS + CS - 3, CS, 3);
        if (open(x - 1, y)) w.fillRect(x * CS, y * CS, 3, CS);
        if (open(x + 1, y)) w.fillRect(x * CS + CS - 3, y * CS, 3, CS);
        if (!hi && open(x, y - 1)) { w.fillStyle = 'rgba(255,255,255,.18)'; w.fillRect(x * CS + 3, y * CS + 5, CS - 6, 3); }
      }
      return wallC;
    }
    function ent(x, y) { return { cx: x, cy: y, tx: x, ty: y, p: 0, dir: null, next: null }; }
    function pos(e) { return { x: e.cx + (e.tx - e.cx) * e.p, y: e.cy + (e.ty - e.cy) * e.p }; }
    function placeAll() {
      pl = ent(9, 13); pl.next = 'left';
      bugs = [ent(9, 9), ent(10, 9), ent(8, 9)].map(function (b, i) { b.c = BUGC[i]; b.wait = 0.6 + i * 2.2; b.scared = 0; b.dead = 0; b.home = { x: b.cx, y: b.cy }; return b; });
      scared = 0; ready = 1.4;
    }
    function newLevel() { grid = MAP.map(function (r) { return r.split(''); }); dots = 0; grid.forEach(function (r) { r.forEach(function (c) { if (c === '.' || c === 'o') dots++; }); }); wallN = buildWalls(false); wallH = buildWalls(true); wallC = wallN; placeAll(); }
    function hudP() { setHud(T.score + ' <b>' + pad(score, 5) + '</b>', T.lvlS + ' ' + level + ' · ' + T.lives + ' ' + '●'.repeat(Math.max(0, lives))); }
    g.init = function () { score = 0; lives = 3; level = 1; dying = 0; clear = 0; combo = 1; newLevel(); hudP(); };
    g.start = function () { hudP(); };
    g.input = function (k, down) {
      if (!down || !DV[k]) return;
      pl.next = k;
      if (pl.dir && k === OPP[pl.dir]) { var tx = pl.tx, ty = pl.ty; pl.tx = pl.cx; pl.ty = pl.cy; pl.cx = tx; pl.cy = ty; pl.p = 1 - pl.p; pl.dir = k; }
    };
    function step(e, spd, dt, decide) {
      if (!e.dir) { var d0 = decide(e); if (!d0) return; e.dir = d0; e.tx = e.cx + DV[d0][0]; e.ty = e.cy + DV[d0][1]; e.p = 0; }
      e.p += spd * dt;
      var guard = 0;
      while (e.p >= 1 && guard++ < 4) {
        e.cx = e.tx; e.cy = e.ty; e.p -= 1;
        var d = decide(e);
        if (!d) { e.dir = null; e.p = 0; return; }
        e.dir = d; e.tx = e.cx + DV[d][0]; e.ty = e.cy + DV[d][1];
      }
    }
    function eat(x, y) {
      var c = grid[y][x];
      if (c === '.') { grid[y][x] = ' '; dots--; score += 10; sfx.eat(); pl.bite = 0.12; }
      else if (c === 'o') { grid[y][x] = ' '; dots--; score += 50; scared = Math.max(3, 7 - level * 0.6); combo = 1; sfx.power(); bugs.forEach(function (b) { if (!b.dead && !b.wait) { b.scared = scared; if (b.dir) { var tx = b.tx, ty = b.ty; b.tx = b.cx; b.ty = b.cy; b.cx = tx; b.cy = ty; b.p = 1 - b.p; b.dir = OPP[b.dir]; } } }); }
      else return;
      hudP();
      if (dots <= 0) { clear = 1.6; sfx.good(); }
    }
    function plDecide(e) {
      eat(e.cx, e.cy);
      if (e.next && open(e.cx + DV[e.next][0], e.cy + DV[e.next][1])) return e.next;
      if (e.dir && open(e.cx + DV[e.dir][0], e.cy + DV[e.dir][1])) return e.dir;
      return null;
    }
    function bugDecide(b) {
      var opts = ['up', 'left', 'down', 'right'].filter(function (d) { return open(b.cx + DV[d][0], b.cy + DV[d][1]) && d !== OPP[b.dir]; });
      if (!opts.length) return b.dir ? OPP[b.dir] : null;
      if (b.scared > 0 || Math.random() < 0.12) return opts[irnd(opts.length)];
      var i = bugs.indexOf(b), tx = pl.cx, ty = pl.cy;
      if (i === 1 && pl.dir) { tx += DV[pl.dir][0] * 4; ty += DV[pl.dir][1] * 4; }
      if (i === 2 && Math.abs(b.cx - pl.cx) + Math.abs(b.cy - pl.cy) < 6) { tx = 1; ty = 13; }
      var best = opts[0], bd = 1e9;
      opts.forEach(function (d) { var nx = b.cx + DV[d][0], ny = b.cy + DV[d][1], dd = (nx - tx) * (nx - tx) + (ny - ty) * (ny - ty); if (dd < bd) { bd = dd; best = d; } });
      return best;
    }
    g.update = function (dt) {
      if (dying) { dying -= dt; if (dying <= 0) { dying = 0; lives--; hudP(); if (lives <= 0) { gameOver(score); return; } placeAll(); } return; }
      if (clear) { clear -= dt; flashOn = Math.floor(clear * 6) % 2 === 0; wallC = flashOn ? wallH : wallN; if (clear <= 0) { clear = 0; level++; newLevel(); hudP(); } return; }
      if (ready > 0) { ready -= dt; return; }
      if (pl.bite) pl.bite = Math.max(0, pl.bite - dt);
      var lv = 1 + (level - 1) * 0.07;
      step(pl, 5.6 * lv, dt, plDecide);
      if (scared > 0) scared -= dt;
      bugs.forEach(function (b) {
        if (b.dead) { b.dead -= dt; if (b.dead <= 0) { b.dead = 0; b.cx = b.tx = b.home.x; b.cy = b.ty = b.home.y; b.p = 0; b.dir = null; b.wait = 0.8; } return; }
        if (b.wait) { b.wait = Math.max(0, b.wait - dt); return; }
        if (b.scared > 0) b.scared -= dt;
        step(b, (b.scared > 0 ? 2.8 : 4.5) * lv, dt, bugDecide);
        var a = pos(pl), c = pos(b);
        if (Math.abs(a.x - c.x) + Math.abs(a.y - c.y) < 0.75) {
          if (b.scared > 0) { b.dead = 2.4; b.scared = 0; combo *= 2; score += 100 * combo; b.pop = { x: c.x, y: c.y, t: 1, v: 100 * combo }; sfx.good(); hudP(); }
          else { dying = 1.3; sfx.bad(); }
        }
      });
    };
    function drawCursor(ctx, x, y, dir, s) {
      var ang = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 }[dir];
      var rot = ang == null ? 0 : ang - Math.atan2(-10, -5);
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.translate(-5, -10);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 17); ctx.lineTo(4, 13); ctx.lineTo(7, 20); ctx.lineTo(10, 19); ctx.lineTo(7, 12.5); ctx.lineTo(12, 12.5); ctx.closePath();
      ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2 / s + 0.9; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
    }
    function drawBug(ctx, x, y, col, dir, t, white) {
      var a = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 }[dir] || 0;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
      var w = Math.sin(t * 22) * 3;
      for (var i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 5, 0); ctx.lineTo(i * 5 + w * (i ? 1 : -1), -13); ctx.moveTo(i * 5, 0); ctx.lineTo(i * 5 - w * (i ? 1 : -1), 13); ctx.stroke(); }
      ctx.fillStyle = white ? '#fff' : col; ctx.beginPath(); ctx.ellipse(-2, 0, 11, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(6, 0); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-8, -6, 5, 3);
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(10, 0, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(13, -3); ctx.lineTo(19, -9); ctx.moveTo(13, 3); ctx.lineTo(19, 9); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.fillRect(10, -4, 3, 3); ctx.fillRect(10, 1, 3, 3);
      ctx.restore();
    }
    g.draw = function (ctx) {
      var t = A.t;
      ctx.drawImage(wallC, 0, 0);
      for (var y = 0; y < grid.length; y++) for (var x = 0; x < grid[0].length; x++) {
        var c = grid[y][x];
        if (c === '.') { ctx.fillStyle = C.lime; ctx.fillRect(x * CS + 13, y * CS + 13, 6, 6); }
        else if (c === 'o' && Math.floor(t * 3) % 2 === 0) {
          var ox = x * CS + 6, oy = y * CS + 7;
          ctx.fillStyle = C.ink; ctx.fillRect(ox, oy + 3, 17, 15); ctx.fillStyle = '#fff'; ctx.fillRect(ox + 2, oy + 5, 13, 11); ctx.fillStyle = C.orange; ctx.fillRect(ox + 2, oy + 5, 13, 4);
          ctx.fillStyle = C.ink; ctx.fillRect(ox + 17, oy + 7, 4, 2); ctx.fillRect(ox + 19, oy + 7, 2, 7); ctx.fillRect(ox + 17, oy + 12, 4, 2);
          ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(ox + 5, oy - 2, 2, 4); ctx.fillRect(ox + 10, oy - 4, 2, 5);
        }
      }
      bugs.forEach(function (b) {
        if (b.dead) { if (b.pop && b.pop.t > 0) { b.pop.t -= 0.016; ctx.fillStyle = C.lime; ctx.font = '700 16px JetBrains, monospace'; ctx.textAlign = 'center'; ctx.fillText('+' + b.pop.v, b.pop.x * CS + 16, b.pop.y * CS + 20 - (1 - b.pop.t) * 20); ctx.textAlign = 'left'; } return; }
        var q = pos(b), sc = b.scared > 0, white = sc && b.scared < 1.6 && Math.floor(t * 8) % 2;
        if (b.wait && A.st === 'play') q.y += Math.sin(t * 6 + b.home.x) * 0.12;
        drawBug(ctx, q.x * CS + 16, q.y * CS + 16, sc ? C.blue : b.c, b.dir || 'up', A.st === 'play' && !ready ? t : 0, white);
      });
      var p0 = pos(pl);
      if (dying) {
        var k = dying / 1.3; ctx.save(); ctx.translate(p0.x * CS + 16, p0.y * CS + 16); ctx.rotate((1 - k) * 12); ctx.globalAlpha = k; drawCursor(ctx, 0, 0, pl.dir, 1.45 * k + 0.2); ctx.restore(); ctx.globalAlpha = 1;
      } else drawCursor(ctx, p0.x * CS + 16, p0.y * CS + 16, pl.dir, 1.45 + (pl.bite ? 0.25 : 0));
      if (ready > 0 && A.st === 'play') {
        ctx.fillStyle = 'rgba(7,22,69,.8)'; ctx.fillRect(W / 2 - 92, 7 * CS + 2, 184, 28);
        ctx.fillStyle = C.lime; ctx.font = '700 20px JetBrains, monospace'; ctx.textAlign = 'center'; ctx.fillText(PT ? 'PREPARA…' : 'READY…', W / 2, 7 * CS + 23); ctx.textAlign = 'left';
      }
    };
    return g;
  })();

  /* ============================================================
     GAME: DEADLINE DASH (runner on the information superhighway)
     ============================================================ */
  GAMES.run = (function () {
    var g = { id: 'run', mode: 'day', tapHold: true }, G = 398, PX = 92, S = 4;
    var P = { K: C.ink, S: '#e0a47a', W: C.white, O: C.orange, B: C.blue };
    var HEAD = ['...KK.KK....', '..KKKKKKKK..', '.KKKKKKKKKK.', 'KKKKKKKKKKK.', 'KKKKSSSSSKK.', 'KKKSSKKKKS..', 'KKKSSKWWKS..', 'KKKSSSKKSS..', '.KKSSSSSS...', '.KK.SSS.....'];
    var RUN1 = HEAD.concat(['..OOOOOO....', '.OOOOOOOOS..', '.SOOOOOO....', '..BBBBBB....', '..BB..BB....', '.BB....BB...', '.WW....WWW..']);
    var RUN2 = HEAD.concat(['..OOOOOO....', '.OOOOOOOO...', '..OOOOOOS...', '..BBBBBB....', '...BBBB.....', '...BBBB.....', '...WWWWW....']);
    var JUMP = HEAD.concat(['..OOOOOO....', 'SOOOOOOOOS..', '..OOOOOO....', '..BBBBBB....', '.BB...BBB...', 'WW.....WW...', '............']);
    var DUCK = ['.....KK.KK....', '....KKKKKKKK..', '...KKKKKKKKKK.', '...KKKSSSSSKK.', '...KKSSKKKKS..', '...KKSSKWWKS..', '.OOOOOSSSSSS..', 'OOOOOOOOS.....', '.BBBBBBB......', '.BB...BBB.....', '.WW....WWW....'];
    var BUG = ['K.......K', '.K.....K.', '..KKKKK..', '.KOOOOOK.', 'KOOKOKOOK', 'KOOOOOOOK', '.K.K.K.K.'];
    var py, vy, duck, obs, speed, dist, gap, alive, deadT, clouds, frameT, frame, held, hudT = 0;
    g.init = function () {
      py = 0; vy = 0; duck = false; held = false; obs = []; speed = 330; dist = 0; gap = 520; alive = true; deadT = 0; frameT = 0; frame = 0;
      clouds = []; for (var i = 0; i < 6; i++) clouds.push({ x: rnd(0, W), y: rnd(40, 200), s: rnd(0.6, 1.3) });
      hudP();
    };
    function sc() { return Math.floor(dist); }
    function hudP() { setHud(T.score + ' <b>' + pad(sc(), 5) + '</b>', T.rec + ' ' + (HI.run || 0)); }
    g.start = function () { hudP(); };
    g.input = function (k, down) {
      if (k === 'a' || k === 'up') {
        held = down;
        if (down && py === 0 && alive) { vy = 800; sfx.jump(); }
        else if (!down && vy > 320) vy = 320;
      }
      if (k === 'down' || k === 'b') duck = down;
    };
    function spawn() {
      var r = Math.random(), late = dist > 220;
      if (late && r < 0.28) obs.push({ k: 'mail', x: W + 20, w: 42, h: 30, yb: 50 });
      else if (r < 0.62) obs.push({ k: 'bug', x: W + 20, w: 36, h: 28, yb: 0 });
      else { var tall = late && Math.random() < 0.5; obs.push({ k: 'stack', x: W + 20, w: 34, h: tall ? 70 : 50, yb: 0 }); }
      gap = rnd(280, 560) * Math.sqrt(speed / 330);
    }
    g.update = function (dt) {
      if (!alive) { deadT -= dt; if (deadT <= 0) gameOver(sc()); return; }
      speed = Math.min(780, speed + 8 * dt);
      dist += speed * dt / 12;
      var grav = 2400 + (duck && py > 0 ? 3200 : 0);
      if (py > 0 || vy > 0) { py += vy * dt; vy -= grav * dt; if (py <= 0) { py = 0; vy = 0; } }
      frameT += dt * speed / 330; if (frameT > 0.11) { frameT = 0; frame = 1 - frame; }
      obs.forEach(function (o) { o.x -= speed * dt; });
      obs = obs.filter(function (o) { return o.x > -80; });
      var lastX = obs.length ? obs[obs.length - 1].x : -999;
      if (W - lastX > gap) spawn();
      clouds.forEach(function (c) { c.x -= speed * dt * 0.08 * c.s; if (c.x < -120) { c.x = W + rnd(0, 100); c.y = rnd(40, 200); } });
      var ducking = duck && py === 0, ph = ducking ? 44 : 68, top = G - py - ph + 8, bot = G - py - 2, l = PX + 10, r = PX + (ducking ? 50 : 40);
      for (var i = 0; i < obs.length; i++) {
        var o = obs[i], ot = G - o.yb - o.h + 4, ob = G - o.yb - 2;
        if (r > o.x + 4 && l < o.x + o.w - 4 && bot > ot && top < ob) { alive = false; deadT = 0.9; sfx.bad(); break; }
      }
      hudT -= dt; if (hudT <= 0) { hudT = 0.12; hudP(); }
    };
    function cloud(ctx, x, y, s) { ctx.fillStyle = '#fff'; var u = 8 * s; ctx.fillRect(x, y + u, u * 9, u * 2); ctx.fillRect(x + u, y, u * 4, u); ctx.fillRect(x + u * 5, y + u * 0.5, u * 3, u); ctx.fillStyle = 'rgba(17,17,17,.08)'; ctx.fillRect(x, y + u * 2.6, u * 9, u * 0.4); }
    g.draw = function (ctx) {
      var t = A.t, sky = ctx.createLinearGradient(0, 0, 0, G); sky.addColorStop(0, '#5db8ff'); sky.addColorStop(1, '#d7efff');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, G);
      wireGlobe(ctx, 520, 120, 46, t * 0.5, 'rgba(255,255,255,.55)');
      clouds.forEach(function (c) { cloud(ctx, c.x, c.y, c.s); });
      // skyline of 1999 "web portals"
      var off = (dist * 0.6) % 160;
      for (var bx = -off; bx < W + 160; bx += 160) {
        ctx.fillStyle = '#9fc9f2'; ctx.fillRect(bx + 10, G - 110, 46, 110); ctx.fillRect(bx + 70, G - 70, 60, 70); ctx.fillRect(bx + 26, G - 130, 14, 20);
        ctx.fillStyle = '#d7efff'; for (var wy = G - 100; wy < G - 10; wy += 16) { ctx.fillRect(bx + 18, wy, 8, 8); ctx.fillRect(bx + 36, wy, 8, 8); }
        ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.font = '700 12px JetBrains, monospace'; ctx.fillText('www', bx + 82, G - 52);
      }
      // the road
      ctx.fillStyle = '#4a4f5c'; ctx.fillRect(0, G, W, H - G); ctx.fillStyle = C.ink; ctx.fillRect(0, G, W, 4);
      ctx.fillStyle = '#fff'; var doff = (dist * 12) % 64; for (var dx = -doff; dx < W; dx += 64) ctx.fillRect(dx, G + 38, 34, 5);
      ctx.fillStyle = C.lime; ctx.fillRect(0, G + 4, W, 3);
      // obstacles
      obs.forEach(function (o) {
        var oy = G - o.yb - o.h;
        if (o.k === 'bug') px(ctx, BUG, { K: C.ink, O: C.orange }, o.x, oy, 4);
        else if (o.k === 'stack') {
          for (var k = 0; k < o.h; k += 10) { ctx.fillStyle = '#fff'; ctx.fillRect(o.x + (k % 20 ? 2 : 0), oy + k, o.w - 2, 10); ctx.fillStyle = C.ink; ctx.fillRect(o.x + (k % 20 ? 2 : 0), oy + k + 8, o.w - 2, 2); ctx.fillStyle = '#c9cdd6'; ctx.fillRect(o.x + 6, oy + k + 3, o.w - 14, 2); }
          ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.strokeRect(o.x, oy, o.w, o.h);
          ctx.fillStyle = C.pink; ctx.fillRect(o.x + 4, oy - 12, 22, 16); ctx.fillStyle = C.ink; ctx.font = '800 12px Spartan, sans-serif'; ctx.fillText('!', o.x + 12, oy + 1);
        } else {
          var fl = Math.sin(t * 18) > 0 ? -8 : 2;
          ctx.fillStyle = C.pink; ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(o.x + 12, oy + 4); ctx.lineTo(o.x + 4, oy + fl - 4); ctx.lineTo(o.x + 22, oy + 2); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.fillRect(o.x, oy, o.w, o.h); ctx.strokeRect(o.x, oy, o.w, o.h);
          ctx.beginPath(); ctx.moveTo(o.x, oy); ctx.lineTo(o.x + o.w / 2, oy + o.h * 0.6); ctx.lineTo(o.x + o.w, oy); ctx.stroke();
          ctx.fillStyle = C.orange; ctx.fillRect(o.x + o.w - 12, oy + 4, 8, 8);
        }
      });
      // runner
      var ducking = duck && py === 0, spr = !alive ? JUMP : ducking ? DUCK : py > 0 ? JUMP : (frame ? RUN2 : RUN1);
      var sh = spr.length * S, sx = PX, sy = G - py - sh + 2;
      ctx.fillStyle = 'rgba(17,17,17,.25)'; ctx.beginPath(); ctx.ellipse(PX + 24, G + 3, Math.max(8, 22 - py * 0.1), 4, 0, 0, Math.PI * 2); ctx.fill();
      if (!alive) { ctx.save(); ctx.translate(sx + 24, sy + sh / 2); ctx.rotate(-0.5); ctx.translate(-(sx + 24), -(sy + sh / 2)); }
      px(ctx, spr, P, sx, sy, S);
      if (!alive) { ctx.restore(); ctx.fillStyle = C.ink; ctx.font = '800 22px Spartan, sans-serif'; ctx.fillText('!!', sx + 46, sy - 4); }
      if (A.st === 'play' && dist < 30) { ctx.fillStyle = 'rgba(17,17,17,.75)'; ctx.font = '700 16px JetBrains, monospace'; ctx.fillText(PT ? '→ CORRE!' : '→ RUN!', PX + 70, G - 90); }
    };
    return g;
  })();

  /* ============================================================
     SCREENSAVER — idle for a minute and the wordmark starts bouncing
     ============================================================ */
  var SS = { on: false, last: Date.now(), el: null, raf: 0, start: null, corners: store.get('corners', 0) };
  var IDLE = 60000;
  function poke(e) {
    if (SS.on) {
      if (e && e.type === 'pointermove' && SS.start) { if (Math.abs(e.clientX - SS.start.x) + Math.abs(e.clientY - SS.start.y) < 8) return; }
      ssHide(); if (e && e.cancelable && (e.type === 'pointerdown' || e.type === 'touchstart')) e.preventDefault();
    }
    SS.last = Date.now();
  }
  ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach(function (ev) { addEventListener(ev, poke, { passive: ev !== 'pointerdown' && ev !== 'touchstart', capture: true }); });
  function ssAllowed() {
    if (reduce || doc.hidden || SS.on) return false;
    if (A.st === 'play' || A.st === 'name') return false;
    if (doc.querySelector('dialog[open]')) return false;
    var a = doc.activeElement; if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) return false;
    return true;
  }
  setInterval(function () { if (Date.now() - SS.last > IDLE && ssAllowed()) ssShow(); }, 2000);
  function ssShow() {
    if (SS.on) return; SS.on = true; SS.start = null;
    var el = SS.el = doc.createElement('div'); el.className = 'ss'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<canvas></canvas><p class="ss-hint">' + T.ss[0] + '</p><p class="ss-n">' + T.ss[1] + ': <b>' + SS.corners + '</b></p>';
    doc.body.appendChild(el);
    el.addEventListener('pointermove', function (e) { if (!SS.start) SS.start = { x: e.clientX, y: e.clientY }; });
    var c = el.querySelector('canvas'), x2 = c.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), cw, ch;
    function size() { cw = innerWidth; ch = innerHeight; c.width = cw * dpr; c.height = ch * dpr; x2.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var fs = clamp(cw * 0.075, 34, 96), cols = [C.lime, C.orange, C.pink, '#6fc3ff', C.peach, C.white], ci = 0;
    x2.font = '800 ' + fs + 'px Spartan, "Arial Black", sans-serif'; var tw = x2.measureText('Aline da Silva').width;
    var bw = tw + fs * 0.42, bh = fs * 1.35, sp = clamp(cw * 0.13, 110, 190);
    var bx = rnd(0, cw - bw), by = rnd(0, ch - bh), vx = sp * (Math.random() < 0.5 ? -1 : 1), vy = sp * 0.78 * (Math.random() < 0.5 ? -1 : 1);
    var dots = []; for (var i = 0; i < 90; i++) dots.push({ x: Math.random(), y: Math.random(), z: rnd(0.2, 1) });
    var conf = [], hx = -1, hy = -1, last = 0, nEl = el.querySelector('.ss-n b');
    requestAnimationFrame(function () { el.classList.add('on'); });
    (function loop(now) {
      if (!SS.on) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now;
      bx += vx * dt; by += vy * dt;
      var hitX = false, hitY = false;
      if (bx <= 0) { bx = 0; vx = Math.abs(vx); hitX = true; } else if (bx + bw >= cw) { bx = cw - bw; vx = -Math.abs(vx); hitX = true; }
      if (by <= 0) { by = 0; vy = Math.abs(vy); hitY = true; } else if (by + bh >= ch) { by = ch - bh; vy = -Math.abs(vy); hitY = true; }
      if (hitX) hx = now; if (hitY) hy = now;
      if (hitX || hitY) ci = (ci + 1) % cols.length;
      if (hx > 0 && hy > 0 && Math.abs(hx - hy) < 140) {
        hx = hy = -1; SS.corners++; store.set('corners', SS.corners); nEl.textContent = SS.corners;
        for (var k = 0; k < 80; k++) conf.push({ x: bx + bw / 2, y: by + bh / 2, vx: rnd(-420, 420), vy: rnd(-520, 120), c: cols[irnd(cols.length)], t: rnd(1.2, 2.2), r: rnd(0, 6) });
        track('arcade_corner', {});
      }
      var g = x2.createLinearGradient(0, 0, 0, ch); g.addColorStop(0, '#1647c9'); g.addColorStop(1, '#061546');
      x2.fillStyle = g; x2.fillRect(0, 0, cw, ch);
      dots.forEach(function (d) { d.x -= d.z * dt * 0.02; if (d.x < 0) d.x += 1; x2.fillStyle = 'rgba(207,226,255,' + (0.25 + d.z * 0.5) + ')'; x2.fillRect(d.x * cw, d.y * ch, d.z * 2.5, d.z * 2.5); });
      x2.font = '800 ' + fs + 'px Spartan, "Arial Black", sans-serif'; x2.textBaseline = 'top';
      x2.fillStyle = cols[ci]; x2.fillText('Aline da Silva', bx, by);
      x2.font = '800 ' + fs * 0.3 + 'px Spartan, "Arial Black", sans-serif'; x2.fillStyle = C.orange; x2.fillText('©', bx + tw + fs * 0.06, by + fs * 0.02);
      x2.font = '600 ' + Math.max(12, fs * 0.2) + 'px JetBrains, monospace'; x2.fillStyle = '#cfe2ff'; x2.fillText(T.open.toUpperCase(), bx + 4, by + fs * 1.02);
      conf.forEach(function (p) { p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; p.r += dt * 8; x2.save(); x2.translate(p.x, p.y); x2.rotate(p.r); x2.fillStyle = p.c; x2.fillRect(-5, -3, 10, 6); x2.restore(); });
      conf = conf.filter(function (p) { return p.t > 0; });
      SS.raf = requestAnimationFrame(loop);
    })(performance.now());
    SS.size = size;
  }
  function ssHide() {
    if (!SS.on) return; SS.on = false; cancelAnimationFrame(SS.raf);
    var el = SS.el; if (!el) return; el.classList.remove('on'); removeEventListener('resize', SS.size);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 450);
    SS.last = Date.now();
  }

  /* ============================================================
     CONSOLE NOTE — for whoever opens the inspector
     ============================================================ */
  window.arcade = function () { sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return PT ? '🕹️ Partiu fase bônus!' : '🕹️ Warping to the bonus level…'; };
  window.screensaver = function () { setTimeout(ssShow, 300); return PT ? 'Solta o mouse… ✨' : 'Hands off the mouse… ✨'; };
  try {
    var art = [
      ' ███  █     ███  █   █ █████',
      '█   █ █      █   ██  █ █    ',
      '█████ █      █   █ █ █ ████ ',
      '█   █ █      █   █  ██ █    ',
      '█   █ █████ ███  █   █ █████'
    ].join('\n');
    var big = 'font:700 13px/1.15 monospace;color:#ff5a1f', h1 = 'font:800 16px/1.6 sans-serif;color:#111;background:#e2e800;padding:4px 10px;border-radius:6px', body = 'font:500 13px/1.6 sans-serif;color:inherit', code = 'font:700 13px/1.6 monospace;color:#1479ff';
    console.log('%c' + art, big);
    if (PT) {
      console.log('%cOi, inspetor(a) curioso(a)! 👋', h1);
      console.log('%cVocê achou os bastidores. Este site foi desenhado no Figma e construído à mão: HTML, CSS e um pouquinho de JavaScript puro. Sem framework, sem template.', body);
      console.log('%cSegredos: tem um fliperama escondido depois do rodapé. Digite %carcade()%c e aperte Enter pra ir direto. E se deixar a aba parada um minuto, aparece outra surpresa (ou digite %cscreensaver()%c).', body, code, body, code, body);
      console.log('%cContratando? ' + EMAIL + ' · linkedin.com/in/aline-da-silva', body);
    } else {
      console.log('%cOh hi, curious inspector! 👋', h1);
      console.log('%cYou found the backstage. This site was designed in Figma and built by hand: HTML, CSS and a little vanilla JavaScript. No frameworks, no templates.', body);
      console.log('%cSecrets: there’s an arcade hidden below the footer. Type %carcade()%c and press Enter to warp there. Leave the tab alone for a minute for another surprise (or type %cscreensaver()%c).', body, code, body, code, body);
      console.log('%cHiring? ' + EMAIL + ' · linkedin.com/in/aline-da-silva', body);
    }
  } catch (e) {}

  /* boot */
  paintRecords();
  toAttract();
  window.__arcade = { select: select, press: press, A: A, GAMES: GAMES, ssShow: ssShow };
})();
