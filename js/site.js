(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = s => ({ get: k => { try { return window[s].getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { window[s].setItem(k, v); } catch (_) {} } });
const ss = store('sessionStorage'), ls = store('localStorage');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PHONE = '27761998650';
const ICON_TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 6.5l2.5 2.5L10 3.5"/></svg>';

/* ---------- intro ---------- */
const intro = $('#intro');
const endIntro = () => { intro.classList.add('out'); setTimeout(() => intro.remove(), 1100); };
const fastIn = () => { $$('.hero h1 .w > span').forEach(s => s.style.animationDelay = '0s'); $('#nav').style.animationDelay = '0s'; };
if (!intro) fastIn();
else if (ss.get('ax-intro') || reduce) { intro.remove(); fastIn(); }
else { ss.set('ax-intro', 1); intro.addEventListener('click', endIntro); setTimeout(endIntro, 1700); }

window.hideRibbon = () => { $('#ribbon')?.remove(); $('#nav').classList.remove('withribbon'); ss.set('ax-ribbon', 1); };
if (ss.get('ax-ribbon')) hideRibbon();
const setRh = () => { const r = $('#ribbon'); if (r) document.documentElement.style.setProperty('--rh', r.offsetHeight + 'px'); };
setRh(); addEventListener('resize', setRh);
addEventListener('scroll', () => { $('#nav').classList.toggle('withribbon', !!$('#ribbon') && scrollY < 30); }, { passive: true });

/* ---------- nav: First tattoo vs Aftercare on the care page ---------- */
const navFirst = $('#nav .links a[href="care.html"]'), navAc = $('#nav .links a[href="care.html#aftercare"]'), acSec = $('#aftercare');
if (acSec && navFirst && navAc) {
  const navSync = () => { const inAc = acSec.getBoundingClientRect().top < innerHeight * .45;
    navAc[inAc ? 'setAttribute' : 'removeAttribute']('aria-current', 'page'); navFirst[inAc ? 'removeAttribute' : 'setAttribute']('aria-current', 'page'); };
  navSync(); addEventListener('scroll', navSync, { passive: true }); addEventListener('load', navSync); addEventListener('hashchange', () => setTimeout(navSync, 50));
}

/* ---------- smooth scroll ---------- */
let lenis = null;
if (window.Lenis && !reduce) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
}
$$('a[href*="#"]').forEach(a => a.addEventListener('click', e => {
  const u = new URL(a.href, location.href); if (u.origin !== location.origin || u.pathname !== location.pathname || !u.hash) return;
  const id = u.hash; const el = id === '#top' ? document.body : $(id);
  if (!el) return; e.preventDefault();
  lenis ? lenis.scrollTo(id === '#top' ? 0 : el, { offset: -20 }) : el.scrollIntoView({ behavior: 'smooth' });
}));
const lock = on => { document.body.classList.toggle('lock', on); if (lenis) on ? lenis.stop() : lenis.start(); };

/* ---------- glass pointer highlight (dark ground) ---------- */
document.addEventListener('pointermove', e => {
  const g = e.target.closest && e.target.closest('.glass'); if (!g) return;
  const r = g.getBoundingClientRect();
  g.style.setProperty('--mx', (e.clientX - r.left) + 'px'); g.style.setProperty('--my', (e.clientY - r.top) + 'px');
});

/* ---------- toast ---------- */
const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2200); };
const copy = async (txt, msg) => { try { await navigator.clipboard.writeText(txt); } catch { const ta = document.createElement('textarea'); ta.value = txt; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove(); } toast(msg); };

/* ---------- line-art designs (placeholders) ---------- */
const P = (d) => `<path pathLength="1" d="${d}"/>`;
const star = (x, y, s) => P(`M${x} ${y - s} L${x + s * .25} ${y - s * .25} L${x + s} ${y} L${x + s * .25} ${y + s * .25} L${x} ${y + s} L${x - s * .25} ${y + s * .25} L${x - s} ${y} L${x - s * .25} ${y - s * .25} Z`);
const petals = (cx, cy, n, len, w, rot = 0) => Array.from({ length: n }, (_, i) =>
  `<path pathLength="1" transform="rotate(${rot + i * 360 / n} ${cx} ${cy})" d="M${cx} ${cy} C ${cx - w} ${cy - len * .45}, ${cx - w * .5} ${cy - len * .9}, ${cx} ${cy - len} C ${cx + w * .5} ${cy - len * .9}, ${cx + w} ${cy - len * .45}, ${cx} ${cy}"/>`).join('');
