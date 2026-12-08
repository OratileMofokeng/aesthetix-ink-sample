/* ---------- Placement explorer: 3D body you can drag to turn ---------- */
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
const V = THREE.Vector3;
const wrap = document.getElementById('fig3d'), cv = document.getElementById('body3d'), box = document.getElementById('spots');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const SPOTS = [
  { n: 'Behind the ear', s: 'Side', p: 'head', c: [0, 1.665, -.005], a: 118, note: 'A delicate spot for tiny symbols, dates or a single word.', size: 'Tiny to small', cover: 'With hair down', heal: 'Mind glasses and earphones' },
  { n: 'Side of neck', s: 'Side', p: 'neck', t: .45, a: 82, note: 'Bold and visible. Suits small script or a fine floral climbing up.', size: 'Tiny to small', cover: 'Hard to hide', heal: 'Mind collars and chains' },
  { n: 'Back of neck', s: 'Back', p: 'neck', t: .4, a: 180, note: 'Small symbols that peek out with hair up.', size: 'Tiny to small', cover: 'With hair down', heal: 'Mind collars' },
  { n: 'Collarbone', s: 'Front', p: 'torso', c: [.085, 1.425, 0], a: 0, tilt: .35, note: 'Follows the line of the bone. Lovely for script and fine botanical pieces.', size: 'Small to medium', cover: 'Mostly', heal: 'Watch bag straps' },
  { n: 'Chest', s: 'Front', p: 'torso', c: [-.085, 1.32, 0], a: 0, note: 'A big, flat canvas that can stay private or be shown off.', size: 'Medium to large', cover: 'Yes', heal: 'Soft, loose tops' },
  { n: 'Sternum', s: 'Front', p: 'torso', c: [0, 1.25, 0], a: 0, note: 'Symmetrical, ornamental pieces sit beautifully down the centre.', size: 'Small to large', cover: 'Yes', heal: 'Skip tight bras or straps' },
  { n: 'Ribs', s: 'Side', p: 'torso', c: [0, 1.19, 0], a: 95, note: 'Long, flowing designs and script sit beautifully along the ribs.', size: 'Medium to large', cover: 'Yes', heal: 'Soft, loose tops' },
  { n: 'Stomach', s: 'Front', p: 'torso', c: [.03, 1.08, 0], a: 0, note: 'Room for medium to large designs, easy to keep covered.', size: 'Medium to large', cover: 'Yes', heal: 'High-waisted, soft clothes' },
  { n: 'Hip', s: 'Side', p: 'torso', c: [0, .955, 0], a: -82, note: 'A curved spot that suits flowing floral and fine-line pieces.', size: 'Small to large', cover: 'Yes', heal: 'Loose waistbands' },
  { n: 'Shoulder', s: 'Side', p: 'shoulderL', c: [.2, 1.41, 0], a: 75, tilt: .9, note: 'Wraps over the curve of the shoulder. Great start for a future sleeve.', size: 'Small to large', cover: 'T-shirt sleeve', heal: 'Mind bag straps' },
  { n: 'Upper arm', s: 'Side', p: 'upperArmL', t: .45, a: 90, note: 'A forgiving, versatile spot that grows with you if you add more later.', size: 'Small to large', cover: 'Yes, sleeves', heal: 'Loose sleeves help' },
  { n: 'Inner bicep', s: 'Front', p: 'upperArmR', t: .5, a: 35, note: 'A soft, private spot that suits script and fine line.', size: 'Small to medium', cover: 'Yes', heal: 'Keep the arm relaxed' },
  { n: 'Back of arm', s: 'Back', p: 'upperArmL', t: .5, a: 195, note: 'A subtle spot that works for small to medium pieces.', size: 'Small to medium', cover: 'Sleeves', heal: 'Loose sleeves help' },
  { n: 'Inner elbow', s: 'Front', p: 'forearmR', t: .06, a: 15, note: 'A statement spot for small, centred designs.', size: 'Small', cover: 'Long sleeves', heal: 'Try not to bend it too much' },
  { n: 'Elbow', s: 'Back', p: 'forearmL', t: .04, a: 185, note: 'Popular for circular and geometric designs.', size: 'Small to medium', cover: 'Long sleeves', heal: 'Avoid leaning on it' },
  { n: 'Forearm', s: 'Front', p: 'forearmL', t: .45, a: 15, note: 'A favourite for a first tattoo. Easy to see and show off.', size: 'Small to large', cover: 'Long sleeves', heal: 'Keep out of the sun' },
  { n: 'Outer forearm', s: 'Back', p: 'forearmR', t: .5, a: -150, note: 'A clean, flat line for script or a vertical design.', size: 'Small to large', cover: 'Long sleeves', heal: 'Keep out of the sun' },
  { n: 'Inner wrist', s: 'Front', p: 'forearmR', t: .9, a: 15, note: 'Small, meaningful pieces you see every day.', size: 'Tiny to small', cover: 'Watch or sleeve', heal: 'Skip tight bracelets' },
  { n: 'Hand', s: 'Front', p: 'handL', c: [.345, .815, .04], a: 10, note: 'Very visible. Simple, bold designs hold up best here.', size: 'Tiny to small', cover: 'Hard to hide', heal: 'Wash gently, no gloves rubbing' },
  { n: 'Upper back', s: 'Back', p: 'torso', c: [0, 1.38, 0], a: 180, note: 'Room for a centred piece between the shoulders.', size: 'Medium to large', cover: 'Yes', heal: 'Ask for help with cream' },
  { n: 'Shoulder blade', s: 'Back', p: 'torso', c: [-.085, 1.32, 0], a: 180, note: 'A flat, steady canvas for detailed work.', size: 'Small to large', cover: 'Yes', heal: 'Ask for help with cream' },
  { n: 'Spine', s: 'Back', p: 'torso', c: [0, 1.17, 0], a: 180, note: 'Vertical script and long, elegant lines.', size: 'Medium to long', cover: 'Yes', heal: 'Sleep on your side' },
  { n: 'Lower back', s: 'Back', p: 'torso', c: [0, 1.0, 0], a: 180, note: 'A wide, symmetrical spot for ornamental designs.', size: 'Medium to large', cover: 'Yes', heal: 'Mind waistbands' },
  { n: 'Front thigh', s: 'Front', p: 'thighL', t: .35, a: 0, note: 'Plenty of space for bigger, detailed pieces.', size: 'Medium to large', cover: 'Yes', heal: 'Loose pants or skirts' },
  { n: 'Outer thigh', s: 'Side', p: 'thighR', t: .3, a: -90, note: 'Large, flowing designs that follow the leg.', size: 'Medium to large', cover: 'Yes', heal: 'Loose pants or skirts' },
  { n: 'Back of thigh', s: 'Back', p: 'thighL', t: .45, a: 180, note: 'A hidden spot with room for detail.', size: 'Medium to large', cover: 'Yes', heal: 'Avoid long sitting on hard seats' },
  { n: 'Knee', s: 'Front', p: 'calfR', t: .02, a: 0, note: 'A bold spot for round or mandala-style pieces.', size: 'Small to medium', cover: 'Pants', heal: 'Keep the leg moving gently' },
  { n: 'Shin', s: 'Front', p: 'calfR', t: .45, a: 0, note: 'A long, narrow spot for vertical designs.', size: 'Small to large', cover: 'Pants', heal: 'Avoid bumps and tight socks' },
  { n: 'Calf', s: 'Back', p: 'calfL', t: .3, a: 180, note: 'Great for medium pieces with room to add more.', size: 'Small to large', cover: 'Pants', heal: 'Skip tight jeans' },
  { n: 'Ankle', s: 'Side', p: 'calfL', t: .9, a: 85, note: 'Dainty and easy to show off in summer.', size: 'Tiny to small', cover: 'Socks or pants', heal: 'Avoid tight shoes' },
  { n: 'Top of foot', s: 'Front', p: 'footR', c: [-.1, .05, .07], a: 0, tilt: 1.2, note: 'Delicate and summery. Small designs work best.', size: 'Tiny to small', cover: 'Closed shoes', heal: 'Sandals or open shoes' },
];

