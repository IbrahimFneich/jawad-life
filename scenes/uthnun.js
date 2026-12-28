(() => {
// يا ذا العثنون (al-Kafi 1:494–495 h4: 'Ali b. Muhammad «عن بعض أصحابنا» ← Muhammad b. al-Rayyan; mursal, so every
// caption carries the host's chip in the dashed style). al-Ma'mun tried every trick on Abu Ja'far and none took: two
// hundred maidservants, each with a cup holding a jewel, came to meet him where he sat «في موضع الأخيار», and he did not
// turn to them. Mukhariq, a man of voice, oud and playing, promised al-Ma'mun, sat before him, cried out so the household
// gathered, played and sang; he turned neither right nor left; then he raised his head: «اتّقِ الله يا ذا العثنون»; the
// plectrum and the oud fell from his hands, and he had no use of his hands until he died.
// One set, a pinhole camera in metres (x across, y up, z away), painted once per size (the shape of rida-life
// munazara.js): al-Ma'mun's hall at night, his place on a dais under a hung arch at the back, a carpet down the middle,
// doors in the back wall and in both side walls, hanging lamps. al-Jawad only by Holy.draw (who 'jawad', a youth: the
// report gives no age for that day), seated facing us, still, the whole scene; al-Ma'mun in the near left, seated, seen
// from behind (a plain wound turban, no cap); Mukhariq and the men of the house faceless men (S.shayba.F man/manM),
// Mukhariq seated in profile with the oud (player() below); the women veiled silhouettes, no disc, no body detail
// (woman() below, the shape of rida-life hisn.js veiled). NO sound: the oud is drawn and silent.
//   -.02–.29  (a) caption 1: «موضع الأخيار» under the dais (-.02–.16); the maidservants come in by the two back doors
//             and fill a file each side, in front of the dais and beside it, the nearest places first (.025–.155);
//             cups raised, each jewel a small light (.15–.18); «فلم يلتفت إليهنّ» over him (.185–.215, gone by .28); they
//             go back out, those nearest the doors first (.222–.317)
//   .31–.61   (b) caption 2: Mukhariq comes in by the left door carrying his oud (.332–.372) and bows to al-Ma'mun
//             (.376–.41, «فأنا أكفيك أمره» between them); walks to the carpet's edge before him and sits (.412–.45); the
//             cry: one silent ring from his head (.455–.5, «فشهق مخارق شهقةً») and the household comes in by every door,
//             four of them close about him (.458–.6); he plays: the plectrum hand moves and silent arcs rise from the oud
//             toward him (.5 up to .645); «لا يلتفت إليه لا يميناً ولا شمالاً» over him (.55–.59, gone by .635)
//   .62–.84   (c) caption 3: at .645 the arcs and the hand stop dead; the disc flares (the raised head, .645–.66, then
//             settles); «اتّقِ الله يا ذا العثنون» over him (.648–.67, held to .835, gone by .86); the plectrum falls
//             (.668–.69), the oud slides off his lap to the floor (.675–.72), his arms drop and his back bows (.668–.7);
//             «فسقط المضراب من يده والعود» under him (.7–.83)
//   .85–1     (d) caption 4 and the gloss: the oud and the plectrum lie where they fell; «فزعت فزعةً لا أفيق منها أبداً»
//             under him (.885–.92, held)
//   reduced motion (data-rest .78): the household gathered, the oud and plectrum on the floor, the word over him
// Invented (the gloss lists it): the hall, its doors, arches, windows, hanging, carpet and lamps; the number of
// maidservants drawn (24 of 200), their files and the colours of the jewels; the number and places of the household;
// al-Ma'mun's place and his back to us; the promise and the bow staged in the same hall (the report does not say where
// he promised); where Mukhariq sits, his way in, the shape of his oud; the cry as one ring; the silent arcs; the
// disc's light for the raised head (holy.js has no head turn for a seated figure); where the oud falls. «طويل اللحية» is
// not drawn (no face): caption and the chapter's note only. Canvas words: «موضع الأخيار», the two names, and words cut
// from the captions, nothing else.
const R = rng(495);
const along = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mx3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const fade = (p, a0, a1, b0, b1) => seg(p, a0, a1) * (1 - seg(p, b0, b1)); // in over a0–a1, out over b0–b1
// the hall (metres)
const XL = -4.4, XR = 4.4, YC = 7.2, ZN = 3, ZB = 14, DZ = 9.6, DH = .5, DX = 2.2, LY = 4.35;
const JAW = [0, 10.25], MAM = [-1.5, 4.35], MUK = [1.3, 7.45], BOW = [-.5, 5.05];
const BDOOR = 3.2, LDOOR = 6.2, RDOOR = 7.8; // the back doors' centres (x = ±3.2), the side doors' centres (z)
const LAMPS = [[-1.9, 5.7], [1.9, 5.7], [-1.9, 8.3], [1.9, 8.3], [-1.25, 11.9], [1.25, 11.9]];
const P_WORD = .645; // his word: the playing stops dead here
// the maidservants: two files a side, the nearest places filled first; the jewels' colours are art
const JEWEL = ['255,96,124', '110,226,170', '130,170,255', '255,222,150', '226,132,255'];
const VCOL = [[44, 24, 36], [40, 23, 46], [51, 25, 31], [35, 26, 44], [46, 28, 26]];
const UPATH = [[1.5, 6.5], [1.5, 9.15], [2.75, 9.75], [2.75, 12.95]];
const onPath = (P0, u) => { // the point at distance u along a polyline
  for (let i = 0; i < P0.length - 1; i++) { const a = P0[i], b = P0[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (u <= l || i === P0.length - 2) return along(a, b, c01(u / l)); u -= l; }
};
const plen = (P0) => P0.slice(1).reduce((s, b, i) => s + Math.hypot(b[0] - P0[i][0], b[1] - P0[i][1]), 0);
const MAIDS = Array.from({ length: 24 }, (_, i) => {
  const side = i % 2 ? 1 : -1, j = i >> 1, [ux, uz] = onPath(UPATH, (j + .5) / 12 * plen(UPATH)), off = (j % 2 ? .16 : 0) + R() * .05;
  const x = side * (ux + off), z = uz + (uz < 9.2 ? 0 : off * .3), door = [side * BDOOR, ZB - .25];
  const path = z < 9.7 ? [door, [side * 2.75, 9.45], [x, z]] : [door, [x, z]];
  const in0 = .025 + j * .0075 + (side > 0 ? .003 : 0), out0 = .222 + (11 - j) * .005 + (side > 0 ? .002 : 0);
  return { side, x, z, path, len: plen(path), in0, in1: in0 + .045, out0, out1: out0 + .04, h: 1.56 + R() * .06, col: VCOL[(R() * 5) | 0], jc: JEWEL[i % 5], ph: R() * TAU };
});
// the household (art: their number and places): [x, z, woman?]; the far ones come in by the back doors, the near ones by
// the side doors; «اجتمع عليه»: four of them stand close about Mukhariq
const HOUSE = [[-3.75, 12.9, 0], [-3.25, 13.5, 1], [-3.9, 11.5, 0], [3.75, 12.7, 1], [3.3, 13.55, 0], [3.9, 11.3, 0],
  [-3.85, 8.6, 1], [-3.7, 7.3, 0], [2.0, 8.9, 0], [2.5, 8.3, 1], [2.75, 9.25, 0], [-2.05, 8.35, 0], [-2.7, 13.7, 0], [2.75, 13.65, 1]].map(([x, z, w], i) => ({
  x, z, w, from: z > 10 ? [Math.sign(x) * BDOOR, ZB - .25] : [x < 0 ? XL + .15 : XR - .15, x < 0 ? LDOOR : RDOOR],
  in0: .458 + i * .006, h: w ? 1.58 : 1.7 + R() * .06, col: w ? VCOL[i % 5] : [[30, 22, 26], [26, 22, 30], [34, 24, 20]][i % 3], ph: R() * TAU,
}));

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const poly = (q, pts) => { q.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) q.lineTo(pts[i][0], pts[i][1]); q.closePath(); };
const fillPoly = (q, pts, fs) => { q.beginPath(); poly(q, pts); q.fillStyle = fs; q.fill(); };
const line = (q, a, b, w, col) => { q.strokeStyle = col; q.lineWidth = w; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); };
const lin = (q, x0, y0, x1, y1, stops) => { const gr = q.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const rad = (q, x, y, r0, r1, stops) => { const gr = q.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
// the camera; phones squeeze the hall across (xs) and keep it in the lower part, under the captions
function cam(W, H) {
  const wide = W > 640, f = wide ? Math.min(W * .56, H * .95) : Math.min(W * 1.18, H * .56);
  const vx = wide ? W * .33 : W * .5, vy = wide ? H * .3 : H * .62, ey = 3.4, xs = wide ? 1 : .72;
  return { wide, f, vx, vy, ey, xs, P: (x, y, z) => [vx + f * x * xs / z, vy - f * (y - ey) / z] };
}
// an arched opening in the plane z = Z0 between x0 and x1, springing at ys from yb; the same in the plane x = X0
function archZ(P, Z0, x0, x1, ys, yb = 0) {
  const r = (x1 - x0) / 2, xm = (x0 + x1) / 2, pts = [P(x0, yb, Z0), P(x0, ys, Z0)];
  for (let i = 1; i < 18; i++) { const a = Math.PI - i / 18 * Math.PI; pts.push(P(xm + Math.cos(a) * r, ys + Math.sin(a) * r * 1.15, Z0)); }
  pts.push(P(x1, ys, Z0), P(x1, yb, Z0));
  return pts;
}
function archX(P, X0, z0, z1, ys, yb = 0) {
  const r = (z1 - z0) / 2, zm = (z0 + z1) / 2, pts = [P(X0, yb, z0), P(X0, ys, z0)];
  for (let i = 1; i < 14; i++) { const a = Math.PI - i / 14 * Math.PI; pts.push(P(X0, ys + Math.sin(a) * r * 1.2, zm + Math.cos(a) * r)); }
  pts.push(P(X0, ys, z1), P(X0, yb, z1));
  return pts;
}
// a pool of light on a level (y) around (x, z), flattened by the perspective
function pool(q, C, x, z, r, col, a, y = 0) {
  if (a <= .003) return;
  const [cx, cy] = C.P(x, y, z), rx = C.f * r * C.xs / z, ry = Math.max(1, (C.P(x, y, z - r * .8)[1] - C.P(x, y, z + r * .8)[1]) / 2);
  q.save(); q.translate(cx, cy); q.scale(1, ry / rx);
  q.fillStyle = rad(q, 0, 0, 0, rx, [[0, `rgba(${col},${a})`], [1, `rgba(${col},0)`]]); q.fillRect(-rx, -rx, rx * 2, rx * 2);
  q.restore();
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
// a lit doorway: its frame, the warm room beyond, a curtain drawn back
function doorway(q, pts, frame, f, z) {
  q.save(); q.beginPath(); poly(q, pts); q.lineWidth = Math.max(2, f * .16 / z); q.strokeStyle = frame; q.stroke(); q.restore();
  const ys = pts.map((v) => v[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
  fillPoly(q, pts, lin(q, 0, y0, 0, y1, [[0, '#4a2018'], [.55, '#9a5430'], [1, '#e2a464']]));
}

// ---------- the hall, painted once per size ----------
function paintSet(W, H, d, C) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d'), r = rng(4940), { P, f } = C;
  q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  q.fillStyle = '#0e080a'; q.fillRect(0, 0, W, H);
  // the ceiling: dark boards, cross-beams with a thin gold line
  fillPoly(q, [P(XL, YC, ZN), P(XR, YC, ZN), P(XR, YC, ZB), P(XL, YC, ZB)], lin(q, 0, 0, 0, P(0, YC, ZB)[1], [[0, '#0d0709'], [1, '#26151a']]));
  for (let z = ZN + .5; z < ZB; z += 1.1) {
    line(q, P(XL, YC, z), P(XR, YC, z), Math.max(1, f * .2 / z), '#2e1b1c');
    line(q, P(XL, YC - .1, z + .1), P(XR, YC - .1, z + .1), Math.max(.5, f * .025 / z), 'rgba(222,178,104,.22)');
  }
  // the back wall: plaster in lamplight, the arch over his place with its tiled frame and hanging, a door on each side
  const back = [P(XL, 0, ZB), P(XL, YC, ZB), P(XR, YC, ZB), P(XR, 0, ZB)];
  fillPoly(q, back, lin(q, 0, back[1][1], 0, back[0][1], [[0, '#2a171b'], [.5, '#55332f'], [1, '#7a4c3c']]));
  q.save(); q.beginPath(); poly(q, back); q.clip();
  for (let i = 0; i < 60; i++) { // the plaster's mottling
    const x = mix(back[0][0], back[3][0], r()), y = mix(back[1][1], back[0][1], r()), rr = f * (.04 + r() * .14) / 12, a = .04 + r() * .06;
    q.fillStyle = rad(q, x, y, 0, rr, [[0, r() > .5 ? `rgba(255,220,190,${a})` : `rgba(30,14,16,${a})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  q.restore();
  const ix0 = -1.55, ix1 = 1.55, iys = 3.5;
  const frame = [P(ix0 - .42, DH, ZB - .01), P(ix0 - .42, 6.3, ZB - .01), P(ix1 + .42, 6.3, ZB - .01), P(ix1 + .42, DH, ZB - .01)];
  fillPoly(q, frame, '#3a1628'); // a band of mulberry tile round the arch
  q.strokeStyle = 'rgba(226,190,130,.2)'; q.lineWidth = Math.max(.6, f * .02 / ZB);
  for (let y = DH + .25; y < 6.3; y += .25) { const a = P(ix0 - .42, y, ZB), b = P(ix1 + .42, y, ZB); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); }
  for (let x = ix0 - .42; x < ix1 + .43; x += .25) { const a = P(x, DH, ZB), b = P(x, 6.3, ZB); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); }
  line(q, P(ix0 - .42, 6.3, ZB), P(ix1 + .42, 6.3, ZB), Math.max(1, f * .06 / ZB), '#c9a54e');
  fillPoly(q, archZ(P, ZB - .02, ix0 - .12, ix1 + .12, iys, DH), '#b8905e');
  const arch = archZ(P, ZB - .02, ix0, ix1, iys, DH);
  fillPoly(q, arch, lin(q, 0, arch[9][1], 0, arch[0][1], [[0, '#12070c'], [1, '#2a1018']]));
  // the hanging in the arch: deep rose, a gold border, a small plain lattice; no writing
  const hx0 = ix0 + .32, hx1 = ix1 - .32, hy1 = iys + .35, hang = [P(hx0, DH + .05, ZB - .05), P(hx0, hy1, ZB - .05), P(hx1, hy1, ZB - .05), P(hx1, DH + .05, ZB - .05)];
  fillPoly(q, hang, lin(q, 0, hang[1][1], 0, hang[0][1], [[0, '#6a2240'], [1, '#3e1226']]));
  q.save(); q.beginPath(); poly(q, hang); q.clip();
  q.strokeStyle = 'rgba(226,184,120,.2)'; q.lineWidth = Math.max(.5, f * .012 / ZB);
  for (let x = hx0 - 4; x < hx1 + 4; x += .4) { const a = P(x, DH, ZB - .05), b = P(x + 4, hy1, ZB - .05), c2 = P(x + 4, DH, ZB - .05), d2 = P(x, hy1, ZB - .05); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.moveTo(c2[0], c2[1]); q.lineTo(d2[0], d2[1]); q.stroke(); }
  q.restore();
  q.strokeStyle = '#c9a54e'; q.lineWidth = Math.max(1, f * .05 / ZB); q.beginPath(); poly(q, hang); q.stroke();
  for (let i = 0; i < 9; i++) line(q, P(mix(hx0, hx1, i / 8), hy1, ZB - .05), P(mix(hx0, hx1, i / 8), hy1 - .5, ZB - .05), Math.max(.5, f * .03 / ZB), 'rgba(0,0,0,.25)'); // its folds
  for (const s of [-1, 1]) {
    fillPoly(q, archZ(P, ZB - .02, s * BDOOR - .72, s * BDOOR + .72, 2.3), '#4e3022');
    doorway(q, archZ(P, ZB - .02, s * BDOOR - .58, s * BDOOR + .58, 2.3), '#2a1812', f, ZB);
    const cx = s * BDOOR - s * .58; // a curtain drawn back to the side nearer the arch
    fillPoly(q, [P(cx, 0, ZB - .04), P(cx, 2.9, ZB - .04), P(cx + s * .32, 2.9, ZB - .04), P(cx + s * .44, 0, ZB - .04)], '#4a1426');
  }
  // the side walls: plaster, blind arches, a tiled dado, a door in each; high windows on the night (left)
  const west = [P(XL, 0, ZN), P(XL, YC, ZN), P(XL, YC, ZB), P(XL, 0, ZB)];
  fillPoly(q, west, lin(q, P(XL, 0, ZN)[0], 0, P(XL, 0, ZB)[0], 0, [[0, '#1e1012'], [1, '#5a3830']]));
  const east = [P(XR, 0, ZN), P(XR, YC, ZN), P(XR, YC, ZB), P(XR, 0, ZB)];
  fillPoly(q, east, lin(q, P(XR, 0, ZB)[0], 0, W, 0, [[0, '#5a3830'], [1, '#170c0e']]));
  for (const X of [XL, XR]) {
    const s = Math.sign(X);
    for (let z = ZN + 1.2; z < ZB - .5; z += 2.6) {
      const blind = archX(P, X - s * .01, z - .85, z + .85, 3.6, .9);
      q.beginPath(); poly(q, blind); q.fillStyle = 'rgba(16,8,10,.4)'; q.fill();
      q.strokeStyle = 'rgba(226,190,150,.14)'; q.lineWidth = Math.max(.8, f * .03 / z); q.stroke();
    }
    fillPoly(q, [P(X - s * .01, 0, ZN), P(X - s * .01, .95, ZN), P(X - s * .01, .95, ZB), P(X - s * .01, 0, ZB)], '#2c1420');
    line(q, P(X - s * .02, .95, ZN), P(X - s * .02, .95, ZB), Math.max(1, f * .03 / 9), 'rgba(214,180,120,.45)');
    const dz = s < 0 ? LDOOR : RDOOR;
    fillPoly(q, archX(P, X - s * .02, dz - .74, dz + .74, 2.3), '#4e3022');
    doorway(q, archX(P, X - s * .03, dz - .6, dz + .6, 2.3), '#2a1812', f, dz);
  }
  for (const zc of [9.1, 11.9]) { // the high windows: night blue, a few stars, a lattice
    const w = archX(P, XL + .02, zc - .55, zc + .55, 5.3, 3.9);
    fillPoly(q, archX(P, XL + .02, zc - .7, zc + .7, 5.3, 3.75), '#2a1814');
    fillPoly(q, w, lin(q, 0, Math.min(...w.map((v) => v[1])), 0, Math.max(...w.map((v) => v[1])), [[0, '#0c1230'], [1, '#2a2a52']]));
    q.save(); q.beginPath(); poly(q, w); q.clip();
    for (let i = 0; i < 14; i++) { const [x, y] = P(XL, 3.9 + r() * 1.9, zc - .55 + r() * 1.1); q.fillStyle = `rgba(236,236,226,${(.4 + r() * .5).toFixed(2)})`; q.fillRect(x, y, 1.2, 1.2); }
    q.strokeStyle = 'rgba(40,24,18,.9)'; q.lineWidth = Math.max(1, f * .03 / zc);
    for (let y = 4.1; y < 6.2; y += .3) line(q, P(XL, y, zc - .55), P(XL, y, zc + .55), Math.max(1, f * .03 / zc), 'rgba(40,24,18,.9)');
    for (let z = zc - .55; z < zc + .6; z += .28) line(q, P(XL, 3.9, z), P(XL, 6, z), Math.max(1, f * .03 / zc), 'rgba(40,24,18,.9)');
    q.restore();
  }
  // the floor: dark fired tiles in squares, worn; the lamps' and the doors' light on it
  const floor = [P(XL, 0, ZN), P(XR, 0, ZN), P(XR, 0, ZB), P(XL, 0, ZB)];
  fillPoly(q, floor, lin(q, 0, P(0, 0, ZB)[1], 0, H, [[0, '#5a3428'], [.4, '#3c211c'], [1, '#170c0d']]));
  q.save(); q.beginPath(); poly(q, floor); q.clip();
  for (let z = ZN; z < ZB; z += .7) line(q, P(XL, 0, z), P(XR, 0, z), Math.max(.5, f * .018 / z), 'rgba(16,8,6,.35)');
  for (let x = XL; x <= XR; x += .7) line(q, P(x, 0, ZN), P(x, 0, ZB), Math.max(.5, f * .012 / 8), 'rgba(16,8,6,.3)');
  for (let i = 0; i < 70; i++) {
    const z = 1 / (1 / ZN + r() * (1 / ZB - 1 / ZN)), [x, y] = P(XL + r() * (XR - XL), 0, z), rr = f * (.4 + r()) / z, a = .03 + r() * .05;
    q.save(); q.translate(x, y); q.scale(1, .32); q.fillStyle = rad(q, 0, 0, 0, rr, [[0, r() > .5 ? `rgba(240,190,150,${a})` : `rgba(8,4,4,${a * 1.5})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(-rr, -rr, rr * 2, rr * 2); q.restore();
  }
  for (const [lx, lz] of LAMPS) pool(q, C, lx, lz, 1.9, '255,186,130', .16);
  for (const s of [-1, 1]) pool(q, C, s * BDOOR, ZB - .5, 1.3, '255,170,100', .22);
  pool(q, C, XL + .4, LDOOR, 1.2, '255,170,100', .2); pool(q, C, XR - .4, RDOOR, 1.2, '255,170,100', .18);
  q.restore();
  // the carpet down the middle, and al-Ma'mun's rug in the near left
  rug(q, C, -1.05, 1.05, 4.2, DZ - .1, 0, '#6e1e2a', '#1d1f40', 'rgba(226,190,120,.42)');
  rug(q, C, MAM[0] - .7, MAM[0] + .7, MAM[1] - .5, MAM[1] + .6, 0, '#3e2a24', '#5e4630', 'rgba(214,190,140,.3)');
  // the dais, «موضع الأخيار»: its face in carved panels, its top carpeted, his rug and a bolster behind him
  fillPoly(q, [P(-DX, 0, DZ), P(-DX, DH, DZ), P(DX, DH, DZ), P(DX, 0, DZ)], lin(q, 0, P(0, DH, DZ)[1], 0, P(0, 0, DZ)[1], [[0, '#5a3226'], [1, '#2a1610']]));
  for (const s of [-1, 1]) fillPoly(q, [P(s * DX, 0, DZ), P(s * DX, DH, DZ), P(s * DX, DH, ZB), P(s * DX, 0, ZB)], s < 0 ? '#3a2018' : '#2a1610');
  for (let x = -DX + .25; x < DX - .2; x += .55) fillPoly(q, [P(x, .1, DZ - .01), P(x, DH - .1, DZ - .01), P(x + .35, DH - .1, DZ - .01), P(x + .35, .1, DZ - .01)], 'rgba(214,170,96,.12)');
  line(q, P(-DX, DH, DZ), P(DX, DH, DZ), Math.max(1, f * .03 / DZ), 'rgba(236,200,130,.55)');
  rug(q, C, -DX, DX, DZ, ZB, DH, '#2e1c34', '#1c1222', 'rgba(214,180,110,.3)');
  rug(q, C, JAW[0] - .75, JAW[0] + .75, JAW[1] - .6, JAW[1] + .7, DH + .01, '#7c2a32', '#c9a54e', 'rgba(250,220,150,.45)');
  { const a = P(JAW[0] - .72, DH + .08, JAW[1] + .75), b = P(JAW[0] + .72, DH + .08, JAW[1] + .75), hh = f * .42 / JAW[1];
    q.fillStyle = lin(q, 0, a[1] - hh, 0, a[1], [[0, '#a8505a'], [1, '#5a1e2a']]); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(a[0], a[1] - hh * .8); q.quadraticCurveTo((a[0] + b[0]) / 2, a[1] - hh * 1.15, b[0], b[1] - hh * .8); q.lineTo(b[0], b[1]); q.closePath(); q.fill(); }
  // the lamps' chains and glass bowls (their flames are laid on each frame)
  for (const [lx, z] of LAMPS) {
    line(q, P(lx, YC, z), P(lx, LY + .3, z), Math.max(.6, f * .016 / z), 'rgba(150,118,78,.7)');
    const [x, y] = P(lx, LY, z), w = f * .17 / z;
    q.fillStyle = 'rgba(186,140,96,.55)'; q.beginPath(); q.moveTo(x - w, y - w * .5); q.quadraticCurveTo(x - w * 1.1, y + w * .9, x, y + w); q.quadraticCurveTo(x + w * 1.1, y + w * .9, x + w, y - w * .5); q.closePath(); q.fill();
    q.fillStyle = 'rgba(222,190,130,.75)'; q.fillRect(x - w * .55, y - w * 1.2, w * 1.1, w * .7);
  }
  // haze toward the back, grain, a vignette
  const hz = P(0, 2, ZB);
  q.fillStyle = rad(q, hz[0], hz[1], f * .02, f * .7, [[0, 'rgba(236,180,150,.12)'], [1, 'rgba(236,180,150,0)']]); q.fillRect(0, 0, W, H);
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = .07; q.fillStyle = q.createPattern(grainTile(), 'repeat'); q.fillRect(0, 0, W, H); q.restore();
  q.fillStyle = rad(q, C.vx, C.vy + H * .15, Math.min(W, H) * .32, Math.hypot(W, H) * .78, [[0, 'rgba(6,3,4,0)'], [1, 'rgba(6,3,4,.55)']]); q.fillRect(0, 0, W, H);
  return c;
}

// ---------- the people ----------
// a veiled woman (rida-life hisn.js veiled): one dark shape, no disc, no body detail; walk sways the hem; cup >= 0 holds
// a small cup out toward dir, raised by cup (0 at the waist .. 1 at the chest), its jewel a small light (jc, ja)
function woman(g, F, x, y, hh, dir, col, rim, walk, ph, cup, jc, ja) {
  const sw = walk ? Math.sin(ph) * .022 : 0, bob = walk ? Math.abs(Math.sin(ph)) * hh * .012 : 0;
  const cx = dir * .21, cy = -(.5 + .14 * Math.max(0, cup));
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(x + dx, y - bob + dy); g.scale(hh, hh); g.fillStyle = fill; g.beginPath();
    g.moveTo(-.19 + sw, 0);
    g.quadraticCurveTo(-.2, -.3, -.165, -.52); g.quadraticCurveTo(-.15, -.68, -.15, -.74); g.quadraticCurveTo(-.15, -.8, -.082, -.845);
    g.bezierCurveTo(-.112, -.9, -.085, -1, 0, -1); g.bezierCurveTo(.085, -1, .112, -.9, .082, -.845);
    g.quadraticCurveTo(.15, -.8, .15, -.74); g.quadraticCurveTo(.15, -.68, .165, -.52); g.quadraticCurveTo(.2, -.3, .19 + sw, 0);
    g.quadraticCurveTo(sw * .5, .014, -.19 + sw, 0); g.fill();
    if (cup >= 0) { g.beginPath(); F.limb(g, [[dir * .1, -.72], [dir * .17, (cy - .72) / 2 + .03], [cx, cy + .012]], [.036, .03, .024]); g.fill(); }
    g.restore();
  };
  if (rim) shape(rim, -dir * hh * .008, -hh * .006);
  shape(css(col), 0, 0);
  g.save(); g.translate(x, y - bob); g.scale(hh, hh); // the wrap's front edge: cloth, not body
  g.strokeStyle = 'rgba(0,0,0,.32)'; g.lineWidth = .01; g.beginPath(); g.moveTo(dir * .055, -.9); g.quadraticCurveTo(dir * .11, -.5, dir * .1 + sw, 0); g.stroke(); g.restore();
  if (cup < 0) return;
  const X = x + cx * hh, Y = y - bob + cy * hh, w = Math.max(2.2, hh * .05); // the cup («جام»): a small bowl of brass; the jewel in it
  g.fillStyle = '#b08848'; g.beginPath(); g.moveTo(X - w, Y - w * .2); g.quadraticCurveTo(X, Y + w * 1.1, X + w, Y - w * .2); g.closePath(); g.fill();
  g.fillStyle = 'rgba(240,210,150,.8)'; g.fillRect(X - w, Y - w * .32, w * 2, Math.max(.8, w * .2));
  if (ja > .01) {
    g.globalCompositeOperation = 'lighter'; F.glow(g, X, Y - w * .5, hh * .16, jc, .55 * ja); g.globalCompositeOperation = 'source-over';
    g.fillStyle = `rgba(${jc},${Math.min(1, ja).toFixed(3)})`; g.beginPath(); g.arc(X, Y - w * .45, Math.max(1.1, w * .38), 0, TAU); g.fill();
    g.fillStyle = `rgba(255,255,255,${(.8 * ja).toFixed(3)})`; g.beginPath(); g.arc(X - w * .12, Y - w * .55, Math.max(.6, w * .14), 0, TAU); g.fill();
  }
}
// the oud, its tail at (0, 0) and its head along +x, length 1: the pear-shaped bowl, the rose, the bridge, the short neck,
// the pegbox bent back; squash flattens it across (lying on the floor). Silent: nothing comes out of it but the rings.
function oudShape(g) {
  g.fillStyle = '#6a3c1c'; g.beginPath(); // the bowl
  g.moveTo(0, 0); g.bezierCurveTo(0, -.2, .3, -.24, .44, -.12); g.quadraticCurveTo(.54, -.05, .58, -.035); g.lineTo(.58, .035); g.quadraticCurveTo(.54, .05, .44, .12); g.bezierCurveTo(.3, .24, 0, .2, 0, 0); g.fill();
  g.fillStyle = '#c8975a'; g.beginPath(); // the soundboard
  g.moveTo(.02, 0); g.bezierCurveTo(.02, -.17, .3, -.2, .42, -.1); g.quadraticCurveTo(.5, -.045, .56, -.03); g.lineTo(.56, .03); g.quadraticCurveTo(.5, .045, .42, .1); g.bezierCurveTo(.3, .2, .02, .17, .02, 0); g.fill();
  g.fillStyle = '#2a160c'; g.beginPath(); g.arc(.34, 0, .045, 0, TAU); g.fill(); // the rose
  g.fillStyle = '#3a2210'; g.fillRect(.1, -.06, .025, .12); // the bridge
  g.fillStyle = '#4a2a14'; g.beginPath(); g.moveTo(.56, -.032); g.lineTo(.82, -.026); g.lineTo(.82, .026); g.lineTo(.56, .032); g.fill(); // the neck
  g.beginPath(); g.moveTo(.81, -.03); g.lineTo(1, .09); g.lineTo(.98, .14); g.lineTo(.8, .03); g.fill(); // the pegbox, bent back
  g.strokeStyle = 'rgba(240,226,196,.55)'; g.lineWidth = .006; g.beginPath(); for (const k of [-.02, 0, .02]) { g.moveTo(.11, k); g.lineTo(.82, k * .8); } g.stroke();
}
function oud(g, x, y, L, ang, squash = 1, flip = 1) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(L, L * squash * flip); oudShape(g); g.restore();
}
// Mukhariq seated in profile with the oud on his lap, facing +x (dir -1 mirrors); h = standing height. s.strum 0..1:
// the plectrum hand moving (ph); s.limp 0..1: his arms dropped and his back bowed; s.fall 0..1 / s.pfall 0..1: the oud
// and the plectrum falling to the floor in front of him, where they then lie
const LEGS = [[-.18, 0], [-.2, -.1], [-.12, -.2], [.08, -.21], [.18, -.17], [.28, -.14], [.32, -.06], [.3, 0]];
const TORSO = [[-.14, -.15], [-.135, -.3], [-.115, -.42], [-.075, -.5], [0, -.53], [.07, -.51], [.1, -.44], [.11, -.32], [.12, -.17]];
function player(g, F, x, y, h, dir, col, rim, tc, s) {
  const limp = s.limp, k = s.fall, kp = s.pfall, sw = s.strum * Math.sin(s.ph) * .028, lean = limp * .26;
  // the oud: on the lap, or falling, or lying on the floor before him
  const ox = mix(-.02, .22, ease.out(k)), oy0 = mix(-.19, -.012, ease.in(k)) - Math.sin(Math.PI * seg(k, .86, 1)) * .018;
  const oa = mix(-.42, .04, ease.io(k)), osq = mix(1, .5, ease.io(k)), L = .52;
  const nk = [-.02 + Math.cos(-.42) * L * .66, -.19 + Math.sin(-.42) * L * .66]; // the neck point under the fretting hand
  const handN = [mix(nk[0], .14, limp), mix(nk[1], -.17, limp)], handS = [mix(.09, .2, limp), mix(-.25 + sw, -.16, limp)];
  const elbN = [mix(.13, .02, limp), mix(-.4, -.3, limp)], elbS = [mix(0, .07, limp), mix(-.31, -.27, limp)];
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  const upper = (fill, withArms) => { // the torso, head and turban, bowed forward about the hips by lean
    g.save(); g.translate(0, -.16); g.rotate(lean); g.translate(0, .16); g.fillStyle = fill;
    g.beginPath(); F.blob(g, TORSO); g.fill();
    g.beginPath(); g.arc(.035, -.6, .068, 0, TAU); g.fill();
    g.beginPath(); g.ellipse(.04, -.648, .088, .046, -.06, 0, TAU); g.fill();
    g.beginPath(); g.ellipse(.046, -.68, .06, .032, -.06, 0, TAU); g.fill();
    g.beginPath(); F.limb(g, [[-.02, -.64], [-.07, -.58], [-.09, -.5]], [.026, .02, .015]); g.fill(); // the turban's tail
    if (withArms) { g.beginPath(); F.limb(g, [[.04, -.46], elbS, handS], [.04, .034, .026]); g.fill(); }
    g.restore();
  };
  const farArm = (fill) => { g.save(); g.translate(0, -.16); g.rotate(lean); g.translate(0, .16); g.fillStyle = fill; g.beginPath(); F.limb(g, [[-.01, -.46], elbN, handN], [.038, .032, .024]); g.fill(); g.restore(); };
  if (rim) { g.save(); g.translate(-.016, -.012); farArm(rim); g.fillStyle = rim; g.beginPath(); F.blob(g, LEGS); g.fill(); upper(rim, true); g.restore(); }
  g.fillStyle = col; g.beginPath(); F.blob(g, LEGS); g.fill();
  upper(col, false);
  if (tc) { g.save(); g.translate(0, -.16); g.rotate(lean); g.translate(0, .16); g.fillStyle = tc; g.beginPath(); g.ellipse(.04, -.648, .088, .046, -.06, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.046, -.68, .06, .032, -.06, 0, TAU); g.fill(); g.restore(); }
  oud(g, ox, oy0, L, oa, osq);
  farArm(col); // the fretting hand over the neck
  // the near arm over the oud; the plectrum («المضراب») in its hand, or falling, or on the floor
  g.save(); g.translate(0, -.16); g.rotate(lean); g.translate(0, .16); g.fillStyle = col; g.beginPath(); F.limb(g, [[.04, -.46], elbS, handS], [.04, .034, .026]); g.fill(); g.restore();
  const c = Math.cos(lean), sn = Math.sin(lean), hx = handS[0] * c - (handS[1] + .16) * sn, hy = handS[0] * sn + (handS[1] + .16) * c - .16;
  const px = mix(hx, .44, ease.out(kp)), py = mix(hy, -.006, ease.in(kp)), pa = mix(.9, 3.0, kp);
  g.strokeStyle = '#efe2c4'; g.lineWidth = .012; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(pa) * .075, py + Math.sin(pa) * .075); g.stroke();
  g.restore();
  const bowl = [x + dir * h * (ox + Math.cos(oa) * L * .3), y + h * (oy0 + Math.sin(oa) * L * .3)], head = [x + dir * h * (.035 + Math.sin(lean) * .4), y - h * (.6 - (1 - Math.cos(lean)) * .3)];
  return { bowl, head, oudAt: [x + dir * h * (ox + L * .45), y + h * oy0] };
}
// al-Ma'mun from behind, seated: his back to us, the cloak's folds, a plain wound turban whose tail hangs down his back,
// no cap. h = standing height
const MB = [[-.36, 0], [-.35, -.08], [-.28, -.16], [-.24, -.27], [-.23, -.37], [-.2, -.43], [-.15, -.47], [-.07, -.49], [.07, -.49], [.15, -.47], [.2, -.43], [.23, -.37], [.24, -.27], [.28, -.16], [.35, -.08], [.36, 0]];
function mamun(g, F, x, y, h, col, tc, rim) {
  g.save(); g.translate(x, y); g.scale(h, h);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); F.blob(g, MB); g.fill();
    g.beginPath(); g.arc(0, -.545, .07, 0, TAU); g.fill();
    g.beginPath(); g.ellipse(0, -.59, .094, .054, 0, 0, TAU); g.fill();
    g.restore();
  };
  if (rim) { shape(rim, .014, -.01); shape(rim, -.012, -.008); }
  shape(col, 0, 0);
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = .009; g.beginPath(); // the cloak's folds
  g.moveTo(-.02, -.46); g.quadraticCurveTo(-.05, -.24, -.08, -.02); g.moveTo(.09, -.45); g.quadraticCurveTo(.13, -.24, .16, -.02); g.moveTo(-.13, -.43); g.quadraticCurveTo(-.19, -.22, -.23, -.02); g.stroke();
  g.fillStyle = tc;
  g.beginPath(); g.ellipse(0, -.59, .094, .054, 0, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(.004, -.625, .064, .035, 0, 0, TAU); g.fill();
  g.beginPath(); F.limb(g, [[.03, -.575], [.045, -.51], [.05, -.42]], [.028, .024, .017]); g.fill(); // its tail down his back
  g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = .008;
  for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(0, -.575 - k * .018, .086 - k * .006, .03, 0, .15, Math.PI - .15); g.stroke(); }
  g.restore();
}

S.uthnun = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    el.classList.toggle('en-gl', !!window.EN?.on && p >= .94); // English runs about twice the Arabic: the last panel shows its words, then its gloss alone (uthnun.css)
    const F = window.SCENES.shayba && window.SCENES.shayba.F; if (!F) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0e080a'; g.fillRect(0, 0, W, Hc);
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the hall keeps one screen at the stage's foot
    g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t;
    const C = cam(W, H), { P, f, wide } = C, key = `${W}x${H}x${d}`;
    if (st.key !== key) { st.key = key; st.set = paintSet(W, H, d, C); }
    g.drawImage(st.set, 0, 0, W, H);
    // the lamps' flames (flicker: ambient)
    g.globalCompositeOperation = 'lighter';
    LAMPS.forEach(([lx, lz], i) => {
      const [x, y] = P(lx, LY, lz), fl = reduced ? 1 : .9 + .1 * Math.sin(T * 4.7 + i * 1.9) * Math.sin(T * 2.3 + i);
      F.glow(g, x, y, f * 1.5 / lz, '255,176,120', .22 * fl); F.glow(g, x, y + f * .05 / lz, f * .28 / lz, '255,226,170', .8 * fl);
    });
    g.globalCompositeOperation = 'source-over';
    const hpx = (z, hm) => f * hm / z, haze = (col, z) => mx3(col, [92, 58, 56], c01((z - 5) / 11) * .4);
    const rimA = (z) => `rgba(255,186,140,${(.24 - c01((z - 5) / 10) * .1).toFixed(3)})`;
    const items = []; // [z, draw]: painted far to near
    // (a) the maidservants
    for (const m of MAIDS) {
      if (p < m.in0 || p > m.out1) continue;
      const kin = ease.io(seg(p, m.in0, m.in1)), kout = ease.io(seg(p, m.out0, m.out1));
      const [mx, mz] = onPath(m.path, m.len * (kout > 0 ? 1 - kout : kin));
      const walk = (kin > 0 && kin < 1) || (kout > 0 && kout < 1), dir = kout > 0 ? m.side : -m.side;
      const up = reduced ? 0 : seg(p, .15, .18) * (1 - seg(p, m.out0 - .004, m.out0 + .01));
      const ja = Math.min(seg(p, m.in1 - .01, m.in1 + .02), 1 - seg(p, m.out0 + .01, m.out1)) * (.55 + .45 * up) * (reduced ? 1 : .85 + .15 * Math.sin(T * 3.1 + m.ph));
      const alpha = Math.min(seg(mz, ZB - .25, ZB - .6), 1);
      items.push([mz, () => {
        const [x, y] = P(mx, 0, mz); g.save(); g.globalAlpha = .25 + .75 * alpha;
        woman(g, F, x, y, hpx(mz, m.h), dir, haze(m.col, mz), rimA(mz), walk, T * 6 + m.ph, up, m.jc, ja);
        g.restore();
      }]);
    }
    // (b) the household, gathered by the cry (and staying)
    for (const m of HOUSE) {
      if (p < m.in0 && !reduced) continue;
      const k = reduced ? 1 : ease.io(seg(p, m.in0, m.in0 + .06)), [mx, mz] = along(m.from, [m.x, m.z], k), walk = k > 0 && k < 1;
      const dir = walk ? Math.sign(m.x - m.from[0]) || 1 : Math.sign(MUK[0] - m.x);
      items.push([mz, () => {
        const [x, y] = P(mx, 0, mz), hh = hpx(mz, m.h);
        g.save(); g.globalAlpha = c01(.3 + k * 2);
        if (m.w) woman(g, F, x, y, hh, dir, haze(m.col, mz), rimA(mz), walk, T * 6 + m.ph, -1);
        else F.manM(g, x, y, hh, dir, { pose: walk ? 1 : 0, ph: T * 6 + m.ph, rx: .02, ry: -.012 }, css(haze(m.col, mz)), rimA(mz));
        g.restore();
      }]);
    }
    // al-Jawad: seated in his place, facing us, still the whole scene; the disc flares at his word
    const flare = reduced ? .6 : seg(p, P_WORD, P_WORD + .012) * (1 - .55 * seg(p, P_WORD + .04, P_WORD + .12));
    const [jx, jy] = P(JAW[0], DH, JAW[1]), jh = hpx(JAW[1], 1.6);
    let jHead = [jx, jy - jh * .55];
    items.push([JAW[1], () => {
      if (flare > 0) { g.globalCompositeOperation = 'lighter'; F.glow(g, jx, jy - jh * .5, jh * 1.6, '255,214,150', .32 * flare); g.globalCompositeOperation = 'source-over'; }
      const at = window.Holy && Holy.draw(g, { who: 'jawad', pose: 'sit', x: jx, y: jy, h: jh, t: T, amb: .5, glow: .55 + .45 * flare });
      if (at) jHead = [at.x, at.y - at.r];
    }]);
    // Mukhariq: in by the left door (.332), to al-Ma'mun, the bow, to his place before him (.45), seated with the oud
    const mukCol = [24, 15, 20], mukTc = 'rgba(176,150,130,.95)';
    let muk = null;
    if (p >= .332 || reduced) {
      const door = [XL + .15, LDOOR];
      let pos, mode, dir = 1, bow = 0;
      if (!reduced && p < .372) { pos = along(door, BOW, ease.io(seg(p, .332, .372))); mode = 'walk'; }
      else if (!reduced && p < .412) { pos = BOW; mode = 'stand'; dir = -1; bow = .32 * Math.min(seg(p, .376, .388), 1 - seg(p, .398, .41)); }
      else if (!reduced && p < .45) { const k = ease.io(seg(p, .412, .448)); pos = along(BOW, MUK, k); mode = k > 0 && k < 1 ? 'walk' : 'stand'; }
      else { pos = MUK; mode = 'sit'; dir = -1; }
      muk = { pos, mode, dir, bow };
      items.push([pos[1], () => {
        const [x, y] = P(pos[0], 0, pos[1]), hh = hpx(pos[1], 1.72), rim = rimA(pos[1]);
        if (mode !== 'sit') {
          const hand = F.manM(g, x, y, hh, dir, { pose: mode === 'walk' ? 1 : 0, ph: T * 6, bow, lamp: true, up: .05, tc: mukTc, rx: .02, ry: -.012 }, css(mukCol), rim);
          const a = dir > 0 ? -1.15 : -(Math.PI - 1.15), L = hh * .46; // the oud carried by its neck
          if (hand) oud(g, hand[0] - Math.cos(a) * L * .74, hand[1] - Math.sin(a) * L * .74, L, a, 1, dir);
          muk.head = [x + dir * hh * .02, y - hh * (1.02 - bow * .25)];
          return;
        }
        const playing = !reduced && p >= .5 && p < P_WORD ? seg(p, .5, .515) : 0;
        const limp = reduced ? 1 : ease.io(seg(p, .668, .7)), fall = reduced ? 1 : seg(p, .675, .72), pfall = reduced ? 1 : seg(p, .668, .69);
        const o = player(g, F, x, y, hh, -1, css(mukCol), rim, mukTc, { strum: playing, ph: T * 13, limp, fall, pfall });
        muk.head = o.head; muk.bowl = o.bowl; muk.oud = o.oudAt; muk.hh = hh;
      }]);
    }
    // al-Ma'mun, near, from behind; drawn last
    const [ax, ay] = P(MAM[0], 0, MAM[1]), ah = hpx(MAM[1], 1.74);
    items.push([MAM[1], () => mamun(g, F, ax, ay, ah, '#120a0e', '#2e2228', 'rgba(255,190,150,.32)')]);
    items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());

    // the silent marks: the cry (one ring, from p) and the playing (rings from the oud, ambient, stopping dead at his word)
    if (muk && muk.mode === 'sit' && muk.head) {
      g.globalCompositeOperation = 'lighter';
      const kc = reduced ? 0 : seg(p, .455, .5);
      if (kc > 0 && kc < 1) {
        g.strokeStyle = `rgba(255,214,190,${(.7 * (1 - kc)).toFixed(3)})`; g.lineWidth = Math.max(1.2, muk.hh * .012);
        g.beginPath(); g.arc(muk.head[0], muk.head[1], muk.hh * mix(.08, .85, ease.out(kc)), 0, TAU); g.stroke();
        F.glow(g, muk.head[0], muk.head[1], muk.hh * .5, '255,200,170', .28 * (1 - kc));
      }
      if (!reduced && p >= .5 && p < P_WORD) {
        const on = seg(p, .5, .515);
        for (let j = 0; j < 4; j++) {
          const k = (T * .42 + j / 4) % 1, rr = muk.hh * mix(.06, .62, k);
          g.strokeStyle = `rgba(243,200,140,${(.42 * on * (1 - k) * Math.min(1, k * 6)).toFixed(3)})`; g.lineWidth = Math.max(1, muk.hh * .007);
          g.beginPath(); g.arc(muk.bowl[0], muk.bowl[1], rr, Math.PI * 1.02, Math.PI * 1.55); g.stroke();
        }
      }
      g.globalCompositeOperation = 'source-over';
    }
    // the words: the names, «موضع الأخيار», and words cut from the captions
    const fn = Math.max(10.5, Math.min(13.5, f * .016)), fs = Math.max(13, Math.min(21, f * .026)), big = Math.max(21, Math.min(40, f * .05));
    const light = '235,233,228', dim = '196,184,184', R1 = reduced ? 1 : 0;
    const say = (txt, x, y, size, a, col, font = FONT.naskh) => {
      if (a <= .01) return;
      g.font = `${size.toFixed(1)}px ${font}`; const w = g.measureText(enTr(txt)).width;
      g.save(); g.translate(x, y - size * .32); g.scale(Math.max(1, w * .62 / size), .62); F.glow(g, 0, 0, size * 1.1, '14,7,10', .6 * a); g.restore();
      F.label(g, txt, x, y, size, a, col, font);
    };
    const under = P(0, 0, DZ);
    F.label(g, 'موضع الأخيار', jx, under[1] + fn * 1.6, fn, R1 ? 0 : .8 * fade(p, -.02, .03, .12, .16), dim, FONT.ui);
    F.label(g, 'المأمون', ax, ay - ah * .7, fn, .75, dim, FONT.ui);
    const jTop = jHead[1] - jh * .22;
    say('فلم يلتفت إليهنّ', jx, jTop, fs, R1 ? 0 : fade(p, .185, .215, .25, .28), light);
    say('لا يلتفت إليه لا يميناً ولا شمالاً', jx, jTop, fs, R1 ? 0 : fade(p, .55, .59, .61, .635), light);
    const sayA = reduced ? 1 : fade(p, P_WORD + .003, P_WORD + .025, .835, .86);
    if (sayA > 0) {
      const zx = wide ? jx : W * .5, zy = jTop - (wide ? big * .5 : big * .15);
      say('اتّقِ الله يا ذا العثنون', zx, zy, big, sayA);
      g.globalCompositeOperation = 'lighter'; F.glow(g, zx, zy - big * .3, big * 4, '243,200,110', .1 * sayA); g.globalCompositeOperation = 'source-over';
    }
    if (muk && muk.head) {
      const mh = muk.head;
      F.label(g, 'مخارق', mh[0], mh[1] - fn * 1.3, fn, R1 ? 0 : .8 * fade(p, .34, .36, .6, .64), dim, FONT.ui);
      say('فأنا أكفيك أمره', (mh[0] + ax) / 2, (mh[1] + ay - ah * .62) / 2, fs, R1 ? 0 : fade(p, .378, .39, .41, .425), light); // between him and al-Ma'mun, clear of al-Jawad
      say('فشهق مخارق شهقةً', mh[0], mh[1] - fn * 3, fs, R1 ? 0 : fade(p, .458, .47, .5, .52), light);
      const gy = P(MUK[0], 0, MUK[1])[1] + fs * 1.9, gx = wide ? P(MUK[0], 0, MUK[1])[0] - f * .02 : W * .5;
      say('فسقط المضراب من يده والعود', gx, gy, fs * .9, R1 ? 0 : fade(p, .7, .73, .8, .83), dim);
      say('فزعت فزعةً لا أفيق منها أبداً', gx, gy, fs, R1 ? 0 : seg(p, .885, .92), light);
    }
  },
};
})();
