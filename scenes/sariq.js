(() => {
// يد السارق (Tafsir al-'Ayyashi 1:319–320: Zurqan, Ibn Abi Du'ad's man, from Ibn Abi Du'ad; a non-Imami chain and the
// book's chains cut by its copyist, so every caption carries the host's chip in the dashed style). A thief confessed and
// asked to be purified by the hadd; al-Mu'tasim gathered the jurists in his sitting, Abu Ja'far present, and asked where
// the hand is cut. Ibn Abi Du'ad: from the wrist (al-kursu'), with the verse of tayammum, and some agreed; others: from
// the elbow, with the verse of wudu'. al-Mu'tasim turned to Abu Ja'far; he asked to be excused; al-Mu'tasim swore him to
// answer: from the joint at the roots of the fingers, and the palm is left, for sujud is on seven members and «وَأَنَّ
// الْمَسَاجِدَ لِلَّهِ»: «وما كان لله لم يُقطع». al-Mu'tasim was pleased and so ruled; Ibn Abi Du'ad: «قامت قيامتي». The
// scene STOPS there (owner, 2026-11-12): nothing of the punishment is drawn, no blade, no block, no blood, no hand cut;
// the thief is last seen standing. What follows in the report belongs to chapter wafat and is not here in any form.
// One set, a pinhole camera in metres (x across, y up, z away), painted once per size (the shape of uthnun.js): al-Mu'tasim's
// iwan by day, a pointed vault, high windows in the left wall and the sun through them, two rows of jurists facing each
// other on mats along the walls, a carpet down the middle. al-Mu'tasim near, seated on a low dais, seen from behind (a
// plain wound turban, no cap); al-Jawad only by Holy.draw (who 'jawad', a grown youth: the report gives no age), seated at
// the far end facing the caliph; the jurists and the thief faceless men (S.shayba.F sitM/manM); the thief standing apart,
// unbound, the whole scene. Over the hall a page like a figure in a book of law (page() below): a forearm and hand in
// outline, no skin tone, nobody's own arm, with three marked lines (المرفق، الكرسوع، مفصل الأصابع), and a plain faceless
// man in sujud (sajid() below; not Holy.draw) whose seven points of contact light.
//   -.02–.125 (A) caption 1: the hall; the page comes up (.055–.085) and the arm on it, whole at once (never a part
//             of it drawn, which would read as a hand cut short, .07–.11); «في أيّ موضعٍ يجب أن يُقطع» over al-Mu'tasim (.045–.125)
//   .13–.255  (B) caption 2: al-Mu'tasim turns to the left row; Ibn Abi Du'ad lit (.135–.15), «من الكرسوع» over him; the
//             wrist line drawn (.15–.18); the men of his row lit with him («واتّفق معي على ذلك قوم», .2–.22)
//   .26–.385  (C) caption 3: he turns to the right row, lit (.265–.285); the elbow line drawn (.285–.315); «بل يجب
//             القطع من المرفق» over them
//   .39–.51   (D1) caption 4: the rows go dark; he turns to the far end, to Abu Ja'far (.395–.41, «فالتفت المعتصم»);
//             «اعفني عن هذا يا أمير المؤمنين» over Abu Ja'far, «أقسمت عليك بالله» over al-Mu'tasim
//   .515–.63  (D2) caption 5: the third line, gold, at the roots of the four fingers (.535–.565), the first two dimmed;
//             «فيُترك الكفّ» on the page by the palm
//   .635–.755 (E) caption 6: the arm moves up the page (.625–.655); the man in sujud comes up under it, whole (.645–.675); his
//             seven points light in the order of the hadith, face, hands, knees, feet (.675–.74), each pair named
//   .76–.885  (F) caption 7: a thread of gold from his palms to the palm of the arm (.775–.8); the palm lit and it stays
//             lit (.79–.825); the seven lights brighten together; «وما كان لله لم يُقطع» on the page
//   .89–1     (G) caption 8 and the gloss: the page stays as it is; «فأعجب المعتصم ذلك» over him; Ibn Abi Du'ad sinks and
//             darkens, «قامت قيامتي» over him (held); the thief still standing, unnamed. Nothing more.
//   reduced motion (data-rest .85): the page complete (three lines, palm lit, seven lights), the hall, the thief standing
// Invented (the gloss lists it): the iwan, its vault, windows, mats, carpet and daylight; the number of jurists (eight)
// and their two facing rows (Ibn Abi Du'ad and those who agreed on the left, the others on the right); Abu Ja'far's place
// and the thief's; al-Mu'tasim's back to us and the turns of his head; the page and everything on it (the arm's shape,
// the line colours, the thumb outside the third line, the seated man drawn in sujud, the seven lights, the palm's light).
// Canvas words: the three labels the brief lists, the names, the four members' names and words cut from the captions.
const R = rng(320);
const along = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mx3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const fade = (p, a0, a1, b0, b1) => seg(p, a0, a1) * (1 - seg(p, b0, b1)); // in over a0–a1, out over b0–b1
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const poly = (q, pts) => { q.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) q.lineTo(pts[i][0], pts[i][1]); q.closePath(); };
const fillPoly = (q, pts, fs) => { q.beginPath(); poly(q, pts); q.fillStyle = fs; q.fill(); };
const line = (q, a, b, w, col) => { q.strokeStyle = col; q.lineWidth = w; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); };
const lin = (q, x0, y0, x1, y1, stops) => { const gr = q.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const rad = (q, x, y, r0, r1, stops) => { const gr = q.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const hull = (pts) => { // Andrew's monotone chain, for a sun shaft's outline on screen
  const P0 = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of P0) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of P0.reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
};

// the hall (metres)
const XL = -3.9, XR = 3.9, YS = 3.6, ZN = 2.6, ZB = 13.8, DAIS = .32;
const MUT = [-.75, 4.15], JAW = [0, 10.9], THIEF = [.85, 7.6];
const ROW_L = [[-2.55, 6.6], [-2.55, 8.0], [-2.55, 9.4], [-2.55, 10.8]]; // Ibn Abi Du'ad first, then those who agreed
const ROW_R = [[2.55, 6.8], [2.55, 8.2], [2.55, 9.6], [2.55, 11.0]]; // «وقال آخرون»
const WIN = [5.2, 7.6, 10.0]; // the windows' centres in the left wall (z)
const SUN = [1, -.75, .15]; // the sun's way through them (per metre of fall)
const JCOL = [[40, 30, 30], [30, 30, 40], [38, 33, 26], [30, 27, 32]], JTC = ['#d6cab2', '#cbbfa6', '#ddd2bd', '#c4b79e'];
const P_TURN = .395; // «فالتفت المعتصم إلى أبي جعفر»

// the camera; phones squeeze the hall across (xs) and keep it in the lower part, under the captions and the page
function cam(W, H) {
  const wide = W > 640, f = wide ? Math.min(W * .56, H * .95) : Math.min(W * 1.18, H * .56);
  const vx = wide ? W * .3 : W * .5, vy = wide ? H * .39 : H * .63, ey = 3.4, xs = wide ? 1 : .72;
  return { wide, f, vx, vy, ey, xs, P: (x, y, z) => [vx + f * x * xs / z, vy - f * (y - ey) / z] };
}
// the pointed cross-section of the vault in the plane z, from (x0, ys) to (x1, ys): two arcs meeting at the crown
function pointed(P, z, x0, x1, ys, n = 16) {
  const hw = (x1 - x0) / 2, r = hw * 1.12, xm = (x0 + x1) / 2, cl = xm + (r - hw), cr = xm - (r - hw), tmax = Math.acos((cl - xm) / r), pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n * tmax; pts.push(P(cl - Math.cos(t) * r, ys + Math.sin(t) * r, z)); }
  for (let i = n; i >= 0; i--) { const t = i / n * tmax; pts.push(P(cr + Math.cos(t) * r, ys + Math.sin(t) * r, z)); }
  return pts;
}
// an arched opening in the plane z = Z0 between x0 and x1, springing at ys from yb; the same in the plane x = X0
function archZ(P, Z0, x0, x1, ys, yb = 0) {
  const r = (x1 - x0) / 2, xm = (x0 + x1) / 2, pts = [P(x0, yb, Z0), P(x0, ys, Z0)];
  for (let i = 1; i < 18; i++) { const a = Math.PI - i / 18 * Math.PI; pts.push(P(xm + Math.cos(a) * r, ys + Math.sin(a) * r * 1.3, Z0)); }
  pts.push(P(x1, ys, Z0), P(x1, yb, Z0));
  return pts;
}
function archX(P, X0, z0, z1, ys, yb = 0) {
  const r = (z1 - z0) / 2, zm = (z0 + z1) / 2, pts = [P(X0, yb, z0), P(X0, ys, z0)];
  for (let i = 1; i < 14; i++) { const a = Math.PI - i / 14 * Math.PI; pts.push(P(X0, ys + Math.sin(a) * r * 1.3, zm + Math.cos(a) * r)); }
  pts.push(P(X0, ys, z1), P(X0, yb, z1));
  return pts;
}
// a rug on the level y: a border, a field, plain lozenges down its middle (no writing, no sign)
function rug(q, C, x0, x1, z0, z1, y, field, border, line2) {
  const { P } = C, Q = (a, b, c, d) => [P(a, y, c), P(b, y, c), P(b, y, d), P(a, y, d)];
  fillPoly(q, Q(x0, x1, z0, z1), border);
  const bw = Math.min(.3, (x1 - x0) * .12);
  fillPoly(q, Q(x0 + bw, x1 - bw, z0 + bw, z1 - bw), field);
  q.strokeStyle = line2; q.lineWidth = Math.max(.6, C.f * .025 / ((z0 + z1) / 2));
  q.beginPath(); poly(q, Q(x0 + bw * .45, x1 - bw * .45, z0 + bw * .45, z1 - bw * .45)); q.stroke();
  const xm = (x0 + x1) / 2, hw = (x1 - x0) / 2 - bw * 1.8, step = Math.max(1.1, hw * 2.2);
  for (let z = z0 + bw + step / 2; z < z1 - bw - step / 2 + .01; z += step) {
    q.beginPath(); poly(q, [P(xm - hw, y, z), P(xm, y, z - step * .42), P(xm + hw, y, z), P(xm, y, z + step * .42)]); q.stroke();
    q.beginPath(); poly(q, [P(xm - hw * .4, y, z), P(xm, y, z - step * .17), P(xm + hw * .4, y, z), P(xm, y, z + step * .17)]); q.fillStyle = line2; q.fill();
  }
}
// a window's opening in the left wall and the sun's patch on the floor under it
const winQuad = (zc) => [[XL, 1.85, zc - .42], [XL, 3.55, zc - .42], [XL, 3.55, zc + .42], [XL, 1.85, zc + .42]];
const onFloor = ([x, y, z]) => [x + y / -SUN[1] * SUN[0], 0, z + y / -SUN[1] * SUN[2]];

