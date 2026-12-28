(() => {
// القافة (al-Kafi 1:322–323 h14: 'Ali b. Ibrahim ← his father, and 'Ali b. Muhammad al-Qasani, both ← Zakariyya b. Yahya
// b. al-Nu'man al-Sayrafi ← 'Ali b. Ja'far). His brothers and uncles said no Imam among them had been «حائل اللون»; he
// said «هو ابني»; they appealed to the physiognomists; he said «ابعثوا أنتم إليهم، فأمّا أنا فلا». When the qafa came the
// family was seated in a row in a garden, uncles, brothers and sisters; al-Rida was put in a wool jubba and cap with a
// spade on his neck and sent into the garden as if to work; the boy was brought; «ليس له هاهنا أبٌ … هذا عمّ أبيه، وهذا
// عمّ أبيه، وهذا عمّه، وهذه عمّته، وإن يكن له هاهنا أبٌ فهو صاحب البستان، فإنّ قدميه وقدميه واحدة»; he came back: «هذا
// أبوه»; 'Ali b. Ja'far rose: «أشهد أنّك إمامي عند الله», and al-Rida wept (caption only). The hadith of the Nubian that
// follows belongs to chapter umm. al-Jawad only by Holy.draw (who 'jawad', child: true); al-Rida only by Holy.draw (who
// 'ridasuf': undyed wool; holy.js draws the report's wool cap for this palette); everyone else faceless
// (S.shayba.F: manM, sit; the veiled sisters below, from rida-life hisn.js). One pinhole camera in metres (x across, y
// up, z away), the light behind the wall; sky and garden painted once per size in two lights (late afternoon, sunset)
// and crossfaded by p; a frame draws the sun, the water, the prints, the people, the shafts of light and the motes.
//   -.05–.3  caption 1: the empty garden; the camera starts close on the gate and draws back (.03–.3); two qafa come
//            up the lane beyond the gate (.1–.26) and in to their place (.26–.31)
//   .29–.52  caption 2: the family comes in at the gate one by one and sits along the mat (.29–.41); al-Rida comes in
//            (.4) in wool, the spade across his neck, crosses the worked soil leaving his prints, and goes to the far
//            palms (.494), where he works (the spade dips with p) until .84
//   .53–.72  caption 3: the boy is brought in (.53–.585), his small prints in the soil; «ألحقوا هذا الغلام بأبيه» over
//            him (.575–.62); the qafa walk the row; the four they name light in turn, each with its words (.6, .626,
//            .654, .682), held to .735
//   .72–.84  the pull: the qafa turn to the back of the garden, one hand toward him; one pair of his prints and one of
//            the boy's light gold, a thread between them (.725–.78); «صاحب البستان» over him (.728–.84)
//   .84–1    caption 4 and the gloss: the qafa step back toward the gate (.845–.885); he comes back (.84–.89) and stands
//            by the boy, the spade set upright; «هذا أبوه» (.885–); 'Ali b. Ja'far
//            rises from the row (.92) and comes to stand a step from the boy (.93–.968); «فمصصت ريق» is not drawn
//   reduced motion (data-rest .99): the last picture
// Invented (the gloss lists them): the palms, the wall, the gate and its door, the lane, the mat, the worked soil, the
// water channel, the hour and both lights, the number of qafa (two) and of the family (six men, two women) and their
// places, which four are named, the man who brings the boy, the boy's height, the prints and the gold thread, the qafa's
// walk along the row, 'Ali b. Ja'far's pale turban (the cover's), the spade's shape and how it is carried, the digging.
// Canvas words: cut from the captions, nothing else. Nothing about anyone's colour is drawn.
const R = rng(323);
const EY = 2.6, ZW = 15.2, WALL_H = 2.8, G0 = -4.0, G1 = -2.8, GH = 2.35, GX = -3.4, ZROW = 11; // the eye a little raised, over the garden
const BED = [-3.9, 3.8, 4.7, 8.5], MAT = [-3.75, 2.95, 10.6, 11.4], CHN = [4.22, 4.46];
const SEATS = [2.4, 1.6, .8, 0, -.8, -1.6, -2.4, -3.2];
// the row: three uncles (the first is 'Ali b. Ja'far, in the cover's colours), three brothers, two sisters (art)
const FAM = [
  { w: 0, c: [43, 26, 39], tc: [226, 220, 208] }, { w: 0, c: [36, 26, 32], tc: [208, 198, 178] }, { w: 0, c: [42, 32, 38], tc: [192, 182, 162] },
  { w: 0, c: [30, 26, 36], tc: [214, 204, 182] }, { w: 0, c: [40, 29, 28], tc: [198, 186, 160] }, { w: 0, c: [32, 28, 38], tc: [210, 200, 176] },
  { w: 1, c: [27, 22, 38] }, { w: 1, c: [36, 26, 42] },
];
const NAMED = [[0, 'هذا عمّ أبيه', .6], [2, 'وهذا عمّ أبيه', .626], [4, 'وهذا عمّه', .654], [6, 'وهذه عمّته', .682]];
// tracks: [p, x, z]; the lane beyond the gate runs straight away from the eye (x = GX·z/ZW)
const lane = (z, o = 0) => GX * z / ZW + o * z / ZW;
const Q1 = [[.1, lane(34, -.22), 34], [.26, GX - .2, ZW + .4], [.31, 3.8, 10], [.586, 3.8, 10], [.598, 2.6, 9.7], [.6, 2.4, 9.7], [.612, 2.4, 9.7], [.626, .8, 9.7], [.638, .8, 9.7], [.654, -.8, 9.7], [.666, -.8, 9.7], [.682, -2.4, 9.7], [.845, -2.4, 9.7], [.88, -4.4, 11.6]];
const Q2 = [[.1, lane(35, .3), 35], [.265, GX + .25, ZW + .4], [.316, 4.5, 10.5], [.588, 4.5, 10.5], [.6, 3.2, 10.1], [.612, 3.15, 10.1], [.626, 1.6, 10.1], [.638, 1.6, 10.1], [.654, 0, 10.1], [.666, 0, 10.1], [.682, -1.6, 10.1], [.85, -1.6, 10.1], [.885, -4.9, 12.1]];
const FAMK = SEATS.map((sx, i) => { const t0 = .292 + i * .0105, dist = Math.hypot(sx - GX, ZROW - 15), t1 = t0 + .006 + .03 + dist * .0012; return [[t0, GX, 16.2], [t0 + .006, GX, 15], [t1, sx, ZROW]]; });
const RIDA = [[.4, GX, 16.4], [.408, GX, 15], [.42, -4, 9.8], [.425, -3.4, 8.2], [.452, 1, 5.4], [.468, 2.6, 8.6], [.482, 3.6, 11.4], [.494, 4.4, 14.2], [.84, 4.4, 14.2], [.856, 3.8, 10.4], [.89, 1.5, 7]];
const BOY = [[.53, GX, 16.4], [.536, GX, 15], [.552, -4, 9.8], [.557, -3.4, 8], [.585, .4, 7.2]];
const GUIDE = [[.527, GX + .4, 16.6], [.533, GX + .4, 15.2], [.55, -3.55, 10], [.556, -3.1, 8.7], [.63, -3.1, 8.7], [.645, -3.75, 9.5]];
const ALI = [[.93, 2.4, ZROW], [.968, -1.15, 7.7]]; // he stops a step short of the boy, upright
function track(K, p) {
  if (p <= K[0][0]) return { x: K[0][1], z: K[0][2], mv: false, dx: 0, s: 0 };
  let s = 0;
  for (let i = 1; i < K.length; i++) {
    const [p0, x0, z0] = K[i - 1], [p1, x1, z1] = K[i], L = Math.hypot(x1 - x0, z1 - z0);
    if (p < p1) { const k = (p - p0) / (p1 - p0); return { x: x0 + (x1 - x0) * k, z: z0 + (z1 - z0) * k, mv: L > 0, dx: x1 - x0, s: s + L * k }; }
    s += L;
  }
  const E = K[K.length - 1]; return { x: E[1], z: E[2], mv: false, dx: 0, s };
}
// footprints in the worked soil, laid along a track where it crosses the bed: {s, x, z, a (heading), side}
function prints(K, step, off) {
  const out = []; let s = 0, next = step * .5;
  for (let i = 1; i < K.length; i++) {
    const [, x0, z0] = K[i - 1], [, x1, z1] = K[i], L = Math.hypot(x1 - x0, z1 - z0);
    while (L > 0 && next <= s + L) {
      const k = (next - s) / L, x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k, ux = (x1 - x0) / L, uz = (z1 - z0) / L, side = out.length % 2 ? 1 : -1;
      if (x > BED[0] + .1 && x < BED[1] - .1 && z > BED[2] + .1 && z < BED[3] - .1) out.push({ s: next, x: x - uz * off * side, z: z + ux * off * side, a: Math.atan2(uz, ux), side });
      next += step;
    }
    s += L;
  }
  return out;
}
const PR_R = prints(RIDA.slice(0, 8), .7, .1), PR_B = prints(BOY, .4, .06);
const pairNear = (pr, x, z) => { let b = 0, bd = 1e9; pr.forEach((o, i) => { const dd = Math.hypot(o.x - x, o.z - z); if (dd < bd && i < pr.length - 1) { bd = dd; b = i; } }); return [b, b + 1]; };
const LIT_R = pairNear(PR_R, -.2, 6.2), LIT_B = pairNear(PR_B, -1.6, 7.6);
// static furniture of the set
const CLOUDS = Array.from({ length: 9 }, () => [R(), .1 + R() * .55, .12 + R() * .24, .005 + R() * .01, R()]);
const FARP = Array.from({ length: 46 }, () => [-140 + R() * 260, 42 + R() * 120, 8 + R() * 4, (R() - .5) * .1]).sort((a, b) => b[1] - a[1]);
const BACKP = [[-9.4, 19, 10, .03], [-7.4, 24, 11, -.04], [-3.6, 26, 10.5, .05], [-.6, 19.5, 9.5, -.03], [3, 22, 11, .04], [8.6, 20, 10, -.02]];
const INNP = [[-5.9, 13.9, 7.2, .04], [1, 14.6, 7.8, -.03], [5.7, 14.7, 7.6, .04]];
const MOTES = Array.from({ length: 44 }, () => ({ x: -4.5 + R() * 8.5, y: .3 + R() * 3.4, z: 4.5 + R() * 9.5, sp: .15 + R() * .3, ph: R() * TAU, r: .6 + R() * 1 }));
const GLINT = Array.from({ length: 34 }, () => [-9 + R() * 16, R() * TAU, .5 + R()]);
const RAYS = [[-.1, .05], [.12, .04], [.3, .06], [.5, .035], [.72, .05]];

const LA = { // late afternoon, the sun low behind the wall
  sky: [[0, '#465680'], [.42, '#9a90a2'], [.8, '#ecc89c'], [1, '#fae4b6']], cloud: '255,236,212', ca: .4,
  hill: ['#8e7c7a', '#ac968c', '#cab49e'], haze: '246,222,182', far: '#7a7262', farLit: '#a89a74',
  palm: '#252b1d', lit: '#7c7146', trunk: '#3a2e22', wall: ['#a07a5c', '#76563f'], wallTop: '#f6d8aa', base: '#5a4030',
  ground: ['#c09a72', '#90704e', '#5a4232'], shade: '44,30,30', bed: ['#7a573d', '#4e3626'], mat: ['#c2a26e', '#8e7450'],
  water: ['#f2dcb6', '#80828e'], tuft: '#5c6434', lane: '#d8b88e',
};
const LD = { // sunset
  sky: [[0, '#2a1e3e'], [.42, '#7c4262'], [.8, '#e48c68'], [1, '#f8b67e']], cloud: '255,160,122', ca: .58,
  hill: ['#4e3442', '#6c4652', '#98626a'], haze: '238,148,112', far: '#563640', farLit: '#8a5246',
  palm: '#181212', lit: '#76402c', trunk: '#221614', wall: ['#704436', '#4e2e28'], wallTop: '#f4a674', base: '#3a2420',
  ground: ['#8c604e', '#603e34', '#36241f'], shade: '30,14,18', bed: ['#52322a', '#341e1a'], mat: ['#946c50', '#6a4c3a'],
  water: ['#f4a47e', '#5a4252'], tuft: '#3e3a22', lane: '#c0886a',
};

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const poly = (q, pts) => { q.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) q.lineTo(pts[i][0], pts[i][1]); q.closePath(); };
const fillPoly = (q, pts, fs) => { q.beginPath(); poly(q, pts); q.fillStyle = fs; q.fill(); };
const lin = (q, x0, y0, x1, y1, stops) => { const gr = q.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const rad = (q, x, y, r0, r1, stops) => { const gr = q.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mix3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
function mottle(q, pts, n, r, f, a, light, dark) { // soft blots inside a polygon (plaster, earth); from rida-life dinar.js
  q.save(); q.beginPath(); poly(q, pts); q.clip();
  const xs = pts.map((t) => t[0]), ys = pts.map((t) => t[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  for (let i = 0; i < n; i++) {
    const x = mix(x0, x1, r()), y = mix(y0, y1, r()), rr = f * (.3 + r()), al = a * (.5 + r());
    q.fillStyle = rad(q, x, y, 0, rr, [[0, r() > .5 ? `rgba(${light},${al.toFixed(3)})` : `rgba(${dark},${al.toFixed(3)})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  q.restore();
}
// a date palm on the ground at (x, y) px, h px tall; side: the lit side (-1 left, 1 right); from rida-life dinar.js
function palm(q, x, y, h, lean, col, lit, trunk, seed, side) {
  const r = rng(seed), tx = x + lean * h, ty = y - h, tw = Math.max(1, h * .03), mx = x + lean * h * .1, my = y - h * .5;
  q.lineCap = 'round'; q.strokeStyle = trunk; q.lineWidth = tw;
  q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(mx, my, tx, ty); q.stroke();
  if (h > 30) {
    q.strokeStyle = 'rgba(0,0,0,.3)'; q.lineWidth = Math.max(.5, tw * .22); q.beginPath();
    for (let s = .05; s < .95; s += .045) { const m = 1 - s, px = m * m * x + 2 * m * s * mx + s * s * tx, py = m * m * y + 2 * m * s * my + s * s * ty; q.moveTo(px - tw * .5, py + tw * .12); q.lineTo(px + tw * .5, py - tw * .12); }
    q.stroke();
  }
  const n = 15;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / (n - 1) - .5) * 3.6 + (r() - .5) * .3, L = h * (.25 + r() * .1), sag = L * (.22 + Math.abs(Math.cos(a)) * .5);
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * .7 + sag, cx = tx + Math.cos(a) * L * .55, cy = ty + Math.sin(a) * L * .62 - L * .06;
    q.strokeStyle = Math.cos(a) * side > .2 ? lit : col; q.lineWidth = Math.max(.5, h * .006);
    q.beginPath(); q.moveTo(tx, ty); q.quadraticCurveTo(cx, cy, ex, ey);
    for (let s = .12; s < .98; s += h > 60 ? .05 : .1) {
      const m = 1 - s, px = m * m * tx + 2 * m * s * cx + s * s * ex, py = m * m * ty + 2 * m * s * cy + s * s * ey;
      const dx = 2 * m * (cx - tx) + 2 * s * (ex - cx), dy = 2 * m * (cy - ty) + 2 * s * (ey - cy), l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, ll = L * .17 * (1 - s * .55);
      for (const sg of [-1, 1]) { q.moveTo(px, py); q.lineTo(px + (ux * .4 - uy * sg * .9) * ll, py + (uy * .4 + ux * sg * .9 + .6) * ll); }
    }
    q.stroke();
  }
  q.fillStyle = trunk; q.beginPath(); q.ellipse(tx, ty + h * .012, h * .034, h * .026, 0, 0, TAU); q.fill();
  if (h > 80) { // date clusters under the crown (art)
    for (const sd of [-1, 1]) { q.fillStyle = 'rgba(112,54,30,.8)'; q.beginPath(); q.ellipse(tx + sd * h * .026, ty + h * .045, h * .011, h * .02, sd * .3, 0, TAU); q.fill(); }
  }
}
// the camera: desktop keeps the garden left of the caption column; phones keep it in the lower part
function cam(W, H) {
  const wide = W > 640, f = wide ? Math.min(W * .6, H * .96) : W * 1.2;
  const vx = wide ? W * .3 : W * .55, vy = wide ? H * .4 : H * .58;
  return { wide, f, vx, vy, P: (x, y, z) => [vx + f * x / z, vy - f * (y - EY) / z] };
}
function paintSky(W, H, d, C, L) {
  const s = d * .5, c = mk(Math.ceil(W * s), Math.ceil(H * s)), q = c.getContext('2d');
  q.scale(s, s);
  q.fillStyle = lin(q, 0, 0, 0, C.vy, L.sky); q.fillRect(0, 0, W, H);
  for (const [u, v, len, th, a] of CLOUDS) { // thin bands of cloud, lit from below
    const x = u * W, y = v * C.vy, rx = len * W, ry = Math.max(2, th * H);
    q.save(); q.translate(x, y); q.scale(1, ry / rx);
    q.fillStyle = rad(q, 0, 0, 0, rx, [[0, `rgba(${L.cloud},${(L.ca * (.45 + a * .55)).toFixed(3)})`], [1, `rgba(${L.cloud},0)`]]); q.fillRect(-rx, -rx, rx * 2, rx * 2);
    q.restore();
  }
  return c;
}
function paintLand(W, H, d, C, L) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d'), r = rng(9322), { P, f, vx, vy } = C;
  q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  // far ridges (art), hazier with distance
  [[2600, 230, L.hill[2], .8], [1100, 80, L.hill[1], .55], [420, 22, L.hill[0], .32]].forEach(([z, hh, col, hz], kk) => {
    q.beginPath(); q.moveTo(-8, H);
    for (let sx = -8; sx <= W + 8; sx += 6) { const x = (sx - vx) * z / f, h = hh * (.5 + .3 * Math.sin(x * .0031 + kk * 1.9) + .15 * Math.sin(x * .011 + kk * 2.7) + .05 * Math.sin(x * .05 + kk)); q.lineTo(sx, P(0, h, z)[1]); }
    q.lineTo(W + 8, H); q.closePath(); q.fillStyle = col; q.fill();
    q.fillStyle = lin(q, 0, P(0, hh, z)[1], 0, vy + 2, [[0, `rgba(${L.haze},${hz * .2})`], [1, `rgba(${L.haze},${hz})`]]); q.fill();
  });
  q.fillStyle = lin(q, 0, vy - f * .07, 0, vy + f * .03, [[0, `rgba(${L.haze},0)`], [.7, `rgba(${L.haze},.42)`], [1, `rgba(${L.haze},.12)`]]); q.fillRect(0, 0, W, H);
  // the land beyond the wall, and the lane that leaves the gate (seen through it)
  const far = [P(-400, 0, ZW), P(400, 0, ZW), P(400, 0, 900), P(-400, 0, 900)];
  fillPoly(q, far, lin(q, 0, vy, 0, P(0, 0, ZW)[1], [[0, L.ground[0]], [1, L.ground[1]]]));
  fillPoly(q, [P(lane(ZW) - .6, 0, ZW), P(lane(ZW) + .6, 0, ZW), P(lane(400) + .6, 0, 400), P(lane(400) - .6, 0, 400)], L.lane);
  q.fillStyle = `rgba(${L.haze},.28)`; q.fillRect(0, vy - 1, W, P(0, 0, ZW)[1] - vy + 1);
  // far palm groves
  FARP.forEach(([x, z, h, lean], i) => { const [px, py] = P(x, 0, z); palm(q, px, py, f * h / z, lean, L.far, L.farLit, L.far, 900 + i, -1); });
  q.fillStyle = `rgba(${L.haze},.24)`; q.fillRect(0, 0, W, P(0, 0, 42)[1]);
  // palms beyond the wall, their crowns over it
  BACKP.slice().sort((a, b) => b[1] - a[1]).forEach(([x, z, h, lean], i) => { const [px, py] = P(x, 0, z); palm(q, px, py, f * h / z, lean, L.palm, L.lit, L.trunk, 300 + i, -1); });
  q.fillStyle = `rgba(${L.haze},.1)`; q.fillRect(0, 0, W, P(0, 0, 17)[1]);
  // the wall, an uneven coping, the gate cut through it
  const top = []; for (let x = -60; x <= 60.01; x += .5) top.push(P(x, WALL_H + .06 * Math.sin(x * 2.1) + .04 * Math.sin(x * 6.3), ZW));
  const wallPts = [P(-60, 0, ZW), ...top, P(60, 0, ZW)], hole = [P(G0, 0, ZW), P(G0, GH, ZW), P(G1, GH, ZW), P(G1, 0, ZW)];
  const wallPath = () => { q.beginPath(); poly(q, wallPts); poly(q, hole); };
  wallPath(); q.fillStyle = lin(q, 0, P(0, WALL_H, ZW)[1], 0, P(0, 0, ZW)[1], [[0, L.wall[0]], [1, L.wall[1]]]); q.fill('evenodd');
  q.save(); wallPath(); q.clip('evenodd');
  const wy0 = P(0, WALL_H + .1, ZW)[1], wy1 = P(0, 0, ZW)[1];
  for (let i = 0; i < 70; i++) { const x = r() * W, y = mix(wy0, wy1, r()), rr = f * (.03 + r() * .1); q.fillStyle = rad(q, x, y, 0, rr, [[0, r() > .5 ? 'rgba(255,226,190,.08)' : 'rgba(30,18,12,.1)'], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  q.strokeStyle = 'rgba(40,24,16,.12)'; q.lineWidth = 1;
  for (let y = .32; y < WALL_H; y += .32) { const yy = P(0, y, ZW)[1]; q.beginPath(); q.moveTo(0, yy); q.lineTo(W, yy); q.stroke(); } // the courses of mud brick
  q.fillStyle = lin(q, 0, P(0, .5, ZW)[1], 0, wy1, [[0, 'rgba(30,18,14,0)'], [1, 'rgba(30,18,14,.35)']]); q.fillRect(0, P(0, .5, ZW)[1], W, wy1 - P(0, .5, ZW)[1] + 1); // damp at the foot
  q.restore();
  q.strokeStyle = L.wallTop; q.globalAlpha = .75; q.lineWidth = Math.max(1, f * .03 / ZW); q.beginPath(); top.forEach((t, i) => (i ? q.lineTo(t[0], t[1]) : q.moveTo(t[0], t[1]))); q.stroke(); q.globalAlpha = 1;
  // the gate: a palm-log lintel, and the door leaf swung in on its left jamb
  const l0 = P(G0 - .25, GH + .09, ZW), l1 = P(G1 + .25, GH + .09, ZW);
  q.strokeStyle = L.trunk; q.lineWidth = Math.max(2, f * .16 / ZW); q.beginPath(); q.moveTo(l0[0], l0[1]); q.lineTo(l1[0], l1[1]); q.stroke();
  const dz = ZW - 1.15, dx = G0 + .24, door = [P(G0, 0, ZW), P(G0, GH - .04, ZW), P(dx, GH - .04, dz), P(dx, 0, dz)];
  fillPoly(q, door, lin(q, door[0][0], 0, door[2][0], 0, [[0, '#2a1a12'], [1, '#4a3020']]));
  q.strokeStyle = 'rgba(0,0,0,.35)'; q.lineWidth = 1;
  for (let k = 1; k < 4; k++) { const a = P(mix(G0, dx, k / 4), 0, mix(ZW, dz, k / 4)), b = P(mix(G0, dx, k / 4), GH - .04, mix(ZW, dz, k / 4)); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); }
  // the garden floor: beaten earth, the wall's shade along its foot, the long shadows of the palms toward us
  const gr = [P(-60, 0, 1.6), P(60, 0, 1.6), P(60, 0, ZW), P(-60, 0, ZW)];
  fillPoly(q, gr, lin(q, 0, P(0, 0, ZW)[1], 0, H, [[0, L.ground[0]], [.35, L.ground[1]], [1, L.ground[2]]]));
  mottle(q, gr, 80, r, f * .3, .07, '255,236,206', '30,20,12');
  q.save(); q.beginPath(); poly(q, gr); q.clip();
  for (let i = 0; i < 900; i++) { const z = 1 / (1 / 2 + r() * (1 / ZW - 1 / 2)), [x, y] = P(-10 + r() * 20, 0, z), s = Math.max(.6, f * .016 / z), v = r(); q.fillStyle = v > .55 ? `rgba(255,232,196,${(.05 + v * .08).toFixed(3)})` : `rgba(0,0,0,${(.07 + v * .12).toFixed(3)})`; q.beginPath(); q.ellipse(x, y, s, s * .45, 0, 0, TAU); q.fill(); }
  fillPoly(q, [P(-60, 0, ZW), P(60, 0, ZW), P(60, 0, ZW - 1.6), P(-60, 0, ZW - 1.6)], lin(q, 0, P(0, 0, ZW)[1], 0, P(0, 0, ZW - 1.6)[1], [[0, `rgba(${L.shade},.42)`], [1, `rgba(${L.shade},0)`]]));
  q.filter = `blur(${Math.max(1, f * .004).toFixed(1)}px)`;
  INNP.forEach(([x, z, h]) => { const L2 = h * 1.3, w = .28; fillPoly(q, [P(x - w, 0, z), P(x + w, 0, z), P(x + .41 * L2 + w * .3, 0, z - .91 * L2), P(x + .41 * L2 - w * .3, 0, z - .91 * L2)], `rgba(${L.shade},.2)`); });
  q.filter = 'none';
  q.restore();
  // palms inside the garden, in front of the wall, and tufts at their feet and along the wall
  INNP.slice().sort((a, b) => b[1] - a[1]).forEach(([x, z, h, lean], i) => { const [px, py] = P(x, 0, z); palm(q, px, py, f * h / z, lean, L.palm, L.lit, L.trunk, 500 + i, -1); });
  q.strokeStyle = L.tuft; q.lineWidth = 1;
  for (let i = 0; i < 160; i++) {
    const near = i < 60, z = near ? INNP[i % INNP.length][1] - .2 + r() * .5 : ZW - .1 - r() * .4, x = near ? INNP[i % INNP.length][0] + (r() - .5) * 1.6 : -12 + r() * 24, [px, py] = P(x, 0, z), hh = f * (.12 + r() * .18) / z;
    if (x > G0 - .2 && x < G1 + .2 && !near) continue;
    q.beginPath(); for (let k = 0; k < 3; k++) { q.moveTo(px + k - 1, py); q.lineTo(px + (k - 1) * hh * .4, py - hh); } q.stroke();
  }
  // the reed mat for the row (art)
  const mat = [P(MAT[0], 0, MAT[2]), P(MAT[1], 0, MAT[2]), P(MAT[1], 0, MAT[3]), P(MAT[0], 0, MAT[3])];
  fillPoly(q, mat, lin(q, 0, mat[2][1], 0, mat[0][1], [[0, L.mat[1]], [1, L.mat[0]]]));
  q.strokeStyle = 'rgba(60,40,20,.25)'; q.lineWidth = 1;
  for (let z = MAT[2] + .07; z < MAT[3]; z += .07) { const a = P(MAT[0], 0, z), b = P(MAT[1], 0, z); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); }
  q.strokeStyle = 'rgba(40,26,14,.5)'; q.lineWidth = Math.max(1, f * .02 / 10); q.beginPath(); poly(q, mat); q.stroke();
  // the worked soil: a darker bed in ridges and furrows (art), its clods
  const bed = [P(BED[0], 0, BED[2]), P(BED[1], 0, BED[2]), P(BED[1], 0, BED[3]), P(BED[0], 0, BED[3])];
  fillPoly(q, bed, lin(q, 0, bed[2][1], 0, bed[0][1], [[0, L.bed[0]], [1, L.bed[1]]]));
  q.save(); q.beginPath(); poly(q, bed); q.clip();
  for (let z = BED[2] + .16; z < BED[3]; z += .3) {
    const a = P(BED[0], 0, z), b = P(BED[1], 0, z), a2 = P(BED[0], .05, z + .1), b2 = P(BED[1], .05, z + .1), w = Math.max(1, f * .07 / z);
    q.strokeStyle = 'rgba(24,14,10,.32)'; q.lineWidth = w; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke();
    q.strokeStyle = 'rgba(255,214,170,.1)'; q.lineWidth = w * .5; q.beginPath(); q.moveTo(a2[0], a2[1]); q.lineTo(b2[0], b2[1]); q.stroke();
  }
  for (let i = 0; i < 260; i++) { const z = mix(BED[2], BED[3], r()), [x, y] = P(mix(BED[0], BED[1], r()), 0, z), s = f * (.02 + r() * .03) / z; q.fillStyle = r() > .5 ? 'rgba(20,12,8,.3)' : 'rgba(255,220,180,.09)'; q.beginPath(); q.ellipse(x, y, s, s * .5, 0, 0, TAU); q.fill(); }
  q.restore();
  q.strokeStyle = 'rgba(255,220,180,.12)'; q.lineWidth = Math.max(1, f * .03 / BED[3]); q.beginPath(); q.moveTo(bed[3][0], bed[3][1]); q.lineTo(bed[2][0], bed[2][1]); q.stroke();
  // the water channel across the foreground, its wet banks (art)
  const ch = [P(-60, 0, CHN[0]), P(60, 0, CHN[0]), P(60, 0, CHN[1]), P(-60, 0, CHN[1])];
  fillPoly(q, ch, lin(q, 0, ch[2][1], 0, ch[0][1], [[0, L.water[0]], [1, L.water[1]]]));
  for (const [z, a] of [[CHN[0], .55], [CHN[1], .4]]) { const p0 = P(-60, 0, z), p1 = P(60, 0, z); q.strokeStyle = `rgba(28,18,14,${a})`; q.lineWidth = Math.max(1.5, f * .05 / z); q.beginPath(); q.moveTo(p0[0], p0[1]); q.lineTo(p1[0], p1[1]); q.stroke(); }
  return c;
}
// the near palm on the left, its fronds dipping into the frame, and dark tufts at the foot (light-independent)
function paintFg(W, H, d, C) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d');
  q.scale(d, d);
  const x = C.wide ? W * .03 : W * .015, hh = H * (C.wide ? 1.32 : 1.05);
  palm(q, x, H + 14, hh, .05, '#120b09', '#3a2216', '#150d0a', 77, -1);
  q.fillStyle = '#120b09'; const r = rng(55);
  for (let i = 0; i < 26; i++) { const px = (i < 13 ? r() * W * .22 : W * .45 + r() * W * .55), py = H + 4, h2 = H * (.03 + r() * .05); q.beginPath(); q.moveTo(px - h2 * .3, py); q.quadraticCurveTo(px + (r() - .5) * h2, py - h2 * .6, px + (r() - .5) * h2 * .8, py - h2); q.quadraticCurveTo(px + h2 * .05, py - h2 * .4, px + h2 * .3, py); q.fill(); }
  return c;
}
// a veiled woman standing and seated (rida-life hisn.js), with an optional lit edge laid under the fill
function veiledPath(g, x, y, hh) {
  const r = hh * .07; g.beginPath(); g.moveTo(x - hh * .16, y);
  g.quadraticCurveTo(x - hh * .14, y - hh * .55, x - r * 1.7, y - hh + r * 3.3); g.quadraticCurveTo(x - r * 1.35, y - hh + r * .1, x, y - hh);
  g.quadraticCurveTo(x + r * 1.35, y - hh + r * .1, x + r * 1.7, y - hh + r * 3.3); g.quadraticCurveTo(x + hh * .14, y - hh * .55, x + hh * .16, y); g.closePath();
}
function veiledSitPath(g, x, y, hh) {
  const r = hh * .072, top = y - hh * .58; g.beginPath(); g.moveTo(x - hh * .25, y);
  g.quadraticCurveTo(x - hh * .27, y - hh * .13, x - hh * .14, y - hh * .19); g.quadraticCurveTo(x - hh * .16, top + r * 3.2, x - r * 1.6, top + r * 2.5);
  g.quadraticCurveTo(x, top + r * 1.8, x + r * 1.6, top + r * 2.5); g.quadraticCurveTo(x + hh * .16, top + r * 3.2, x + hh * .14, y - hh * .19);
  g.quadraticCurveTo(x + hh * .27, y - hh * .13, x + hh * .25, y); g.closePath();
  g.moveTo(x + r * 1.35, top + r * .9); g.ellipse(x, top + r * .9, r * 1.35, r * 1.12, 0, 0, TAU);
}
function woman(g, x, y, hh, col, rim, seated) {
  const path = seated ? veiledSitPath : veiledPath;
  if (rim) { path(g, x - hh * .02, y - hh * .016, hh); g.fillStyle = rim; g.fill(); }
  path(g, x, y, hh); g.fillStyle = col; g.fill();
}
// the spade (art): across the back of his neck, the blade hanging at the left end (drawn before him, so his head and
// shoulders cover its middle); or held before him with the blade in the soil (drawn after him)
function spadeCarry(g, x, y, h, wood, iron) {
  const a = [x - .4 * h, y - .78 * h], b = [x + .34 * h, y - .835 * h];
  g.strokeStyle = wood; g.lineCap = 'round'; g.lineWidth = Math.max(1.6, h * .03); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
  g.fillStyle = iron; g.beginPath(); g.moveTo(a[0] - h * .02, a[1] - h * .014); g.lineTo(a[0] + h * .07, a[1] - h * .006); g.lineTo(a[0] + h * .08, a[1] + h * .16); g.lineTo(a[0] - h * .03, a[1] + h * .15); g.closePath(); g.fill();
}
function spadeStand(g, x, y, h, wood, iron) { // set upright at his side, the blade on the ground, his hand on the top
  const sx = x + .27 * h;
  g.strokeStyle = wood; g.lineCap = 'round'; g.lineWidth = Math.max(1.6, h * .03); g.beginPath(); g.moveTo(sx, y - .66 * h); g.lineTo(sx, y - .1 * h); g.stroke();
  g.fillStyle = iron; g.beginPath(); g.moveTo(sx - h * .05, y - .12 * h); g.lineTo(sx + h * .05, y - .12 * h); g.lineTo(sx + h * .055, y + h * .005); g.lineTo(sx - h * .055, y + h * .005); g.closePath(); g.fill();
}
function digGeo(x, y, h, ph) { // the spade's handle ends and his two hands on it, for one phase of the stroke
  const lift = ph > .5 ? Math.sin((ph - .5) * 2 * Math.PI) * .08 * h : 0, push = ph <= .5 ? Math.sin(ph * 2 * Math.PI) * .025 * h : 0;
  const top = [x - .02 * h, y - .58 * h - lift * .5], bot = [x + .25 * h, y + .015 * h - lift + push];
  return { lift, top, bot, hands: [top, [mix(top[0], bot[0], .36), mix(top[1], bot[1], .36)]] };
}
function spadeDig(g, h, D, wood, iron) {
  const { lift, top, bot } = D;
  g.strokeStyle = wood; g.lineCap = 'round'; g.lineWidth = Math.max(1.3, h * .022); g.beginPath(); g.moveTo(top[0], top[1]); g.lineTo(bot[0], bot[1]); g.stroke();
  g.fillStyle = iron; g.beginPath(); g.moveTo(bot[0] - h * .05, bot[1] - h * .02); g.lineTo(bot[0] + h * .05, bot[1] - h * .03); g.lineTo(bot[0] + h * .06, bot[1] + h * .04); g.lineTo(bot[0] - h * .045, bot[1] + h * .05); g.closePath(); g.fill();
  if (lift > h * .01) { g.fillStyle = 'rgba(60,40,28,.9)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(bot[0] + h * (.07 + i * .03), bot[1] - lift * (.6 + i * .3), Math.max(1, h * .012), 0, TAU); g.fill(); } }
}

S.qafa = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    el.classList.toggle('en-gl', !!window.EN?.on && p >= .9375); // English runs about twice the Arabic: the last panel shows its words, then its gloss alone (qafa.css)
    const Fk = window.SCENES.shayba && window.SCENES.shayba.F; if (!Fk) return; // the figure kit loads with the cover
    const { glow, manM, SIT, label } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#120b0c'; g.fillRect(0, 0, W, Hc);
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the garden keeps one screen at the stage's foot
    g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t;
    const C = cam(W, H), { P, f, wide } = C, key = `${W}x${H}x${d}`;
    if (st.key !== key) { st.key = key; st.skyA = paintSky(W, H, d, C, LA); st.skyD = paintSky(W, H, d, C, LD); st.landA = paintLand(W, H, d, C, LA); st.landD = paintLand(W, H, d, C, LD); st.fg = paintFg(W, H, d, C); }
    const k = .9 * ease.io(seg(p, 0, 1)); // the light: late afternoon to sunset
    const Z = 1 + .24 * (1 - ease.io(seg(p, .03, .3))), gp = P(GX, 1.1, ZW); // the camera begins close on the gate
    g.save(); g.translate(gp[0], gp[1]); g.scale(Z, Z); g.translate(-gp[0], -gp[1]);
    g.drawImage(st.skyA, 0, 0, W, H); if (k > .004) { g.globalAlpha = k; g.drawImage(st.skyD, 0, 0, W, H); g.globalAlpha = 1; }
    // the sun, going down behind the wall and the palms
    const sx = wide ? W * .13 : W * .17, sy = mix(C.vy - f * .25, C.vy - f * .015, ease.io(seg(p, 0, 1))), sr = Math.max(4, f * .022);
    g.globalCompositeOperation = 'lighter'; glow(g, sx, sy, f * 1.1, '255,206,150', .34 - .1 * k); glow(g, sx, sy, f * .3, '255,232,190', .5); g.globalCompositeOperation = 'source-over';
    g.fillStyle = css(mix3([255, 246, 222], [255, 196, 140], k), .97); g.beginPath(); g.arc(sx, sy, sr, 0, TAU); g.fill();
    g.drawImage(st.landA, 0, 0, W, H); if (k > .004) { g.globalAlpha = k; g.drawImage(st.landD, 0, 0, W, H); g.globalAlpha = 1; }
    // the water: the sun's long gleam and small glints (ambient)
    const cz = (CHN[0] + CHN[1]) / 2, cy = P(0, 0, cz)[1], wc = mix3([255, 240, 206], [255, 178, 128], k);
    g.globalCompositeOperation = 'lighter';
    glow(g, sx, cy, f * .14, `${wc[0] | 0},${wc[1] | 0},${wc[2] | 0}`, .35);
    for (const [x, ph, sp] of GLINT) { const a = .25 + .25 * Math.sin(T * sp * 2 + ph), [px, py] = P(x, 0, cz + Math.sin(ph) * .1); if (a > 0) { g.fillStyle = css(wc, a.toFixed(3)); g.fillRect(px - f * .012, py - .6, f * .024, 1.2); } }
    g.globalCompositeOperation = 'source-over';

    // ----- the prints: his across the worked soil (.425–.468), the boy's (.557–.585); a pair of each lit at the pull -----
    const r1 = track(RIDA, p), b1 = track(BOY, p), litP = seg(p, .725, .76) * (1 - .4 * seg(p, .82, .9)), thread = seg(p, .74, .78);
    const foot = (o, sc, a, gold) => { // one print: a pressed sole and heel, a light lip on the far side
      const ux = Math.cos(o.a), uz = Math.sin(o.a), px = -uz, pz = ux;
      const ell = (cx, cz2, L, w, dz2) => { g.beginPath(); for (let i = 0; i <= 14; i++) { const th = i / 14 * TAU, x = cx + ux * Math.cos(th) * L + px * Math.sin(th) * w, z = cz2 + uz * Math.cos(th) * L + pz * Math.sin(th) * w + dz2, [X, Y] = P(x, 0, z); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.closePath(); g.fill(); };
      const sole = [o.x + ux * .04 * sc, o.z + uz * .04 * sc], heel = [o.x - ux * .1 * sc, o.z - uz * .1 * sc];
      g.fillStyle = `rgba(255,222,180,${(.2 * a).toFixed(3)})`; ell(sole[0], sole[1], .1 * sc, .052 * sc, .025); ell(heel[0], heel[1], .048 * sc, .042 * sc, .025);
      g.fillStyle = gold > 0 ? `rgba(${mix(22, 246, gold) | 0},${mix(12, 204, gold) | 0},${mix(8, 120, gold) | 0},${(a * mix(.66, .95, gold)).toFixed(3)})` : `rgba(22,12,8,${(.66 * a).toFixed(3)})`;
      ell(sole[0], sole[1], .1 * sc, .052 * sc, 0); ell(heel[0], heel[1], .048 * sc, .042 * sc, 0);
    };
    const center = (pr, ii) => { const a = pr[ii[0]], b = pr[ii[1]]; return P((a.x + b.x) / 2, 0, (a.z + b.z) / 2); };
    if (litP > 0) { // the lit pairs glow under their marks
      g.globalCompositeOperation = 'lighter';
      for (const [pr, ii, sc] of [[PR_R, LIT_R, 1], [PR_B, LIT_B, .6]]) { if (pr[ii[1]].s > (pr === PR_R ? r1.s : b1.s)) continue; const [X, Y] = center(pr, ii), z = pr[ii[0]].z; glow(g, X, Y, f * .5 * sc / z, '255,206,120', .7 * litP); }
      g.globalCompositeOperation = 'source-over';
    }
    PR_R.forEach((o, i) => { if (o.s <= r1.s) foot(o, 1, 1, LIT_R.includes(i) ? litP : 0); });
    PR_B.forEach((o, i) => { if (o.s <= b1.s) foot(o, .58, 1, LIT_B.includes(i) ? litP : 0); });
    if (thread > 0 && litP > 0) { // a thread of light from his pair to the boy's (art)
      const [ax, ay] = center(PR_R, LIT_R), [bx, by] = center(PR_B, LIT_B), mxp = (ax + bx) / 2, myp = Math.min(ay, by) - f * .06;
      g.save(); g.setLineDash([2, 5]); g.strokeStyle = `rgba(243,210,130,${(.85 * litP).toFixed(3)})`; g.lineWidth = 1.4; g.beginPath();
      for (let i = 0; i <= 30 * thread; i++) { const u = i / 30, x = (1 - u) * (1 - u) * ax + 2 * u * (1 - u) * mxp + u * u * bx, y = (1 - u) * (1 - u) * ay + 2 * u * (1 - u) * myp + u * u * by; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke(); g.restore();
    }

    // ----- the people, far to near, each on a long shadow thrown toward us -----
    const rimA = .26 + .18 * k, rimC = `rgba(255,196,150,${rimA.toFixed(3)})`, amb = .62 - .2 * k, shadeA = .3 - .08 * k, dark = (c) => css(mix3(c, [12, 8, 10], k * .45));
    const sL = 1.2 + 1.5 * k; // the shadows lengthen as the sun goes down
    const clipGate = () => { const a = P(G0, GH, ZW), b = P(G1, 0, ZW); g.beginPath(); g.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.clip(); };
    const A = [];
    const shadow = (x, z, hm, w) => { const L2 = hm * sL; fillPoly(g, [P(x - w * .91, 0, z - w * .41), P(x + w * .91, 0, z + w * .41), P(x + .41 * L2 + w * .3, 0, z - .91 * L2), P(x + .41 * L2 - w * .3, 0, z - .91 * L2 - .12)], `rgba(28,14,16,${shadeA.toFixed(3)})`); };
    const add = (x, z, hm, w, draw) => A.push({ x, z, hm, w, draw });
    const px = (x, z, hm) => { const [X, Y] = P(x, 0, z); return [X, Y, f * hm / z]; };
    // the qafa: two men in brown with pale-brown turbans (art)
    const qa = [[Q1, [56, 36, 26], [150, 120, 86]], [Q2, [48, 32, 26], [134, 106, 76]]];
    qa.forEach(([K, col, tc], i) => {
      const o = track(K, p); if (p < K[0][0]) return;
      const turn = p >= .7, seat = p > .3 && p < .385 && i === 0, point = i === 0 && p > .722 && p < .835;
      let dir = o.dx < -.01 ? -1 : o.dx > .01 ? 1 : (turn ? 1 : p > .31 ? -1 : 1);
      if (turn && !o.mv) dir = 1;
      const pause = !o.mv && p > .6 && p < .7, up = point ? .55 * seg(p, .722, .74) * (1 - seg(p, .82, .835)) : seat ? .15 : 0;
      add(o.x, o.z, 1.72, .22, () => { const [X, Y, h] = px(o.x, o.z, 1.72); manM(g, X, Y, h, dir, { pose: o.mv ? 1 : 0, ph: T * 6 + i * 2, bow: pause ? .25 : 0, lamp: seat || point, up, tc: css(mix3(tc, [40, 24, 20], k * .4)), rx: -.018 * dir, ry: -.014 }, dark(col), rimC); });
    });
    // the family: they come in one by one and sit on the mat; the four named light in turn
    FAM.forEach((m, i) => {
      if (i === 0 && p >= .92) return; // 'Ali b. Ja'far has risen
      const K = FAMK[i]; if (p < K[0][0]) return;
      const o = track(K, p), seated = p >= K[2][0], nm = NAMED.find((n) => n[0] === i), lit = nm ? seg(p, nm[2], nm[2] + .012) * (1 - seg(p, .735, .755)) : 0;
      add(o.x, o.z + (seated ? .05 : 0), m.w ? 1.6 : 1.7, seated ? .3 : .2, () => {
        const [X, Y, h] = px(o.x, o.z, m.w ? 1.6 : 1.7);
        if (lit > 0) { g.globalCompositeOperation = 'lighter'; glow(g, X, Y - h * .34, h * .7, '255,210,140', .42 * lit); g.globalCompositeOperation = 'source-over'; }
        const rim = lit > 0 ? `rgba(255,214,150,${Math.max(rimA, .85 * lit).toFixed(3)})` : rimC, col = dark(m.c);
        if (m.w) woman(g, X, Y - (o.mv ? Math.abs(Math.sin(T * 6 + i)) * h * .01 : 0), h, col, rim, seated);
        else if (seated) {
          g.save(); g.translate(X, Y); g.scale(h, h);
          g.save(); g.translate(-.02, -.016); g.fillStyle = rim; g.fill(SIT); g.restore();
          g.fillStyle = col; g.fill(SIT); g.fillStyle = css(mix3(m.tc, [70, 50, 44], k * .35)); g.beginPath(); g.ellipse(0, -.585, .088, .05, 0, 0, TAU); g.fill();
          g.restore();
        } else { const dir = o.dx < 0 ? -1 : 1; manM(g, X, Y, h, dir, { pose: o.mv ? 1 : 0, ph: T * 6 + i * 1.3, tc: css(m.tc), rx: -.018 * dir, ry: -.014 }, col, rim); }
      });
    });
    // 'Ali b. Ja'far rises and comes to stand a step from the boy
    if (p >= .92) {
      const o = track(ALI, p), arrived = p >= ALI[1][0], dir = arrived ? 1 : -1;
      add(o.x, o.z, 1.7, .22, () => { const [X, Y, h] = px(o.x, o.z, 1.7); manM(g, X, Y, h, dir, { pose: o.mv ? 1 : 0, ph: T * 6, tc: 'rgba(226,220,208,.95)', rx: -.018 * dir, ry: -.014 }, dark(FAM[0].c), rimC); });
    }
    // the man who brings the boy (art)
    if (p >= GUIDE[0][0]) {
      const o = track(GUIDE, p), dir = o.dx < -.01 ? -1 : 1;
      add(o.x, o.z, 1.7, .22, () => { const [X, Y, h] = px(o.x, o.z, 1.7); manM(g, X, Y, h, dir, { pose: o.mv ? 1 : 0, ph: T * 6 + 4, tc: css(mix3([170, 156, 128], [60, 40, 34], k * .4)), rx: -.018 * dir, ry: -.014 }, dark([40, 32, 28]), rimC); });
    }
    // the boy (Holy.draw, child): a few years old, the report gives no age (art: his height)
    if (p >= BOY[0][0] && window.Holy) {
      add(b1.x, b1.z, 1.0, .14, () => { const [X, Y, h] = px(b1.x, b1.z, 1.0); Holy.draw(g, { who: 'jawad', child: true, pose: b1.mv ? 'walk' : 'stand', x: X, y: Y, h, t: T, phase: (T * 1.1) % 1, amb, glow: .5 + .2 * k }); });
    }
    // al-Rida in wool (Holy.draw, ridasuf), the spade across his neck; at the far palms the spade dips with p
    if (p >= RIDA[0][0] && window.Holy) {
      const working = p > RIDA[7][0] + .003 && p < RIDA[8][0], sahib = seg(p, .728, .745) * (1 - seg(p, .84, .86));
      add(r1.x, r1.z, 1.78, .24, () => {
        const [X, Y, h] = px(r1.x, r1.z, 1.78), wood = css(mix3([120, 84, 52], [70, 44, 30], k * .5)), iron = css(mix3([96, 92, 88], [56, 50, 52], k * .5));
        if (sahib > 0) { g.globalCompositeOperation = 'lighter'; glow(g, X, Y - h * .5, h * .8, '255,206,140', .3 * sahib); g.globalCompositeOperation = 'source-over'; }
        const o = { who: 'ridasuf', x: X, y: Y, h, t: T, phase: (T * .8) % 1, amb, glow: .45 + .25 * k + .3 * sahib };
        if (working) {
          const D = digGeo(X, Y, h, (p * 46) % 1);
          Holy.draw(g, { ...o, pose: 'stand', arms: D.hands.map(([hx, hy]) => [(hx - X) / h, (hy - Y) / h]) });
          spadeDig(g, h, D, wood, iron);
        } else if (p >= RIDA[10][0]) {
          spadeStand(g, X, Y, h, wood, iron);
          Holy.draw(g, { ...o, pose: 'stand', arms: [[.27, -.64]] });
        } else {
          spadeCarry(g, X, Y, h, wood, iron);
          Holy.draw(g, { ...o, pose: r1.mv ? 'walk' : 'stand', arms: [[-.2, -.79], [.19, -.825]] });
        }
      });
    }
    A.sort((a, b) => b.z - a.z);
    for (const a of A) { // shadows first, under everyone
      if (a.z > ZW) { g.save(); clipGate(); shadow(a.x, a.z, a.hm, a.w); g.restore(); } else shadow(a.x, a.z, a.hm, a.w);
    }
    for (const a of A) { if (a.z > ZW - .02) { g.save(); clipGate(); a.draw(); g.restore(); } else a.draw(); }

    // ----- the air: shafts of light from the sun, motes drifting in them (ambient) -----
    g.globalCompositeOperation = 'lighter';
    const rayA = .05 + .04 * k;
    for (const [u, w] of RAYS) {
      const ex = mix(-W * .1, W * .9, u), ey = H, wx = W * w;
      g.fillStyle = lin(g, sx, sy, ex, ey, [[0, `rgba(255,214,160,${(rayA * 1.4).toFixed(3)})`], [.6, `rgba(255,214,160,${(rayA * .5).toFixed(3)})`], [1, 'rgba(255,214,160,0)']]);
      g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex - wx, ey); g.lineTo(ex + wx, ey); g.closePath(); g.fill();
    }
    for (const m of MOTES) {
      const x = m.x + Math.sin(T * m.sp + m.ph) * .25, y = m.y + Math.sin(T * m.sp * .7 + m.ph * 2) * .18, [X, Y] = P(x, y, m.z), a = (.35 + .35 * Math.sin(T * 1.3 + m.ph)) * (1 - seg(x, -1, 4) * .6);
      if (a > 0) { g.fillStyle = `rgba(255,230,190,${a.toFixed(3)})`; g.fillRect(X, Y, m.r, m.r); }
    }
    g.globalCompositeOperation = 'source-over';
    g.drawImage(st.fg, 0, 0, W, H);

    // ----- the words: cut from the captions -----
    const fs = Math.max(12.5, Math.min(19, f * .022)), light = '235,233,228';
    const lab = (txt, x, y, size, a, col) => { g.font = `${size.toFixed(1)}px ${FONT.naskh}`; const hw = g.measureText(enTr(txt)).width / 2 + 6; label(g, txt, Math.max(hw, Math.min(W - hw, x)), y, size, a, col); }; // kept inside the frame
    const boyH = px(b1.x, b1.z, 1.0), ridH = px(r1.x, r1.z, 1.78); // the boy's words sit over the row's heads, not across them
    lab('ألحقوا هذا الغلام بأبيه', boyH[0], P(b1.x, 2.2, ZROW)[1], fs, seg(p, .575, .59) * (1 - seg(p, .607, .62)), light);
    NAMED.forEach(([i, txt, t0], n) => {
      const a = seg(p, t0, t0 + .012) * (1 - seg(p, .735, .755)); if (a <= 0) return;
      const en = window.EN?.on, X = P(SEATS[i], 0, ZROW)[0], top = P(SEATS[i], 1.02, ZROW)[1], ly = P(SEATS[i], 1.95, ZROW)[1] - (en ? (NAMED.length - 1 - n) * fs * 1.3 : !wide && n % 2 ? fs * 1.35 : 0); // English runs wider than a seat: one row per name, top to bottom as they are named
      g.strokeStyle = `rgba(243,217,143,${(.55 * a).toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.moveTo(X, ly + fs * .35); g.lineTo(X, top - 3); g.stroke();
      if (en) label(g, txt, X + 4, ly, fs, a, undefined, FONT.naskh, '', 'right'); else lab(txt, X, ly, fs, a); // English: each name ends at its own line, so no line crosses a name
    });
    lab('صاحب البستان', ridH[0], ridH[1] - ridH[2] * 1.1, fs * 1.05, seg(p, .728, .745) * (1 - seg(p, .835, .85)));
    const abuA = seg(p, .885, .905);
    if (abuA > 0) {
      const zx = (boyH[0] + ridH[0]) / 2, zy = ridH[1] - ridH[2] * 1.12;
      g.globalCompositeOperation = 'lighter'; glow(g, zx, zy - fs * .4, f * .16, '243,200,110', .2 * abuA); g.globalCompositeOperation = 'source-over';
      lab('هذا أبوه', zx, zy, fs * 1.3, abuA);
    }
    g.restore();
    // grain and a vignette
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; g.fillStyle = st.pat; g.fillRect(0, -oy, W, Hc); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const q = g.createRadialGradient(C.vx, C.vy, Math.min(W, H) * .3, C.vx, C.vy, Math.hypot(W, H) * .78);
    q.addColorStop(0, 'rgba(8,4,6,0)'); q.addColorStop(1, 'rgba(8,4,6,.42)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
