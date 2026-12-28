(() => {
// عند هذه يُخاف عليّ (al-Kafi 1:323 h1: 'Ali b. Ibrahim ← his father ← Isma'il b. Mihran, clean; the last caption is
// al-Kulayni's own words, al-Kafi 1:492, and al-Mufid's, al-Irshad 2:295). One place seen twice: the edge of Medina where
// the road leaves for the north (the last houses, the palms of a garden, the road across the harra to the mountains).
// The first going-out: he rides out, people about him; Isma'il comes up and asks; «فكرّ بوجهه إليّ ضاحكاً»: the mule
// wheels round to face him and the sky opens; «ليس الغيبة حيث ظننتَ في هذه السنة»; he rides off up the road and (art)
// the road brings him back. The second: «أُخرج به»: riders come down the road and wait (not his own; no weapon is
// drawn); he comes out among them, Isma'il again, the turn, «عند هذه يُخاف عليّ»; they take him up the road, and the road
// stays empty into the night.
// A pinhole camera in metres (x across, z away, y up), the set painted once per size in two lights (morning, dusk) and
// crossfaded by p. al-Jawad only by Holy.draw (who 'jawad', a grown youth, mounted on a mule both times: the mount is
// art); holy.js has no head turn, so «فكرّ بوجهه» and «التفت» are the mount wheeling round (the figure narrows and
// opens the other way). Everyone else faceless (S.shayba.F manM; riderM below, copied from rida-life hisn.js). His son
// 'Ali is not drawn; the laugh, the tears and the beard are in the captions only.
//   -.04–.07  he rides out of the street to the edge of the road, the people about him (6, art)
//   .065–.115 Isma'il steps out to him («إسماعيل بن مهران» .085–.14); «فإلى من الأمر بعدك؟» over him (.14–.215)
//   .205–.245 the mule wheels round to face Isma'il; the clouds part and the light opens (.215–.26, eases off .3–.44)
//   .245–.325 «ليس الغيبة حيث ظننتَ في هذه السنة» over him; .31–.345 he wheels back; .345–.45 he rides off up the road
//   .44–.53   the people go back into the town; the day turns to afternoon; .465–.535 he rides back down the road and in
//   .54–.62   Isma'il goes in; the light falls to a heavy dusk; five riders come down the road (.555–.656) and wheel round
//   .64–.69   he comes out of the street among them; .675–.715 Isma'il comes out to him; «فإلى من هذا الأمر من بعدك؟» (.7–.75)
//   .745–.775 the turn; «عند هذه يُخاف عليّ» over him (.775–.85); .835–.86 he wheels back
//   .86–.95   the riders take him up the road; .88–1 night, the road empty, the dust settling far up it; Isma'il
//             crosses to the corner of the garden wall (.9–.955) and stands alone looking up the road
//   reduced motion (data-rest .8): dusk, the riders round him, the mule turned to Isma'il, «عند هذه يُخاف عليّ» over him
// Invented: the town's edge, its houses, windows and lamps, the garden and its palms, the road, the harra, the acacias
// and the mountains; the hour each time; the mule; the six people and their places; his return up the road; the
// clouds parting; the riders, their number (5), horses and places, their way in by the road; the dust. Canvas words:
// the name «إسماعيل بن مهران» and words cut from the captions, nothing else. No city wall is drawn: Medina had none yet.
// Also art: the lamp by the first house's door, Isma'il's way out of and back into the street, his walk at the end.
const R = rng(323);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mx = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const bell = (p, a, b) => Math.sin(Math.PI * seg(p, a, b));
const turn = (p, a, b, f0, f1) => mix(f0, f1, (1 - Math.cos(Math.PI * seg(p, a, b))) / 2); // the mount wheeling round
const lerp2 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];

// ---------- the road (metres); s = metres along it from the mouth of the street, out to the north ----------
const CTRL = [[3.6, 15], [3.5, 12.5], [3.5, 10.5], [3.0, 9.0], [1.6, 8.2], [-0.4, 8.6], [-2.2, 10.5], [-3.0, 14], [-3.6, 20], [-3.0, 28], [-4.2, 40], [-6, 60], [-6.5, 90], [-4, 150], [-3, 300], [-2.6, 700]];
const RP = [], RS = [], NSEG = 16;
for (let i = 0; i < CTRL.length - 1; i++) for (let j = 0; j < NSEG; j++) {
  const t = j / NSEG, t2 = t * t, t3 = t2 * t, a = CTRL[Math.max(0, i - 1)], b = CTRL[i], c = CTRL[i + 1], d = CTRL[Math.min(CTRL.length - 1, i + 2)];
  const f = (k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3);
  RP.push([f(0), f(1)]);
}
RP.push(CTRL[CTRL.length - 1]);
RS.push(0);
for (let i = 1; i < RP.length; i++) RS.push(RS[i - 1] + Math.hypot(RP[i][0] - RP[i - 1][0], RP[i][1] - RP[i - 1][1]));
{ const s0 = RS[2 * NSEG]; for (let i = 0; i < RS.length; i++) RS[i] -= s0; }
const SH = RS[4 * NSEG]; // the halt: where he stops at the edge of the road
function road(s) {
  let lo = 0, hi = RS.length - 1;
  s = Math.max(RS[0], Math.min(RS[hi], s));
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (RS[m] <= s) lo = m; else hi = m; }
  const a = RP[lo], b = RP[hi], k = (s - RS[lo]) / ((RS[hi] - RS[lo]) || 1), dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
  return { x: a[0] + dx * k, z: a[1] + dz * k, tx: dx / l, tz: dz / l };
}
const at = (s, lat) => { const r = road(s); return [r.x - r.tz * lat, r.z + r.tx * lat]; }; // lat > 0: our side of the road

// ---------- the camera; phones keep the road in the lower part, under the captions ----------
function cam(W, H) {
  const wide = W > 640, F = wide ? Math.min(W * .58, H * .92) : Math.min(W * 1.15, H * .55);
  const hy = wide ? H * .48 : H * .6, py = wide ? H * .84 : H * .865;
  return { wide, F, hy, CH: (py - hy) * 8 / F, cx: wide ? W * .3 : W * .36 };
}
const P = (c, x, z, y = 0) => { const k = c.F / Math.max(.5, z); return [c.cx + x * k, c.hy + (c.CH - y) * k, k]; };

