(() => {
// من الشام إلى الكوفة (scene sham, in the chapter of the same name): al-Kafi 1:492–493 h1, Ahmad b. Idris ← Muhammad b.
// Hassan ← 'Ali b. Khalid (weak: Muhammad b. Hassan; every caption carries the host's chip, dashed). 'Ali b. Khalid at
// al-'Askar gets past the gatekeepers to the man brought in irons from Sham; the man tells of the night he was taken from
// his place of worship in Sham to the mosque of Kufa, the Prophet's mosque in Medina, Mecca and back, and of the next
// year; «أنا محمّد بن عليّ بن موسى»; Ibn al-Zayyat has him carried to Iraq in irons; the note on his petition; next
// morning he is gone. The text gives no road between the places (each time he is with him, and then he is in the next
// place): on the map each arrival is a light going out in one place and coming up in the next, NO line is drawn for those
// legs, and the figures never move between places (STOPS below: at any p they stand at one place or nowhere). The only
// line on the map is the transport to Iraq. al-Jawad only by Holy.draw (who 'jawad', pose 'above'), never a light;
// everyone else faceless men (S.shayba.F). The map: the relief painter of rida-life/scenes/masir.js, copied and cropped
// (lon × cos 28°).
//   -.05–.15  the prison at night: 'Ali b. Khalid walks up, the gatekeepers, the door; he sits before the man in irons
//   .15–.2    the map comes up on al-'Askar and pulls back to the whole of it (night)
//   .2–.405   the first night: Sham (the man alone, then al-Jawad beside him), Kufa (prayer), Medina (prayer), Mecca (the
//             rites: seven lights round the Ka'ba), back to Sham
//   .405–.567 he goes; a ring closes round Sham (the year); he is there again; the second pass, quicker
//   .567–.66  the camera closes on Sham: the question, «أنا محمّد بن عليّ بن موسى»; he goes
//   .66–.765  the arrest: two guards, the chain; the road to al-'Askar, drawn (the only line); the map by day
//   .765–.8   the map closes in on al-'Askar and gives way to the prison
//   .8–.875   the petition: the sheet goes out and comes back with the note (no legible writing); 'Ali b. Khalid leaves
//   .875–.9   the lamp goes out; dark
//   .9–1      dawn: the door open, the guards and the people, the cell empty, the irons on the floor
//   reduced motion (data-rest .567): the whole map after the second pass, both at Sham, every place named
// Invented (art): the map's coasts, rivers, ranges and colours; the place marks; the lights and their rings; the ring of
// the year; the seven lights of the tawaf; the road's course and the day on it; the two guards on the road; the prison's
// wall, gate, cell, window, lamp and torch; the two gatekeepers; the moon; the town beyond; the number of guards and
// people at dawn; where the irons lie; the sheet's look. Canvas words: the place names the brief lists, nothing else.
const COSL = Math.cos(28 * Math.PI / 180);
const TX = { lon0: 30, lon1: 56, lat0: 16, lat1: 42 }; // the relief's extent; it fades out toward its edges
const R2 = rng(493);

// ---------- the land (all of it art; the painter is masir's): value noise, seas, ranges, deserts, lava, green ----------
const hash = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const f5 = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), u = f5(x - xi), v = f5(y - yi), a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fbm = (x, y, n = 3) => { let s = 0, a = .5, X = x, Y = y; for (let o = 0; o < n; o++) { s += a * vn(X, Y); const nx = X * 1.6 - Y * 1.2 + 3.1; Y = X * 1.2 + Y * 1.6 + 1.7; X = nx; a *= .5; } return s / (1 - a * 2); };
const ridge = (n) => { const r = 1 - Math.abs(2 * n - 1); return r * r; };
const blobK = (lon, lat, cx, cy, rx, ry) => Math.exp(-(((lon - cx) / rx) ** 2 + ((lat - cy) / ry) ** 2));
const segDist = (P, x, y) => { let m = 1e9; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], dx = (bx - ax) * COSL, dy = by - ay, l = dx * dx + dy * dy, t = Math.max(0, Math.min(1, (((x - ax) * COSL) * dx + (y - ay) * dy) / l)), ex = (x - ax) * COSL - dx * t, ey = y - ay - dy * t; m = Math.min(m, ex * ex + ey * ey); } return Math.sqrt(m); };
const bbox = (P, m) => [Math.min(...P.map((q) => q[0])) - m, Math.min(...P.map((q) => q[1])) - m, Math.max(...P.map((q) => q[0])) + m, Math.max(...P.map((q) => q[1])) + m];
const SEAS = [ // even-odd: Cyprus inside the sea is land again
  [[29.0, 30.9], [30.3, 31.45], [31.4, 31.55], [32.3, 31.3], [33.0, 31.1], [34.3, 31.3], [34.6, 31.9], [35.0, 33.0], [35.6, 34.6], [35.9, 35.6], [35.85, 36.3], [36.15, 36.65], [35.5, 36.6], [34.6, 36.8], [33.6, 36.2], [32.6, 36.1], [31.5, 36.7], [30.6, 36.85], [29.0, 36.6]], // the Mediterranean's eastern end
  [[32.3, 35.05], [32.9, 34.65], [33.6, 34.75], [34.05, 34.95], [34.6, 35.7], [33.9, 35.45], [33.0, 35.4]], // Cyprus
  [[35.0, 29.6], [36.4, 28.2], [37.0, 27.4], [37.6, 26.6], [38.05, 24.1], [38.6, 23.3], [39.1, 22.3], [39.17, 21.5], [39.6, 20.6], [40.1, 19.9], [40.6, 19.0], [41.4, 17.6], [42.3, 16.4], [42.6, 15.5], [39.6, 15.5], [38.6, 17.4], [37.4, 18.8], [37.2, 19.6], [37.1, 21.0], [36.9, 22.0], [35.7, 23.9], [34.6, 25.6], [33.9, 27.0], [34.4, 28.6]], // the Red Sea
  [[48.5, 29.95], [48.0, 29.4], [48.4, 28.4], [49.3, 27.4], [50.1, 26.5], [50.5, 25.6], [50.8, 24.8], [51.2, 26.1], [51.6, 25.3], [51.6, 24.5], [52.6, 24.2], [54.4, 24.3], [55.3, 25.3], [56.1, 26.1], [56.35, 26.4], [56.4, 25.0], [56.6, 24.3], [57.8, 23.7], [58.6, 23.6], [59.8, 22.5], [58.8, 20.9], [57.8, 19.6], [56.8, 17.5], [69, 17.5], [69, 23.8], [66.6, 25.4], [64.0, 25.3], [61.6, 25.2], [60.6, 25.3], [58.9, 25.6], [57.8, 25.7], [57.2, 26.8], [56.3, 27.15], [55.0, 26.6], [53.6, 26.8], [52.5, 27.4], [51.4, 27.9], [50.8, 28.9], [50.3, 29.8], [49.5, 30.05], [48.9, 30.35]], // the Gulf
  [[35.38, 31.1], [35.55, 31.08], [35.6, 31.5], [35.58, 31.78], [35.47, 31.72], [35.42, 31.4]], // the Dead Sea
];
const EDGES = SEAS.flatMap((P) => P.map((a, i) => [a, P[(i + 1) % P.length]]));
const crossings = (lat) => { const xs = []; for (const [a, b] of EDGES) if ((a[1] > lat) !== (b[1] > lat)) xs.push(a[0] + (lat - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); return xs.sort((u, v) => u - v); };
const RANGES = [ // [line, half-width in degrees, height, the grain's direction in degrees (null: none), stretch]
  [[[36.3, 29.2], [37.4, 27.8], [38.5, 26.0], [39.2, 24.3], [39.9, 22.6], [40.5, 21.0], [41.2, 18.5], [42.4, 16.0]], .55, .55, null, 1], // the Hejaz scarp
  [[[32.0, 37.2], [34.0, 37.0], [35.8, 37.3], [38.2, 38.1], [40.8, 38.6], [43.2, 38.3], [44.4, 37.6]], .8, .7, null, 1], // Anatolia
  [[[44.3, 37.4], [45.8, 35.6], [47.4, 33.9], [49.3, 32.1], [51.3, 30.2], [53.4, 28.7], [55.8, 27.7]], 1.0, .75, -42, 3.2], // the Zagros
  [[[35.15, 33.05], [35.6, 33.7], [36.1, 34.3], [36.45, 34.75]], .28, .55, null, 1], // Lebanon
  [[[35.75, 33.3], [36.2, 33.75], [36.75, 34.2]], .25, .4, null, 1], // the Anti-Lebanon
  [[[40.9, 27.6], [41.7, 27.4], [42.5, 27.2]], .35, .3, null, 1], // the hills south of the Nafud
].map(([P, w, h, ang, st]) => [P, w, h, ang == null ? null : [Math.cos(ang * Math.PI / 180), Math.sin(ang * Math.PI / 180), st], bbox(P, w * 2.7)]);
const EUPH = [[38.0, 36.9], [38.6, 36.1], [39.6, 35.9], [40.2, 35.25], [40.9, 34.45], [41.2, 34.45], [42.2, 34.1], [42.6, 33.75], [43.5, 33.2], [44.05, 32.75], [44.33, 32.25], [44.5, 31.7], [45.1, 31.25], [45.9, 30.95], [46.7, 30.8], [47.3, 30.85], [47.45, 31.0]];
const TIGR = [[42.0, 37.4], [42.6, 36.9], [43.15, 36.35], [43.25, 35.4], [43.7, 34.6], [44.3, 33.4], [44.5, 33.1], [45.4, 32.5], [45.9, 32.2], [46.6, 31.6], [47.2, 31.1], [47.45, 31.0]];
const SHATT = [[47.45, 31.0], [47.8, 30.5], [48.1, 30.3], [48.5, 29.97]];
const RIVERS = [[EUPH, 1], [TIGR, .8], [SHATT, 1]].map(([P, w]) => [P, w, bbox(P, .7)]);
const meander = (P, amp) => { const out = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], n = Math.max(2, Math.ceil(Math.hypot((bx - ax) * COSL, by - ay) / .07)), l = Math.hypot((bx - ax) * COSL, by - ay) || 1, nx = -(by - ay) / l, ny = (bx - ax) * COSL / l; for (let k = 1; k <= n; k++) { const u = k / n, x = mix(ax, bx, u), y = mix(ay, by, u), w = (i === P.length - 2 && k === n) ? 0 : (vn(x * 4.3, y * 4.3) - .5) * 2 * amp + (vn(x * 11, y * 11 + 9) - .5) * amp * .6; out.push([x + nx * w / COSL, y + ny * w]); } } return out; };
const RIVER_LINES = RIVERS.map(([P, w]) => [meander(P, .07), w]);
// one sample of the land on the coarse grid: [height, sand, lava, gravel, green, marsh]
function landAt(lon, lat) {
  const n = fbm(lon * 2.2, lat * 2.2), X = lon * COSL;
  let h = .05 + .1 * n + .24 * blobK(lon, lat, 41.0, 39.8, 4.8, 1.7) + .1 * blobK(lon, lat, 43.2, 25.6, 3.6, 2.6) + .08 * blobK(lon, lat, 38.2, 31.0, 2.5, 2.0)
    + .26 * blobK(lon, lat, 53.0, 33.5, 4.0, 3.0) - .09 * blobK(lon, lat, 45.6, 32.2, 3.0, 1.3);
  for (const [P, w, H, gr, b] of RANGES) {
    if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) continue;
    const dd = segDist(P, lon, lat) / w; if (dd > 2.7) continue;
    let tex;
    if (gr) { const u = X * gr[0] + lat * gr[1], v = -X * gr[1] + lat * gr[0]; tex = .7 * ridge(fbm(u * 1.1 + 5, v * 1.1 * gr[2])) + .3 * ridge(fbm(u * 2.6, v * 2.6 * gr[2] + 2)); }
    else tex = .7 * ridge(fbm(lon * 2.6 + 7, lat * 2.6)) + .3 * ridge(fbm(lon * 5.3, lat * 5.3 + 4));
    h += H * Math.exp(-dd * dd) * (.3 + .7 * tex);
  }
  let rd = 9;
  for (const [P, , b] of RIVERS) if (lon > b[0] && lon < b[2] && lat > b[1] && lat < b[3]) rd = Math.min(rd, segDist(P, lon, lat));
  const green = Math.min(1, .8 * Math.exp(-((rd / .17) ** 2)) + .45 * blobK(lon, lat, 44.9, 32.5, 1.2, .7) + .6 * blobK(lon, lat, 36.4, 33.5, .3, .22) + .4 * blobK(lon, lat, 39.6, 24.47, .2, .16) + .3 * blobK(lon, lat, 35.6, 32.4, .5, .9) + .4 * blobK(lon, lat, 36.4, 35.3, .4, .8));
  const sand = Math.min(1, blobK(lon, lat, 41.1, 28.35, 1.7, .55) + .8 * blobK(lon, lat, 45.6, 26.2, .45, 1.6) + .9 * blobK(lon, lat, 50.5, 20.5, 3.8, 1.4) + .5 * blobK(lon, lat, 33.6, 29.6, 1.1, .9) + .6 * blobK(lon, lat, 31.0, 27.0, 1.8, 3.0)) * (.75 + .5 * n);
  const lava = Math.min(1, (blobK(lon, lat, 40.1, 25.6, .7, 1.1) + .9 * blobK(lon, lat, 40.0, 22.9, .5, .8) + .9 * blobK(lon, lat, 37.0, 32.6, .9, .6) + .6 * blobK(lon, lat, 38.8, 27.3, .6, .5)) * (.6 + .6 * n)); // the harras
  const gravel = Math.min(1, blobK(lon, lat, 40.3, 32.4, 2.6, 1.8) + .5 * blobK(lon, lat, 46.0, 29.5, 1.5, 1.0));
  const marsh = Math.min(1, blobK(lon, lat, 46.9, 31.15, .8, .33) + .5 * blobK(lon, lat, 47.7, 31.4, .3, .3));
  return [h, sand, lava, gravel, green, marsh];
}
// relief(ppd): a job that paints the texture (ppd pixels per degree of latitude); step(ms) works for about ms and returns
// true when done; init() runs it in the background and the first frame finishes it if it is not done (masir's).
const cr = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
function relief(ppd) {
  const w = Math.round((TX.lon1 - TX.lon0) * COSL * ppd), h = Math.round((TX.lat1 - TX.lat0) * ppd);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), img = g.createImageData(w, h), px = img.data;
  const CS = 3, CW = Math.ceil(w / CS) + 2, CH = Math.ceil(h / CS) + 2, CG = new Float32Array(CW * CH * 6), HT = new Float32Array(w * h), SEA = new Uint8Array(w * h);
  const lonOf = (i) => TX.lon0 + (i + .5) / ppd / COSL, latOf = (j) => TX.lat1 - (j + .5) / ppd;
  const bil = (i, j, ch) => { const x = i / CS, y = j / CS, x0 = Math.min(CW - 2, x | 0), y0 = Math.min(CH - 2, y | 0), fx = x - x0, fy = y - y0, o = (y0 * CW + x0) * 6 + ch, a = CG[o], b = CG[o + 6], e = CG[o + CW * 6], f = CG[o + CW * 6 + 6]; return a + (b - a) * fx + (e - a) * fy + (a - b - e + f) * fx * fy; };
  const H0 = (x, y) => CG[(Math.min(CH - 1, Math.max(0, y)) * CW + Math.min(CW - 1, Math.max(0, x))) * 6];
  const bic = (i, j) => { const x = i / CS, y = j / CS, x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, r = []; for (let k = -1; k < 3; k++) r.push(cr(H0(x0 - 1, y0 + k), H0(x0, y0 + k), H0(x0 + 1, y0 + k), H0(x0 + 2, y0 + k), fx)); return cr(r[0], r[1], r[2], r[3], fy); };
  const rowC = (j) => { const lat = latOf(j * CS); for (let i = 0; i < CW; i++) CG.set(landAt(lonOf(i * CS), lat), (j * CW + i) * 6); };
  const rowF = (j) => {
    const lat = latOf(j), xs = crossings(lat);
    for (let i = 0; i < w; i++) {
      const lon = lonOf(i), k = j * w + i, lt = lon + (vn(lon * 3, lat * 3) - .5) * .3 + (vn(lon * 9 + 5, lat * 9) - .5) * .09;
      let q = 0; while (q < xs.length && xs[q] < lt) q++;
      if (q & 1) { SEA[k] = 1; continue; }
      const hb = bic(i, j), sd = bil(i, j, 1);
      HT[k] = hb + (vn(lon * 10, lat * 10) - .5) * .022 * (.3 + hb)
        + (sd > .05 ? sd * .011 * Math.sin((lon * COSL * .7 - lat * .7) * 52 + vn(lon * 2, lat * 2) * 14) * (.4 + vn(lon * 6, lat * 6)) : 0);
    }
  };
  const rowS = (j) => {
    for (let i = 0; i < w; i++) {
      const k = j * w + i, o = k * 4, al = 255 * smooth(Math.min(1, i / ppd / 1.6)) * smooth(Math.min(1, (w - 1 - i) / ppd / 2.4)) * smooth(Math.min(1, j / ppd / 1.6)) * smooth(Math.min(1, (h - 1 - j) / ppd / 1.6));
      const near = (i > 1 ? SEA[k - 2] : 1) + (i < w - 2 ? SEA[k + 2] : 1) + (j > 1 ? SEA[k - 2 * w] : 1) + (j < h - 2 ? SEA[k + 2 * w] : 1);
      const tone = .86 + .28 * vn(i / ppd * .8, j / ppd * .8);
      if (SEA[k]) {
        const n = vn(i * .04, j * .04), sh = near < 4 ? 1 : 0;
        px[o] = (11 + n * 6 + sh * 12) * tone; px[o + 1] = (22 + n * 8 + sh * 18) * tone; px[o + 2] = (28 + n * 9 + sh * 16) * tone; px[o + 3] = al; continue;
      }
      const hc = HT[k], hl = i > 0 ? HT[k - 1] : hc, hr = i < w - 1 ? HT[k + 1] : hc, hu = j > 0 ? HT[k - w] : hc, hd = j < h - 1 ? HT[k + w] : hc;
      const sh = Math.max(.5, Math.min(1.45, 1 + ((hr - hl) + (hd - hu)) * ppd * .2));
      const sd = bil(i, j, 1), lv = bil(i, j, 2), gv = bil(i, j, 3), gr = bil(i, j, 4), ms = bil(i, j, 5);
      const up = smooth(c01((hc - .12) / .25)), mt = smooth(c01((hc - .45) / .55));
      let r = 54 + 10 * up + 34 * mt, gg = 40 + 10 * up + 30 * mt, b = 29 + 9 * up + 27 * mt;
      r += (78 - r) * gv * .6; gg += (64 - gg) * gv * .6; b += (48 - b) * gv * .6;
      r += (96 - r) * sd; gg += (58 - gg) * sd; b += (34 - b) * sd;
      r += (30 - r) * lv * .8; gg += (27 - gg) * lv * .8; b += (26 - b) * lv * .8; // the black lava fields
      r += (34 - r) * gr; gg += (45 - gg) * gr; b += (28 - b) * gr;
      r += (24 - r) * ms; gg += (38 - gg) * ms; b += (36 - b) * ms;
      if (near) { r += 18; gg += 14; b += 8; }
      const gn = (.93 + .14 * vn(i * .6, j * .6)) * tone;
      px[o] = r * sh * gn; px[o + 1] = gg * sh * gn; px[o + 2] = b * sh * gn; px[o + 3] = al;
    }
  };
  let jc = 0, jf = 0, js = 0, done = false;
  return {
    c,
    step(ms) {
      if (done) return true;
      const t0 = performance.now();
      while (performance.now() - t0 < ms) {
        if (jc < CH) rowC(jc++);
        else if (jf < h) rowF(jf++);
        else if (js < h) rowS(js++);
        else { g.putImageData(img, 0, 0); done = true; return true; }
      }
      return false;
    },
  };
}
// ---------- the story on the map ----------
const mk = (P) => { const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot((P[i][0] - P[i - 1][0]) * COSL, P[i][1] - P[i - 1][1])); return { P, cum, len: cum[cum.length - 1] }; };
const at = (L, f) => { const d = f * L.len; let i = 1; while (i < L.P.length - 1 && L.cum[i] < d) i++; const s = Math.min(1, Math.max(0, (d - L.cum[i - 1]) / ((L.cum[i] - L.cum[i - 1]) || 1))); return [mix(L.P[i - 1][0], L.P[i][0], s), mix(L.P[i - 1][1], L.P[i][1], s), i]; };
const part = (L, f) => { if (f >= 1) return L.P; if (f <= 0) return []; const [x, y, i] = at(L, f); return [...L.P.slice(0, i), [x, y]]; };
const curve = (P, n = 6) => { const out = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 1; k <= n; k++) { const t = k / n; out.push([cr(a[0], b[0], c[0], d[0], t), cr(a[1], b[1], c[1], d[1], t)]); } } return out; };
// the one road: Sham → al-'Askar, «وحملني إلى العراق» (its course is art: by the desert and the Euphrates)
const ROAD = mk(curve([[36.3, 33.5], [37.3, 34.1], [38.27, 34.55], [39.5, 34.62], [40.8, 34.38], [41.8, 34.22], [42.6, 33.95], [43.3, 34.02], [43.9, 34.2]]));
// places, only as the checked text names them; first: when the journey first reaches it (askar: from the start)
const PL = {
  sham: { at: [36.3, 33.5], n: '«موضع رأس الحسين»', mark: 'shrine', first: .2 },
  kufa: { at: [44.4, 32.0], n: 'مسجد الكوفة', mark: 'mosque', first: .252 },
  madina: { at: [39.6, 24.5], n: 'مسجد الرسول بالمدينة', mark: 'mosque', first: .298 },
  makka: { at: [39.8, 21.4], n: 'مكّة', mark: 'kaaba', first: .35 },
  askar: { at: [43.9, 34.2], n: 'العسكر', mark: 'fort', first: -1 },
};
const REG = [{ n: 'الشام', at: [37.6, 35.2], ap: .2 }, { n: 'العراق', at: [46.3, 33.35], ap: .71 }];
// where they are: [place, arrival p0–p1, going-out p0–p1, prayer or rites p0–p1]. Between two stops nobody is drawn
// anywhere: the light goes out at one place, then comes up at the next. Nothing ever moves from one to the other.
const STOPS = [
  { at: 'sham', a: [.2, .21], b: [.24, .25] },
  { at: 'kufa', a: [.252, .262], b: [.288, .296], pray: [.266, .284] },
  { at: 'madina', a: [.298, .308], b: [.34, .348], pray: [.314, .334] },
  { at: 'makka', a: [.35, .36], b: [.393, .401], rites: [.362, .39] },
  { at: 'sham', a: [.403, .411], b: [.5, .505] },
  { at: 'kufa', a: [.507, .512], b: [.518, .523], pray: [.512, .518] }, // the next year: the same again, quicker
  { at: 'madina', a: [.525, .53], b: [.536, .541], pray: [.53, .536] },
  { at: 'makka', a: [.543, .548], b: [.555, .56], rites: [.548, .555] },
  { at: 'sham', a: [.562, .567], b: [9, 9] }, // he stays: the question, then the arrest
];
// al-Jawad beside him: comes to him in Sham, goes («ومضى الرجل»), comes the next year, goes after the answer
const JW = (p) => seg(p, .218, .23) * (1 - seg(p, .425, .44)) + seg(p, .485, .495) * (1 - seg(p, .645, .66));
// the camera: [p, box = lon0, lat0, lon1, lat1] fitted into the map's part of the screen; still for every jump
const FULL = [34.2, 20.4, 47.0, 36.2];
const CAMD = [[.15, [42.2, 33.0, 45.6, 35.4]], [.2, FULL], [.57, FULL], [.6, [33.4, 31.3, 39.4, 35.6]], [.655, [33.4, 31.3, 39.4, 35.6]], [.69, [35.2, 31.4, 45.6, 35.8]], [.765, [35.2, 31.4, 45.6, 35.8]], [.8, [42.05, 33.9, 44.65, 35.7]]];
const CAMM = CAMD.map(([q, b]) => [q, q > .66 && q < .77 ? [34.0, 31.4, 45.4, 35.8] : b]); // phones: the road's frame reaches a little further west, so Sham's name stays in
const CLOUDS = Array.from({ length: 9 }, () => ({ lon: R2() * 26, lat: 18 + R2() * 22, r: 1.1 + R2() * 1.6, sp: .5 + R2() * .7, ry: .45 + R2() * .25 }));
const GOLD = '243,217,143', IRON = '205,128,96';