const DESIGNS = {
  bloom: () => petals(100, 78, 7, 46, 22) + petals(100, 78, 7, 26, 12, 25) + `<circle pathLength="1" cx="100" cy="78" r="6"/>` +
    P('M100 86 C 97 120, 104 150, 100 190') + P('M100 140 C 82 134, 70 122, 64 108 C 80 110, 94 122, 100 140') + P('M101 162 C 118 156, 130 146, 138 132 C 122 134, 108 146, 101 162') + star(150, 40, 6) + star(46, 60, 4),
  moon: () => P('M118 44 A 58 58 0 1 0 118 156 A 46 46 0 1 1 118 44') + star(140, 70, 9) + star(152, 112, 5) + star(128, 140, 4) + `<circle pathLength="1" cx="146" cy="92" r="1.5"/>`,
  butterfly: () => P('M100 96 C 76 56, 36 52, 40 84 C 42 106, 74 110, 100 98') + P('M100 96 C 124 56, 164 52, 160 84 C 158 106, 126 110, 100 98') +
    P('M100 102 C 78 110, 62 138, 76 148 C 90 156, 98 128, 100 104') + P('M100 102 C 122 110, 138 138, 124 148 C 110 156, 102 128, 100 104') + P('M100 82 L100 132') + P('M100 82 C 96 70, 90 62, 84 58') + P('M100 82 C 104 70, 110 62, 116 58'),
  eye: () => P('M36 100 Q100 52 164 100 Q100 148 36 100 Z') + `<circle pathLength="1" cx="100" cy="100" r="20"/><circle pathLength="1" cx="100" cy="100" r="7"/>` +
    [-40, -20, 0, 20, 40].map(dx => P(`M${100 + dx} ${76 - Math.abs(dx) * .1} L${100 + dx * 1.2} ${62 - Math.abs(dx) * .05}`)).join('') + P('M100 132 L100 168') + star(100, 176, 5),
  sun: () => `<circle pathLength="1" cx="100" cy="100" r="28"/><circle pathLength="1" cx="100" cy="100" r="20"/>` +
    Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, r1 = 36, r2 = i % 2 ? 52 : 66; return P(`M${(100 + Math.cos(a) * r1).toFixed(1)} ${(100 + Math.sin(a) * r1).toFixed(1)} L${(100 + Math.cos(a) * r2).toFixed(1)} ${(100 + Math.sin(a) * r2).toFixed(1)}`); }).join(''),
  snake: () => P('M58 178 C 18 150, 52 118, 100 124 C 146 130, 176 104, 146 72 C 126 52, 92 60, 98 40') + P('M70 172 C 40 150, 64 130, 100 134 C 152 140, 188 102, 152 64 C 132 44, 104 52, 108 34') + P('M98 40 C 98 28, 112 24, 116 32 C 118 38, 108 40, 108 34') + P('M112 26 L118 18 M118 18 L114 16 M118 18 L122 16'),
  dagger: () => P('M100 26 L109 118 L100 134 L91 118 Z') + P('M100 30 L100 128') + P('M72 124 Q100 116 128 124') + P('M94 128 L94 162 L106 162 L106 128') + `<circle pathLength="1" cx="100" cy="170" r="8"/>` +
    petals(76, 150, 5, 16, 8) + P('M84 158 C 92 166, 96 172, 92 182'),
  heart: () => P('M100 160 C 42 122, 40 62, 80 64 C 92 66, 100 78, 100 88 C 100 78, 108 66, 120 64 C 160 62, 158 122, 100 160 Z') + P('M100 160 C 60 130, 62 86, 84 80') + P('M30 110 C 50 104, 60 112, 72 106') + P('M128 106 C 140 112, 150 104, 170 110'),
  peaks: () => P('M28 150 L72 82 L96 116 L124 66 L172 150') + P('M72 82 L80 96 L66 100 Z') + `<circle pathLength="1" cx="148" cy="56" r="12"/>` + P('M28 160 C 60 154, 90 166, 120 160 S 160 154, 172 160'),
  script: () => `<text x="100" y="116" text-anchor="middle" font-family="Bodoni Moda, Georgia, serif" font-style="italic" font-size="44" fill="currentColor">breathe</text>` + P('M52 130 C 80 138, 120 138, 148 128') + star(160, 88, 5),
  wave: () => P('M26 128 C 46 84, 82 80, 94 110 C 100 128, 124 130, 130 112 C 134 98, 122 88, 112 94 C 104 100, 110 112, 118 108') + P('M26 140 C 60 134, 80 146, 110 140 S 160 132, 176 140') + P('M26 152 C 60 146, 80 158, 110 152 S 160 144, 176 152') + `<circle pathLength="1" cx="150" cy="70" r="16"/>`,
};
const svgFor = (k, sw = 1.6) => `<svg viewBox="0 0 200 200" class="design" style="stroke:currentColor;stroke-width:${sw}">${DESIGNS[k]()}</svg>`;

$$('[data-art]').forEach(el => el.innerHTML = svgFor(el.dataset.art, 1.4));
const TONES = ['#f2d6c4', '#e2b493', '#c48b66', '#8f5b3c', '#5b3827'];
const savedTone = TONES.includes(ls.get('ax-tone')) ? ls.get('ax-tone') : TONES[1];