// ---------- the set (art) ----------
const DAY = {
  fog: [222, 208, 190], fogD: 260, mtn: [164, 122, 112], mtn2: [140, 102, 86], harra: [84, 68, 64], sandF: [214, 188, 150], sandN: [188, 148, 104],
  road: [234, 210, 170], rut: [184, 150, 108], stone: [88, 70, 60], lit: [255, 236, 200], side: 1,
  wallF: [204, 160, 116], wallW: [150, 110, 84], wallT: [232, 196, 150], dark: [56, 38, 32], lamp: null,
  trunk: [106, 80, 56], frond: [80, 104, 58], frond2: [112, 132, 70], acacia: [96, 100, 62],
};
const DUSK = {
  fog: [92, 58, 70], fogD: 150, mtn: [56, 36, 54], mtn2: [44, 28, 42], harra: [26, 18, 26], sandF: [96, 62, 66], sandN: [66, 42, 46],
  road: [120, 84, 80], rut: [80, 54, 56], stone: [30, 20, 26], lit: [190, 110, 96], side: -1,
  wallF: [74, 48, 52], wallW: [104, 64, 62], wallT: [126, 80, 74], dark: [16, 10, 14], lamp: [255, 196, 120],
  trunk: [36, 24, 28], frond: [30, 32, 30], frond2: [42, 40, 34], acacia: [32, 30, 28],
};
// houses [x0, x1, z0, z1, height]: the last houses of the town, right of the road; the street runs between the first two
const HOUSES = [[0.2, 2.6, 10.5, 15, 4.4], [4.4, 8.6, 10.6, 16.5, 6.2], [8.6, 13.5, 11.2, 17, 4.6], [13.5, 19, 10.8, 16, 5.4], [19, 27, 11.5, 18, 4.4],
  [2.2, 6.2, 22, 27, 6.4], [6.4, 10.4, 18.5, 23, 7.2], [10.4, 15.5, 19, 25, 5.6], [15.5, 23, 18.5, 24, 7], [23, 32, 20, 26, 5.2], [1.0, 4.0, 31, 36, 5.6], [5, 12, 34, 40, 6.4]]
  .map(([x0, x1, z0, z1, h], i) => {
    const win = [];
    for (let x = x0 + .9; x < x1 - .6; x += 1.5 + R() * .8) { if (h > 5.5) win.push([x, h - 1.3, R() > .4]); if (R() > .55) win.push([x + .3, 2.3, R() > .5]); }
    return { x0, x1, z0, z1, h, win, door: i === 0 ? 1.2 : i !== 1 && R() > .3 ? x0 + (x1 - x0) * (.25 + R() * .5) : null };
  });
// a lamp by the first house's door, lit at dusk (art)
const LAMP = [.5, 10.4, 2.35];
const PALMS = []; // [x, z, height, lean, seed]
for (let i = 0; i < 15; i++) { const z = 15.5 + R() * 20, wx = .2 - 1.4 * (z - 10.5) / 19.5; PALMS.push([wx + .7 + R() * 3, z, 7 + R() * 4, (R() - .5) * 1.4, R()]); } // the garden
for (let i = 0; i < 9; i++) PALMS.push([6 + R() * 16, 26 + R() * 18, 8 + R() * 4, (R() - .5) * 1.6, R()]); // within the town
for (let i = 0; i < 11; i++) PALMS.push([-9.5 - R() * 9, 17 + R() * 45, 6.5 + R() * 4, (R() - .5) * 1.6, R()]); // a grove left of the road
const ACACIA = [[-13, 24, 3.2], [-22, 37, 3.6], [-8.5, 64, 3.4], [-30, 88, 4]];
const HARRA = [[-34, 74, 24, 30, 1], [-64, 150, 42, 52, 2], [30, 130, 30, 40, 3], [-16, 50, 5.5, 7, 4], [-22, 120, 14, 18, 5]];
const STONES = [];
for (let i = 0; i < 220 && STONES.length < 150; i++) {
  const x = -22 + R() * 36, z = 5.4 + R() * R() * 50, sz = .1 + R() * .32;
  let near = 99; for (let j = 0; j < RP.length; j += 2) near = Math.min(near, Math.hypot(RP[j][0] - x, RP[j][1] - z));
  if (near > 2.3 && !(x > -.2 && z > 10) && !(x > 3 && z > 8.8)) STONES.push([x, z, sz]);
}
const STARS = Array.from({ length: 150 }, () => ({ x: R(), y: Math.pow(R(), 1.25), r: .4 + R(), a: .2 + R() * .5, sp: .5 + R(), ph: R() * TAU }));
const CLOUDS = [[.08, .5, .3], [.36, .32, .36], [.62, .58, .26], [.86, .3, .32], [-.1, .2, .28], [.5, .78, .22]]; // [u, height, size]
const BANDS = [[.1, .36, .9], [.55, .2, .8], [.3, .62, .7], [.8, .5, .75]];