function drawMap(g, p, T, W, H, wide, capW, F, st) {
  const { glow, manM } = F;
  const ax0 = wide ? 24 : 10, ax1 = wide ? W - capW - 24 : W - 10, ay0 = wide ? H * .07 : window.EN?.on ? H * .56 : H * .46, ay1 = wide ? H * .94 : H * .9;
  const AW = ax1 - ax0, AH = ay1 - ay0, cx = (ax0 + ax1) / 2, cy = (ay0 + ay1) / 2; // English on a phone: the captions end lower, so the map starts lower
  const view = (b) => ({ lc: (b[0] + b[2]) / 2, ac: (b[1] + b[3]) / 2, s: Math.min(AW / ((b[2] - b[0]) * COSL), AH / (b[3] - b[1])) });
  const CAM = wide ? CAMD : CAMM; let ci = 0; while (ci < CAM.length - 1 && p >= CAM[ci + 1][0]) ci++;
  const VA = view(CAM[ci][1]), VB = view(CAM[Math.min(CAM.length - 1, ci + 1)][1]);
  const kc = ci < CAM.length - 1 ? ease.io(seg(p, CAM[ci][0], CAM[ci + 1][0])) : 0;
  const lonC = mix(VA.lc, VB.lc, kc), latC = mix(VA.ac, VB.ac, kc), sc = VA.s * (VB.s / VA.s) ** kc;
  const P = (lon, lat) => [cx + (lon - lonC) * COSL * sc, cy - (lat - latC) * sc];
  const stroke = (A, lw, col) => { if (A.length < 2) return; g.beginPath(); A.forEach(([lo, la], i) => { const [x, y] = P(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.lineWidth = lw; g.strokeStyle = col; g.stroke(); };
  const fs = wide ? Math.max(13, Math.min(17.5, W * .0105 + 3)) : 12.5;
  const tag = (txt, x, y, size, align, col, a, font = FONT.naskh, weight = 400, sp = 0) => {
    if (wide) a *= 1 - seg(x, ax1 + 10, ax1 + 90); // nothing written under the caption column
    if (a <= .01) return;
    g.font = `${weight} ${size.toFixed(1)}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.direction = enDir(); g.letterSpacing = `${sp}px`;
    const s = enTr(txt), tw = g.measureText(s).width; let tx = align === 'center' ? enFit(g, s, x) : x;
    if (window.EN?.on && align === 'left') tx = Math.max(3, Math.min(tx, W - 20 - tw)); // English runs wider: a name set to the right of its mark steps back inside the frame
    const lx = align === 'left' ? tx : align === 'right' ? tx - tw : tx - tw / 2;
    a *= c01((lx - 3) / 14) * c01((W - 3 - lx - tw) / 14);
    if (a > .01) { g.globalAlpha = Math.min(1, a); g.lineWidth = Math.max(2.6, size * .24); g.strokeStyle = 'rgba(8,8,12,.85)'; g.strokeText(s, tx, y); g.fillStyle = col; g.fillText(s, tx, y); g.globalAlpha = 1; }
    g.letterSpacing = '0px';
  };
  // ----- the land, by night (by day on the road to Iraq) -----
  g.fillStyle = '#0b0a0c'; g.fillRect(0, 0, W, H);
  const [x0, y0] = P(TX.lon0, TX.lat1), [x1, y1] = P(TX.lon1, TX.lat0);
  g.imageSmoothingQuality = 'high'; g.drawImage(st.tex, x0, y0, x1 - x0, y1 - y0);
  st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .12; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.restore();
  const night = 1 - .7 * seg(p, .66, .7);
  g.fillStyle = `rgba(8,12,32,${(.44 * night).toFixed(3)})`; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'lighter'; glow(g, ax0 + AW * .2, ay0 + AH * .12, Math.max(AW, AH) * .95, '110,130,190', .09 * night); g.globalCompositeOperation = 'source-over'; // moonlight from the north-west
  for (const c of CLOUDS) { // their shadows drift east (ambient)
    const [x, y] = P(TX.lon0 + ((c.lon + T * .03 * c.sp) % 26), c.lat), rx = c.r * COSL * sc;
    g.save(); g.translate(x, y); g.scale(1, c.ry);
    const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, 'rgba(6,6,10,.2)'); q.addColorStop(1, 'rgba(6,6,10,0)');
    g.fillStyle = q; g.beginPath(); g.arc(0, 0, rx, 0, TAU); g.fill(); g.restore();
  }
  const rw = Math.max(.7, Math.min(2.2, sc * .012));
  for (const [A, w] of RIVER_LINES) { stroke(A, rw * 3 * w, 'rgba(110,150,170,.1)'); stroke(A, rw * w, `rgba(130,170,190,${(.24 + .22 * w).toFixed(2)})`); }
  // ----- the one road: the transport to Iraq -----
  const rf = smooth(seg(p, .7, .76));
  if (rf > 0) { const A = part(ROAD, rf); stroke(A, 7, `rgba(${IRON},.2)`); stroke(A, 2.4, `rgba(${IRON},.95)`); }

  const hh = (wide ? Math.max(30, Math.min(42, H * .046)) : 26) * (1 + .7 * ease.io(seg(p, .57, .6)) * (1 - ease.io(seg(p, .655, .69)))), hm = hh * .86;
  // ----- the places: a mark where the text names one, from the moment the journey reaches it -----
  const shown = (k) => (PL[k].first < 0 ? 1 : seg(p, PL[k].first, PL[k].first + .012));
  const mark = (k, x, y, a) => {
    const m = PL[k].mark, s = hh * .2, lit = k !== 'askar' || p >= .76;
    if (wide) a *= 1 - seg(x, ax1 + 10, ax1 + 90); if (a <= .01) return;
    g.globalAlpha = a; g.lineWidth = 1.3; g.strokeStyle = `rgba(${GOLD},.9)`; g.fillStyle = 'rgba(16,12,10,.82)';
    g.beginPath();
    if (m === 'shrine') { g.moveTo(x - s * .8, y + s * .7); g.lineTo(x - s * .8, y - s * .2); g.arc(x, y - s * .2, s * .8, Math.PI, 0); g.lineTo(x + s * .8, y + s * .7); g.closePath(); }
    else if (m === 'mosque') { g.rect(x - s, y - s * .8, s * 2, s * 1.6); }
    else if (m === 'kaaba') { g.rect(x - s * .65, y - s * .7, s * 1.3, s * 1.3); }
    else { g.rect(x - s, y - s * .8, s * 2, s * 1.6); [[-1, -.8], [1, -.8], [-1, .8], [1, .8]].forEach(([u, v]) => { g.moveTo(x + u * s + s * .32, y + v * s); g.arc(x + u * s, y + v * s, s * .32, 0, TAU); }); }
    g.fill(); g.stroke();
    if (m === 'mosque') { g.strokeStyle = `rgba(${GOLD},.55)`; g.strokeRect(x - s * .5, y - s * .35, s, s * .7); }
    if (m === 'kaaba') { g.strokeStyle = `rgba(${GOLD},.95)`; g.beginPath(); g.moveTo(x - s * .65, y - s * .35); g.lineTo(x + s * .65, y - s * .35); g.stroke(); }
    if (m === 'shrine' || (m === 'fort' && lit)) { g.fillStyle = `rgba(255,214,150,${m === 'fort' ? .9 : .95})`; g.beginPath(); g.arc(x, y, Math.max(1.4, s * .22), 0, TAU); g.fill(); }
    g.globalAlpha = 1;
  };
  for (const k in PL) { const a = shown(k); if (a > 0) { const [x, y] = P(...PL[k].at); mark(k, x, y, a); } }

  // ----- the light of the place where they are -----
  let here = null, pres = 0, ka = 0, kb = 0;
  for (const s of STOPS) { const v = seg(p, s.a[0], s.a[1]) * (1 - seg(p, s.b[0], s.b[1])); if (v > 0) { here = s; pres = v; ka = seg(p, s.a[0], s.a[1]); kb = seg(p, s.b[0], s.b[1]); } }
  const jw = JW(p), last = here === STOPS[STOPS.length - 1];
  let hx = 0, hy = 0;
  if (here) {
    [hx, hy] = P(...PL[here.at].at);
    const lk = pres * (here.at === 'sham' ? mix(.42, 1, jw) : 1) * (last ? 1 - seg(p, .67, .69) : 1);
    const r = (.3 + .7 * ease.out(ka)) * (1 - .85 * ease.in(kb)); // it blooms on arrival and shrinks to nothing as it goes out
    g.globalCompositeOperation = 'lighter';
    glow(g, hx, hy - hh * .35, hh * 2.7 * r, '255,200,130', .5 * lk);
    glow(g, hx, hy - hh * .3, hh * .95 * r, '255,236,200', .45 * lk);
    g.globalCompositeOperation = 'source-over';
    const ring = (rad, a) => { if (a <= .01) return; g.strokeStyle = `rgba(255,224,170,${a.toFixed(3)})`; g.lineWidth = 1.3; g.beginPath(); g.ellipse(hx, hy, rad, rad * .55, 0, 0, TAU); g.stroke(); };
    if (ka > 0 && ka < 1) ring(hh * (.4 + 1.9 * ka), (1 - ka) * .85);
    if (here.pray) { const q = seg(p, here.pray[0], here.pray[1]); if (q > 0 && q < 1) for (let i = 0; i < 3; i++) { const ph = (q * 2.5 + i / 3) % 1; ring(hh * (.35 + 1.4 * ph), (1 - ph) * .5 * Math.sin(q * Math.PI)); } }
    if (here.rites) { // seven lights going round, seven times over the rites
      const q = seg(p, here.rites[0], here.rites[1]), a = Math.sqrt(Math.sin(q * Math.PI)) * pres;
      if (a > .01) { g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const an = i / 7 * TAU - q * 7 * TAU; glow(g, hx + Math.cos(an) * hh * .8, hy + hh * .08 + Math.sin(an) * hh * .3, hh * .22, '255,226,170', .95 * a); } g.globalCompositeOperation = 'source-over'; }
    }
  }
  // the year: a ring closes round Sham while he waits alone
  const yr = seg(p, .44, .48), ya = .75 * (1 - seg(p, .48, .49));
  if (yr > 0 && ya > 0) { const [x, y] = P(...PL.sham.at); g.strokeStyle = `rgba(${GOLD},${ya.toFixed(3)})`; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, y - hh * .3, hh * 1.35, hh * 1.05, 0, -Math.PI / 2, -Math.PI / 2 + TAU * yr); g.stroke(); }
  if (p >= .755) { const [x, y] = P(...PL.askar.at), k = seg(p, .755, .775); g.globalCompositeOperation = 'lighter'; glow(g, x, y, hh * 1.6, '255,190,120', .4 * k); g.globalCompositeOperation = 'source-over'; }

  // ----- the figures, nearest last: al-Jawad (Holy.draw, never a light), the man, the guards -----
  const figs = [], col = 'rgb(24,18,14)', rim = `rgba(255,214,150,${(.3 + .2 * night).toFixed(2)})`;
  const man = (x, y, dir, walk, a, ph, c = col, rm = rim, spear = 0) => figs.push({ y, draw: () => {
    g.globalAlpha = a; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(x, y, hm * .2, hm * .065, 0, 0, TAU); g.fill();
    if (spear) { g.strokeStyle = 'rgba(40,30,24,.95)'; g.lineWidth = Math.max(1, hm * .03); g.beginPath(); g.moveTo(x + dir * hm * .18, y); g.lineTo(x + dir * hm * .22, y - hm * 1.25); g.stroke(); }
    manM(g, x, y, hm, dir, { pose: walk && !reduced ? 1 : 0, ph, rx: -.02, ry: -.012 }, c, rm); g.globalAlpha = 1;
  } });
  let mx = hx + hh * .44, my = hy + hh * .06, mdir = -1, mwalk = false, ma = here ? pres : 0, tg = [1, 0];
  if (p >= .7) { const f = smooth(seg(p, .7, .76)), [lo, la, i] = at(ROAD, f), A = ROAD.P[i - 1], B = ROAD.P[i]; [mx, my] = P(lo, la); mwalk = f > 0 && f < 1; const dx = (B[0] - A[0]) * COSL, dy = A[1] - B[1], l = Math.hypot(dx, dy) || 1; tg = [dx / l, dy / l]; mdir = 1; ma = 1; }
  if (here && jw > 0 && !(p >= .7)) figs.push({ y: hy + hh * .06, draw: () => { if (window.Holy) Holy.draw(g, { who: 'jawad', pose: 'above', x: hx - hh * .42, y: hy + hh * .06, h: hh, t: T, amb: .45, glow: .5 + .35 * seg(p, .59, .61) * (1 - seg(p, .64, .66)), alpha: pres * jw }); } });
  if (ma > 0) man(mx, my, mdir, mwalk, ma, T * 6, 'rgb(30,22,17)');
  const gl = seg(p, .665, .68) * (1 - seg(p, .765, .78)); // the arrest and the road: a soft light under the group, so it reads on the land by day
  if (gl > 0) { g.globalCompositeOperation = 'lighter'; glow(g, mx + (p < .7 ? hh * .3 : 0), my - hh * .35, hh * 2.6, '255,206,150', .26 * gl); g.globalCompositeOperation = 'source-over'; }
  // the arrest: two guards come to him in Sham, then walk him to al-'Askar, a chain from him to the one behind
  const ga = seg(p, .675, .69);
  if (ga > 0) {
    const [sx, sy] = P(...PL.sham.at), gc = 'rgb(18,15,16)', gr = 'rgba(170,190,220,.32)', walkIn = ga < 1;
    const A = p < .7 ? [mix(sx - hh * 1.9, sx - hh * .25, ease.out(ga)), sy + hh * .1] : [mx + tg[0] * hh * .75, my + tg[1] * hh * .75 + 2];
    const B = p < .7 ? [mix(sx + hh * 2.4, sx + hh * 1.15, ease.out(ga)), sy + hh * .02] : [mx - tg[0] * hh * .8, my - tg[1] * hh * .8 - 2];
    man(A[0], A[1], p < .7 ? 1 : 1, walkIn || mwalk, ga, T * 6 + 1.7, gc, gr, 1);
    man(B[0], B[1], -1 * (p < .7 ? 1 : -1), walkIn || mwalk, ga, T * 6 + 3.1, gc, gr, 1);
    const ch = seg(p, .69, .7);
    if (ch > 0) figs.push({ y: Math.max(my, B[1]) + .1, draw: () => { g.strokeStyle = `rgba(150,156,168,${(.85 * ch).toFixed(3)})`; g.lineWidth = 1.2; g.setLineDash([2, 2]); g.beginPath(); g.moveTo(mx, my - hm * .45); g.quadraticCurveTo((mx + B[0]) / 2, Math.max(my, B[1]) - hm * .2, B[0], B[1] - hm * .45); g.stroke(); g.setLineDash([]); } });
  }
  figs.sort((u, v) => u.y - v.y).forEach((f) => f.draw());

  // ----- names: regions, then places -----
  for (const r of REG) { const [x, y] = P(...r.at); tag(r.n, x, y, fs * 1.25, 'center', `rgba(${GOLD},.55)`, seg(p, r.ap, r.ap + .02), FONT.kufi, 400, fs * .4); }
  for (const k in PL) {
    const a = shown(k); if (a <= 0) continue;
    const [x, y] = P(...PL[k].at), on = here && here.at === k && pres > .5, c = on ? '#f6ecdf' : `rgba(${GOLD},.88)`;
    if (k === 'sham') tag(PL[k].n, x, y + hh * .45 + fs * .85, fs, 'center', c, a);
    else tag(PL[k].n, x + hh * (k === 'askar' ? .5 : k === 'makka' ? 1.15 : 1), y - hh * (k === 'askar' ? .15 : .3), fs, 'left', c, a, FONT.naskh, k === 'askar' ? 700 : 400);
  }
}
// ---------- the prison at al-'Askar (a cutaway: the wall and its gate, and the cell opened to the eye) ----------
const TOWN = (() => { const R = rng(4931), out = []; for (let u = -.9; u < .9;) { const w = .025 + R() * .055; out.push([u, w, .02 + R() * .07, R() > .72 ? .5 + R() * .5 : 0]); u += w + R() * .012; } return out; })();
const STARS = Array.from({ length: 150 }, () => ({ x: R2(), y: Math.pow(R2(), 1.4), r: .4 + R2(), a: .2 + R2() * .55, sp: .5 + R2(), ph: R2() * TAU }));
const CROWD = [[-.4, 1, 1, 1], [-.345, 1, .95, 0], [-.2, -1, 1.02, 1], [-.14, -1, .96, 0], [-.08, -1, 1, 1], [-.025, -1, .93, 0]]; // dawn: [u, facing, size, spear]; their number is art
const SETP = {
  night: { lit: 1, far: [16, 12, 24], wall: [56, 40, 42], brick: [40, 28, 31], top: [96, 80, 96], gate: [7, 5, 7], g0: [32, 23, 27], g1: [14, 10, 12], back: [52, 37, 30], floor: [32, 23, 19], cut: [26, 18, 19], sky: [24, 30, 60] },
  dawn: { far: [100, 68, 80], wall: [150, 104, 82], brick: [120, 82, 64], top: [226, 176, 136], gate: [24, 17, 15], g0: [118, 84, 66], g1: [56, 39, 33], back: [126, 92, 70], floor: [84, 60, 46], cut: [88, 60, 48], sky: [244, 204, 158] },
};
const geoP = (W, H, wide, capW) => {
  const ax1 = wide ? W - capW - 24 : W, SW = wide ? Math.min(ax1 - 30, H * 1.2) : W * .98, X0 = wide ? (ax1 + 6) / 2 : W / 2, GY = wide ? H * .88 : H * .895;
  const WH = SW * .44, U = (u) => X0 + u * SW;
  return { SW, X0, GY, WH, U, fh: SW * .16, gateX: U(-.27), gw: SW * .1, gh: WH * .6, cx0: U(.02), cx1: U(.44), iy: GY - WH * .8, fl: WH * .07, pier: SW * .028 };
};
const css = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const archPath = (g, x, y, w, h) => { g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w / 2, y); g.closePath(); };
// the still parts, painted once per size and light: the town's roofs and palms over the wall, the ground, the wall, the
// gate's dark passage, and the cell (back wall, floor, high window, lamp niche, the ring in the wall)
function mkSet(W, H, d, G, P) {
  const cv = document.createElement('canvas'); cv.width = Math.round(W * d); cv.height = Math.round(H * d);
  const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.lineCap = 'round';
  const { SW, GY, WH, U, gateX, gw, gh, cx0, cx1, iy, fl, pier } = G, top = GY - WH;
  g.fillStyle = css(P.far); g.strokeStyle = css(P.far);
  for (const [u, w, h, palm] of TOWN) {
    const x = U(u), ww = w * SW, hh = h * SW;
    g.fillRect(x, top - hh, ww, hh + 2);
    if (P.lit && (u * 97 % 1) > .55) { g.fillStyle = 'rgba(255,176,96,.55)'; g.fillRect(x + ww * .3, top - hh * .6, SW * .004, SW * .006); g.fillStyle = css(P.far); } // a lit window here and there
    if (palm) { const px = x + ww * .5, ph = SW * .07 * palm, ty = top - hh - ph; g.lineWidth = SW * .004; g.beginPath(); g.moveTo(px, top - hh); g.quadraticCurveTo(px + SW * .004, top - hh - ph * .5, px + SW * .006, ty); g.stroke(); for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + (i - 3) * .48; g.lineWidth = SW * .003; g.beginPath(); g.moveTo(px + SW * .006, ty); g.quadraticCurveTo(px + SW * .006 + Math.cos(an) * SW * .02, ty + Math.sin(an) * SW * .02, px + SW * .006 + Math.cos(an) * SW * .034, ty + Math.sin(an) * SW * .016 + SW * .012); g.stroke(); } }
  }
  let q = g.createLinearGradient(0, GY, 0, H); q.addColorStop(0, css(P.g0)); q.addColorStop(1, css(P.g1)); g.fillStyle = q; g.fillRect(0, GY, W, H - GY);
  g.fillStyle = css(P.wall); g.fillRect(-10, top, W + 20, WH);
  for (let x = -10, mw = SW * .05; x < W + 10; x += mw) g.fillRect(x, top - SW * .018, mw * .56, SW * .02); // the parapet
  g.strokeStyle = css(P.brick, .7); g.lineWidth = .8;
  for (let r = 1; r < 10; r++) { const y = top + WH * r / 10; g.beginPath(); g.moveTo(-10, y); g.lineTo(W + 10, y); g.stroke(); for (let x = (r % 2) * SW * .022 - 10; x < W + 10; x += SW * .044) { g.beginPath(); g.moveTo(x, y - WH / 10); g.lineTo(x, y); g.stroke(); } }
  g.strokeStyle = css(P.top, .8); g.lineWidth = 1.4; g.beginPath(); g.moveTo(-10, top + .7); g.lineTo(W + 10, top + .7); g.stroke();
  q = g.createLinearGradient(0, GY - WH * .35, 0, GY); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.3)'); g.fillStyle = q; g.fillRect(-10, GY - WH * .35, W + 20, WH * .35);
  g.beginPath(); archPath(g, gateX, GY, gw * 1.22, gh + gw * .14); g.fillStyle = css(P.cut); g.fill(); // the gate's stone frame
  g.beginPath(); archPath(g, gateX, GY, gw, gh); g.fillStyle = css(P.gate); g.fill();
  // the cell
  g.fillStyle = css(P.back); g.fillRect(cx0, iy, cx1 - cx0, GY - iy);
  q = g.createLinearGradient(cx0, 0, cx1, 0); q.addColorStop(0, 'rgba(0,0,0,.35)'); q.addColorStop(.18, 'rgba(0,0,0,0)'); q.addColorStop(.82, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = q; g.fillRect(cx0, iy, cx1 - cx0, GY - iy);
  q = g.createLinearGradient(0, iy, 0, GY); q.addColorStop(0, 'rgba(0,0,0,.35)'); q.addColorStop(.4, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(cx0, iy, cx1 - cx0, GY - iy);
  g.fillStyle = css(P.floor); g.beginPath(); g.moveTo(cx0, GY); g.lineTo(cx1, GY); g.lineTo(cx1 - fl * 1.4, GY - fl); g.lineTo(cx0 + fl * 1.4, GY - fl); g.closePath(); g.fill();
  const wx = U(.3), wy = iy + WH * .1, ww = SW * .05, wh = WH * .14;
  g.fillStyle = css(P.sky); g.fillRect(wx - ww / 2, wy, ww, wh);
  g.strokeStyle = css(P.cut); g.lineWidth = Math.max(1.2, SW * .004); for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(wx - ww / 2 + ww * i / 4, wy); g.lineTo(wx - ww / 2 + ww * i / 4, wy + wh); g.stroke(); }
  g.fillStyle = 'rgba(0,0,0,.32)'; g.beginPath(); archPath(g, U(.4), GY - fl - WH * .2, SW * .04, WH * .15); g.fill(); // the lamp's niche
  g.strokeStyle = 'rgba(120,124,132,.9)'; g.lineWidth = Math.max(1.2, SW * .004); g.beginPath(); g.arc(U(.06), GY - fl - WH * .12, SW * .011, 0, TAU); g.stroke(); // the ring in the wall
  g.fillStyle = css(P.cut); g.fillRect(cx0 - pier, iy - WH * .06, pier, GY - iy + WH * .06); g.fillRect(cx1, iy - WH * .06, pier, GY - iy + WH * .06); g.fillRect(cx0 - pier, iy - WH * .06, cx1 - cx0 + pier * 2, WH * .06);
  g.strokeStyle = css(P.top, .45); g.lineWidth = 1; g.strokeRect(cx0 - pier, iy - WH * .06, cx1 - cx0 + pier * 2, GY - iy + WH * .06);
  return cv;
}
const moonCv = (() => { let c = null; return () => { if (c) return c; c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'); g.fillStyle = '#f2e6c8'; g.beginPath(); g.arc(48, 48, 30, 0, TAU); g.fill(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(62, 40, 28, 0, TAU); g.fill(); return c; }; })();
// the sheet: a petition with lines that are only strokes, and (k) the note across its foot in another ink
function sheet(g, x, y, s, rot, a, k) {
  if (a <= .01) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = a;
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-s * .38, -s * .47, s * .8, s);
  g.fillStyle = '#e2d4b2'; g.fillRect(-s * .4, -s * .5, s * .8, s);
  g.strokeStyle = 'rgba(60,44,30,.75)'; g.lineWidth = Math.max(.6, s * .016);
  for (let i = 0; i < 6; i++) { const yy = -s * .38 + i * s * .1; g.beginPath(); g.moveTo(s * .3, yy); for (let u = 0; u <= 1; u += .1) g.lineTo(s * (.3 - .6 * u * (i === 5 ? .55 : 1)), yy + Math.sin(u * 23 + i * 2) * s * .012); g.stroke(); }
  if (k > 0) { g.strokeStyle = `rgba(150,52,32,${k.toFixed(3)})`; g.lineWidth = Math.max(.9, s * .028); g.beginPath(); g.moveTo(s * .3, s * .3); for (let u = 0; u <= 1; u += .08) g.lineTo(s * (.3 - .62 * u), s * (.3 + .1 * u) + Math.sin(u * 19) * s * .018); g.stroke(); }
  g.restore();
}
// the irons: on him (two fetters, a bar, a chain to the ring in the wall), or lying open on the floor (loose)
function irons(g, x, y, fh, rx, ry, loose) {
  g.strokeStyle = loose ? 'rgba(168,170,178,.98)' : 'rgba(132,136,146,.95)'; g.lineWidth = Math.max(1.2, fh * (loose ? .024 : .018));
  const ex = fh * .13, ey = loose ? fh * .012 : fh * .04, er = fh * (loose ? .055 : .04);
  [-1, 1].forEach((s) => { g.beginPath(); if (loose) g.ellipse(x + s * ex * 1.3, y, er, er * .45, 0, .5, TAU - .2); else g.ellipse(x + s * ex, y - ey, er * .8, er * .6, 0, 0, TAU); g.stroke(); });
  g.beginPath(); g.moveTo(x - ex * (loose ? 1 : .8), y - (loose ? 0 : ey)); g.lineTo(x + ex * (loose ? .6 : .8), y - (loose ? fh * .01 : ey)); g.stroke();
  const n = 9, bx = x, by = y - (loose ? 0 : ey), mx = (bx + rx) / 2, my = loose ? y + fh * .01 : Math.max(by, ry) + fh * .06;
  g.lineWidth = Math.max(.9, fh * .012);
  for (let i = 0; i <= n; i++) { const u = i / n, px = (1 - u) ** 2 * bx + 2 * (1 - u) * u * mx + u * u * rx, py = (1 - u) ** 2 * by + 2 * (1 - u) * u * my + u * u * ry; g.beginPath(); g.ellipse(px, py, fh * .016, fh * .01, i % 2 ? .6 : -.6, 0, TAU); g.stroke(); }
}

function drawPrison(g, p, T, W, H, wide, capW, F, st, d) {
  const { manM, sit, sitM, glow, stars, rgb, mixc } = F;
  const G = geoP(W, H, wide, capW), { SW, GY, WH, fh, U, gateX, gw, gh, cx0, cx1, iy, fl } = G;
  const dawn = smooth(seg(p, .9, .94));
  // the sky: night, then dawn
  const q = g.createLinearGradient(0, 0, 0, GY);
  q.addColorStop(0, rgb(mixc([9, 8, 20], [60, 56, 94], dawn))); q.addColorStop(.62, rgb(mixc([28, 21, 44], [178, 114, 116], dawn))); q.addColorStop(1, rgb(mixc([84, 52, 74], [246, 188, 134], dawn)));
  g.fillStyle = q; g.fillRect(0, 0, W, GY + 2);
  stars(g, STARS, W, GY - WH, T, 1 - dawn * 1.4);
  const ms = wide ? SW * .07 : SW * .1, mxp = wide ? U(-.38) : W * .2, myp = wide ? H * .22 : H * .53;
  if (dawn < 1) { g.globalCompositeOperation = 'lighter'; glow(g, mxp, myp, ms * 1.8, '200,190,160', .22 * (1 - dawn)); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1 - dawn; g.drawImage(moonCv(), mxp - ms / 2, myp - ms / 2, ms, ms); g.globalAlpha = 1; }
  const key = `${W}x${H}x${d}x${capW}`;
  if (!st.set || st.set.key !== key) st.set = { key, n: mkSet(W, H, d, G, SETP.night), a: mkSet(W, H, d, G, SETP.dawn) };
  g.drawImage(st.set.n, 0, 0, W, H);
  if (dawn > 0) { g.globalAlpha = dawn; g.drawImage(st.set.a, 0, 0, W, H); g.globalAlpha = 1; }
  // the lamp in the cell, the window, the torch at the gate
  const lamp = (1 - seg(p, .872, .885)) * (1 - dawn), fk = .9 + .1 * Math.sin(T * 7.3) * Math.sin(T * 3.1 + 1), nx = U(.4), ny = GY - fl - WH * .1;
  g.save(); g.beginPath(); g.rect(cx0, iy, cx1 - cx0, GY - iy); g.clip();
  g.globalCompositeOperation = 'lighter';
  glow(g, nx, ny, SW * .34, '255,156,76', .6 * lamp * fk);
  if (dawn > 0) { // the dawn comes in by the window and falls on the floor
    const wx = U(.3), wy = iy + WH * .1, ww = SW * .05, wh = WH * .14, a = .32 * dawn;
    const sq = g.createLinearGradient(wx, wy, wx - SW * .1, GY); sq.addColorStop(0, `rgba(255,214,160,${a})`); sq.addColorStop(1, 'rgba(255,214,160,0)');
    g.fillStyle = sq; g.beginPath(); g.moveTo(wx - ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.lineTo(wx - SW * .02, GY); g.lineTo(wx - SW * .16, GY); g.closePath(); g.fill();
  }
  g.globalCompositeOperation = 'source-over'; g.restore();
  if (lamp > 0) { g.fillStyle = `rgba(255,222,150,${lamp.toFixed(3)})`; g.beginPath(); g.ellipse(nx, ny - SW * .006, SW * .004, SW * .009 * fk, 0, 0, TAU); g.fill(); }
  const torch = 1 - dawn, tx = gateX + gw * .95, ty = GY - gh * .98;
  g.fillStyle = '#2a2018'; g.fillRect(tx - SW * .003, ty, SW * .006, SW * .03);
  if (torch > 0) { g.globalCompositeOperation = 'lighter'; glow(g, tx, ty - SW * .008, SW * .2, '255,150,70', .45 * torch * fk); g.globalCompositeOperation = 'source-over'; g.fillStyle = `rgba(255,200,120,${torch.toFixed(3)})`; g.beginPath(); g.ellipse(tx, ty - SW * .01, SW * .006, SW * .014 * fk, 0, 0, TAU); g.fill(); }
  // the door: opened for him, shut behind him; open at dawn
  const door = Math.max(seg(p, .085, .095) * (1 - seg(p, .11, .12)), seg(p, .9, .905)), lw = gw / 2 * (1 - .84 * door);
  g.save(); g.beginPath(); archPath(g, gateX, GY, gw, gh); g.clip();
  g.fillStyle = rgb(mixc([50, 33, 23], [110, 74, 50], dawn)); g.fillRect(gateX - gw / 2, GY - gh, lw, gh); g.fillRect(gateX + gw / 2 - lw, GY - gh, lw, gh);
  g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1;
  for (let i = 1; i < 4; i++) { const u = lw * i / 4; g.beginPath(); g.moveTo(gateX - gw / 2 + u, GY - gh); g.lineTo(gateX - gw / 2 + u, GY); g.moveTo(gateX + gw / 2 - u, GY - gh); g.lineTo(gateX + gw / 2 - u, GY); g.stroke(); }
  g.restore();

  // ----- the people -----
  const out = 'rgb(22,16,16)', warm = `rgba(255,${mix(160, 206, dawn) | 0},${mix(96, 150, dawn) | 0},${(.32).toFixed(2)})`;
  const person = (x, dir, a, walk, bow, ph, col = out, rim = warm, staff = 0, h = fh) => {
    if (a <= .01) return;
    g.globalAlpha = a;
    if (staff) { g.strokeStyle = 'rgba(46,32,24,.95)'; g.lineWidth = Math.max(1, h * .024); g.beginPath(); g.moveTo(x + dir * h * .17, GY + 1); g.lineTo(x + dir * h * .2, GY - h * (staff > 1 ? 1.32 : 1.08)); g.stroke(); if (staff > 1) { g.fillStyle = 'rgba(150,150,156,.9)'; g.beginPath(); g.moveTo(x + dir * h * .2, GY - h * 1.42); g.lineTo(x + dir * h * .215, GY - h * 1.3); g.lineTo(x + dir * h * .185, GY - h * 1.3); g.closePath(); g.fill(); } }
    manM(g, x, GY, h, dir, { pose: walk && !reduced ? 1 : 0, ph, bow, rx: dir * -.02, ry: -.012 }, col, rim);
    g.globalAlpha = 1;
  };
  const night1 = p < .5, night2 = p >= .5 && p < .9;
  // outside: the two gatekeepers by night; 'Ali b. Khalid walks up, humours them, goes in
  if (night1 || night2) {
    person(U(-.34), night1 && p > .055 && p < .082 ? -1 : (p >= .082 && night1 ? 1 : -1), 1, false, 0, 0, out, warm, 1);
    person(U(-.2), -1, 1, false, 0, 0, out, warm, 1);
  }
  if (night1 && p < .108) {
    const k1 = ease.io(seg(p, -.02, .055)), k2 = ease.io(seg(p, .092, .106)), x = p < .092 ? mix(U(-.62), U(-.44), k1) : mix(U(-.44), gateX, k2);
    person(x, 1, 1 - seg(p, .1, .108), (k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1), p > .058 && p < .085 ? .25 : 0, T * 6, 'rgb(30,22,20)', warm, 0, fh * .98);
  }
  // dawn: the guards and the people at the gate; 'Ali b. Khalid comes early
  const cA = seg(p, .9, .925);
  if (cA > 0) {
    CROWD.forEach(([u, dir, s, sp], i) => person(U(u), dir, cA, false, 0, i, rgb(mixc([22, 16, 16], [44, 30, 28], dawn)), warm, sp ? 2 : 0, fh * s));
    const k = ease.io(seg(p, .915, .96));
    person(mix(U(-.64), U(-.47), k), 1, seg(p, .905, .915), k > 0 && k < 1, 0, T * 6, rgb(mixc([30, 22, 20], [52, 36, 32], dawn)), warm, 0, fh * .98);
  }
  // inside the cell (clipped to it): the man in irons, 'Ali b. Khalid before him, the sheet; at dawn the irons alone
  g.save(); g.beginPath(); g.rect(cx0, iy, cx1 - cx0, GY - iy); g.clip();
  const prX = U(.15), base = GY - fl * .45, aX = U(.31), ringX = U(.06), ringY = GY - fl - WH * .12;
  const inRim = `rgba(236,150,86,${(.5 * Math.max(lamp, .25)).toFixed(3)})`;
  const prA = 1 - seg(p, .888, .896);
  if (prA > 0 && p < .9) {
    g.globalAlpha = prA; sit(g, prX + fh * .02, base - fh * .012, fh, inRim); sit(g, prX, base, fh, 'rgb(28,20,18)');
    irons(g, prX, base, fh, ringX, ringY, false); g.globalAlpha = 1;
  }
  if (p >= .896) irons(g, prX, base, fh, ringX, ringY, true);
  // 'Ali b. Khalid inside: he comes in and sits; by the second night he is sitting there; he gets up and goes
  if (p > .112 && p < .875 && (night1 || night2)) {
    const tc = 'rgb(150,140,124)';
    if (night1 && p < .132) { const k = ease.io(seg(p, .116, .13)); g.globalAlpha = seg(p, .112, .122); manM(g, mix(U(.08), aX, k), base, fh * .98, 1, { pose: k > 0 && k < 1 && !reduced ? 1 : 0, ph: T * 6, rx: .02, ry: -.012 }, 'rgb(34,25,22)', inRim); g.globalAlpha = 1; }
    else if (p < .865) { sit(g, aX + fh * .02, base - fh * .012, fh * .98, inRim); sitM(g, aX, base, fh * .98, 'rgb(34,25,22)', tc); }
    else { g.globalAlpha = 1 - seg(p, .866, .875); manM(g, aX - fh * .1 * seg(p, .866, .875), base, fh * .98, -1, { pose: 0, rx: .02, ry: -.012 }, 'rgb(34,25,22)', inRim); g.globalAlpha = 1; }
  }
  // the sheet: from his hand out of the cell (to Ibn al-Zayyat), back with the note on it, then on the floor before him
  if (night2 && p > .8 && p < .9) {
    const hx = prX + fh * .2, hy = base - fh * .42, dx = (prX + aX) / 2, dy = base - fh * 1.1, ex = cx0 - fh * .5, fx = prX + fh * .4, fy = base + fl * .2;
    let x, y, s = fh * .3, r = -.15, k = 0, a = seg(p, .8, .81);
    if (p < .835) { const m = ease.io(seg(p, .815, .833)); x = mix(hx, ex, m); y = mix(hy, hy - fh * .2, m); }
    else if (p < .862) { const m = ease.io(seg(p, .838, .852)); x = mix(ex, dx, m); y = mix(hy - fh * .2, dy, m); s = mix(fh * .3, fh * .55, m); r = mix(-.15, 0, m); k = 1; }
    else { const m = ease.io(seg(p, .862, .872)); x = mix(dx, fx, m); y = mix(dy, fy, m); s = mix(fh * .55, fh * .26, m); r = mix(0, 1.35, m); k = 1; }
    sheet(g, x, y, s, r, a * (1 - seg(p, .885, .895)), k);
  }
  // dawn: the keeper of the prison and the head of the guard look at the irons (who stands where is art)
  if (cA > 0) { const c = rgb(mixc([26, 18, 17], [52, 36, 32], dawn)), rm = 'rgba(255,214,160,.3)'; g.globalAlpha = cA; manM(g, U(.07), base, fh, 1, { pose: 0, bow: .18, rx: -.02, ry: -.012 }, c, rm); manM(g, U(.29), base, fh * .97, -1, { pose: 0, bow: .18, rx: .02, ry: -.012 }, c, rm); g.globalAlpha = 1; }
  g.restore();
  // the dark between the lamp going out and the dawn
  const dk = seg(p, .872, .89) * (1 - seg(p, .9, .93));
  if (dk > 0) { g.fillStyle = `rgba(4,3,6,${(.86 * dk).toFixed(3)})`; g.fillRect(0, 0, W, H); }
}
S.sham = {
  init(el, st) {
    st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d');
    st.job = relief(innerWidth > 640 ? 50 : 40); // painted in the background, a few ms at a time
    const tick = () => { if (!st.job.step(10)) setTimeout(tick, 30); };
    setTimeout(tick, 900);
  },
  frame(p, t, el, st) {
    el.classList.toggle('en-gl', !!window.EN?.on && p >= .9575); // English runs about twice the Arabic: the last panel shows its words, then its gloss alone (sham.css)
    const F = window.SCENES.shayba && window.SCENES.shayba.F; if (!F) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    if (!st.tex) { st.job.step(1e9); st.tex = st.job.c; }
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the picture keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t;
    const capW = wide ? Math.min(W * .45, 33 * 16 + W * .04 + 56) : 0;
    const mapA = seg(p, .15, .19) * (1 - seg(p, .765, .8));
    const reset = (c) => { c.setTransform(d, 0, 0, d, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash([]); };
    reset(g); g.fillStyle = '#0a0a10'; g.fillRect(0, 0, W, Hc); g.translate(0, oy);
    if (mapA < 1) drawPrison(g, p, T, W, H, wide, capW, F, st, d);
    if (mapA >= 1) drawMap(g, p, T, W, H, wide, capW, F, st);
    else if (mapA > 0) { // the cross-fade: the map on its own layer, laid over the prison
      const L = st.layer || (st.layer = document.createElement('canvas'));
      if (L.width !== cv.width || L.height !== cv.height) { L.width = cv.width; L.height = cv.height; }
      const c = L.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, L.width, L.height); reset(c); c.translate(0, oy);
      drawMap(c, p, T, W, H, wide, capW, F, st);
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = mapA; g.drawImage(L, 0, 0); reset(g); g.translate(0, oy);
    }
    // the caption column's side darkens; a vignette
    const ax1 = wide ? W - capW - 24 : W, cx = wide ? ax1 / 2 : W / 2, cy = wide ? H * .5 : H * .7;
    if (wide) { const q = g.createLinearGradient(ax1 - 30, 0, W, 0); q.addColorStop(0, 'rgba(10,9,14,0)'); q.addColorStop(1, 'rgba(10,9,14,.55)'); g.fillStyle = q; g.fillRect(ax1 - 30, 0, W - ax1 + 30, H); }
    const q = g.createRadialGradient(cx, cy, Math.min(W, H) * .32, cx, cy, Math.hypot(W, H) * .72); q.addColorStop(0, 'rgba(5,4,6,0)'); q.addColorStop(1, 'rgba(5,4,6,.55)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