/* ---------- hero: ink preview (signature) ---------- */
if ($('#heroArt')) {
const heroArt = $('#heroArt'); heroArt.innerHTML = DESIGNS.bloom();
const strokes = $$('path,circle', heroArt);
/* shading: the needlework that makes the healed stage read as real ink (crisp, no blur) */
(() => {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const f = n => n.toFixed(1), dots = { s: '', m: '' }; let veins = '';
  const dot = (x, y, k) => dots[k] += `M${f(x)} ${f(y)}h.01`;
  const petal = (deg, len, w, n, from) => {
    const a = deg * Math.PI / 180, at = (r, o) => [100 + Math.sin(a) * r + Math.cos(a) * o, 78 - Math.cos(a) * r + Math.sin(a) * o];
    const half = r => w * .62 * Math.sin(Math.PI * Math.pow(r / len, .85));
    [-.5, 0, .5].forEach(k => { const r1 = from + 2, r2 = len * (k ? .74 : .86), A = at(r1, half(r1) * k * .6), B = at(r2, half(r2) * k), C = at((r1 + r2) / 2, half((r1 + r2) / 2) * k * 1.15); veins += `M${A.map(f)}Q${C.map(f)} ${B.map(f)}`; });
    for (let i = 0; i < n; i++) { const q = Math.pow(rnd(), 1.7), r = from + q * (len * .93 - from), o = (rnd() * 2 - 1) * half(r) * .86; dot(...at(r, o), q < .4 ? 'm' : 's'); }
  };
  for (let i = 0; i < 7; i++) { petal(i * 360 / 7, 46, 22, 64, 20); petal(25 + i * 360 / 7, 26, 12, 22, 7); }
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 5; dot(100 + Math.cos(a) * r, 78 + Math.sin(a) * r, 'm'); }
  const leaf = (x1, y1, x2, y2) => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, pt = (k, o) => [x1 + dx * k + nx * o, y1 + dy * k + ny * o];
    veins += `M${pt(.04, 0).map(f)}L${pt(.9, 0).map(f)}`;
    [.25, .42, .59, .74].forEach(k => [-1, 1].forEach(s => { veins += `M${pt(k, 0).map(f)}L${pt(k + .13, s * 3.6 * Math.sin(Math.PI * k)).map(f)}`; }));
    for (let i = 0; i < 60; i++) { const k = .05 + Math.pow(rnd(), 1.4) * .8; dot(...pt(k, (rnd() * 2 - 1) * 4.6 * Math.sin(Math.PI * k)), k < .4 ? 'm' : 's'); }
  };
  leaf(100, 140, 64, 108); leaf(101, 162, 138, 132);
  heroArt.insertAdjacentHTML('beforeend', `<g id="heroShade" style="opacity:0"><path d="${veins}" stroke-width=".9" opacity=".75"/><path d="${dots.m}" stroke-width="1.7" opacity=".85"/><path d="${dots.s}" stroke-width="1.15" opacity=".7"/></g>`);
})();
const shadeG = $('#heroShade');
TONES.forEach((c, i) => { const b = document.createElement('button'); b.style.setProperty('--c', c); b.setAttribute('aria-label', 'Skin tone ' + (i + 1)); if (c === savedTone) b.classList.add('on');
  b.onclick = () => { $$('#tones button').forEach(x => x.classList.remove('on')); b.classList.add('on'); $('#skin').style.setProperty('--skin', c); ls.set('ax-tone', c); }; $('#tones').append(b); });
$('#skin').style.setProperty('--skin', savedTone);
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; };
const STAGE_TXT = [
  'Stencil: the design sits on your skin in purple first, so you can check the size and spot before any ink.',
  'Fresh ink: crisp and bold, with a little redness around it. Totally normal for the first days.',
  'Healed: the redness is gone and the ink has settled in. The black looks matte, with the fine lines and dot shading still clear.'];