// ---------- the hall, painted once per size ----------
function paintSet(W, H, d, C) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d'), r = rng(3190), { P, f } = C;
  q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  // the vault: warm plaster in shadow, lighter toward the far end; its transverse ribs
  q.fillStyle = lin(q, 0, 0, 0, P(0, YS, ZB)[1], [[0, '#1d1210'], [1, '#5a3e2e']]); q.fillRect(0, 0, W, H);
  for (let z = ZN + .3; z < ZB; z += 1.5) {
    const a = pointed(P, z, XL, XR, YS);
    q.strokeStyle = 'rgba(20,11,9,.55)'; q.lineWidth = Math.max(1.5, f * .3 / z); q.beginPath(); a.forEach((v, i) => (i ? q.lineTo(v[0], v[1]) : q.moveTo(v[0], v[1]))); q.stroke();
    q.strokeStyle = 'rgba(236,196,140,.13)'; q.lineWidth = Math.max(.6, f * .04 / z); q.beginPath(); pointed(P, z + .12, XL, XR, YS).forEach((v, i) => (i ? q.lineTo(v[0], v[1]) : q.moveTo(v[0], v[1]))); q.stroke();
  }
  // the back wall: the vault's own shape, plaster in the day's reflected light; the great blind arch over his place with a
  // stucco field of plain lozenges (no writing); a low door on each side
  const back = [P(XL, 0, ZB), ...pointed(P, ZB, XL, XR, YS), P(XR, 0, ZB)];
  fillPoly(q, back, lin(q, 0, P(0, 7.5, ZB)[1], 0, P(0, 0, ZB)[1], [[0, '#4a3226'], [.55, '#7c5a40'], [1, '#9c7552']]));
  q.save(); q.beginPath(); poly(q, back); q.clip();
  for (let i = 0; i < 70; i++) { // the plaster's mottling
    const x = mix(back[0][0], back[back.length - 1][0], r()), y = mix(P(0, 7, ZB)[1], back[0][1], r()), rr = f * (.04 + r() * .14) / 12, a = .04 + r() * .06;
    q.fillStyle = rad(q, x, y, 0, rr, [[0, r() > .5 ? `rgba(255,226,190,${a})` : `rgba(40,20,14,${a})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  q.restore();
  const bx0 = -1.75, bx1 = 1.75;
  fillPoly(q, archZ(P, ZB - .01, bx0 - .22, bx1 + .22, 2.9), '#b48c62');
  const niche = archZ(P, ZB - .02, bx0, bx1, 2.9);
  fillPoly(q, niche, lin(q, 0, niche[9][1], 0, niche[0][1], [[0, '#5a3c2a'], [1, '#8a6446']]));
  q.save(); q.beginPath(); poly(q, niche); q.clip(); // the stucco: a lattice of lozenges and small rosettes, cut, not painted
  q.strokeStyle = 'rgba(236,206,160,.26)'; q.lineWidth = Math.max(.5, f * .014 / ZB);
  for (let x = bx0 - 6; x < bx1 + 6; x += .42) { const a = P(x, 0, ZB - .03), b = P(x + 6, 6, ZB - .03), c2 = P(x + 6, 0, ZB - .03), d2 = P(x, 6, ZB - .03); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.moveTo(c2[0], c2[1]); q.lineTo(d2[0], d2[1]); q.stroke(); }
  q.fillStyle = 'rgba(30,16,10,.28)';
  for (let x = bx0; x < bx1; x += .42) for (let y = .21; y < 4.6; y += .42) { const [px, py] = P(x + .21, y, ZB - .03); q.beginPath(); q.arc(px, py, Math.max(.8, f * .035 / ZB), 0, TAU); q.fill(); }
  q.restore();
  q.strokeStyle = 'rgba(236,206,150,.5)'; q.lineWidth = Math.max(1, f * .04 / ZB); q.beginPath(); poly(q, niche); q.stroke();
  for (const s of [-1, 1]) {
    fillPoly(q, archZ(P, ZB - .02, s * 2.95 - .5, s * 2.95 + .5, 1.9), '#5a3c2a');
    const dr = archZ(P, ZB - .03, s * 2.95 - .4, s * 2.95 + .4, 1.9), ys = dr.map((v) => v[1]);
    fillPoly(q, dr, lin(q, 0, Math.min(...ys), 0, Math.max(...ys), [[0, '#1c100c'], [1, '#3a2418']]));
  }
  // the left wall, in its own shadow; the high windows on the day: sky, a palm's crown, a grille
  const west = [P(XL, 0, ZN), P(XL, YS, ZN), P(XL, YS, ZB), P(XL, 0, ZB)];
  fillPoly(q, west, lin(q, P(XL, 0, ZN)[0], 0, P(XL, 0, ZB)[0], 0, [[0, '#160d0b'], [1, '#4e3424']]));
  for (const zc of WIN) {
    fillPoly(q, archX(P, XL + .01, zc - .55, zc + .55, 3.15, 1.7), '#2a1a12');
    const w = archX(P, XL + .02, zc - .42, zc + .42, 3.15, 1.85), ys = w.map((v) => v[1]);
    fillPoly(q, w, lin(q, 0, Math.min(...ys), 0, Math.max(...ys), [[0, '#9cc0d4'], [.6, '#e8e2cc'], [1, '#f6dcae']]));
    q.save(); q.beginPath(); poly(q, w); q.clip();
    q.fillStyle = 'rgba(58,72,52,.75)'; // a palm's crown beyond the window
    for (let k = 0; k < 7; k++) { const [x0, y0] = P(XL, 3.1, zc - .1), a = -2.6 + k * .55, L = f * .9 / zc; q.beginPath(); q.ellipse(x0 + Math.cos(a) * L * .45, y0 + Math.sin(a) * L * .3, L * .5, L * .07, a, 0, TAU); q.fill(); }
    for (let y = 2.1; y < 3.8; y += .28) line(q, P(XL, y, zc - .42), P(XL, y, zc + .42), Math.max(1, f * .035 / zc), 'rgba(44,26,16,.9)');
    for (let z = zc - .42; z < zc + .43; z += .21) line(q, P(XL, 1.85, z), P(XL, 3.9, z), Math.max(1, f * .035 / zc), 'rgba(44,26,16,.9)');
    q.restore();
    q.globalCompositeOperation = 'lighter';
    const [gx, gy] = P(XL, 2.7, zc); q.fillStyle = rad(q, gx, gy, 0, f * 1.4 / zc, [[0, 'rgba(255,214,160,.2)'], [1, 'rgba(255,214,160,0)']]); q.fillRect(gx - f * 1.4 / zc, gy - f * 1.4 / zc, f * 2.8 / zc, f * 2.8 / zc);
    q.globalCompositeOperation = 'source-over';
  }
  // the right wall, lit across the hall: blind arches, a door
  const east = [P(XR, 0, ZN), P(XR, YS, ZN), P(XR, YS, ZB), P(XR, 0, ZB)];
  fillPoly(q, east, lin(q, P(XR, 0, ZB)[0], 0, W, 0, [[0, '#8a6448'], [1, '#2a1a12']]));
  for (let z = ZN + 1.1; z < ZB - .6; z += 2.4) {
    if (Math.abs(z - 8.3) < 1) continue;
    const blind = archX(P, XR - .01, z - .8, z + .8, 2.6, .9);
    q.beginPath(); poly(q, blind); q.fillStyle = 'rgba(40,22,14,.32)'; q.fill();
    q.strokeStyle = 'rgba(240,206,160,.18)'; q.lineWidth = Math.max(.8, f * .03 / z); q.stroke();
  }
  fillPoly(q, archX(P, XR - .02, 7.6, 9, 2.1), '#5a3c2a');
  fillPoly(q, archX(P, XR - .03, 7.75, 8.85, 2.1), lin(q, 0, P(XR, 3, 8.3)[1], 0, P(XR, 0, 8.3)[1], [[0, '#1c100c'], [1, '#4a2e1e']]));
  for (const X of [XL, XR]) { // a tiled dado
    const s = Math.sign(X);
    fillPoly(q, [P(X - s * .01, 0, ZN), P(X - s * .01, .9, ZN), P(X - s * .01, .9, ZB), P(X - s * .01, 0, ZB)], s < 0 ? '#261814' : '#4a3024');
    line(q, P(X - s * .02, .9, ZN), P(X - s * .02, .9, ZB), Math.max(1, f * .03 / 9), 'rgba(222,186,120,.45)');
  }
  // the floor: fired brick in squares, worn; the carpet down the middle; a mat along each wall with a bolster behind it
  const floor = [P(XL, 0, ZN), P(XR, 0, ZN), P(XR, 0, ZB), P(XL, 0, ZB)];
  fillPoly(q, floor, lin(q, 0, P(0, 0, ZB)[1], 0, H, [[0, '#7a5038'], [.4, '#5a3828'], [1, '#24150f']]));
  q.save(); q.beginPath(); poly(q, floor); q.clip();
  for (let z = ZN; z < ZB; z += .6) line(q, P(XL, 0, z), P(XR, 0, z), Math.max(.5, f * .018 / z), 'rgba(30,16,10,.35)');
  for (let x = XL; x <= XR; x += .6) line(q, P(x, 0, ZN), P(x, 0, ZB), Math.max(.5, f * .012 / 8), 'rgba(30,16,10,.3)');
  for (let i = 0; i < 70; i++) {
    const z = 1 / (1 / ZN + r() * (1 / ZB - 1 / ZN)), [x, y] = P(XL + r() * (XR - XL), 0, z), rr = f * (.4 + r()) / z, a = .03 + r() * .05;
    q.save(); q.translate(x, y); q.scale(1, .32); q.fillStyle = rad(q, 0, 0, 0, rr, [[0, r() > .5 ? `rgba(250,210,170,${a})` : `rgba(10,5,4,${a * 1.5})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(-rr, -rr, rr * 2, rr * 2); q.restore();
  }
  q.restore();
  rug(q, C, -1.1, 1.1, 4.9, 11, 0, '#5a2a24', '#1e2a3a', 'rgba(226,196,130,.4)');
  for (const s of [-1, 1]) {
    rug(q, C, s < 0 ? XL + .25 : 2.0, s < 0 ? -2.0 : XR - .25, 5.9, 11.7, 0, '#3e2c22', '#5c4630', 'rgba(214,190,140,.28)');
    const xw = s * 3.45, a = P(xw, 0, 5.95), b = P(xw, 0, 11.65), a2 = P(xw, .3, 5.95), b2 = P(xw, .3, 11.65); // the bolster
    q.fillStyle = s < 0 ? '#2c1a1a' : '#4a2c26'; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.lineTo(b2[0], b2[1]); q.lineTo(a2[0], a2[1]); q.closePath(); q.fill();
    line(q, a2, b2, Math.max(.8, f * .02 / 8), 'rgba(236,200,140,.3)');
  }
  rug(q, C, JAW[0] - .75, JAW[0] + .75, JAW[1] - .55, JAW[1] + .6, .01, '#6a3024', '#c9a54e', 'rgba(250,220,150,.45)');
  // the sun on the floor through each window
  q.save(); q.globalCompositeOperation = 'lighter';
  for (const zc of WIN) { const fl = winQuad(zc).map(onFloor).map(([x, y, z]) => P(x, y, z)); fillPoly(q, fl, 'rgba(255,206,140,.2)'); }
  q.restore();
  // al-Mu'tasim's low dais, near: carved face, a carpet on top
  const dx0 = MUT[0] - .95, dx1 = MUT[0] + .95, dz0 = MUT[1] - .7, dz1 = MUT[1] + .75;
  fillPoly(q, [P(dx0, 0, dz1), P(dx0, DAIS, dz1), P(dx1, DAIS, dz1), P(dx1, 0, dz1)], '#3a2216');
  fillPoly(q, [P(dx1, 0, dz0), P(dx1, DAIS, dz0), P(dx1, DAIS, dz1), P(dx1, 0, dz1)], '#2a170f');
  rug(q, C, dx0, dx1, dz0, dz1, DAIS, '#4a1e2a', '#c9a54e', 'rgba(250,220,150,.35)');
  // haze toward the far end, grain, a vignette
  const hz = P(0, 2, ZB);
  q.fillStyle = rad(q, hz[0], hz[1], f * .02, f * .8, [[0, 'rgba(246,206,160,.14)'], [1, 'rgba(246,206,160,0)']]); q.fillRect(0, 0, W, H);
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = .07; q.fillStyle = q.createPattern(grainTile(), 'repeat'); q.fillRect(0, 0, W, H); q.restore();
  q.fillStyle = rad(q, C.vx, C.vy + H * .15, Math.min(W, H) * .32, Math.hypot(W, H) * .78, [[0, 'rgba(8,4,3,0)'], [1, 'rgba(8,4,3,.55)']]); q.fillRect(0, 0, W, H);
  return c;
}
// the sun shafts, laid over the people with 'lighter' (painted once per size)
function paintLight(W, H, d, C) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d'), { P } = C;
  q.scale(d, d);
  for (const zc of WIN) {
    const wq = winQuad(zc), fq = wq.map(onFloor), pts = hull([...wq, ...fq].map(([x, y, z]) => P(x, y, z)));
    const a = P(XL, 2.7, zc), b = P(...onFloor([XL, 2.7, zc]));
    q.fillStyle = lin(q, a[0], a[1], b[0], b[1], [[0, 'rgba(255,214,160,.17)'], [.7, 'rgba(255,206,150,.07)'], [1, 'rgba(255,206,150,.03)']]);
    q.beginPath(); poly(q, pts); q.fill();
  }
  return c;
}

// ---------- the people ----------
// al-Mu'tasim from behind, seated: his back to us, the cloak's folds, a plain wound turban whose tail hangs down his back,
// no cap; a plain gold band on the sleeve (no writing). turn -1..1: his head turned to the left or right row
const MB = [[-.36, 0], [-.35, -.08], [-.28, -.16], [-.24, -.27], [-.23, -.37], [-.2, -.43], [-.15, -.47], [-.07, -.49], [.07, -.49], [.15, -.47], [.2, -.43], [.23, -.37], [.24, -.27], [.28, -.16], [.35, -.08], [.36, 0]];
function caliph(g, F, x, y, h, col, tc, rim, turn) {
  const hx = turn * .028, tl = -turn * .03;
  g.save(); g.translate(x, y); g.scale(h, h);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); F.blob(g, MB); g.fill();
    g.beginPath(); g.arc(hx, -.545, .07, 0, TAU); g.fill();
    g.beginPath(); g.ellipse(hx, -.59, .094, .054, turn * .08, 0, TAU); g.fill();
    g.restore();
  };
  if (rim) { shape(rim, -.014, -.01); shape(rim, .006, -.008); }
  shape(col, 0, 0);
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = .009; g.beginPath(); // the cloak's folds
  g.moveTo(-.02, -.46); g.quadraticCurveTo(-.05, -.24, -.08, -.02); g.moveTo(.09, -.45); g.quadraticCurveTo(.13, -.24, .16, -.02); g.moveTo(-.13, -.43); g.quadraticCurveTo(-.19, -.22, -.23, -.02); g.stroke();
  g.fillStyle = 'rgba(201,165,78,.55)'; // a plain band on each upper sleeve
  for (const s of [-1, 1]) { g.save(); g.translate(s * .215, -.36); g.rotate(s * .12); g.fillRect(-.03, -.012, .06, .024); g.restore(); }
  g.fillStyle = tc;
  g.beginPath(); g.ellipse(hx, -.59, .094, .054, turn * .08, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(hx + .004, -.625, .064, .035, turn * .08, 0, TAU); g.fill();
  g.beginPath(); F.limb(g, [[hx + .03, -.575], [hx + .045 + tl * .5, -.51], [.05 + tl, -.42]], [.028, .024, .017]); g.fill(); // its tail down his back
  g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = .008;
  for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(hx, -.575 - k * .018, .086 - k * .006, .03, turn * .08, .15, Math.PI - .15); g.stroke(); }
  g.restore();
}
// a seated jurist (the kit's sitM) with a rim of the window's light on his left edge; sink 0..1 bows and darkens him
function jurist(g, F, x, y, h, col, tc, rim, sink = 0) {
  g.save(); g.translate(x, y); g.scale(1, 1 - sink * .08); g.translate(-x, -y);
  if (rim) F.sit(g, x - h * .012, y - h * .006, h, rim);
  F.sitM(g, x, y, h, col, tc);
  g.restore();
}

