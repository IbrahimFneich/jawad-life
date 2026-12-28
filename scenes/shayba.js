(() => {
// ---------- the figure kit: faceless men, beasts and labels for shayba, sayd and sidra (S.shayba.F; this file loads first) ----------
// blob/limb/man/manM/SIT/sit/glow/beast/label/stars copied from rida-life/scenes/hisn.js (its kit S.hisn.F, itself from
// kazim-life/scenes/sath.js); sitM is ours. Units of man(): a man = 1 = his standing height; y up is negative; facing +x.
// No face is ever drawn; al-Jawad is drawn only by Holy.draw (scenes/holy.js, who 'jawad'), never by this kit.
const L = (a, b, k) => a + (b - a) * k;
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0];
  g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
    A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]);
  }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]);
  for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]);
  g.closePath();
}
// a man on foot. pose 0 standing, 1 walking (ph); o.lamp: a hand held out and up (o.up 0..1 raises it; returns its
// point in px); o.bow 0..1 bends him forward from the hips; rim: a light edge laid under the fill, offset (o.rx, o.ry)
function man(g, x, y, h, dir, o, col, rim) {
  const pose = o.pose || 0, s = pose === 1 ? Math.sin(o.ph || 0) : 0, parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  const hx = .02, hy = -.92;
  if (pose === 1) { limb(P(), [[-.02, -.4], [-.04 + s * .1, -.2], [-.05 + s * .16, 0]], [.05, .04, .035]); limb(P(), [[.02, -.4], [.03 - s * .1, -.2], [.05 - s * .16, 0]], [.05, .04, .035]); }
  const up = [], P2 = () => { const q = new Path2D(); up.push(q); return q; };
  blob(P(), [[-.13 - s * .02, pose === 1 ? -.3 : 0], [-.15, -.35], [-.14, -.5], [.14, -.5], [.14, -.32], [.13 + s * .02, pose === 1 ? -.3 : 0]]);
  blob(P2(), [[-.15, -.46], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.46]]);
  P2().arc(hx, hy, .068, 0, TAU);
  blob(P2(), [[hx - .04, hy - .06], [hx - .12, hy + .02], [hx - .12, hy + .14], [hx - .06, hy + .1], [hx - .02, hy + .03]]);
  let lp = null;
  if (o.lamp) { const u = o.up || 0; limb(P2(), [[.06, -.8], [.2, -.7 - u * .14], [.29, -.62 - u * .3]], [.04, .035, .03]); lp = [.3, -.64 - u * .3]; }
  const bow = (o.bow || 0) * .9;
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  const paint = (fill) => {
    g.fillStyle = fill; parts.forEach((q) => g.fill(q));
    g.save(); g.translate(0, -.48); g.rotate(bow); g.translate(0, .48); up.forEach((q) => g.fill(q)); g.restore();
  };
  if (rim) { g.save(); g.translate(o.rx || 0, o.ry ?? -.016); paint(rim); g.restore(); }
  paint(col);
  g.restore();
  if (!lp) return null;
  const c = Math.cos(bow), sn = Math.sin(bow), ly = lp[1] + .48;
  return [x + (lp[0] * c - ly * sn) * h * dir, y + (lp[0] * sn + ly * c - .48) * h];
}
// man() made to read as a man and not a veiled woman: broad shoulders, a turban wound over the head (the hood hangs as
// its tail) with the turn of its cloth, and a sash, all turning with the bow. o.tc: the turban's own colour.
const SHOULDERS = [[-.17, -.7], [-.165, -.79], [-.12, -.845], [-.04, -.865], [.07, -.865], [.13, -.84], [.165, -.79], [.17, -.7], [.13, -.66], [-.13, -.66]];
const turbanOf = (g) => {
  g.beginPath(); g.ellipse(.022, -.962, .09, .05, -.06, 0, TAU); g.fill(); // the turban's wound band
  g.beginPath(); g.ellipse(.03, -.997, .062, .034, -.06, 0, TAU); g.fill(); // its crown
};
const clothOf = (g) => {
  g.strokeStyle = 'rgba(160,134,98,.78)'; g.lineWidth = .011; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-.058, -.95); g.quadraticCurveTo(.02, -.99, .105, -.965); g.moveTo(-.05, -.928); g.quadraticCurveTo(.03, -.955, .108, -.94); g.stroke();
};
function manM(g, x, y, h, dir, o, col, rim) {
  const hp = man(g, x, y, h, dir, o, col, rim), sw = o.pose === 1 ? Math.sin(o.ph || 0) : 0;
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.translate(0, -.48); g.rotate((o.bow || 0) * .9); g.translate(0, .48);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); blob(g, SHOULDERS); g.fill();
    turbanOf(g);
    g.restore();
  };
  if (rim) shape(rim, o.rx || 0, o.ry ?? -.016);
  shape(col, 0, 0);
  if (o.tc) { g.fillStyle = o.tc; turbanOf(g); }
  clothOf(g);
  g.fillStyle = '#3a2c1e'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .052); // the sash
  g.beginPath(); g.moveTo(.09, -.49); g.lineTo(.135, -.37); g.lineTo(.1, -.36); g.lineTo(.07, -.48); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,214,150,.18)'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .008);
  g.restore();
  return hp;
}
// a seated man, cross-legged, one Path2D made once and placed by setTransform; h = standing height
const SIT = new Path2D();
blob(SIT, [[-.27, 0], [-.3, -.08], [-.2, -.16], [-.17, -.3], [-.17, -.4], [-.13, -.47], [-.05, -.5], [.05, -.5], [.13, -.47], [.17, -.4], [.17, -.3], [.2, -.16], [.3, -.08], [.27, 0]]);
SIT.moveTo(.072, -.55); SIT.arc(0, -.55, .072, 0, TAU);
SIT.moveTo(.088, -.585); SIT.ellipse(0, -.585, .088, .05, 0, 0, TAU);
const sit = (g, x, y, h, col) => { g.save(); g.translate(x, y); g.scale(h, h); g.fillStyle = col; g.fill(SIT); g.restore(); };
// a seated man whose turban has its own colour (the old man's pale turban on the cover: art)
const sitM = (g, x, y, h, col, tc) => {
  sit(g, x, y, h, col);
  if (tc) { g.save(); g.translate(x, y); g.scale(h, h); g.fillStyle = tc; g.beginPath(); g.ellipse(0, -.585, .088, .05, 0, 0, TAU); g.fill(); g.restore(); }
};
// a soft round light, made once per colour, drawn with 'lighter' by the caller
const glows = {};
function glowSprite(c) {
  if (glows[c]) return glows[c];
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(.25, `rgba(${c},.42)`); q.addColorStop(.6, `rgba(${c},.1)`); q.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  return (glows[c] = cv);
}
const glow = (g, x, y, r, c, a) => { if (r <= 0 || a <= 0) return; g.globalAlpha = Math.min(1, a); g.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
// a side-on equid (mule by default; horse: shorter ears, longer neck); faces +x, dir -1 mirrors; s = height at the withers
function beast(g, x, y, s, col, dir = 1, T = 0, walk = 0, horse = false) {
  g.save(); g.translate(x, y); g.scale(dir, 1); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  const legH = s * .52, by = -legH - s * .17;
  [[-.32, 0], [-.2, Math.PI], [.2, Math.PI], [.32, 0]].forEach(([lx, ph]) => {
    const sw = walk * Math.sin(T * 6 + ph) * s * .07;
    g.lineWidth = s * .075; g.beginPath(); g.moveTo(lx * s, by + s * .06); g.lineTo(lx * s + sw * .5, -legH * .45); g.stroke();
    g.lineWidth = s * .05; g.beginPath(); g.moveTo(lx * s + sw * .5, -legH * .45); g.lineTo(lx * s + sw, -s * .02); g.stroke();
  });
  g.beginPath(); g.ellipse(0, by, s * .46, s * .2, 0, 0, TAU); g.fill();
  const nx = s * .34, ny = by - s * .06, hx = s * .6, hy = by - s * (horse ? .48 : .4);
  g.lineWidth = s * .2; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(s * .46, by - s * .2, hx, hy); g.stroke();
  g.beginPath(); g.ellipse(hx + s * .1, hy + s * .07, s * .17, s * .075, .55, 0, TAU); g.fill();
  g.lineWidth = s * .035; [[-.02, .16], [.03, .14]].forEach(([ex, el]) => { g.beginPath(); g.moveTo(hx + ex * s, hy - s * .04); g.lineTo(hx + ex * s - s * .03, hy - s * (horse ? .1 : el + .04)); g.stroke(); });
  g.lineWidth = s * .04; g.beginPath(); g.moveTo(-s * .44, by - s * .05); g.quadraticCurveTo(-s * .56, by + s * .1, -s * (horse ? .54 : .5), by + s * (horse ? .36 : .3)); g.stroke();
  g.restore();
}
// a canvas label (plain words from the draft, or words cut from a checked caption), with a soft dark shadow under it
function label(g, txt, x, y, size, a, col = '243,217,143', font = FONT.naskh, weight = '', align = 'center') {
  if (a <= .01) return;
  g.font = `${weight}${weight ? ' ' : ''}${size.toFixed(1)}px ${font}`; g.textAlign = align; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt), tx = align === 'center' ? enFit(g, s, x) : x;
  if (window.EN?.on && align === 'right') { const w = g.measureText(s).width; if (w > x - 6) g.font = g.font.replace(/([\d.]+)px/, (m, v) => `${(v * (x - 6) / w).toFixed(1)}px`); } // English runs wider: a right-set label stays inside the frame
  g.fillStyle = `rgba(0,0,0,${(.6 * Math.min(1, a)).toFixed(3)})`; g.fillText(s, tx + 1, y + 1.5);
  g.fillStyle = `rgba(${col},${Math.min(1, a).toFixed(3)})`; g.fillText(s, tx, y);
}
function stars(g, list, w, hh, t, k = 1) {
  if (k <= 0) return;
  for (const s of list) { g.fillStyle = `rgba(232,236,226,${(s.a * Math.min(1, k) * (.65 + .35 * Math.sin(t * s.sp + s.ph))).toFixed(3)})`; g.fillRect(s.x * w, s.y * hh, s.r, s.r); }
}
const F = { L, mixc, rgb, blob, limb, man, manM, SIT, sit, sitM, glow, beast, label, stars };