function setStage(v) {
  let col, sw, filt, red;
  if (v <= 1) { col = mix('#7b61ff', '#141016', v); sw = 1.4 + .8 * v; filt = `drop-shadow(0 0 ${(1 - v) * 1.4}px rgba(123,97,255,${.8 * (1 - v)}))`; red = v; }
  else { const t = v - 1; col = mix('#141016', '#25232c', t); sw = 2.2 - .35 * t; filt = 'none'; red = 1 - t; }
  shadeG.style.opacity = Math.max(0, Math.min(1, (v - .35) / .65)).toFixed(2);
  heroArt.style.stroke = col; heroArt.style.fill = col; heroArt.style.strokeWidth = sw; heroArt.style.filter = filt; heroArt.style.opacity = v <= 1 ? .9 + .1 * v : 1 - .04 * (v - 1);
  $('#red').style.opacity = (red * .9).toFixed(2);
  const s = Math.round(v); $('#stageTxt').textContent = STAGE_TXT[s];
  $$('.stage-labels span').forEach(x => x.classList.toggle('on', +x.dataset.s === s));
}
/* any touch by the visitor wins: it stops the running animation and finishes the trace */
let stageAnim = 0, touched = false;
const takeOver = () => { touched = true; stageAnim++; finishTrace(); };
$('#stage').addEventListener('input', e => { takeOver(); setStage(+e.target.value); });
$('#stage').addEventListener('pointerdown', takeOver);
$$('.stage-labels span').forEach(s => s.onclick = () => { takeOver(); animateStage(+s.dataset.s); });
$('#skin').onclick = () => { takeOver(); animateStage((Math.round(+$('#stage').value) + 1) % 3); };
function animateStage(to) { const id = ++stageAnim, from = +$('#stage').value, t0 = performance.now(); const step = n => { if (id !== stageAnim) return; const k = Math.max(0, Math.min(1, (n - t0) / 700)), e = 1 - Math.pow(1 - k, 3), v = from + (to - from) * e; $('#stage').value = v; setStage(v); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
setStage(0);

let traceId = 0;
function finishTrace() { traceId++; $('#tip').style.opacity = 0; strokes.forEach(p => { p.style.strokeDasharray = 'none'; p.style.strokeDashoffset = 0; }); }
function trace() {
  const id = ++traceId, tip = $('#tip'), box = $('#skin').getBoundingClientRect(), svgBox = heroArt.getBoundingClientRect();
  strokes.forEach(p => { p.style.strokeDasharray = 1; p.style.strokeDashoffset = 1; });
  if (reduce) { finishTrace(); return; }
  tip.style.opacity = 1; let i = 0;
  const per = 2600 / strokes.length;
  const run = () => {
    if (id !== traceId) return;
    if (i >= strokes.length) { tip.style.opacity = 0; return; }
    const p = strokes[i], len = p.getTotalLength(), t0 = performance.now();
    const fr = n => {
      if (id !== traceId) return;
      const k = Math.max(0, Math.min(1, (n - t0) / per));
      p.style.strokeDashoffset = 1 - k;
      const pt = p.getPointAtLength(len * k), m = p.getCTM && p.getScreenCTM();
      if (m) { const sp = new DOMPoint(pt.x, pt.y).matrixTransform(m), b = $('#skin').getBoundingClientRect(); tip.style.transform = `translate(${sp.x - b.left}px,${sp.y - b.top}px)`; }
      if (k < 1) requestAnimationFrame(fr); else { p.style.strokeDasharray = 'none'; i++; run(); }
    };
    requestAnimationFrame(fr);
  };
  run();
}
$('#redraw').onclick = () => { touched = true; animateStage(0); trace(); };
setTimeout(() => { if (!touched) trace(); }, ss.get('ax-intro-done') ? 300 : 1500); ss.set('ax-intro-done', 1);
// after first trace, gently show the full journey once
setTimeout(() => { if (!touched) animateStage(1); }, 4600);

/* ---------- hero ink-in-water canvas ---------- */
(() => {
  const c = $('#smoke'), x = c.getContext('2d'); let W, H, dpr, blobs = [], vis = true;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 1.5); W = c.offsetWidth; H = c.offsetHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const cols = ['138,114,255', '233,168,143', '90,70,180', '182,166,255'];
  for (let i = 0; i < 26; i++) blobs.push({ x: Math.random(), y: Math.random(), r: 80 + Math.random() * 220, a: Math.random() * 6.28, s: .0004 + Math.random() * .0008, c: cols[i % 4], o: .05 + Math.random() * .08 });
  new IntersectionObserver(e => vis = e[0].isIntersecting).observe(c);
  const draw = t => {
    requestAnimationFrame(draw); if (!vis) return;
    x.clearRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
    blobs.forEach((b, i) => {
      b.a += b.s * 16; const px = (b.x + Math.sin(b.a + i) * .06) * W, py = (b.y + Math.cos(b.a * .8 + i) * .08) * H;
      const g = x.createRadialGradient(px, py, 0, px, py, b.r); g.addColorStop(0, `rgba(${b.c},${b.o})`); g.addColorStop(1, `rgba(${b.c},0)`);
      x.fillStyle = g; x.beginPath(); x.arc(px, py, b.r, 0, 6.29); x.fill();
    });
  };
  if (!reduce) requestAnimationFrame(draw); else draw(0);
})();

/* ---------- marquee ---------- */
const MQ = ['First tattoos welcome', 'Women-owned', 'LGBTQ+ friendly', 'Neat, careful work', 'Aftercare that helps', 'Glen Austin, Midrand'];
$('#mq').innerHTML = [...MQ, ...MQ].map(t => `<span>${t}</span>`).join('');
}

