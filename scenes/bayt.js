(() => {
// بيت فاطمة (al-Kafi 1:493–494 h2: al-Husayn b. Muhammad al-Ash'ari ← «شيخٌ من أصحابنا يقال له عبد الله بن رزين»).
// He came every day at noon to the Prophet's Mosque, got down in the court, greeted the Prophet, went back to the house
// of Fatima, took off his sandals and prayed. Ibn Razin meant to take the dust he trod; that noon he got down on the rock
// at the door of the mosque instead, for days; then he prayed in his sandals, for days; at the bath of a man of Talha's
// line at al-Baqi' a boy spread a mat in the outer room, he rode in over it, got down on it, and later mounted from it;
// «قد والله آذيته»; that same noon all was as before. al-Jawad only by Holy.draw (who 'jawad'), on a small long-eared
// donkey: the kit's beast (S.shayba.F.beast) with longer ears, the rider Holy's 'ride' pose with its own mule clipped
// away; Ibn Razin, the Talhi and the servants are faceless men from the kit (manM, sitM). Each set is a pinhole camera
// in metres (x across, y up, z away), painted once per size into offscreen layers; a frame draws the sky, the people,
// the light and the days.
//   A  the court of the mosque at noon, looking at the arcade (the cover's round arches, imposts and hanging lamps):
//      the court wall and its gate on the left, the rock outside the gate; behind the arcade the walled chamber with its
//      cloth (no dome, nothing inside, no writing) and the plain doorway of Fatima's house with its lit floor
//   -.05–.2   the habit: he rides in at the gate, gets down in the court (his footprints in the dust), greets at the
//             chamber, leaves his sandals at the doorway and prays inside it; Ibn Razin sits apart in the court
//   .2–.24    a day passes (the sun goes, night and the lamps, dawn, noon); Ibn Razin moves near the place of getting down
//   .24–.37   he stops outside the gate and gets down on the rock; greets; sandals off; prays
//   .37–.41   two quick days («أيّاماً»), the rock catching the light at noon; Ibn Razin moves near the doorway
//   .41–.525  the rock again; greets; prays in his sandals (the place of the sandals stays empty)   .525–.55 a day
//   B  the bath at al-Baqi' in the morning, the outer room open to the lane under a wide arch
//   .555–.585 a dip     .6–.68 the Talhi and Ibn Razin on the bench; the boy with the mat comes, goes in, spreads it
//   .655–.75  he rides along the lane with two servants, greets the bench, rides in by the court, over the mat, gets
//             down on it; .755–.78 he goes in by the inner door; the boy leads the donkey out
//   .81–.85   he comes out, the donkey is led onto the mat, he mounts from it   .85–.885 he rides out; the mat rolled up
//   A  again, that noon: .88–.906 a dip   .905–1 the habit as at first; Ibn Razin apart, his head bowed
//   reduced motion (data-rest 1): the court at noon, the donkey and the footprints, the sandals at the door, he at prayer
// Invented (the gloss lists them): the arcade's lamps and imposts (from the cover), the gate, the rock's shape and place,
// the place of getting down, the footprints, the sandals' shape, the cloth's colour, the house's light, Ibn Razin's three
// places and his bowed head, the sun's round and the number of days drawn, the palms and houses, the bath's shape, its
// arch, court, bench, dome, chimney and smoke, the morning hour, the servants' number (three with the boy), the boy
// leading the donkey, the mat rolled up again, the donkey's colour and size. Canvas words: «بيت فاطمة عليها السلام»,
// «الصخرة التي على باب المسجد» and «أيّاماً», cut from the captions; nothing on the chamber.
const R = rng(4931);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const poly = (q, pts) => { q.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) q.lineTo(pts[i][0], pts[i][1]); q.closePath(); };
const fillPoly = (q, pts, fs) => { q.beginPath(); poly(q, pts); q.fillStyle = fs; q.fill(); };
const lin = (q, x0, y0, x1, y1, stops) => { const gr = q.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const rad = (q, x, y, r0, r1, stops) => { const gr = q.createRadialGradient(x, y, r0, x, y, Math.max(r0 + .01, r1)); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const mixA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const keyAt = (K, v) => { let i = 1; while (i < K.length - 1 && v > K[i][0]) i++; const A = K[i - 1], B = K[i]; return mixA(A[1], B[1], smooth(c01((v - A[0]) / (B[0] - A[0])))); };
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const bump = (p, a, m, b) => (p < a || p > b ? 0 : p < m ? smooth((p - a) / (m - a)) : smooth((b - p) / (b - m)));
// a point along a polyline of [x, z] at fraction k of its length; returns [x, z, length walked, x-direction]
function along(pts, k) {
  let tot = 0; const L = [];
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(l); tot += l; }
  let s = c01(k) * tot, i = 0;
  while (i < L.length - 1 && s > L[i]) { s -= L[i]; i++; }
  const f = L[i] ? c01(s / L[i]) : 0, a = pts[i], b = pts[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, c01(k) * tot, Math.sign(b[0] - a[0]) || 1];
}
// an arched opening in the plane z = Z0 between x0 and x1, springing at ys (a closed outline from the floor)
function archZ(P, Z0, x0, x1, ys, n = 18) {
  const r = (x1 - x0) / 2, xm = (x0 + x1) / 2, pts = [P(x0, 0, Z0), P(x0, ys, Z0)];
  for (let i = 1; i < n; i++) { const a = Math.PI - i / n * Math.PI; pts.push(P(xm + Math.cos(a) * r, ys + Math.sin(a) * r, Z0)); }
  pts.push(P(x1, ys, Z0), P(x1, 0, Z0));
  return pts;
}
// the inner face of an arch between two depths (the soffit), as one band
function soffit(P, x0, x1, ys, z0, z1, n = 18) {
  const r = (x1 - x0) / 2, xm = (x0 + x1) / 2, a = [], b = [];
  for (let i = 0; i <= n; i++) { const t = Math.PI - i / n * Math.PI; a.push(P(xm + Math.cos(t) * r, ys + Math.sin(t) * r, z0)); b.push(P(xm + Math.cos(t) * r, ys + Math.sin(t) * r, z1)); }
  return a.concat(b.reverse());
}
const camOf = (f, vx, vy, E, wide) => ({ f, vx, vy, E, wide, P: (x, y, z) => [vx + f * x / z, vy - f * (y - E) / z] });
// desktop: the set fills the left part, clear of the caption column (about 560px at the right); phones: the full width
const actW = (W) => Math.max(W * .46, W * .96 - 560);
const camA = (W, H) => { const wide = W > 640, f = (wide ? actW(W) : W) * 20 / 12.2; return camOf(f, f * 7.2 / 20, H * (wide ? .72 : .75) - f * .08, 1.6, wide); };
const camB = (W, H) => { const wide = W > 640; if (wide) { const f = actW(W) * 12 / 15.2; return camOf(f, f * 8.6 / 12, H * .76 - f / 3, 4, wide); } const f = W * 12 / 14.6; return camOf(f, f * 8 / 12, H * .77 - f / 3, 4, wide); };
// a palm in screen px: trunk from (x, y) up hh, a crown of drooping fronds
function palm(q, x, y, hh, lean, n, trunk, frond) {
  const tx = x + lean * hh, ty = y - hh;
  q.strokeStyle = trunk; q.lineWidth = Math.max(1, hh * .03); q.lineCap = 'round';
  q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + lean * hh * .2, y - hh * .55, tx, ty); q.stroke();
  q.fillStyle = frond;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / (n - 1) - .5) * 3.5, L = hh * (.3 + .07 * ((i * 5) % 3));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * .55 + L * .42;
    q.beginPath(); q.moveTo(tx, ty);
    q.quadraticCurveTo(tx + Math.cos(a) * L * .62, ty + Math.sin(a) * L * .62 - L * .16, ex, ey);
    q.quadraticCurveTo(tx + Math.cos(a) * L * .5, ty + Math.sin(a) * L * .5 - L * .03, tx, ty + L * .05); q.fill();
  }
}
function grainOver(q, W, H, a) { q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = a; q.fillStyle = q.createPattern(grainTile(), 'repeat'); q.fillRect(0, 0, W, H); q.restore(); }
// ---------- set A: the mosque (the façade at z 20, the hall behind it to z 24, Fatima's house beyond its door) ----------
const ZA = 20, ZT = 20.6, ZB = 24, ZH = 26.6, SPR = 3.36, AR = 1.2, TOPA = 5.5, PAR = 5.8;
const PIERS = Array.from({ length: 11 }, (_, i) => -3 + i * 3); // pier centres; each pier .6 wide, the bays 2.4
const GW = [-16, -3.3], GH = 4.5, GATE = [-6.6, -4.6], GS = 2.5;
const DOOR = [-2.1, -.9], DH = 2.3, CHX = [1.1, 4.6], CHZ = 21.2, CHH = 3;
const ROCK = [-5.7, 21.9, .55, .3];
const MAN0 = [-3.4, 11.4], MANA = [-1.6, 15.6], MANB = [-2.6, 23.2];
const PALMS = Array.from({ length: 22 }, () => ({ x: -34 + R() * 56, z: 40 + R() * 46, h: 12 + R() * 8, lean: (R() - .5) * .22, n: 9 + (R() * 4 | 0) })).sort((a, b) => b.z - a.z);
const HOUSES = [[-30, -22, 31, 7.4], [-22, -16.5, 29, 6.2], [-16.5, -11, 30.5, 8.1], [-11, -6.8, 32, 7], [-6.8, -3.5, 33.5, 6.6]];
const PEB = Array.from({ length: 1700 }, () => [R(), R(), R()]);