function leaf(q, x0, y0, x1, y1, x2, y2, w, col) {
  const A = [], B = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8, u = 1 - t, x = u * u * x0 + 2 * u * t * x1 + t * t * x2, y = u * u * y0 + 2 * u * t * y1 + t * t * y2;
    const dx = 2 * u * (x1 - x0) + 2 * t * (x2 - x1), dy = 2 * u * (y1 - y0) + 2 * t * (y2 - y1), l = Math.hypot(dx, dy) || 1, ww = w * Math.sin(Math.PI * (.06 + t * .9));
    A.push([x - dy / l * ww, y + dx / l * ww]); B.push([x + dy / l * ww, y - dx / l * ww]);
  }
  q.beginPath(); A.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); for (let i = B.length - 1; i >= 0; i--) q.lineTo(B[i][0], B[i][1]);
  q.closePath(); q.fillStyle = col; q.fill();
}
// a date palm: a curved ringed trunk and a crown of drooping fronds; sway (ambient) only for the near one
function palm(q, c, [X, Z, hgt, lean, sd], L, fog, sway = 0) {
  const r = rng(Math.floor(sd * 1e6) + 7), [bx, by, k] = P(c, X, Z), [tx, ty] = P(c, X + lean + sway * .25, Z, hgt);
  const tr = fog(L.trunk, Z), w0 = Math.max(.6, .22 * k), w1 = Math.max(.5, .14 * k), qx = (bx + tx) / 2 + lean * k * .3, qy = (by + ty) / 2;
  q.fillStyle = css(tr); q.beginPath(); q.moveTo(bx - w0, by); q.quadraticCurveTo(qx - (w0 + w1) / 2, qy, tx - w1, ty); q.lineTo(tx + w1, ty); q.quadraticCurveTo(qx + (w0 + w1) / 2, qy, bx + w0, by); q.closePath(); q.fill();
  if (k > 10) {
    q.strokeStyle = css(mx(tr, [0, 0, 0], .35), .55); q.lineWidth = Math.max(.6, k * .025);
    for (let i = 1; i < 14; i++) { const t = i / 14, u = 1 - t, x = u * u * bx + 2 * u * t * qx + t * t * tx, y = u * u * by + 2 * u * t * qy + t * t * ty, w = mix(w0, w1, t); q.beginPath(); q.moveTo(x - w, y + w * .2); q.lineTo(x + w, y - w * .2); q.stroke(); }
  }
  const fl = [fog(L.frond, Z), fog(L.frond2, Z)], n = 14;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / (n - 1) - .5) * Math.PI * 1.85 + (r() - .5) * .3 + sway * .12 * Math.sin(i), len = (2.3 + r() * 1.2) * k, ca = Math.cos(a), sa = Math.sin(a);
    leaf(q, tx, ty, tx + ca * len * .55, ty + sa * len * .55 - len * .14, tx + ca * len, ty + sa * len * .45 + len * (.22 + .4 * (1 - Math.abs(sa))), len * .08, css(fl[i % 2]));
  }
}
function acacia(q, c, [X, Z, hgt], L, fog) {
  const [bx, by, k] = P(c, X, Z), col = css(fog(L.acacia, Z)), tr = css(fog(L.trunk, Z));
  q.strokeStyle = tr; q.lineWidth = Math.max(1, k * .14); q.lineCap = 'round';
  q.beginPath(); q.moveTo(bx, by); q.lineTo(bx - k * .2, by - k * hgt * .55); q.lineTo(bx - k * 1.1, by - k * hgt * .85); q.moveTo(bx - k * .2, by - k * hgt * .55); q.lineTo(bx + k * .9, by - k * hgt * .88); q.stroke();
  q.fillStyle = col;
  [[-1.1, .9, 1.6], [.8, .92, 1.5], [-.1, 1, 2.2]].forEach(([dx, dy, w]) => { q.beginPath(); q.ellipse(bx + dx * k, by - k * hgt * dy, w * k, .42 * k, 0, 0, TAU); q.fill(); });
}