/* ---------- gallery ---------- */
const lb = $('#lb');
if ($('#gallery')) {
const WORK = [
  { k: 'bloom', s: 'Floral', bg: '#efe3d6', h: 'tall' }, { k: 'moon', s: 'Fine line', bg: '#d9c9e8' }, { k: 'script', s: 'Script', bg: '#f3ece4' },
  { k: 'butterfly', s: 'Fine line', bg: '#e9cdbf' }, { k: 'dagger', s: 'Blackwork', bg: '#cfc6bd' }, { k: 'eye', s: 'Blackwork', bg: '#e6dccf' },
  { k: 'snake', s: 'Blackwork', bg: '#d8cbbf' }, { k: 'sun', s: 'Fine line', bg: '#f0d9b5' }, { k: 'heart', s: 'Fine line', bg: '#ecc8c0' },
  { k: 'peaks', s: 'Fine line', bg: '#d5dbe0' }, { k: 'wave', s: 'Floral', bg: '#cfdedb' }];
const gal = $('#gallery');
WORK.forEach((w, i) => {
  const b = document.createElement('button'); b.className = 'tile rv'; b.style.setProperty('--bg', w.bg); b.dataset.s = w.s; b.dataset.i = i;
  b.innerHTML = `<span class="tag">Placeholder · your photo here</span><div class="art" style="${i % 3 === 0 ? 'padding:24% 14%' : ''}">${svgFor(w.k)}</div><span class="cap"><span>Example ${String(i + 1).padStart(2, '0')}</span><i>${w.s}</i></span>`;
  b.onclick = () => openLb(i); gal.append(b);
});
['All', 'Fine line', 'Floral', 'Blackwork', 'Script'].forEach((f, i) => {
  const b = document.createElement('button'); b.textContent = f; if (!i) b.classList.add('on');
  b.onclick = () => { $$('#filters button').forEach(x => x.classList.remove('on')); b.classList.add('on'); $$('.tile').forEach(t => t.classList.toggle('hide', f !== 'All' && t.dataset.s !== f)); };
  $('#filters').append(b);
});

/* ---------- lightbox with zoom ---------- */
const pic = $('#lbPic'), stage = $('#lbStage');
let cur = 0, sc = 1, tx = 0, ty = 0;
const visibleIdx = () => $$('.tile:not(.hide)').map(t => +t.dataset.i);
function applyZ(anim) { pic.style.transition = anim ? 'transform .3s cubic-bezier(.22,1,.36,1)' : 'none'; pic.style.transform = `translate(${tx}px,${ty}px) scale(${sc})`; $('#zPct').textContent = Math.round(sc * 100) + '%'; }
function centre() { const r = stage.getBoundingClientRect(), w = pic.offsetWidth, h = pic.offsetHeight; tx = (r.width - w * sc) / 2; ty = (r.height - h * sc) / 2; }
function resetZ() { sc = 1; pic.style.position = 'absolute'; pic.style.left = pic.style.top = '0'; centre(); applyZ(false); }
function zoomAt(ns, cx, cy, anim = true) {
  ns = Math.max(1, Math.min(5, ns)); const r = stage.getBoundingClientRect(); cx ??= r.width / 2; cy ??= r.height / 2;
  tx = cx - (cx - tx) * ns / sc; ty = cy - (cy - ty) * ns / sc; sc = ns; if (sc === 1) centre(); applyZ(anim);
}
function showLb(i) { cur = i; const w = WORK[i]; pic.style.background = w.bg; pic.innerHTML = `<div class="art">${svgFor(w.k, 1.4)}</div>`; $('#lbCap').textContent = `Example ${String(i + 1).padStart(2, '0')} · ${w.s} · placeholder`; requestAnimationFrame(resetZ); }
function openLb(i) { showLb(i); lb.classList.add('show'); lock(true); }
function closeLb() { lb.classList.remove('show'); lock(false); }
function step(d) { const v = visibleIdx(), p = v.indexOf(cur); showLb(v[(p + d + v.length) % v.length]); }
$('#lbClose').onclick = closeLb; $('#lbPrev').onclick = () => step(-1); $('#lbNext').onclick = () => step(1);
$('#zIn').onclick = () => zoomAt(sc * 1.4); $('#zOut').onclick = () => zoomAt(sc / 1.4);
stage.addEventListener('wheel', e => { e.preventDefault(); const r = stage.getBoundingClientRect(); zoomAt(sc * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX - r.left, e.clientY - r.top, false); }, { passive: false });
const ptrs = new Map(); let pinch0 = 0, sc0 = 1, last = null, swipeX = null, lastTap = 0;
stage.addEventListener('pointerdown', e => { stage.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, e); last = e; swipeX = e.clientX;
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); sc0 = sc; }
  const now = Date.now(); if (now - lastTap < 280 && ptrs.size === 1) { const r = stage.getBoundingClientRect(); zoomAt(sc > 1.05 ? 1 : 2.5, e.clientX - r.left, e.clientY - r.top); } lastTap = now; });
stage.addEventListener('pointermove', e => { if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, e);
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), r = stage.getBoundingClientRect(); zoomAt(sc0 * d / pinch0, (a.clientX + b.clientX) / 2 - r.left, (a.clientY + b.clientY) / 2 - r.top, false); }
  else if (sc > 1 && last) { tx += e.clientX - last.clientX; ty += e.clientY - last.clientY; applyZ(false); }
  last = e; });
const up = e => { if (ptrs.size === 1 && sc === 1 && swipeX !== null) { const dx = e.clientX - swipeX; if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1); } ptrs.delete(e.pointerId); last = null; };
stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('show')) return;
  if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === '+' || e.key === '=') zoomAt(sc * 1.4); else if (e.key === '-') zoomAt(sc / 1.4); else if (e.key === '0') zoomAt(1);
});
}