// ---------- the page: a figure in a book of law ----------
// the forearm and hand, palm toward us, fingers along +x, the elbow at (0, 0), one unit from elbow to wrist ≈ .5: an
// outline over the page's own ink (no skin tone, nobody's arm). The third line crosses the roots of the four fingers;
// the thumb stands apart from it (art; the report names the fingers only)
const ARM_T = [[-.24, -.086], [-.12, -.083], [0, -.075], [.12, -.083], [.26, -.071], [.4, -.055], [.49, -.046], [.55, -.054], [.63, -.064], [.705, -.068]];
const ARM_R = [[.712, -.034], [.712, 0], [.705, .032], [.69, .058]];
const ARM_B = [[.62, .068], [.55, .062], [.505, .05], [.488, .058], [.47, .052], [.4, .058], [.26, .074], [.12, .084], [.02, .094], [-.04, .09], [-.12, .088], [-.24, .09]];
const FING = [[[.698, -.05], [.9, -.064], .018, .015], [[.708, -.017], [.935, -.021], .019, .016], [[.704, .017], [.915, .023], .018, .015], [[.69, .047], [.855, .062], .016, .013]];
const THUMB = [[.5, -.044], [.54, -.072], [.585, -.103], [.612, -.127], [.637, -.125], [.642, -.107], [.616, -.084], [.598, -.064]]; // its outline, closed over the palm
const LINES = { mirfaq: 0, kursu: .5, asabi: .709 };
function smoothPath(g, pts, close) { // through the points' midpoints, as blob() does, but open at the ends unless close
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  if (close) g.closePath();
}
function capsule(g, a, b, r0, r1) { // a tapered finger with a round tip, a → b
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, ang = Math.atan2(dy, dx);
  g.moveTo(a[0] + nx * r0, a[1] + ny * r0); g.lineTo(b[0] + nx * r1, b[1] + ny * r1);
  g.arc(b[0], b[1], r1, ang + Math.PI / 2, ang - Math.PI / 2, true);
  g.lineTo(a[0] - nx * r0, a[1] - ny * r0); g.closePath();
}
const armPath = (g) => { g.beginPath(); smoothPath(g, [...ARM_T, ...ARM_R, ...ARM_B], true); };
// each part its own path, so overlaps never cancel in the fill: four fingers, the thumb in two joints
const HAND = [...FING.map(([a, b, r0, r1]) => (g) => { g.beginPath(); capsule(g, a, b, r0, r1); }),
  (g) => { g.beginPath(); smoothPath(g, THUMB, true); }];