function init() {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); }
  catch (e) { wrap.classList.add('nogl'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(27, 3 / 5, .1, 20);
  camera.position.set(0, .93, 4.25); camera.lookAt(0, .9, 0);

  scene.add(new THREE.HemisphereLight(0xf3ece4, 0x1b1820, 1.15));
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(2, 3, 3); scene.add(key);
  const rim1 = new THREE.DirectionalLight(0x8a72ff, 2.6); rim1.position.set(-3, 2, -2.5); scene.add(rim1);
  const rim2 = new THREE.DirectionalLight(0xe9a88f, 1.4); rim2.position.set(3, 1, -2); scene.add(rim2);

  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#e2b493'), roughness: .62, metalness: 0 });
  const body = new THREE.Group(); scene.add(body);
  const parts = {}, limbs = {}, all = [];
  const add = (name, geo, pos, scale) => { const m = new THREE.Mesh(geo, mat); m.position.copy(pos instanceof V ? pos : new V(...pos)); if (scale) m.scale.set(...scale); body.add(m); (parts[name] ||= []).push(m); all.push(m); return m; };
  const sph = (r, ws = 40, hs = 24) => new THREE.SphereGeometry(r, ws, hs);
  function limb(name, a, b, r1, r2) {
    const A = new V(...a), B = new V(...b), len = A.distanceTo(B);
    const m = add(name, new THREE.CylinderGeometry(r2, r1, len, 40, 6, true), A.clone().lerp(B, .5));
    m.quaternion.setFromUnitVectors(new V(0, 1, 0), B.clone().sub(A).normalize());
    add(name, sph(r1), A); add(name, sph(r2), B);
    limbs[name] = { A, B };
  }
  // torso: lathe profile (radius, height), flattened front-to-back
  const prof = [[0, .84], [.11, .846], [.158, .88], [.172, .94], [.162, 1.0], [.142, 1.06], [.138, 1.1], [.15, 1.18], [.168, 1.26], [.178, 1.33], [.176, 1.39], [.158, 1.44], [.11, 1.47], [.055, 1.49], [0, 1.495]].map(([r, y]) => new THREE.Vector2(r, y));
  add('torso', new THREE.LatheGeometry(prof, 72), [0, 0, 0], [1, 1, .68]);
  add('torso', sph(1), [.07, .905, -.03], [.08, .08, .068]); add('torso', sph(1), [-.07, .905, -.03], [.08, .08, .068]);   // glutes
  add('torso', sph(1), [.07, 1.3, .045], [.075, .055, .05]); add('torso', sph(1), [-.07, 1.3, .045], [.075, .055, .05]);   // chest
  add('torso', sph(1), [0, 1.33, -.04], [.15, .1, .06]);   // upper back
  add('torso', sph(1), [0, 1.455, -.012], [.135, .045, .07]);   // trapezius
  add('shoulderL', sph(.064), [.195, 1.405, 0]); add('shoulderR', sph(.064), [-.195, 1.405, 0]);
  limb('neck', [0, 1.45, 0], [0, 1.6, .005], .054, .047);
  add('head', sph(1, 48, 32), [0, 1.705, .005], [.09, .118, .104]);
  add('head', sph(1), [0, 1.655, .02], [.072, .06, .078]);   // jaw
  add('head', sph(1, 16, 12), [0, 1.695, .1], [.014, .022, .016]);   // nose
  add('head', sph(1, 16, 12), [.09, 1.69, -.005], [.012, .026, .018]); add('head', sph(1, 16, 12), [-.09, 1.69, -.005], [.012, .026, .018]);   // ears
  for (const [k, sx] of [['L', 1], ['R', -1]]) {
    limb('upperArm' + k, [.2 * sx, 1.405, 0], [.268 * sx, 1.15, -.012], .058, .045);
    add('upperArm' + k, sph(1), [.222 * sx, 1.33, -.004], [.05, .085, .05]);   // deltoid / bicep
    limb('forearm' + k, [.268 * sx, 1.15, -.012], [.33 * sx, .9, .028], .045, .031);
    add('forearm' + k, sph(1), [.284 * sx, 1.08, -.002], [.043, .075, .043]);   // forearm muscle
    add('hand' + k, sph(1), [.345 * sx, .815, .04], [.032, .07, .02]);
    add('hand' + k, sph(1, 16, 12), [.322 * sx, .845, .065], [.012, .03, .012]);   // thumb
    limb('thigh' + k, [.09 * sx, .9, 0], [.1 * sx, .5, .012], .098, .062);
    add('thigh' + k, sph(1), [.096 * sx, .74, .006], [.09, .17, .088]);   // thigh muscle
    limb('calf' + k, [.1 * sx, .5, .012], [.1 * sx, .085, -.01], .06, .036);
    add('calf' + k, sph(1), [.1 * sx, .37, -.018], [.058, .11, .055]);   // calf muscle
    add('foot' + k, sph(1), [.1 * sx, .04, .045], [.045, .036, .11]);
  }
  body.updateMatrixWorld(true);

  // place each spot on the surface by casting a ray at its body part
  const ray = new THREE.Raycaster();
  SPOTS.forEach(s => {
    const c = s.c ? new V(...s.c) : limbs[s.p].A.clone().lerp(limbs[s.p].B, s.t);
    const ar = s.a * Math.PI / 180, dir = new V(Math.sin(ar), s.tilt || 0, Math.cos(ar)).normalize();
    ray.set(c.clone().addScaledVector(dir, 1.2), dir.clone().negate());
    const hit = ray.intersectObjects(parts[s.p], false)[0];
    s.pt = hit ? hit.point.clone() : c; s.nm = hit ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld) : dir;
    const b = document.createElement('button'); b.className = 'hs'; b.setAttribute('aria-label', s.n);
    b.innerHTML = `<span class="tip">${s.n}</span>`;
    b.onclick = e => { if (e.detail === 0) select(s, true); };   // keyboard; taps and clicks are handled by the drag code
    box.append(b); s.el = b;
  });
  document.getElementById('spotCount').textContent = SPOTS.length + ' spots · drag to turn';

  // stencil ring that shows the chosen size on the body
  const ringG = new THREE.Group();
  const ringM = new THREE.MeshBasicMaterial({ color: 0x8a72ff, transparent: true, opacity: .95, side: THREE.DoubleSide, depthWrite: false });
  ringG.add(new THREE.Mesh(new THREE.RingGeometry(.86, 1, 64), ringM));
  ringG.add(new THREE.Mesh(new THREE.CircleGeometry(.86, 64), new THREE.MeshBasicMaterial({ color: 0x8a72ff, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false })));
  body.add(ringG);
  let sizeCm = +document.getElementById('psize').value;
  window.axSetSize = v => { sizeCm = v; placeRing(); };
  let cur = null;
  function placeRing() { if (!cur) return; const r = Math.max(.006, sizeCm / 200); ringG.scale.setScalar(r); ringG.position.copy(cur.pt).addScaledVector(cur.nm, .004); ringG.quaternion.setFromUnitVectors(new V(0, 0, 1), cur.nm); dirty = true; }

  // rotation state
  let rot = 0, vel = 0, anim = null, dragging = false, lastX = 0, startX = 0, startY = 0, moved = 0, dirty = true, vis = true, downSpot = null, axis = null;
  const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
  // time-based turn, so it finishes even when the browser drops frames
  const turnTo = deg => { anim = { from: rot, to: rot + wrapA(-deg * Math.PI / 180 - rot), t0: performance.now(), dur: reduce ? 1 : 650 }; vel = 0; dirty = true; };
  function select(s, turn) {
    cur = s; SPOTS.forEach(x => x.el.classList.toggle('on', x === s)); placeRing();
    window.axFillPanel && window.axFillPanel(s);
    if (turn) turnTo(s.a);
  }
  document.querySelectorAll('#side button').forEach(b => b.onclick = () => { dragging = false; turnTo(-(+b.dataset.view)); });

  const hint = document.getElementById('dragHint');
  const start = (x, y, spotEl) => { dragging = true; moved = 0; lastX = startX = x; startY = y; anim = null; vel = 0; downSpot = spotEl || null; wrap.classList.add('drag'); };
  const move = x => { const dx = x - lastX; lastX = x; moved += Math.abs(dx); rot += dx * .011; vel = dx * .011; dirty = true; if (moved > 12) hint.classList.add('gone'); };
  const finish = () => {
    if (!dragging) return; dragging = false; wrap.classList.remove('drag');
    if (downSpot && moved < 8) { const s = SPOTS.find(x => x.el === downSpot); if (s) { vel = 0; select(s, true); } }
    downSpot = null;
  };
  // mouse and pen
  wrap.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' || e.button) return;
    start(e.clientX, e.clientY, e.target.closest('.hs')); e.preventDefault();
    try { wrap.setPointerCapture(e.pointerId); } catch (_) {}
  });
  wrap.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && dragging) move(e.clientX); });
  ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, e => { if (e.pointerType !== 'touch') finish(); }));
  // touch: a sideways swipe turns the body, an up/down swipe scrolls the page as normal
  wrap.addEventListener('touchstart', e => { if (e.touches.length !== 1) { dragging = false; return; } const t = e.touches[0]; axis = null; start(t.clientX, t.clientY, e.target.closest && e.target.closest('.hs')); }, { passive: true });
  wrap.addEventListener('touchmove', e => {
    if (!dragging) return; const t = e.touches[0];
    if (!axis) {
      const ax = Math.abs(t.clientX - startX), ay = Math.abs(t.clientY - startY);
      if (ax < 6 && ay < 6) return;
      axis = ax >= ay ? 'x' : 'y';
      if (axis === 'y') { dragging = false; downSpot = null; wrap.classList.remove('drag'); return; }
    }
    if (e.cancelable) e.preventDefault(); move(t.clientX);
  }, { passive: false });
  wrap.addEventListener('touchend', finish); wrap.addEventListener('touchcancel', finish);

  function resize() { const w = wrap.clientWidth, h = wrap.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); dirty = true; }
  new ResizeObserver(resize).observe(wrap); resize();
  new IntersectionObserver(e => vis = e[0].isIntersecting).observe(wrap);

  const occ = new THREE.Raycaster(), tmp = new V(), nrm = new V(), toCam = new V();
  function updateSpots() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    SPOTS.forEach(s => {
      tmp.copy(s.pt).applyMatrix4(body.matrixWorld); nrm.copy(s.nm).transformDirection(body.matrixWorld);
      toCam.copy(camera.position).sub(tmp); const dist = toCam.length(); toCam.normalize();
      let show = nrm.dot(toCam) > .18;
      if (show) { occ.set(camera.position, toCam.clone().negate()); const hit = occ.intersectObjects(all, false)[0]; show = !hit || hit.distance > dist - .02; }
      const p = tmp.clone().project(camera);
      s.el.style.transform = `translate(${(p.x + 1) / 2 * w}px,${(1 - p.y) / 2 * h}px)`;
      s.el.classList.toggle('off', !show);
    });
    // keep the Front / Side / Back pill in step with the turn
    const deg = ((-rot * 180 / Math.PI) % 360 + 360) % 360;
    const view = deg < 45 || deg > 315 ? '0' : deg > 135 && deg < 225 ? '180' : '-90';
    document.querySelectorAll('#side button').forEach(b => b.classList.toggle('on', b.dataset.view === view));
  }
  function loop(now) {
    requestAnimationFrame(loop);
    if (!dragging) {
      if (anim) { const k = Math.min(1, ((now || performance.now()) - anim.t0) / anim.dur), ez = 1 - Math.pow(1 - k, 3); rot = anim.from + (anim.to - anim.from) * ez; if (k >= 1) anim = null; dirty = true; }
      else if (Math.abs(vel) > .0004) { rot += vel; vel *= .93; dirty = true; }
    }
    if (!vis || !dirty) return;
    body.rotation.y = rot; body.updateMatrixWorld(true);
    renderer.render(scene, camera); updateSpots(); dirty = false;
  }
  // skin tone: shares the choice made in the home page preview
  const TONES = ['#f2d6c4', '#e2b493', '#c48b66', '#8f5b3c', '#5b3827'], tbox = document.getElementById('tones3d');
  const store = { get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} } };
  const setTone = c => { mat.color.set(c); dirty = true; store.set('ax-tone', c); tbox && tbox.querySelectorAll('button').forEach(x => x.classList.toggle('on', x.dataset.c === c)); };
  if (tbox) TONES.forEach((c, i) => { const b = document.createElement('button'); b.style.setProperty('--c', c); b.dataset.c = c; b.setAttribute('aria-label', 'Skin tone ' + (i + 1)); b.onclick = () => setTone(c); tbox.append(b); });
  const saved = store.get('ax-tone'); setTone(TONES.includes(saved) ? saved : TONES[1]);
  select(SPOTS.find(s => s.n === 'Inner wrist'), false);
  requestAnimationFrame(loop);
}
init();
