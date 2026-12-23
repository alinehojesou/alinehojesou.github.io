/* "Infinite Scroll": 3-lane endless surfer. Everything is built from primitives and small canvases: no models, no downloads. */
import { WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, Object3D, Color, Fog, Shape, ExtrudeGeometry, BoxGeometry, PlaneGeometry, SphereGeometry, CylinderGeometry, CapsuleGeometry, TorusGeometry, CircleGeometry, MeshLambertMaterial, MeshBasicMaterial, HemisphereLight, DirectionalLight, CanvasTexture, SRGBColorSpace, DoubleSide, DynamicDrawUsage } from 'three';
const C = { ink: '#111111', cream: '#fbfaf4', lime: '#e2e800', blue: '#1479ff', orange: '#ff5a1f', pink: '#ffb1ea', sky: '#9cc6ff', peach: '#ffa76f' };
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
const LX = [-2.35, 0, 2.35], FAR = 100, TH = 2.35;

export function makeSurf(o) {   // o: {pt, coarse, images(), sfx, over(score), hud(l, r)}
  const T = o.pt ? { cookie: 'Aceitar cookies?', ok: 'Aceitar', news: 'Assine a newsletter!', load: 'carregando…', undo: 'Desfez!', mag: 'Ímã!', zone: ['Página', 'Desce mais', 'Só mais um pouco', 'Última aba', 'Não para'] } : { cookie: 'Accept cookies?', ok: 'Accept', news: 'Join the newsletter!', load: 'loading…', undo: 'Undone!', mag: 'Magnet!', zone: ['Page', 'Keep scrolling', 'Just a bit more', 'Last tab', 'Never ends'] };
  const small = o.coarse, W = small ? 720 : 1120, H = W * .75;
  const canvas = document.createElement('canvas'), gl = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  gl.setPixelRatio(1); gl.setSize(W, H, false);
  const scene = new Scene(), cam = new PerspectiveCamera(58, 4 / 3, .1, 130), bend = { value: 0 };
  scene.fog = new Fog(C.blue, 48, 96); scene.background = new Color(C.blue);
  scene.add(new HemisphereLight('#ffffff', '#a9a6cc', 2.05)); const sun = new DirectionalLight('#ffffff', 1.25); sun.position.set(-4, 9, 7); scene.add(sun);
  /* the road curves away over the horizon */
  const curve = m => { m.onBeforeCompile = s => { s.uniforms.bend = bend; s.vertexShader = 'uniform float bend;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n{float q=min(0.,mvPosition.z+7.);q*=q;mvPosition.y-=q*.0021;mvPosition.x+=q*bend;gl_Position=projectionMatrix*mvPosition;}'); }; m.customProgramCacheKey = () => 'bend'; return m; };
  const lam = (c, x) => curve(new MeshLambertMaterial(Object.assign({ color: c }, x))), bas = (c, x) => curve(new MeshBasicMaterial(Object.assign({ color: c }, x)));
  const tex = (w, h, d) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.textBaseline = 'middle'; d(x, w, h); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; };
  const rr = (x, a, b, w, h, r, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); }, F = (x, px, w = 800) => { x.font = `${w} ${px}px Spartan, "Arial Black", sans-serif`; };
  const M = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, lam(v)]));

  /* ---- road ---- */
  const seg = (w, l, n) => new PlaneGeometry(w, l, 1, n).rotateX(-Math.PI / 2);
  const ground = new Mesh(seg(150, 150, 50), lam(C.sky)); ground.position.set(0, -.06, -50); scene.add(ground);
  const road = new Mesh(seg(7.6, 150, 50), lam(C.cream)); road.position.set(0, 0, -50); scene.add(road);
  [-3.95, 3.95].forEach(x => { const e = new Mesh(new BoxGeometry(.3, .24, 150, 1, 1, 50), M.ink); e.position.set(x, .05, -50); scene.add(e); });
  const d = new Object3D(), dash = new InstancedMesh(new PlaneGeometry(.13, 2.2, 1, 3).rotateX(-Math.PI / 2), bas('#cfcab8'), 44); scene.add(dash);

  /* ---- props on both sides: her work on billboards, big stickers in between ---- */
  const star = (r, k, dep) => { const s = new Shape(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * k : r; i ? s.lineTo(Math.sin(a) * q, Math.cos(a) * q) : s.moveTo(0, r); } return new ExtrudeGeometry(s, { depth: dep, bevelEnabled: false }).translate(0, 0, -dep / 2); };
  const arrow = (k, dep) => { const s = new Shape(); s.moveTo(0, 1.25 * k); s.lineTo(.92 * k, -.95 * k); s.lineTo(0, -.5 * k); s.lineTo(-.92 * k, -.95 * k); s.closePath(); return new ExtrudeGeometry(s, { depth: dep, bevelEnabled: true, bevelSize: .06, bevelThickness: .05, bevelSegments: 2 }).translate(0, 0, -dep / 2); };
  const side = [], imgs = [], loadImgs = () => { if (imgs.length || loadImgs.done) return; loadImgs.done = 1; o.images().slice(0, 8).forEach(u => { const im = new Image(); im.onload = () => { imgs.push(tex(384, 240, (x, w, h) => { const s = Math.max(w / im.naturalWidth, h / im.naturalHeight), a = im.naturalWidth * s, b = im.naturalHeight * s; x.drawImage(im, (w - a) / 2, (h - b) / 2, a, b); })); side.forEach(q => { const u = q.userData; if (u.bill && !u.p.material.map) { u.p.material.map = imgs[S && imgs.length ? Math.floor(Math.random() * imgs.length) : 0]; u.p.material.color.set('#ffffff'); u.p.material.needsUpdate = true; } }); }; im.src = u; }); };
  for (let i = 0; i < 8; i++) { const g = new Group(), L = i % 2 ? 1 : -1; const f = new Mesh(new BoxGeometry(6.4, 4.1, .3), M.ink); f.position.y = 4.4; const p = new Mesh(new PlaneGeometry(6, 3.7), bas([C.pink, C.lime, C.orange, C.sky][i % 4])); p.position.set(0, 4.4, .16); g.add(f, p); [-2, 2].forEach(x => { const l = new Mesh(new BoxGeometry(.28, 2.5, .28), M.ink); l.position.set(x, 1.2, 0); g.add(l); }); g.rotation.y = -L * .5; g.position.set(L * 9.2, 0, -i * 25 - 12); g.userData = { L, p, span: 200, bill: 1 }; scene.add(g); side.push(g); }
  const shapes = [[star(2, .36, .7), 'lime'], [new TorusGeometry(1.5, .55, 12, 28), 'pink'], [arrow(1.7, .5), 'orange'], [new SphereGeometry(1.5, 20, 14), 'cream'], [new CapsuleGeometry(.75, 2.2, 6, 14), 'blue'], [star(1.7, .5, .6), 'orange'], [new CylinderGeometry(1.5, 1.5, .5, 28).rotateX(Math.PI / 2), 'lime'], [new BoxGeometry(2.1, 2.1, 2.1), 'pink']];
  for (let i = 0; i < 14; i++) { const [q, c] = shapes[i % 8], m = new Mesh(q, M[c]), L = i % 2 ? -1 : 1; m.position.set(L * rnd(8, 17), rnd(1.8, 3), -i * 13 - 8); m.userData = { L, spin: rnd(-1, 1), span: 182, by: m.position.y }; scene.add(m); side.push(m); }

  const puff = new SphereGeometry(1, 14, 10); for (let i = 0; i < 6; i++) { const g = new Group(), L = i % 2 ? 1 : -1; [[0, 0, 2.2], [2.3, -.3, 1.6], [-2.3, -.35, 1.5]].forEach(q => { const m = new Mesh(puff, M.cream); m.position.set(q[0], q[1], 0); m.scale.set(q[2], q[2] * .72, q[2] * .7); g.add(m); }); g.position.set(L * rnd(9, 26), rnd(13, 19), -i * 17 - 5); g.userData = { L, span: 102 }; scene.add(g); side.push(g); }

  /* ---- obstacles ---- */
  const win = (bg, bar, big) => tex(256, 288, (x, w, h) => { x.fillStyle = C.cream; x.fillRect(0, 0, w, h); x.fillStyle = bar; x.fillRect(0, 0, w, 46); [0, 1, 2].forEach(i => { x.fillStyle = '#fff'; x.beginPath(); x.arc(26 + i * 24, 23, 8, 0, 7); x.fill(); }); rr(x, 20, 66, w - 40, 104, 12, bg); if (big) { x.fillStyle = C.ink; F(x, 82); x.textAlign = 'center'; x.fillText(big, w / 2, 126); } rr(x, 20, 190, 150, 18, 9, C.ink); rr(x, 20, 218, 200, 10, 5, '#c9c4b2'); rr(x, 20, 238, 170, 10, 5, '#c9c4b2'); x.lineWidth = 12; x.strokeStyle = C.ink; x.strokeRect(0, 0, w, h); });
  const WT = [win(C.pink, C.blue, '404'), win(C.lime, C.orange, 'Aa'), win(C.sky, C.ink, 'v7'), win(C.orange, C.blue, '✦')].map(t => bas('#ffffff', { map: t })), sideC = [M.blue, M.orange, M.ink, M.blue];
  const loadT = bas('#ffffff', { map: tex(256, 288, (x, w, h) => { x.fillStyle = C.ink; x.fillRect(0, 0, w, h); rr(x, 24, 150, w - 48, 34, 17, '#444'); rr(x, 24, 150, (w - 48) * .62, 34, 17, C.lime); x.fillStyle = '#fff'; F(x, 34); x.textAlign = 'center'; x.fillText(T.load, w / 2, 106); [0, 1, 2].forEach(i => { x.fillStyle = [C.orange, C.pink, C.sky][i]; x.beginPath(); x.arc(30 + i * 26, 34, 9, 0, 7); x.fill(); }); }) });
  const cookT = bas('#ffffff', { map: tex(512, 224, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = C.peach; x.beginPath(); x.arc(72, 76, 44, 0, 7); x.fill(); x.fillStyle = C.ink; [[56, 62], [84, 58], [74, 92], [96, 86]].forEach(q => { x.beginPath(); x.arc(q[0], q[1], 8, 0, 7); x.fill(); }); F(x, 44); x.fillText(T.cookie, 132, 80, 360); rr(x, 24, 138, 464, 62, 31, C.blue); x.fillStyle = '#fff'; F(x, 34); x.textAlign = 'center'; x.fillText(T.ok, w / 2, 172); x.lineWidth = 14; x.strokeStyle = C.ink; x.strokeRect(0, 0, w, h); }) });
  const newsT = bas('#ffffff', { map: tex(512, 300, (x, w, h) => { x.fillStyle = C.orange; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.textAlign = 'center'; const s = T.news.split(' '), a = s.slice(0, -1).join(' '), b = s[s.length - 1]; F(x, 62); x.fillText(a, w / 2, 104, w - 60); F(x, 74); x.fillText(b, w / 2, 192, w - 50); x.lineWidth = 16; x.strokeStyle = C.ink; x.strokeRect(0, 0, w, h); }) });
  const box = (w, h, l, front, s, top) => { const m = new Mesh(new BoxGeometry(w, h, l, 1, 1, Math.max(1, Math.round(l / 3))), [s, s, top, s, front, s]); m.position.set(0, h / 2, -l / 2); return m; };
  const wedge = L => { const s = new Shape(); s.moveTo(0, 0); s.lineTo(L, 0); s.lineTo(L, TH); s.closePath(); return new ExtrudeGeometry(s, { depth: 2.1, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-1.05, 0, 0); };
  const upT = tex(128, 256, (x, w, h) => { x.fillStyle = C.lime; x.fillRect(0, 0, w, h); x.strokeStyle = C.ink; x.lineWidth = 18; x.lineCap = x.lineJoin = 'round'; [70, 140, 210].forEach(y => { x.beginPath(); x.moveTo(34, y); x.lineTo(64, y - 32); x.lineTo(94, y); x.stroke(); }); });
  const make = {
    low() { const g = new Group(), m = box(2.15, .98, .34, cookT, M.ink, M.ink); g.add(m); return g; },
    high() { const g = new Group(), m = box(2.2, 1.35, .3, newsT, M.ink, M.ink); m.position.y = 2.05; g.add(m); [-1, 1].forEach(x => { const p = new Mesh(new BoxGeometry(.13, 1.4, .13), M.ink); p.position.set(x, .7, -.15); g.add(p); }); return g; },
    wall() { const g = new Group(), i = Math.floor(Math.random() * 4); g.add(box(2.15, 2.9, 1.1, WT[i], sideC[i], M.ink)); return g; },
    train() { const g = new Group(), i = Math.floor(Math.random() * 4); for (let k = 0; k < 3; k++) { const m = box(2.1, TH, 5.6, k ? sideC[i] : WT[i], sideC[(i + k) % 4], M.cream); m.position.z = -2.8 - k * 5.8; g.add(m); } return g; },
    express() { const g = new Group(); for (let k = 0; k < 2; k++) { const m = box(2.1, TH, 5.6, k ? M.ink : loadT, k ? M.pink : M.lime, M.cream); m.position.z = -2.8 - k * 5.8; g.add(m); } return g; },
    ramp() { const g = new Group(), w = new Mesh(wedge(5), M.lime), p = new Mesh(new PlaneGeometry(1.7, 5.3, 1, 4), bas('#ffffff', { map: upT })); p.rotation.x = -Math.PI / 2 + Math.atan2(TH, 5); p.position.set(0, TH / 2 + .03, -2.5); g.add(w, p); return g; }
  };
  const LEN = { low: .34, high: .3, wall: 1.1, train: 17.2, express: 11.4, ramp: 5 }, pool = {}, obs = [];
  const put = (k, lane, z, v = 0) => { const p = pool[k] || (pool[k] = []), g = p.pop() || make[k](); g.position.set(LX[lane], 0, z); g.visible = true; scene.add(g); const q = { k, lane, g, v, len: LEN[k] }; obs.push(q); return q; };
  const drop = i => { const q = obs[i]; scene.remove(q.g); pool[q.k].push(q.g); obs.splice(i, 1); };

  /* ---- things to grab ---- */
  const NC = 90, coins = [], coinM = new InstancedMesh(star(.46, .38, .16), lam(C.lime, { emissive: '#5a5c00' }), NC); coinM.instanceMatrix.setUsage(DynamicDrawUsage); coinM.frustumCulled = false; scene.add(coinM); dash.frustumCulled = false;
  const NB = 60, bits = [], bitM = new InstancedMesh(new BoxGeometry(.22, .22, .22), lam('#ffffff'), NB); bitM.frustumCulled = false; for (let i = 0; i < NB; i++) bitM.setColorAt(i, new Color(pick([C.lime, C.orange, C.pink, C.blue, C.cream]))); scene.add(bitM);
  const key = new Group(); key.add(new Mesh(new BoxGeometry(1.15, .95, .4), M.ink)); { const p = new Mesh(new PlaneGeometry(1.02, .82), bas('#ffffff', { map: tex(160, 128, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = C.ink; x.textAlign = 'center'; F(x, 50); x.fillText('⌘Z', w / 2, h / 2 + 4); }) })); p.position.z = .21; key.add(p); }
  const mag = new Group(); { const t = new Mesh(new TorusGeometry(.42, .17, 10, 20, Math.PI), M.orange); t.rotation.z = Math.PI; mag.add(t); [-1, 1].forEach(x => { const b = new Mesh(new CylinderGeometry(.17, .17, .4, 12), M.orange), c = new Mesh(new CylinderGeometry(.175, .175, .2, 12), M.cream); b.position.set(x * .42, .2, 0); c.position.set(x * .42, .48, 0); mag.add(b, c); }); }
  const items = []; [key, mag].forEach((g, i) => { g.visible = false; scene.add(g); items.push({ g, k: i ? 'mag' : 'undo', on: false, lane: 1, y: 1.2 }); });

  /* ---- the surfer: curls, headphones, orange tee, on a cursor ---- */
  const me = new Group(), body = new Group(), board = new Group(); { const b = new Mesh(arrow(.95, .16), M.lime); b.rotation.x = -Math.PI / 2; board.add(b); const u = new Mesh(arrow(1.06, .1), M.ink); u.rotation.x = -Math.PI / 2; u.position.y = -.07; board.add(u); board.position.y = .3; }
  const cap = (r, l, m, x, y, z, rz = 0, rx = 0) => { const q = new Mesh(new CapsuleGeometry(r, l, 4, 10), m); q.position.set(x, y, z); q.rotation.set(rx, 0, rz); body.add(q); return q; }, skin = lam('#d99a74');
  cap(.13, .42, M.blue, -.24, .42, .1, -.18); cap(.13, .42, M.blue, .24, .42, -.1, .18); const torso = cap(.27, .36, M.orange, 0, 1.02, 0); const aL = cap(.09, .44, M.orange, -.46, 1.13, 0, -1.0), aR = cap(.09, .44, M.orange, .46, 1.13, 0, 1.0);
  const head = new Group(); { const f = new Mesh(new SphereGeometry(.27, 18, 14), skin); head.add(f); const hair = new SphereGeometry(.17, 10, 8);[[0, .2, 0], [.18, .15, .06], [-.18, .15, .06], [.14, .2, -.14], [-.14, .2, -.14], [0, .08, .24], [.2, .02, .16], [-.2, .02, .16], [0, .26, .12], [.1, -.06, .24], [-.1, -.06, .24]].forEach(q => { const h = new Mesh(hair, M.ink); h.position.set(...q); head.add(h); }); const band = new Mesh(new TorusGeometry(.39, .05, 8, 20, Math.PI), M.pink); head.add(band); [-1, 1].forEach(x => { const c = new Mesh(new CylinderGeometry(.16, .16, .13, 16).rotateZ(Math.PI / 2), M.pink); c.position.set(x * .39, 0, 0); head.add(c); }); head.position.y = 1.62; body.add(head); }
  [-1, 1].forEach((s, i) => { const h = new Mesh(new SphereGeometry(.1, 10, 8), skin); h.position.set(s * .7, 1.27, 0); body.add(h); });
  body.position.y = .32; body.rotation.y = .7; me.add(body, board); scene.add(me);
  const shade = new Mesh(new CircleGeometry(.8, 24).rotateX(-Math.PI / 2), bas(C.ink, { transparent: true, opacity: .22, depthWrite: false })); shade.position.y = .02; scene.add(shade);
  const trail = []; for (let i = 0; i < 7; i++) { const m = new Mesh(new CircleGeometry(.3, 14).rotateX(-Math.PI / 2), bas([C.lime, C.pink, C.sky][i % 3], { transparent: true, opacity: .8 })); m.visible = false; scene.add(m); trail.push({ m, t: 9 }); }

  const ZONE = [[C.blue, C.sky], [C.pink, C.peach], [C.orange, C.pink], [C.lime, C.sky], ['#1b1b22', C.blue]].map(a => a.map(c => new Color(c)));
  let S, tip = null; const pops = [];
  const coin = (lane, z, y = .95) => { if (coins.length < NC) coins.push({ x: LX[lane], y, z, lane }); };
  const line = (lane, z, n = 6, y) => { for (let i = 0; i < n; i++) coin(lane, z - i * 1.9, y); }, arc = (lane, z) => { for (let i = -3; i <= 3; i++) coin(lane, z - i * 1.5, 1 + 1.9 * (1 - i * i / 10)); };
  function row(z) {   // every row leaves at least one way through; returns its length
    const h = S.hard, L = [0, 1, 2].sort(() => Math.random() - .5), r = Math.random();
    if (S.row < 3) { S.row++; put(S.row === 2 ? 'high' : 'low', L[0], z); if (S.row === 2) line(L[1], z + 4); else arc(L[0], z); return 0; }
    S.row++;
    if (S.express-- <= 0 && h > .15) { S.express = 7; put('express', L[0], z - 34, 12); if (h > .6) put('express', L[1], z - 50, 12); line(L[2], z - 8, 10); return 46; }
    if (r < .2) { put('low', L[0], z); put(Math.random() < .5 ? 'low' : 'high', L[1], z); arc(L[0], z); if (h > .3) put('wall', L[2], z); return 0; }
    if (r < .34) { const k = Math.random() < .5 ? 'low' : 'high'; [0, 1, 2].forEach(i => put(k, i, z)); k === 'low' ? arc(L[0], z) : line(L[0], z + 5, 6, .6); return 0; }
    if (r < .56) { put('wall', L[0], z); if (h > .1) put('wall', L[1], z); line(L[2], z + 5); if (h > .45) put('low', L[2], z - 9); return h > .45 ? 9 : 0; }
    if (r < .8) { put('ramp', L[0], z); put('train', L[0], z - 5); for (let i = 0; i < 7; i++) coin(L[0], z - 7 - i * 2, TH + .95); put('train', L[1], z - 4); if (h > .5) put('wall', L[2], z - 15); else put('low', L[2], z - 9); return 23; }
    put('train', L[0], z); put('train', L[1], z - 3); put('low', L[2], z - 7); arc(L[2], z - 7); if (h > .35) put('high', L[2], z - 17); return 21;
  }
  const G = { canvas, over: false };
  G.reset = () => {
    loadImgs(); while (obs.length) drop(0); coins.length = 0; bits.length = 0; pops.length = 0; items.forEach(i => { i.on = false; i.g.visible = false; });
    S = { v: 15, dist: 0, lane: 1, x: 0, y: 0, vy: 0, air: false, slide: 0, next: 26, coins: 0, undo: 0, mag: 0, inv: 0, dead: 0, t: 0, hard: 0, row: 0, express: 5, item: 60, stum: 0, shake: 0, flip: 0, zone: 0, lean: 0, rew: 0, hud: '', bank: 0 };
    scene.background.copy(ZONE[0][0]); scene.fog.color.copy(ZONE[0][0]); ground.material.color.copy(ZONE[0][1]); tip = null;
    for (let z = -26; z > -FAR;) { const l = row(z); z -= l + 17; S.next = -z - FAR; }
  };
  const go = l => { l = cl(l, 0, 2); if (l === S.lane || S.dead) return; S.from = S.lane; S.lane = l; o.sfx.blip(); };
  const jump = () => { if (S.dead) return; if (!S.air) { S.vy = 10.4; S.air = true; S.flip = 1; S.slide = 0; o.sfx.jump(); } else S.want = .14; };
  const duck = () => { if (S.dead) return; S.slide = .72; if (S.air) S.vy = -17; };
  G.input = k => { if (k === 'left') go(S.lane - 1); else if (k === 'right') go(S.lane + 1); else if (k === 'up' || k === 'a') jump(); else if (k === 'down' || k === 'b') duck(); };
  G.lane = go; G.jump = jump; G.duck = duck;
  const pop = (s, c, z = 34) => { pops.push({ s, c, z, t: 0 }); if (pops.length > 4) pops.shift(); };
  const burst = (x, y, z, n) => { for (let i = 0; i < n; i++) { if (bits.length >= NB) bits.shift(); bits.push({ x, y, z, vx: rnd(-5, 5), vy: rnd(2, 9), vz: rnd(-4, 5), t: rnd(.4, .9), a: rnd(0, 6) }); } };
  function crash() {
    if (S.inv > 0 || S.dead) return;
    if (S.undo) { S.undo = 0; S.inv = 2.4; S.rew = 1; S.shake = 1; for (let i = obs.length - 1; i >= 0; i--) if (obs[i].g.position.z > -34) drop(i); pop(T.undo, C.lime, 52); burst(S.x, 1, 0, 20); o.sfx.power(); return; }
    S.dead = 1.25; S.shake = 1; S.vy = 7; burst(S.x, 1.2, 0, 30); o.sfx.bad();
  }
  G.score = () => Math.floor(S.dist) + S.coins * 10;
  G.update = dt => {
    dt = Math.min(dt, .05); S.t += dt; S.hard = cl(S.dist / 900); S.shake = Math.max(0, S.shake - dt * 2.4); S.inv = Math.max(0, S.inv - dt); S.mag = Math.max(0, S.mag - dt); S.stum = Math.max(0, S.stum - dt); S.rew = Math.max(0, S.rew - dt * 1.6);
    pops.forEach(p => p.t += dt); while (pops.length && pops[0].t > 1.1) pops.shift();
    for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.t -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.vy -= 22 * dt; b.a += dt * 9; if (b.t <= 0) bits.splice(i, 1); }
    if (S.dead) { S.dead -= dt; S.y = Math.max(0, S.y + S.vy * dt); S.vy -= 24 * dt; if (S.dead <= 0) { S.dead = .001; o.over(G.score()); } return; }
    S.v = 15 + Math.min(17, S.t * .24); const v = S.v * (S.rew > .5 ? .3 : 1), m = v * dt; S.dist += m;
    /* ground under the board */
    const ox = S.x; S.x += (LX[S.lane] - S.x) * (1 - Math.exp(-dt * 13)); S.lean += (((S.x - ox) / dt) * .045 - S.lean) * .3;
    let gr = 0, hit = false, bump = false;
    for (let i = obs.length - 1; i >= 0; i--) {
      const q = obs[i]; q.g.position.z += m + q.v * dt; const z = q.g.position.z; if (z - q.len > 9) { drop(i); continue; }
      if (z < -.35 || z - q.len > .3) continue; const dx = Math.abs(S.x - LX[q.lane]); if (dx > 1.35) continue;
      if (q.k === 'ramp') { gr = Math.max(gr, TH * cl((z + .3) / 5)); continue; }
      if (q.k === 'train' || q.k === 'express') { if (S.y > TH - .6) gr = Math.max(gr, TH); else if (z > 1.4 && S.from != null && q.lane === S.lane && dx > .5) bump = true; else if (dx < 1.05) hit = true; continue; }
      if (dx > 1.05) continue;
      if (q.k === 'low') { if (S.y < .72) hit = true; } else if (q.k === 'high') { if (S.slide <= 0 && S.y < 2.6 && S.y > -1) hit = true; } else if (q.k === 'wall') { if (S.y < 2.6) hit = true; }
    }
    if (bump) { S.lane = S.from; S.shake = .6; o.sfx.bad(); if (S.stum > 0) hit = true; S.stum = 5; }
    if (hit) crash();
    /* jump */
    S.want = Math.max(0, (S.want || 0) - dt);
    if (S.air) { S.y += S.vy * dt; S.vy -= 27 * dt; if (S.vy <= 0 && S.y <= gr) { S.y = gr; S.air = false; S.vy = 0; if (S.want > 0) jump(); } } else if (gr >= S.y - .05) S.y = gr; else { S.air = true; S.vy = 0; }
    S.slide = Math.max(0, S.slide - dt); S.flip = Math.max(0, S.flip - dt * 1.7);
    /* grab */
    for (let i = coins.length - 1; i >= 0; i--) { const c = coins[i]; c.z += m; if (S.mag > 0 && c.z > -11) { const k = 1 - Math.exp(-dt * 9); c.x += (S.x - c.x) * k; c.y += (S.y + 1 - c.y) * k; c.z += (0 - c.z) * k; }
      if (Math.abs(c.z) < .9 && Math.abs(c.x - S.x) < 1.05 && Math.abs(c.y - S.y - .9) < 1.25) { S.coins++; coins.splice(i, 1); burst(c.x, c.y, 0, 3); o.sfx.eat(); if (S.coins % 25 === 0) pop('+' + S.coins * 10, C.lime, 44); } else if (c.z > 6) coins.splice(i, 1); }
    S.item -= m; if (S.item <= 0) { S.item = rnd(170, 260); const it = items[S.undo || Math.random() < .5 ? 1 : 0]; if (!it.on) { it.on = true; it.lane = Math.floor(rnd(0, 3)); it.g.visible = true; it.g.position.set(LX[it.lane], 3.1, -FAR); } }
    items.forEach(it => { if (!it.on) return; const p = it.g.position; p.z += m; p.y = 2.25 + Math.sin(S.t * 4) * .15; it.g.rotation.y = Math.sin(S.t * 2.5) * .6; if (Math.abs(p.z) < 1.1 && Math.abs(p.x - S.x) < 1.2 && p.y - S.y < 2.6) { it.on = it.g.visible = false; if (it.k === 'undo') { S.undo = 1; pop('⌘Z', C.lime, 48); } else { S.mag = 9; pop(T.mag, C.orange, 44); } burst(p.x, 1.6, 0, 14); o.sfx.power(); } else if (p.z > 6) it.on = it.g.visible = false; });
    /* next rows */
    S.next -= m; if (S.next <= 0) { const l = row(-FAR); S.next = l + 14 + S.v * .55; }
    side.forEach(q => { const u = q.userData; q.position.z += m; if (u.spin) { q.rotation.y += u.spin * dt; q.position.y = u.by + Math.sin(S.t * 1.6 + u.by * 9) * .3; } if (q.position.z > 14) { q.position.z -= u.span; if (u.bill && imgs.length) { u.p.material.map = imgs[S.bank++ % imgs.length]; u.p.material.color.set('#ffffff'); u.p.material.needsUpdate = true; } } });
    const zn = Math.floor(S.dist / 320); if (zn !== S.zone) { S.zone = zn; pop(zn < 5 ? T.zone[zn] : T.zone[4], '#ffffff', 46); }
    const ln = S.t % .07 < dt; if (ln && !S.air) { const q = trail.find(a => a.t > .5); if (q) { q.t = 0; q.m.position.set(S.x + rnd(-.25, .25), S.y + .06, .9); } }
    const hd = G.score() + '|' + S.coins + S.undo; if (hd !== S.hud) { S.hud = hd; o.hud(G.score(), S.coins, S.undo); }
  };
  /* a careful autopilot for the demo */
  G.bot = () => {
    if (S.dead) return; const near = l => { let b = null; obs.forEach(q => { if (q.lane !== l) return; const z = q.g.position.z; if (z - q.len > .5 || z < -26) return; if (!b || z > b.g.position.z) b = q; }); return b; };
    const cost = l => { const q = near(l); if (!q) return 0; const z = -q.g.position.z; if (q.k === 'low' || q.k === 'high') return 3; if (q.k === 'ramp') return 1; if (S.y > 1.6 && q.k === 'train') return 0; return 60 - z; };
    const c = [0, 1, 2].map(cost); let best = S.lane; [S.lane - 1, S.lane + 1].forEach(l => { if (l >= 0 && l <= 2 && c[l] < c[best] - 4) best = l; }); if (S.lane !== 1 && c[S.lane] > 20 && c[1] >= c[S.lane] - 4 && c[2 - S.lane] < 10) best = 1; if (best !== S.lane && Math.abs(S.x - LX[S.lane]) < .3) go(best);
    const q = near(S.lane); if (q) { const t = -q.g.position.z / (S.v + q.v); if (q.k === 'low' && t < .3 && t > 0 && !S.air) jump(); if (q.k === 'high' && t < .22 && t > -.1 && S.slide <= 0) duck(); }
  };
  const cA = new Color(), cB = new Color();
  G.draw = (ctx, dt) => {
    const t = S.t, n = ZONE.length, z = ZONE[S.zone % n], k = 1 - Math.exp(-(dt || .016) * 1.6);
    cA.copy(scene.background).lerp(z[0], k); scene.background.copy(cA); scene.fog.color.copy(cA); cB.copy(ground.material.color).lerp(z[1], k); ground.material.color.copy(cB);
    bend.value = Math.sin(S.dist * .006) * .0011;
    for (let i = 0; i < 44; i++) { d.position.set(i % 2 ? 1.18 : -1.18, .015, 6 - Math.floor(i / 2) * 4.6 + (S.dist % 4.6)); d.rotation.set(0, 0, 0); d.scale.setScalar(1); d.updateMatrix(); dash.setMatrixAt(i, d.matrix); } dash.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < NC; i++) { const c = coins[i]; if (c) { d.position.set(c.x, c.y, c.z); d.rotation.set(0, t * 3 + c.z * .15, 0); d.scale.setScalar(1); } else { d.position.set(0, -50, 0); d.scale.setScalar(.001); } d.updateMatrix(); coinM.setMatrixAt(i, d.matrix); } coinM.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < NB; i++) { const b = bits[i]; if (b) { d.position.set(b.x, b.y, b.z); d.rotation.set(b.a, b.a * .7, 0); d.scale.setScalar(Math.min(1, b.t * 3)); } else { d.position.set(0, -50, 0); d.scale.setScalar(.001); } d.updateMatrix(); bitM.setMatrixAt(i, d.matrix); } bitM.instanceMatrix.needsUpdate = true;
    trail.forEach(q => { q.t += dt || .016; q.m.visible = q.t < .5; if (q.m.visible) { q.m.position.z += S.v * .3 * (dt || .016); q.m.scale.setScalar(1 - q.t * 1.6); } });
    me.visible = !(S.inv > 0 && Math.floor(S.inv * 14) % 2); me.position.set(S.x, S.y + Math.sin(t * 9) * .03 * !S.air, 0); const sl = cl(S.slide * 6);
    if (S.dead) { me.rotation.set(-(1.25 - S.dead) * 2.4, 0, .5 * (1.25 - S.dead)); board.rotation.set(0, (1.25 - S.dead) * 7, 0); board.position.y = .3 + (1.25 - S.dead) * 1.6; }
    else { me.rotation.set(0, -S.lean * .5, -S.lean); const f = 1 - S.flip; board.position.y = .3; board.rotation.set(0, 0, S.flip > 0 && S.air ? f * f * (3 - 2 * f) * Math.PI * 2 : 0); }
    body.scale.set(1 + sl * .12, 1 - sl * .5, 1 + sl * .12); body.rotation.x = -sl * .25; body.position.y = .32 + (S.air ? .16 : 0); const w = S.air ? 1 : 0; aL.rotation.z = -1 - w * .7 + Math.sin(t * 5) * .1; aR.rotation.z = 1 + w * .7 - Math.sin(t * 5) * .1; head.rotation.y = -.7 + S.lean * .6; torso.rotation.z = S.lean * .3;
    const gy = me.position.y; shade.position.set(S.x, Math.max(0, S.air ? (gy > TH && obs.some(q => q.k === 'train' && q.lane === S.lane && q.g.position.z > 0 && q.g.position.z - q.len < 0) ? TH : 0) : S.y) + .03, 0); shade.scale.setScalar(cl(1 - (gy - shade.position.y) * .16, .4, 1));
    const sh = S.shake * .35; cam.position.set(S.x * .62 + rnd(-sh, sh), 4.5 + S.y * .55 + rnd(-sh, sh), 7.1); cam.lookAt(S.x * .75, 1.25 + S.y * .5, -7); const fv = 56 + (S.v - 15) * .55; if (Math.abs(cam.fov - fv) > .1) { cam.fov = fv; cam.updateProjectionMatrix(); }
    gl.render(scene, cam); ctx.drawImage(canvas, 0, 0, 640, 480);
    ctx.textAlign = 'center'; pops.forEach(p => { const q = p.t / 1.1, s = p.t < .12 ? .6 + p.t * 3.4 : 1; ctx.globalAlpha = cl((1 - q) * 4); ctx.font = `800 ${p.z * s}px Spartan, "Arial Black", sans-serif`; ctx.lineJoin = 'round'; ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.strokeText(p.s, 320, 150 - q * 26); ctx.fillStyle = p.c; ctx.fillText(p.s, 320, 150 - q * 26); }); ctx.globalAlpha = 1;
    if (S.mag > 0) { ctx.fillStyle = C.ink; ctx.fillRect(240, 456, 160, 10); ctx.fillStyle = C.orange; ctx.fillRect(242, 458, 156 * S.mag / 9, 6); }
    ctx.textAlign = 'left';
  };
  G.state = () => S; G.obs = obs; G.info = gl.info; G.free = () => { gl.dispose(); gl.forceContextLoss(); };
  G.reset(); return G;
}
