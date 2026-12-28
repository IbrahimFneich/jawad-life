(() => {
// السدرة (al-Kafi 1:497 h10, Ahmad b. Idris ← Muhammad b. Hassan ← Abu Hashim al-Ja'fari; al-Irshad 2:288–289, no
// chain). al-Kafi: he prayed with them in the mosque of al-Musayyab; the sidr in the mosque was dry and leafless; he
// called for water and made ready under it; it lived, came into leaf and bore that year. al-Irshad: leaving Baghdad for
// Medina, seen off by the people, he reached the house of al-Musayyab at sunset; a lote tree in its court had not yet
// borne; he made wudu at its foot from a jug, led the maghrib; coming out, the people saw it in fruit, sweet and stoneless,
// and he went on that hour to Medina. Ported from the approved draft (proto/preview/_script.js, drawSidra). al-Jawad, a
// youth, only by Holy.draw (who 'jawad'); the people faceless men (S.shayba.F: manM, sit).
//   0–.5   (a) caption 1 (al-Kafi): the sun goes down (dusk 0–.62 of p); he rides in at the gate with the people behind
//          him (a .04–.38), gets down and walks to the tree (a .44–.68), bends at its foot (a .74–.94), the water there
//          (a .76–.92); «فدعا بماءٍ وتهيّأ تحت السدرة» over the tree (a .78–.88, gone by b .12)
//   .5–1   (b) caption 2 (al-Irshad) and the gloss: he goes to the qibla and leads the prayer, the people in a row behind
//          (b 0–.58); the tree comes into leaf (b .1–.58) and fruit (b .46–.8); he walks back to the gate (b .6–.8) as
//          the people gather under the tree (b .56–.74); «نبقاً حلواً لا عجم له» over it (b .74–.84, held); he rides out
//          to the left (b .84–1)
//   reduced motion (data-rest .9): the tree in fruit, the people under it, he at the gate
// Invented: the mosque's court, gate, qibla niche and lamp, the town beyond, the mule he gets down from, the number of
// people and their places, the number of rak'as drawn, how fast the leaves come; the sunset is al-Irshad's and is drawn
// under al-Kafi's caption too. Canvas words: the draft's two labels, nothing else. Umm al-Fadl (with him in al-Irshad's
// telling) is not drawn.
const R2 = rng(497);
const STARS = Array.from({ length: 140 }, () => ({ x: R2(), y: Math.pow(R2(), 1.3), r: .4 + R2(), a: .2 + R2() * .5, sp: .5 + R2(), ph: R2() * TAU }));
const ROOFS = Array.from({ length: 12 }, (_, i) => ({ u: i / 12 + R2() * .03, w: .06 + R2() * .05, h: .3 + R2() * .7, dome: R2() > .7 }));
// the tree is grown once, bare; its tips carry the leaves and the fruit
const TREE = [], TIPS = [];
(function grow(x, y, ang, len, wd, d) {
  const x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len;
  TREE.push([x, y, x1, y1, wd]);
  if (d < 4) TIPS.push([x1, y1, R2(), R2()]);
  if (d === 0) return;
  const n = d > 3 ? 2 : (R2() > .5 ? 3 : 2);
  for (let i = 0; i < n; i++) grow(x1, y1, ang + (i - (n - 1) / 2) * (.55 + R2() * .25) + (R2() - .5) * .3, len * (.66 + R2() * .1), wd * .64, d - 1);
})(0, 0, -Math.PI / 2, .3, .055, 5);
// the people about him; GATH: their places under the tree at the end (their number is art)
const GATH = [-.26, -.19, -.13, .11, .17, .23, .29];

S.sidra = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    el.classList.toggle('en-gl', !!window.EN?.on && p >= .775); // English runs about twice the Arabic: the last panel shows its words, then its gloss alone (sidra.css)
    const Fk = window.SCENES.shayba && window.SCENES.shayba.F; if (!Fk) return; // the local S below is the scene's scale
    const { glow, manM, sit, beast, label, stars, rgb, mixc } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the court keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t;
    const ph = p < .5 ? 'a' : 'b', a = seg(p, 0, .5), b = seg(p, .5, 1);
    const M = Math.min(W, H), S = wide ? Math.min(M, W * .58) : M;
    const vx = wide ? W * .33 : W * .5, py = wide ? H * .84 : H * .86, fh = S * .22;
    const dusk = ease.io(seg(p, 0, .62)); // «عند مغيب الشمس», then night
    let q = g.createLinearGradient(0, 0, 0, oy + py);
    q.addColorStop(0, rgb(mixc([44, 25, 46], [10, 7, 12], dusk))); q.addColorStop(.6, rgb(mixc([150, 70, 98], [34, 18, 36], dusk))); q.addColorStop(1, rgb(mixc([238, 152, 124], [86, 41, 68], dusk)));
    g.fillStyle = q; g.fillRect(0, 0, W, oy + py);
    g.translate(0, oy);
    stars(g, STARS, W, py * .6, T, dusk * 1.3 - .4);
    const gateX = vx - S * .42, tx = vx - S * .02, qx = vx + S * .4, th = S * .5;
    const sunx = gateX + S * .2, suny = mix(py - S * .27, py + S * .05, ease.io(seg(p, 0, .42)));
    g.globalCompositeOperation = 'lighter'; glow(g, sunx, Math.min(suny, py), S * .7, '255,170,130', .3 * (1 - dusk * .85)); g.globalCompositeOperation = 'source-over';
    g.fillStyle = `rgba(255,216,172,${(.95 * (1 - dusk * .5)).toFixed(3)})`; g.beginPath(); g.arc(sunx, suny, S * .03, 0, TAU); g.fill();
    // the town beyond (art)
    g.fillStyle = rgb(mixc([70, 34, 50], [22, 12, 22], dusk));
    for (const r of ROOFS) { const rx = r.u * W, rw = r.w * W, rh = S * .1 * r.h; g.fillRect(rx, py - rh, rw + 1, rh); if (r.dome) { g.beginPath(); g.arc(rx + rw / 2, py - rh, rw * .3, Math.PI, TAU); g.fill(); } }
    q = g.createLinearGradient(0, py, 0, H); q.addColorStop(0, rgb(mixc([92, 48, 52], [38, 20, 30], dusk))); q.addColorStop(1, '#0b080b');
    g.fillStyle = q; g.fillRect(0, py, W, H - py + 2);
    // the court of the mosque: its back wall, the gate he comes in by, the qibla wall with its niche and lamp (art)
    const wallC = rgb(mixc([56, 28, 40], [24, 13, 22], dusk)), postC = rgb(mixc([40, 20, 30], [16, 9, 15], dusk));
    g.fillStyle = wallC; g.fillRect(gateX, py - S * .17, qx - gateX, S * .17);
    g.fillStyle = postC; g.fillRect(qx, py - S * .4, S * .05, S * .4);
    g.fillStyle = '#0a0609'; g.beginPath(); g.moveTo(qx - S * .075, py); g.lineTo(qx - S * .075, py - S * .17); g.quadraticCurveTo(qx - S * .037, py - S * .25, qx, py - S * .17); g.lineTo(qx, py); g.closePath(); g.fill(); g.strokeStyle = 'rgba(201,165,78,.4)'; g.lineWidth = 1; g.stroke();
    const lampx = qx - S * .11, lampy = py - S * .3, fl = reduced ? 1 : .92 + .08 * Math.sin(T * 5.1);
    g.globalCompositeOperation = 'lighter'; glow(g, lampx, lampy, S * .3, '255,190,120', .22 * dusk * fl); g.globalCompositeOperation = 'source-over';
    g.fillStyle = `rgba(255,220,170,${((.3 + .6 * dusk) * fl).toFixed(3)})`; g.beginPath(); g.arc(lampx, lampy, Math.max(1.5, S * .007), 0, TAU); g.fill();
    for (const sd of [-1, 1]) { g.fillStyle = postC; g.fillRect(gateX + sd * S * .07 - S * .015, py - S * .3, S * .03, S * .3); }
    g.strokeStyle = postC; g.lineWidth = S * .03; g.beginPath(); g.arc(gateX, py - S * .3, S * .07, Math.PI, 0); g.stroke();

    // where he is
    const wX = tx - S * .13, prayX = tx + S * .2, x00 = Math.min(-S * .12, gateX - S * .5), amb = .62 - .3 * dusk, pc = rgb(mixc([26, 13, 20], [9, 6, 9], dusk));
    let X, pose, flip = false, alpha = 1, riding = false;
    if (reduced) { X = gateX + S * .02; pose = 'stand'; flip = true; }
    else if (ph === 'a') {
      if (a < .4) { X = mix(x00, gateX, ease.io(seg(a, .04, .38))); pose = 'ride'; riding = true; }
      else if (a < .7) { const k = ease.io(seg(a, .44, .68)); X = mix(gateX + S * .02, wX, k); pose = k > 0 && k < 1 ? 'walk' : 'stand'; }
      else { X = wX; pose = a > .74 && a < .94 ? 'ruku' : 'stand'; }
    } else if (b < .58) {
      const k = ease.io(seg(b, 0, .06)); X = mix(wX, prayX, k);
      pose = k < 1 ? 'walk' : b < .14 ? 'stand' : b < .22 ? 'ruku' : b < .36 ? 'sujud' : b < .42 ? 'stand' : b < .5 ? 'sujud' : 'stand';
    } else if (b < .82) { const k = ease.io(seg(b, .6, .8)); X = mix(prayX, gateX + S * .02, k); pose = k > 0 && k < 1 ? 'walk' : 'stand'; flip = true; }
    else { X = mix(gateX, x00, ease.io(seg(b, .84, 1))); pose = 'ride'; riding = true; flip = true; alpha = 1 - seg(b, .95, 1); }
    // those who saw him off («ومعه الناس يشيّعونه»), then the row behind him at the prayer, then about the tree
    const bb = reduced ? 1 : b;
    for (let i = 0; i < 7; i++) {
      const stop = gateX + S * (.1 + (i % 4) * .05), row = prayX - S * (.1 + i * .055), dy = (i % 2 ? 4 : -2), mh = fh * .9;
      let fx, bow = 0, low = false, moving = false, dir = 1;
      if (ph === 'a' && !reduced) { fx = Math.min((a < .4 ? X : gateX) - S * (.14 + i * .06), stop); moving = a > .04 && a < .4 && fx < stop; }
      else if (bb < .56) { const k = ease.io(seg(bb, 0, .07)); fx = mix(stop, row, k); moving = k > 0 && k < 1; bow = bb >= .14 && bb < .22 ? 1.5 : 0; low = (bb >= .22 && bb < .36) || (bb >= .42 && bb < .5); }
      else { const k = ease.io(seg(bb, .56, .74)); fx = mix(row, tx + S * GATH[i], k); moving = k > 0 && k < 1; dir = k >= 1 && GATH[i] > 0 ? -1 : 1; }
      if (low) sit(g, fx, py + dy, mh * .78, pc);
      else manM(g, fx, py + dy, mh, dir, { pose: moving ? 1 : 0, ph: T * 6 + i * 1.3, bow, rx: .02, ry: -.012 }, pc, `rgba(255,170,140,${(.16 * (1 - dusk * .6)).toFixed(3)})`);
    }
    // the tree: dry (a), then in leaf and in fruit (b)
    const leaf = reduced ? 1 : ph === 'b' ? ease.io(seg(b, .1, .58)) : 0, fruit = reduced ? 1 : ph === 'b' ? ease.io(seg(b, .46, .8)) : 0;
    g.strokeStyle = rgb(mixc([40, 22, 22], [18, 11, 13], dusk)); g.lineCap = 'round';
    for (const [x0, y0, x1, y1, wd] of TREE) { g.lineWidth = Math.max(1, wd * th); g.beginPath(); g.moveTo(tx + x0 * th, py + y0 * th); g.lineTo(tx + x1 * th, py + y1 * th); g.stroke(); }
    if (leaf > 0) for (const [x, y, r1, r2] of TIPS) {
      const k = c01((leaf - r1 * .6) / .4); if (k <= 0) continue;
      g.fillStyle = rgb(mixc([58, 96, 52], [98, 138, 72], r2), .94);
      for (let j = 0; j < 3; j++) { const an = r1 * TAU + j * 2.1; g.beginPath(); g.ellipse(tx + x * th + Math.cos(an) * th * .016, py + y * th + Math.sin(an) * th * .012, th * .024 * k, th * .012 * k, an, 0, TAU); g.fill(); }
      const kf = r2 > .5 ? c01((fruit - r1 * .5) / .5) : 0;
      if (kf > 0) { g.fillStyle = 'rgba(232,160,60,.98)'; g.beginPath(); g.arc(tx + x * th + th * .012, py + y * th + th * .022, Math.max(1.4, th * .011 * kf), 0, TAU); g.fill(); }
    }
    // the jug («بكوزٍ فيه ماء»), and the water at the foot of the tree
    g.fillStyle = '#5a3a2a'; g.beginPath(); g.ellipse(tx - S * .05, py - S * .014, S * .012, S * .016, 0, 0, TAU); g.fill(); g.fillRect(tx - S * .054, py - S * .036, S * .008, S * .012);
    const wet = reduced ? 0 : ph === 'a' ? seg(a, .76, .92) : 1 - seg(b, .1, .5);
    if (wet > 0) {
      const pulse = .8 + .2 * Math.sin(T * 2.2);
      g.globalCompositeOperation = 'lighter'; glow(g, tx - S * .03, py, S * .14, '170,214,236', .26 * wet * pulse); g.globalCompositeOperation = 'source-over';
      g.fillStyle = `rgba(190,226,244,${(.6 * wet).toFixed(3)})`; g.beginPath(); g.ellipse(tx - S * .03, py + 2, S * .07 * wet, S * .006, 0, 0, TAU); g.fill();
    }
    if (!riding) beast(g, gateX - S * .08, py + 3, S * .15, pc, 1);
    if (alpha > 0 && window.Holy) Holy.draw(g, { who: 'jawad', pose, mount: 'mule', x: X, y: py, h: riding ? fh * .8 : fh, t: T, phase: (T * .8) % 1, amb, flip, alpha, glow: .4 + .3 * dusk });
    const fs = Math.max(13, Math.min(20, S * .036));
    label(g, 'فدعا بماءٍ وتهيّأ تحت السدرة', tx, py - th * 1.1, fs, reduced ? 0 : ph === 'a' ? seg(a, .78, .88) : 1 - seg(b, 0, .12), '235,233,228');
    label(g, 'نبقاً حلواً لا عجم له', tx, py - th * 1.1, fs * 1.1, reduced ? 1 : ph === 'b' ? seg(b, .74, .84) : 0);
    q = g.createRadialGradient(vx, py - fh * .6, M * .3, vx, py - fh * .6, Math.hypot(W, H) * .75);
    q.addColorStop(0, 'rgba(6,4,6,0)'); q.addColorStop(1, 'rgba(6,4,6,.4)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