// the outline trick: every part stroked wide, then every part filled, leaves only the outer edge of the union
function outline(g, parts, lw, ink, fill) {
  g.lineWidth = lw * 2; g.strokeStyle = ink; parts.forEach((pt) => { pt(g); g.stroke(); });
  g.fillStyle = fill; parts.forEach((pt) => { pt(g); g.fill(); });
}
// the man in sujud: a plain faceless figure of the kit's kind, side on, facing +x, h = his standing height; the far arm
// and foot set back by FO so the pairs read as two. Its seven points of contact, in the hadith's order
const FO = [-.046, -.03];
const SJ_PTS = [[.318, -.004], [.272, -.004], [.272 + FO[0], -.004 + FO[1]], [-.03, -.004], [-.03 + FO[0], -.004 + FO[1]], [-.312, -.004], [-.312 + FO[0], -.004 + FO[1]]];
const SJ_LAB = [['الوجه', .47, -.06], ['اليدين', .25, .1], ['الركبتين', -.04, .1], ['الرجلين', -.32, .1]];
function sajid(g, F, lw, ink, fill, far) {
  const armP = (o) => { g.beginPath(); F.limb(g, [[.15 + o[0], -.205 + o[1]], [.2 + o[0], -.1 + o[1]], [.25 + o[0], -.02 + o[1]]], [.038, .032, .025]); g.moveTo(.31 + o[0], -.009 + o[1]); g.ellipse(.272 + o[0], -.009 + o[1], .038, .011, 0, 0, TAU); };
  const footP = (o) => { // the foot behind him: heel up, toes bent on the ground
    const [u, v] = o; g.beginPath(); g.moveTo(-.25 + u, -.085 + v); g.quadraticCurveTo(-.3 + u, -.07 + v, -.322 + u, -.006 + v); g.lineTo(-.292 + u, -.002 + v); g.quadraticCurveTo(-.272 + u, -.04 + v, -.232 + u, -.06 + v); g.closePath();
  };
  const body = () => {
    g.beginPath(); g.moveTo(-.29, 0); g.quadraticCurveTo(-.3, -.06, -.24, -.1);
    g.bezierCurveTo(-.26, -.26, -.16, -.36, -.06, -.33); g.bezierCurveTo(.06, -.29, .16, -.22, .23, -.15);
    g.quadraticCurveTo(.27, -.06, .29, 0); g.closePath();
  };
  const head = () => { g.beginPath(); g.arc(.3, -.064, .064, 0, TAU); };
  const turban = () => { g.beginPath(); g.ellipse(.318, -.074, .05, .066, -.5, -1.2, 2.2); g.closePath(); }; // the turban's wound cloth over the crown
  const ga = g.globalAlpha;
  if (far) { g.globalAlpha = ga * .55; outline(g, [() => armP(FO), () => footP(FO)], lw, ink, fill); g.globalAlpha = ga; }
  outline(g, [() => footP([0, 0]), body, head, () => armP([0, 0])], lw, ink, fill);
  turban(); g.fillStyle = 'rgba(236,226,204,.16)'; g.fill(); g.lineWidth = lw * .8; g.strokeStyle = ink; g.stroke();
  const ga0 = g.globalAlpha; g.strokeStyle = ink; g.globalAlpha = ga0 * .4; g.lineWidth = lw * .7; g.beginPath(); // the cloak's fold over the back
  g.moveTo(-.14, -.3); g.quadraticCurveTo(-.08, -.18, -.12, -.03); g.moveTo(.05, -.27); g.quadraticCurveTo(.1, -.17, .08, -.06); g.stroke(); g.globalAlpha = ga0;
}
// the page's place: a band over the far wall on wide screens; the lower band on phones (the captions keep the top)
function pageRect(W, H, wide) {
  const en = !wide && !!window.EN?.on; // English on a phone: the captions end lower, so the page is a little smaller and lower
  const ka = wide ? Math.min(W * .4, H * .45) : (W - 24) / 1.55 * (en ? .9 : 1), ks = ka * (wide ? .74 : .66), h0 = ka * .6, h1 = h0 + ks * .6, w = wide ? ka * 1.55 : W - 24;
  const x = wide ? Math.max(12, Math.min(W * .3, W - 650 - w / 2) - w / 2) : 12;
  return { x, y: wide ? H * .06 : en ? H * .49 : H * .43, w, h0, h1, ka, ks, wide };
}
function page(g, F, Rc, s, T, fn) {
  const { x, y, w, ka, ks } = Rc, h = mix(Rc.h0, Rc.h1, s.shift), glow = (q, gx, gy, r, c, a) => { const ga = q.globalAlpha; F.glow(q, gx, gy, r, c, a * ga); q.globalAlpha = ga; };
  if (s.a <= .005) return null;
  g.save(); g.globalAlpha = s.a;
  // the leaf: dark ink-brown, a soft shadow, a double rule of gold, small lozenges at the corners
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 28; g.fillStyle = 'rgba(20,14,12,.88)';
  g.beginPath(); g.roundRect(x, y, w, h, 6); g.fill(); g.restore();
  g.fillStyle = rad(g, x + w / 2, y + h * .45, 0, Math.max(w, h) * .7, [[0, 'rgba(70,48,34,.5)'], [1, 'rgba(70,48,34,0)']]); g.beginPath(); g.roundRect(x, y, w, h, 6); g.fill();
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, 6); g.clip(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1 * s.a; g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(x, y, w, h); g.restore();
  g.strokeStyle = 'rgba(201,165,78,.55)'; g.lineWidth = 1.2; g.strokeRect(x + 7.5, y + 7.5, w - 15, h - 15);
  g.strokeStyle = 'rgba(201,165,78,.3)'; g.lineWidth = .8; g.strokeRect(x + 11.5, y + 11.5, w - 23, h - 23);
  g.fillStyle = 'rgba(201,165,78,.7)';
  for (const [cx, cy] of [[x + 7.5, y + 7.5], [x + w - 7.5, y + 7.5], [x + 7.5, y + h - 7.5], [x + w - 7.5, y + h - 7.5]]) { g.beginPath(); g.moveTo(cx, cy - 4); g.lineTo(cx + 4, cy); g.lineTo(cx, cy + 4); g.lineTo(cx - 4, cy); g.closePath(); g.fill(); }
  const ivory = '236,226,204', ink = 'rgba(28,20,17,1)';
  // the arm: placed in the middle of the leaf, then raised to its upper part when the man in sujud comes (s.shift)
  const ax = x + w * .5 - ka * .345, ay = y + Rc.h0 * .53, lw = Math.max(1.1, ka * .0032) / ka;
  const A = (u, v) => [ax + u * ka, ay + v * ka];
  g.save(); g.translate(ax, ay); g.scale(ka, ka); g.lineJoin = 'round'; g.lineCap = 'round';
  g.save(); g.globalAlpha *= s.trace; // the whole figure comes up at once: a partial drawing would read as a hand cut short
  const edge = lin(g, -.24, 0, -.1, 0, [[0, `rgba(${ivory},0)`], [1, `rgba(${ivory},.92)`]]), inner = lin(g, -.24, 0, -.12, 0, [[0, 'rgba(28,20,17,0)'], [1, ink]]);
  g.lineWidth = lw * 2; g.strokeStyle = edge; armPath(g); g.stroke(); g.strokeStyle = `rgba(${ivory},.92)`; HAND.forEach((pt) => { pt(g); g.stroke(); });
  g.fillStyle = inner; armPath(g); g.fill(); g.fillStyle = ink; HAND.forEach((pt) => { pt(g); g.fill(); });
  if (s.palm > 0) { // the palm lit: what is left, «فيُترك الكفّ»; light only, nothing taken away
    g.save(); armPath(g); g.clip();
    g.fillStyle = rad(g, .61, 0, 0, .13, [[0, `rgba(243,206,120,${(.5 * s.palm).toFixed(3)})`], [.7, `rgba(243,206,120,${(.32 * s.palm).toFixed(3)})`], [1, `rgba(243,206,120,${(.12 * s.palm).toFixed(3)})`]]);
    g.fillRect(.5, -.12, .212, .24); g.restore();
    g.fillStyle = `rgba(243,206,120,${(.26 * s.palm).toFixed(3)})`; HAND.slice(4).forEach((pt) => { pt(g); g.fill(); });
  }
  g.strokeStyle = `rgba(${ivory},.38)`; g.lineWidth = lw * .75; g.beginPath(); // the creases: wrist, palm, the finger joints, the elbow
  g.moveTo(.498, -.04); g.quadraticCurveTo(.51, 0, .5, .045);
  g.moveTo(.555, -.036); g.quadraticCurveTo(.6, .0, .66, .045); g.moveTo(.6, -.045); g.quadraticCurveTo(.66, -.03, .7, -.036); g.moveTo(.585, .012); g.quadraticCurveTo(.64, .02, .69, .012);
  FING.forEach(([a, b, r0]) => { for (const k of [.55]) { const px = mix(a[0], b[0], k), py = mix(a[1], b[1], k), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); g.moveTo(px - dy / l * r0 * .8, py + dx / l * r0 * .8); g.lineTo(px + dy / l * r0 * .8, py - dx / l * r0 * .8); } });
  g.moveTo(-.01, .05); g.quadraticCurveTo(.02, .07, .0, .088);
  g.stroke();
  g.restore(); g.restore();
  // the three lines, each with its label
  const mark = (u, v0, v1, k, col, a, dash, wpx) => {
    if (k <= 0 || a <= 0) return;
    const [x0, y0] = A(u, v0), y1 = mix(y0, A(u, v1)[1], k);
    g.save(); g.setLineDash(dash); g.strokeStyle = `rgba(${col},${a})`; g.lineWidth = wpx; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0, y1); g.stroke(); g.restore();
    g.fillStyle = `rgba(${col},${a})`; for (const yy of [y0, y1]) { g.beginPath(); g.moveTo(x0, yy - 3); g.lineTo(x0 + 3, yy); g.lineTo(x0, yy + 3); g.lineTo(x0 - 3, yy); g.closePath(); g.fill(); }
  };
  const L1 = '196,186,222', L2 = '160,200,206', GO = '243,206,120';
  mark(LINES.kursu, -.15, .16, s.l1, L1, (1 - .5 * s.dim) * .9, [5, 4], 1.4);
  mark(LINES.mirfaq, -.15, .17, s.l2, L2, (1 - .5 * s.dim) * .9, [5, 4], 1.4);
  if (s.l3 > 0) { g.globalCompositeOperation = 'lighter'; const [gx, gy] = A(LINES.asabi, 0); glow(g, gx, gy, ka * .14, GO, .3 * s.l3); g.globalCompositeOperation = 'source-over'; }
  mark(LINES.asabi, -.105, .12, s.l3, GO, 1, [], 2);
  const lb = (txt, u, v, a, col) => F.label(g, txt, A(u, v)[0], A(u, v)[1], fn, a, col, FONT.ui);
  lb('الكرسوع', LINES.kursu, .215, s.l1L * (1 - .45 * s.dim), L1);
  lb('المرفق', LINES.mirfaq, .225, s.l2L * (1 - .45 * s.dim), L2);
  if (window.EN?.on && s.l3L > .01) { // English: the names of the wrist and finger lines would meet, so this one starts at its line and reads rightwards
    const [lx, ly] = A(LINES.asabi, .205), cw = g.canvas.width / (g.getTransform().a || 1); g.font = `${fn.toFixed(1)}px ${FONT.ui}`;
    const w = g.measureText(enTr('مفصل الأصابع')).width; F.label(g, 'مفصل الأصابع', lx + 4, ly, fn * Math.min(1, (cw - lx - 14) / w), s.l3L, GO, FONT.ui, '', 'left');
  } else lb('مفصل الأصابع', LINES.asabi + .04, .205, s.l3L, GO);
  F.label(g, 'فيُترك الكفّ', A(.3, -.165)[0], A(.3, -.165)[1], fn * 1.25, s.kaff, GO, FONT.naskh);
  F.label(g, 'وما كان لله لم يُقطع', A(.3, -.165)[0], A(.3, -.165)[1], fn * (Rc.wide ? 1.5 : 1.35), s.pull, GO, FONT.naskh, '700');
  // the man in sujud and his seven lights
  let out = { palm: A(.6, 0) };
  if (s.sj > 0) {
    const sx = x + w * .5 - ks * .02, sy = y + Rc.h0 + ks * .44, sl = Math.max(1.1, ks * .006) / ks;
    const S2 = (u, v) => [sx + u * ks, sy + v * ks];
    g.save(); g.globalAlpha *= s.sj; // the whole figure at once, as the arm
    g.save(); g.translate(sx, sy); g.scale(ks, ks); g.lineJoin = 'round'; g.lineCap = 'round';
    g.strokeStyle = `rgba(${ivory},.35)`; g.lineWidth = sl; g.beginPath(); g.moveTo(-.48, 0); g.lineTo(.5, 0); g.stroke(); // the ground
    sajid(g, F, sl, `rgba(${ivory},.9)`, ink, true);
    g.restore(); g.restore();
    g.globalCompositeOperation = 'lighter';
    SJ_PTS.forEach((pt, i) => {
      const k = s.pts[i] * (1 + .35 * s.bright); if (k <= 0) return; const [px, py] = S2(pt[0], pt[1]), far = i === 2 || i === 4 || i === 6;
      glow(g, px, py, ks * .07 * (far ? .8 : 1), GO, .7 * Math.min(1, k) * (far ? .75 : 1) * (reduced ? 1 : .9 + .1 * Math.sin(T * 2.6 + i)));
      g.fillStyle = `rgba(255,236,190,${Math.min(1, k * (far ? .75 : 1)).toFixed(3)})`; g.beginPath(); g.arc(px, py, Math.max(1.6, ks * .011), 0, TAU); g.fill();
    });
    g.globalCompositeOperation = 'source-over';
    const LK = [0, 1, 3, 5];
    SJ_LAB.forEach(([txt, u, v], i) => { const [lx, ly] = S2(u, v); F.label(g, txt, lx, ly, fn * .92, Math.min(1, s.pts[LK[i]] * 1.4) * .9, '232,214,170', FONT.ui); });
    out = { palm: A(.6, 0), sjPalm: S2(SJ_PTS[1][0], SJ_PTS[1][1]) };
    if (s.link > 0) { // a thread of gold from the hands that prostrate to the palm of the arm
      const a2 = out.sjPalm, b2 = A(.6, .06), k = s.link, mxp = (a2[0] + b2[0]) / 2 + w * .12, myp = (a2[1] + b2[1]) / 2;
      g.save(); g.strokeStyle = `rgba(${GO},${(.75 * k).toFixed(3)})`; g.lineWidth = 1.2; g.setLineDash([2, 3]);
      g.beginPath(); g.moveTo(a2[0], a2[1]);
      const n = 24; for (let i = 1; i <= Math.round(n * k); i++) { const t2 = i / n, u = 1 - t2; g.lineTo(u * u * a2[0] + 2 * u * t2 * mxp + t2 * t2 * b2[0], u * u * a2[1] + 2 * u * t2 * myp + t2 * t2 * b2[1]); }
      g.stroke(); g.restore();
    }
  }
  if (s.palm > 0) { g.globalCompositeOperation = 'lighter'; const [gx, gy] = A(.6, 0); glow(g, gx, gy, ka * .22, GO, .35 * s.palm); g.globalCompositeOperation = 'source-over'; }
  g.restore();
  return out;
}