function paintSet(W, H, d, c, L) {
  const cv = mk(W * d, H * d), q = cv.getContext('2d'); q.setTransform(d, 0, 0, d, 0, 0); q.lineJoin = 'round';
  const fog = (col, z) => mx(col, L.fog, Math.min(.86, 1 - Math.exp(-z / L.fogD))), { hy, F, cx } = c;
  const bump = (u, m, w) => { const v = 1 - ((u - m) / w) ** 2; return v > 0 ? v ** 1.4 : 0; };
  const ridge = (fn, col, top) => {
    q.beginPath(); q.moveTo(0, hy + 2); for (let x = 0; x <= W + 4; x += 3) q.lineTo(x, hy - F * fn((x - cx) / F)); q.lineTo(W + 4, hy + 2); q.closePath();
    const gr = q.createLinearGradient(0, hy - F * top, 0, hy); gr.addColorStop(0, css(col)); gr.addColorStop(1, css(mx(col, L.fog, .5))); q.fillStyle = gr; q.fill();
  };
  // the mountains to the north (a long massif left of the road) and the low hills nearer
  ridge((u) => .018 + .009 * Math.sin(u * 9.3 + 1.1) + .006 * Math.sin(u * 23 + .4) + .003 * Math.sin(u * 61 + 2) + bump(u, -.2, .42) * (.05 + .01 * Math.sin(u * 47)), fog(L.mtn, 650), .08);
  ridge((u) => .005 + .004 * Math.sin(u * 14 + 3) + .003 * Math.sin(u * 41) + bump(u, .75, .5) * .022 + bump(u, -1.05, .4) * .015, fog(L.mtn2, 260), .035);
  let gr = q.createLinearGradient(0, hy, 0, H);
  gr.addColorStop(0, css(fog(L.sandF, 600))); gr.addColorStop(.1, css(fog(L.sandF, 80))); gr.addColorStop(.45, css(L.sandF)); gr.addColorStop(1, css(L.sandN));
  q.fillStyle = gr; q.fillRect(0, hy, W, H - hy);
  // the harra: black lava fields, and the stones of it scattered near
  for (const [hx, hz, rx, rz, sd] of HARRA) {
    const r = rng(sd * 97); q.beginPath();
    for (let i = 0; i < 30; i++) { const a = i / 30 * TAU, kk = .74 + .36 * r(), [x, y] = P(c, hx + Math.cos(a) * rx * kk, Math.max(3, hz + Math.sin(a) * rz * kk)); i ? q.lineTo(x, y) : q.moveTo(x, y); }
    q.closePath(); q.fillStyle = css(fog(L.harra, hz)); q.fill();
  }
  gr = q.createLinearGradient(0, hy - F * .05, 0, hy + F * .035); gr.addColorStop(0, css(L.fog, 0)); gr.addColorStop(.6, css(L.fog, .55)); gr.addColorStop(1, css(L.fog, 0));
  q.fillStyle = gr; q.fillRect(0, hy - F * .05, W, F * .085);
  // the road: a worn verge, the beaten track, two ruts
  const rib = (hw) => {
    const A = [], B = [];
    for (let i = 1; i < RP.length - 1; i++) {
      if (RS[i] < -4.6) continue;
      const [x, z] = RP[i], dx = RP[i + 1][0] - RP[i - 1][0], dz = RP[i + 1][1] - RP[i - 1][1], l = Math.hypot(dx, dz) || 1;
      A.push(P(c, x - dz / l * hw, z + dx / l * hw)); B.push(P(c, x + dz / l * hw, z - dx / l * hw));
    }
    q.beginPath(); A.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); for (let i = B.length - 1; i >= 0; i--) q.lineTo(B[i][0], B[i][1]); q.closePath();
  };
  rib(2.6); q.fillStyle = css(mx(L.sandF, L.road, .3), .3); q.fill(); rib(2.1); q.fillStyle = css(mx(L.sandF, L.road, .55), .45); q.fill();
  gr = q.createLinearGradient(0, hy, 0, H); gr.addColorStop(0, css(fog(L.road, 500))); gr.addColorStop(.12, css(fog(L.road, 60))); gr.addColorStop(1, css(L.road));
  rib(1.7); q.fillStyle = gr; q.fill();
  q.lineCap = 'round';
  for (const lat of [-.6, .6]) for (let i = 1; i < RP.length - 1; i++) {
    if (RS[i] < 7 || RP[i][1] > 260) continue;
    const a = at(RS[i], lat), b = at(RS[i + 1], lat), [x0, y0, k] = P(c, a[0], a[1]), [x1, y1] = P(c, b[0], b[1]);
    q.strokeStyle = css(fog(L.rut, a[1]), .42 * seg(RS[i], 7, 12)); q.lineWidth = Math.max(.5, k * .1); q.beginPath(); q.moveTo(x0, y0); q.lineTo(x1, y1); q.stroke();
  }
  // the street's floor in shade
  q.beginPath(); [[2.6, 10.5], [4.4, 10.6], [4.4, 22], [2.2, 22]].forEach(([x, z], i) => { const [sx, sy] = P(c, x, z); i ? q.lineTo(sx, sy) : q.moveTo(sx, sy); });
  q.closePath(); q.fillStyle = css(L.dark, .5); q.fill();
  for (const [x, z, s] of STONES) {
    const [sx, sy, k] = P(c, x, z); if (sy > H + 6 || sx < -30 || sx > W + 30) continue;
    const col = fog(L.stone, z); q.fillStyle = css(col); q.beginPath(); q.ellipse(sx, sy - s * k * .2, s * k, s * k * .48, 0, 0, TAU); q.fill();
    if (k > 22) { q.fillStyle = css(mx(col, L.lit, .3)); q.beginPath(); q.ellipse(sx + s * k * L.side * .25, sy - s * k * .42, s * k * .5, s * k * .2, 0, 0, TAU); q.fill(); }
  }
  // the upright things, far to near: houses, palms, acacias, the garden wall
  const face = (pts, top, bot) => {
    q.beginPath(); let y0 = 1e9, y1 = -1e9;
    pts.forEach(([x, z, y], i) => { const [sx, sy] = P(c, x, z, y); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); i ? q.lineTo(sx, sy) : q.moveTo(sx, sy); });
    q.closePath(); const g2 = q.createLinearGradient(0, y0, 0, y1); g2.addColorStop(0, css(top)); g2.addColorStop(1, css(bot)); q.fillStyle = g2; q.fill();
  };
  const house = ({ x0, x1, z0, z1, h, win, door }) => {
    const F0 = fog(L.wallF, z0), Wc = fog(L.wallW, z0), [, , k] = P(c, 0, z0);
    if (x0 > 0) face([[x0, z0, 0], [x0, z1, 0], [x0, z1, h], [x0, z0, h]], Wc, mx(Wc, L.dark, .25));
    face([[x0, z0, 0], [x1, z0, 0], [x1, z0, h], [x0, z0, h]], mx(F0, L.wallT, .25), mx(F0, L.dark, .18));
    face([[x0, z0, h - .26], [x1, z0, h - .26], [x1, z0, h], [x0, z0, h]], fog(L.wallT, z0), fog(L.wallT, z0));
    if (k > 30) { q.strokeStyle = css(L.dark, .07); q.lineWidth = 1; for (let y = .5; y < h - .4; y += .45) { const [ax, ay] = P(c, x0, z0, y), [bx] = P(c, x1, z0, y); q.beginPath(); q.moveTo(ax, ay); q.lineTo(bx, ay); q.stroke(); } }
    q.fillStyle = css(fog(L.dark, z0), .85);
    for (let x = x0 + .35; x < x1 - .15; x += .7) { const [sx, sy] = P(c, x, z0, h - .52); q.fillRect(sx - k * .055, sy - k * .055, k * .11, k * .11); }
    for (const [wx, wy, lit] of win) { const [sx, sy] = P(c, wx, z0, wy); q.fillStyle = css(lit && L.lamp ? mx(L.lamp, L.fog, Math.min(.5, z0 / 80)) : fog(L.dark, z0)); q.fillRect(sx - k * .24, sy - k * .62, k * .48, k * .62); }
    if (door != null) { const [sx, sy] = P(c, door, z0, 0); q.fillStyle = css(fog(L.dark, z0)); q.beginPath(); q.moveTo(sx - k * .5, sy); q.lineTo(sx - k * .5, sy - k * 1.65); q.arc(sx, sy - k * 1.65, k * .5, Math.PI, 0); q.lineTo(sx + k * .5, sy); q.closePath(); q.fill(); }
    const [ax, ay] = P(c, x0, z0), [bx] = P(c, x1, z0), g3 = q.createLinearGradient(0, ay - k * .5, 0, ay + k * .25); // the shade at the wall's foot
    g3.addColorStop(0, css(L.dark, 0)); g3.addColorStop(.7, css(L.dark, .22)); g3.addColorStop(1, css(L.dark, 0)); q.fillStyle = g3; q.fillRect(ax, ay - k * .5, bx - ax, k * .75);
  };
  const V = HOUSES.map((h) => [h.z0, () => house(h)]);
  PALMS.forEach((pm) => V.push([pm[1], () => palm(q, c, pm, L, fog)]));
  ACACIA.forEach((a) => V.push([a[1], () => acacia(q, c, a, L, fog)]));
  V.push([10.56, () => { // the garden wall, running back from the corner of the first house
    const Wc = fog(L.wallW, 14);
    face([[.2, 10.5, 0], [-1.2, 30, 0], [-1.2, 30, 2.1], [.2, 10.5, 2.1]], Wc, mx(Wc, L.dark, .2));
    face([[.2, 10.5, 1.95], [-1.2, 30, 1.95], [-1.2, 30, 2.1], [.2, 10.5, 2.1]], fog(L.wallT, 14), fog(L.wallT, 14));
  }]);
  V.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  // a fine grain over everything painted, so the mud and the sand read as surfaces
  q.save(); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = .05; q.fillStyle = q.createPattern(grainTile(), 'repeat'); q.fillRect(0, 0, W, H); q.restore();
  return cv;
}
// a long low band of dusk cloud: a red underside left by the sun gone down, the dark body over it
function band(w, h, seed) {
  const cv = mk(w, h), q = cv.getContext('2d'), r = rng(seed), L = Array.from({ length: 34 }, () => [w * (.06 + .88 * r()), h * (.38 + .24 * r()), w * (.05 + .11 * r()), .16 + .12 * r()]);
  const pass = (col, a, dy, sy) => { for (const [x, y, rx, k] of L) { q.save(); q.translate(x, y + dy * h); q.scale(1, k * sy); const gr = q.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, css(col, a)); gr.addColorStop(.6, css(col, a * .55)); gr.addColorStop(1, css(col, 0)); q.fillStyle = gr; q.fillRect(-rx, -rx, rx * 2, rx * 2); q.restore(); } };
  pass([178, 82, 72], .55, .14, .9); pass([46, 30, 48], .8, 0, 1);
  return cv;
}
// a soft cloud, lit on top; made once per size
function cloud(w, h, seed, lit, shade, under) {
  const cv = mk(w, h), q = cv.getContext('2d'), r = rng(seed), base = h * .74;
  const L = Array.from({ length: 26 }, () => { const u = .1 + .8 * r(), hump = Math.sin(Math.PI * u), rd = h * (.13 + .19 * r()) * (.5 + .5 * hump); return [u * w, base - rd * (.25 + .85 * r() * hump), rd]; });
  const pass = (col, dy, sc, a) => { for (const [x, y, rd] of L) { const yy = y + rd * dy, r2 = rd * sc, gr = q.createRadialGradient(x, yy, 0, x, yy, r2); gr.addColorStop(0, css(col, a)); gr.addColorStop(.7, css(col, a * .5)); gr.addColorStop(1, css(col, 0)); q.fillStyle = gr; q.fillRect(x - r2, yy - r2, r2 * 2, r2 * 2); } };
  pass(shade, under ? -.1 : .12, 1, .85); pass(lit, under ? .3 : -.24, .78, .8);
  q.globalCompositeOperation = 'destination-out'; const gb = q.createLinearGradient(0, base - h * .06, 0, base + h * .16); gb.addColorStop(0, 'rgba(0,0,0,0)'); gb.addColorStop(1, 'rgba(0,0,0,1)');
  q.fillStyle = gb; q.fillRect(0, base - h * .06, w, h);
  return cv;
}

