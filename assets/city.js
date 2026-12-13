/* StartUppers night city — Three.js r128, orthographic isometric camera.
   The story script sets City.pos (float step index); everything here derives from it. */
window.City = { ok: false, pos: 0, local: 0 };
{
const T = window.THREE, C = window.City;
const canvas = document.getElementById('city');
let R = null;
try { if (T) R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { R = null; }
if (R) {
C.ok = true;
const mobile = matchMedia('(max-width:720px)').matches;
R.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.6 : 2));
R.setClearColor(0x000000, 0);
const scene = new T.Scene();
const cam = new T.OrthographicCamera(-1, 1, 1, -1, -400, 400);
scene.add(new T.AmbientLight(0x7c8db5, 0.75));
const sun = new T.DirectionalLight(0xc9d6ff, 0.55); sun.position.set(-30, 60, 20); scene.add(sun);

/* ---------- helpers ---------- */
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const col = h => new T.Color(h);
const B = 8;                       // block pitch
const at = (bx, bz) => [bx * B, bz * B];
const key = (bx, bz) => bx + ',' + bz;
function tex(draw, w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new T.CanvasTexture(c); t.anisotropy = 4;
  t.redraw = (...a) => { const g = c.getContext('2d'); g.clearRect(0, 0, w, h); draw(g, w, h, ...a); t.needsUpdate = true; };
  t.redraw(); return t;
}
function glowTex(rgb) {
  return tex((g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(.25, `rgba(${rgb},.45)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, w, h); }, 64, 64);
}
const GOLD = glowTex('243,205,140'), RED = glowTex('255,110,90'), WHITE = glowTex('255,244,225');
function sprite(t, s, o = 1) { const m = new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: o }); const sp = new T.Sprite(m); sp.scale.set(s, s, 1); return sp; }

/* ---------- building shader ---------- */
function bmat() {
  return new T.ShaderMaterial({
    uniforms: {
      uLit: { value: 0 }, uDen: { value: .45 },
      uWall: { value: col('#121a2e') }, uWall2: { value: col('#1c2843') }, uRoof: { value: col('#1b2540') },
      uEdge: { value: col('#3a4a70') }, uWin: { value: col('#f2c27a') }, uOff: { value: col('#0c1322') }
    },
    vertexShader: `
      attribute float aSeed; attribute float aGroup; attribute vec3 aScale;
      uniform float uLit;
      varying vec3 vL; varying vec3 vS; varying vec3 vN; varying float vSeed; varying float vOn;
      void main(){
        vL = position; vS = aScale; vN = normal; vSeed = aSeed;
        vOn = step(aGroup, uLit);
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position,1.0);
      }`,
    fragmentShader: `
      uniform vec3 uWall,uWall2,uRoof,uEdge,uWin,uOff; uniform float uDen;
      varying vec3 vL; varying vec3 vS; varying vec3 vN; varying float vSeed; varying float vOn;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      void main(){
        vec3 c;
        if (vN.y > 0.5) {
          float ex = (0.5-abs(vL.x))*vS.x, ez = (0.5-abs(vL.z))*vS.z;
          c = mix(uRoof, uEdge, 1.0 - step(0.08, min(ex, ez)));
        } else if (vN.y < -0.5) { c = uWall; }
        else {
          float xf = step(0.5, abs(vN.x));
          float w = mix(vS.x, vS.z, xf);
          float u = mix(vL.x, vL.z, xf) * w + w*0.5;
          float H = vS.y, y = vL.y * H;
          c = mix(uWall, uWall2, clamp(y/16.0, 0.0, 1.0)) * mix(1.0, 0.82, xf);
          float cw = 0.62, ch = 0.8;
          float cols = floor((w-0.35)/cw), rows = floor((H-0.8)/ch);
          float off = (w - cols*cw)*0.5;
          vec2 g = vec2((u-off)/cw, (y-0.5)/ch);
          if (g.x > 0.0 && g.x < cols && g.y > 0.0 && g.y < rows) {
            vec2 cell = floor(g), f = fract(g);
            float inW = step(0.2,f.x)*step(f.x,0.8)*step(0.22,f.y)*step(f.y,0.78);
            float h = hash(cell + vSeed*31.7 + xf*7.0);
            float on = step(h, uDen) * vOn;
            vec3 wc = mix(uOff, uWin*(0.7+0.55*hash(cell+3.1+xf)), on);
            c = mix(c, wc, inW);
          }
          float e = 1.0 - step(0.06, min(min(u, w-u), min(y, H-y)));
          c = mix(c, uEdge, e*0.85);
        }
        gl_FragColor = vec4(c, 1.0);
      }`
  });
}
const boxGeo = new T.BoxGeometry(1, 1, 1); boxGeo.translate(0, .5, 0);
function instanced(list, mat) {
  const g = boxGeo.clone(), n = list.length;
  const s = new Float32Array(n), gr = new Float32Array(n), sc = new Float32Array(n * 3);
  const m = new T.InstancedMesh(g, mat, n), o = new T.Object3D();
  list.forEach((b, i) => {
    o.position.set(b.x, 0, b.z); o.scale.set(b.w, b.h, b.d); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
    s[i] = b.seed; gr[i] = b.group; sc.set([b.w, b.h, b.d], i * 3);
  });
  g.setAttribute('aSeed', new T.InstancedBufferAttribute(s, 1));
  g.setAttribute('aGroup', new T.InstancedBufferAttribute(gr, 1));
  g.setAttribute('aScale', new T.InstancedBufferAttribute(sc, 3));
  m.frustumCulled = false;
  return m;
}

/* ---------- layout ---------- */
const N = 5;
const SPECIAL = { '0,0': 'tower', '1,1': 'plot', '0,2': 'stage', '3,-2': 'bazaar', '-4,3': 'tv', '-3,-2': 'sardor' };
const blockTop = {};
const city = [];
for (let bx = -N; bx <= N; bx++) for (let bz = -N; bz <= N; bz++) {
  const k = key(bx, bz), [cx, cz] = at(bx, bz), d = Math.hypot(cx, cz);
  if (SPECIAL[k]) continue;
  if (rnd() < .07 && d > 12) { blockTop[k] = .5; continue; }         // little park
  const front = bx >= 1 && bz >= 1 && bx <= 4 && bz <= 4 && bx + bz <= 6;   // between the camera and the plot
  const tall = front ? .3 : Math.max(.35, 1.35 - d / 52);
  const lots = rnd() < .35 ? [[0, 0, 5.6, 5.6]] : rnd() < .5 ? [[-1.45, 0, 2.6, 5.6], [1.45, 0, 2.6, 5.6]] : [[-1.45, -1.45, 2.6, 2.6], [1.45, -1.45, 2.6, 2.6], [-1.45, 1.45, 2.6, 2.6], [1.45, 1.45, 2.6, 2.6]];
  let top = 0;
  lots.forEach(([ox, oz, w, dd]) => {
    const h = Math.max(1.6, (2 + rnd() * 7 + (!front && rnd() < .12 ? 7 : 0)) * tall);
    const ww = w - rnd() * .5, de = dd - rnd() * .5;
    city.push({ x: cx + ox, z: cz + oz, w: ww, h, d: de, seed: rnd() * 10, group: Math.min(1, d / 46) * .9 + rnd() * .1 });
    top = Math.max(top, h);
  });
  blockTop[k] = top;
}
// Sardor's tower: one lit window on its +z facade
const SAR = { x: -24, z: -16, w: 4.2, h: 9.6, d: 4.2 };
city.push({ ...SAR, seed: 3.3, group: .52 });
blockTop['-3,-2'] = SAR.h;
const cityMat = bmat();
scene.add(instanced(city, cityMat));

/* ground with roads */
const ground = new T.Mesh(new T.PlaneGeometry(140, 140), new T.ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { uRoad: { value: col('#080d19') }, uBlock: { value: col('#0d1528') }, uWalk: { value: col('#141e36') }, uDash: { value: col('#6d5a38') } },
  vertexShader: `varying vec2 p; void main(){ vec4 w = modelMatrix*vec4(position,1.0); p = w.xz; gl_Position = projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `uniform vec3 uRoad,uBlock,uWalk,uDash; varying vec2 p;
    void main(){
      vec2 m = mod(p + 4.0, 8.0);
      vec2 d = min(m, 8.0 - m);
      float road = step(min(d.x, d.y), 1.0);
      float walk = step(min(d.x, d.y), 1.35) * (1.0 - road);
      vec3 c = mix(uBlock, uWalk, walk);
      c = mix(c, uRoad, road);
      float lane = (1.0 - step(0.05, d.x)) * step(0.5, fract(p.y*0.35)) + (1.0 - step(0.05, d.y)) * step(0.5, fract(p.x*0.35));
      c = mix(c, uDash, clamp(lane,0.0,1.0) * road * 0.55);
      float a = 1.0 - smoothstep(34.0, 60.0, length(p));
      gl_FragColor = vec4(c, a);
    }`
}));
ground.rotation.x = -Math.PI / 2; scene.add(ground);

/* street lights */
{
  const pts = [];
  for (let i = -N; i <= N + 1; i++) for (let j = -N; j <= N; j++) {
    const x = i * B - 4, z = j * B;
    if (Math.hypot(x, z) < 46) { pts.push(x + 1.2, .5, z - 2.5, x - 1.2, .5, z + 2.5); }
    if (Math.hypot(z, x) < 46) { pts.push(z - 2.5, .5, x + 1.2, z + 2.5, .5, x - 1.2); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
  scene.add(new T.Points(g, new T.PointsMaterial({ map: GOLD, size: mobile ? 5 : 7, sizeAttenuation: false, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .55 })));
}

/* trees in parks and along some streets */
{
  const tr = [];
  Object.entries(blockTop).forEach(([k, h]) => {
    if (h !== .5) return; const [bx, bz] = k.split(',').map(Number), [cx, cz] = at(bx, bz);
    for (let i = 0; i < 9; i++) tr.push([cx + (rnd() - .5) * 5, cz + (rnd() - .5) * 5, .5 + rnd() * .5]);
  });
  for (let i = 0; i < 70; i++) { const a = Math.floor(rnd() * 10) - 5, b = (rnd() - .5) * 80; tr.push([a * B - 4 + (rnd() < .5 ? -1.6 : 1.6), b, .45]); }
  const m = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), new T.MeshLambertMaterial({ color: 0x0f2c33 }), tr.length), o = new T.Object3D();
  tr.forEach(([x, z, r], i) => { o.position.set(x, r + .3, z); o.scale.set(r, r * 1.1, r); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
  scene.add(m);
}

/* cars: warm and red lights moving along roads */
const cars = [];
const carMesh = new T.InstancedMesh(new T.BoxGeometry(.9, .32, .42), new T.MeshBasicMaterial(), 46);
{
  const c1 = col('#ffe3ad'), c2 = col('#ff6a58');
  for (let i = 0; i < 46; i++) {
    const ax = rnd() < .5, lane = Math.floor(rnd() * 10) - 5, dir = rnd() < .5 ? 1 : -1;
    cars.push({ ax, fixed: lane * B - 4 + dir * .45, p: (rnd() - .5) * 90, v: (2.5 + rnd() * 3.5) * dir });
    carMesh.setColorAt(i, dir > 0 ? c1 : c2);
  }
  scene.add(carMesh);
}

/* ---------- landmarks ---------- */
const basic = (c, o) => new T.MeshBasicMaterial(Object.assign({ color: c }, o || {}));
const lam = c => new T.MeshLambertMaterial({ color: c });
// Claude tower in the centre
const tower = new T.Group(); scene.add(tower);
tower.add(new T.Mesh(new T.CylinderGeometry(1.5, 1.9, 20, 24), lam(0x17223d)).translateY(10));
const rings = [];
for (let i = 0; i < 6; i++) { const r = new T.Mesh(new T.CylinderGeometry(1.56 + (5 - i) * .07, 1.56 + (5 - i) * .07, .12, 32, 1, true), basic(0xe2b26b, { transparent: true, opacity: .8, side: T.DoubleSide })); r.position.y = 3 + i * 3; tower.add(r); rings.push(r); }
tower.add(new T.Mesh(new T.ConeGeometry(.5, 4, 12), lam(0x1e2b4a)).translateY(22));
const towerGlow = sprite(GOLD, 7, .9); towerGlow.position.set(0, 24.3, 0); tower.add(towerGlow);
const TOWER_TOP = new T.Vector3(0, 23, 0);
// plaza around the tower
const plaza = new T.Mesh(new T.CircleGeometry(3.6, 40), basic(0x121b31)); plaza.rotation.x = -Math.PI / 2; plaza.position.y = .02; scene.add(plaza);

// Tashkent TV tower
{
  const [x, z] = at(-4, 3), g = new T.Group(); g.position.set(x, 0, z); scene.add(g);
  g.add(new T.Mesh(new T.CylinderGeometry(.22, .7, 24, 8), lam(0x1b2847)).translateY(12));
  for (const [s, yy] of [[1, 3], [.8, -3], [-.8, -3], [-1, 3]]) { const leg = new T.Mesh(new T.CylinderGeometry(.08, .12, 9, 5), lam(0x1b2847)); leg.position.set(s * 1.4, 4, yy * .45); leg.rotation.z = -s * .28; g.add(leg); }
  const p1 = new T.Mesh(new T.SphereGeometry(1.25, 18, 12), lam(0x22325a)); p1.scale.y = .55; p1.position.y = 15; g.add(p1);
  const p2 = new T.Mesh(new T.SphereGeometry(.8, 16, 10), lam(0x22325a)); p2.scale.y = .55; p2.position.y = 18.5; g.add(p2);
  g.add(new T.Mesh(new T.CylinderGeometry(.05, .1, 8, 5), lam(0x2a3a64)).translateY(28));
  const red = sprite(RED, 3, .9); red.position.y = 32; g.add(red); C._tvRed = red;
  const ring = new T.Mesh(new T.TorusGeometry(1.3, .05, 6, 32), basic(0xf2c27a)); ring.rotation.x = Math.PI / 2; ring.position.y = 15; g.add(ring);
}
// bazaar with turquoise domes (trade district)
{
  const [x, z] = at(3, -2), g = new T.Group(); g.position.set(x, 0, z); scene.add(g);
  g.add(new T.Mesh(new T.BoxGeometry(5.6, 1.8, 5.6), lam(0x18233f)).translateY(.9));
  const dome = (r, px, pz, y) => { const d = new T.Mesh(new T.SphereGeometry(r, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), lam(0x1d8c98)); d.position.set(px, y, pz); g.add(d); const ring = new T.Mesh(new T.CylinderGeometry(r * 1.02, r * 1.02, .18, 28), lam(0x16233f)); ring.position.set(px, y, pz); g.add(ring); };
  dome(2.2, 0, 0, 1.8); dome(.8, -2, 2, 1.8); dome(.8, 2, 2, 1.8); dome(.8, -2, -2, 1.8); dome(.8, 2, -2, 1.8);
  blockTop['3,-2'] = 4;
}

/* ---------- Sardor's window ---------- */
const sarWin = new T.Mesh(new T.PlaneGeometry(.46, .5), basic(0xffd08a, { transparent: true }));
sarWin.position.set(SAR.x + .55, 6.95, SAR.z + SAR.d / 2 + .02); scene.add(sarWin);
const sarGlow = sprite(GOLD, 5, 1); sarGlow.position.copy(sarWin.position).add(new T.Vector3(0, 0, .3)); scene.add(sarGlow);

/* ---------- the visitor's plot ---------- */
const [PX, PZ] = at(1, 1);
const plot = new T.Group(); plot.position.set(PX, 0, PZ); scene.add(plot);
const outline = new T.LineSegments(new T.EdgesGeometry(new T.PlaneGeometry(5.6, 5.6)), new T.LineDashedMaterial({ color: 0xe2b26b, dashSize: .35, gapSize: .25, transparent: true }));
outline.rotation.x = -Math.PI / 2; outline.position.y = .06; outline.computeLineDistances(); plot.add(outline);
const lotFill = new T.Mesh(new T.PlaneGeometry(5.6, 5.6), basic(0x18233c, { transparent: true })); lotFill.rotation.x = -Math.PI / 2; lotFill.position.y = .04; plot.add(lotFill);
const plotGlow = sprite(GOLD, 16, 0); plotGlow.position.set(0, .4, 0); plot.add(plotGlow);
const found = new T.Mesh(new T.BoxGeometry(4.4, .25, 4.4), lam(0x243358)); found.position.set(-.5, .12, -.5); plot.add(found);
// the building (own shader instance so its windows can be controlled)
const myMat = bmat(); myMat.uniforms.uLit.value = 1; myMat.uniforms.uDen.value = 0;
const MY = { x: -.5, z: -.5, w: 3.8, h: 7.2, d: 3.8 };
const myB = instanced([{ ...MY, seed: 1.7, group: 0 }], myMat); plot.add(myB);
const myO = new T.Object3D();
// sign post
let st = { name: '', niche: '', lang: 'uz' };
const signTex = tex((g, w, h) => {
  g.fillStyle = 'rgba(10,15,28,.94)'; g.strokeStyle = '#e2b26b'; g.lineWidth = 6; g.beginPath(); g.roundRect ? g.roundRect(6, 6, w - 12, h - 12, 18) : g.rect(6, 6, w - 12, h - 12); g.fill(); g.stroke();
  g.fillStyle = '#e2b26b'; g.font = '700 26px Manrope, sans-serif'; g.textAlign = 'center';
  g.fillText(st.lang === 'ru' ? 'ЗДЕСЬ БУДЕТ' : 'BU YERDA BOʻLADI', w / 2, 58);
  g.fillStyle = '#eef0f4'; g.font = '600 46px Manrope, sans-serif';
  const nm = st.name ? (st.lang === 'ru' ? 'Бизнес: ' : '') + st.name : (st.lang === 'ru' ? 'твой бизнес' : 'sizning biznesingiz');
  g.fillText(nm.slice(0, 22), w / 2, 122);
  if (st.niche) { g.fillStyle = 'rgba(238,240,244,.6)'; g.font = 'italic 500 30px "Cormorant Garamond", serif'; g.fillText(st.niche, w / 2, 170); }
}, 512, 200);
const sign = new T.Group(); sign.position.set(2.0, 0, 2.0); plot.add(sign);
sign.add(new T.Mesh(new T.BoxGeometry(.12, 1.7, .12), lam(0x3a4a70)).translateY(.85));
const signFace = new T.Mesh(new T.PlaneGeometry(3.4, 1.33), basic(0xffffff, { map: signTex, transparent: true }));
signFace.position.y = 2.3; signFace.rotation.y = Math.PI / 4; sign.add(signFace);
// door, shutter, OCHIQ sign, logo board, billboard
const fz = MY.z + MY.d / 2;
const door = new T.Mesh(new T.PlaneGeometry(1.3, 1.5), basic(0xffcf86, { transparent: true })); door.position.set(MY.x, .75, fz + .015); plot.add(door);
const shutTex = tex((g, w, h) => { g.fillStyle = '#5b6680'; g.fillRect(0, 0, w, h); g.fillStyle = '#3d4760'; for (let y = 0; y < h; y += 10) g.fillRect(0, y, w, 4); }, 64, 64);
const shutter = new T.Mesh(new T.PlaneGeometry(1.36, 1.56), basic(0xffffff, { map: shutTex })); shutter.position.set(MY.x, .78, fz + .03); plot.add(shutter);
const shutGlow = sprite(GOLD, 3.5, 0); shutGlow.position.set(MY.x, .9, fz + .6); plot.add(shutGlow);
const openTex = tex((g, w, h) => { g.fillStyle = '#6fd4a8'; g.fillRect(0, 0, w, h); g.fillStyle = '#062418'; g.font = '800 40px Manrope, sans-serif'; g.textAlign = 'center'; g.fillText(st.lang === 'ru' ? 'ОТКРЫТО' : 'OCHIQ', w / 2, 46); }, 256, 64);
const openSign = new T.Mesh(new T.PlaneGeometry(1, .25), basic(0xffffff, { map: openTex, transparent: true })); openSign.position.set(MY.x, 1.75, fz + .03); plot.add(openSign);
const logoTex = tex((g, w, h) => {
  g.fillStyle = '#0b1222'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e2b26b'; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = '#f3d39b'; g.font = 'italic 600 54px "Cormorant Garamond", serif'; g.textAlign = 'center';
  g.fillText((st.name || (st.lang === 'ru' ? 'Мой бизнес' : 'Mening biznesim')).slice(0, 20), w / 2, 74);
}, 512, 112);
const logo = new T.Mesh(new T.PlaneGeometry(3.5, .77), basic(0xffffff, { map: logoTex, transparent: true })); logo.position.set(MY.x, 2.4, fz + .03); plot.add(logo);
const billTex = tex((g, w, h, on) => {
  g.fillStyle = '#0a1020'; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#f3d39b'); gr.addColorStop(1, '#e2b26b'); g.fillStyle = gr; g.fillRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#1a1206'; g.textAlign = 'center'; g.font = '800 58px Manrope, sans-serif';
  g.fillText((st.niche || 'StartUppers').toUpperCase().slice(0, 18), w / 2, 108);
  g.font = 'italic 600 44px "Cormorant Garamond", serif'; g.fillText(st.name ? (st.lang === 'ru' ? 'от ' : '') + st.name + (st.lang === 'ru' ? '' : ' dan') : (st.lang === 'ru' ? 'скоро открытие' : 'tez orada ochiladi'), w / 2, 170);
}, 512, 220);
const bill = new T.Group(); plot.add(bill);
const billFace = new T.Mesh(new T.PlaneGeometry(4.6, 1.98), basic(0xffffff, { map: billTex, transparent: true }));
billFace.rotation.y = Math.PI / 4; billFace.position.y = 1.6; bill.add(billFace);
bill.add(new T.Mesh(new T.BoxGeometry(.08, 1, .08), lam(0x3a4a70)).translateY(.5));
const billGlow = sprite(GOLD, 6, 0); billGlow.position.y = 1.6; bill.add(billGlow);
const redrawPlot = () => { signTex.redraw(); logoTex.redraw(); billTex.redraw(); openTex.redraw(); };
C.setPlot = (name, niche, lang) => { st = { name: name || '', niche: niche || '', lang: lang || 'uz' }; redrawPlot(); };
if (document.fonts && document.fonts.ready) document.fonts.ready.then(redrawPlot);

/* people around the plot */
const PPL = 28;
const ppl = new T.InstancedMesh(new T.CylinderGeometry(.12, .17, .55, 6).translate(0, .28, 0), basic(0xe9dcc3), PPL);
const heads = new T.InstancedMesh(new T.SphereGeometry(.12, 8, 6).translate(0, .68, 0), basic(0xe9dcc3), PPL);
plot.add(ppl); plot.add(heads);
const agents = Array.from({ length: PPL }, (_, i) => ({ a: (i / 15) * Math.PI * 1.1 - .2, ph: i / PPL, r: 3.6 + (i % 3) * .35 }));
const bubbles = [];
for (let i = 0; i < 8; i++) { const b = sprite(WHITE, .9, 0); plot.add(b); bubbles.push(b); }

/* Demo Day stage */
const stage = new T.Group(); { const [x, z] = at(0, 2); stage.position.set(x, 0, z); } scene.add(stage);
stage.add(new T.Mesh(new T.BoxGeometry(5.6, .12, 5.6), lam(0x141f38)).translateY(.06));
stage.add(new T.Mesh(new T.BoxGeometry(4.2, .55, 1.8), lam(0x24345c)).translateY(.3).translateZ(-1.6));
const ddTex = tex((g, w, h) => { g.fillStyle = '#0b1222'; g.fillRect(0, 0, w, h); g.fillStyle = '#f3d39b'; g.textAlign = 'center'; g.font = '800 64px Manrope, sans-serif'; g.fillText('DEMO DAY', w / 2, 96); g.font = 'italic 600 40px "Cormorant Garamond", serif'; g.fillText('StartUppers 2027', w / 2, 150); }, 512, 200);
const screen = new T.Mesh(new T.PlaneGeometry(4.2, 1.64), basic(0xffffff, { map: ddTex, transparent: true })); screen.position.set(0, 1.7, -2.45); stage.add(screen);
const beams = [];
for (const bx of [-1.6, 0, 1.6]) {
  const cone = new T.Mesh(new T.ConeGeometry(1.1, 7, 24, 1, true), basic(0xf3d39b, { transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
  cone.position.set(bx, 3.6, -1.4); cone.rotation.z = bx * .08; stage.add(cone); beams.push(cone);
}
const crowd = new T.InstancedMesh(new T.SphereGeometry(.16, 6, 5), basic(0xe9dcc3), 30);
{ const o = new T.Object3D(); for (let i = 0; i < 30; i++) { o.position.set(-2.2 + (i % 10) * .5, .2, .4 + Math.floor(i / 10) * .6); o.updateMatrix(); crowd.setMatrixAt(i, o.matrix); } }
stage.add(crowd);

/* Claude beams: one to the plot, many for "system" */
function arc(a, b, lift, color, op) {
  const mid = a.clone().add(b).multiplyScalar(.5); mid.y += lift;
  const curve = new T.QuadraticBezierCurve3(a, mid, b);
  const line = new T.Line(new T.BufferGeometry().setFromPoints(curve.getPoints(40)), new T.LineBasicMaterial({ color, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false }));
  scene.add(line);
  const spark = sprite(GOLD, 1.6, 0); scene.add(spark);
  return { line, spark, curve, t: Math.random() };
}
const mainBeam = arc(TOWER_TOP, new T.Vector3(PX - .3, 6.6, PZ - .3), 4, 0xe2b26b, 0);
const sysBeams = [];
for (let i = 0; i < 26; i++) { const b = city[Math.floor(rnd() * (city.length - 1))]; if (Math.hypot(b.x, b.z) > 34) continue; sysBeams.push(arc(TOWER_TOP, new T.Vector3(b.x, b.h + .2, b.z), 3 + rnd() * 4, 0xe2b26b, 0)); }

/* anchors for HTML pins */
const top = (bx, bz, extra = .4) => { const [x, z] = at(bx, bz); return new T.Vector3(x, (blockTop[key(bx, bz)] || 2) + extra, z); };
const A = C.anchors = {
  plot: new T.Vector3(PX, 7, PZ), tower: new T.Vector3(0, 25, 0), stage: new T.Vector3(...at(0, 2).flatMap((v, i) => i ? [3.6, v] : [v])),
  kurator: top(2, 0), mentor: top(2, 2), founders: top(1, -1), claude: new T.Vector3(0, 15, 0),
  food: top(-2, -3), beauty: top(3, 3), edu: top(-3, 1), trade: top(3, -2), craft: top(-1, -4), it: top(4, 0),
  kickoff: top(-1, -1), breakfast: top(1, -2), content: top(-2, 1), night: top(2, -1), demo: new T.Vector3(...at(0, 2).flatMap((v, i) => i ? [3.6, v] : [v]))
};
const nb = [['plot', 'food'], ['plot', 'it'], ['beauty', 'trade'], ['edu', 'plot'], ['craft', 'trade']].map(([a, b]) => {
  const r = arc(A[a].clone().setY(A[a].y - .3), A[b].clone().setY(A[b].y - .3), 7, 0xf3d39b, 0); r.mid = r.curve.getPoint(.5); return r;
});
C.reqAnchors = nb.map(r => r.mid);

/* ---------- camera keyframes (one per story step) ---------- */
const K = [
  [SAR.x + .6, 7, SAR.z + 2, 3.4, 42],   // sardor
  [SAR.x + .6, 7, SAR.z + 2, 4.0, 36],   // weeks
  [SAR.x + 4, 3, SAR.z + 4, 1.9, 52],    // 5-15%
  [0, 0, 0, 1.0, 45],                     // club
  [PX, 1, PZ, 5.2, 45],                   // plot
  [PX - 3, 5, PZ - 3, 2.1, 38],          // week 0 (tower + plot)
  [PX, 2, PZ, 4.2, 52],                   // weeks 1-2
  [PX, 2, PZ, 4.6, 40],                   // weeks 3-4
  [PX, 3, PZ, 3.4, 58],                   // weeks 5-6
  [PX - 3, 2, PZ + 3, 2.4, 45],          // weeks 7-8 (+stage)
  [4, 4, 4, 1.05, 30],                    // cycle
  [PX - 2, 3, PZ - 4, 1.9, 48],           // people
  [2, 2, 0, .9, 62],                      // neighbours
  [0, 0, 0, .82, 40],                     // rhythm
  [PX, 3, PZ, 3.4, 45],                   // points
  [PX, 3, PZ, 2.5, 34],                   // rules
  [0, 2, 4, .95, 50],                     // offline
  [0, 0, 4, .62, 45],                     // forever
  [0, 0, 6, .55, 52]                      // final
];
const camNow = { x: K[0][0], y: K[0][1], z: K[0][2], zoom: K[0][3], az: K[0][4] };
function camTarget(pos) {
  const u = pos - .6, i0 = Math.floor(u);
  const i = Math.max(0, Math.min(K.length - 1, i0)), j = Math.max(0, Math.min(K.length - 1, i0 + 1));
  let f = Math.max(0, Math.min(1, (u - i0) / .65)); f = f * f * (3 - 2 * f);
  const a = K[i], b = K[j];
  return { x: lerp(a[0], b[0], f), y: lerp(a[1], b[1], f), z: lerp(a[2], b[2], f), zoom: lerp(a[3], b[3], f), az: lerp(a[4], b[4], f) };
}

/* ---------- sizing ---------- */
let W = 1, H = 1, cx = .5, cy = .5, cxBase = .5, cxNow = .5;
function resize() {
  W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight;
  R.setSize(W, H, false);
  const port = W < 721;
  cxBase = port ? .5 : W > 1100 ? .66 : .62; cy = port ? .73 : .5;
}
addEventListener('resize', resize); resize();

/* ---------- frame ---------- */
const v3 = new T.Vector3(), o = new T.Object3D();
let last = performance.now(), time = 0;
C.toScreen = p => { v3.copy(p).project(cam); return { x: (v3.x + 1) / 2 * W, y: (1 - v3.y) / 2 * H, vis: v3.z < 1 && v3.x > -1.1 && v3.x < 1.1 && v3.y > -1.1 && v3.y < 1.1 }; };
const frameCbs = []; C.onFrame = f => frameCbs.push(f);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now; time += reduce ? 0 : dt;
  const p = C.pos;
  // camera: damped toward keyframe
  const tg = camTarget(p), k = 1 - Math.exp(-dt * 3.2);
  for (const n in camNow) camNow[n] += (tg[n] - camNow[n]) * k;
  cxNow += ((C.center ? .5 : cxBase) - cxNow) * k; cx = cxNow;
  const az = camNow.az * Math.PI / 180, el = 38 * Math.PI / 180, D = 120;
  cam.position.set(camNow.x + Math.cos(el) * Math.cos(az) * D, camNow.y + Math.sin(el) * D, camNow.z + Math.cos(el) * Math.sin(az) * D);
  cam.lookAt(camNow.x, camNow.y, camNow.z);
  const baseH = (W < H ? 70 * Math.min(2.3, .95 * H / W) : 70) / camNow.zoom, baseW = baseH * W / H;
  cam.left = -baseW * cx; cam.right = baseW * (1 - cx); cam.bottom = -baseH * cy; cam.top = baseH * (1 - cy);
  cam.updateProjectionMatrix();

  // city lights: dark at first, a wave on "Kurs emas — klub"
  cityMat.uniforms.uLit.value = sm(2.55, 3.45, p) * 1.05;
  let den = .45;
  if (p > 13.05 && p < 14) { const t = (p - 13.05) / .95; den = [.14, .5, .72, .18, .46][Math.min(4, Math.floor(t * 5))]; }
  if (p > 16.4) den = .58;
  cityMat.uniforms.uDen.value += (den - cityMat.uniforms.uDen.value) * k;

  // Sardor
  const sar = Math.max(1 - sm(.55, 1.65, p) * 1.0 + sm(2.75, 3.2, p), 0) * (1 - sm(3.6, 4.2, p) * .4);
  sarWin.material.opacity = Math.min(1, .08 + sar); sarGlow.material.opacity = Math.min(1, sar) * (.85 + .15 * Math.sin(time * 2));

  // plot
  const shown = sm(3.4, 4, p);
  outline.material.opacity = shown * (1 - sm(5.6, 6.2, p)); lotFill.material.opacity = shown * .9;
  plotGlow.material.opacity = shown * (.35 + .1 * Math.sin(time * 1.8)) * (p > 10.5 && p < 13.6 ? .5 : 1);
  sign.visible = shown > .01 && p < 6.9; sign.scale.setScalar(Math.max(.001, sm(3.5, 4.1, p) * (1 - sm(6.5, 6.9, p))));
  found.visible = p > 5.2; found.scale.y = Math.max(.01, sm(5.2, 5.6, p));
  const rise = sm(5.5, 7.0, p);
  myB.visible = rise > .005;
  myO.position.set(MY.x, 0, MY.z); myO.scale.set(MY.w, Math.max(.01, MY.h * rise), MY.d); myO.updateMatrix(); myB.setMatrixAt(0, myO.matrix); myB.instanceMatrix.needsUpdate = true;
  myB.geometry.attributes.aScale.setXYZ(0, MY.w, Math.max(.01, MY.h * rise), MY.d); myB.geometry.attributes.aScale.needsUpdate = true;
  myMat.uniforms.uDen.value = .08 + .8 * sm(8.5, 9.0, p);
  const full = rise > .98;
  logo.visible = full; logo.material.opacity = sm(6.5, 6.9, p);
  door.visible = shutter.visible = full;
  const up = sm(7.0, 7.45, p); shutter.position.y = .78 + up * 1.45; shutter.scale.y = 1 - up * .85; shutGlow.material.opacity = up * .8;
  openSign.visible = full; openSign.material.opacity = sm(7.35, 7.55, p);
  const bOn = sm(7.8, 8.15, p); bill.visible = rise > .98; bill.position.set(MY.x + .4, MY.h, MY.z + .4);
  billFace.material.color.setScalar(.25 + .75 * bOn); billGlow.material.opacity = bOn * .6;

  // people: interviews (weeks 1-2), then a stream to the door (weeks 5-6+)
  const iv = sm(5.6, 5.95, p) * (1 - sm(6.55, 6.9, p)), stv = sm(7.75, 8.15, p);
  for (let i = 0; i < PPL; i++) {
    const ag = agents[i]; let x, z, s = 0;
    if (iv > 0 && i < 15) { x = Math.cos(ag.a) * ag.r + .6; z = Math.sin(ag.a) * ag.r + .6; s = iv; }
    else if (stv > 0) {
      const t = (ag.ph + time * .045) % 1;
      x = lerp(6.5, MY.x + .2, Math.min(1, t * 1.3)) + (i % 2 ? .25 : -.25); z = lerp(4.2, fz + .5, Math.min(1, t * 1.3)) + (i % 3) * .18;
      if (t > .76) { x = MY.x + (i % 2 ? .25 : -.25); z = fz + .5 + (t - .76) * 1.5; }
      s = stv * Math.min(1, (1 - t) * 6, t * 8);
    }
    o.position.set(x || 0, 0, z || 0); o.scale.setScalar(Math.max(.001, s)); o.updateMatrix();
    ppl.setMatrixAt(i, o.matrix); heads.setMatrixAt(i, o.matrix);
  }
  ppl.instanceMatrix.needsUpdate = heads.instanceMatrix.needsUpdate = true;
  bubbles.forEach((b, i) => { const ag = agents[i * 2]; b.position.set(Math.cos(ag.a) * ag.r + .6, 1.35, Math.sin(ag.a) * ag.r + .6); b.material.opacity = iv * (.4 + .6 * Math.max(0, Math.sin(time * 2.4 + i * 1.7))); });

  // stage
  const sOn = sm(8.6, 9.0, p) * (p < 9.6 || p > 15.5 ? 1 : .35);
  beams.forEach((c, i) => { c.material.opacity = sOn * (.12 + .05 * Math.sin(time * 1.5 + i)); });
  screen.material.color.setScalar(.25 + .75 * sOn);

  // Claude beams
  const mb = sm(4.5, 5.0, p) * (p > 16.5 ? .5 : 1);
  mainBeam.line.material.opacity = mb * .75;
  const tt = (time * .35) % 1; mainBeam.spark.position.copy(mainBeam.curve.getPoint(tt)); mainBeam.spark.material.opacity = mb;
  const sb = sm(9.5, 9.95, p) * (1 - sm(10.6, 11, p)) + (p > 16.5 ? .18 : 0);
  sysBeams.forEach((b, i) => { b.line.material.opacity = sb * .55; const q = (time * .3 + i * .13) % 1; b.spark.position.copy(b.curve.getPoint(q)); b.spark.material.opacity = sb * .9; });
  const nv = sm(11.5, 11.9, p) * (1 - sm(12.6, 12.95, p));
  nb.forEach((b, i) => { b.line.material.opacity = nv * .8; const q = (time * .28 + i * .2) % 1; b.spark.position.copy(b.curve.getPoint(q)); b.spark.material.opacity = nv; b.spark.scale.setScalar(2.2); });
  const pulse = (p > 4.5 && p < 5.5) || (p > 9.5 && p < 10.5) ? 1 : .55;
  const tw = .08 + .92 * sm(2.7, 3.3, p);
  rings.forEach((r, i) => { r.material.opacity = tw * pulse * (.45 + .45 * Math.max(0, Math.sin(time * 2 - i * .6))); });
  towerGlow.material.opacity = tw * (.6 + .3 * Math.sin(time * 1.6));
  if (C._tvRed) C._tvRed.material.opacity = Math.sin(time * 3) > 0 ? .95 : .25;

  // cars
  for (let i = 0; i < cars.length; i++) {
    const c = cars[i]; c.p += c.v * dt; if (c.p > 46) c.p = -46; if (c.p < -46) c.p = 46;
    if (c.ax) { o.position.set(c.p, .2, c.fixed); o.rotation.set(0, 0, 0); } else { o.position.set(c.fixed, .2, c.p); o.rotation.set(0, Math.PI / 2, 0); }
    o.scale.setScalar(1 - sm(38, 46, Math.abs(c.p))); o.updateMatrix(); carMesh.setMatrixAt(i, o.matrix);
  }
  carMesh.instanceMatrix.needsUpdate = true; o.rotation.set(0, 0, 0);

  R.render(scene, cam);
  for (const f of frameCbs) f(p);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
}
}