// ---------- الغلاف «هذه الشيبة»: the Prophet's Mosque (al-Kafi 1:322 h12, Muhammad b. al-Hasan b. 'Ammar) ----------
// He sat with 'Ali b. Ja'far in Medina when Abu Ja'far came into the mosque, the Prophet's mosque; 'Ali b. Ja'far sprang
// up without sandals or cloak, kissed his hand and honoured him; «يا عمّ اجلس رحمك الله» / «يا سيّدي كيف أجلس وأنت قائم»;
// back at his place his companions rebuked him, «أنت عمّ أبيه…», and he, holding his beard, answered «… بل أنا له عبد».
// Ported from the approved draft (proto/preview/_script.js, drawHero): there a 36 s clock, here scroll progress p.
//   -.05–.21 the title; the arcade at the day's end; the old man seated among his companions, his sandals before him
//   .23–.5   caption 1: .27–.36 the boy comes in from the right; .36–.42 the old man springs up, unshod and uncloaked
//            (sandals and cloak stay at his place), and goes to him; .42–.46 he bows over the boy's hand;
//            «فقبّل يده وعظّمه» .43–.47, gone by .53
//   .52–.76  caption 2: «يا عمّ، اجلس رحمك الله» .55–.58, «يا سيّدي، كيف أجلس وأنت قائم؟» .58–.61, both gone by .67;
//            he straightens .62–.65 and goes back to his place .65–.7; the boy walks on to the left .66–.74;
//            the rebuke .7–.79
//   .77–1    caption 3: «لم يؤهّل هذه الشيبة، وأهّل هذا الفتى» / «بل أنا له عبد» from .8, held to the end
//   reduced motion (data-rest .97): the kiss and the saying on one still
// Invented (the gloss lists them): the arcade and its lamps, the hour and its rose light, the number of companions and
// their places, the sandals and cloak drawn at his place, the boy's held-out hand, his walking on afterwards, his height
// (smaller than the men: the report gives no age and calls him «هذا الفتى»). «وقبض على لحيته» is not drawn.
// Canvas words: the draft's labels, cut from the caption, nothing else.
const R0 = rng(195);
const MATES = Array.from({ length: 6 }, (_, i) => ({ dx: -.15 - i * .112 - R0() * .02, dy: (i % 2 ? 6 : -1) + R0() * 3, s: .92 + R0() * .1 }));