// ---------- riders: riderM from rida-life hisn.js, with the shapes it needs (S.shayba.F does not export them) ----------
const SHOULDERS = [[-.17, -.7], [-.165, -.79], [-.12, -.845], [-.04, -.865], [.07, -.865], [.13, -.84], [.165, -.79], [.17, -.7], [.13, -.66], [-.13, -.66]];
const turbanOf = (g) => { g.beginPath(); g.ellipse(.022, -.962, .09, .05, -.06, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.03, -.997, .062, .034, -.06, 0, TAU); g.fill(); };
const clothOf = (g) => {
  g.strokeStyle = 'rgba(160,134,98,.6)'; g.lineWidth = .011; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-.058, -.95); g.quadraticCurveTo(.02, -.99, .105, -.965); g.moveTo(-.05, -.928); g.quadraticCurveTo(.03, -.955, .108, -.94); g.stroke();
};
function riderM(g, Fk, x, y, s, col, dir, T, walk, rim) {
  const { beast, limb, blob } = Fk;
  beast(g, x, y, s, col, dir, T, walk, true);
  const h = s * 1.15;
  g.save(); g.translate(x + s * .04 * dir, y - s * .86 + .48 * h); g.scale(h * dir, h);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); limb(g, [[0, -.46], [.07, -.32], [.04, -.16]], [.055, .045, .035]); g.fill();
    g.beginPath(); blob(g, [[-.15, -.44], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.44]]); g.fill();
    g.beginPath(); blob(g, SHOULDERS); g.fill();
    g.beginPath(); g.arc(.02, -.92, .068, 0, TAU); g.fill();
    g.beginPath(); blob(g, [[-.02, -.98], [-.1, -.9], [-.1, -.78], [-.04, -.82], [0, -.89]]); g.fill();
    turbanOf(g);
    g.restore();
  };
  if (rim) shape(rim, -.02, -.012);
  shape(col, 0, 0);
  clothOf(g);
  g.restore();
}