/* ---------- placement explorer ---------- */
/* 3D body + hotspots live in js/body3d.js; this keeps the panel + size ring */
if ($('#psize')) {
let spot = { n: 'Inner wrist' };
function fillPanel(s) { spot = s; $('#pSide').textContent = s.s; $('#pName').textContent = s.n; $('#pNote').textContent = s.note; $('#pSize').textContent = s.size; $('#pCover').textContent = s.cover; $('#pHeal').textContent = s.heal; }
window.axFillPanel = fillPanel;
const psize = $('#psize');
const setRing = () => { const v = +psize.value; $('#psizeVal').textContent = v + ' cm'; const px = 10 + v / 30 * 74; $('#ring').style.width = $('#ring').style.height = px + 'px'; window.axSetSize && window.axSetSize(v); };
psize.oninput = setRing; setRing();
$('#usePlace').onclick = () => openWiz({ place: spot.n, size: +psize.value, step: 1 });
}

/* ---------- first tattoo steps light up ---------- */
const sio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('lit', e.isIntersecting)), { rootMargin: '-40% 0px -40% 0px' });
$$('.step').forEach(s => sio.observe(s));
$$('.qa button').forEach(b => b.onclick = () => b.parentElement.classList.toggle('open'));

/* ---------- aftercare ---------- */
if ($('#days')) {
const DAYS = [
  { k: 'Day 0', t: 'Session day', h: 'Leave it wrapped', li: ['Keep the wrap on for as long as your artist says.', 'Wash your hands before you touch it, every time.', 'Gently wash with lukewarm water and a mild, unscented soap.', 'Pat dry with clean paper towel. Never rub.'] },
  { k: 'Days 1–3', t: 'Fresh', h: 'Clean and thin', li: ['Wash it two or three times a day.', 'Apply a very thin layer of the aftercare cream your artist recommends.', 'Some redness, warmth and weeping ink is normal.', 'Sleep on clean sheets, and don\'t let it stick to fabric.'] },
  { k: 'Days 4–14', t: 'Peeling', h: 'Hands off', li: ['It will itch and flake. Don\'t pick or scratch it.', 'A light tap or a little cream helps with the itch.', 'No swimming pools, the sea, baths or saunas yet.', 'Keep it out of direct sun.'] },
  { k: 'Weeks 2–4', t: 'Settling', h: 'Almost there', li: ['The surface heals first. It can look a little cloudy, which settles.', 'Keep moisturising lightly.', 'Once healed, use sunscreen on it to keep the lines crisp.', 'Send us a healed photo. We love seeing them.'] }];
DAYS.forEach((d, i) => { const b = document.createElement('button'); b.innerHTML = `<b>${d.k}</b>${d.t}`; if (!i) b.classList.add('on');
  b.onclick = () => { $$('#days button').forEach(x => x.classList.remove('on')); b.classList.add('on'); showDay(i); }; $('#days').append(b); });
function showDay(i) { const d = DAYS[i]; $('#dayCard').innerHTML = `<span class="mono" style="color:var(--stencil2)">${d.k}</span><h3>${d.h}</h3><ul>${d.li.map(l => `<li>${l}</li>`).join('')}</ul>`; }
showDay(0);

const MSGS = [
  { w: 'Today · 2 hours after your session' },
  { t: 'Hi Lerato, thank you for coming in today! 🖤 Here\'s your aftercare in short:\n\n1. Keep the wrap on as advised\n2. Wash gently with clean hands and unscented soap\n3. Pat dry, then a thin layer of cream\n\nFull guide: <a>aesthetix-ink/aftercare</a>', tm: '16:12' },
  { w: 'Day 3' },
  { t: 'Morning Lerato! How\'s the new tattoo feeling? A bit of redness and flaking is normal. If anything worries you, just reply here.', tm: '09:00' },
  { me: 1, t: 'All good, it\'s itchy but I\'m not touching it 😅', tm: '09:14' },
  { w: 'Day 14' },
  { t: 'Two weeks in! 🎉 Send us a photo when you can, we love seeing it heal. Pools and sun are still a no for a little longer.', tm: '10:00' },
  { w: 'Week 4' },
  { t: 'All healed? If you enjoyed your experience, a Google review means the world to us: <a>Leave a review</a>', tm: '10:00' }];
let playId = 0;
async function playThread() {
  const id = ++playId, th = $('#thread'); th.innerHTML = '';
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  for (const m of MSGS) {
    if (id !== playId) return;
    if (m.w) { th.insertAdjacentHTML('beforeend', `<div class="when">${m.w}</div>`); await wait(350); continue; }
    if (!m.me) { th.insertAdjacentHTML('beforeend', '<div class="typing" id="typ"><i></i><i></i><i></i></div>'); th.scrollTop = th.scrollHeight; await wait(1000); $('#typ')?.remove(); }
    else await wait(700);
    if (id !== playId) return;
    th.insertAdjacentHTML('beforeend', `<div class="bub${m.me ? ' me' : ''}">${m.t.replace(/\n/g, '<br>')}<small>${m.tm}${m.me ? '' : ' · auto'}</small></div>`);
    th.scrollTop = th.scrollHeight; await wait(500);
  }
}
let played = false;
new IntersectionObserver(es => { if (es[0].isIntersecting && !played) { played = true; playThread(); } }, { threshold: .35 }).observe($('.phone'));
$('#replay').onclick = playThread;
}