S.sariq = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    el.classList.toggle('en-gl', !!window.EN?.on && p >= .9575); // English runs about twice the Arabic: the last panel shows its words, then its gloss alone (sariq.css)
    const F = window.SCENES.shayba && window.SCENES.shayba.F; if (!F) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0f0a09'; g.fillRect(0, 0, W, Hc);
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the hall keeps one screen at the stage's foot
    g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t, RM = reduced;
    const C = cam(W, H), { P, f, wide } = C, key = `${W}x${H}x${d}`;
    if (st.key !== key) { st.key = key; st.set = paintSet(W, H, d, C); st.light = paintLight(W, H, d, C); }
    g.drawImage(st.set, 0, 0, W, H);
    const hpx = (z, hm) => f * hm / z, haze = (col, z) => mx3(col, [120, 86, 64], c01((z - 5) / 10) * .35);
    const rimA = (z) => `rgba(255,206,150,${(.32 - c01((z - 5) / 9) * .12).toFixed(3)})`;
    // who is lit: Ibn Abi Du'ad and his row (B), the other row (C); gone when al-Mu'tasim turns to Abu Ja'far
    const ibnK = RM ? 0 : seg(p, .135, .15) * (1 - seg(p, P_TURN - .01, P_TURN + .015));
    const rowL = RM ? 0 : seg(p, .2, .22) * (1 - seg(p, P_TURN - .01, P_TURN + .015)), rowR = RM ? 0 : seg(p, .265, .285) * (1 - seg(p, P_TURN - .01, P_TURN + .015));
    const sink = RM ? 0 : ease.io(seg(p, .93, .96));
    const items = []; // [z, draw]: painted far to near
    const heads = {};
    ROW_L.concat(ROW_R).forEach(([sx, sz], i) => {
      const left = i < 4, ibn = i === 0, hh = hpx(sz, 1.7), [x, y] = P(sx, 0, sz), lit = ibn ? Math.max(ibnK, rowL) : left ? rowL : rowR;
      heads[i] = [x, y - hh * .62, hh];
      items.push([sz, () => {
        if (lit > 0) { g.globalCompositeOperation = 'lighter'; F.glow(g, x, y - hh * .42, hh * .75, left ? '196,186,222' : '160,200,206', .26 * lit); g.globalCompositeOperation = 'source-over'; }
        const col = haze(mx3(JCOL[i % 4], [12, 8, 9], ibn ? sink * .7 : 0), sz);
        jurist(g, F, x, y, hh, css(col), ibn ? (sink > 0 ? css(mx3([168, 156, 136], [70, 60, 52], sink)) : '#a89c88') : JTC[i % 4], ibn && sink > 0 ? `rgba(255,206,150,${(.3 * (1 - sink)).toFixed(3)})` : rimA(sz), ibn ? sink : 0);
      }]);
    });
    // the thief: standing apart, unbound, facing al-Mu'tasim, the whole scene (he is last seen standing)
    const [tx, ty] = P(THIEF[0], 0, THIEF[1]), th = hpx(THIEF[1], 1.7);
    items.push([THIEF[1], () => F.manM(g, tx, ty, th, -1, { pose: 0, tc: 'rgba(120,104,84,.95)', rx: .02, ry: -.012 }, css(haze([62, 50, 40], THIEF[1])), rimA(THIEF[1]))]);
    // al-Jawad: seated at the far end, facing al-Mu'tasim; the disc warms when he is turned to and when he answers
    const warm = RM ? .6 : Math.max(seg(p, P_TURN, P_TURN + .02) * (1 - seg(p, .87, .9)) * .55, seg(p, .53, .55) * (1 - seg(p, .87, .9)));
    const [jx, jy] = P(JAW[0], .01, JAW[1]), jh = hpx(JAW[1], 1.62);
    let jHead = [jx, jy - jh * .55];
    items.push([JAW[1], () => {
      if (warm > 0) { g.globalCompositeOperation = 'lighter'; F.glow(g, jx, jy - jh * .5, jh * 1.3, '255,214,150', .22 * warm); g.globalCompositeOperation = 'source-over'; }
      const at = window.Holy && Holy.draw(g, { who: 'jawad', pose: 'sit', x: jx, y: jy, h: jh, t: T, amb: .62, glow: .5 + .4 * warm });
      if (at) jHead = [at.x, at.y - at.r];
    }]);
    // al-Mu'tasim, near, from behind: his head to the left row (B), the right row (C), then to Abu Ja'far (D1 on)
    const turn = RM ? 0 : -.7 * seg(p, .13, .15) + 1.4 * seg(p, .26, .28) - .7 * seg(p, P_TURN, P_TURN + .015);
    const [mx, my] = P(MUT[0], DAIS, MUT[1]), mh = hpx(MUT[1], 1.76);
    items.push([MUT[1], () => caliph(g, F, mx, my, mh, '#150d0d', '#30242a', 'rgba(255,200,150,.34)', turn)]);
    items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());
    // the sun shafts over everyone, and the dust in them (ambient)
    g.globalCompositeOperation = 'lighter'; g.drawImage(st.light, 0, 0, W, H);
    if (!RM) {
      for (let i = 0; i < 46; i++) {
        const zc = WIN[i % 3], u = ((i * .618 + T * .012 * (1 + (i % 5) * .2)) % 1), v = (i * .377) % 1, w2 = (i * .731) % 1;
        const w0 = [XL, mix(1.95, 3.45, v), zc - .38 + w2 * .76], fl = onFloor(w0), pt = [mix(w0[0], fl[0], u), mix(w0[1], fl[1], u), mix(w0[2], fl[2], u)], [px, py] = P(...pt);
        g.fillStyle = `rgba(255,232,190,${(.35 * Math.sin(Math.PI * u) * (.6 + .4 * Math.sin(T * 1.7 + i))).toFixed(3)})`; g.fillRect(px, py, 1.3, 1.3);
      }
    }
    g.globalCompositeOperation = 'source-over';

    // the page
    const fn = Math.max(10.5, Math.min(14, f * .0175));
    // the page (on phones it gives way to the last block's gloss)
    const Rc = pageRect(W, H, wide), pts = SJ_PTS.map((_, i) => RM ? 1 : seg(p, .675 + i * .009, .687 + i * .009));
    const s = {
      a: RM ? 1 : seg(p, .055, .085) * (wide ? 1 : 1 - seg(p, .875, .9)), trace: RM ? 1 : seg(p, .07, .11), shift: RM ? 1 : ease.io(seg(p, .625, .655)),
      l1: RM ? 1 : ease.io(seg(p, .15, .18)), l1L: RM ? 1 : seg(p, .17, .19), l2: RM ? 1 : ease.io(seg(p, .285, .315)), l2L: RM ? 1 : seg(p, .3, .32),
      l3: RM ? 1 : ease.io(seg(p, .535, .565)), l3L: RM ? 1 : seg(p, .555, .575), dim: RM ? 1 : seg(p, .53, .56),
      kaff: RM ? 0 : fade(p, .565, .58, .62, .635), sj: RM ? 1 : seg(p, .645, .675), pts, link: RM ? 1 : seg(p, .775, .8),
      palm: RM ? 1 : ease.io(seg(p, .79, .825)), bright: RM ? 1 : seg(p, .8, .82), pull: RM ? 1 : seg(p, .815, .84),
    };
    page(g, F, Rc, s, T, fn);

    // the words: the names, and words cut from the captions
    const fs = Math.max(13, Math.min(21, f * .026)), light = '238,232,222', dim = '204,192,184';
    const say = (txt, x, y, size, a, col, font = FONT.naskh) => {
      if (a <= .01) return;
      g.font = `${size.toFixed(1)}px ${font}`; const w = g.measureText(enTr(txt)).width;
      x = Math.max(w / 2 + 8, Math.min(W - w / 2 - 8, x)); // kept inside the frame
      g.save(); g.translate(x, y - size * .32); g.scale(Math.max(1, w * .62 / size), .62); F.glow(g, 0, 0, size * 1.1, '15,9,8', .65 * a); g.restore();
      F.label(g, txt, x, y, size, a, col, font);
    };
    const mTop = my - mh * .7;
    F.label(g, 'المعتصم', mx, mTop - fn * .3, fn, .78, dim, FONT.ui);
    F.label(g, 'السارق', tx, ty - th * 1.1 - fn * .4, fn, RM ? 0 : .78 * fade(p, -.02, .02, .05, .065), dim, FONT.ui); // named only before the page comes up: never a label under the arm
    const ib = heads[0];
    F.label(g, 'ابن أبي داود', ib[0], ib[1] - fn * 1.3, fn, RM ? .75 : .8 * Math.max(fade(p, .135, .15, .37, .39), seg(p, .92, .94)), '214,204,232', FONT.ui);
    say('في أيّ موضعٍ يجب أن يُقطع', mx + (wide ? mh * .22 : 0), mTop - fn * 3.1, fs, RM ? 0 : fade(p, .045, .07, .11, .125), light);
    say('من الكرسوع', ib[0] + ib[2] * .62, ib[1] + ib[2] * .06, fs, RM ? 0 : fade(p, .14, .155, .205, .22), light);
    const rr = heads[4]; // the right row's nearest man: clear of the thief and of Abu Ja'far
    say('بل يجب القطع من المرفق', rr[0] - rr[2] * .05, rr[1] - fn * (wide ? 2 : 1.4), fs, RM ? 0 : fade(p, .27, .29, .335, .35), light);
    const jTop = jHead[1] - jh * .2;
    say('اعفني عن هذا يا أمير المؤمنين', jx, jTop, fs, RM ? 0 : fade(p, .425, .44, .465, .475), light);
    say('أقسمت عليك بالله', mx + (wide ? mh * .22 : 0), mTop - fn * 3.1, fs, RM ? 0 : fade(p, .468, .48, .5, .512), light);
    say('فأعجب المعتصم ذلك', mx + (wide ? mh * .22 : 0), mTop - fn * 3.1, fs, RM ? 0 : fade(p, .9, .915, .945, .96), light);
    say('قامت قيامتي', ib[0] + ib[2] * .62, ib[1] + ib[2] * .06, fs, RM ? 0 : seg(p, .945, .965), light);
  },
};
})();
