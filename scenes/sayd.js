(() => {
// مسألة الصيد (al-Irshad 2:281–286, al-Hasan b. Muhammad b. Sulayman ← 'Ali b. Ibrahim ← his father ← al-Rayyan b.
// Shabib). The 'Abbasids put Yahya b. Aktham, the chief judge, up to test him; he comes out, nine years and months old,
// and sits between the two cushions, Yahya before him, the people standing in their ranks, al-Ma'mun on a seat joined to
// his; Yahya asks of a muhrim who killed game; he answers with eleven questions back and Yahya is lost; then the khutba,
// the dowry of Fatima, and the silver boat drawn in on a cart. Ported from the approved draft (proto/preview/_script.js,
// drawSayd). al-Jawad only by Holy.draw (who 'jawad', child: true); everyone else a faceless man (S.shayba.F: manM, sit);
// al-Ma'mun seated, seen from behind.
//   0–.345   (a) caption 1: the hall; he walks in from the left and sits between the cushions (a .08–.52); Yahya walks
//            in and sits before him (a .5–.82); «في محرمٍ قتل صيداً؟» over Yahya (a .86–.95, gone by b .1)
//   .345–.675 (b) caption 2: the eleven forks light one by one off his head, right to left as they are read
//            (b .04–.7); «فتحيّر يحيى» over Yahya (b .76–.84, gone by c .1)
//   .675–1   (c) caption 3 and the gloss: the forks fade (c .02–.14); the dowry over him (c .12–.22, gone by .58); the
//            silver boat on its cart drawn in from the left by three servants on silk ropes (c .35–.85), then still
//   reduced motion (data-rest .65): the forks lit, Yahya lost
// Invented: the forks drawn as boughs of light and their short labels, the wall of niches and its lamps, the number in
// the ranks, the boat's shape, the number of servants. Canvas words: the draft's labels, nothing else.
const R1 = rng(283);
const RANKS = Array.from({ length: 15 }, (_, i) => ({ u: i / 14, s: .9 + R1() * .14, dy: R1() * 5 }));
const FORKS = ['حِلّ · حرم', 'عالم · جاهل', 'عمد · خطأ', 'حرّ · عبد', 'صغير · كبير', 'مبتدئ · معيد', 'طير · غيره', 'صغاره · كباره', 'مصرّ · نادم', 'ليل · نهار', 'عمرة · حجّ'];
const PA = .345, PB = .675;

S.sayd = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    el.classList.toggle('en-gl', !!window.EN?.on && p >= .855); // English runs about twice the Arabic: the last panel shows its words, then its gloss alone (sayd.css)
    const Fk = window.SCENES.shayba && window.SCENES.shayba.F; if (!Fk) return; // the local S below is the scene's scale
    const { glow, manM, sit, label } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0b070b'; g.fillRect(0, 0, W, Hc);
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the hall keeps one screen at the stage's foot
    g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t;
    const ph = p < PA ? 'a' : p < PB ? 'b' : 'c', a = seg(p, 0, PA), b = seg(p, PA, PB), c = seg(p, PB, 1);
    const M = Math.min(W, H), S = wide ? Math.min(M, W * .58) : M;
    const cx0 = wide ? W * .3 : W * .5, py = wide ? H * .84 : H * .86, fh = S * .25;
    // the hall: a dark wall of niches, a lamp in each (art)
    let q = g.createLinearGradient(0, 0, 0, py); q.addColorStop(0, '#0b070b'); q.addColorStop(1, '#2b1524');
    g.fillStyle = q; g.fillRect(0, -oy, W, py + oy);
    const nw = S * .2, nt = py - S * .52;
    for (let i = -6; i <= 10; i++) {
      const nx = cx0 + i * nw * 1.25; if (nx < -nw || nx > W + nw) continue;
      g.fillStyle = '#180d15'; g.beginPath(); g.moveTo(nx - nw / 2, py); g.lineTo(nx - nw / 2, nt); g.arc(nx, nt, nw / 2, Math.PI, 0); g.lineTo(nx + nw / 2, py); g.closePath(); g.fill();
      const fl = reduced ? 1 : .9 + .1 * Math.sin(T * 4.1 + i * 1.7);
      g.globalCompositeOperation = 'lighter'; glow(g, nx, nt + S * .02, S * .16, '255,190,130', .14 * fl); g.globalCompositeOperation = 'source-over';
      g.fillStyle = `rgba(255,214,160,${(.85 * fl).toFixed(3)})`; g.beginPath(); g.arc(nx, nt + S * .02, Math.max(1.3, S * .006), 0, TAU); g.fill();
    }
    q = g.createLinearGradient(0, py, 0, H); q.addColorStop(0, '#3b1b2d'); q.addColorStop(1, '#0b080b');
    g.fillStyle = q; g.fillRect(0, py, W, H - py + 2);
    g.strokeStyle = 'rgba(201,165,78,.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, py + .5); g.lineTo(W, py + .5); g.stroke();
    const boyX = cx0 + S * .07, dh = S * .028, mX = boyX + S * .27, yX = boyX - S * .27;
    // «وقام الناس في مراتبهم»: a standing rank along the wall (their number is art)
    RANKS.forEach((r, i) => { const x = cx0 - S * .47 + r.u * S * .94; manM(g, x, py - S * .012 + r.dy * .3, fh * .74 * r.s, x < boyX ? 1 : -1, {}, '#1f111b'); });

    const fn = Math.max(10.5, Math.min(13, S * .024)), fq = Math.max(13, Math.min(21, S * .04)), dim = '170,160,166';
    // his seat with its two cushions («مسورتان»), and al-Ma'mun's seat joined to it («في دستٍ متّصلٍ بدست أبي جعفر»)
    const dast = (x, hw, col) => { g.fillStyle = col; g.fillRect(x - hw, py - dh, hw * 2, dh + 2); g.fillStyle = 'rgba(201,165,78,.55)'; g.fillRect(x - hw, py - dh, hw * 2, 1.5); };
    dast(boyX, S * .14, '#4d2136'); dast(mX, S * .13, '#3a1929');
    for (const sd of [-1, 1]) { g.fillStyle = '#763350'; g.beginPath(); g.ellipse(boyX + sd * S * .098, py - dh - S * .036, S * .028, S * .04, 0, 0, TAU); g.fill(); }
    sit(g, mX, py - dh, fh * 1.02, '#0a0609');
    label(g, 'المأمون', mX, py + fn * 1.7, fn, .75, dim, FONT.ui);
    // he comes out and sits between the cushions; then Yahya sits before him
    const bIn = reduced ? 1 : ease.io(seg(a, .08, .5)), seated = reduced || ph !== 'a' || a >= .52;
    if (window.Holy) {
      if (seated) Holy.draw(g, { who: 'jawad', pose: 'sit', child: true, x: boyX, y: py - dh, h: fh * .78, t: T, amb: .55, glow: .6 });
      else Holy.draw(g, { who: 'jawad', pose: bIn > 0 && bIn < 1 ? 'walk' : 'stand', child: true, x: mix(cx0 - S * .62, boyX, bIn), y: py - dh * seg(bIn, .85, 1), h: fh * .78, t: T, phase: (T * .8) % 1, amb: .55, glow: .6 });
    }
    const yIn = reduced || ph !== 'a' ? 1 : ease.io(seg(a, .5, .8)), ySeated = reduced || ph !== 'a' || a >= .82;
    if (ySeated) { sit(g, yX, py, fh, '#090508'); label(g, 'يحيى بن أكثم', yX, py + fn * 1.7, fn, .75 * (ph === 'c' ? 1 - seg(c, .3, .42) : 1), dim, FONT.ui); }
    else if (yIn > 0) manM(g, mix(cx0 - S * .7, yX, yIn), py, fh, 1, { pose: yIn < 1 ? 1 : 0, ph: T * 6 }, '#090508');
    label(g, 'في محرمٍ قتل صيداً؟', yX, py - fh * .78, fq, reduced ? 0 : ph === 'a' ? seg(a, .86, .95) : ph === 'b' ? 1 - seg(b, 0, .1) : 0, '235,233,228');
    label(g, 'فتحيّر يحيى', yX, py - fh * .78, fq, reduced ? 1 : ph === 'b' ? seg(b, .76, .84) : ph === 'c' ? 1 - seg(c, 0, .1) : 0, '204,194,200');

    // (b) one question, eleven forks: drawn as boughs of light off his head (art; the words are the report's)
    const tk = reduced ? 1 : ph === 'b' ? 1 : ph === 'c' ? 1 - seg(c, .02, .14) : 0;
    if (tk > 0) {
      const en = window.EN?.on, hd = [boyX, py - dh - fh * .62], cols = en && !wide ? 3 : 4, gx0 = W * .03, gw = wide ? W * .54 : W * .94; // English on a phone: the pairs run wider, three to a row
      const top0 = wide ? H * .16 : en ? H * .66 : H * .6, rowH = wide ? H * .085 : en ? H * .032 : H * .042, ff = Math.max(11, Math.min(16, S * .03));
      const lastRow = Math.floor((FORKS.length - 1) / cols), shift = (cols - (FORKS.length % cols || cols)) / 2; // the short last row sits centred
      g.globalCompositeOperation = 'lighter'; glow(g, hd[0], hd[1], S * .22, '243,200,110', .2 * tk); g.globalCompositeOperation = 'source-over';
      FORKS.forEach((f, i) => {
        const k = (ph === 'b' && !reduced ? seg(b, .04 + i * .06, .1 + i * .06) : 1) * tk; if (k <= 0) return;
        const row = Math.floor(i / cols), col = i % cols;
        const u = (col + .5 + (row === lastRow ? shift : 0)) * gw / cols, x = en ? gx0 + u : gx0 + gw - u, y = top0 + row * rowH; // right to left, as it is read (English: left to right)
        g.strokeStyle = `rgba(214,176,86,${(.4 * k).toFixed(3)})`; g.lineWidth = 1.1; g.beginPath(); g.moveTo(hd[0], hd[1]); g.quadraticCurveTo(hd[0], y + rowH * .9, x, y + ff * .7); g.stroke();
        g.fillStyle = `rgba(243,217,143,${(.95 * k).toFixed(3)})`; g.beginPath(); g.arc(x, y + ff * .7, 2.2, 0, TAU); g.fill();
        label(g, f, x, y, ff, k, '243,217,143', FONT.ui);
      });
    }
    // (c) the dowry, then the silver boat on its cart, drawn in with ropes of silk (its shape is art)
    if (ph === 'c' && !reduced) {
      label(g, 'مهر جدّته فاطمة (ع): خمسمائة درهم', boyX, py - dh - fh * .98, fq, seg(c, .12, .22) * (1 - seg(c, .5, .58)));
      const k = ease.io(seg(c, .35, .85)), by2 = py + S * (wide ? .1 : .11), bl = S * (wide ? .24 : .3), bx = mix(-bl, S * (wide ? .18 : .2), k), sv = '#0a0609';
      const prow = [bx + bl * .52, by2 - S * .085], walking = k > 0 && k < 1;
      for (let i = 0; i < 3; i++) {
        const sx = bx + bl * .5 + S * (.06 + i * .055), mh = fh * .7, bob = walking ? Math.sin(T * 7 + i * 2) * 1.2 : 0;
        g.strokeStyle = 'rgba(214,186,150,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(prow[0], prow[1]); g.quadraticCurveTo((prow[0] + sx) / 2, by2 - S * .03, sx - mh * .1, by2 - mh * .58); g.stroke();
        manM(g, sx, by2 + bob, mh, 1, { pose: walking ? 1 : 0, ph: T * 6 + i * 2, bow: .3 }, sv);
      }
      g.fillStyle = '#2a1820'; g.fillRect(bx - bl * .46, by2 - S * .03, bl * .92, S * .01);
      for (const wx of [-.3, .3]) { g.strokeStyle = '#8a7a6a'; g.lineWidth = Math.max(1.5, S * .005); g.beginPath(); g.arc(bx + wx * bl, by2 - S * .017, S * .017, 0, TAU); g.stroke(); }
      q = g.createLinearGradient(0, by2 - S * .11, 0, by2 - S * .03); q.addColorStop(0, '#eef0f4'); q.addColorStop(1, '#7f858f');
      g.fillStyle = q; g.beginPath(); g.moveTo(bx - bl * .5, by2 - S * .1); g.quadraticCurveTo(bx - bl * .34, by2 - S * .03, bx, by2 - S * .03);
      g.quadraticCurveTo(bx + bl * .36, by2 - S * .03, prow[0], prow[1] - S * .03); g.lineTo(prow[0] - bl * .05, prow[1] + S * .012); g.quadraticCurveTo(bx, by2 - S * .062, bx - bl * .44, by2 - S * .078); g.closePath(); g.fill();
      g.globalCompositeOperation = 'lighter'; glow(g, bx, by2 - S * .07, S * .18, '226,206,170', .14); g.globalCompositeOperation = 'source-over';
      label(g, 'سفينةٌ من فضّة، مملوءةٌ من الغالية', Math.max(bx, fn * 9), by2 + fn * 1.7, fn, k > .3 ? .8 : 0, '190,186,192', FONT.ui);
    }
    q = g.createRadialGradient(cx0, py - fh * .6, M * .3, cx0, py - fh * .6, Math.hypot(W, H) * .75);
    q.addColorStop(0, 'rgba(6,4,6,0)'); q.addColorStop(1, 'rgba(6,4,6,.42)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