function paintA(W, H, d, C) {
  const { P, f } = C, L = {}, r = rng(4932);
  const layer = () => { const c = mk(W * d, H * d), q = c.getContext('2d'); q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round'; return [c, q]; };
  // ----- b0: what lies beyond: palms and houses over the walls, the lane outside the gate, the rock, the house's lit floor
  let [c, q] = layer(); L.b0 = c;
  const haze = (z) => c01((z - 30) / 70);
  for (const p of PALMS) {
    const [x, y] = P(p.x, 0, p.z), hh = f * p.h / p.z, k = .35 + haze(p.z) * .4;
    palm(q, x, y, hh, p.lean, p.n, css(mixA([92, 70, 48], [168, 170, 168], k)), css(mixA([58, 78, 48], [150, 162, 150], k)));
  }
  for (const [x0, x1, z, h] of HOUSES) { // the lane's houses: a sunlit face, a parapet, a dark window or two
    fillPoly(q, [P(x0, 0, z), P(x0, h, z), P(x1, h, z), P(x1, 0, z)], lin(q, 0, P(0, h, z)[1], 0, P(0, 0, z)[1], [[0, '#e6d3b0'], [1, '#c9ae86']]));
    fillPoly(q, [P(x0, h, z), P(x0, h + .35, z), P(x1, h + .35, z), P(x1, h, z)], '#b99c74');
    for (let wx = x0 + 1.2; wx < x1 - .8; wx += 2.6) fillPoly(q, [P(wx, h - 2.2, z), P(wx, h - 1.4, z), P(wx + .7, h - 1.4, z), P(wx + .7, h - 2.2, z)], '#5a4130');
  }
  // the lane seen through the gate: its bright floor, the house across it with a doorway, a shadow at its foot
  fillPoly(q, [P(-16, 0, ZT), P(-3.4, 0, ZT), P(-3.4, 0, 28), P(-16, 0, 28)], lin(q, 0, P(0, 0, 28)[1], 0, P(0, 0, ZT)[1], [[0, '#e9d6b2'], [1, '#d4b88e']]));
  fillPoly(q, [P(-16, 0, 28), P(-16, 4.4, 28), P(-3.4, 4.4, 28), P(-3.4, 0, 28)], lin(q, 0, P(0, 4.4, 28)[1], 0, P(0, 0, 28)[1], [[0, '#f0e0c0'], [1, '#d9c098']]));
  fillPoly(q, [P(-9.2, 0, 28), P(-9.2, 2.1, 28), P(-8.3, 2.1, 28), P(-8.3, 0, 28)], '#4a3424');
  fillPoly(q, [P(-16, 0, 28), P(-3.4, 0, 28), P(-3.4, 0, 27.3), P(-16, 0, 27.3)], 'rgba(120,86,56,.35)');
  // the rock at the door, outside the gate: a low flat stone
  { const [x, z, hl, ht] = ROCK;
    fillPoly(q, [P(x - hl, ht, z - .3), P(x + hl, ht, z - .3), P(x + hl * .9, ht, z + .3), P(x - hl * .9, ht, z + .3)], '#b8a184');
    fillPoly(q, [P(x - hl, 0, z - .3), P(x - hl, ht, z - .3), P(x + hl, ht, z - .3), P(x + hl, 0, z - .3)], lin(q, 0, P(0, ht, z)[1], 0, P(0, 0, z)[1], [[0, '#8e7860'], [1, '#5e4c3a']]));
    fillPoly(q, [P(x - hl - .1, 0, z - .34), P(x + hl + .25, 0, z - .34), P(x + hl + .25, 0, z - .5), P(x - hl - .1, 0, z - .5)], 'rgba(90,64,40,.3)'); }
  // Fatima's house through its door: a lit floor and the dim wall beyond, nothing else
  fillPoly(q, [P(-2.9, 0, ZB), P(-.1, 0, ZB), P(-.1, 0, ZH), P(-2.9, 0, ZH)], lin(q, 0, P(0, 0, ZH)[1], 0, P(0, 0, ZB)[1], [[0, '#f6cf88'], [.6, '#e0a860'], [1, '#b47a42']]));
  fillPoly(q, [P(-2.9, 0, ZH), P(-2.9, 3, ZH), P(-.1, 3, ZH), P(-.1, 0, ZH)], lin(q, 0, P(0, 3, ZH)[1], 0, P(0, 0, ZH)[1], [[0, '#4a3020'], [1, '#9a6a3c']]));
  q.globalCompositeOperation = 'lighter';
  { const [x, y] = P(-1.5, 0, 25.4); q.fillStyle = rad(q, x, y, 0, f * 1.1 / 25, [[0, 'rgba(255,214,150,.45)'], [1, 'rgba(255,214,150,0)']]); q.fillRect(x - f / 20, y - f / 20, f / 10, f / 10); }
  q.globalCompositeOperation = 'source-over';
  // ----- b1: the hall behind the arcade: its back wall with Fatima's door, the chamber, the floor
  [c, q] = layer(); L.b1 = c;
  const XR = 34;
  q.beginPath(); poly(q, [P(-3.3, 0, ZB), P(-3.3, 5.6, ZB), P(XR, 5.6, ZB), P(XR, 0, ZB)]); poly(q, [P(DOOR[0], 0, ZB), P(DOOR[0], DH, ZB), P(DOOR[1], DH, ZB), P(DOOR[1], 0, ZB)]);
  q.fillStyle = lin(q, 0, P(0, 5.6, ZB)[1], 0, P(0, 0, ZB)[1], [[0, '#2a1d15'], [.55, '#5a4532'], [1, '#76604a']]); q.fill('evenodd');
  fillPoly(q, [P(-3.3, 0, ZT), P(-3.3, 5.6, ZT), P(-3.3, 5.6, ZB), P(-3.3, 0, ZB)], '#3b2b20'); // the hall's end wall
  // the door: its left jamb and lintel catching the house's light, a stone threshold
  fillPoly(q, [P(DOOR[0], 0, ZB), P(DOOR[0], DH, ZB), P(DOOR[0], DH, ZB + .5), P(DOOR[0], 0, ZB + .5)], '#a87648');
  fillPoly(q, [P(DOOR[0], DH, ZB), P(DOOR[1], DH, ZB), P(DOOR[1], DH, ZB + .5), P(DOOR[0], DH, ZB + .5)], '#4a3020');
  fillPoly(q, [P(DOOR[0] - .15, DH, ZB - .02), P(DOOR[0] - .15, DH + .22, ZB - .02), P(DOOR[1] + .15, DH + .22, ZB - .02), P(DOOR[1] + .15, DH, ZB - .02)], '#3e2a1a');
  fillPoly(q, [P(DOOR[0] - .1, 0, ZB - .2), P(DOOR[1] + .1, 0, ZB - .2), P(DOOR[1] + .1, .08, ZB), P(DOOR[0] - .1, .08, ZB)], '#9a8264');
  // the floor: light at the arcade, shade toward the back wall
  fillPoly(q, [P(-3.3, 0, ZT), P(XR, 0, ZT), P(XR, 0, ZB), P(-3.3, 0, ZB)], lin(q, 0, P(0, 0, ZB)[1], 0, P(0, 0, ZT)[1], [[0, '#5e4a36'], [1, '#a88b66']]));
  // the light of the door on the hall floor
  q.globalCompositeOperation = 'lighter';
  fillPoly(q, [P(DOOR[0], 0, ZB), P(DOOR[1], 0, ZB), P(DOOR[1] + .5, 0, ZB - 1.6), P(DOOR[0] - .4, 0, ZB - 1.6)], lin(q, 0, P(0, 0, ZB)[1], 0, P(0, 0, ZB - 1.6)[1], [[0, 'rgba(255,200,130,.4)'], [1, 'rgba(255,200,130,0)']]));
  q.globalCompositeOperation = 'source-over';
  // the chamber: a plain walled chamber, a cloth hung on its face; no dome, nothing inside, no writing
  const [c0, c1] = CHX, hem = (x) => .45 + Math.sin(x * 6.1) * .025;
  fillPoly(q, [P(c0, 0, CHZ), P(c0, CHH, CHZ), P(c0, CHH, ZB), P(c0, 0, ZB)], '#5c4a38');
  fillPoly(q, [P(c0, 0, CHZ), P(c0, CHH, CHZ), P(c1, CHH, CHZ), P(c1, 0, CHZ)], lin(q, 0, P(0, CHH, CHZ)[1], 0, P(0, 0, CHZ)[1], [[0, '#a48e70'], [1, '#7a664f']]));
  const cl = []; for (let x = c0; x <= c1 + .001; x += .2) cl.push(P(x, 2.72, CHZ - .03)); for (let x = c1; x >= c0 - .001; x -= .2) cl.push(P(x, hem(x), CHZ - .03));
  fillPoly(q, cl, lin(q, P(c0, 0, CHZ)[0], 0, P(c1, 0, CHZ)[0], 0, [[0, '#2f5a46'], [.5, '#224636'], [1, '#18352a']]));
  for (let x = c0 + .12, i = 0; x < c1 - .05; x += .26, i++) { q.strokeStyle = i % 2 ? 'rgba(0,0,0,.28)' : 'rgba(180,230,190,.08)'; q.lineWidth = Math.max(.6, f * .06 / CHZ); q.beginPath(); const a = P(x, 2.7, CHZ - .04), b = P(x, hem(x) + .03, CHZ - .04); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); }
  for (const [y0, y1] of [[.6, .67], [2.5, 2.56]]) { const b = []; for (let x = c0; x <= c1 + .001; x += .4) b.push(P(x, y1 + (y0 < 1 ? hem(x) - .45 : 0), CHZ - .05)); for (let x = c1; x >= c0 - .001; x -= .4) b.push(P(x, y0 + (y0 < 1 ? hem(x) - .45 : 0), CHZ - .05)); fillPoly(q, b, 'rgba(200,170,100,.4)'); }
  fillPoly(q, [P(c0 - .06, 2.72, CHZ - .06), P(c0 - .06, CHH + .06, CHZ - .06), P(c1 + .06, CHH + .06, CHZ - .06), P(c1 + .06, 2.72, CHZ - .06)], lin(q, 0, P(0, CHH, CHZ)[1], 0, P(0, 2.72, CHZ)[1], [[0, '#c2aa86'], [1, '#8a7458']]));
  fillPoly(q, [P(c0 - .2, 0, CHZ - .06), P(c1 + .2, 0, CHZ - .06), P(c1 + .3, 0, CHZ - .5), P(c0 - .3, 0, CHZ - .5)], 'rgba(40,26,16,.25)');
  // ----- fr: the court, the arcade and the court wall with its gate, the lamps
  [c, q] = layer(); L.fr = c;
  const yF = P(0, 0, ZA)[1];
  fillPoly(q, [P(-80, 0, ZA), P(80, 0, ZA), P(80, 0, 2), P(-80, 0, 2)], lin(q, 0, yF, 0, H, [[0, '#e3cda4'], [.25, '#cdb084'], [1, '#8e6e4c']]));
  q.save(); q.beginPath(); q.rect(0, yF, W, H - yF); q.clip();
  for (let i = 0; i < 70; i++) { // the beaten earth, mottled, flattened by the distance
    const z = 1 / (1 / 3 + r() * (1 / ZA - 1 / 3)), [x, y] = P(-14 + r() * 28, 0, z), rr = f * (.6 + r() * 1.2) / z, a = .05 + r() * .07;
    q.save(); q.translate(x, y); q.scale(1, .3); q.fillStyle = rad(q, 0, 0, 0, rr, [[0, r() > .5 ? `rgba(255,236,200,${a})` : `rgba(90,60,30,${a * 1.4})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(-rr, -rr, rr * 2, rr * 2); q.restore();
  }
  for (const [u, v, s] of PEB) { // the pebbles of the court
    const z = 1 / (1 / 3 + v * (1 / ZA - 1 / 3)), [x, y] = P(-16 + u * 32, 0, z), sz = Math.max(.5, f * (.012 + s * .022) / z);
    q.fillStyle = s > .55 ? `rgba(250,236,210,${(.06 + s * .1).toFixed(3)})` : `rgba(96,66,40,${(.08 + s * .14).toFixed(3)})`;
    q.beginPath(); q.ellipse(x, y, sz, sz * .55, 0, 0, TAU); q.fill();
  }
  q.restore();
  fillPoly(q, [P(-80, 0, ZA), P(80, 0, ZA), P(80, 0, ZA - .8), P(-80, 0, ZA - .8)], 'rgba(110,80,52,.28)'); // the line of shade at the wall's foot
  // the arcade: the façade with its round-arched bays (the cover's proportions), lit by the noon sun
  q.beginPath(); poly(q, [P(GW[1], 0, ZA), P(GW[1], TOPA, ZA), P(40, TOPA, ZA), P(40, 0, ZA)]);
  const bays = PIERS.map((px) => [px + .3, px + 2.7]);
  bays.forEach(([x0, x1]) => poly(q, archZ(P, ZA, x0, x1, SPR)));
  q.fillStyle = lin(q, 0, P(0, TOPA, ZA)[1], 0, yF, [[0, '#eadbbd'], [.6, '#dcc6a0'], [1, '#c4a77c']]); q.fill('evenodd');
  bays.forEach(([x0, x1]) => { // the depth of each bay: a jamb and the soffit of its arch
    const jx = (x0 + x1) / 2 > 0 ? x0 : x1;
    fillPoly(q, [P(jx, 0, ZA), P(jx, SPR, ZA), P(jx, SPR, ZT), P(jx, 0, ZT)], (x0 + x1) / 2 > 0 ? '#a88d68' : '#7d6448');
    fillPoly(q, soffit(P, x0, x1, SPR, ZA, ZT), lin(q, P(x0, 0, ZA)[0], 0, P(x1, 0, ZA)[0], 0, [[0, '#b39874'], [1, '#6e5640']]));
  });
  for (const px of PIERS) { // imposts at the spring of the arches
    fillPoly(q, [P(px - .38, SPR - .1, ZA - .02), P(px - .38, SPR + .06, ZA - .02), P(px + .38, SPR + .06, ZA - .02), P(px + .38, SPR - .1, ZA - .02)], '#bda27a');
    fillPoly(q, [P(px - .38, SPR - .1, ZA - .02), P(px + .38, SPR - .1, ZA - .02), P(px + .38, SPR - .16, ZA - .02), P(px - .38, SPR - .16, ZA - .02)], 'rgba(90,64,40,.4)');
  }
  // the court wall and its gate (a plain round arch)
  q.beginPath(); poly(q, [P(GW[0], 0, ZA), P(GW[0], GH, ZA), P(GW[1], GH, ZA), P(GW[1], 0, ZA)]); poly(q, archZ(P, ZA, GATE[0], GATE[1], GS));
  q.fillStyle = lin(q, 0, P(0, GH, ZA)[1], 0, yF, [[0, '#e4d3b2'], [1, '#bfa27a']]); q.fill('evenodd');
  fillPoly(q, [P(GATE[0], 0, ZA), P(GATE[0], GS, ZA), P(GATE[0], GS, ZT), P(GATE[0], 0, ZT)], '#7a6046');
  fillPoly(q, soffit(P, GATE[0], GATE[1], GS, ZA, ZT), '#8a6e50');
  fillPoly(q, [P(GW[1] - .02, 0, ZA), P(GW[1] - .02, TOPA, ZA), P(GW[1] + .05, TOPA, ZA), P(GW[1] + .05, 0, ZA)], 'rgba(90,64,40,.35)');
  // cornices and parapets
  fillPoly(q, [P(GW[1], TOPA, ZA), P(GW[1], PAR, ZA), P(40, PAR, ZA), P(40, TOPA, ZA)], '#d6bf98');
  fillPoly(q, [P(GW[1], TOPA, ZA), P(40, TOPA, ZA), P(40, TOPA - .1, ZA), P(GW[1], TOPA - .1, ZA)], 'rgba(100,72,46,.45)');
  fillPoly(q, [P(GW[0], GH, ZA), P(GW[0], GH + .25, ZA), P(GW[1], GH + .25, ZA), P(GW[1], GH, ZA)], '#cdb48c');
  // the lamps hanging in the bays: chains and glass bowls (lit only at night, in the frame)
  for (const [x0, x1] of bays) {
    const xm = (x0 + x1) / 2, a = P(xm, SPR + AR, ZA + .2), b = P(xm, 3.9, ZA + .2), w = f * .13 / ZA;
    q.strokeStyle = 'rgba(110,84,56,.8)'; q.lineWidth = Math.max(.6, f * .012 / ZA); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke();
    q.fillStyle = 'rgba(150,120,80,.85)'; q.beginPath(); q.moveTo(b[0] - w, b[1]); q.quadraticCurveTo(b[0], b[1] + w * 1.4, b[0] + w, b[1]); q.closePath(); q.fill();
    q.fillStyle = 'rgba(214,190,140,.8)'; q.fillRect(b[0] - w * 1.05, b[1] - w * .1, w * 2.1, Math.max(.6, w * .16));
  }
  return L;
}
// ---------- set B: the bath at al-Baqi' in the morning (its front at z 12; the outer room to z 17; its court on the left) ----------
const BZ = 12, BZT = 12.6, BZB = 17, HUJ = [-6.4, -.4], HJH = 3, BG = [-4.4, -2.6], BGS = 2, MS = [.5, 6.3], MSS = 2.6, MH = 6.2, MEND = 7.2;
const IDOOR = [3.95, 4.95], IDH = 2.1, MAT = [1.4, 4.1, 13.5, 15.1], BENCH = [-6.35, -4.7, 11.15, 11.75, .45];
const TALHI = [-5.95, 11.45], RAZIN = [-5.05, 11.45], LANEZ = 10.2;
const BPALMS = Array.from({ length: 18 }, () => ({ x: -36 + R() * 60, z: 34 + R() * 50, h: 11 + R() * 8, lean: (R() - .5) * .25, n: 9 + (R() * 4 | 0) })).sort((a, b) => b.z - a.z);
const BPEB = Array.from({ length: 1100 }, () => [R(), R(), R()]);

function paintB(W, H, d, C) {
  const { P, f } = C, L = {}, r = rng(4933);
  const layer = () => { const c = mk(W * d, H * d), q = c.getContext('2d'); q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round'; return [c, q]; };
  // ----- b0: palms and the far wall, the bath's dome and chimney, its court through the gate, the outer room
  let [c, q] = layer(); L.b0 = c;
  for (const p of BPALMS) {
    const [x, y] = P(p.x, 0, p.z), hh = f * p.h / p.z, k = .3 + c01((p.z - 30) / 60) * .45;
    palm(q, x, y, hh, p.lean, p.n, css(mixA([96, 72, 50], [176, 172, 160], k)), css(mixA([62, 82, 50], [160, 166, 150], k)));
  }
  fillPoly(q, [P(-60, 0, 30), P(-60, 2.4, 30), P(60, 2.4, 30), P(60, 0, 30)], lin(q, 0, P(0, 2.4, 30)[1], 0, P(0, 0, 30)[1], [[0, '#d8c09a'], [1, '#bda07a']]));
  fillPoly(q, [P(-60, 0, 30), P(60, 0, 30), P(60, 0, BZ), P(-60, 0, BZ)], lin(q, 0, P(0, 0, 30)[1], 0, P(0, 0, BZ)[1], [[0, '#d6be96'], [1, '#c8aa80']]));
  // the bath's rooms behind: a flat roof, a low dome with small glass lights, the furnace chimney
  fillPoly(q, [P(MS[0] - .9, MH, BZ + .2), P(MEND, MH, BZ + .2), P(MEND, MH, 23), P(MS[0] - .9, MH, 23)], '#bfa37c');
  { const cx = 3.6, cz = 20.5, rr = 2.5, b = MH + 1.2, pts = [];
    fillPoly(q, [P(cx - rr, MH, cz), P(cx - rr, b, cz), P(cx + rr, b, cz), P(cx + rr, MH, cz)], lin(q, P(cx - rr, 0, cz)[0], 0, P(cx + rr, 0, cz)[0], 0, [[0, '#e6d4b2'], [1, '#9c7e5a']]));
    for (let i = 0; i <= 24; i++) { const a = Math.PI - i / 24 * Math.PI; pts.push(P(cx + Math.cos(a) * rr, b + Math.sin(a) * rr * .85, cz)); }
    fillPoly(q, pts, lin(q, P(cx - rr, 0, cz)[0], 0, P(cx + rr, 0, cz)[0], 0, [[0, '#f0e2c6'], [.5, '#d9c29c'], [1, '#a88a64']]));
    for (const [a, h] of [[-.55, .45], [-.2, .62], [.2, .62], [.55, .45], [0, .85]]) { const [x, y] = P(cx + a * rr, b + h * rr * .85, cz); q.fillStyle = 'rgba(120,150,150,.8)'; q.beginPath(); q.arc(x, y, Math.max(1, f * .09 / cz), 0, TAU); q.fill(); } }
  fillPoly(q, [P(7.4, MH, 21), P(7.4, 9.2, 21), P(8.1, 9.2, 21), P(8.1, MH, 21)], lin(q, P(7.4, 0, 21)[0], 0, P(8.1, 0, 21)[0], 0, [[0, '#d2b890'], [1, '#8e7254']]));
  // the court of the bath through its gate: a sunlit floor, the far wall, the shadow of the front wall
  fillPoly(q, [P(HUJ[0], 0, BZT), P(HUJ[1], 0, BZT), P(HUJ[1], 0, 15.6), P(HUJ[0], 0, 15.6)], lin(q, 0, P(0, 0, 15.6)[1], 0, P(0, 0, BZT)[1], [[0, '#e2c89c'], [1, '#c9a678']]));
  fillPoly(q, [P(HUJ[0], 0, 15.6), P(HUJ[0], HJH, 15.6), P(HUJ[1], HJH, 15.6), P(HUJ[1], 0, 15.6)], '#d8bf96');
  fillPoly(q, [P(HUJ[0], 0, BZT), P(HUJ[1], 0, BZT), P(HUJ[1] + .4, 0, 13.6), P(HUJ[0] + .4, 0, 13.6)], 'rgba(110,76,48,.35)');
  // the outer room: its ceiling and the round light in it, the back wall with the inner door (a dark hanging), the
  // benches along the walls, the right wall, the floor and the sun on it
  fillPoly(q, [P(MS[0], 5.7, BZT), P(MS[1], 5.7, BZT), P(MS[1], 5.7, BZB), P(MS[0], 5.7, BZB)], '#3a2a1e');
  for (let z = BZT + .5; z < BZB; z += .7) { const a = P(MS[0], 5.68, z), b = P(MS[1], 5.68, z); q.strokeStyle = 'rgba(20,12,8,.55)'; q.lineWidth = Math.max(.8, f * .08 / z); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); }
  q.beginPath(); poly(q, [P(MS[0], 0, BZB), P(MS[0], 5.7, BZB), P(MS[1], 5.7, BZB), P(MS[1], 0, BZB)]); poly(q, [P(IDOOR[0], 0, BZB), P(IDOOR[0], IDH, BZB), P(IDOOR[1], IDH, BZB), P(IDOOR[1], 0, BZB)]);
  q.fillStyle = lin(q, 0, P(0, 5.7, BZB)[1], 0, P(0, 0, BZB)[1], [[0, '#5a4430'], [1, '#a2845e']]); q.fill('evenodd');
  fillPoly(q, [P(IDOOR[0], 0, BZB), P(IDOOR[0], IDH, BZB), P(IDOOR[1], IDH, BZB), P(IDOOR[1], 0, BZB)], lin(q, 0, P(0, IDH, BZB)[1], 0, P(0, 0, BZB)[1], [[0, '#2a1a12'], [1, '#3e2618']]));
  for (let x = IDOOR[0] + .12; x < IDOOR[1]; x += .2) { const a = P(x, IDH - .05, BZB - .01), b = P(x, .05, BZB - .01); q.strokeStyle = 'rgba(90,56,36,.55)'; q.lineWidth = Math.max(.6, f * .03 / BZB); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); }
  fillPoly(q, [P(MS[1], 0, BZT), P(MS[1], 5.7, BZT), P(MS[1], 5.7, BZB), P(MS[1], 0, BZB)], lin(q, P(MS[1], 0, BZT)[0], 0, P(MS[1], 0, BZB)[0], 0, [[0, '#8a6c4c'], [1, '#6e5640']]));
  fillPoly(q, [P(MS[0], 0, BZT), P(MS[1], 0, BZT), P(MS[1], 0, BZB), P(MS[0], 0, BZB)], lin(q, 0, P(0, 0, BZB)[1], 0, P(0, 0, BZT)[1], [[0, '#8e7052'], [1, '#b8966c']]));
  for (const [x0, x1, z0, z1] of [[MS[0], 3.5, BZB - .75, BZB], [5.6, MS[1], BZT + .3, BZB]]) { // the benches
    fillPoly(q, [P(x0, .45, z0), P(x1, .45, z0), P(x1, .45, z1), P(x0, .45, z1)], '#c9ac84');
    fillPoly(q, [P(x0, 0, z0), P(x0, .45, z0), P(x1, .45, z0), P(x1, 0, z0)], '#8a6e50');
  }
  q.globalCompositeOperation = 'lighter';
  { const [x, y] = P(3.2, 0, 14.6); q.fillStyle = rad(q, x, y, 0, f * 1.6 / 14.6, [[0, 'rgba(255,226,170,.34)'], [1, 'rgba(255,226,170,0)']]); q.save(); q.translate(x, y); q.scale(1, .32); q.translate(-x, -y); q.fillRect(x - f / 6, y - f / 6, f / 3, f / 3); q.restore(); }
  { const [x, y] = P(3.2, 5.7, 15.2); q.fillStyle = 'rgba(255,240,200,.7)'; q.beginPath(); q.ellipse(x, y, f * .3 / 15.2, f * .08 / 15.2, 0, 0, TAU); q.fill(); }
  q.globalCompositeOperation = 'source-over';
  // ----- fr: the lane, the bath's front (its court wall and gate, the wide arch of the outer room), the bench
  [c, q] = layer(); L.fr = c;
  const yF = P(0, 0, BZ)[1];
  fillPoly(q, [P(-80, 0, BZ), P(80, 0, BZ), P(80, 0, 2), P(-80, 0, 2)], lin(q, 0, yF, 0, H, [[0, '#d9bf94'], [.4, '#c4a276'], [1, '#8a6a48']]));
  q.save(); q.beginPath(); q.rect(0, yF, W, H - yF); q.clip();
  for (let i = 0; i < 50; i++) {
    const z = 1 / (1 / 3 + r() * (1 / BZ - 1 / 3)), [x, y] = P(-14 + r() * 28, 0, z), rr = f * (.6 + r() * 1.2) / z, a = .05 + r() * .07;
    q.save(); q.translate(x, y); q.scale(1, .45); q.fillStyle = rad(q, 0, 0, 0, rr, [[0, r() > .5 ? `rgba(255,236,200,${a})` : `rgba(90,60,30,${a * 1.4})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(-rr, -rr, rr * 2, rr * 2); q.restore();
  }
  for (const [u, v, s] of BPEB) { const z = 1 / (1 / 3 + v * (1 / BZ - 1 / 3)), [x, y] = P(-16 + u * 32, 0, z), sz = Math.max(.6, f * .022 / z); q.fillStyle = s > .55 ? `rgba(250,236,210,${(.14 + s * .16).toFixed(3)})` : `rgba(96,66,40,${(.12 + s * .16).toFixed(3)})`; q.beginPath(); q.ellipse(x, y, sz, sz * .6, 0, 0, TAU); q.fill(); }
  q.restore();
  // the morning shadow of the building on the lane, falling to the right
  fillPoly(q, [P(HUJ[0], 0, BZ), P(MEND, 0, BZ), P(MEND + 1.4, 0, BZ - 1.1), P(HUJ[0] + 1.4, 0, BZ - 1.1)], 'rgba(96,64,40,.22)');
  // the front: the court wall with its gate, the pier, the outer room's wide arch and the wall over it
  q.beginPath(); poly(q, [P(HUJ[0], 0, BZ), P(HUJ[0], HJH, BZ), P(MS[0] - .9, HJH, BZ), P(MS[0] - .9, 0, BZ)]); poly(q, archZ(P, BZ, BG[0], BG[1], BGS));
  q.fillStyle = lin(q, P(HUJ[0], 0, BZ)[0], 0, P(MS[0], 0, BZ)[0], 0, [[0, '#ead8b4'], [1, '#d4bb92']]); q.fill('evenodd');
  fillPoly(q, [P(BG[1], 0, BZ), P(BG[1], BGS, BZ), P(BG[1], BGS, BZT), P(BG[1], 0, BZT)], '#a88a64');
  fillPoly(q, soffit(P, BG[0], BG[1], BGS, BZ, BZT), '#9c7e5a');
  fillPoly(q, [P(HUJ[0], HJH, BZ), P(HUJ[0], HJH + .2, BZ), P(MS[0] - .9, HJH + .2, BZ), P(MS[0] - .9, HJH, BZ)], '#c4a880');
  q.beginPath(); poly(q, [P(MS[0] - .9, 0, BZ), P(MS[0] - .9, MH, BZ), P(MEND, MH, BZ), P(MEND, 0, BZ)]); poly(q, archZ(P, BZ, MS[0], MS[1], MSS, 24));
  q.fillStyle = lin(q, P(MS[0] - .9, 0, BZ)[0], 0, P(MEND, 0, BZ)[0], 0, [[0, '#f0e0c0'], [1, '#cdb088']]); q.fill('evenodd');
  fillPoly(q, [P(MS[1], 0, BZ), P(MS[1], MSS, BZ), P(MS[1], MSS, BZT), P(MS[1], 0, BZT)], '#a68660');
  fillPoly(q, soffit(P, MS[0], MS[1], MSS, BZ, BZT, 24), lin(q, P(MS[0], 0, BZ)[0], 0, P(MS[1], 0, BZ)[0], 0, [[0, '#d2b68e'], [1, '#8c6e4e']]));
  fillPoly(q, [P(MS[0] - .9, MH, BZ), P(MS[0] - .9, MH + .25, BZ), P(MEND, MH + .25, BZ), P(MEND, MH, BZ)], '#d2b890');
  fillPoly(q, [P(MS[0] - .9, MH, BZ), P(MEND, MH, BZ), P(MEND, MH - .1, BZ), P(MS[0] - .9, MH - .1, BZ)], 'rgba(100,72,46,.4)');
  // the bench by the wall, left of the gate
  { const [x0, x1, z0, z1, h] = BENCH;
    fillPoly(q, [P(x0, h, z0), P(x1, h, z0), P(x1, h, z1), P(x0, h, z1)], '#d2b68c');
    fillPoly(q, [P(x0, 0, z0), P(x0, h, z0), P(x1, h, z0), P(x1, 0, z0)], '#9c7e5a');
    fillPoly(q, [P(x0, 0, z0), P(x1, 0, z0), P(x1 + .5, 0, z0 - .4), P(x0 + .5, 0, z0 - .4)], 'rgba(90,60,36,.25)'); }
  return L;
}
// ---------- where he is ----------
// one noon in A at u 0..1. rock: he gets down on the rock outside the gate; shod: he prays in his sandals
const RIDE_N = [[-13, 22.8], [-5.7, 22.8], [-5.6, 20.4], [-4.5, 18.4], [-3, 16.4]], RIDE_R = [[-13, 22.8], [-6.6, 22.8]];
const WALK_N = [[-3.1, 15.7], [1.5, 19.2], [1.5, 20.5], [.75, 21.05]], WALK_R = [[-5.7, 21.9], [-5.6, 20.4], [-4.6, 18.6], [1.5, 19.2], [1.5, 20.5], [.75, 21.05]];
const TO_DOOR = [[.75, 21.05], [-1.5, 21.7], [-1.5, 23.55]], PRAY = [-1.6, 24.9];
function visit(u, rock, shod) {
  const o = { x: 0, z: 0, y: 0, pose: 'stand', dir: 1, dist: 0, walk: false, arms: undefined, dk: null, prints: 0, sandals: 0, onRock: 0 };
  const r1 = rock ? .16 : .3, park = rock ? [-6.6, 22.8] : [-3, 16.4];
  if (u < r1) {
    const [x, z, s] = along(rock ? RIDE_R : RIDE_N, smooth(seg(u, 0, r1)));
    Object.assign(o, { x, z, pose: 'ride', dist: s, walk: u > .005 && u < r1 - .005 }); return o;
  }
  o.dk = park;
  if (rock) o.onRock = seg(u, .17, .2);
  else o.prints = seg(u, .31, .34);
  if (u < (rock ? .22 : .34)) { // getting down
    if (rock) { const k = smooth(seg(u, r1, .2)); Object.assign(o, { x: mix(-6.3, ROCK[0], k), z: mix(22.6, ROCK[1], k), y: ROCK[3] * Math.min(1, k * 1.6) }); }
    else { const k = smooth(seg(u, r1, .34)); Object.assign(o, { x: mix(-3, -3.1, k), z: mix(16.15, 15.7, k) }); }
    return o;
  }
  if (u < .56) { // to the chamber
    const a = rock ? .22 : .34, k = ease.io(seg(u, a, .56)), [x, z, s] = along(rock ? WALK_R : WALK_N, k);
    Object.assign(o, { x, z, dist: s, pose: k > 0 && k < 1 ? 'walk' : 'stand' });
    if (rock) o.y = ROCK[3] * (1 - seg(k, 0, .05));
    return o;
  }
  if (u < .66) { Object.assign(o, { x: .75, z: 21.05, arms: [[.2, -.5]] }); return o; } // the greeting, a sleeve to the cloth
  if (u < .78) { const k = ease.io(seg(u, .66, .78)), [x, z, s] = along(TO_DOOR, k); Object.assign(o, { x, z, dist: s, pose: k > 0 && k < 1 ? 'walk' : 'stand' }); return o; }
  if (!shod) o.sandals = seg(u, .79, .81);
  if (u < .86) { const k = smooth(seg(u, .82, .86)); Object.assign(o, { x: mix(-1.5, PRAY[0], k), z: mix(23.55, PRAY[1], k), pose: k > 0 && k < 1 ? 'walk' : 'stand' }); return o; }
  Object.assign(o, { x: PRAY[0], z: PRAY[1] });
  o.pose = u < .9 ? 'stand' : u < .92 ? 'ruku' : u < .935 ? 'stand' : u < .975 ? 'sujud' : 'stand';
  return o;
}
// the four noons in A: [start, end, rock, shod, fade from, fade to]
const VIS = [[0, .2, 0, 0, .2, .21], [.24, .37, 1, 0, .37, .378], [.41, .525, 1, 1, .525, .533], [.905, .995, 0, 0, 9, 9]];
const CYC = [[.2, .24], [.37, .39], [.39, .41], [.525, .55]];
const clockAt = (p) => { for (const [a, b] of CYC) if (p > a && p < b) return (p - a) / (b - a); return 0; };
// the colour the whole picture is drawn toward through a day (rgb, strength): noon, sunset, night, dawn, noon
const GRADE = [[0, [255, 220, 170, 0]], [.1, [255, 200, 140, .12]], [.2, [236, 140, 90, .32]], [.28, [70, 50, 80, .6]], [.34, [14, 18, 38, .8]], [.66, [14, 18, 38, .8]], [.74, [60, 40, 80, .62]], [.82, [230, 140, 120, .34]], [.9, [255, 210, 170, .12]], [1, [255, 220, 170, 0]]];

// B, at p: the rider's way in and out, the boy, the two servants, the donkey
const B_IN = [[-12, LANEZ], [-3.6, LANEZ], [-3.5, 12.7], [-2.4, 13.9], [.9, 14.3], [2.7, 14.3]];
const B_BOY = [[-12.5, LANEZ + .3], [-3.6, LANEZ + .3], [-3.5, 12.7], [-2.4, 13.9], [.9, 14.2], [1.25, 14.2]];
const B_DK = [[2.7, 14.3], [.9, 14.3], [-2.4, 13.9]];
function bath(p) {
  const o = { him: null, dk: null, boy: null, men: [], mat: 0, roll: false };
  // the boy with the mat goes before him, spreads it, stands aside; later leads the donkey out and back; rolls it up
  if (p < .675) { const k = smooth(seg(p, .62, .675)), [x, z, s] = along(B_BOY, k); o.boy = { x, z, dist: s, walk: k > 0 && k < 1, carry: true, dir: 1 }; }
  else if (p < .7) { const m = smooth(seg(p, .677, .7)); o.mat = m; o.boy = { x: MAT[0] + (MAT[1] - MAT[0]) * m - .5, z: 14.75, walk: m > 0 && m < 1, dist: m * 3, dir: 1, low: true }; }
  else if (p < .755) { const k = smooth(seg(p, .7, .715)); o.mat = 1; o.boy = { x: mix(MAT[1] - .5, 5.4, k), z: mix(14.75, 13.3, k), walk: k > 0 && k < 1, dist: k * 2, dir: -1 }; }
  else o.mat = p < .858 ? 1 : 1 - smooth(seg(p, .858, .874));
  // the donkey led out (p .755–.785) and back (.82–.842), the boy at its head
  let dkLed = null;
  if (p >= .755 && p < .785) { const k = smooth(seg(p, .755, .785)), [x, z, s] = along(B_DK, k); dkLed = { x, z, dir: -1, dist: s, walk: k > 0 && k < 1 }; }
  else if (p >= .82 && p < .845) { const k = smooth(seg(p, .82, .842)), [x, z, s] = along(B_DK, 1 - k); dkLed = { x, z, dir: 1, dist: s, walk: k > 0 && k < 1 }; }
  if (dkLed) { o.dk = dkLed; o.boy = { x: dkLed.x + dkLed.dir * .75, z: dkLed.z - .35, walk: dkLed.walk, dist: dkLed.dist, dir: dkLed.dir }; }
  else if (p >= .785 && p < .82) o.boy = null; // in the court of the bath with the donkey
  else if (p >= .845 && p < .858) o.boy = { x: 3.4, z: 13.5, dir: -1 };
  else if (p >= .858 && p < .875) o.boy = { x: MAT[0] + (MAT[1] - MAT[0]) * o.mat - .5, z: 14.75, low: true, walk: true, dist: p * 40, dir: -1 };
  else if (p >= .875) { const k = smooth(seg(p, .875, .9)), [x, z, s] = along(B_BOY, 1 - k); o.boy = { x, z, dist: s, walk: k > 0 && k < 1, dir: -1, carry: true }; }
  // he rides in (.655–.74), gets down on the mat (.74–.75), goes in by the inner door (.755–.778)
  if (p < .74) {
    const k = smooth(seg(p, .655, .74)), [x, z, s] = along(B_IN, k), greet = bump(x, -7.4, -6, -4.6);
    o.him = { pose: 'ride', x, z, dir: 1, dist: s, walk: k > 0 && k < 1, arms: greet > .3 ? [[.1, -1.12]] : undefined, a: p < .655 ? 0 : 1 };
  } else if (p < .755) { const k = smooth(seg(p, .74, .75)); o.him = { pose: 'stand', x: mix(2.7, 2.5, k), z: mix(14.3, 13.95, k), y: .02, a: 1 }; o.dk = o.dk || { x: 2.7, z: 14.3, dir: 1 }; }
  else if (p < .78) { const k = ease.io(seg(p, .755, .775)), [x, z, s] = along([[2.5, 13.95], [4.45, 16.6]], k); o.him = { pose: k > 0 && k < 1 ? 'walk' : 'stand', x, z, dist: s, a: 1 - seg(p, .768, .778) }; }
  else if (p < .81) o.him = null;
  else if (p < .845) { const k = ease.io(seg(p, .812, .838)), [x, z, s] = along([[4.45, 16.6], [2.5, 14.0]], k); o.him = { pose: k > 0 && k < 1 ? 'walk' : 'stand', x, z, dist: s, a: seg(p, .81, .82), y: z < 15.2 ? .02 : 0 }; o.dk = o.dk || (p >= .842 ? { x: 2.7, z: 14.3, dir: 1 } : o.dk); }
  else { const k = smooth(seg(p, .85, .885)), [x, z, s] = along(B_IN.slice().reverse(), k); o.him = { pose: 'ride', x, z, dir: -1, dist: s, walk: k > 0 && k < 1, a: 1 }; }
  // two servants with him in the lane: they come with him, wait by the gate, and go with him
  const sv = [[.66, .71, -2.1, 9.75, .865, .9, -13], [.665, .715, -1.1, 10.15, .87, .905, -13.6]];
  for (const [a, b, wx, wz, ea, eb, x0] of sv) {
    if (p < a) continue;
    let x, walk, dir = 1;
    if (p < ea) { const k = smooth(seg(p, a, b)); x = mix(x0, wx, k); walk = k > 0 && k < 1; }
    else { const k = smooth(seg(p, ea, eb)); x = mix(wx, x0, k); walk = k > 0 && k < 1; dir = -1; }
    o.men.push({ x, z: wz, walk, dir, ph: x * 2.4 });
  }
  return o;
}

// ---------- drawing the people ----------
// the donkey: the kit's beast, small, grey, with long ears, a pale muzzle and a dark mane; s = height at the withers
function donkey(g, F, x, y, s, dir, ph, walk, k = 0) {
  const top = css(mixA([196, 187, 171], [40, 44, 60], k)), low = css(mixA([142, 134, 122], [26, 28, 40], k));
  const q = g.createLinearGradient(0, -s * 1.1, 0, 0); q.addColorStop(0, top); q.addColorStop(1, low);
  F.beast(g, x, y, s, q, dir, ph, walk ? 1 : 0);
  const by = -s * .69, hx = s * .6, hy = by - s * .4;
  g.save(); g.translate(x, y); g.scale(dir, 1); g.lineCap = 'round';
  g.strokeStyle = top; g.lineWidth = s * .05;
  g.beginPath(); g.moveTo(hx - s * .02, hy - s * .02); g.lineTo(hx - s * .1, hy - s * .34); g.moveTo(hx + s * .03, hy - s * .02); g.lineTo(hx - s * .03, hy - s * .31); g.stroke();
  g.strokeStyle = 'rgba(40,32,26,.7)'; g.lineWidth = s * .035;
  g.beginPath(); g.moveTo(hx - s * .085, hy - s * .28); g.lineTo(hx - s * .1, hy - s * .34); g.moveTo(hx - s * .025, hy - s * .26); g.lineTo(hx - s * .03, hy - s * .31); g.stroke();
  g.beginPath(); g.moveTo(s * .34, by - s * .16); g.quadraticCurveTo(s * .48, by - s * .3, hx - s * .03, hy); g.stroke(); // the mane
  g.fillStyle = css(mixA([226, 218, 202], [50, 54, 70], k)); g.beginPath(); g.ellipse(hx + s * .2, hy + s * .12, s * .065, s * .05, .55, 0, TAU); g.fill();
  g.fillStyle = 'rgba(40,32,26,.75)'; g.beginPath(); g.ellipse(-s * .5, by + s * .32, s * .03, s * .06, 0, 0, TAU); g.fill(); // the tail's tuft
  g.restore();
}
// he on the donkey: Holy's 'ride' pose, set down so its seat is on the donkey's back, its own mule clipped away
function rider(g, F, x, y, h, dir, ph, walk, amb, arms) {
  donkey(g, F, x, y, h * .58, dir, ph, walk);
  const bob = walk ? Math.abs(Math.sin(ph * 3.3)) * h * .008 : 0, Y = y + .1704 * h - bob, sx = x - dir * .03 * h, sy = Y - .6864 * h;
  const X = (u) => sx + dir * u * h;
  g.save(); g.beginPath();
  g.moveTo(X(-.34), sy - 2 * h); g.lineTo(X(.19), sy - 2 * h); g.lineTo(X(.19), sy + .207 * h);
  g.quadraticCurveTo(X(0), sy + .276 * h, X(-.168), sy + .207 * h); g.lineTo(X(-.168), Y - .706 * h); g.lineTo(X(-.34), Y - .706 * h); g.closePath(); g.clip();
  Holy.draw(g, { who: 'jawad', pose: 'ride', mount: 'mule', x: x - dir * .0107 * h, y: Y, h, t: 0, flip: dir < 0, amb, arms, glow: 0 });
  g.restore();
}
const shadow = (g, x, y, w, a, dx = 0) => { g.fillStyle = `rgba(60,38,20,${a.toFixed(3)})`; g.beginPath(); g.ellipse(x + dx, y, w, w * .2, 0, 0, TAU); g.fill(); };
const STARS = Array.from({ length: 120 }, () => ({ x: R(), y: Math.pow(R(), 1.2), r: .5 + R(), a: .25 + R() * .5, sp: .5 + R(), ph: R() * TAU }));
const MEN = ['#4a3426', 'rgba(232,226,212,.95)'], RIM = 'rgba(255,236,200,.3)', INK = '66,40,22';
// a canvas label kept inside the frame (labels are cut from the captions)
function lab(g, F, txt, x, y, size, a, W, col) {
  if (a <= .01) return;
  g.font = `${size.toFixed(1)}px ${FONT.naskh}`; const w = g.measureText(enTr(txt)).width;
  F.label(g, txt, Math.max(w / 2 + 10, Math.min(W - w / 2 - 10, x)), y, size, a, col);
}
const hOf = (f, z, k = 1) => 1.7 * k * f / z;

function drawA(g, F, p, T, W, H, C, L) {
  const { P, f, wide, vy } = C, c = clockAt(p), gr = keyAt(GRADE, c), nk = seg(c, .26, .34) * (1 - seg(c, .66, .76));
  let V = null, vu = 0, va = 0;
  for (const v of VIS) if (p < v[5] && (p >= v[0] || v === VIS[0])) { V = v; vu = (p - v[0]) / (v[1] - v[0]); va = 1 - seg(p, v[4], v[5]); }
  const o = V && va > 0 ? visit(vu, V[2], V[3]) : null;
  const act = { house: [], mid: [], court: [] }, put = (z, fn) => act[z > ZB ? 'house' : z > ZA ? 'mid' : 'court'].push({ z, fn });
  if (o) {
    const [x, y] = P(o.x, o.y, o.z), h = hOf(f, o.z, .97), amb = o.z > ZB ? .9 : o.z > ZA ? .8 : 1;
    put(o.z, () => {
      g.save(); g.globalAlpha = va;
      if (o.y === 0 && o.z < ZB) shadow(g, x, y, h * (o.pose === 'ride' ? .34 : .2), .3, -h * .04);
      if (o.pose === 'ride') rider(g, F, x, y, h, o.dir, o.dist * 1.1, o.walk, amb);
      else Holy.draw(g, { who: 'jawad', pose: o.pose, x, y, h, t: T, phase: (o.dist / 1.3) % 1, amb, glow: o.z > ZA ? .25 : 0, arms: o.arms });
      g.restore();
    });
    if (o.dk) { const [dx, dz] = o.dk, [x2, y2] = P(dx, 0, dz), s = hOf(f, dz, .97) * .58; put(dz + .01, () => { g.save(); g.globalAlpha = va; if (dz < ZA) shadow(g, x2, y2, s * .5, .28, -s * .05); donkey(g, F, x2, y2, s, 1, 0, false); g.restore(); }); }
  }
  // Ibn Razin: apart in the court; near the place of getting down; by the doorway; apart again, his head bowed
  const M0 = wide ? MAN0 : [2.2, 13.2], seats = [[M0, p < .214 || p > .87 ? 1 : 1 - seg(p, .214, .224), seg(p, .9, .935)], [MANA, p > .57 ? 0 : seg(p, .216, .226) * (1 - seg(p, .396, .402)), 0], [MANB, p > .57 ? 0 : seg(p, .398, .404), 0]];
  for (const [[mx, mz], a, bow] of seats) {
    if (a <= 0) continue;
    const [x, y] = P(mx, 0, mz), h = hOf(f, mz);
    put(mz, () => {
      g.save(); g.globalAlpha = a; if (mz < ZA) shadow(g, x, y, h * .3, .25, -h * .03);
      g.translate(x, y); g.rotate(-.16 * bow); F.sitM(g, 0, 0, h, MEN[0], MEN[1]); g.restore();
    });
  }
  const sortDraw = (list) => list.sort((a, b) => b.z - a.z).forEach((e) => e.fn());
  g.drawImage(L.b0, 0, 0, W, H);
  sortDraw(act.house);
  g.drawImage(L.b1, 0, 0, W, H);
  if (o && o.sandals > 0) { // the sandals left outside the doorway
    g.fillStyle = `rgba(58,36,22,${(.95 * o.sandals * va).toFixed(3)})`;
    for (const sx of [-1.66, -1.38]) { const [x, y] = P(sx, 0, 23.42 + (sx > -1.5 ? .05 : 0)), w = f * .11 / 23.4; g.beginPath(); g.ellipse(x, y, w, w * .42, 0, 0, TAU); g.fill(); }
  }
  sortDraw(act.mid);
  g.drawImage(L.fr, 0, 0, W, H);
  if (o && o.prints > 0) { // his footprints in the dust where he got down
    g.fillStyle = `rgba(110,74,44,${(.55 * o.prints * va).toFixed(3)})`;
    for (const [sx, sz] of [[-3.22, 15.62], [-2.98, 15.76]]) { const [x, y] = P(sx, 0, sz), w = f * .05 / sz; g.beginPath(); g.ellipse(x, y, w * .55, w * .9 * .35, 0, 0, TAU); g.fill(); }
  }
  sortDraw(act.court);
  // the hour: the whole picture drawn toward the light of the day (then the sky goes in behind it)
  if (gr[3] > .003) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = css(gr, gr[3]); g.fillRect(0, 0, W, H); }
  g.globalCompositeOperation = 'destination-over';
  if (nk > 0) F.stars(g, STARS, W, P(0, PAR, ZA)[1], T, nk);
  const sx0 = wide ? W * .2 : W * .2, sy0 = wide ? H * .1 : Math.max(H * .44, P(0, PAR, ZA)[1] - H * .05);
  let sx = sx0, sy = sy0, sa = 1, sc = [255, 250, 236];
  if (c > 0 && c < .76) { const k = c01(c / .22); sx = sx0 + W * .2 * k; sy = sy0 - H * .3 * k; sa = 1 - k; }
  else if (c >= .76) { const k = (c - .76) / .24; sx = mix(W * .34, sx0, k); sy = mix(vy + 40, sy0, ease.out(k)); sc = mixA([255, 170, 110], [255, 250, 236], k); }
  if (sa > 0) {
    const rs = wide ? 17 : 11;
    g.fillStyle = css(sc, sa); g.beginPath(); g.arc(sx, sy, rs, 0, TAU); g.fill();
    g.fillStyle = rad(g, sx, sy, rs, H * .5, [[0, css(sc, .7 * sa)], [.25, css(sc, .2 * sa)], [1, css(sc, 0)]]); g.fillRect(0, -H, W, H * 2.2);
  }
  const dawn = bump(c, .72, .82, .95);
  if (dawn > 0) { const [x, y] = P(2, 0, 2000); g.fillStyle = rad(g, x, y, 0, H * .7, [[0, `rgba(255,170,120,${(.75 * dawn).toFixed(3)})`], [1, 'rgba(255,170,120,0)']]); g.fillRect(0, -H, W, H * 2.2); }
  const sk = (cc) => css(mixA(cc, gr, gr[3]));
  g.fillStyle = lin(g, 0, 0, 0, P(0, PAR, ZA)[1], [[0, sk([74, 108, 146])], [.6, sk([162, 184, 200])], [1, sk([234, 222, 198])]]); g.fillRect(0, -H, W, H * 2.2);
  g.globalCompositeOperation = 'lighter';
  // lamps lit at night in every bay, the hall warm behind the arches (the cover's light)
  if (nk > 0) for (const px of PIERS) {
    const xm = px + 1.5, [x, y] = P(xm, 3.85, ZA + .2), [x2, y2] = P(xm, 1.6, 22), fl = reduced ? 1 : .9 + .1 * Math.sin(T * 4.3 + px);
    if (x < -50 || x > W + 50) continue;
    F.glow(g, x2, y2, f * 1.7 / 22, '255,176,96', .3 * nk * fl); F.glow(g, x, y, f * .7 / ZA, '255,206,140', .6 * nk * fl);
  }
  { const [x, y] = P(-1.5, .9, 24.4); F.glow(g, x, y, f * 1.3 / 24, '255,200,130', .14 + .3 * nk); } // Fatima's house: its lit floor
  if (o) {
    const glint = Math.max(o.onRock * .5, bump(p, .382, .39, .398));
    if (glint > 0) { const [x, y] = P(ROCK[0], ROCK[3], ROCK[1]); F.glow(g, x, y, f * .7 / ROCK[1], '255,236,190', .5 * glint * va); }
    if (o.prints > 0) { const [x, y] = P(-3.1, 0, 15.7); F.glow(g, x, y, f * .45 / 15.7, '255,226,170', .22 * o.prints * va); }
  } else { const glint = bump(p, .382, .39, .398); if (glint > 0) { const [x, y] = P(ROCK[0], ROCK[3], ROCK[1]); F.glow(g, x, y, f * .7 / ROCK[1], '255,236,190', .5 * glint); } }
  if (sa > 0 && c < .1) F.glow(g, sx, sy, H * .4, '255,248,230', .12 * (1 - gr[3])); // the noon glare
  g.globalCompositeOperation = 'source-over';
  // the words cut from the captions
  const fs = Math.max(12.5, Math.min(19, f * .36 / 22));
  { const [x, y] = P(-1.5, 2.9, ZB); lab(g, F, 'بيت فاطمة عليها السلام', x, y, fs, bump(p, .128, .15, .195), W); }
  { const [x, y] = P(GATE[0] + 1, GS + 1.45, ZA); lab(g, F, 'الصخرة التي على باب المسجد', x, y, fs, bump(p, .268, .29, .335), W, INK); }
  { const [x, y] = P(1.5, 4.95, ZA); lab(g, F, 'أيّاماً', x, y, fs * 1.25, Math.max(bump(p, .372, .39, .408), bump(p, .527, .5375, .549)), W, INK); }
}

function drawB(g, F, p, T, W, H, C, L) {
  const { P, f, wide, vy } = C, s = bath(p);
  g.fillStyle = lin(g, 0, 0, 0, vy, [[0, '#6c8cae'], [.55, '#bfcdd3'], [1, '#f2dcb4']]); g.fillRect(0, -H, W, H * 2.2);
  const sx = wide ? W * .08 : W * .1, sy = wide ? H * .14 : P(0, 9.5, 20)[1];
  g.globalCompositeOperation = 'lighter'; F.glow(g, sx, sy, H * .55, '255,214,160', .5); F.glow(g, sx, sy, H * .12, '255,240,214', .8); g.globalCompositeOperation = 'source-over';
  g.drawImage(L.b0, 0, 0, W, H);
  // the furnace smoke (ambient)
  for (let i = 0; i < 6; i++) { const k = ((T * .07 + i / 6) % 1), [x, y] = P(7.75 + k * 1.6 + Math.sin(T * .5 + i) * .3, 9.3 + k * 4, 21), r = f * (.35 + k * 1.1) / 21; g.fillStyle = `rgba(236,228,214,${(.28 * (1 - k)).toFixed(3)})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  // the mat on the floor of the outer room, unrolled from its left edge
  if (s.mat > 0) {
    const [x0, x1, z0, z1] = MAT, xe = x0 + (x1 - x0) * s.mat;
    fillPoly(g, [P(x0, .01, z0), P(xe, .01, z0), P(xe, .01, z1), P(x0, .01, z1)], '#cfae6c');
    g.strokeStyle = 'rgba(130,96,44,.45)'; g.lineWidth = 1;
    for (let x = x0 + .1; x < xe; x += .13) { const a = P(x, .01, z0), b = P(x, .01, z1); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    g.strokeStyle = 'rgba(120,84,36,.7)'; g.lineWidth = Math.max(1, f * .04 / 14); g.beginPath(); poly(g, [P(x0, .01, z0), P(xe, .01, z0), P(xe, .01, z1), P(x0, .01, z1)]); g.stroke();
    if (s.mat < 1) { const a = P(xe, .1, z0), b = P(xe, .1, z1); g.strokeStyle = '#a8833f'; g.lineWidth = f * .2 / 14.3; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
  }
  const inn = [], out = [], put = (z, fn) => (z > BZ ? inn : out).push({ z, fn });
  const amb = (z) => (z > BZ ? .82 : .96);
  if (s.him && s.him.a > 0) {
    const m = s.him, [x, y] = P(m.x, m.y || 0, m.z), h = hOf(f, m.z, .97);
    put(m.z, () => {
      g.save(); g.globalAlpha = m.a; shadow(g, x, y, h * (m.pose === 'ride' ? .36 : .2), .26, h * .18);
      if (m.pose === 'ride') rider(g, F, x, y, h, m.dir, m.dist * 1.1, m.walk, amb(m.z), m.arms);
      else Holy.draw(g, { who: 'jawad', pose: m.pose, x, y, h, t: T, phase: ((m.dist || 0) / 1.3) % 1, amb: amb(m.z), glow: m.z > BZ ? .2 : 0 });
      g.restore();
    });
  }
  if (s.dk) { const k = s.dk, [x, y] = P(k.x, 0, k.z), sz = hOf(f, k.z, .97) * .58; put(k.z + .01, () => { shadow(g, x, y, sz * .5, .24, sz * .3); donkey(g, F, x, y, sz, k.dir, (k.dist || 0) * 1.1, k.walk); }); }
  if (s.boy) {
    const b = s.boy, [x, y] = P(b.x, 0, b.z), h = hOf(f, b.z, .8);
    put(b.z - .02, () => {
      shadow(g, x, y, h * .2, .24, h * .2);
      F.manM(g, x, y, h, b.dir, { pose: b.walk ? 1 : 0, ph: (b.dist || 0) * 2.6, bow: b.low ? .9 : 0, rx: .02, ry: -.014 }, '#5e4834', RIM);
      if (b.carry) { g.strokeStyle = '#b8944e'; g.lineWidth = h * .075; g.beginPath(); g.moveTo(x - b.dir * h * .2, y - h * .8); g.lineTo(x + b.dir * h * .26, y - h * .75); g.stroke(); }
    });
  }
  for (const m of s.men) { const [x, y] = P(m.x, 0, m.z), h = hOf(f, m.z, .95); put(m.z, () => { shadow(g, x, y, h * .2, .24, h * .2); F.manM(g, x, y, h, m.dir, { pose: m.walk ? 1 : 0, ph: m.ph, rx: .02, ry: -.014 }, '#54402d', RIM); }); }
  // the Talhi and Ibn Razin on the bench (Ibn Razin's head bows as he rides away)
  for (const [[mx, mz], col, tc, bow] of [[TALHI, '#323a52', '#cbb68e', 0], [RAZIN, MEN[0], MEN[1], seg(p, .855, .885)]]) {
    const [x, y] = P(mx, BENCH[4], mz), h = hOf(f, mz);
    put(mz, () => { g.save(); g.translate(x, y); g.rotate(-.16 * bow); F.sitM(g, 0, 0, h, col, tc); g.restore(); });
  }
  const sortDraw = (list) => list.sort((a, b) => b.z - a.z).forEach((e) => e.fn());
  sortDraw(inn);
  g.drawImage(L.fr, 0, 0, W, H);
  sortDraw(out);
  g.globalCompositeOperation = 'lighter';
  { const [x, y] = P(3.2, 2.6, 15.2); F.glow(g, x, y, f * 1.4 / 15, '255,236,200', .16); } // the light from the roof of the outer room
  g.globalCompositeOperation = 'source-over';
}

S.bayt = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    el.classList.toggle('en-gl', !!window.EN?.on && p >= .9875); // English runs about twice the Arabic: the last panel shows its words, then its gloss alone (bayt.css)
    const F = window.SCENES.shayba && window.SCENES.shayba.F; if (!F || !window.Holy) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, H = Math.min(Hc, innerHeight), oy = Hc - H, T = reduced && t === 0 ? 1.3 : t;
    const key = `${W}x${H}x${d}`; if (st.key !== key) { st.key = key; st.A = st.B = null; }
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.clearRect(0, 0, W, Hc);
    g.translate(0, oy); // a still page: the picture keeps one screen at the stage's foot
    const dl = Math.min(d, 1.5);
    if (!reduced && p > .57 && p < .893) { const C = camB(W, H); st.B = st.B || paintB(W, H, dl, C); drawB(g, F, p, T, W, H, C, st.B); }
    else { const C = camA(W, H); st.A = st.A || paintA(W, H, dl, C); drawA(g, F, p, T, W, H, C, st.A); }
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const vx = W > 640 ? W * .3 : W * .5, vgy = H * .6;
    g.fillStyle = rad(g, vx, vgy, Math.min(W, H) * .35, Math.hypot(W, H) * .78, [[0, 'rgba(10,6,4,0)'], [1, 'rgba(10,6,4,.5)']]); g.fillRect(0, 0, W, H);
    if (oy > 0) { // a still page: above the picture the stage stays dark, and the sky fades into it
      g.clearRect(0, -oy, W, oy);
      g.fillStyle = lin(g, 0, 0, 0, H * .3, [[0, 'rgba(18,12,9,1)'], [1, 'rgba(18,12,9,0)']]); g.fillRect(0, 0, W, H * .3);
    }
    const dip = reduced ? 0 : Math.max(bump(p, .553, .57, .587), bump(p, .878, .893, .908));
    if (dip > 0) { g.fillStyle = `rgba(14,9,7,${dip.toFixed(3)})`; g.fillRect(0, -oy, W, Hc); }
  },
};
})();