// ---------- who is where, from p ----------
// facing on the road: -1 left … +1 right, from the road's direction on screen; a rider is never thinner than .62 while
// travelling (al-Jawad takes only its sign: he rides in full profile, and narrows only in the two turns)
function face(c, s, dir) {
  const a = road(s - .4), b = road(s + .4), [x0, y0] = P(c, a.x, a.z), [x1, y1] = P(c, b.x, b.z), dx = (x1 - x0) * dir, l = Math.hypot(dx, y1 - y0) || 1, f = dx / l;
  return Math.sign(f || -1) * Math.max(.62, Math.abs(f));
}
const SFAR = 34, fadeFar = (s) => 1 - seg(s, 24, SFAR);
// al-Jawad: s on the road, facing f, alpha a, mv for the dust; null when he is not on the road
function jaw(c, p) {
  if (p < .07) { const s = mix(.3, SH, ease.io(seg(p, -.04, .07))); return { s, f: Math.sign(face(c, s, 1)), a: 1, mv: bell(p, -.04, .07) }; }
  if (p < .345) return { s: SH, f: p < .205 ? -1 : p < .31 ? turn(p, .205, .245, -1, 1) : turn(p, .31, .345, 1, -1), a: 1, mv: 0 };
  if (p < .45) { const s = mix(SH, SFAR, ease.io(seg(p, .345, .45))); return { s, f: Math.sign(face(c, s, 1)), a: fadeFar(s), mv: bell(p, .345, .45) }; }
  if (p < .465) return null;
  if (p < .535) { const s = mix(30, -.4, ease.io(seg(p, .465, .535))); return { s, f: Math.sign(face(c, s, -1)), a: seg(s, 30, 26) * seg(s, -.4, .8), mv: bell(p, .465, .535) }; }
  if (p < .64) return null;
  if (p < .69) { const s = mix(-.6, SH, ease.io(seg(p, .64, .69))); return { s, f: Math.sign(face(c, s, 1)), a: seg(s, -.6, .5), mv: bell(p, .64, .69) }; }
  if (p < .86) return { s: SH, f: p < .745 ? -1 : p < .835 ? turn(p, .745, .775, -1, 1) : turn(p, .835, .86, 1, -1), a: 1, mv: 0 };
  const s = SH + depart(p);
  return s < SFAR ? { s, f: Math.sign(face(c, s, 1)), a: fadeFar(s), mv: bell(p, .86, .95) } : null;
}
const depart = (p) => mix(0, 31, ease.io(seg(p, .86, .95)));
// the riders who take him (art: five, their places about him), the farthest-ahead first down the road
const SLOTS = [[SH + 4.0, -1.4], [SH + 2.6, .3], [SH + 1.5, 1.7], [SH + 1.2, -2.0], [SH - 1.8, -1.5]];
function rider(c, p, i) {
  const [s0, lat0] = SLOTS[i];
  if (p < .555) return null;
  if (p < .86) {
    const k = ease.io(seg(p, .555 + i * .009, .62 + i * .009)), s = s0 + (1 - k) * SFAR, lat = lat0 * (1 - seg(s - s0, 1.5, 9));
    const f = k < 1 ? face(c, s, -1) : turn(p, .66 + i * .006, .69 + i * .006, face(c, s0, -1), -1);
    return { s, lat, f, a: fadeFar(s), mv: bell(p, .555 + i * .009, .62 + i * .009) };
  }
  const D = depart(p), s = s0 + D;
  return s < SFAR ? { s, lat: lat0 * (1 - .7 * seg(D, 3, 16)), f: face(c, s, 1), a: fadeFar(s), mv: bell(p, .86, .95) } : null;
}
// Isma'il b. Mihran: [x, z], facing, alpha, walking
const ISM = at(SH - 1.2, 1.1), ISM0 = [2.4, 10.3], MOUTH = [3.5, 10.9], ISM2 = [-.5, 10.7]; // ISM2: by the garden wall's corner, off the road
function ism(p) {
  if (p < .54) { const k = ease.io(seg(p, .065, .115)); return { xz: lerp2(ISM0, ISM, k), a: 1, walk: k > 0 && k < 1, dir: k > 0 && k < 1 ? 1 : 0 }; }
  if (p < .675) { const k = ease.io(seg(p, .54, .565)); return { xz: lerp2(ISM, MOUTH, k), a: 1 - seg(k, .65, 1), walk: k > 0 && k < 1, dir: 1 }; }
  if (p < .9) { const k = ease.io(seg(p, .675, .715)); return { xz: lerp2(MOUTH, ISM, k), a: seg(k, 0, .35), walk: k > 0 && k < 1, dir: k < 1 ? -1 : 0 }; }
  const k = ease.io(seg(p, .9, .955)); return { xz: lerp2(ISM, ISM2, k), a: 1, walk: k > 0 && k < 1, dir: -1 };
}
// the people about him at the first going-out (art: six, their places and cloaks); they go back in by the street
const CROWD = [[0.0, 10.35], [0.9, 10.3], [1.9, 10.3], [5.2, 9.9], [-1.7, 7.2], [-3.2, 8.0]];
const CCOL = [[98, 74, 58], [74, 66, 78], [110, 86, 62], [66, 64, 72], [90, 68, 54], [82, 76, 62]];
function crowd(p, i) {
  if (p > .53 + i * .012) return null;
  const k = ease.io(seg(p, .44 + i * .012, .49 + i * .012)), xz = lerp2(CROWD[i], MOUTH, k);
  return { xz, a: 1 - seg(k, .65, 1), walk: k > 0 && k < 1, dist: k * Math.hypot(MOUTH[0] - CROWD[i][0], MOUTH[1] - CROWD[i][1]) };
}

