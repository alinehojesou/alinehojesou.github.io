/* "Welcome to the future": scroll-driven 3D stage. Bundled into assets/js/future.js
   build: npx esbuild src/future.src.js --bundle --minify --format=iife --outfile=assets/js/future.js */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Color, Vector3, Shape, Path, ExtrudeGeometry, ShapeGeometry, PlaneGeometry, CircleGeometry,
  SphereGeometry, CylinderGeometry, CapsuleGeometry, MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, CanvasTexture,
  SRGBColorSpace, NeutralToneMapping, DirectionalLight, PMREMGenerator, DoubleSide, BackSide, BoxGeometry, NearestFilter, LinearFilter
} from 'three';

import { makeSurf } from './surf.src.js';
window.__surf = makeSurf;

const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
const seg = (v, a, b) => cl((v - a) / (b - a)), io = t => t * t * (3 - 2 * t), out = t => 1 - Math.pow(1 - t, 3);
const back = t => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
const INK = '#111111';

window.__future = function (H) {
  const { sec, A, cv, coarse } = H, $ = s => sec.querySelector(s);
  const stage = $('.arc-in'), track = $('.fx-track'), canvas = $('.fx-c'), scr = $('.arc-screen');
  const gl = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = 1.02; gl.setClearColor(0, 0);
  const scene = new Scene(), cam = new PerspectiveCamera(30, 1, .04, 60); cam.position.z = 12;

  /* studio: soft boxes with a little colour, so the plastic has something to reflect */
  (function () {
    const env = new Scene(); env.add(new Mesh(new SphereGeometry(20, 24, 16), new MeshBasicMaterial({ color: '#8d93a6', side: BackSide })));
    const box = (c, k, x, y, z, w, h) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k), side: DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
    box('#ffffff', 7, 0, 12, 3, 16, 5); box('#ffffff', 5, -11, 3, 7, 3, 12); box('#ffd0f0', 4, 12, 0, 5, 3, 12); box('#bfe0ff', 3, 0, -11, 6, 16, 4); box('#ffffff', 2.5, 4, 5, 13, 5, 1.2);
    const pm = new PMREMGenerator(gl); scene.environmentIntensity = .72; scene.environment = pm.fromScene(env, .03).texture; pm.dispose();
  })();
  const sun = new DirectionalLight('#ffffff', 1.6); sun.position.set(-4, 7, 9); scene.add(sun);

  const tex = (w, h, draw, near) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; if (near) t.magFilter = NearestFilter; return t; };
  const rr = (w, h, r, P = Shape) => { const s = new P(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
  const ext = (s, d, b, seg = 20) => new ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 6, curveSegments: seg });

  /* ---------- compact discs ---------- */
  const discMat = (color, icon, text) => new ShaderMaterial({
    transparent: true, side: DoubleSide,
    uniforms: { lab: { value: tex(512, 512, (x) => {
      x.translate(256, 256); x.fillStyle = color; x.beginPath(); x.arc(0, 0, 256, 0, 7); x.fill();
      if (icon) { [0, 1, 2].forEach(i => { x.save(); x.rotate(i * Math.PI * 2 / 3); const k = 100 / icon.length; H.px(x, icon, H.ICON_PAL, -icon[0].length * k / 2, 136, k); x.restore(); }); return; }
      x.fillStyle = INK; x.font = '800 36px Spartan, Arial Black, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      const s = (text + ' ✦ ').repeat(6), n = Math.floor(2 * Math.PI * 218 / 25), st = s.slice(0, Math.floor(n / (text.length + 3)) * (text.length + 3));
      for (let i = 0; i < st.length; i++) { x.save(); x.rotate(i / st.length * Math.PI * 2); x.fillText(st[i].toUpperCase(), 0, -218); x.restore(); }
    }) }, L1: { value: new Vector3(-.5, .7, .6).normalize() }, L2: { value: new Vector3(.8, -.2, .6).normalize() }, L3: { value: new Vector3(.1, .9, -.3).normalize() }, dim: { value: 1 } },
    vertexShader: 'varying vec2 u;varying vec3 n,t,v;void main(){u=uv*2.-1.;vec4 w=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);float l=max(length(u),.001);t=normalize(mat3(modelMatrix)*vec3(-u.y/l,u.x/l,0.));v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec2 u;varying vec3 n,t,v;uniform sampler2D lab;uniform vec3 L1,L2,L3;uniform float dim;
      vec3 hue(float y){return clamp(1.-pow(4.*(y-vec3(.75,.5,.25)),vec3(2.)),0.,1.);}
      vec3 dif(vec3 L){float d=abs(dot(L+v,cross(n,t)))*3.4;vec3 c=vec3(0.);for(int i=1;i<5;i++){float f=float(i);c+=hue(clamp(2.*d/f-1.,-1.,2.))/pow(f,.35);}return c;}
      float ani(vec3 L){vec3 h=normalize(L+v);float a=dot(h,t);return pow(max(0.,1.-a*a),46.);}
      void main(){float r=length(u);if(r>1.||r<.125)discard;vec3 N=faceforward(n,-v,n);float fr=pow(1.-abs(dot(N,v)),3.);
        float a=atan(u.y,u.x);vec3 base=mix(vec3(.42,.46,.56),vec3(.94,.96,1.),.5+.5*sin(a*2.+N.x*5.+N.y*3.));
        vec3 rb=.5+.5*cos(6.283*(r*.9+a*.159*2.+N.x*1.6-N.y*1.2+vec3(0.,.33,.67)));
        vec3 c=mix(base,rb,.42)+dif(L1)*.32+dif(L2)*.26+(ani(L1)+ani(L2)*.8+ani(L3)*.7)*vec3(.95);
        c*=.93+.07*sin(r*420.);float al=1.;
        if(r<.52){vec3 q=pow(texture2D(lab,vec2(u.x,u.y)/.52*.5+.5).rgb,vec3(1./2.2));c=q*(.96+.12*N.y)+(ani(L1)+ani(L2))*.16+fr*.3;}
        if(r>.5&&r<.525)c=vec3(.97);
        if(r<.24){c=mix(vec3(.8,.88,1.),vec3(1.),ani(L1)+fr);al=.16+.6*ani(L1)+.3*fr;if(r<.142||r>.232){al=.96;c=vec3(.95,.97,1.);}}
        if(r>.975){c=vec3(.9,.95,1.);al=.85;}
        float w=fwidth(r)*1.2;al*=smoothstep(1.,1.-w,r)*smoothstep(.125,.125+w,r);
        gl_FragColor=vec4(pow(min(c*dim,vec3(1.)),vec3(1.)),al);}`
  });
  const discGeo = new CircleGeometry(1, 96);
  const hero = new Mesh(discGeo, discMat('#e2e800', null, 'aline.2000')); scene.add(hero);
  const discs = H.ORDER.map(id => { const g = new Mesh(discGeo, discMat(H.DISC_C[id], H.ICONS[id], H.T.g[id][0])); g.userData = { id, hot: 0, spin: 0, y: 0 }; g.visible = false; scene.add(g); return g; });

  /* ---------- the console ---------- */
  const LOOK = { base: ['#ff5a1f', '#e2e800', '#0a74ff'], surf: ['#ffb1ea', '#1479ff', '#e2e800'], focus: ['#fffaf0', '#ff5a1f', '#e2e800'], maze: ['#ff5a1f', '#ffb1ea', '#0a74ff'], run: ['#0a74ff', '#e2e800', '#e2e800'], mem: ['#e2e800', '#ff5a1f', '#ff5a1f'], snake: ['#ffb1ea', '#0a74ff', '#0a74ff'], cards: ['#ffb1ea', '#1479ff', '#e2e800'] };
  const phys = o => new MeshPhysicalMaterial(Object.assign({ roughness: .22, clearcoat: 1, clearcoatRoughness: .08 }, o));
  const M = {
    back: phys({ color: '#ff5a1f' }), front: phys({ color: '#ff5a1f', transparent: true, opacity: .7, roughness: .12, side: DoubleSide, depthWrite: true }),
    ink: phys({ color: '#15151a', roughness: .3 }), a1: phys({ color: '#e2e800', roughness: .16 }), a2: phys({ color: '#1479ff', roughness: .16 }),
    chrome: new MeshStandardMaterial({ color: '#f2f4fa', metalness: 1, roughness: .12 }), hole: new MeshBasicMaterial({ color: '#141418' })
  };
  const screenT = new CanvasTexture(cv); screenT.colorSpace = SRGBColorSpace; screenT.minFilter = LinearFilter; screenT.generateMipmaps = false;
  const screenM = new ShaderMaterial({ uniforms: { m: { value: screenT }, on: { value: 1 }, z: { value: 0 }, t: { value: 0 } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;uniform sampler2D m;uniform float on,z,t;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      void main(){vec2 q=u;float y=abs(q.y-.5)*2.;q.x+=z*.09*sin(q.y*40.+t*60.);vec3 c=texture2D(m,q).rgb;
        c=pow(c,vec3(1./2.2));
        c*=.93+.07*sin(u.y*480.*3.1416);float nz=h(floor(u*vec2(160.,120.))+floor(t*30.));c=mix(c,vec3(nz),z*.75);
        float o=smoothstep(on,on-.02,y);c=mix(vec3(1.)*step(y,on+.03)*step(.001,on)*(1.-on),c,o*step(.02,on));
        vec2 e=u*(1.-u);c*=.72+.28*pow(min(1.,e.x*e.y*42.),.4);gl_FragColor=vec4(c,1.);}` });

  let dev, parts, keys, port, S;
  const label = (txt, w, h, col, px, font) => new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex(Math.round(w * 160), Math.round(h * 160), (x, W, Hh) => { x.fillStyle = col; x.font = font || '800 ' + px + 'px Spartan, Arial Black, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, W / 2, Hh / 2 + px * .06); }) }));
  const top_ = m => { m.renderOrder = 5; return m; };
  function build(p) {
    if (dev) { scene.remove(dev); dev.traverse(o => o.geometry && o.geometry.dispose()); }
    port = p; dev = new Group(); parts = []; keys = {};
    S = p ? { w: 5.2, h: 8.2, r: .55, sw: 4.12, sx: 0, sy: 1.95, dx: -1.35, dy: -1.55, ax: 1.72, ay: -1.18, bx: .72, by: -1.78, sel: [-.62, -3.18], sta: [.62, -3.18] }
      : { w: 9.6, h: 4.9, r: .62, sw: 4.5, sx: 0, sy: .02, dx: -3.52, dy: .5, ax: 4.02, ay: .82, bx: 3.12, by: .2, sel: [-3.52, -1.2], sta: [3.52, -1.2] };
    S.sh = S.sw * .75; const bw = S.sw + .5, bh = S.sh + .62, by = S.sy - .06;
    const add = (o, z, ex, d, x = 0, y = 0) => { const g = new Group(); g.add(o); g.position.set(x, y, z); g.userData = { h: g.position.clone(), ex, d }; dev.add(g); parts.push(g); return g; };
    const back = new Mesh(ext(rr(S.w - .2, S.h - .2, S.r - .1), .42, .1), M.back); add(back, -.72, [0, 0, -3.3, 0, 0, 0], 0);
    const board = new Mesh(new ShapeGeometry(rr(S.w - .45, S.h - .45, S.r - .22)), new MeshStandardMaterial({ roughness: .5, map: tex(1024, Math.round(1024 * S.h / S.w), (x, w, h) => {
      x.fillStyle = '#1b2f9c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7fb4ff'; x.lineWidth = 4; x.lineJoin = 'round'; let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 70; i++) { let a = R() * w, b = R() * h; x.beginPath(); x.moveTo(a, b); for (let k = 0; k < 3; k++) { const l = 40 + R() * 130, d = Math.floor(R() * 8) * Math.PI / 4; a += Math.cos(d) * l; b += Math.sin(d) * l; x.lineTo(a, b); } x.stroke(); x.beginPath(); x.arc(a, b, 8, 0, 7); x.fillStyle = '#e2e800'; x.fill(); }
      for (let i = 0; i < 16; i++) { const a = R() * w, b = R() * h, q = 34 + R() * 60; x.fillStyle = i % 3 ? '#101018' : '#ffffff'; x.fillRect(a, b, q, q * .66); for (let k = 0; k < 5; k++) { x.fillStyle = '#cfd6e6'; x.fillRect(a + 4 + k * q / 5, b - 8, 5, 8); x.fillRect(a + 4 + k * q / 5, b + q * .66, 5, 8); } }
    }) })); const uv = board.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / S.w + .5, uv.getY(i) / S.h + .5); add(board, -.16, [0, 0, -1.5, 0, 0, 0], .06);
    const fs = rr(S.w - .2, S.h - .2, S.r - .1), ho = rr(bw - .06, bh - .06, .34, Path); ho.curves.forEach(c => { ['v1', 'v2'].forEach(k => c[k] && (c[k].y += by)); if (c.aY != null) c.aY += by; }); ho.currentPoint.y += by; fs.holes.push(ho);
    const front = new Mesh(ext(fs, .2, .1), M.front); front.renderOrder = 2; add(front, .02, [0, 0, 1, 0, 0, 0], .16);
    const bz = new Group(), bb = new Mesh(ext(rr(bw - .14, bh - .14, .3), .24, .05), M.ink); bz.add(bb);
    const ln = label('aline.2000', 1.5, .26, '#ffffff', 26); ln.position.set(0, -bh / 2 + .2, .3); bz.add(ln);
    [0, 1, 2].forEach(i => { const m = new Mesh(new SphereGeometry(.05, 16, 12), phys({ color: ['#e2e800', '#ffb1ea', '#6fc3ff'][i], emissive: ['#e2e800', '#ffb1ea', '#6fc3ff'][i], emissiveIntensity: .5 })); m.position.set(bw / 2 - .72 + i * .17, -bh / 2 + .21, .3); bz.add(m); });
    add(bz, .04, [0, 0, 3.1, 0, 0, 0], .22, S.sx, by);
    const sg = new Group(), sm = new Mesh(new PlaneGeometry(S.sw, S.sh), screenM); sg.add(sm); S.mesh = sm;
    const glass = new Mesh(new PlaneGeometry(S.sw + .1, S.sh + .1), phys({ color: '#ffffff', transparent: true, opacity: .07, roughness: .05, depthWrite: false })); glass.position.z = .015; glass.renderOrder = 3; sg.add(glass);
    add(sg, .345, [0, 0, 5, 0, 0, 0], .28, S.sx, S.sy);
    /* d-pad */
    const c = .27, l = .82, cr = new Shape(); [[-c, l], [c, l], [c, c], [l, c], [l, -c], [c, -c], [c, -l], [-c, -l], [-c, -c], [-l, -c], [-l, c], [-c, c]].forEach((q, i) => i ? cr.lineTo(q[0], q[1]) : cr.moveTo(q[0], q[1])); cr.closePath();
    const dp = new Group(), dm = new Mesh(ext(cr, .16, .07), M.a1); dp.add(new Mesh(new CylinderGeometry(1.08, 1.08, .1, 48).rotateX(Math.PI / 2), M.ink)); dm.position.z = .1; dp.add(dm);
    [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2, tr = new Shape(); tr.moveTo(0, .12); tr.lineTo(.12, -.07); tr.lineTo(-.12, -.07); const m = new Mesh(new ShapeGeometry(tr), M.hole); m.position.set(-Math.sin(a) * .58, Math.cos(a) * .58, .235); m.rotation.z = a; dm.add(m); });
    add(dp, .33, [0, 0, 3.6, 0, 0, 1.57], .34, S.dx, S.dy); S.dm = dm;
    ['up', 'left', 'down', 'right'].forEach((k, i) => { const a = i * Math.PI / 2; keys[k] = { x: S.dx - Math.sin(a) * .56, y: S.dy + Math.cos(a) * .56, r: .34, tilt: [[-.16, 0], [0, -.16], [.16, 0], [0, .16]][i] }; });
    /* A, B */
    [['a', S.ax, S.ay, M.a2, [0, 0, 4.4, 0, 0, -1.2]], ['b', S.bx, S.by, M.a1, [0, 0, 3.5, 0, 0, 1.2]]].forEach((q, i) => {
      const g = new Group(); g.add(new Mesh(new CylinderGeometry(.56, .56, .1, 48).rotateX(Math.PI / 2), M.ink)); const b = new Mesh(new SphereGeometry(.45, 40, 24), q[3]); b.scale.z = .52; b.position.z = .1; g.add(b);
      const t = top_(label(q[0].toUpperCase(), .5, .5, INK, 44)); t.position.z = .345; g.add(t); add(g, .33, q[4], .4 + i * .05, q[1], q[2]); keys[q[0]] = { x: q[1], y: q[2], r: .52, m: [b, t], z: [.1, .345] };
    });
    [['select', S.sel], ['start', S.sta]].forEach((q, i) => { const g = new Group(), m = new Mesh(new CapsuleGeometry(.12, .5, 8, 20).rotateZ(Math.PI / 2 - .3), M.chrome); m.position.z = .06; g.add(m); const t = top_(label(H.T[i ? 'start' : 'sel'], .9, .26, INK, 24)); t.position.set(0, -.36, .05); g.add(t); add(g, .34, [0, -.4, 2.6, 0, 0, i ? 1.5 : -1.5], .46, q[1][0], q[1][1]); keys[q[0]] = { x: q[1][0], y: q[1][1], r: .42, m: [m], z: [.06] }; });
    const sp = new Group(); for (let i = 0; i < 12; i++) { const m = new Mesh(new CircleGeometry(.055, 16), M.hole); m.position.set((i % 4) * .2 - .3, Math.floor(i / 4) * -.2, 0); sp.add(m); }
    add(sp, .335, [0, 0, 1, 0, 0, 0], .16, p ? 1.75 : 3.52, p ? -2.9 : 1.92 - .05); if (!p) sp.scale.setScalar(.8);
    /* disc slot */
    const sl = new Mesh(new BoxGeometry(p ? 2.6 : 3.6, .06, .16), M.hole); add(sl, -.07, [0, 0, -3.3, 0, 0, 0], 0, 0, S.h / 2 + .005);
    dev.rotation.order = 'YXZ'; scene.add(dev);
  }

  /* ---------- layout ---------- */
  let W = 1, Hh = 1, VW = 1, VH = 1, tall = false;
  function size() {
    const r = stage.getBoundingClientRect(); W = Math.max(1, stage.clientWidth); Hh = Math.max(1, stage.clientHeight);
    gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, W < 700 ? 1.8 : 1.6)); gl.setSize(W, Hh, false);
    cam.aspect = W / Hh; cam.updateProjectionMatrix(); VH = 2 * 12 * Math.tan(Math.PI / 12); VW = VH * cam.aspect; tall = cam.aspect < .85;
    if (!dev || port !== tall) build(tall); fit();
  }
  const bg0 = $('.fx-blue'), bgs = $('.fx-pick'), name = $('.fx-name'), ttl = $('.arc-head'), lines = [...sec.querySelectorAll('.fx-line')].map(l => [l, [...l.querySelectorAll('i')]]);
  const btns = [...sec.querySelectorAll('.arc-machine [data-k]')], dBtn = [...sec.querySelectorAll('.disc')], v3 = new Vector3();
  function fit() { name.style.fontSize = '100px'; const w = name.firstChild ? name.firstChild.offsetWidth : 500; name.style.fontSize = tall ? '' : Math.min(W * .93 / w * 100, Hh * .235) + 'px'; }
  const proj = (o, x, y, z) => { v3.set(x, y, z).applyMatrix4(o.matrixWorld).project(cam); return [(v3.x * .5 + .5) * W, (.5 - v3.y * .5) * Hh]; };

  /* ---------- state ---------- */
  let p = -.2, playT = 0, playing = false, pick = null, floodOn = false, mx = 0, my = 0, rx = 0, ry = 0, zap = 0, ins = null, last = 0, raf = 0, vis = false, ready = false, pressed = {}, inDisc = null, spin = 0, uiOn = null, skip = 0;
  const colNow = { b: new Color('#ff5a1f'), a1: new Color('#e2e800'), a2: new Color('#1479ff') };

  function flood(id) {
    const c = H.DISC_C[id], o = discs[H.ORDER.indexOf(id)], q = proj(o, 0, 0, 0).map((v, i) => isFinite(v) ? v : [W / 2, Hh][i]), d = document.createElement('div'); d.style.background = c; bgs.appendChild(d);
    const at = q[0] + 'px ' + q[1] + 'px', old = [...bgs.children].slice(0, -1);
    const an = d.animate([{ clipPath: 'circle(0 at ' + at + ')' }, { clipPath: 'circle(' + Math.hypot(W, Hh) + 'px at ' + at + ')' }], { duration: 900, easing: 'cubic-bezier(.6,0,.2,1)' });
    an.onfinish = () => old.forEach(e => e.remove()); while (bgs.children.length > 4) bgs.firstChild.remove();
  }
  function setPick(id) {
    if (pick === id) return; pick = id; zap = 1; const g = H.T.g[id];
    name.innerHTML = '<span>' + g[0].split(' ').map(w => '<b>' + [...w].map((c, i) => '<i style="--i:' + i + '">' + c + '</i>').join('') + '</b>').join(' ') + '</span>'; fit();
    $('.fx-desc').textContent = g[1]; $('.fx-rec').textContent = H.rec(id); if (floodOn) flood(id);
  }

  function frame(now) {
    raf = 0; if (!vis || document.hidden) { last = 0; return; }
    const dt = last ? Math.min(.12, (now - last) / 1000) : .016; last = now; const t = now / 1000;
    const r = track.getBoundingClientRect(), tgt = -r.top / Math.max(1, r.height - innerHeight);
    p = Math.abs(tgt - p) > .5 ? tgt : p + (tgt - p) * (1 - Math.exp(-dt * 9)); rx += (my - rx) * (1 - Math.exp(-dt * 5)); ry += (mx - ry) * (1 - Math.exp(-dt * 5));

    /* 1: words in the dark */
    lines.forEach((L, i) => { const a = [-.09, .12, .27][i], b = [.1, .25, .375][i], on = p > a - .02 && p < b + .02; L[0].style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
      const n = L[1].length; L[1].forEach((w, k) => { const q = out(seg(p, a + k / n * .075, a + k / n * .075 + .035)), o = seg(p, b - .025 + k / n * .012, b + k / n * .012); w.style.opacity = q * (1 - o); w.style.transform = 'translate3d(0,' + ((1 - q) * 70 - o * 46) + '%,0) rotate(' + (1 - q) * 5 + 'deg)'; }); });

    /* 2: the disc, then through its hole */
    const K = [[-.12, .62, -.62, -9, 1.2, 2.6], [.03, .3, -.2, -3, .9, .9], [.11, .3, .2, -.5, -.5, -.9], [.17, -.3, .2, -.4, .6, .75], [.25, -.3, .1, .4, .5, .6], [.33, .24, .16, 1, -.55, -.7], [.4, 0, 0, 3, 0, 0]];
    hero.visible = p < .555; const thr = seg(p, .4, .55);
    if (hero.visible) {
      let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], q = io(seg(p, a[0], b[0])), m = k => mix(a[k], b[k], q); spin += dt * (.5 + 1.8 * (1 - thr));
      hero.scale.setScalar(tall ? .95 : 1.2); let z = m(3); if (thr > 0) z = 12 - 9 * Math.pow(.2 / 9, thr);
      hero.position.set(m(1) * VW * (tall ? .75 : 1), m(2) * VH, z); hero.rotation.set(m(4) + rx * .12 * (1 - thr) + Math.sin(t * .7) * .06 * (p < .38), m(5) + ry * .16 * (1 - thr), 0); hero.rotateZ(spin);
      hero.material.uniforms.dim.value = .35 + .65 * seg(p, -.1, .04);
    }
    const hr = thr <= 0 ? 0 : .125 * hero.scale.x / ((12 - hero.position.z) * 2 * Math.tan(Math.PI / 12)) * Hh * io(seg(thr, 0, .12)), full = p >= .55, cp = full ? 'none' : 'circle(' + hr.toFixed(1) + 'px at 50% 50%)';
    if (bg0._c !== cp) { bg0._c = cp; bg0.style.clipPath = cp; bg0.style.visibility = hr || full ? 'visible' : 'hidden'; }

    /* 3: the title and the assembly */
    const go = seg(p, .76, .84); ttl.style.visibility = (hr || full) && go < 1 ? 'visible' : 'hidden'; ttl.style.clipPath = cp;
    ttl.style.setProperty('--s', mix(.55, 1, out(seg(p, .43, .6)))); ttl.style.setProperty('--o', 1 - go); ttl.style.setProperty('--y', -go * 22 + 'vh');
    playT += ((playing && p > .88 ? 1 : 0) - playT) * (1 - Math.exp(-dt * 6)); if (Math.abs((playing ? 1 : 0) - playT) < .002) playT = playing && p > .88 ? 1 : 0;
    const as = seg(p, .5, .83), fin = io(seg(p, .76, .88)), pt = io(playT);
    dev.visible = p > .48;
    if (dev.visible) {
      const fh = tall ? .47 : .5, fs = Math.min(fh * VH / S.h, (tall ? .8 : .62) * VW / S.w), ps = Math.min((tall ? .97 : .95) * VW / S.w, (tall ? .8 : .8) * VH / S.h), js = Math.min(.5 * VH / S.h, .56 * VW / S.w);
      const sc = mix(mix(js, fs, fin), ps, pt); dev.scale.setScalar(sc);
      dev.position.set(0, mix(mix(mix(-VH * 1.1, -.12 * VH, out(seg(as, 0, .5))), (tall ? .0 : .035) * VH, fin), (tall ? .02 : -.025) * VH, pt) + Math.sin(t * 1.3) * .05 * fin * (1 - pt), mix(-1.5, 0, as));
      const calm = (1 - pt); dev.rotation.set(mix(.42, 0, io(seg(as, .42, 1))) + (rx * .16 - .06 * fin) * calm, mix(mix(-1.5, -.92, out(seg(as, 0, .45))), 0, io(seg(as, .42, 1))) + ry * .3 * calm + Math.sin(t * .6) * .05 * fin * calm, mix(.16, 0, io(seg(as, .42, 1))));
      parts.forEach(g => { const u = g.userData, q = 1 - back(seg(as, .36 + u.d * .5, .7 + u.d * .5)); g.position.set(u.h.x + u.ex[0] * q, u.h.y + u.ex[1] * q, u.h.z + u.ex[2] * q); g.rotation.set(u.ex[3] * q, u.ex[4] * q, u.ex[5] * q); });
      const lk = LOOK[floodOn && pick ? pick : 'base'], kk = 1 - Math.exp(-dt * 6); colNow.b.lerp(new Color(lk[0]), kk); colNow.a1.lerp(new Color(lk[1]), kk); colNow.a2.lerp(new Color(lk[2]), kk);
      M.back.color.copy(colNow.b); M.front.color.copy(colNow.b); M.a1.color.copy(colNow.a1); M.a2.color.copy(colNow.a2);
      zap = Math.max(0, zap - dt * 3.4); screenM.uniforms.z.value = zap; screenM.uniforms.t.value = t % 60; screenM.uniforms.on.value = out(seg(as, .84, .99)); if (as > .8 && pt < .999) screenT.needsUpdate = true;
      /* buttons */
      let tx = 0, ty = 0; for (const k in keys) { const q = keys[k], d = q.v = (q.v || 0) + ((pressed[k] ? 1 : 0) - (q.v || 0)) * .45; if (q.m) q.m.forEach((m, i) => m.position.z = q.z[i] - d * .12); if (q.tilt) { tx += q.tilt[0] * d; ty += q.tilt[1] * d; } } S.dm.rotation.set(tx, ty, 0);
    }

    /* 4: the discs */
    const fl = p > .885; if (fl !== floodOn) { floodOn = fl; if (fl && pick) flood(pick); else [...bgs.children].forEach(d => { d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350 }).onfinish = () => d.remove(); }); }
    const N = discs.length, mid = (N - 1) / 2, R = tall ? VW * .4 / N : Math.min(VH * .092, VW * .065), gap = tall ? VW * .925 / N : Math.min(R * 2.6, VW * .86 / N), ry0 = -VH * (tall ? .335 : .33);
    discs.forEach((d, i) => { const u = d.userData, inQ = back(seg(p, .82 + i * .012, .9 + i * .012)), sel = pick === u.id && !playing; d.visible = p > .8; if (!d.visible) return;
      u.hot += ((sel ? 1 : 0) - u.hot) * (1 - Math.exp(-dt * 9)); u.spin += dt * (.35 + u.hot * 2.4) * (inDisc === u.id ? 6 : 1);
      let x = (i - mid) * gap, y = mix(-VH * .8, ry0 + u.hot * R * .28, inQ) + Math.sin(t * 1.4 + i) * R * .05 - pt * VH * .45, z = .6 + u.hot * .3, s = R * (1 + u.hot * .16), ax = -.5 + u.hot * .32, ay = (i - mid) * .1;
      if (ins && ins.id === u.id) {
        ins.t += dt / 1.05; const q = cl(ins.t), top = dev.position.y + S.h / 2 * dev.scale.y, bz = -.07 * dev.scale.z, s1 = dev.scale.x * (tall ? 1.15 : 1.5), a = io(seg(q, 0, .56)), b = seg(q, .62, 1), hv = Math.sin(a * Math.PI);
        x = mix(ins.x, 0, a) + hv * (i < mid + .1 ? -1 : 1) * VW * .13; z = mix(.6, bz, a) + hv * 2.6; s = mix(s, s1, a); y = mix(ins.y, top + s1 * 1.06, a) - b * b * s1 * 1.32; ax = mix(-.2, 0, a) - hv * 1.1; ay = hv * 1.4; u.spin += dt * 7;
        if (q >= 1) { const cb = ins.cb; inDisc = u.id; ins = null; zap = 1; dev.userData.k = 1; cb(); }
      } else if (inDisc === u.id) { const s1 = dev.scale.x * (tall ? 1.15 : 1.5); x = 0; z = -.07 * dev.scale.z; s = s1; y = dev.position.y + S.h / 2 * dev.scale.y + s1 * 1.06 - s1 * 1.32; ax = 0; ay = 0; }
      d.position.set(x, y, z); d.scale.setScalar(s); d.rotation.set(ax, ay, 0); d.rotateZ(-u.spin); });
    if (dev.userData.k > 0) { dev.userData.k = Math.max(0, dev.userData.k - dt * 2.6); const k = dev.userData.k; dev.position.y -= Math.sin((1 - k) * Math.PI * 2.5) * k * .13; }

    /* while playing the DOM screen is on top, so the scene around it can run at half rate */
    if (!(playing && pt > .985 && zap <= 0) || (skip = (skip + 1) % (window.__soft ? 12 : 2)) === 0) gl.render(scene, cam);

    /* DOM laid over the 3D: screen, buttons, discs */
    const ui = p > .9; if (ui !== uiOn) { uiOn = ui; sec.classList.toggle('fx-ui', ui); if (!ui && playing) H.pause(); }
    ready = p > .88;
    if (ready) {
      const a = proj(S.mesh, -S.sw / 2, S.sh / 2, 0), b = proj(S.mesh, S.sw / 2, -S.sh / 2, 0); css(scr, a[0], a[1], b[0] - a[0], b[1] - a[1]);
      sec.classList.toggle('fx-live', playing && pt > .985);
      btns.forEach(e => { const q = keys[e.getAttribute('data-k')], c = proj(dev, q.x, q.y, .5), f = proj(dev, q.x + q.r, q.y, .5), w = Math.max(f[0] - c[0], coarse ? 21 : 12); css(e, c[0] - w, c[1] - w, w * 2, w * 2); });
      if (!playing) dBtn.forEach((e, i) => { const c = proj(discs[i], 0, 0, 0), w = R / VH * Hh * 1.14; css(e, c[0] - Math.max(w, gap / VH * Hh * .5), c[1] - w, Math.max(w * 2, gap / VH * Hh), w * 2 + (tall ? 14 : 12)); });
    }
    raf = requestAnimationFrame(frame);
  }
  function css(e, x, y, w, h) { const s = x.toFixed(1) + 'px,' + y.toFixed(1) + 'px', k = s + w.toFixed(1); if (e._k === k) return; e._k = k; e.style.transform = 'translate(' + s + ')'; e.style.width = w.toFixed(1) + 'px'; e.style.height = h.toFixed(1) + 'px'; }
  const kick = () => { if (!raf && vis && !document.hidden) raf = requestAnimationFrame(frame); };

  new IntersectionObserver(e => { vis = e[0].isIntersecting; A.vis = vis; kick(); if (vis) H.kick(); }, { rootMargin: '10% 0px' }).observe(track);
  document.addEventListener('visibilitychange', kick); addEventListener('resize', size); new ResizeObserver(size).observe(stage);
  if (!coarse) stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); mx = ((e.clientX - r.left) / W - .5) * 2; my = ((e.clientY - r.top) / Hh - .5) * 2; });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); H.fail(); });
  size(); (document.fonts && document.fonts.ready ? document.fonts.load('800 40px Spartan').catch(() => 0) : Promise.resolve()).then(() => { build(tall); fit(); });
  sec.classList.add('fx-on');
  return {
    pick: setPick, btn(k, d) { pressed[k] = d; }, ready: () => ready, busy: () => !!ins,
    insert(id, cb) { if (ins) return; sec.classList.add('fx-ins'); const go = () => { setPick(id); const d = discs[H.ORDER.indexOf(id)]; ins = { id, t: 0, cb, x: d.position.x, y: d.position.y }; }; if (inDisc) { inDisc = null; playing = false; setTimeout(go, 250); } else go(); },
    play() { playing = true; sec.classList.remove('fx-ins'); sec.classList.add('fx-play'); }, exit() { playing = false; inDisc = null; sec.classList.remove('fx-play', 'fx-live'); if (pick) $('.fx-rec').textContent = H.rec(pick); },
    end() { const r = track.getBoundingClientRect(); scrollTo({ top: scrollY + r.bottom - innerHeight, behavior: 'smooth' }); }, get p() { return p; }
  };
};
