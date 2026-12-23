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
  var SERIF = 'Serif, Georgia, serif';
  var EMAIL = (window.SITE && window.SITE.email) || 'hojesoualine@gmail.com';
  var W = 640, H = 480;
  var C = { bg: '#fbfaf4', ink: '#111', orange: '#ff5a1f', blue: '#1479ff', peach: '#ffa76f', pink: '#ffb1ea', lime: '#e2e800', sky: '#6fc3ff', navy: '#0b2a8f', white: '#fff' };

  /* ---------------- strings ---------------- */
  var T = PT ? {
    hint: 'psiu — o site não acaba aqui. Continue descendo <b>↓</b>',
    lvl: 'Fase bônus · você achou', h2: 'Boas-vindas ao <em>futuro</em>',
    sub: 'A internet de amanhã, do jeitinho que a gente imaginava em 1999. Escolha um CD: os jogos são por conta da casa.',
    snd: ['Som: off', 'Som: on'], screen: 'Tela do jogo', discs: 'CDs de jogos',
    keys: 'Mouse ou teclado: setas/WASD movem · Espaço = A · X = B · P = pausa', sel: 'Select', start: 'Start',
    top: '↑ Voltar pro portfólio', made: 'Feito à mão em Florianópolis · os recordes ficam só neste navegador',
    ready: 'Pronto.', pick: 'Escolha um CD, ou use ◀ ▶ e o botão A.',
    loading: 'Carregando', ok: 'OK', mem: 'Memória: 640K — mais que suficiente',
    pressA: coarse ? 'Toque em A pra começar' : 'Clique na tela pra começar',
    over: 'Fim de jogo', win: 'Você venceu!', score: 'Pontos', rec: 'Recorde', newRec: 'Novo recorde!', again: coarse ? 'Toque pra jogar de novo' : 'Clique pra jogar de novo',
    paused: 'Pausado', cont: coarse ? 'Toque pra continuar' : 'Clique pra continuar',
    lives: 'Vidas', lvlS: 'Fase', noRec: 'sem recorde', moves: 'jogadas', soon: 'em breve',
    g: {
      surf: ['Rolagem Infinita', 'Surfe pelas abas, pule os cookies e passe por baixo da newsletter.', coarse ? 'Deslize pros lados · pra cima pula · pra baixo abaixa' : 'O mouse troca de pista · clique pula · clique embaixo abaixa'],
      focus: ['Modo Foco', 'Atire nas notificações antes que elas acabem com o teu foco.', coarse ? 'Arraste pra mover e atirar' : 'Mova o mouse · segure o clique pra atirar'],
      maze: ['Caça-Pixel', 'Coma todos os pixels e fuja dos bugs. O café vira o jogo.', coarse ? 'Deslize na tela ou use o direcional' : 'O cursor segue o teu mouse · ou setas/WASD'],
      run: ['Corre que é Prazo', 'Pule os bugs e se abaixe pros e-mails de última hora.', coarse ? 'Toque pra pular · segure embaixo pra abaixar' : 'Clique pula · segure na parte de baixo pra abaixar'],
      mem: ['Memória do Portfólio', 'Quatro fases de pares com projetos reais do meu arquivo.', coarse ? 'Toque em duas cartas' : 'Clique em duas cartas'],
      snake: ['Cobrinha 99', 'O clássico do celular tijolão. Cada mordida é uma skill nova.', coarse ? 'Deslize na tela · não bata na parede' : 'A cobrinha segue o teu mouse · não bata na parede'],
      cards: ['Haja Paciência', 'Quatro projetos, um baralho. Leve cada um do briefing até o ar.', coarse ? 'Toque na carta ou arraste pro lugar' : 'Arraste as cartas · ou clique que elas acham o lugar']
    },
    memWin: function (m) { return '4 fases em ' + m + ' jogadas.'; }, memLv: [['Fase 1', '6 pares'], ['Fase 2', '8 pares'], ['Fase 3', 'o cliente troca as cartas de lugar'], ['Fase 4', 'prazo apertado: 90 segundos']], memSwap: 'O cliente trocou tudo!',
    memSee: 'Esses projetos estão no arquivo ↑',
    skills: ['Figma', 'Webflow', 'WordPress', 'HubSpot', 'Branding', 'Landing pages', 'E-mail marketing', 'Decks de vendas', 'eBooks', 'Campanhas', 'IA no processo', 'Social media', 'Eventos', 'Design systems', 'Liderança'],
    cards: {
      go: ['Do briefing até o ar!', 'Fase 2: cartas viradas', 'Fase 3: o cliente voltou'], suits: ['Marca', 'Site', 'Social', 'Evento'], steps: ['Briefing', 'Ideia', 'Layout', 'Ajuste', 'Final', 'Final_v2', 'No ar!'], liveS: 'No ar!',
      live: function (n) { return n + ' no ar!'; }, oops: ['O cliente mudou de ideia…', 'Só mais um ajustezinho…'], undo: 'Desfazer', deal: 'Nova mão', rule: 'Nas colunas: do 7 ao 1, sem repetir a cor', win: function (m) { return '12 projetos no ar em ' + m + ' jogadas.'; }
    },
    ss: [coarse ? 'Toque pra voltar' : 'Mexa o mouse pra voltar', 'Cantinhos acertados'], open: 'aberta a novas vagas ✦'
  } : {
    hint: 'psst — the site doesn’t end here. Keep scrolling <b>↓</b>',
    lvl: 'Bonus level · you found it', h2: 'Welcome to the <em>future</em>',
    sub: 'The internet of tomorrow, exactly how we pictured it in 1999. Pick a disc — the games are on the house.',
    snd: ['Sound: off', 'Sound: on'], screen: 'Game screen', discs: 'Game discs',
    keys: 'Mouse or keyboard: arrows/WASD move · Space = A · X = B · P = pause', sel: 'Select', start: 'Start',
    top: '↑ Back to the portfolio', made: 'Hand-made in Florianópolis · high scores live only in this browser',
    ready: 'Ready.', pick: 'Pick a disc, or use ◀ ▶ and the A button.',
    loading: 'Loading', ok: 'OK', mem: 'Memory: 640K — more than enough',
    pressA: coarse ? 'Tap A to start' : 'Click the screen to start',
    over: 'Game over', win: 'You win!', score: 'Score', rec: 'Record', newRec: 'New record!', again: coarse ? 'Tap to play again' : 'Click to play again',
    paused: 'Paused', cont: coarse ? 'Tap to continue' : 'Click to continue',
    lives: 'Lives', lvlS: 'Level', noRec: 'no record yet', moves: 'moves', soon: 'coming soon',
    g: {
      surf: ['Infinite Scroll', 'Surf the tabs, jump the cookies and duck under the newsletter.', coarse ? 'Swipe sideways · up to jump · down to duck' : 'The mouse changes lanes · click to jump · click low to duck'],
      focus: ['Focus Mode', 'Shoot the notifications before they wreck your focus.', coarse ? 'Drag to move and shoot' : 'Move the mouse · hold the click to shoot'],
      maze: ['Pixel Hunt', 'Eat every pixel and dodge the bugs. Coffee turns the tables.', coarse ? 'Swipe or use the d-pad' : 'The cursor follows your mouse · or arrows/WASD'],
      run: ['Deadline Dash', 'Jump the bugs, duck the last-minute emails.', coarse ? 'Tap to jump · hold the bottom to duck' : 'Click to jump · hold the bottom of the screen to duck'],
      mem: ['Portfolio Memory', 'Four levels of pairs, all real projects from my archive.', coarse ? 'Tap two cards' : 'Click two cards'],
      snake: ['Snake 99', 'The brick-phone classic. Every bite is a new skill.', coarse ? 'Swipe the screen · mind the walls' : 'The snake follows your mouse · mind the walls'],
      cards: ['Client Patience', 'Four projects, one deck. Take each one from brief to live.', coarse ? 'Tap a card, or drag it into place' : 'Drag the cards · or click and they find their spot']
    },
    memWin: function (m) { return '4 levels in ' + m + ' moves.'; }, memLv: [['Level 1', '6 pairs'], ['Level 2', '8 pairs'], ['Level 3', 'the client swaps the cards around'], ['Level 4', 'tight deadline: 90 seconds']], memSwap: 'The client moved things!',
    memSee: 'These projects live in the archive ↑',
    skills: ['Figma', 'Webflow', 'WordPress', 'HubSpot', 'Branding', 'Landing pages', 'Email marketing', 'Sales decks', 'eBooks', 'Campaigns', 'AI in the flow', 'Social media', 'Events', 'Design systems', 'Team lead'],
    cards: {
      go: ['From brief to live!', 'Level 2: face-down cards', 'Level 3: the client is back'], suits: ['Brand', 'Website', 'Social', 'Event'], steps: ['Brief', 'Idea', 'Layout', 'Tweaks', 'Final', 'Final_v2', 'Live!'], liveS: 'Live!',
      live: function (n) { return n + ' is live!'; }, oops: ['The client changed their mind…', 'Just one tiny tweak…'], undo: 'Undo', deal: 'New hand', rule: 'Columns run 7 to 1, never the same color twice', win: function (m) { return '12 projects live in ' + m + ' moves.'; }
    },
    ss: [coarse ? 'Tap to come back' : 'Move the mouse to come back', 'Corners hit'], open: 'open to new roles ✦'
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
      if (!this.on || A.demo) return;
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
    surf: ['.....K....', '....KLK...', '....KLK...', '...KLLLK..', '...KLLLK..', '..KLLLLLK.', '..KLLKLLK.', '.KLLK.KLLK', '.KKK...KKK', '..........', 'OO.OO.OO.O'],
    focus: ['....KK....', '....KK....', '...KLLK...', '...KLLK...', '..KLLLLK..', '..KLKKLK..', '.KLLKKLLK.', '.KLLLLLLK.', 'KLLKKKKLLK', 'KKK.OO.KKK', '....OO....'],
    maze: ['K.........', 'KK........', 'KWK.......', 'KWWK......', 'KWWWK.....', 'KWWWWK....', 'KWWWWWK...', 'KWWKKKK...', 'KK.KWK....', 'K...KWK...', '.....KK...'],
    run: ['...KKKK...', '....KK....', '..KKKKKK..', '.KWWWWWWK.', 'KWWWKWWWWK', 'KWWWKWWWWK', 'KWWWKKKWWK', 'KWWWWWWWWK', '.KWWWWWWK.', '..KKKKKK..'],
    mem: ['KKKKKK....', 'KSSSSK....', 'KSKKKKKK..', 'KSKWWWWK..', 'KSKWOOWK..', 'KKKWOOWK..', '..KWWWWK..', '..KKKKKK..'],
    snake: ['..........', 'KKKKKKKK..', '.......K..', '..KKKKKK..', '..K.......', '..KKKKKKKO', '..........'],
    cards: ['..KKKKKK..', '.KPPPPPK..', '.KPKPPPKKK', '.KPPPPPKLK', '.KPPKPPKLK', '.KPKKKPKLK', '.KPPKPPKLK', '.KPPPPPKLK', '.KPPPKPKLK', '.KPPPPPKLK', '..KKKKKKK.']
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
  var ORDER = ['focus', 'surf', 'cards', 'maze', 'mem', 'run', 'snake'];
  function avail() { return ORDER.filter(function (id) { return !!GAMES[id]; }); }
  var DISC_C = { surf: '#fbfaf4', focus: C.blue, maze: C.lime, run: C.orange, mem: C.pink, snake: '#9cc6ff', cards: C.peach };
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
    '<div class="arc-deco" aria-hidden="true"><div class="arc-globe">' + globe + '</div></div>' +
    '<div class="arc-stage"><div class="arc-l"><header class="arc-head"><h2 id="arc-h">' + T.h2 + '</h2><p class="arc-sub">' + T.sub + '</p></header>' +
    '<div class="arc-discs" role="group" aria-label="' + esc(T.discs) + '">' + discs + '</div></div>' +
    '<div class="arc-r">' +
    '<div class="arc-machine">' +
      '<div class="arc-top"><span class="arc-pwr" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3v8M6.6 6.6a8 8 0 1 0 10.8 0"/></svg></span>' +
        '<span class="arc-url" aria-hidden="true">http://<b>www.aline.2000</b></span><span class="arc-lights" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '<button type="button" class="arc-btn" data-snd aria-pressed="false"></button></div>' +
      '<div class="arc-bezel"><div class="arc-screen" tabindex="0" role="application" aria-roledescription="game" aria-label="' + esc(T.screen) + '">' +
        '<canvas width="' + W * 2 + '" height="' + H * 2 + '"></canvas><div class="arc-mem" hidden></div>' +
        '<div class="arc-hud"></div><div class="arc-ov" aria-live="polite"></div><div class="arc-scan" aria-hidden="true"></div></div></div>' +
      '<div class="arc-deck">' +
        '<div class="dpad" role="group" aria-label="D-pad">' + btn('u', 'up', '↑', '▲') + btn('l', 'left', '←', '◀') + btn('r', 'right', '→', '▶') + btn('d', 'down', '↓', '▼') + '</div>' +
        '<div class="arc-mid"><div class="row"><button type="button" class="mid-b" data-k="select"><i></i>' + T.sel + '</button><button type="button" class="mid-b" data-k="start"><i></i>' + T.start + '</button></div><p class="arc-keys">' + T.keys + '</p></div>' +
        '<div class="ab">' + btn('b', 'b', 'B', 'B') + btn('a', 'a', 'A', 'A') + '</div>' +
      '</div>' +
    '</div>' +
    '</div></div>' +
    '<p class="arc-end mono"><a href="#main">' + T.top + '</a><span>' + T.made + '</span></p>' +
    '</div>';
  if (contact && contact.parentNode) contact.parentNode.insertBefore(sec, contact.nextSibling); else main.appendChild(sec);

  var $ = function (s) { return sec.querySelector(s); };
  var machine = $('.arc-machine'), scr = $('.arc-screen'), cv = $('canvas'), ctx = cv.getContext('2d');
  var ov = $('.arc-ov'), hud = $('.arc-hud'), memEl = $('.arc-mem'), sndBtn = $('[data-snd]');
  ctx.scale(2, 2); ctx.imageSmoothingEnabled = false;   // games draw on 640x480, shown at double resolution

  function sndLabel() { sndBtn.textContent = T.snd[Snd.on ? 1 : 0]; sndBtn.setAttribute('aria-pressed', Snd.on ? 'true' : 'false'); }
  sndLabel();
  sndBtn.addEventListener('click', function () { Snd.on = !Snd.on; store.set('snd', Snd.on); sndLabel(); sfx.blip(); });

  /* ---------------- records ---------------- */
  var HI = store.get('hi', {}); if (HI.mem < 100) delete HI.mem;   // it used to count moves
  function record(id, val, lower) {
    var old = HI[id], better = val > 0 && (old == null || (lower ? val < old : val > old));
    if (better) { HI[id] = val; store.set('hi', HI); }
    paintRecords(); return better;
  }
  function paintRecords() {
    sec.querySelectorAll('[data-rec]').forEach(function (el) {
      var id = el.getAttribute('data-rec'), v = HI[id], txt;
      if (!GAMES[id]) txt = T.soon;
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
  function setHud(l, r) { if (A.demo) { hud.innerHTML = '<span>DEMO</span>'; return; } hud.innerHTML = (l || r) ? '<span>' + (l || '') + '</span><span>' + (r || '') + '</span>' : ''; }
  function screenMode(m) { scr.classList.toggle('lcd', m === 'lcd'); scr.classList.toggle('day', m === 'day'); }

  function frame(now) {
    A.raf = 0;
    if (!A.vis || doc.hidden) return;
    var dt = A.last ? Math.min(0.05, (now - A.last) / 1000) : 0.016; A.last = now; A.t += dt;
    if (A.g) { if (A.st === 'play' && A.g.update) { if (A.aim && A.g.steer) A.g.steer(A.aim.x, A.aim.y); A.g.update(dt); } if (A.g.draw) A.g.draw(ctx, dt); }
    else demoFrame(dt);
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
  /* attract mode: every game plays itself until someone picks one */
  function demoStop() { var g = A.demo && GAMES[A.demo]; if (g && A.demo === 'mem') g.destroy(); A.demo = null; hud.innerHTML = ''; }
  function memDemo(dt) {   // the memory game, drawn on the canvas so the 3D screen can show it
    var m = A.md || (A.md = { im: [], c: [] });
    if (!m.c.length) { memPool().slice(0, 6).forEach(function (q) { var im = new Image(); im.src = q; m.im.push(im); }); for (var i = 0; i < 12; i++) m.c.push({ k: i % 6, f: 0, up: false }); shuffle(m.c); }
    A.flip -= dt; if (A.flip <= 0) { A.flip = .4; var u = m.c.filter(function (c) { return c.up; }); if (u.length > 6) u[irnd(u.length)].up = false; m.c[irnd(12)].up = true; }
    bgBlue(ctx);
    m.c.forEach(function (c, i) {
      c.f = clamp(c.f + (c.up ? dt : -dt) * 4, 0, 1); var w = 134, h = 132, x = 28 + (i % 4) * 150 + w / 2, y = 24 + Math.floor(i / 4) * 148 + h / 2, k = Math.abs(Math.cos(c.f * Math.PI)), im = m.im[c.k];
      ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(.02, k), 1); ctx.fillStyle = c.f > .5 ? '#fff' : '#9cc6ff'; ctx.fillRect(-w / 2, -h / 2, w, h);
      if (c.f > .5 && im && im.complete && im.naturalWidth) { var s = Math.max((w - 8) / im.naturalWidth, (h - 8) / im.naturalHeight), sw = (w - 8) / s, sh = (h - 8) / s; ctx.imageSmoothingEnabled = true; ctx.drawImage(im, (im.naturalWidth - sw) / 2, (im.naturalHeight - sh) / 2, sw, sh, 4 - w / 2, 4 - h / 2, w - 8, h - 8); ctx.imageSmoothingEnabled = false; }
      else if (c.f <= .5) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.strokeRect(3 - w / 2, 3 - h / 2, w - 6, h - 6); ctx.fillStyle = C.ink; ctx.font = '800 38px Spartan, Arial Black, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('A©', 0, 14); ctx.textAlign = 'left'; }
      ctx.restore();
    });
  }
  function memPool() { var seen = {}, o = []; doc.querySelectorAll('.grid .card a[data-slug] img').forEach(function (i) { var u = i.currentSrc || i.src; if (u && !seen[u]) { seen[u] = 1; o.push(u); } }); return shuffle(o); }
  function demoSet(i) {
    if (X3) {
      var v = avail(); A.demo = null; A.pick = (i + v.length * 9) % v.length; var d = v[A.pick], q = GAMES[d]; A.demo = d; A.dt = 0; A.flip = 0;
      if (d !== 'mem') { q.init(); q.start(); } memEl.hidden = true; memEl.inert = false; ovHide();
      sec.querySelectorAll('.disc').forEach(function (b) { b.classList.toggle('pick', b.getAttribute('data-g') === d); }); X3.pick(d); return;
    }
    var av = avail(); demoStop(); A.pick = (i + av.length * 9) % av.length; var id = av[A.pick], g = GAMES[id];
    A.demo = id; A.dt = 0; A.flip = 0; screenMode(g.mode || '');
    g.init(); g.start(); if (id === 'mem') memEl.inert = true;
    if (id !== 'mem') { memEl.hidden = true; memEl.inert = false; }
    if (!reduce) { scr.classList.remove('zap'); void scr.offsetWidth; scr.classList.add('zap'); }
    sec.querySelectorAll('.disc').forEach(function (d) { d.classList.toggle('pick', d.getAttribute('data-g') === id); });
    ovShow('<div class="att-b"><strong>' + esc(T.g[id][0]) + '</strong><span>' + (coarse ? (PT ? 'Toque pra jogar' : 'Tap to play') : (PT ? 'Clique pra jogar' : 'Click to play')) + '</span></div>', false); ov.classList.add('att');
  }
  function demoFrame(dt) {
    var g = GAMES[A.demo]; if (!g) { drawAttract(dt); return; }
    A.dt += dt;
    if (A.dt > 9 && !A.hold) { demoSet(A.pick + 1); return; }
    if (A.demo === 'mem' && X3) { memDemo(dt); return; }
    if (A.demo === 'mem') {
      A.flip -= dt; if (A.flip <= 0) { A.flip = .42; var c = memEl.querySelectorAll('.mc'); if (c.length) { var up = memEl.querySelectorAll('.mc.up'); if (up.length > 5) up[irnd(up.length)].classList.remove('up'); c[irnd(c.length)].classList.add('up'); } }
    } else { if (g.bot) g.bot(); if (A.demo) g.update(dt); g = GAMES[A.demo]; }
    if (g) g.draw(ctx, dt);
  }
  function toAttract() {
    A.aim = null; scr.classList.remove('steer');
    if (X3) X3.exit();
    if (A.g && A.g.destroy) A.g.destroy();
    A.g = null; A.st = 'attract'; scr.classList.remove('lock');
    memEl.hidden = true;
    sec.querySelectorAll('.disc').forEach(function (d) { d.setAttribute('aria-pressed', 'false'); });
    demoSet(A.pick); kick();
  }

  var bootTimer = 0;
  function select(id) {
    if (!GAMES[id]) return;
    demoStop(); memEl.inert = false; machine.style.removeProperty('--rx'); machine.style.removeProperty('--ry');
    sec.querySelectorAll('.disc').forEach(function (d) { d.classList.remove('pick'); });
    if (A.g && A.g.destroy) A.g.destroy();
    clearTimeout(bootTimer);
    A.g = GAMES[id]; A.pick = Math.max(0, avail().indexOf(id)); A.st = 'boot';
    sec.querySelectorAll('.disc').forEach(function (d) { d.setAttribute('aria-pressed', d.getAttribute('data-g') === id ? 'true' : 'false'); });
    memEl.hidden = true; setHud(''); scr.classList.remove('lock'); screenMode(A.g.mode || '');
    if (X3) X3.play();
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
    ovShow('<p class="k">' + T.rec + ': ' + (rec || T.noRec) + '</p><p class="t"><span>' + esc(g[0]) + '</span></p><p class="d">' + esc(g[1]) + '</p><p class="h">' + esc(g[2]) + '</p><p class="p">' + T.pressA + '</p>', true);
  }
  function start() {
    A.st = 'play'; ovHide(); scr.classList.toggle('steer', !!A.g.steer);
    if (A.g.lock) scr.classList.add('lock');
    A.g.start();
    track('arcade_play', { game: A.g.id });
    kick();
  }
  function gameOver(score, label, won) {
    if (A.demo) { demoSet(A.pick + 1); return; }
    A.st = 'over'; scr.classList.remove('lock');
    var isNew = record(A.g.id, score);
    ovShow('<p class="k">' + (won ? T.win : T.over) + '</p><p class="s">' + (label || (T.score + ' ' + score)) + '</p>' + (isNew ? '<p class="n">' + T.newRec + '</p>' : '<p class="h">' + T.rec + ' ' + (HI[A.g.id] || 0) + '</p>') + (A.g.extra ? A.g.extra() : '') + '<p class="p">' + T.again + '</p>', true);
    track('arcade_over', { game: A.g.id, score: score });
  }
  function pause() { if (A.st !== 'play' || !A.g || A.g.noPause) return; A.st = 'pause'; ovShow('<p class="t"><span>' + T.paused + '</span></p><p class="p">' + T.cont + '</p>', true); }
  function resume() { A.st = 'play'; ovHide(); kick(); }

  var X3 = null;
  function press(k, down) {
    if (X3) { X3.btn(k, down); if (X3.busy()) return; }
    if (!down) { if (A.g && A.st === 'play' && A.g.input) A.g.input(k, false); return; }
    if (k === 'select') { toAttract(); return; }
    switch (A.st) {
      case 'attract':
        var av = avail();
        if (k === 'left' || k === 'right') { demoSet(A.pick + (k === 'left' ? -1 : 1)); }
        else if (k === 'a' || k === 'start') { var id = av[A.pick % av.length]; if (X3) X3.insert(id, function () { select(id); }); else select(id); }
        break;
      case 'title': if (k === 'a' || k === 'start') { sfx.blip(); start(); } else if (k === 'b') toAttract(); break;
      case 'play': if (k === 'start') pause(); else if (A.g.input) A.g.input(k, true); break;
      case 'pause': if (k === 'a' || k === 'start') resume(); else if (k === 'b') toAttract(); break;
      case 'over': if (k === 'a' || k === 'start') { A.g.init(); start(); } else if (k === 'b') toAttract(); break;
    }
  }

  /* keyboard: only while the machine (or a disc) has focus */
  var KEYS = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'a', Enter: 'a', KeyZ: 'a', KeyJ: 'a', KeyX: 'b', KeyK: 'b', Escape: 'b', KeyP: 'start' };
  function engaged(k) { var a = doc.activeElement; if (X3 && X3.ready()) { if (a && a.closest && a.closest('.disc')) return k === 'left' || k === 'right'; if (!a || a === doc.body) return A.st !== 'attract' || k === 'left' || k === 'right'; } return !!a && machine.contains(a); }
  doc.addEventListener('keydown', function (e) {
    if (!engaged(KEYS[e.code]) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var k = KEYS[e.code]; if (!k) return;
    e.preventDefault(); if (DV[k]) A.aim = null; if (!e.repeat) press(k, true);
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
  var flying = false;
  function insert(d) {   // the disc really goes into the machine
    var id = d.getAttribute('data-g'), cd = d.querySelector('.disc-cd'), host = $('.arc-r');
    var vis = function () { var r = machine.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight + 60) machine.scrollIntoView({ block: innerWidth > 1000 ? 'center' : 'start', behavior: reduce ? 'auto' : 'smooth' }); };
    if (flying) return;
    if (X3) { if (A.st !== 'attract') toAttract(); X3.insert(id, function () { select(id); }); return; }
    if (reduce || !cd.animate) { vis(); select(id); return; }
    flying = true; if (A.g) toAttract();
    var a = cd.getBoundingClientRect(), h = host.getBoundingClientRect(), f = cd.cloneNode(true), s = Math.max(96, h.width * .24);
    f.classList.add('cd-fly'); f.style.cssText = 'left:' + (h.width / 2 - s / 2) + 'px;top:0;width:' + s + 'px'; f.style.setProperty('--cc', d.style.getPropertyValue('--cc')); host.appendChild(f);
    var dx = a.left + a.width / 2 - h.left - h.width / 2, dy = a.top - h.top, k = a.width / s; cd.style.visibility = 'hidden';
    vis();
    f.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')', transformOrigin: '50% 0' }, { transform: 'translate(0,' + -s * .82 + 'px) rotate(-300deg)', offset: .62, easing: 'cubic-bezier(.6,0,.9,.6)' }, { transform: 'translate(0,' + -s * .82 + 'px) rotate(-360deg)', offset: .7, easing: 'cubic-bezier(.5,0,.8,.4)' }, { transform: 'translate(0,' + s * .3 + 'px) rotate(-360deg)' }], { duration: 950, easing: 'cubic-bezier(.3,.8,.3,1)', fill: 'forwards' }).onfinish = function () {
      f.remove(); cd.style.visibility = ''; flying = false;
      machine.classList.remove('gulp'); void machine.offsetWidth; machine.classList.add('gulp'); select(id);
    };
  }
  sec.querySelectorAll('.disc').forEach(function (d, i) {
    d.addEventListener('click', function () { insert(d); });
    if (!coarse) {
      d.addEventListener('pointerenter', function () { if (A.st !== 'attract' || flying) return; A.hold = true; if (A.pick !== i) demoSet(i); });
      d.addEventListener('pointerleave', function () { A.hold = false; A.dt = 0; });
    }
  });
  if (!coarse && !reduce) {
    sec.addEventListener('pointermove', function (e) { if (A.st !== 'attract') return; var r = machine.getBoundingClientRect(); machine.style.setProperty('--ry', clamp((e.clientX - r.left - r.width / 2) / r.width * 7, -6, 6) + 'deg'); machine.style.setProperty('--rx', clamp(-(e.clientY - r.top - r.height / 2) / r.height * 6, -5, 5) + 'deg'); });
    sec.addEventListener('pointerleave', function () { machine.style.removeProperty('--rx'); machine.style.removeProperty('--ry'); });
  }

  /* mouse and touch on the screen: every game is playable with the pointer alone */
  var sw = null;
  function at(e) { var r = scr.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
  scr.addEventListener('pointermove', function (e) { if (A.g && A.g.point) { if (A.st === 'play') { var o = at(e); A.g.point('move', o.x, o.y); } return; } if (!A.g || !A.g.steer) return; if (e.pointerType === 'mouse') A.aim = at(e); else if (sw && A.g.swipe) { var sx = e.clientX - sw.x, sy = e.clientY - sw.y; if (!sw.done && Math.max(Math.abs(sx), Math.abs(sy)) > 22) { sw.done = true; A.g.input(Math.abs(sx) > Math.abs(sy) ? (sx > 0 ? 'right' : 'left') : (sy > 0 ? 'down' : 'up'), true); } } else if (sw && A.g.trigger) { A.aim = at(e); A.aim.y -= 58; } });
  scr.addEventListener('pointerleave', function () { A.aim = null; });
  scr.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button,input,a,form') || e.button > 0) return;
    var q = at(e); sw = { x: e.clientX, y: e.clientY, st: A.st };
    if (A.st === 'play' && A.g && A.g.point) { sw.p = true; A.g.point('down', q.x, q.y); try { scr.setPointerCapture(e.pointerId); } catch (x) {} }
    else if (A.st === 'play' && A.g && A.g.swipe && e.pointerType !== 'mouse') { sw.t = true; }
    else if (A.st === 'play' && A.g && A.g.trigger) { sw.f = true; A.aim = q; if (e.pointerType !== 'mouse') q.y -= 58; A.g.trigger(true, q.y); try { scr.setPointerCapture(e.pointerId); } catch (x) {} }
    else if (A.st === 'play' && A.g && A.g.tapHold) { sw.k = q.y > H * 0.68 ? 'down' : 'a'; A.g.input(sw.k, true); try { scr.setPointerCapture(e.pointerId); } catch (x) {} }
    else if (A.st === 'play' && A.g && A.g.steer && e.pointerType === 'mouse') A.aim = q;
  });
  var lift = function (e) {
    if (!sw) return;
    var o = sw, dx = e.clientX - o.x, dy = e.clientY - o.y, far = Math.max(Math.abs(dx), Math.abs(dy)) > 24; sw = null;
    if (o.p) { var z = at(e); if (A.g && A.g.point && A.st === 'play') A.g.point('up', z.x, z.y); return; }
    if (o.t) { if (!o.done && A.g && A.st === 'play') A.g.input('up', true); return; }
    if (o.f) { if (A.g && A.g.trigger) A.g.trigger(false); if (e.pointerType !== 'mouse') A.aim = null; return; }
    if (o.k) { if (A.g && A.g.input) A.g.input(o.k, false); return; }
    if (e.type === 'pointercancel' || (e.pointerType === 'mouse' && o.st === 'play')) return;
    if (far) { var d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); press(d, true); press(d, false); }
    else if (A.st !== 'play') { press('a', true); press('a', false); }
  };
  scr.addEventListener('pointerup', lift); scr.addEventListener('pointercancel', lift);

  /* visibility: run only on screen; pause when scrolled away */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (X3) return; A.vis = en.isIntersecting; if (A.vis) kick(); else if (A.st === 'play') pause(); });
    }, { threshold: 0.3 }).observe(machine);
    new IntersectionObserver(function (es) {
      es.forEach(function (en) { sec.classList.toggle('on', en.isIntersecting); doc.body.classList.toggle('arc-in-view', en.isIntersecting && en.intersectionRatio > 0.12); });
    }, { threshold: [0, 0.12, 0.3] }).observe(sec);
  } else { A.vis = true; }
  doc.addEventListener('visibilitychange', function () { if (doc.hidden) pause(); else kick(); });

  /* ============================================================
     GAME: FOCUS MODE (shooter) — ship follows the pointer, click to fire at the notifications
     ============================================================ */
  GAMES.focus = (function () {
    var g = { id: 'focus', lock: true }, TAU = Math.PI * 2;
    var pl, shots, foes, eb, bits, pops, rings, drops, queue, nextT, wave, banner, chain, chainT, mult, multP, score, lives, shake, stop, held, fire, auto, tx, ty, kills, over, clock, hudK;
    var COL = { ping: C.pink, mail: '#ffffff', meet: '#9cc6ff', half: '#9cc6ff', rush: C.orange, boss: '#ffffff' };
    var L = PT ? { w: 'Onda ', boss: 'Chegou mais um ajuste', done: 'Aprovado!', coffee: 'Café!', quiet: 'Não perturbe', hit: 'Perdeu o foco', files: ['final', 'final_v2', 'final_FINAL', 'agora_vai'] }
               : { w: 'Wave ', boss: 'One more tiny change', done: 'Approved!', coffee: 'Coffee!', quiet: 'Do not disturb', hit: 'Lost focus', files: ['final', 'final_v2', 'final_FINAL', 'ok_this_one'] };
    var DOTS = []; for (var gy = 0; gy < 25; gy++) for (var gx = 0; gx < 33; gx++) DOTS.push([gx * 20, gy * 20]);
    function font(ctx, px, w) { ctx.font = (w || 800) + ' ' + px + 'px Spartan, "Arial Black", sans-serif'; }
    function box(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
    function hudP() {
      var k = score + '|' + wave + '|' + lives; if (k === hudK) return; hudK = k;
      setHud(T.score + ' <b>' + pad(score, 5) + '</b>', T.lives + ' ' + '●'.repeat(Math.max(0, lives)));
    }
    function ring(x, y, max, col, push) { rings.push({ x: x, y: y, r: 6, max: max, col: col, push: push || 10, t: 0 }); if (rings.length > 9) rings.shift(); }
    function burst(x, y, col, n, v) { for (var i = 0; i < n; i++) { var a = rnd(0, TAU), s = rnd(.25, 1) * v; bits.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: rnd(2.5, 7), a: rnd(0, 6), va: rnd(-12, 12), t: rnd(.35, .8), c: Math.random() < .3 ? '#ffffff' : col, k: irnd(3) }); } if (bits.length > 260) bits.splice(0, bits.length - 260); }
    function pop(x, y, txt, col, s) { pops.push({ x: clamp(x, 60, W - 60), y: y, s: txt, c: col || '#fff', z: s || 18, t: 0 }); }
    function mk(k, x, y) {
      var b = { ping: [17, 1], mail: [21, 2], meet: [36, 6], half: [23, 2], rush: [18, 2], boss: [66, 46 + wave * 5] }[k];
      return { k: k, x: x, y: y, r: b[0], hp: b[1], max: b[1], t: rnd(0, 5), vx: 0, vy: 0, a: 0, hit: 0, st: 0, sx: x, cd: rnd(1, 2.6), n: 0 };
    }
    function startWave() {
      wave++; queue = []; hudP();
      if (wave % 3 === 0) { queue.push('boss'); banner = { s: L.boss, t: 0 }; nextT = 1.5; return; }
      var n = 7 + wave * 3, bag = ['ping', 'ping', 'ping', 'mail', 'mail']; if (wave > 1) bag.push('rush', 'rush'); if (wave > 2) bag.push('meet', 'mail');
      for (var i = 0; i < Math.min(n, 32); i++) queue.push(bag[irnd(bag.length)]); if (wave === 2) queue.push('meet');
      banner = { s: L.w + wave, t: 0 }; nextT = 1.1;
    }
    g.init = function () {
      pl = { x: W / 2, y: 390, vx: 0, inv: 0, tri: 0, cd: 0, kick: 0 }; tx = pl.x; ty = pl.y; shots = []; foes = []; eb = []; bits = []; pops = []; rings = []; drops = []; queue = []; held = {}; fire = false; auto = false;
      wave = g.at || 0; chain = 0; chainT = 0; mult = 1; multP = 0; score = 0; lives = 3; shake = 0; stop = 0; kills = 0; over = 0; clock = 0; banner = null; hudK = ''; startWave();
    };
    g.start = function () { hudK = ''; hudP(); };
    g.input = function (k, down) { if (DV[k]) held[k] = down; else if (k === 'a') fire = down; };
    g.steer = function (x, y) { tx = clamp(x, 18, W - 18); ty = clamp(y, 60, H - 24); };
    g.trigger = function (down) { fire = down; };
    function add(v, x, y) { var p = v * mult; score += p; pop(x, y - 8, '+' + p, mult > 3 ? C.lime : '#fff', 13 + mult * 2); hudP(); }
    function kill(f, i) {
      foes.splice(i, 1); chain++; chainT = 2.6; kills++; var m = Math.min(9, 1 + Math.floor(chain / 5)); if (m > mult) { mult = m; multP = 1; sfx.power(); }
      var big = f.k === 'boss' || f.k === 'meet'; add({ ping: 10, mail: 20, half: 20, rush: 30, meet: 50, boss: 500 }[f.k], f.x, f.y); burst(f.x, f.y, COL[f.k], big ? 30 : 13, big ? 330 : 230); ring(f.x, f.y, big ? 190 : 90, COL[f.k], big ? 20 : 10); shake = Math.max(shake, big ? 9 : 3); stop = big ? .07 : .018;
      if (f.k === 'meet') [-1, 1].forEach(function (d) { var h = mk('half', f.x + d * 20, f.y); h.vx = d * 95; foes.push(h); });
      if (f.k === 'boss') { eb = []; stop = .22; shake = 18; ring(f.x, f.y, 700, C.lime, 34); burst(f.x, f.y, C.lime, 40, 460); banner = { s: L.done, t: 0 }; drops.push({ k: 'coffee', x: f.x, y: f.y, t: 0 }); }
      else if (kills % 13 === 0) drops.push({ k: kills % 26 === 0 ? 'quiet' : 'coffee', x: f.x, y: f.y, t: 0 });
      if (big) sfx.good(); else sfx.eat();
    }
    function hurt() {
      if (pl.inv > 0) return; lives--; hudK = ''; hudP(); pl.inv = 2; chain = 0; mult = 1; eb = []; shake = 16; stop = .16; ring(pl.x, pl.y, 420, C.orange, 26); burst(pl.x, pl.y, C.orange, 26, 340); pop(pl.x, pl.y - 34, L.hit, C.orange, 22); sfx.bad();
      foes.forEach(function (f) { if (f.k !== 'boss' && !f.st) f.vy = -120; }); if (lives <= 0) { over = 1.1; stop = .3; }
    }
    function shootAt(f, sp, da) { var a = Math.atan2(pl.y - f.y, pl.x - f.x) + (da || 0); eb.push({ x: f.x, y: f.y + f.r * .4, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp }); }
    g.update = function (dt) {
      clock += dt; shake = Math.max(0, shake - dt * 34); multP = Math.max(0, multP - dt * 2.4);
      rings = rings.filter(function (r) { r.t += dt; r.r += (r.max - r.r) * (1 - Math.exp(-dt * 5)); return r.t < .75; });
      bits = bits.filter(function (b) { b.t -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= 1 - dt * 3; b.vy *= 1 - dt * 3; b.a += b.va * dt; return b.t > 0; });
      pops = pops.filter(function (p) { p.t += dt; return p.t < .8; });
      if (banner) { banner.t += dt; if (banner.t > 1.7) banner = null; }
      if (over) { over -= dt; if (over <= 0) gameOver(score); return; }
      if (stop > 0) { stop -= dt; return; }
      /* player */
      var kx = (held.right ? 1 : 0) - (held.left ? 1 : 0), ky = (held.down ? 1 : 0) - (held.up ? 1 : 0); if (kx || ky) { tx = clamp(pl.x + kx * 46, 18, W - 18); ty = clamp(pl.y + ky * 46, 60, H - 24); }
      var ox = pl.x, e = 1 - Math.exp(-dt * 15); pl.x += (tx - pl.x) * e; pl.y += (ty - pl.y) * e; pl.vx += ((pl.x - ox) / Math.max(dt, .001) - pl.vx) * .25; pl.inv = Math.max(0, pl.inv - dt); pl.tri = Math.max(0, pl.tri - dt); pl.cd -= dt; pl.kick = Math.max(0, pl.kick - dt * 9);
      if (chainT > 0) { chainT -= dt; if (chainT <= 0) { chain = 0; mult = 1; } }
      if (fire && pl.cd <= 0) { pl.cd = pl.tri ? .1 : .125; pl.kick = 1; (pl.tri ? [-.17, 0, .17] : [0]).forEach(function (a) { shots.push({ x: pl.x + a * 50, y: pl.y - 20, vx: Math.sin(a) * 720, vy: -Math.cos(a) * 720, a: a }); }); Snd.tone(pl.tri ? 900 : 760, .045, 'triangle', .03, 380); }
      shots = shots.filter(function (s) { s.x += s.vx * dt; s.y += s.vy * dt; return s.y > -20 && s.x > -20 && s.x < W + 20 && !s.dead; });
      /* spawn */
      nextT -= dt; if (queue.length && nextT <= 0) { var k = queue.shift(); foes.push(mk(k, k === 'boss' ? W / 2 : rnd(50, W - 50), k === 'boss' ? -80 : -34)); nextT = rnd(.3, .95) * Math.max(.38, .86 - wave * .055); }
      if (!queue.length && !foes.length && !banner) startWave();
      /* foes */
      var sp = 1 + wave * .045;
      for (var i = foes.length - 1; i >= 0; i--) {
        var f = foes[i]; f.t += dt; f.hit = Math.max(0, f.hit - dt * 7);
        if (f.k === 'ping') { f.vy += (78 * sp - f.vy) * dt * 3; f.sx = clamp(f.sx, 60, W - 60); f.x += (f.sx + Math.sin(f.t * 2.4) * 44 - f.x) * dt * 4; f.a = Math.sin(f.t * 2.4 + 1.5) * .22; }
        else if (f.k === 'mail') { f.vy += (52 * sp - f.vy) * dt * 3; f.a = Math.sin(f.t * 1.6) * .16; f.cd -= dt; if (wave > 1 && f.cd <= 0 && f.y > 20 && f.y < 300) { f.cd = rnd(2, 3.6); shootAt(f, 150 + wave * 6); } }
        else if (f.k === 'meet' || f.k === 'half') { f.vy += ((f.k === 'meet' ? 34 : 66) * sp - f.vy) * dt * 3; f.vx *= 1 - dt * .9; f.x += f.vx * dt; f.a = f.k === 'half' ? f.vx * .003 : Math.sin(f.t) * .06; }
        else if (f.k === 'rush') { if (!f.st) { f.vy = f.y < 66 ? 130 : 0; if (f.y >= 66) { f.n += dt; f.a = Math.atan2(pl.y - f.y, pl.x - f.x) - Math.PI / 2; if (f.n > .75) { f.st = 1; f.vx = -Math.sin(f.a) * 390 * sp; f.vy = Math.cos(f.a) * 390 * sp; } } } else f.x += f.vx * dt; }
        else { f.vy = f.y < 104 ? 80 : 0; f.x = W / 2 + Math.sin(Math.max(0, f.t - 2) * .8) * 190; f.a = Math.sin(f.t * 1.3) * .06; f.cd -= dt; if (f.y > 90 && f.cd <= 0) { f.n++; var ph = 1 - f.hp / f.max; if (f.n % 3 === 0) { for (var q = -3; q <= 3; q++) shootAt(f, 165, q * .22); f.cd = 1.5 - ph * .5; } else { shootAt(f, 215); if (ph > .4) shootAt(f, 190, .3); f.cd = .62 - ph * .22; } } }
        f.y += f.vy * dt; f.x = clamp(f.x, 16, W - 16);
        for (var j = 0; j < shots.length; j++) { var s = shots[j]; if (s.dead) continue; if (Math.abs(s.x - f.x) < f.r + 5 && Math.abs(s.y - f.y) < f.r + 9) { s.dead = 1; f.hp--; f.hit = 1; if (f.k !== 'boss' && f.k !== 'meet') f.y -= 3; bits.push({ x: s.x, y: s.y - 6, vx: rnd(-90, 90), vy: rnd(40, 160), r: 3, a: 0, va: 6, t: .25, c: C.lime, k: 0 }); if (f.hp <= 0) break; } }
        if (f.hp <= 0) { kill(f, i); continue; }
        if ((f.x - pl.x) * (f.x - pl.x) + (f.y - pl.y) * (f.y - pl.y) < (f.r + 11) * (f.r + 11)) { hurt(); if (f.k !== 'boss') { burst(f.x, f.y, COL[f.k], 10, 200); foes.splice(i, 1); } continue; }
        if (f.y > H + 50 || (f.st && (f.y < -40 || f.x <= 16 || f.x >= W - 16))) { foes.splice(i, 1); chain = 0; mult = 1; }
      }
      eb = eb.filter(function (b) { b.x += b.vx * dt; b.y += b.vy * dt; if ((b.x - pl.x) * (b.x - pl.x) + (b.y - pl.y) * (b.y - pl.y) < 196) { if (pl.inv > 0) return true; hurt(); return false; } return b.y < H + 20 && b.y > -20 && b.x > -20 && b.x < W + 20; });
      drops = drops.filter(function (d) {
        d.t += dt; d.y += 62 * dt; if (Math.abs(d.x - pl.x) < 34 && Math.abs(d.y - pl.y) < 34) {
          if (d.k === 'coffee') { pl.tri = 8; pop(d.x, d.y - 24, L.coffee, C.orange, 24); }
          else { pop(d.x, d.y - 24, L.quiet, C.lime, 24); eb = []; ring(d.x, d.y, 640, C.lime, 34); shake = 12; for (var i = foes.length - 1; i >= 0; i--) { foes[i].hp -= foes[i].k === 'boss' ? 8 : 9; foes[i].hit = 1; if (foes[i].hp <= 0) kill(foes[i], i); } }
          sfx.power(); return false;
        } return d.y < H + 30;
      });
    };
    g.peek = function () { return { seen: foes.filter(function (f) { return f.y > -60 && f.y < H + 40; }).length, foes: foes.length, wave: wave, over: over }; };
    g.bot = function () {
      var best = null, bd = 1e9; foes.forEach(function (f) { var d = Math.abs(f.x - pl.x) + (H - f.y) * .6; if (f.y > 0 && d < bd) { bd = d; best = f; } }); fire = !!best; var x = best ? best.x : W / 2, y = 398;
      eb.forEach(function (b) { if (Math.abs(b.x - pl.x) < 34 && pl.y - b.y > -10 && pl.y - b.y < 110) x = pl.x + (b.x > pl.x ? -70 : 70); }); foes.forEach(function (f) { if (f.y > pl.y - 95 && Math.abs(f.x - pl.x) < f.r + 26) x = pl.x + (f.x > pl.x ? -90 : 90); }); if (drops[0]) x = drops[0].x;
      g.steer(x, y);
    };
    function drawFoe(ctx, f) {
      if (f.k === 'boss' && f.y > 40) { ctx.fillStyle = '#333'; box(ctx, 170, 34, 300, 8, 4); ctx.fill(); ctx.fillStyle = C.orange; box(ctx, 170, 34, Math.max(8, 300 * f.hp / f.max), 8, 4); ctx.fill(); }
      ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.a); var s = 1 + f.hit * .1; ctx.scale(s, s); var c = f.hit > (f.k === 'boss' ? .85 : .5) ? C.lime : COL[f.k];
      ctx.fillStyle = c; ctx.lineJoin = 'round';
      if (f.k === 'ping') { box(ctx, -20, -15, 40, 28, 11); ctx.fill(); ctx.beginPath(); ctx.moveTo(-10, 10); ctx.lineTo(-13, 22); ctx.lineTo(3, 12); ctx.fill(); ctx.fillStyle = C.ink; for (var i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-9 + i * 9, -1 + Math.min(0, Math.sin(f.t * 8 - i)) * 4, 3, 0, TAU); ctx.fill(); } }
      else if (f.k === 'mail') { box(ctx, -23, -16, 46, 32, 5); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-19, -11); ctx.lineTo(0, 4); ctx.lineTo(19, -11); ctx.stroke(); ctx.fillStyle = C.orange; ctx.beginPath(); ctx.arc(22, -15, 9, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; font(ctx, 12); ctx.textAlign = 'center'; ctx.fillText('1', 22, -10.5); }
      else if (f.k === 'meet' || f.k === 'half') { var r = f.r; box(ctx, -r, -r * .9, r * 2, r * 1.85, r * .2); ctx.fill(); ctx.fillStyle = C.blue; box(ctx, -r, -r * .9, r * 2, r * .5, r * .2); ctx.fill(); ctx.fillRect(-r, -r * .62, r * 2, r * .22); ctx.fillStyle = C.ink; ctx.textAlign = 'center'; font(ctx, r * .78); ctx.fillText(f.k === 'meet' ? '30' : '15', 0, r * .42); font(ctx, r * .3); ctx.fillText('min', 0, r * .76); ctx.fillStyle = '#fff'; ctx.fillRect(-r * .55, -r * 1.06, r * .16, r * .34); ctx.fillRect(r * .39, -r * 1.06, r * .16, r * .34); }
      else if (f.k === 'rush') { var j = !f.st && f.n > 0 ? rnd(-2, 2) : 0; ctx.translate(j, 0); ctx.beginPath(); ctx.moveTo(0, 25); ctx.lineTo(-19, -15); ctx.lineTo(19, -15); ctx.closePath(); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 7; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(-2.5, -13, 5, 15); ctx.beginPath(); ctx.arc(0, 8, 3, 0, TAU); ctx.fill(); }
      else {
        var ph = Math.min(3, Math.floor((1 - f.hp / f.max) * 4)); ctx.beginPath(); ctx.moveTo(-54, -70); ctx.lineTo(26, -70); ctx.lineTo(54, -42); ctx.lineTo(54, 66); ctx.lineTo(-54, 66); ctx.closePath(); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 8; ctx.stroke(); ctx.fillStyle = '#c9ced8'; ctx.beginPath(); ctx.moveTo(26, -72); ctx.lineTo(56, -42); ctx.lineTo(26, -42); ctx.fill();
        ctx.fillStyle = [C.blue, C.pink, C.orange, C.orange][ph]; box(ctx, -58, 6, 116, 40, 6); ctx.fill(); ctx.fillStyle = ph === 1 ? C.ink : '#fff'; ctx.textAlign = 'center'; font(ctx, [30, 24, 18, 18][ph]); ctx.fillText(L.files[ph], 0, [36, 34, 32, 32][ph]);
        ctx.fillStyle = C.ink; [-20, 14].forEach(function (x) { ctx.beginPath(); ctx.arc(x, -22, 8, 0, TAU); ctx.fill(); }); ctx.fillStyle = '#fff'; var a = Math.atan2(pl.y - f.y, pl.x - f.x); [-20, 14].forEach(function (x) { ctx.beginPath(); ctx.arc(x + Math.cos(a) * 3.5, -22 + Math.sin(a) * 3.5, 3, 0, TAU); ctx.fill(); }); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-32, -40); ctx.lineTo(-10, -33); ctx.moveTo(26, -40); ctx.lineTo(4, -33); ctx.stroke();
      }
      ctx.restore();
    }
    g.draw = function (ctx) {
      ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, H); if (!pl) return; ctx.save(); if (shake > .3 && !reduce) ctx.translate(rnd(-shake, shake) * .5, rnd(-shake, shake) * .5);
      /* the multiplier is the background */
      if (mult > 1) { ctx.save(); ctx.translate(W / 2, H / 2 + 20); ctx.scale(1 + multP * .3, 1 + multP * .3); ctx.fillStyle = multP > .05 ? C.blue : '#222226'; ctx.textAlign = 'center'; font(ctx, 330); ctx.fillText('×' + mult, 0, 120); ctx.restore(); ctx.fillStyle = C.lime; ctx.fillRect(0, H - 5, W * clamp(chainT / 2.6, 0, 1), 5); }
      /* dot field that bends around every blast */
      var off = (clock * 26) % 20;
      for (var i = 0; i < DOTS.length; i++) {
        var x = DOTS[i][0], y = DOTS[i][1] + off - 10, hot = 0;
        for (var r = 0; r < rings.length; r++) { var q = rings[r], dx = x - q.x, dy = y - q.y, d = Math.sqrt(dx * dx + dy * dy) || 1, k = 1 - Math.abs(d - q.r) / 46; if (k > 0) { k *= 1 - q.t / .75; x += dx / d * k * q.push; y += dy / d * k * q.push; hot = Math.max(hot, k); } }
        var px0 = x - pl.x, py0 = y - pl.y, near = 1 - (px0 * px0 + py0 * py0) / 9000; ctx.fillStyle = hot > .2 ? '#ffffff' : near > 0 ? 'rgba(226,232,0,' + (.25 + near * .6) + ')' : '#3c3c42'; var z = 1.5 + hot * 2.6 + Math.max(0, near); ctx.fillRect(x - z / 2, y - z / 2, z, z);
      }
      rings.forEach(function (q) { ctx.globalAlpha = 1 - q.t / .75; ctx.strokeStyle = q.col; ctx.lineWidth = 7 * (1 - q.t / .75) + .5; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, TAU); ctx.stroke(); }); ctx.globalAlpha = 1;
      drops.forEach(function (d) { var b = Math.sin(d.t * 6) * 3; ctx.save(); ctx.translate(d.x, d.y + b); ctx.fillStyle = d.k === 'coffee' ? C.orange : C.lime; ctx.beginPath(); ctx.arc(0, 0, 21, 0, TAU); ctx.fill(); ctx.fillStyle = d.k === 'coffee' ? '#fff' : C.ink; ctx.strokeStyle = ctx.fillStyle;
        if (d.k === 'coffee') { box(ctx, -9, -6, 15, 14, 3); ctx.fill(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(7, 0, 4.5, -1.4, 1.4); ctx.stroke(); ctx.fillRect(-6, -13, 2.5, 5); ctx.fillRect(0, -13, 2.5, 5); } else { ctx.beginPath(); ctx.arc(0, 0, 11, 0, TAU); ctx.fill(); ctx.fillStyle = C.lime; ctx.fillRect(-7, -2, 14, 4); } ctx.restore(); });
      ctx.fillStyle = C.lime; shots.forEach(function (s) { ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.a); box(ctx, -3, -11, 6, 22, 3); ctx.fill(); ctx.restore(); });
      foes.forEach(function (f) { drawFoe(ctx, f); });
      eb.forEach(function (b) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(b.x, b.y, 7.5, 0, TAU); ctx.fill(); ctx.fillStyle = C.orange; ctx.beginPath(); ctx.arc(b.x, b.y, 5, 0, TAU); ctx.fill(); });
      bits.forEach(function (b) { ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a); ctx.fillStyle = b.c; var r = b.r * Math.min(1, b.t * 3); if (b.k === 0) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); } else if (b.k === 1) ctx.fillRect(-r, -r, r * 2, r * 2); else ctx.fillRect(-r * 1.6, -r * .4, r * 3.2, r * .8); ctx.restore(); });
      /* ship */
      if (!over && (pl.inv <= 0 || Math.floor(pl.inv * 12) % 2)) {
        ctx.save(); ctx.translate(pl.x, pl.y + pl.kick * 4); ctx.rotate(clamp(pl.vx / 1500, -.42, .42)); ctx.lineJoin = 'round';
        var fl = 13 + Math.sin(clock * 50) * 4; ctx.fillStyle = C.orange; ctx.beginPath(); ctx.moveTo(-6, 13); ctx.lineTo(0, 15 + fl); ctx.lineTo(6, 13); ctx.fill();
        ctx.fillStyle = pl.tri ? C.orange : C.lime; ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -19); ctx.lineTo(16, 13); ctx.lineTo(0, 6); ctx.lineTo(-16, 13); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, -2, 4, 0, TAU); ctx.fill();
        if (pl.kick > .3) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -25, 7 * pl.kick, 0, TAU); ctx.fill(); } ctx.restore();
        if (pl.tri) { ctx.strokeStyle = C.orange; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(pl.x, pl.y, 32, -Math.PI / 2, -Math.PI / 2 + TAU * pl.tri / 8); ctx.stroke(); }
      }
      ctx.textAlign = 'center'; pops.forEach(function (p) { ctx.globalAlpha = Math.min(1, (0.8 - p.t) * 4); ctx.fillStyle = p.c; font(ctx, p.z * (1 + Math.max(0, .12 - p.t) * 4)); ctx.fillText(p.s, p.x, p.y - p.t * 34); }); ctx.globalAlpha = 1;
      if (banner && A.st === 'play' || banner && A.demo) { var b = banner, t = b.t, io = Math.min(1, t * 5) * Math.min(1, (1.7 - t) * 5); ctx.save(); ctx.translate(W / 2, H * .44); ctx.rotate(-.04); font(ctx, 46); var w = ctx.measureText(b.s).width + 44; ctx.fillStyle = C.lime; box(ctx, -w / 2 * io, -36, w * io, 64, 10); ctx.fill(); if (io > .7) { ctx.fillStyle = C.ink; ctx.fillText(b.s, 0, 14); } ctx.restore(); }
      ctx.restore(); ctx.textAlign = 'left';
    };
    return g;
  })();

  /* ============================================================
     GAME: INFINITE SCROLL (3D) — lives in future.js, needs WebGL; created the first time it shows up
     ============================================================ */
  GAMES.surf = (function () {
    var g = { id: 'surf', lock: true, swipe: true }, S = null;
    g.init = function () {
      if (!S) S = window.__surf({ pt: PT, coarse: coarse, images: memPool, sfx: sfx, over: function (n) { gameOver(n); }, hud: function (n, c, u) { setHud(T.score + ' <b>' + pad(n, 5) + '</b>', '✦ ' + c + (u ? ' · ⌘Z' : '')); } });
      else S.reset(); g.S = S; g.ml = null;
    };
    g.start = function () { S.state().hud = ''; };
    g.input = function (k, down) { if (down) S.input(k); };
    g.steer = function (x) { var l = x < W * 0.36 ? 0 : x > W * 0.64 ? 2 : 1; if (l !== g.ml) { g.ml = l; S.lane(l); } };
    g.trigger = function (down, y) { if (down) { if (y > H * 0.7) S.duck(); else S.jump(); } };
    g.update = function (dt) { S.update(dt); };
    g.bot = function () { S.bot(); };
    g.draw = function (ctx, dt) { if (S) S.draw(ctx, dt); };
    return g;
  })();

  /* ============================================================
     GAME: CLIENT PATIENCE (solitaire: four projects, from brief to live)
     ============================================================ */
  GAMES.cards = (function () {
    var g = { id: 'cards', mode: 'day', lock: true }, CW = 84, CH = 106, X0 = 22, DX = 102.4, TY = 62, Y0 = 186, BY = 449, N = 7;
    var SUIT = [C.pink, '#4a9bff', C.lime, '#ff7a45'], BG = ['#fbfaf4', '#cfe6f8', '#ffdcc6'];
    var DEAL = [{ n: [2, 2, 3, 3, 3, 3], up: 9, oops: 0 }, { n: [2, 3, 3, 4, 4, 4], up: 1, oops: 1 }, { n: [3, 3, 4, 4, 5, 5], up: 1, oops: 2 }];
    var L = T.cards, P, all, lvl, score, moves, hist, drag, down, hover, cur, idle, toast, toastT, fall, trail, tctx, oops, busy, botT, wob, clean;
    function col(i) { return X0 + i * DX; }
    function top(a) { return a[a.length - 1]; }
    function copy(p) { return p.map(function (a) { return a.map(function (c) { return { s: c.s, r: c.r, up: c.up, id: c.id }; }); }); }
    /* piles: 0 stock, 1 waste, 2-5 projects, 6-11 columns */
    function fits(p, c, to) {
      var t = top(p[to]);
      if (to < 2) return false;
      if (to < 6) return c.s === to - 2 && c.r === (t ? t.r + 1 : 1);
      return !t || (t.up && t.s !== c.s && t.r === c.r + 1);
    }
    function run(a, i) { if (!a[i] || !a[i].up) return false; for (; i < a.length - 1; i++) if (a[i].s === a[i + 1].s || a[i].r !== a[i + 1].r + 1) return false; return true; }
    function moveIn(p, from, i, to) {
      if (from === 0) { if (p[0].length) { var d = p[0].pop(); d.up = true; p[1].push(d); } else { p[0] = p[1].reverse(); p[0].forEach(function (c) { c.up = false; }); p[1] = []; } return; }
      Array.prototype.push.apply(p[to], p[from].splice(i)); var t = top(p[from]); if (t && from > 5) t.up = true;
    }
    /* one sensible move: also plays the demo, gives the hint and proves a deal can be won */
    function think(p, seen) {
      var f, i, to, a, c;
      for (f = 1; f < 12; f++) { if (f > 1 && f < 6) continue; c = top(p[f]); if (c) for (to = 2; to < 6; to++) if (fits(p, c, to)) return [f, p[f].length - 1, to]; }
      for (f = 6; f < 12; f++) { a = p[f]; for (i = 0; i < a.length; i++) if (run(a, i)) { if (i > 0 && a[i - 1].up) break; for (to = 6; to < 12; to++) if (to !== f && fits(p, a[i], to) && (i > 0 || p[to].length)) return [f, i, to]; break; } }
      c = top(p[1]); if (c) for (to = 6; to < 12; to++) if (p[to].length && fits(p, c, to)) return [1, p[1].length - 1, to];
      if (c && c.r > 4) for (to = 6; to < 12; to++) if (!p[to].length) return [1, p[1].length - 1, to];
      if (p[0].length || p[1].length > 1) return [0, 0, 1];
      for (f = 6; f < 12; f++) for (i = p[f].length - 1; i > 0; i--) if (run(p[f], i)) for (to = 6; to < 12; to++) if (to !== f && fits(p, p[f][i], to)) return [f, i, to];
      return null;
    }
    function winnable(p) { p = copy(p); for (var k = 0, d = 0; k < 260; k++) { if (won(p)) return true; var m = think(p); if (!m) return false; d = m[0] === 0 ? d + 1 : 0; if (d > 30) return false; moveIn(p, m[0], m[1], m[2]); } return false; }
    function won(p) { return p[2].length + p[3].length + p[4].length + p[5].length === 4 * N; }
    function deal() {
      var D = DEAL[lvl], tries = 0;
      do {
        var d = []; for (var s = 0; s < 4; s++) for (var r = 1; r <= N; r++) d.push({ s: s, r: r, up: false, id: s * N + r });
        shuffle(d); P = []; for (var i = 0; i < 12; i++) P.push([]);
        D.n.forEach(function (n, c) { for (var k = 0; k < n; k++) { var q = d.pop(); q.up = k >= n - D.up; P[6 + c].push(q); } }); P[0] = d;
      } while (!winnable(P) && ++tries < 300);
      all = []; P.forEach(function (a) { a.forEach(function (c) { c.x = W / 2 - CW / 2; c.y = H + 40; c.f = 0; c.w = 0; all.push(c); }); });
      all.forEach(function (c, i) { c.wait = i * .018; });
      hist = []; drag = down = null; idle = 0; fall = null; oops = D.oops; clean = 0; busy = 0; wob = null; cur = 6; hover = null;
    }
    function say(s) { toast = s; toastT = 2.6; }
    function hudP() { setHud(T.lvlS + ' <b>' + (lvl + 1) + '/3</b> · ' + moves + ' ' + T.moves, T.score + ' <b>' + pad(score, 4) + '</b>'); }
    g.init = function () { lvl = 0; score = 0; moves = 0; toast = ''; toastT = 0; botT = 0; deal(); };
    g.start = function () { hudP(); if (!A.demo) say(L.go[0]); };
    function snap() { hist.push({ p: P.map(function (a) { return a.map(function (c) { return [c, c.up]; }); }), s: score }); if (hist.length > 80) hist.shift(); }
    function undo() { var h = hist.pop(); if (!h) { sfx.blip(); return; } P = h.p.map(function (a) { return a.map(function (q) { q[0].up = q[1]; return q[0]; }); }); score = h.s; moves++; idle = 0; sfx.flip(); hudP(); }
    function go(from, i, to) {
      snap(); moveIn(P, from, i, to); moves++; idle = 0; wob = null;
      if (to > 1 && to < 6 && from !== 0) { score += 10 * (lvl + 1); sfx.good(); clean++; if (P[to].length === N) say(L.live(L.suits[to - 2])); else if (oops && clean > 9 && P[to].length > 2 && !A.demo) { oops--; clean = 0; busy = .7; g.oops = to; } }
      else sfx.flip();
      hudP(); if (won(P)) { busy = .9; g.oops = 0; }
    }
    /* where every card wants to be */
    function place() {
      P.forEach(function (a, p) {
        var gap = 25, dn = 11, hgt = 0;
        if (p > 5) { a.forEach(function (c, i) { if (i < a.length - 1) hgt += c.up ? gap : dn; }); if (hgt > 150) { gap *= 150 / hgt; dn *= 150 / hgt; } }
        var y = p < 6 ? TY : Y0;
        a.forEach(function (c, i) {
          c.p = p; c.i = i; if (drag && drag.c.indexOf(c) >= 0) return;
          c.tx = p < 2 ? col(p) : col(p < 6 ? p : p - 6); c.ty = y; if (p < 2) c.ty -= Math.min(i, 3) * 1.5;
          if (p > 5) y += c.up ? gap : dn;
        });
      });
    }
    function find(x, y) {
      for (var p = 11; p >= 0; p--) for (var i = P[p].length - 1; i >= 0; i--) { var c = P[p][i]; if (x > c.tx && x < c.tx + CW && y > c.ty && y < c.ty + CH) return c; if (p < 6) break; }
      return null;
    }
    function btnAt(x, y) { return y > BY - 5 && y < BY + 28 ? (x > X0 && x < X0 + 112 ? 'undo' : x > X0 + 120 && x < X0 + 232 ? 'new' : null) : null; }
    function auto(c) {   // a click sends the card to its best spot
      var a = P[c.p], i = c.i, to; if (c.p > 1 && c.p < 6) return;
      if (run(a, i)) {
        if (i === a.length - 1) for (to = 2; to < 6; to++) if (fits(P, c, to)) { go(c.p, i, to); return; }
        if (c.p === 1 || i > 0 || a.length > 1 || true) { for (to = 6; to < 12; to++) if (to !== c.p && P[to].length && fits(P, c, to)) { go(c.p, i, to); return; } if (i > 0 || c.p === 1) for (to = 6; to < 12; to++) if (!P[to].length) { go(c.p, i, to); return; } }
      }
      c.w = .4; sfx.blip();
    }
    g.point = function (k, x, y) {
      hover = { x: x, y: y }; if (fall || busy > 0) { drag = down = null; return; }
      place();
      if (k === 'down') {
        idle = 0; var b = btnAt(x, y); if (b) { if (b === 'undo') undo(); else { deal(); moves++; hudP(); sfx.boot(); } return; }
        if (x > col(0) && x < col(0) + CW && y > TY - 6 && y < TY + CH) { if (P[0].length || P[1].length) go(0, 0, 1); return; }
        var c = find(x, y); if (!c) return; down = { c: c, x: x, y: y };
      } else if (k === 'move') {
        if (down && !drag && Math.abs(x - down.x) + Math.abs(y - down.y) > 7) { var d = down.c, a = P[d.p]; if (d.p !== 0 && run(a, d.i)) { drag = { c: a.slice(d.i), dx: down.x - d.x, dy: down.y - d.y, p: d.p, i: d.i }; } else down = null; }
        if (drag) drag.c.forEach(function (c, i) { c.x = c.tx = x - drag.dx; c.y = c.ty = y - drag.dy + i * 25; });
      } else {
        if (drag) {
          var h = drag.c[0], best = -1, bd = 1e9, one = drag.c.length === 1, dr = drag; drag = null;
          for (var to = 2; to < 12; to++) { if (to === dr.p || (to < 6 && !one) || !fits(P, h, to)) continue; var tx = col(to < 6 ? to : to - 6), t = top(P[to]), ty = to < 6 ? TY : t ? t.ty : Y0, dd = Math.abs(h.x - tx) + Math.abs(h.y - ty) * .6; if (dd < bd) { bd = dd; best = to; } }
          if (best > 0 && bd < 120) go(dr.p, dr.i, best); else sfx.blip();
        } else if (down) auto(down.c);
        down = null;
      }
    };
    g.input = function (k, on) {
      if (!on || fall || busy > 0) return; idle = 0;
      if (k === 'b') undo();
      else if (k === 'left' || k === 'right') { cur = (cur + (k === 'left' ? 11 : 1)) % 12; if (cur > 1 && cur < 6) cur = k === 'left' ? 1 : 6; g.key = true; sfx.blip(); }
      else if (k === 'up') { cur = cur > 8 ? 1 : 0; g.key = true; } else if (k === 'down') { if (cur < 6) cur += 6; g.key = true; }
      else if (k === 'a') { if (cur === 0) { if (P[0].length || P[1].length) go(0, 0, 1); return; } var a = P[cur], i = 0; if (!a.length) return; place(); while (i < a.length - 1 && !run(a, i)) i++; var c = top(a), to; for (to = 2; to < 6; to++) if (fits(P, c, to)) { go(cur, a.length - 1, to); return; } auto(cur === 1 ? c : a[i]); }
    };
    g.bot = function () { if (fall || busy > 0) return; botT += .016; if (botT < .55) return; botT = 0; var m = think(P); if (m) go(m[0], m[1], m[2]); else deal(); };
    function cascade() {   // the finished projects jump off the table
      if (!trail) { trail = doc.createElement('canvas'); trail.width = W; trail.height = H; tctx = trail.getContext('2d'); }
      tctx.clearRect(0, 0, W, H); fall = { q: [], t: 0, n: 0, live: [] }; for (var r = N; r > 0; r--) for (var s = 0; s < 4; s++) fall.q.push(P[2 + s][r - 1]);
      score += 100 * (lvl + 1) + Math.max(0, 200 - moves); hudP(); if (!A.demo && lvl < 2) record('cards', score); sfx.power();
    }
    g.update = function (dt) {
      if (busy > 0) { busy -= dt; if (busy <= 0) { if (won(P)) cascade(); else if (g.oops) { var c = P[g.oops].pop(); P[1].push(c); c.w = .5; hist = []; say(L.oops[irnd(L.oops.length)]); sfx.bad(); g.oops = 0; } } }
      if (toastT > 0) toastT -= dt;
      if (fall) {
        fall.t += dt; fall.n -= dt;
        if (fall.n <= 0 && fall.q.length) { fall.n = .1; var q = fall.q.shift(); q.x = q.tx; q.y = q.ty; q.vx = rnd(120, 330) * (Math.random() < .68 ? -1 : 1); q.vy = rnd(-160, 60); fall.live.push(q); P[q.p].pop(); }
        for (var st = 0; st < 2; st++) fall.live.forEach(function (c) { c.vy += 1100 * dt / 2; c.x += c.vx * dt / 2; c.y += c.vy * dt / 2; if (c.y > H - CH) { c.y = H - CH; c.vy *= -.78; } if (Math.abs(c.x - (c.lx || 0)) + Math.abs(c.y - (c.ly || 0)) > 20) { c.lx = c.x; c.ly = c.y; card(tctx, c, c.x, c.y, 1, 0, true); } });
        fall.live = fall.live.filter(function (c) { return c.x > -CW && c.x < W; });
        if (!fall.q.length && !fall.live.length || fall.t > 7) {
          if (lvl < 2) { lvl++; deal(); say(L.go[lvl]); hudP(); } else { fall = null; P.forEach(function (a) { a.length = 0; }); all = []; gameOver(score, L.win(moves), true); }
        }
        return;
      }
      idle += dt; if (idle > 9 && !A.demo) { idle = 3; var m = think(P); if (m) { var h = m[0] === 0 ? top(P[0]) || top(P[1]) : P[m[0]][m[1]]; if (h) h.w = .5; } }
    };
    /* ---- drawing ---- */
    function rr(x, c, y, w, h, r) { x.beginPath(); x.roundRect(c, y, w, h, r); }
    function art(x, r) {   // one flat drawing per step, 44x44 around 0,0
      x.lineWidth = 3; x.lineJoin = x.lineCap = 'round'; x.strokeStyle = C.ink; x.fillStyle = '#fff';
      var box = function (a, b, w, h, q, f) { rr(x, a, b, w, h, q); x.fillStyle = f || '#fff'; x.fill(); x.stroke(); }, ln = function (p) { x.beginPath(); x.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.stroke(); };
      if (r === 1) { x.beginPath(); x.moveTo(-21, -17); x.lineTo(21, -17); x.lineTo(21, 11); x.lineTo(-4, 11); x.lineTo(-13, 21); x.lineTo(-13, 11); x.lineTo(-21, 11); x.closePath(); x.fill(); x.stroke(); ln([-12, -8, 12, -8]); ln([-12, 1, 4, 1]); }
      else if (r === 2) { x.beginPath(); x.arc(0, -5, 15, .75 * Math.PI, .25 * Math.PI); x.lineTo(7, 13); x.lineTo(-7, 13); x.closePath(); x.fill(); x.stroke(); ln([-6, 19, 6, 19]); ln([0, 12, 0, 1, -5, -5]); ln([0, 1, 5, -5]); }
      else if (r === 3) { box(-21, -19, 42, 38, 4); box(-14, -12, 28, 11, 1, C.ink); ln([-14, 6, -3, 6]); ln([-14, 12, -3, 12]); box(3, 5, 11, 8, 1); }
      else if (r === 4) { box(-19, -19, 32, 32, 3); ln([-11, -10, 5, -10]); ln([-11, -3, 0, -3]); x.beginPath(); x.moveTo(1, 0); x.lineTo(20, 8); x.lineTo(11, 11); x.lineTo(8, 20); x.closePath(); x.fillStyle = C.ink; x.fill(); }
      else if (r === 5) { box(-16, -20, 32, 40, 4); x.lineWidth = 5; ln([-8, 1, -2, 8, 9, -7]); }
      else if (r === 6) { box(-10, -21, 30, 36, 4); box(-20, -14, 30, 36, 4); x.fillStyle = C.ink; x.font = '800 17px Spartan, sans-serif'; x.textAlign = 'center'; x.fillText('v2', -5, 11); x.textAlign = 'left'; }
      else { x.beginPath(); for (var i = 0; i < 20; i++) { var a = i * Math.PI / 10 - Math.PI / 2, q = i % 2 ? 16 : 24; x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(-5, -8); x.lineTo(9, 0); x.lineTo(-5, 8); x.closePath(); x.fillStyle = C.ink; x.fill(); }
    }
    function card(x, c, cx, cy, f, lift, thin) {
      x.save(); x.translate(cx + CW / 2, cy + CH / 2); if (lift) x.rotate(-.035); x.scale(Math.max(.03, Math.abs(f * 2 - 1)), 1); x.translate(-CW / 2, -CH / 2);
      if (!thin) { x.fillStyle = C.ink; rr(x, lift ? 7 : 2.5, lift ? 9 : 3, CW, CH, 11); x.fill(); }
      rr(x, 0, 0, CW, CH, 11); x.fillStyle = f > .5 ? SUIT[c.s] : C.ink; x.fill(); x.lineWidth = thin ? 2 : 3; x.strokeStyle = C.ink; x.stroke();
      if (f > .5) {
        x.fillStyle = C.ink; x.font = '800 21px Spartan, Arial Black, sans-serif'; x.fillText(c.r, 8, 21); var w = x.measureText(c.r).width; x.font = '700 11.5px InterTight, Arial, sans-serif'; x.fillText(L.steps[c.r - 1], 12 + w, 18.5);
        x.save(); x.translate(CW / 2, 61); art(x, c.r); x.restore();
      } else { rr(x, 6, 6, CW - 12, CH - 12, 6); x.lineWidth = 1.5; x.strokeStyle = 'rgba(251,250,244,.55)'; x.stroke(); x.fillStyle = C.lime; x.textAlign = 'center'; x.font = 'italic 400 62px ' + SERIF; x.fillText('&', CW / 2, CH / 2 + 19); x.textAlign = 'left'; }
      x.restore();
    }
    function pill(x, a, y, w, s, on, f) { var h = hover && !coarse && hover.x > a && hover.x < a + w && hover.y > y - 5 && hover.y < y + 28; x.globalAlpha = on ? 1 : .4; x.fillStyle = C.ink; rr(x, a + 2, y + 2.5, w, 24, 12); x.fill(); rr(x, a, y, w, 24, 12); x.fillStyle = h ? C.lime : f || '#fff'; x.fill(); x.lineWidth = 2; x.strokeStyle = C.ink; x.stroke(); x.fillStyle = C.ink; x.font = '700 12.5px InterTight, Arial, sans-serif'; x.textAlign = 'center'; x.fillText(s, a + w / 2, y + 16.5); x.textAlign = 'left'; x.globalAlpha = 1; }
    g.draw = function (x, dt) {
      if (!all) return; dt = dt || .016; if (!fall) place(); x.imageSmoothingEnabled = true;
      x.fillStyle = BG[lvl]; x.fillRect(0, 0, W, H); x.fillStyle = 'rgba(17,17,17,.13)'; for (var a = 16; a < W; a += 24) for (var b = 12; b < H; b += 24) x.fillRect(a, b, 2, 2);
      for (var i = 0; i < 12; i++) {   // empty slots
        if (i === 1 && P[1].length || i > 5 && P[i].length) continue; var sx = col(i < 6 ? i : i - 6), sy = i < 6 ? TY : Y0, s = i - 2, pr = i > 1 && i < 6;
        rr(x, sx, sy, CW, CH, 11); if (pr) { x.fillStyle = SUIT[s]; x.globalAlpha = .35; x.fill(); x.globalAlpha = 1; } x.setLineDash([6, 5]); x.lineWidth = 2; x.strokeStyle = 'rgba(17,17,17,.5)'; x.stroke(); x.setLineDash([]);
        x.fillStyle = C.ink; x.textAlign = 'center';
        if (pr) { x.font = '800 16px Spartan, Arial Black, sans-serif'; x.fillText(L.suits[s], sx + CW / 2, sy + 52); x.font = '700 11px InterTight, Arial, sans-serif'; x.fillText(PT ? 'do 1 ao 7' : '1 to 7', sx + CW / 2, sy + 70); }
        else if (i === 0 && P[1].length) { x.font = '800 34px Spartan, sans-serif'; x.fillText('↻', sx + CW / 2, sy + 66); }
        x.textAlign = 'left';
      }
      var hc = !drag && hover && !coarse && !fall && busy <= 0 && A.st === 'play' && !A.demo ? find(hover.x, hover.y) : null, mv = [];
      P.forEach(function (p) { p.forEach(function (c) { mv.push(c); }); });
      mv.forEach(function (c) {
        if (c.wait > 0) { c.wait -= dt; return; } var k = 1 - Math.exp(-dt * 16); c.x += (c.tx - c.x) * k; c.y += (c.ty - c.y) * k; c.f = clamp(c.f + (c.up ? dt : -dt) * 6, 0, 1); if (c.w > 0) c.w -= dt;
      });
      var far = function (c) { return Math.abs(c.x - c.tx) + Math.abs(c.y - c.ty) > 14; };
      var dr = function (c) { if (c.wait > 0 || drag && drag.c.indexOf(c) >= 0) return; var w = c.w > 0 ? Math.sin(c.w * 42) * 5 : 0, up = hc && c.p === hc.p && c.i >= hc.i && c.up && (c.p < 2 || c.p > 5) && run(P[c.p], hc.i) ? -4 : 0; card(x, c, c.x + w, c.y + up, c.f); };
      mv.forEach(function (c) { if (!far(c) && !(c.p < 6 && c.i < P[c.p].length - 3)) dr(c); }); mv.forEach(function (c) { if (far(c)) dr(c); });
      if (!fall) for (i = 2; i < 6; i++) if (P[i].length === N) { x.save(); x.translate(col(i) + CW / 2, TY + CH - 4); x.rotate(-.08); x.fillStyle = C.ink; rr(x, -35, -11, 74, 25, 12); x.fill(); rr(x, -37, -13, 74, 25, 12); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 2; x.strokeStyle = C.ink; x.stroke(); x.fillStyle = C.ink; x.font = '800 13px Spartan, sans-serif'; x.textAlign = 'center'; x.fillText(L.liveS, 0, 5); x.restore(); }
      if (drag) drag.c.forEach(function (c) { card(x, c, c.x, c.y, 1, true); });
      if (g.key && A.st === 'play' && !fall) { var q = top(P[cur]), kx = col(cur < 6 ? cur : cur - 6), ky = q ? q.y : cur < 6 ? TY : Y0; rr(x, kx - 5, ky - 5, CW + 10, CH + 10, 15); x.lineWidth = 4; x.strokeStyle = C.blue; x.stroke(); }
      if (fall) { x.drawImage(trail, 0, 0); fall.live.forEach(function (c) { card(x, c, c.x, c.y, 1); }); }
      else {
        pill(x, X0, BY, 110, '↶ ' + L.undo, hist.length); pill(x, X0 + 120, BY, 110, L.deal, true);
        x.fillStyle = C.ink; x.font = '600 12.5px InterTight, Arial, sans-serif'; x.textAlign = 'right'; x.fillText(L.rule, W - 28, BY + 16.5); x.textAlign = 'left';
      }
      if (toastT > 0 && !A.demo) {
        var e = clamp(Math.min((2.6 - toastT) * 6, toastT * 5), 0, 1); x.save(); x.font = '800 27px Spartan, Arial Black, sans-serif'; var tw = x.measureText(toast).width + 48; x.translate(W / 2, 318 + (1 - e) * 26); x.globalAlpha = e; x.rotate(-.025); x.fillStyle = C.ink; rr(x, -tw / 2 + 5, -25, tw, 60, 30); x.fill(); rr(x, -tw / 2, -31, tw, 60, 30); x.fillStyle = C.lime; x.fill(); x.lineWidth = 3; x.strokeStyle = C.ink; x.stroke(); x.fillStyle = C.ink; x.textAlign = 'center'; x.fillText(toast, 0, 9); x.restore();
      }
      x.imageSmoothingEnabled = false;
      scr.style.cursor = A.g === g && A.st === 'play' ? (drag ? 'grabbing' : hc && hc.up || hover && (btnAt(hover.x, hover.y) || hover.y < TY + CH && hover.x < col(0) + CW && hover.y > TY) ? 'pointer' : 'default') : '';
    };
    g.destroy = function () { scr.style.cursor = ''; drag = down = null; };
    g._t = function () { return { P: P, winnable: winnable, deal: function (l) { lvl = l; deal(); return winnable(P); }, go: go, think: think, lvl: lvl, fall: fall, col: col, place: place }; };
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
    g.bot = function () {
      if (dead || q.length) return;
      var h0 = body[0], bl = {}, s = [[h0.x, h0.y, null]], i = 0, seen = {}; body.forEach(function (b) { bl[b.x + ',' + b.y] = 1; });
      var ok = function (x, y) { return x >= 0 && y >= 0 && x < COLS && y < ROWS && !bl[x + ',' + y]; };
      while (i < s.length) { var n = s[i++]; if (n[2] && n[0] === food.x && n[1] === food.y) { if (n[2] !== dir) q.push(n[2]); return; }
        ['right', 'down', 'left', 'up'].forEach(function (d) { var x = n[0] + DV[d][0], y = n[1] + DV[d][1], k = x + ',' + y; if (ok(x, y) && !seen[k]) { seen[k] = 1; s.push([x, y, n[2] || d]); } }); }
      ['right', 'down', 'left', 'up'].some(function (d) { if (ok(h0.x + DV[d][0], h0.y + DV[d][1])) { if (d !== dir) q.push(d); return true; } });
    };
    g.steer = function (x, y) {   // turns towards the mouse, never straight back
      var dx = (x - X0) / CS - body[0].x - 0.5, dy = (y - Y0) / CS - body[0].y - 0.5; if (Math.max(Math.abs(dx), Math.abs(dy)) < 0.8) return;
      var h = dx > 0 ? 'right' : 'left', v = dy > 0 ? 'down' : 'up', w = Math.abs(dx) > Math.abs(dy) ? [h, v] : [v, h]; if (w[0] === OPP[dir]) w.shift();
      if (w[0] !== dir && w[0] !== OPP[dir]) q = [w[0]];
    };
    return g;
  })();

  /* ============================================================
     GAME: PORTFOLIO MEMORY (real projects from the archive)
     ============================================================ */
  GAMES.mem = (function () {
    var LV = [{ n: 6, c: 4 }, { n: 8, c: 4 }, { n: 10, c: 5, swap: 2 }, { n: 12, c: 6, peek: 2.4, time: 90 }];
    var g = { id: 'mem' }, cards = [], open = [], lock = false, moves = 0, found = 0, t = 0, cur = 0, lv = 0, score = 0, miss = 0, tm = [], done = false;
    function later(f, ms) { tm.push(setTimeout(f, ms)); }
    function pool() {
      var seen = {}, out = [];
      doc.querySelectorAll('.grid .card a[data-slug]').forEach(function (a) {
        var s = a.getAttribute('data-slug'), img = a.querySelector('img');
        if (!seen[s] && img) { seen[s] = 1; out.push({ slug: s, title: a.getAttribute('data-title') || s, src: img.currentSrc || img.src }); }
      });
      return out;
    }
    function hudP() { var L = LV[lv]; setHud(T.lvlS + ' <b>' + (lv + 1) + '/4</b> · ' + found + '/' + L.n, (L.time ? '<b>' + Math.max(0, Math.ceil(L.time - t)) + 's</b> · ' : '') + T.score + ' <b>' + pad(score, 4) + '</b>'); }
    g.init = function () { tm.forEach(clearTimeout); tm = []; memEl.hidden = true; memEl.innerHTML = ''; memEl.classList.remove('lv'); moves = score = lv = 0; done = false; found = 0; t = 0; open = []; lock = false; };
    g.start = function () { if (A.demo) deal(); else intro(); };
    function intro() {
      lock = true; found = 0; t = 0; hudP(); memEl.hidden = false; memEl.classList.add('lv');
      memEl.innerHTML = '<p class="mc-lv">' + esc(T.memLv[lv][0]) + '<em>' + esc(T.memLv[lv][1]) + '</em></p>'; later(deal, reduce ? 900 : 1500);
    }
    function deal() {
      var L = LV[lv], p = shuffle(pool()).slice(0, L.n); found = 0; t = 0; cur = 0; open = []; lock = false; miss = 0; memEl.classList.remove('lv');
      if (p.length < L.n) { gameOver(score, null, true); return; }
      cards = shuffle(p.concat(p).map(function (c) { return { slug: c.slug, title: c.title, src: c.src }; }));
      memEl.style.gridTemplateColumns = 'repeat(' + L.c + ',1fr)'; memEl.style.gridTemplateRows = 'repeat(' + L.n * 2 / L.c + ',1fr)';
      memEl.innerHTML = cards.map(function (c, i) { return '<button type="button" class="mc" data-i="' + i + '" aria-label="' + (i + 1) + '"><i class="bk">A©</i><i class="fr"><img src="' + esc(c.src) + '" alt="" draggable="false"></i></button>'; }).join('');
      memEl.hidden = false;
      memEl.querySelectorAll('.mc').forEach(function (b) { b.addEventListener('click', function () { cur = +b.getAttribute('data-i'); flip(cur); mark(); }); b.addEventListener('focus', function () { cur = +b.getAttribute('data-i'); mark(); }); });
      mark(); hudP();
      if (L.peek && !A.demo) { lock = 'peek'; later(function () { memEl.querySelectorAll('.mc').forEach(function (b) { b.classList.add('up'); }); }, 150); later(function () { memEl.querySelectorAll('.mc').forEach(function (b) { b.classList.remove('up'); }); lock = false; sfx.flip(); }, L.peek * 1000); }
    }
    function el(i) { return memEl.querySelector('[data-i="' + i + '"]'); }
    function mark() { memEl.querySelectorAll('.mc').forEach(function (b) { b.classList.toggle('cur', +b.getAttribute('data-i') === cur); }); }
    function flip(i) {
      if (lock || A.st !== 'play') return;
      var c = cards[i], b = el(i); if (!c || c.ok || c.up) return;
      c.up = true; b.classList.add('up'); b.setAttribute('aria-label', c.title); sfx.flip(); open.push(i);
      if (open.length < 2) return;
      moves++; lock = true; var a = cards[open[0]], bb = cards[open[1]], ia = open[0], ib = open[1]; open = [];
      if (a.slug === bb.slug) {
        later(function () {
          a.ok = bb.ok = true; el(ia).classList.add('ok'); el(ib).classList.add('ok'); found++; lock = false; score += 50 * (lv + 1); sfx.good(); hudP();
          if (found === LV[lv].n) { lock = true; later(next, 800); }
        }, 300);
      } else {
        score = Math.max(0, score - 5); miss++; hudP(); el(ia).classList.add('no'); el(ib).classList.add('no');
        later(function () { [ia, ib].forEach(function (k) { cards[k].up = false; var e = el(k); if (e) { e.classList.remove('up', 'no'); e.setAttribute('aria-label', String(k + 1)); } }); lock = false; if (LV[lv].swap && miss % LV[lv].swap === 0) later(swap, 420); }, 900);
      }
    }
    function swap() {   // two closed cards trade places, in plain sight
      if (open.length || lock) { miss--; return; }
      var o = []; cards.forEach(function (c, i) { if (!c.ok && !c.up) o.push(i); }); if (o.length < 4) return; shuffle(o);
      var a = el(o[0]), b = el(o[1]), ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(), k = a.offsetWidth / (ra.width || 1); lock = true;
      setHud('<b>' + esc(T.memSwap) + '</b>', T.score + ' <b>' + pad(score, 4) + '</b>'); sfx.jump(); a.classList.add('sw'); b.classList.add('sw');
      var dx = (rb.left - ra.left) * k, dy = (rb.top - ra.top) * k; a.style.zIndex = b.style.zIndex = 3; a.style.translate = dx + 'px ' + dy + 'px'; b.style.translate = -dx + 'px ' + -dy + 'px';
      later(function () {
        var m = doc.createElement('i'); [a, b].forEach(function (e) { e.style.transition = 'none'; e.style.translate = ''; e.style.zIndex = ''; });
        a.replaceWith(m); b.replaceWith(a); m.replaceWith(b); void a.offsetWidth; [a, b].forEach(function (e) { e.style.transition = ''; e.classList.remove('sw'); }); lock = false; later(hudP, 500);
      }, 620);
    }
    function next() {
      score += 100 * (lv + 1) + (LV[lv].time ? Math.max(0, Math.floor(LV[lv].time - t)) * 5 : 0); if (lv < LV.length - 1) record('mem', score);
      if (lv < LV.length - 1) { lv++; sfx.power(); intro(); } else { done = true; gameOver(score, T.score + ' ' + score + '<br><small>' + T.memWin(moves) + '</small>', true); }
    }
    g.extra = function () { return '<a class="lnk" href="#more">' + T.memSee + '</a>'; };
    g.input = function (k, down) {
      if (!down || memEl.classList.contains('lv')) return;
      if (DV[k]) { var bs = Array.prototype.slice.call(memEl.children), C2 = LV[lv].c, R2 = bs.length / C2, at0 = Math.max(0, bs.indexOf(el(cur))), c = (at0 % C2 + DV[k][0] + C2) % C2, r = (Math.floor(at0 / C2) + DV[k][1] + R2) % R2, b = bs[r * C2 + c]; if (b) { cur = +b.getAttribute('data-i'); mark(); try { b.focus({ preventScroll: true }); } catch (e) {} } }
      else if (k === 'a') flip(cur);
    };
    g.update = function (dt) {
      if (done || lock === 'peek' || memEl.classList.contains('lv') || found >= LV[lv].n) return;
      var before = Math.floor(t); t += dt; if (LV[lv].time && Math.floor(t) !== before) { hudP(); if (t >= LV[lv].time) { done = true; lock = true; sfx.bad(); gameOver(score); } }
    };
    g.draw = function (ctx) {
      bgBlue(ctx);
      ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1;
      for (var x = 0; x < W; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (var y = 0; y < H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      if (A.st !== 'play') wireGlobe(ctx, W / 2, H / 2, 120, A.t, 'rgba(255,255,255,.18)');
    };
    g.destroy = function () { tm.forEach(clearTimeout); tm = []; memEl.hidden = true; memEl.innerHTML = ''; memEl.classList.remove('lv'); };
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
    g.bot = function () {
      if (dying || clear || ready > 0) { ready = Math.min(ready, .1); return; }
      var s = [[pl.tx, pl.ty, null]], i = 0, seen = {}, bad = function (x, y) { return bugs.some(function (b) { return !b.dead && !(b.scared > 0) && Math.abs(b.cx - x) + Math.abs(b.cy - y) < 3; }); };
      while (i < s.length) { var n = s[i++], c = grid[n[1]][n[0]]; if (n[2] && (c === '.' || c === 'o')) { g.input(n[2], true); return; }
        ['left', 'up', 'right', 'down'].forEach(function (d) { var x = n[0] + DV[d][0], y = n[1] + DV[d][1], k = x + ',' + y; if (open(x, y) && !seen[k] && !bad(x, y)) { seen[k] = 1; s.push([x, y, n[2] || d]); } }); }
    };
    g.steer = function (x, y) {   // walks to the open tile closest to the mouse
      var tx = clamp(Math.floor(x / CS), 0, 19), ty = clamp(Math.floor(y / CS), 0, 14), s = [[pl.tx, pl.ty, null]], i = 0, seen = {}, best = null, bd = 1e9; seen[pl.tx + ',' + pl.ty] = 1;
      while (i < s.length) { var n = s[i++], d2 = (n[0] - tx) * (n[0] - tx) + (n[1] - ty) * (n[1] - ty); if (d2 < bd) { bd = d2; best = n[2]; if (!d2) break; }
        ['left', 'up', 'right', 'down'].forEach(function (d) { var a = n[0] + DV[d][0], b = n[1] + DV[d][1], k = a + ',' + b; if (open(a, b) && !seen[k]) { seen[k] = 1; s.push([a, b, n[2] || d]); } }); }
      if (best) { if (pl.dir !== best || pl.next !== best) g.input(best, true); }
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
    g.bot = function () {
      duck = false; held = true;
      obs.forEach(function (o) { var d = o.x - PX - 40; if (d < -90 || d > speed * .3) return; if (o.k === 'mail') duck = true; else if (py === 0 && alive && d > 0 && d < speed * .2) vy = 800; });
    };
    return g;
  })();

  /* ============================================================
     3D STAGE: a longer scroll that ends in the console (future.js, loaded when close)
     ============================================================ */
  function noSurf() { if (GAMES.surf) { delete GAMES.surf; var d = sec.querySelector('.disc[data-g="surf"]'); if (d) d.remove(); A.pick = 0; } }
  (function () {
    var q = /[?&]flat\b/.test(location.search), ok = false;
    if (!reduce && !q && 'IntersectionObserver' in window && CSS.supports('height', '1svh')) try { var c = doc.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: !window.__soft }); ok = !!c; if (c) { var x = c.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } } catch (e) {}
    if (!ok) { noSurf(); return; }
    var L = PT ? ['Era pro site acabar *aqui.*', 'Mas em 1999 prometeram um *futuro* pra gente.', 'Aí eu fui lá e *fiz.*', 'Pular pros jogos', 'Jogar', 'Sair'] : ['The site was supposed to end *here.*', 'But in 1999 they promised us a *future.*', 'So I went and *built it.*', 'Skip to the games', 'Play', 'Exit'];
    var inn = $('.arc-in'), tr = doc.createElement('div'), end = $('.arc-end'); tr.className = 'fx-track';
    sec.insertBefore(tr, inn); tr.appendChild(inn); sec.appendChild(end); sec.classList.add('x3');
    var words = function (t) { return t.split('*').map(function (p, i) { var w = p.trim().split(' ').filter(Boolean).map(function (x) { return '<i>' + x + '</i>'; }).join(' '); return i % 2 ? '<em>' + w + '</em>' : w; }).join(' '); };
    var tmp = doc.createElement('div');
    tmp.innerHTML = '<div class="fx-blue" aria-hidden="true"></div><div class="fx-pick" aria-hidden="true"></div>' + L.slice(0, 3).map(function (t) { return '<p class="fx-line">' + words(t) + '</p>'; }).join('') +
      '<div class="fx-name" aria-hidden="true"></div><canvas class="fx-c" aria-hidden="true"></canvas><button type="button" class="fx-skip">' + L[3] + ' ↓</button><button type="button" class="fx-x">✕ ' + L[5] + '</button>' +
      '<div class="fx-info l"><p class="fx-desc"></p></div><div class="fx-info r"><p class="fx-rec"></p><button type="button" class="fx-go">' + L[4] + ' ▶</button></div><p class="fx-keys">' + T.keys + '</p>';
    while (tmp.firstChild) inn.insertBefore(tmp.firstChild, inn.querySelector('.arc-stage'));
    var fail = function () { X3 = null; noSurf(); sec.classList.remove('x3', 'fx-on', 'fx-ui', 'fx-play', 'fx-live'); sec.insertBefore(inn, tr); tr.remove(); inn.appendChild(end); inn.querySelectorAll('[class^=fx-]').forEach(function (e) { e.remove(); }); inn.querySelectorAll('.disc,.arc-screen,[data-k]').forEach(function (e) { e.removeAttribute('style'); }); sec.querySelectorAll('.disc').forEach(function (d) { d.style.setProperty('--cc', DISC_C[d.getAttribute('data-g')]); }); toAttract(); };
    var load = function () {
      var s = doc.createElement('script'); s.src = (window.ASSETS || 'assets/') + 'js/future.js?v=763b69d0'; s.onerror = fail;
      s.onload = function () {
        try {
          A.vis = true; demoStop();
          X3 = window.__future({ sec: sec, A: A, cv: cv, coarse: coarse, T: T, ORDER: ORDER, DISC_C: DISC_C, ICONS: ICONS, ICON_PAL: ICON_PAL, px: px, pause: pause, kick: kick, fail: fail, rec: function (id) { var e = sec.querySelector('[data-rec="' + id + '"]'); return e ? e.textContent : ''; } });
          window.__arcade.X3 = X3; toAttract();
        } catch (e) { if (window.console) console.warn('3D stage off:', e); fail(); }
      };
      doc.head.appendChild(s);
    };
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '250% 0px' }); io.observe(tr);
    inn.querySelector('.fx-skip').addEventListener('click', function () { if (X3) X3.end(); });
    inn.querySelector('.fx-x').addEventListener('click', function () { toAttract(); });
    inn.querySelector('.fx-go').addEventListener('click', function () { press('a', true); press('a', false); });
  })();

  /* ============================================================
     SCREENSAVER — idle for a minute and the wordmark starts bouncing
     ============================================================ */
  var SS = { on: false, last: Date.now(), el: null, raf: 0, start: null };
  var IDLE = 60000;
  function poke(e) {
    if (SS.on) {
      if (e && e.type === 'pointermove' && SS.start) { if (Math.abs(e.clientX - SS.start.x) + Math.abs(e.clientY - SS.start.y) < 8) return; }
      ssHide(e && e.clientX, e && e.clientY); if (e && e.cancelable && (e.type === 'pointerdown' || e.type === 'touchstart')) e.preventDefault();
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
    if (SS.on || SS.wait) return;
    if (!window.__saver) {   // fetched only the first time someone goes idle
      SS.wait = true;
      var s = doc.createElement('script'); s.src = (window.ASSETS || 'assets/') + 'js/saver.js?v=4b10ca10';
      s.onload = function () { SS.wait = false; if (Date.now() - SS.last > 1500 || SS.force) ssShow(); };
      s.onerror = function () { SS.wait = false; SS.last = Date.now(); };
      doc.head.appendChild(s); return;
    }
    SS.on = true; SS.start = null; SS.force = false;
    var el = SS.el = doc.createElement('div'); el.className = 'ss'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<p class="ss-hint">' + T.ss[0] + '</p>';
    doc.body.appendChild(el);
    el.addEventListener('pointermove', function (e) { if (!SS.start) SS.start = { x: e.clientX, y: e.clientY }; });
    SS.run = window.__saver({ el: el, pt: PT });
    SS.size = function () { ssHide(); }; addEventListener('resize', SS.size);
    track('screensaver', {});
  }
  function ssHide(x, y) {
    if (!SS.on) return; SS.on = false;
    var el = SS.el; if (!el) return; SS.run.stop(x, y); removeEventListener('resize', SS.size);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 850);
    SS.last = Date.now();
  }

  /* ============================================================
     CONSOLE NOTE — for whoever opens the inspector
     ============================================================ */
  window.arcade = function () { sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return PT ? '🕹️ Partiu fase bônus!' : '🕹️ Warping to the bonus level…'; };
  window.screensaver = function () { SS.force = true; setTimeout(ssShow, 300); return PT ? 'Solta o mouse… ✨' : 'Hands off the mouse… ✨'; };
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