// ---------- the frame ----------
const SKY = { // top, middle, horizon
  morn: [[92, 140, 190], [164, 194, 218], [238, 226, 206]],
  open: [[118, 170, 216], [200, 224, 238], [255, 242, 218]],
  noon: [[86, 122, 168], [176, 176, 186], [246, 206, 162]],
  dusk: [[22, 18, 34], [70, 40, 62], [170, 86, 78]],
  night: [[5, 6, 14], [12, 12, 26], [30, 20, 34]],
};
const NEAR = [-3.0, 6.0, 7.6, .5, .37]; // a palm close on the left (desktop): it frames the road
S.kharja = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    el.classList.toggle('en-gl', !!window.EN?.on && p >= .95); // English runs about twice the Arabic: the last panel shows its words, then its gloss alone (kharja.css)
    const Fk = window.SCENES.shayba && window.SCENES.shayba.F; if (!Fk || !window.Holy) return;
    const { manM, glow, label, stars } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H, T = reduced && t === 0 ? 1.3 : t; // a still page: the road keeps one screen at the stage's foot
    const c = cam(W, H), { hy, F, wide } = c, key = `${W}|${H}|${d}`;
    if (st.key !== key) {
      st.key = key; st.day = paintSet(W, H, d, c, DAY); st.dusk = paintSet(W, H, d, c, DUSK);
      const cw = Math.max(W, 700) * d;
      st.cl = CLOUDS.map(([, , sz], i) => cloud(cw * sz, cw * sz * .34, 11 + i, [255, 250, 242], [190, 196, 212], false));
      st.bd = BANDS.map(([, , sz], i) => band(cw * sz, cw * sz * .1, 41 + i));
    }
    // the light: morning, the sky opening at his laugh, afternoon for his return, a heavy dusk for the second, then night
    const open = reduced ? 0 : ease.out(seg(p, .215, .26)) * (1 - ease.io(seg(p, .3, .44)));
    const ka = seg(p, .36, .53), kd = ease.io(seg(p, .53, .62)), kn = ease.io(seg(p, .88, 1)), day = 1 - kd;
    const skyC = (i) => mx(mx(mx(mx(SKY.morn[i], SKY.open[i], open), SKY.noon[i], ka), SKY.dusk[i], kd), SKY.night[i], kn);
    let gr = g.createLinearGradient(0, 0, 0, oy + hy);
    gr.addColorStop(0, css(skyC(0))); gr.addColorStop(.6, css(skyC(1))); gr.addColorStop(1, css(skyC(2)));
    g.fillStyle = gr; g.fillRect(0, 0, W, oy + hy + 2);
    g.translate(0, oy);
    stars(g, STARS, W, hy * .96, T, kn * 1.3 + kd * .2 - .12);
    const sunx = mix(mix(W * (wide ? .8 : .78), W * .52, ka), W * .06, kd), suny = mix(mix(hy * (wide ? .36 : .5), hy * .56, ka), hy + F * .05, kd);
    g.globalCompositeOperation = 'lighter';
    glow(g, sunx, suny, F * (.8 + .3 * open), '255,232,196', (.32 + .3 * open) * day);
    glow(g, W * .06, hy, F * 1.2, '226,104,78', .55 * kd * (1 - kn * .85));
    g.globalCompositeOperation = 'source-over';
    if (day > 0) { g.fillStyle = `rgba(255,246,226,${(.95 * day).toFixed(3)})`; g.beginPath(); g.arc(sunx, suny, Math.max(5, F * .022), 0, TAU); g.fill(); }
    if (day > 0) CLOUDS.forEach(([u, v], i) => { // the morning's clouds part from the sun at his laugh
      const im = st.cl[i], w = im.width / d, h = im.height / d, x0 = u * W + p * W * .05 - w / 2, dir = Math.sign(x0 + w / 2 - sunx) || 1;
      g.globalAlpha = day * (1 - open * .45); g.drawImage(im, x0 + dir * open * W * .12, hy * (1 - v) - h * .8, w, h);
    });
    if (kd > 0) BANDS.forEach(([u, v], i) => { const im = st.bd[i], w = im.width / d, h = im.height / d; g.globalAlpha = kd * (1 - kn * .6); g.drawImage(im, u * W - w / 2 - p * W * .04, hy * (1 - v) - h * .7, w, h); });
    g.globalAlpha = 1;
    // the set in its two lights; the afternoon warms it, the laugh lifts it
    g.drawImage(st.day, 0, 0, W, H);
    if (kd > 0) { g.globalAlpha = kd; g.drawImage(st.dusk, 0, 0, W, H); g.globalAlpha = 1; }
    const land = hy - F * .1;
    if (ka * day > .01) { g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(255,212,170,${(ka * day * .85).toFixed(3)})`; g.fillRect(0, land, W, H - land); }
    if (open > .01) {
      g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,228,186,${(.07 * open).toFixed(3)})`; g.fillRect(0, land, W, H - land);
      for (let i = 0; i < 7; i++) { // shafts from the sun across the land
        const a = Math.PI * (.56 + i * .06), Lr = Math.hypot(W, H) * 1.1, w = .025 + .01 * (i % 3), q = g.createLinearGradient(sunx, suny, sunx + Math.cos(a) * Lr, suny + Math.sin(a) * Lr);
        q.addColorStop(0, `rgba(255,236,200,${(.085 * open).toFixed(3)})`); q.addColorStop(1, 'rgba(255,236,200,0)');
        g.fillStyle = q; g.beginPath(); g.moveTo(sunx, suny); g.lineTo(sunx + Math.cos(a - w) * Lr, suny + Math.sin(a - w) * Lr); g.lineTo(sunx + Math.cos(a + w) * Lr, suny + Math.sin(a + w) * Lr); g.closePath(); g.fill();
      }
    }
    g.globalCompositeOperation = 'source-over';

    // night, and the lamps of the town
    if (kn > 0) {
      gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(5,7,22,${(.12 * kn).toFixed(3)})`); gr.addColorStop(.55, `rgba(5,7,22,${(.42 * kn).toFixed(3)})`); gr.addColorStop(1, `rgba(5,7,22,${(.6 * kn).toFixed(3)})`);
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
    }
    if (kd > .05) {
      const fl = reduced ? 1 : .9 + .1 * Math.sin(T * 4.7), [lx, ly, lk] = P(c, LAMP[0], LAMP[1], LAMP[2]);
      g.globalCompositeOperation = 'lighter';
      glow(g, lx, ly, lk * 3.4, '255,178,104', .5 * kd * fl);
      for (const hs of HOUSES) for (const [wx, wy, lit] of hs.win) if (lit) { const [x, y, k] = P(c, wx, hs.z0, wy - .3); glow(g, x, y, k * 1.1, '255,180,110', .22 * kd * (.6 + .4 * kn) * fl); }
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = `rgba(255,222,168,${(.9 * kd).toFixed(3)})`; g.beginPath(); g.arc(lx, ly, Math.max(1.5, lk * .08), 0, TAU); g.fill();
    }
    // the people, far to near
    const amb = mix(mix(1, .88, ka), .38, kd) * (1 - kn * .3), hmin = wide ? 26 : 22, items = [];
    const dcol = mx([238, 216, 180], [150, 104, 96], kd).map(Math.round).join(',');
    const dust = (s, lat, mv, back) => {
      if (mv < .02) return;
      for (let j = 1; j <= 4; j++) { const [x, z] = at(s - back * j * 1.1, lat), [px, py, k] = P(c, x, z); glow(g, px, py - k * .4, k * (.6 + j * .35), dcol, .2 * mv * (1 - j * .18)); }
    };
    const shadow = (x, y, w, a) => { g.fillStyle = `rgba(30,16,14,${(a * (.24 * day + .1 * kd)).toFixed(3)})`; g.beginPath(); g.ellipse(x - w * .22 * day, y, w * .55, w * .07, 0, 0, TAU); g.fill(); };
    const squash = (x, f) => { const sx = Math.sign(f || 1) * Math.max(.32, Math.abs(f)); g.translate(x, 0); g.scale(sx, 1); g.translate(-x, 0); };
    const rim = day > .5 ? [`rgba(255,236,200,${(.42 * day).toFixed(3)})`, .02] : [`rgba(214,112,92,${(.36 * kd * (1 - kn * .5)).toFixed(3)})`, -.02];
    const J = jaw(c, p);
    let jx = null, jhead = null;
    if (J && J.a > 0) {
      const r = road(J.s), [x, y, k] = P(c, r.x, r.z), h = Math.max(hmin, 1.72 * k);
      jx = x; jhead = Holy.head({ pose: 'ride', mount: 'mule', x, y, h });
      dust(J.s, 0, J.mv, p > .46 && p < .54 ? -1 : 1);
      items.push([r.z, () => { shadow(x, y, h * 1.1, J.a); g.save(); squash(x, J.f); Holy.draw(g, { who: 'jawad', pose: 'ride', mount: 'mule', x, y, h, t: J.s * .84, amb, alpha: J.a }); g.restore(); }]);
    }
    if (p > .9) for (let j = 0; j < 5; j++) { const [x, z] = at(26 + j * 1.7, 0), [px, py, k] = P(c, x, z); glow(g, px, py - k * .5, k * (1.4 + j * .3), dcol, .2 * seg(p, .9, .95) * (1 - seg(p, .95, 1.03))); }
    const rcol = css(mx([46, 38, 44], [24, 19, 26], kd));
    for (let i = 0; i < SLOTS.length; i++) {
      const Q = rider(c, p, i); if (!Q || Q.a <= 0) continue;
      const [x0, z0] = at(Q.s, Q.lat), [x, y, k] = P(c, x0, z0), s = Math.max(hmin / 1.15, 1.5 * k);
      dust(Q.s, Q.lat, Q.mv, p < .86 ? -1 : 1);
      items.push([z0, () => { shadow(x, y, s * 1.3, Q.a); g.save(); g.globalAlpha = Q.a; squash(x, Q.f); riderM(g, Fk, x, y, s, rcol, 1, Q.s * .75, 1, rim[0]); g.restore(); }]);
    }
    const I = ism(p);
    let ihead = null;
    if (I.a > 0) {
      const [x, y, k] = P(c, I.xz[0], I.xz[1]), h = Math.max(hmin, 1.72 * k), dir = I.dir || (jx != null && J.a > .3 ? Math.sign(jx - x) || -1 : -1);
      ihead = [x, y - h * 1.06];
      items.push([I.xz[1], () => {
        shadow(x, y, h * .6, I.a); g.save(); g.globalAlpha = I.a;
        manM(g, x, y, h, dir, { pose: I.walk ? 1 : 0, ph: p * 300, rx: rim[1] * dir, ry: -.012, tc: css(mx(mx([228, 218, 198], [120, 100, 96], kd), [30, 28, 40], kn * .4)) }, css(mx(mx([60, 78, 74], [34, 38, 44], kd), [10, 10, 18], kn * .5)), rim[0]);
        g.restore();
      }]);
    }
    for (let i = 0; i < CROWD.length; i++) {
      const C = crowd(p, i); if (!C || C.a <= 0) continue;
      const [x, y, k] = P(c, C.xz[0], C.xz[1]), h = Math.max(hmin, 1.7 * k);
      const dir = C.walk ? Math.sign(MOUTH[0] - C.xz[0]) || 1 : jx != null && J.a > .3 ? Math.sign(jx - x) || -1 : -1;
      items.push([C.xz[1], () => { shadow(x, y, h * .6, C.a); g.save(); g.globalAlpha = C.a; manM(g, x, y, h, dir, { pose: C.walk ? 1 : 0, ph: C.dist * 3.2, rx: rim[1] * dir, ry: -.012 }, css(CCOL[i]), rim[0]); g.restore(); }]);
    }
    items.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // the near palm (desktop), its fronds in the wind
    if (P(c, NEAR[0], NEAR[1])[0] > -30) {
      const Ln = { trunk: mx(DAY.trunk, DUSK.trunk, kd), frond: mx(DAY.frond, DUSK.frond, kd), frond2: mx(DAY.frond2, DUSK.frond2, kd) };
      palm(g, c, NEAR, Ln, (col) => col, reduced ? 0 : Math.sin(T * .9) * .5 + Math.sin(T * 2.3) * .2);
    }
    // the words, cut from the captions
    const fs = wide ? Math.min(21, Math.max(15, H * .024)) : 15;
    const lab = (txt, x, y, size, a, col) => {
      if (a <= .01 || x == null) return;
      g.font = `${size.toFixed(1)}px ${FONT.naskh}`; const hw = g.measureText(enTr(txt)).width / 2 + 10;
      label(g, txt, Math.max(hw, Math.min(W - hw, x)), y, size, a, col);
    };
    const fade = (a0, a1, b0, b1) => seg(p, a0, a1) * (1 - seg(p, b0, b1));
    if (ihead) { // his words sit over his head, and never lower than the top of the disc beside him (a phone pushes them inward)
      const iy = Math.min(ihead[1], jhead ? jhead.y - jhead.r * 2.6 : 1e9);
      lab('إسماعيل بن مهران', ihead[0], ihead[1] - fs * .4, fs * .8, fade(.085, .1, .13, .14) * I.a, '235,233,228');
      lab('فإلى من الأمر بعدك؟', ihead[0], iy - fs * .5, fs, fade(.14, .155, .2, .215), '235,233,228');
      lab('فإلى من هذا الأمر من بعدك؟', ihead[0], iy - fs * .5, fs, fade(.7, .715, .735, .75), '235,233,228');
    }
    if (jhead) {
      const jy = jhead.y - jhead.r * 3.1;
      lab('ليس الغيبة حيث ظننتَ في هذه السنة', jhead.x, jy, fs * 1.04, fade(.245, .26, .31, .325));
      lab('عند هذه يُخاف عليّ', jhead.x, jy, fs * 1.12, fade(.775, .79, .835, .85));
    }
    gr = g.createRadialGradient(c.cx + W * .12, hy + F * .2, Math.min(W, H) * .3, c.cx + W * .12, hy + F * .2, Math.hypot(W, H) * .75);
    gr.addColorStop(0, 'rgba(8,5,8,0)'); gr.addColorStop(1, 'rgba(8,5,8,.36)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  },
};
})();