S.shayba = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    el.classList.toggle('en-gl', !!window.EN?.on && p >= .9); // English runs about twice the Arabic: the last panel shows its words, then its gloss alone (shayba.css)
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0d080d'; g.fillRect(0, 0, W, Hc);
    // a still page lets the stage grow with its stacked captions: the arcade keeps one screen at the stage's foot
    const H = Math.min(Hc, innerHeight), oy = Hc - H;
    g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t;
    // ----- the layout: the arcade on the left (desktop) or at the foot (phones) -----
    const U = wide ? Math.min(W * .42, H * .78) : Math.min(W * .95, H * .34);
    const vx = wide ? W * .27 : W * .52, gy = wide ? H * .84 : H * .86;
    // ----- the court beyond the arcade at the end of the day (art: the report names the mosque, not the hour) -----
    const top = gy - U;
    let q = g.createLinearGradient(0, top, 0, gy); q.addColorStop(0, '#1a0e19'); q.addColorStop(.5, '#55263f'); q.addColorStop(1, '#c0718a');
    g.fillStyle = q; g.fillRect(0, top, W, gy - top);
    g.globalCompositeOperation = 'lighter'; glow(g, vx - U * .5, gy - U * .05, U * .8, '255,170,150', .22); g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#2b1523'; g.fillRect(0, gy - U * .13, W, U * .13);
    // the arcade: a dark wall with arched bays, a hanging lamp in each pier's bay
    const bw = U * .5, pier = bw * .2, ay = gy - U * .56, rr = (bw - pier) / 2;
    const first = vx - bw / 2 - Math.ceil((vx + bw) / bw) * bw, n = Math.ceil((W - first) / bw) + 1;
    g.fillStyle = '#0d080d'; g.beginPath(); g.rect(0, -oy, W, gy + oy);
    for (let i = 0; i < n; i++) { const x0 = first + i * bw + pier / 2, x1 = x0 + bw - pier; g.moveTo(x0, gy); g.lineTo(x0, ay); g.arc((x0 + x1) / 2, ay, rr, Math.PI, 0); g.lineTo(x1, gy); g.closePath(); }
    g.fill('evenodd');
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i <= n; i++) {
      const cxb = first + i * bw + bw / 2, ly = ay - rr * .38, fl = reduced ? 1 : .9 + .1 * Math.sin(T * 4.3 + i * 2.1);
      glow(g, cxb, ly, U * .16, '255,196,130', .2 * fl);
    }
    g.globalCompositeOperation = 'source-over';
    for (let i = 0; i <= n; i++) {
      const px = first + i * bw, cxb = px + bw / 2, ly = ay - rr * .38, fl = reduced ? 1 : .9 + .1 * Math.sin(T * 4.3 + i * 2.1);
      g.fillStyle = '#26141f'; g.fillRect(px - pier * .75, ay - 2, pier * 1.5, 5);
      g.strokeStyle = 'rgba(150,100,70,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cxb, ay - rr); g.lineTo(cxb, ly); g.stroke();
      g.fillStyle = `rgba(255,220,170,${(.9 * fl).toFixed(3)})`; g.beginPath(); g.arc(cxb, ly, Math.max(1.5, U * .006), 0, TAU); g.fill();
    }
    q = g.createLinearGradient(0, gy, 0, H); q.addColorStop(0, '#2c1722'); q.addColorStop(1, '#0b080b');
    g.fillStyle = q; g.fillRect(0, gy, W, H - gy + 2);

    // ----- the people -----
    const fh = U * .3, sil = '#07040a', old = '#2b1a27', pale = 'rgba(226,220,208,.92)', rimc = 'rgba(255,180,160,.2)';
    const seatX = vx - U * .14, boyX1 = vx + U * .34, kissX = boyX1 - fh * .77; // his head bowed over the held-out hand
    // he comes in from the right and stands; then walks on past the circle and out of the frame (art)
    const enter = reduced ? 1 : ease.io(seg(p, .27, .36)), leave = reduced ? 0 : ease.io(seg(p, .66, .74));
    const bx = mix(mix(vx + U * .85, boyX1, enter), vx - U * 1.05, leave);
    const balpha = reduced ? 1 : Math.min(seg(p, .27, .29), 1 - seg(p, .72, .745));
    const bwalk = (enter > 0 && enter < 1) || (leave > 0 && leave < 1);
    // the old man: up (.36), to the boy, the bow, back (.7); a still page shows the kiss
    const away = reduced || (p > .36 && p < .7);
    const go = reduced ? 1 : ease.io(seg(p, .36, .42)), back = reduced ? 0 : ease.io(seg(p, .65, .7));
    const bow = reduced ? 1 : ease.io(seg(p, .42, .46)) * (1 - ease.io(seg(p, .62, .65)));
    // his companions, seated about his place (their number is art)
    for (const m of MATES) sit(g, seatX + m.dx * U, gy + m.dy, fh * m.s, sil);
    sit(g, seatX + U * .13, gy + 9, fh * .95, sil);
    // what he left at his place: his sandals, and his cloak («بلا حذاءٍ ولا رداء»)
    g.fillStyle = '#3a2416'; for (const dd of [0, .07]) { g.beginPath(); g.ellipse(seatX + fh * (.3 + dd), gy + 5 + dd * 30, fh * .05, fh * .022, .2, 0, TAU); g.fill(); }
    if (away) { g.fillStyle = '#40243a'; g.beginPath(); g.ellipse(seatX - fh * .02, gy - fh * .035, fh * .2, fh * .065, 0, 0, TAU); g.fill(); }
    if (balpha > 0 && window.Holy) Holy.draw(g, { who: 'jawad', pose: bwalk ? 'walk' : 'stand', x: bx, y: gy, h: fh * .8, t: T, phase: (T * .8) % 1, amb: .5, flip: true, alpha: balpha, glow: .55, arms: bow > .05 ? [[.1 + .32 * bow, -.5 - .18 * bow]] : undefined });
    if (away) {
      const X = mix(mix(seatX, kissX, go), seatX, back), moving = (go > 0 && go < 1) || (back > 0 && back < 1);
      manM(g, X, gy, fh * .96, back > 0 ? -1 : 1, { pose: moving ? 1 : 0, ph: T * 6, bow: bow * 1.2, tc: pale, rx: .02, ry: -.012 }, old, rimc);
    } else sitM(g, seatX, gy, fh, old, pale);

    // ----- the words: the draft's labels, cut from the captions -----
    const fs = Math.max(12.5, Math.min(20, U * .042)), big = Math.max(20, Math.min(38, U * .075)), light = '235,233,228';
    const kissA = reduced ? 0 : seg(p, .43, .47) * (1 - seg(p, .5, .53)); // a still keeps the saying alone (on phones the two would meet)
    label(g, 'فقبّل يده وعظّمه', (kissX + boyX1) / 2, gy - fh * 1.2, fs, kissA, light);
    label(g, 'يا عمّ، اجلس رحمك الله', boyX1 + fh * .1, gy - fh * 1.16, fs, reduced ? 0 : seg(p, .55, .58) * (1 - seg(p, .64, .67)));
    label(g, 'يا سيّدي، كيف أجلس وأنت قائم؟', kissX - fh * .3, gy - fh * 1.6, fs, reduced ? 0 : seg(p, .58, .61) * (1 - seg(p, .64, .67)), light);
    label(g, 'أنت عمّ أبيه، وأنت تفعل به هذا الفعل؟!', Math.max(seatX - U * .3, fs * 9.5), gy - fh * .92, fs * .9, reduced ? 0 : seg(p, .7, .73) * (1 - seg(p, .76, .79)), light);
    const say = reduced ? 1 : seg(p, .8, .85);
    if (say > 0) {
      // desktop: high over the arcade; phones: low, under the captions and the gloss
      const zx = wide ? vx - U * .04 : W * .5, zy = wide ? gy - U * .9 : gy - fh * 1.25;
      g.globalCompositeOperation = 'lighter'; glow(g, zx, zy - big * .3, U * .45, '243,200,110', .2 * say); g.globalCompositeOperation = 'source-over';
      label(g, 'بل أنا له عبد', zx, zy, big, say);
      label(g, 'لم يؤهّل هذه الشيبة، وأهّل هذا الفتى', zx, zy - big * 1.2, fs, say * .9, light);
    }
    // grain and a vignette
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; g.fillStyle = st.pat; g.fillRect(0, -oy, W, Hc); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    q = g.createRadialGradient(vx, gy - U * .3, Math.min(W, H) * .3, vx, gy - U * .3, Math.hypot(W, H) * .75);
    q.addColorStop(0, 'rgba(6,4,6,0)'); q.addColorStop(1, 'rgba(6,4,6,.45)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