/* ---------- reveal ---------- */
const rvs = $$('.rv');
rvs.forEach(el => { if (el.getBoundingClientRect().top > innerHeight) el.classList.add('pre'); });
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('pre'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
rvs.forEach(el => rio.observe(el));

/* ---------- speed dial ---------- */
const dial = $('#dial');
$('#dialBtn').onclick = e => { e.stopPropagation(); const o = dial.classList.toggle('open'); $('#dialBtn').setAttribute('aria-expanded', o); $('#dialBtn .lbl').textContent = o ? 'Close' : 'Contact us'; };
document.addEventListener('click', e => { if (!dial.contains(e.target) && dial.classList.contains('open')) $('#dialBtn').click(); });

/* ---------- modals ---------- */
const openOv = el => { el.classList.add('show'); lock(true); };
const closeOv = el => { el.classList.remove('show'); lock(false); };
$$('.overlay').forEach(o => { o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-close]')) closeOv(o); }); });
document.addEventListener('click', e => { const p = e.target.closest('[data-phone]'); if (p) { e.preventDefault(); if (dial.classList.contains('open')) $('#dialBtn').click(); openOv($('#phoneOv')); } });
$('#copyNum').onclick = () => copy('+27 76 199 8650', 'Number copied');
$('#menuBtn').onclick = () => openOv($('#menuOv'));
document.addEventListener('keydown', e => {
  if (lb && lb.classList.contains('show')) return;
  if (e.key === 'Escape') { $$('.overlay.show').forEach(closeOv); if (dial.classList.contains('open')) $('#dialBtn').click(); }
});

/* ---------- consult wizard ---------- */
const STYLES = ['Fine line', 'Script / lettering', 'Floral', 'Blackwork', 'Small symbol', 'Custom design', 'Touch-up', 'Not sure yet', 'Other'];
const PLACES = ['Forearm', 'Inner wrist', 'Upper arm', 'Collarbone', 'Ribs', 'Thigh', 'Ankle', 'Behind the ear', 'Back of neck', 'Shoulder blade', 'Spine', 'Back of arm', 'Calf', 'Not sure yet', 'Other'];
const st = { style: new Set(), place: new Set(), ink: 'Black & grey', first: '', time: 'Flexible', files: [] };
function chips(box, list, key, multi, round) {
  const el = $(box); el.innerHTML = '';
  list.forEach(v => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ck' + (round ? ' round' : ''); b.innerHTML = `<span class="box">${ICON_TICK}</span>${v}`; b.dataset.v = v;
    b.onclick = () => {
      if (multi) { const s = st[key]; const ns = v === 'Not sure yet';
        if (s.has(v)) s.delete(v); else { if (ns) s.clear(); else s.delete('Not sure yet'); s.add(v); } }
      else st[key] = v;
      sync(); if (v === 'Other' && (multi ? st[key].has('Other') : true)) setTimeout(() => $(key === 'style' ? '#styleOther' : '#placeOther').focus(), 30);
    }; el.append(b); });
}
chips('#optStyle', STYLES, 'style', true); chips('#optPlace', PLACES, 'place', true);
chips('#optInk', ['Black & grey', 'Colour', 'Not sure yet'], 'ink', false, true);
chips('#optFirst', ['Yes, my first', 'No, I have some'], 'first', false, true);
chips('#optTime', ['Morning', 'Afternoon', 'Flexible'], 'time', false, true);
function sync() {
  $$('#optStyle .ck').forEach(b => b.classList.toggle('on', st.style.has(b.dataset.v)));
  $$('#optPlace .ck').forEach(b => b.classList.toggle('on', st.place.has(b.dataset.v)));
  $$('#optInk .ck').forEach(b => b.classList.toggle('on', st.ink === b.dataset.v));
  $$('#optFirst .ck').forEach(b => b.classList.toggle('on', st.first === b.dataset.v));
  $$('#optTime .ck').forEach(b => b.classList.toggle('on', st.time === b.dataset.v));
  $('#styleCount').textContent = st.style.size ? st.style.size + ' selected' : '';
  $('#placeCount').textContent = st.place.size ? st.place.size + ' selected' : '';
  $('#styleOther').classList.toggle('show', st.style.has('Other'));
  $('#placeOther').classList.toggle('show', st.place.has('Other'));
  buildMsg();
}
const fSize = $('#fSize'); fSize.oninput = () => { $('#fSizeVal').textContent = 'About ' + fSize.value + ' cm'; buildMsg(); };
const today = new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Johannesburg' }));
$('#fDate').min = today.toISOString().slice(0, 10);
['#fIdea', '#fName', '#styleOther', '#placeOther', '#fDate'].forEach(s => $(s).addEventListener('input', buildMsg));
$('#fFiles').onchange = e => { [...e.target.files].forEach(f => { if (st.files.length < 8) st.files.push({ f, u: URL.createObjectURL(f) }); }); e.target.value = ''; renderUps(); };
function renderUps() { const ups = $$('[data-ups]'), n = st.files.length; if (n) $('#wizErr').textContent = '';
  $('#picNote').hidden = !n; $('#picNote').textContent = n ? `WhatsApp can't attach ${n > 1 ? 'pictures' : 'a picture'} for you. Once the chat opens, add your ${n > 1 ? n + ' pictures' : 'picture'} and send.` : '';
  ups.forEach(u => u.innerHTML = st.files.map((x, i) => `<div class="th"><img src="${x.u}" alt="Reference ${i + 1}"><button type="button" data-rm="${i}" aria-label="Remove">×</button></div>`).join(''));
  $$('[data-ups] [data-rm]').forEach(b => b.onclick = () => { URL.revokeObjectURL(st.files[+b.dataset.rm].u); st.files.splice(+b.dataset.rm, 1); renderUps(); }); buildMsg(); }
const list = (set, otherSel) => [...set].map(v => v === 'Other' ? ($(otherSel).value.trim() || 'Other') : v).join(', ');
function buildMsg() {
  const d = $('#fDate').value ? new Date($('#fDate').value + 'T12:00').toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : 'Flexible';
  const name = $('#fName').value.trim();
  const lines = [
    `Hi Aesthetix_Ink! I'd like to book a tattoo consult.`, ' ',
    name && `Name: ${name}`,
    `Idea: ${$('#fIdea').value.trim() || (st.files.length ? 'I have a picture to show you' : '-')}`,
    st.style.size && `Style: ${list(st.style, '#styleOther')}`,
    st.place.size && `Placement: ${list(st.place, '#placeOther')}`,
    `Size: about ${fSize.value} cm`,
    `Ink: ${st.ink}`,
    st.first && `First tattoo: ${st.first.startsWith('Yes') ? 'Yes' : 'No'}`,
    $('#fDate').value ? `Preferred date: ${d}, ${st.time.toLowerCase()}` : `Preferred date: flexible${st.time === 'Flexible' ? '' : ', ' + st.time.toLowerCase() + 's'}`,
    st.files.length ? `Reference images: ${st.files.length} (sending them in this chat now)` : '',
  ].filter(Boolean);
  const msg = lines.join('\n').replace('\n \n', '\n\n');
  $('#msgPrev').textContent = msg; $('#sendWa').href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
  return msg;
}
let ws = 1;
function goStep(n) { ws = n; $$('.wstep').forEach(s => s.classList.toggle('on', +s.dataset.step === n)); $('#wizBar').style.width = n * 25 + '%'; $('#wizStepLbl').textContent = `Step ${n} of 4`;
  $('#wizBack').style.visibility = n === 1 ? 'hidden' : 'visible'; $('#wizNext').style.display = n === 4 ? 'none' : ''; $('#wizErr').textContent = ''; buildMsg(); $('#wizOv .sheet').scrollTop = 0; }
function check(n) {
  if (n === 1) { if (!$('#fIdea').value.trim() && !st.files.length) return 'Describe your idea, or upload a picture of it.'; if (st.style.has('Other') && !$('#styleOther').value.trim()) return 'Describe the "Other" style, or untick it.'; }
  if (n === 2) { if (!st.place.size) return 'Pick at least one placement (or "Not sure yet").'; if (st.place.has('Other') && !$('#placeOther').value.trim()) return 'Tell us where for "Other", or untick it.'; }
  if (n === 3) { if (!st.first) return 'Let us know if this is your first tattoo.'; }
  return '';
}
$('#wizNext').onclick = () => { const e = check(ws); if (e) { $('#wizErr').textContent = e; return; } goStep(ws + 1); };
$('#wizBack').onclick = () => goStep(Math.max(1, ws - 1));
$('#copyMsg').onclick = () => copy(buildMsg(), 'Message copied');
$('#sendWa').addEventListener('click', e => { if (!$('#fName').value.trim()) { e.preventDefault(); $('#wizErr').textContent = 'Add your name so we know who we\'re chatting to.'; return; } if (st.files.length) toast('Remember to attach your pictures in WhatsApp'); });
function openWiz(o = {}) {
  [o.style, o.style2].filter(Boolean).forEach(v => { st.style.delete('Not sure yet'); st.style.add(v); });
  if (o.idea) { $('#fIdea').value = o.idea; }
  if (o.place) { st.place.delete('Not sure yet'); st.place.add(o.place);
    if (!PLACES.includes(o.place)) { PLACES.splice(PLACES.length - 2, 0, o.place); chips('#optPlace', PLACES, 'place', true); } }
  if (o.size) { fSize.value = o.size; $('#fSizeVal').textContent = 'About ' + o.size + ' cm'; }
  if (o.first) st.first = 'Yes, my first';
  $$('.overlay.show').forEach(closeOv);
  sync(); goStep(1); openOv($('#wizOv')); setTimeout(() => $('#fIdea').focus({ preventScroll: true }), 350);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-consult]'); if (!b) return; e.preventDefault(); openWiz({ style: b.dataset.style, style2: b.dataset.style2, idea: b.dataset.idea, first: b.dataset.first }); if (b.dataset.idea) toast('Design added to your consult request'); });
sync(); goStep(1);
})();
