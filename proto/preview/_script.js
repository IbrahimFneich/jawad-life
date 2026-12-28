(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  const TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (k) => (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
  const holy = (g, o) => (window.Holy ? window.Holy.draw(g, o) : null);
  const UI = '"IBM Plex Sans Arabic", "Geeza Pro", sans-serif', NASKH = 'Amiri, "Geeza Pro", serif';
  const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

  // size a canvas to its box; never paint at 0×0 (thumbnail capture, hidden frames)
  function fit(cv) {
    const r = cv.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height);
    if (w < 2 || h < 2) return null;
    if (cv.width !== Math.round(w * DPR) || cv.height !== Math.round(h * DPR)) { cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR); }
    const g = cv.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, w, h);
    return { g, w, h };
  }
  function progress(sec) { const r = sec.getBoundingClientRect(), span = r.height - innerHeight; return span > 0 ? clamp(-r.top / span) : 1; }
  function visible(el) { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }
  function glow(g, x, y, r, c, a) {
    if (r <= 0 || a <= 0) return;
    const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // a faceless standing silhouette; lean shifts the head (a bow)
  function person(g, x, y, hh, col, lean = 0) {
    const r = hh * .07;
    g.fillStyle = col; g.beginPath(); g.moveTo(x - hh * .16, y);
    g.quadraticCurveTo(x - hh * .14, y - hh * .55, x - r * 1.7 + lean, y - hh + r * 3.3);
    g.quadraticCurveTo(x - r * 1.35 + lean, y - hh + r * .1, x + lean, y - hh);
    g.quadraticCurveTo(x + r * 1.35 + lean, y - hh + r * .1, x + r * 1.7 + lean, y - hh + r * 3.3);
    g.quadraticCurveTo(x + hh * .14, y - hh * .55, x + hh * .16, y);
    g.closePath(); g.fill();
  }
  // a faceless seated silhouette, cross-legged; hh is the standing height
  function sitter(g, x, y, hh, col) {
    const r = hh * .072, top = y - hh * .58;
    g.fillStyle = col; g.beginPath(); g.moveTo(x - hh * .25, y);
    g.quadraticCurveTo(x - hh * .27, y - hh * .13, x - hh * .14, y - hh * .19);
    g.quadraticCurveTo(x - hh * .16, top + r * 3.2, x - r * 1.6, top + r * 2.5);
    g.quadraticCurveTo(x, top + r * 1.8, x + r * 1.6, top + r * 2.5);
    g.quadraticCurveTo(x + hh * .16, top + r * 3.2, x + hh * .14, y - hh * .19);
    g.quadraticCurveTo(x + hh * .27, y - hh * .13, x + hh * .25, y);
    g.closePath(); g.fill();
    g.beginPath(); g.ellipse(x, top + r * .9, r * 1.35, r * 1.12, 0, 0, TAU); g.fill();
  }
  // a pale turban on a silhouette's head: the one mark that tells the old man from his companions (art)
  function turban(g, x, y, r) { g.fillStyle = 'rgba(226,220,208,.9)'; g.beginPath(); g.ellipse(x, y, r * 1.35, r * .85, 0, 0, TAU); g.fill(); }
  function stars(g, list, w, hh, t, k = 1) {
    if (k <= 0) return;
    for (const s of list) {
      const a = s.a * Math.min(1, k) * (.65 + .35 * Math.sin(t * s.sp + s.ph));
      g.fillStyle = `rgba(232,236,226,${a})`; g.fillRect(s.x * w, s.y * hh, s.r, s.r);
    }
  }
  // a side-on mule; faces +x, dir -1 mirrors; s = height at the withers
  function beast(g, x, y, s, col, dir = 1) {
    g.save(); g.translate(x, y); g.scale(dir, 1); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
    const legH = s * .52, by = -legH - s * .17;
    [-.32, -.2, .2, .32].forEach((lx) => {
      g.lineWidth = s * .075; g.beginPath(); g.moveTo(lx * s, by + s * .06); g.lineTo(lx * s, -legH * .45); g.stroke();
      g.lineWidth = s * .05; g.beginPath(); g.moveTo(lx * s, -legH * .45); g.lineTo(lx * s, -s * .02); g.stroke();
    });
    g.beginPath(); g.ellipse(0, by, s * .46, s * .2, 0, 0, TAU); g.fill();
    const nx = s * .34, ny = by - s * .06, hx = s * .6, hy = by - s * .4;
    g.lineWidth = s * .2; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(s * .46, by - s * .2, hx, hy); g.stroke();
    g.beginPath(); g.ellipse(hx + s * .1, hy + s * .07, s * .17, s * .075, .55, 0, TAU); g.fill();
    g.lineWidth = s * .035; [[-.02, .16], [.03, .14]].forEach(([ex, el]) => { g.beginPath(); g.moveTo(hx + ex * s, hy - s * .04); g.lineTo(hx + ex * s - s * .03, hy - s * (el + .04)); g.stroke(); });
    g.lineWidth = s * .04; g.beginPath(); g.moveTo(-s * .44, by - s * .05); g.quadraticCurveTo(-s * .56, by + s * .1, -s * .5, by + s * .3); g.stroke();
    g.restore();
  }
  function label(g, txt, x, y, size, a, col = '243,217,143', font = NASKH, align = 'center') {
    if (a <= 0) return;
    g.font = `${size}px ${font}`; g.textAlign = align; g.textBaseline = 'alphabetic'; g.direction = 'rtl';
    g.shadowColor = 'rgba(8,5,8,.85)'; g.shadowBlur = size * .55;
    g.fillStyle = `rgba(${col},${a})`; g.fillText(txt, x, y); g.shadowBlur = 0;
  }

  // ---------- hero: the Prophet's Mosque, «هذه الشيبة» (al-Kafi 1:322): the old uncle of his father rises to the boy ----------
  const R0 = rng(195);
  const MATES = Array.from({ length: 6 }, (_, i) => ({ dx: -.15 - i * .112 - R0() * .02, dy: (i % 2 ? 6 : -1) + R0() * 3, s: .92 + R0() * .1 }));
  const CYC = 36;   // seconds: he comes in → the old man springs up, unshod, uncloaked → kisses his hand → «اجلس» / «كيف أجلس» → back to his place → the rebuke → «بل أنا له عبد»
  function drawHero(g, w, h, t) {
    const wide = w >= 820, H = Math.min(h, innerHeight - (wide ? 70 : 0));
    const U = wide ? Math.min(w * .42, H * .78) : Math.min(w * .95, Math.min(h * .36, innerHeight * .4) / 1.34);
    const vx = wide ? w * .27 : w * .52, gy = wide ? H * .84 : h * .955;
    const s = RM ? .3 : (window.__jwS ?? (t % CYC) / CYC), T = RM ? 0 : t;   // __jwS: a dev hook to freeze the cycle for stills
    // the court beyond the arcade at the end of the day (art: the report names the mosque, not the hour)
    g.fillStyle = '#0d080d'; g.fillRect(0, 0, w, h);
    const top = gy - U * 1.0;
    let q = g.createLinearGradient(0, top, 0, gy); q.addColorStop(0, '#1a0e19'); q.addColorStop(.5, '#55263f'); q.addColorStop(1, '#c0718a');
    g.fillStyle = q; g.fillRect(0, top, w, gy - top);
    glow(g, vx - U * .5, gy - U * .05, U * .7, '255,170,150', .35);
    g.fillStyle = '#2b1523'; g.fillRect(0, gy - U * .13, w, U * .13);
    // the arcade: a dark wall with arched bays; the bay over the meeting is centred on vx
    const bw = U * .5, pier = bw * .2, ay = gy - U * .56, rr = (bw - pier) / 2;
    const first = vx - bw / 2 - Math.ceil((vx + bw) / bw) * bw, n = Math.ceil((w - first) / bw) + 1;
    g.fillStyle = '#0d080d'; g.beginPath(); g.rect(0, 0, w, gy);
    for (let i = 0; i < n; i++) { const x0 = first + i * bw + pier / 2, x1 = x0 + bw - pier; g.moveTo(x0, gy); g.lineTo(x0, ay); g.arc((x0 + x1) / 2, ay, rr, Math.PI, 0); g.lineTo(x1, gy); g.closePath(); }
    g.fill('evenodd');
    for (let i = 0; i <= n; i++) {
      const px = first + i * bw, cxb = px + bw / 2, ly = ay - rr * .38, fl = RM ? 1 : .9 + .1 * Math.sin(T * 4.3 + i * 2.1);
      g.fillStyle = '#26141f'; g.fillRect(px - pier * .75, ay - 2, pier * 1.5, 5);
      g.strokeStyle = 'rgba(150,100,70,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cxb, ay - rr); g.lineTo(cxb, ly); g.stroke();
      glow(g, cxb, ly, U * .15, '255,196,130', .2 * fl); g.fillStyle = `rgba(255,220,170,${.9 * fl})`; g.beginPath(); g.arc(cxb, ly, Math.max(1.5, U * .006), 0, TAU); g.fill();
    }
    q = g.createLinearGradient(0, gy, 0, h); q.addColorStop(0, '#2c1722'); q.addColorStop(1, '#0b080b');
    g.fillStyle = q; g.fillRect(0, gy, w, h - gy);

    const fh = U * .3, sil = '#07040a', old = '#2b1a27';
    const seatX = vx - U * .14, boyX1 = vx + U * .34, kissX = boyX1 - fh * .42;
    // he comes in from the right, stands, then goes on past the circle
    const enter = ease(seg(s, .02, .12)), leave = ease(seg(s, .5, .66));
    const bx = lerp(lerp(vx + U * .85, boyX1, enter), vx - U * 1.0, leave);
    const balpha = RM ? 1 : Math.min(seg(s, .02, .05), 1 - seg(s, .62, .66));
    const bwalk = (s > .02 && enter < 1) || (leave > 0 && leave < 1);
    if (balpha > 0) holy(g, { who: 'jawad', pose: bwalk ? 'walk' : 'stand', x: RM ? boyX1 : bx, y: gy, h: fh * .8, t: T, phase: (T * .8) % 1, amb: .5, flip: true, alpha: balpha, glow: .55 });
    // his companions, seated about his place (their number is art)
    for (const m of MATES) sitter(g, seatX + m.dx * U, gy + m.dy, fh * m.s, sil);
    sitter(g, seatX + U * .13, gy + 9, fh * .95, sil);
    // what he left at his place: his sandals, and his cloak («بلا حذاءٍ ولا رداء»)
    const away = s > .1 && s < .61;
    g.fillStyle = '#3a2416'; for (const d of [0, .07]) { g.beginPath(); g.ellipse(seatX + fh * (.3 + d), gy + 5 + d * 30, fh * .05, fh * .022, .2, 0, TAU); g.fill(); }
    if (away) { g.fillStyle = '#40243a'; g.beginPath(); g.ellipse(seatX - fh * .02, gy - fh * .035, fh * .2, fh * .065, 0, 0, TAU); g.fill(); }
    const go = ease(seg(s, .12, .21)), back = ease(seg(s, .5, .6));
    const bow = RM ? 1 : ease(seg(s, .22, .27)) * (1 - ease(seg(s, .42, .47)));
    if (away) {
      const X = lerp(lerp(seatX, kissX, go), seatX, back), hh = fh * (.96 - bow * .12), ln = bow * fh * .2;
      person(g, X, gy, hh, old, ln); turban(g, X + ln, gy - hh + hh * .045, hh * .07);
    } else { sitter(g, seatX, gy, fh, old); turban(g, seatX, gy - fh * .58 + fh * .03, fh * .072); }

    const fs = clamp(U * .042, 12.5, 20), big = clamp(U * .075, 20, 38), hold = RM ? 1 : 1 - seg(s, .965, .995);
    label(g, 'فقبّل يده وعظّمه', (kissX + boyX1) / 2, gy - fh * 1.2, fs, RM ? 1 : seg(s, .24, .28) * (1 - seg(s, .32, .35)), '235,233,228');
    label(g, 'يا عمّ، اجلس رحمك الله', boyX1 + fh * .1, gy - fh * 1.16, fs, RM ? 0 : seg(s, .35, .38) * (1 - seg(s, .47, .5)));
    label(g, 'يا سيّدي، كيف أجلس وأنت قائم؟', kissX - fh * .3, gy - fh * 1.6, fs, RM ? 0 : seg(s, .4, .43) * (1 - seg(s, .47, .5)), '235,233,228');
    label(g, 'أنت عمّ أبيه، وأنت تفعل به هذا الفعل؟!', Math.max(seatX - U * .3, fs * 9.5), gy - fh * .92, fs * .9, RM ? 0 : seg(s, .64, .68) * (1 - seg(s, .76, .79)), '235,233,228');
    const say = RM ? 1 : seg(s, .8, .85);
    if (say > 0) {
      const zx = vx - U * .04, zy = gy - U * .9;
      glow(g, zx, zy - big * .3, U * .4, '243,200,110', .16 * say * hold);
      label(g, 'بل أنا له عبد', zx, zy, big, say * hold);
      label(g, 'لم يؤهّل هذه الشيبة، وأهّل هذا الفتى', zx, zy - big * 1.2, fs, say * hold * .9, '235,233,228');
    }
    const fade = RM ? 0 : 1 - Math.min(seg(s, 0, .035), 1 - seg(s, .975, 1));
    if (fade > 0) { g.fillStyle = `rgba(11,8,11,${fade * .9})`; g.fillRect(0, 0, w, h); }
  }

  // ---------- scene 1: Yahya b. Aktham's question (al-Irshad 2:281–286) ----------
  const R1 = rng(283);
  const RANKS = Array.from({ length: 15 }, (_, i) => ({ u: i / 14, s: .9 + R1() * .14, dy: R1() * 5 }));
  const FORKS = ['حِلّ · حرم', 'عالم · جاهل', 'عمد · خطأ', 'حرّ · عبد', 'صغير · كبير', 'مبتدئ · معيد', 'طير · غيره', 'صغاره · كباره', 'مصرّ · نادم', 'ليل · نهار', 'عمرة · حجّ'];
  function drawSayd(g, w, h, t, p, stage) {
    const ph = p < 1 / 3 ? 'a' : p < 2 / 3 ? 'b' : 'c'; if (stage.dataset.cur !== ph) stage.dataset.cur = ph;
    const wide = w >= 820, M = Math.min(w, h), S = wide ? Math.min(M, w * .58) : M, T = RM ? 1.3 : t;
    const a = seg(p, 0, 1 / 3), b = seg(p, 1 / 3, 2 / 3), c = seg(p, 2 / 3, 1);
    const cx0 = wide ? w * .3 : w * .5, py = wide ? h * .84 : h * .9, fh = S * .25;
    // the hall: a dark wall of niches, a lamp in each (art)
    let q = g.createLinearGradient(0, 0, 0, py); q.addColorStop(0, '#0b070b'); q.addColorStop(1, '#2b1524');
    g.fillStyle = q; g.fillRect(0, 0, w, py);
    const nw = S * .2, nt = py - S * .52;
    for (let i = -5; i <= 9; i++) {
      const nx = cx0 + i * nw * 1.25; if (nx < -nw || nx > w + nw) continue;
      g.fillStyle = '#180d15'; g.beginPath(); g.moveTo(nx - nw / 2, py); g.lineTo(nx - nw / 2, nt); g.arc(nx, nt, nw / 2, Math.PI, 0); g.lineTo(nx + nw / 2, py); g.closePath(); g.fill();
      const fl = RM ? 1 : .9 + .1 * Math.sin(T * 4.1 + i * 1.7);
      glow(g, nx, nt + S * .02, S * .17, '255,190,130', .15 * fl); g.fillStyle = `rgba(255,214,160,${.85 * fl})`; g.beginPath(); g.arc(nx, nt + S * .02, Math.max(1.3, S * .006), 0, TAU); g.fill();
    }
    q = g.createLinearGradient(0, py, 0, h); q.addColorStop(0, '#3b1b2d'); q.addColorStop(1, '#0b080b');
    g.fillStyle = q; g.fillRect(0, py, w, h - py);
    g.strokeStyle = 'rgba(201,165,78,.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, py + .5); g.lineTo(w, py + .5); g.stroke();
    // «وقام الناس في مراتبهم»: a standing rank along the wall (their number is art)
    for (const r of RANKS) person(g, cx0 - S * .47 + r.u * S * .94, py - S * .012 + r.dy * .3, fh * .78 * r.s, '#2a1826');

    const boyX = cx0 + S * .07, dh = S * .028, mX = boyX + S * .27, yX = boyX - S * .27, fn = clamp(S * .024, 10.5, 13), fq = clamp(S * .04, 13, 21);
    // his seat with its two cushions («مسورتان»), and al-Ma'mun's seat joined to it («في دستٍ متّصلٍ بدست أبي جعفر»)
    const dast = (x, hw, col) => { g.fillStyle = col; g.fillRect(x - hw, py - dh, hw * 2, dh + 2); g.fillStyle = 'rgba(201,165,78,.55)'; g.fillRect(x - hw, py - dh, hw * 2, 1.5); };
    dast(boyX, S * .14, '#4d2136'); dast(mX, S * .13, '#3a1929');
    for (const sd of [-1, 1]) { const cxx = boyX + sd * S * .098; g.fillStyle = '#763350'; g.beginPath(); g.ellipse(cxx, py - dh - S * .036, S * .028, S * .04, 0, 0, TAU); g.fill(); }
    sitter(g, mX, py - dh, fh * 1.02, '#0a0609');
    label(g, 'المأمون', mX, py + fn * 1.7, fn, .75, '170,160,166', UI);
    // he comes out and sits between the cushions; then Yahya sits before him
    const bIn = ease(seg(a, .08, .5)), seated = ph !== 'a' || a >= .52;
    if (seated) holy(g, { who: 'jawad', pose: 'sit', child: true, x: boyX, y: py - dh, h: fh * .8, t: T, amb: .55, glow: .6 });
    else holy(g, { who: 'jawad', pose: bIn > 0 && bIn < 1 ? 'walk' : 'stand', child: true, x: lerp(cx0 - S * .62, boyX, bIn), y: py - dh * seg(bIn, .85, 1), h: fh * .8, t: T, phase: (T * .8) % 1, amb: .55, glow: .6 });
    const yIn = ph === 'a' ? ease(seg(a, .5, .8)) : 1, ySeated = ph !== 'a' || a >= .82;
    if (ySeated) { sitter(g, yX, py, fh, '#090508'); label(g, 'يحيى بن أكثم', yX, py + fn * 1.7, fn, .75 * (ph === 'c' ? 1 - seg(c, .3, .42) : 1), '170,160,166', UI); }
    else if (yIn > 0) person(g, lerp(cx0 - S * .7, yX, yIn), py, fh, '#090508', 0);
    label(g, 'في محرمٍ قتل صيداً؟', yX, py - fh * .78, fq, ph === 'a' ? seg(a, .86, .95) : ph === 'b' ? 1 - seg(b, 0, .1) : 0, '235,233,228');
    label(g, 'فتحيّر يحيى', yX, py - fh * .78, fq, ph === 'b' ? seg(b, .88, .96) : ph === 'c' ? 1 - seg(c, 0, .1) : 0, '204,194,200');

    // (b) one question, eleven forks: drawn as boughs of light off his answer (art; the words are the report's)
    const tk = ph === 'b' ? 1 : ph === 'c' ? 1 - seg(c, .02, .14) : 0;
    if (tk > 0) {
      const hd = [boyX, py - dh - fh * .7], cols = 4, gx0 = w * .03, gw = wide ? w * .54 : w * .94;
      const top0 = wide ? h * .16 : h * .655, rowH = wide ? h * .085 : h * .042, ff = clamp(S * .03, 11, 16);
      glow(g, hd[0], hd[1], S * .2, '243,200,110', .14 * tk);
      FORKS.forEach((f, i) => {
        const k = (ph === 'b' && !RM ? seg(b, .05 + i * .07, .11 + i * .07) : 1) * tk; if (k <= 0) return;
        const row = Math.floor(i / cols), col = i % cols;
        const x = gx0 + gw - (col + .5 + (row === 2 ? .5 : 0)) * gw / cols, y = top0 + row * rowH;   // right to left, as it is read
        g.strokeStyle = `rgba(214,176,86,${.4 * k})`; g.lineWidth = 1.1; g.beginPath(); g.moveTo(hd[0], hd[1]); g.quadraticCurveTo(hd[0], y + rowH * .9, x, y + ff * .7); g.stroke();
        g.fillStyle = `rgba(243,217,143,${.95 * k})`; g.beginPath(); g.arc(x, y + ff * .7, 2.2, 0, TAU); g.fill();
        label(g, f, x, y, ff, k, '243,217,143', UI);
      });
    }
    // (c) the dowry, then the silver boat on its cart, drawn in with ropes of silk (its shape is art)
    if (ph === 'c') {
      label(g, 'مهر جدّته فاطمة (ع): خمسمائة درهم', boyX, py - dh - fh * .98, fq, RM ? 0 : seg(c, .12, .22) * (1 - seg(c, .5, .58)));
      const k = ease(seg(c, .42, .98)), by2 = py + S * (wide ? .11 : .06), bl = S * .3, bx = lerp(-bl, cx0 - S * .2, k), sv = '#0a0609';
      const prow = [bx + bl * .52, by2 - S * .085];
      for (let i = 0; i < 3; i++) {
        const sx = bx + bl * .5 + S * (.1 + i * .075), bob = RM || k >= 1 ? 0 : Math.sin(T * 7 + i * 2) * 1.5;
        g.strokeStyle = 'rgba(214,186,150,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(prow[0], prow[1]); g.quadraticCurveTo((prow[0] + sx) / 2, by2 - S * .03, sx - S * .01, by2 - fh * .4); g.stroke();
        person(g, sx, by2 + bob, fh * .62, sv, S * .012);
      }
      g.fillStyle = '#2a1820'; g.fillRect(bx - bl * .46, by2 - S * .03, bl * .92, S * .01);
      for (const wx of [-.3, .3]) { g.strokeStyle = '#8a7a6a'; g.lineWidth = Math.max(1.5, S * .005); g.beginPath(); g.arc(bx + wx * bl, by2 - S * .017, S * .017, 0, TAU); g.stroke(); }
      q = g.createLinearGradient(0, by2 - S * .11, 0, by2 - S * .03); q.addColorStop(0, '#eef0f4'); q.addColorStop(1, '#7f858f');
      g.fillStyle = q; g.beginPath(); g.moveTo(bx - bl * .5, by2 - S * .1); g.quadraticCurveTo(bx - bl * .34, by2 - S * .03, bx, by2 - S * .03);
      g.quadraticCurveTo(bx + bl * .36, by2 - S * .03, prow[0], prow[1] - S * .03); g.lineTo(prow[0] - bl * .05, prow[1] + S * .012); g.quadraticCurveTo(bx, by2 - S * .062, bx - bl * .44, by2 - S * .078); g.closePath(); g.fill();
      glow(g, bx, by2 - S * .12, S * .16, '226,206,170', .16);
      label(g, 'سفينةٌ من فضّة، مملوءةٌ من الغالية', bx, by2 + fn * 1.7, fn, k > .3 ? .8 : 0, '190,186,192', UI);
    }
  }

  // ---------- scene 2: the sidr at the mosque of al-Musayyab (al-Kafi 1:497; al-Irshad 2:288–289) ----------
  const R2 = rng(497);
  const STARS2 = Array.from({ length: 140 }, () => ({ x: R2(), y: Math.pow(R2(), 1.3), r: .4 + R2(), a: .2 + R2() * .5, sp: .5 + R2(), ph: R2() * TAU }));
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
  function drawSidra(g, w, h, t, p, stage) {
    const ph = p < .5 ? 'a' : 'b'; if (stage.dataset.cur !== ph) stage.dataset.cur = ph;
    const wide = w >= 820, M = Math.min(w, h), S = wide ? Math.min(M, w * .58) : M, T = RM ? 1.3 : t;
    const a = seg(p, 0, .5), b = seg(p, .5, 1);
    const vx = wide ? w * .33 : w * .5, py = wide ? h * .84 : h * .9, fh = S * .22;
    const dusk = ease(seg(p, 0, .62));                                 // «عند مغيب الشمس», then night
    let q = g.createLinearGradient(0, 0, 0, py);
    q.addColorStop(0, rgb(mixc([44, 25, 46], [10, 7, 12], dusk))); q.addColorStop(.6, rgb(mixc([150, 70, 98], [34, 18, 36], dusk))); q.addColorStop(1, rgb(mixc([238, 152, 124], [86, 41, 68], dusk)));
    g.fillStyle = q; g.fillRect(0, 0, w, py);
    stars(g, STARS2, w, py * .6, T, dusk * 1.3 - .4);
    const gateX = vx - S * .42, tx = vx - S * .02, qx = vx + S * .4, th = S * .5;
    const sunx = gateX + S * .2, suny = lerp(py - S * .27, py + S * .05, ease(seg(p, 0, .42)));
    glow(g, sunx, Math.min(suny, py), S * .6, '255,170,130', .42 * (1 - dusk * .85));
    g.fillStyle = `rgba(255,216,172,${.95 * (1 - dusk * .5)})`; g.beginPath(); g.arc(sunx, suny, S * .03, 0, TAU); g.fill();
    // the town beyond (art)
    g.fillStyle = rgb(mixc([70, 34, 50], [22, 12, 22], dusk));
    for (const r of ROOFS) { const rx = r.u * w, rw = r.w * w, rh = S * .1 * r.h; g.fillRect(rx, py - rh, rw + 1, rh); if (r.dome) { g.beginPath(); g.arc(rx + rw / 2, py - rh, rw * .3, Math.PI, TAU); g.fill(); } }
    q = g.createLinearGradient(0, py, 0, h); q.addColorStop(0, rgb(mixc([92, 48, 52], [38, 20, 30], dusk))); q.addColorStop(1, '#0b080b');
    g.fillStyle = q; g.fillRect(0, py, w, h - py);
    // the court of the mosque: its back wall, the gate he comes in by, the qibla wall with its niche and lamp (art)
    const wallC = rgb(mixc([56, 28, 40], [24, 13, 22], dusk)), postC = rgb(mixc([40, 20, 30], [16, 9, 15], dusk));
    g.fillStyle = wallC; g.fillRect(gateX, py - S * .17, qx - gateX, S * .17);
    g.fillStyle = postC; g.fillRect(qx, py - S * .4, S * .05, S * .4);
    g.fillStyle = '#0a0609'; g.beginPath(); g.moveTo(qx - S * .075, py); g.lineTo(qx - S * .075, py - S * .17); g.quadraticCurveTo(qx - S * .037, py - S * .25, qx, py - S * .17); g.lineTo(qx, py); g.closePath(); g.fill(); g.strokeStyle = 'rgba(201,165,78,.4)'; g.lineWidth = 1; g.stroke();
    const lampx = qx - S * .11, lampy = py - S * .3, fl = RM ? 1 : .92 + .08 * Math.sin(T * 5.1);
    glow(g, lampx, lampy, S * .3, '255,190,120', .24 * dusk * fl); g.fillStyle = `rgba(255,220,170,${(.3 + .6 * dusk) * fl})`; g.beginPath(); g.arc(lampx, lampy, Math.max(1.5, S * .007), 0, TAU); g.fill();
    for (const sd of [-1, 1]) { g.fillStyle = postC; g.fillRect(gateX + sd * S * .07 - S * .015, py - S * .3, S * .03, S * .3); }
    g.strokeStyle = postC; g.lineWidth = S * .03; g.beginPath(); g.arc(gateX, py - S * .3, S * .07, Math.PI, 0); g.stroke();

    // where everyone is
    const wX = tx - S * .13, prayX = tx + S * .2, x00 = Math.min(-S * .12, gateX - S * .5), amb = .62 - .3 * dusk, pc = rgb(mixc([26, 13, 20], [9, 6, 9], dusk));
    let X, pose, flip = false, alpha = 1, riding = false;
    if (ph === 'a') {
      if (a < .4) { X = lerp(x00, gateX, ease(seg(a, .04, .38))); pose = 'ride'; riding = true; }
      else if (a < .7) { const k = ease(seg(a, .44, .68)); X = lerp(gateX + S * .02, wX, k); pose = k > 0 && k < 1 ? 'walk' : 'stand'; }
      else { X = wX; pose = a > .74 && a < .94 ? 'ruku' : 'stand'; }
    } else if (b < .58) {
      const k = ease(seg(b, 0, .06)); X = lerp(wX, prayX, k);
      pose = k < 1 ? 'walk' : b < .14 ? 'stand' : b < .22 ? 'ruku' : b < .36 ? 'sujud' : b < .42 ? 'stand' : b < .5 ? 'sujud' : 'stand';
    } else if (b < .82) { const k = ease(seg(b, .6, .8)); X = lerp(prayX, gateX + S * .02, k); pose = k > 0 && k < 1 ? 'walk' : 'stand'; flip = true; }
    else { X = lerp(gateX, x00, ease(seg(b, .84, 1))); pose = 'ride'; riding = true; flip = true; alpha = RM ? 0 : 1 - seg(b, .95, 1); }
    // those who saw him off («ومعه الناس يشيّعونه»), then the row behind him, then about the tree; their number is art
    const GATH = [-.26, -.19, -.13, .11, .17, .23, .29];
    const folk = () => { for (let i = 0; i < 7; i++) {
      const stop = gateX + S * (.1 + (i % 4) * .05), row = prayX - S * (.1 + i * .055), dy = (i % 2 ? 4 : -2);
      let fx, bend = 0, low = false;
      if (ph === 'a') fx = Math.min((a < .4 ? X : gateX) - S * (.14 + i * .06), stop);
      else if (b < .56) { fx = lerp(stop, row, ease(seg(b, 0, .07))); bend = b >= .14 && b < .22 ? 1 : 0; low = (b >= .22 && b < .36) || (b >= .42 && b < .5); }
      else fx = lerp(row, tx + S * GATH[i], ease(seg(b, .56, .74)));
      if (low) sitter(g, fx, py + dy, fh * .7, pc); else person(g, fx, py + dy, fh * (.9 - bend * .22), pc, bend * fh * .16);
    } };
    folk();
    // the tree: dry (a), then in leaf and in fruit (b)
    const leaf = ph === 'b' ? ease(seg(b, .1, .58)) : 0, fruit = ph === 'b' ? ease(seg(b, .46, .8)) : 0;
    g.strokeStyle = rgb(mixc([40, 22, 22], [18, 11, 13], dusk)); g.lineCap = 'round';
    for (const [x0, y0, x1, y1, wd] of TREE) { g.lineWidth = Math.max(1, wd * th); g.beginPath(); g.moveTo(tx + x0 * th, py + y0 * th); g.lineTo(tx + x1 * th, py + y1 * th); g.stroke(); }
    if (leaf > 0) for (const [x, y, r1, r2] of TIPS) {
      const k = clamp((leaf - r1 * .6) / .4); if (k <= 0) continue;
      g.fillStyle = rgb(mixc([58, 96, 52], [98, 138, 72], r2), .94);
      for (let j = 0; j < 3; j++) { const an = r1 * TAU + j * 2.1; g.beginPath(); g.ellipse(tx + x * th + Math.cos(an) * th * .016, py + y * th + Math.sin(an) * th * .012, th * .024 * k, th * .012 * k, an, 0, TAU); g.fill(); }
      const kf = r2 > .5 ? clamp((fruit - r1 * .5) / .5) : 0;
      if (kf > 0) { g.fillStyle = 'rgba(232,160,60,.98)'; g.beginPath(); g.arc(tx + x * th + th * .012, py + y * th + th * .022, Math.max(1.4, th * .011 * kf), 0, TAU); g.fill(); }
    }
    // the jug («بكوزٍ فيه ماء»), and the water at the foot of the tree
    g.fillStyle = '#5a3a2a'; g.beginPath(); g.ellipse(tx - S * .05, py - S * .014, S * .012, S * .016, 0, 0, TAU); g.fill(); g.fillRect(tx - S * .054, py - S * .036, S * .008, S * .012);
    const wet = ph === 'a' ? seg(a, .76, .92) : 1 - seg(b, .1, .5);
    if (wet > 0) { const pulse = RM ? 1 : .8 + .2 * Math.sin(T * 2.2); glow(g, tx - S * .03, py, S * .13, '170,214,236', .3 * wet * pulse); g.fillStyle = `rgba(190,226,244,${.6 * wet})`; g.beginPath(); g.ellipse(tx - S * .03, py + 2, S * .07 * wet, S * .006, 0, 0, TAU); g.fill(); }
    if (!riding && ph === 'a' ? a >= .4 : !riding) beast(g, gateX - S * .08, py + 3, S * .15, pc, 1);
    if (alpha > 0) holy(g, { who: 'jawad', pose, mount: 'mule', x: X, y: py, h: riding ? fh * .8 : fh, t: T, phase: (T * .8) % 1, amb, flip, alpha, glow: .4 + .3 * dusk });
    const fs = clamp(S * .036, 13, 20);
    label(g, 'فدعا بماءٍ وتهيّأ تحت السدرة', tx, py - th * 1.1, fs, ph === 'a' ? seg(a, .78, .88) : 1 - seg(b, 0, .12), '235,233,228');
    label(g, 'نبقاً حلواً لا عجم له', tx, py - th * 1.1, fs * 1.1, ph === 'b' ? seg(b, .74, .84) : 0);
  }

  // ---------- figure studio: five poses, right to left to match the captions ----------
  function drawStudio(g, w, h, t) {
    const poses = ['boy', 'stand', 'ride', 'ruku', 'sujud'], col = w / 5, fh = Math.min(h * .62, col * .95), y = h * .88;
    g.strokeStyle = 'rgba(201,165,78,.22)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, y + .5); g.lineTo(w, y + .5); g.stroke();
    poses.forEach((pose, i) => {
      const x = w - (i + .5) * col + (pose === 'sujud' ? fh * .32 : pose === 'ruku' ? fh * .1 : pose === 'ride' ? -fh * .1 : 0);
      if (pose === 'boy') holy(g, { who: 'jawad', pose: 'stand', child: true, x, y, h: fh * .66, t, amb: .45 });
      else holy(g, { who: 'jawad', pose, mount: 'mule', x, y, h: pose === 'ride' ? fh * .8 : fh, t, phase: t * .9, amb: .45, flip: pose === 'sujud' || pose === 'ruku' });
    });
  }

  const sayd = document.getElementById('sayd'), sid = document.getElementById('sidra');
  const scenes = [
    { cv: document.getElementById('cv-hero'), draw: drawHero },
    { cv: document.getElementById('cv-sayd'), sec: sayd, draw: (g, w, h, t, p) => drawSayd(g, w, h, t, p, sayd.querySelector('.stage')) },
    { cv: document.getElementById('cv-sidra'), sec: sid, draw: (g, w, h, t, p) => drawSidra(g, w, h, t, p, sid.querySelector('.stage')) },
    { cv: document.getElementById('cv-studio'), draw: drawStudio },
  ];
  const t0 = performance.now();
  function paint(now) {
    const t = RM ? 0 : (now - t0) / 1000;
    for (const s of scenes) {
      if (!visible(s.cv)) continue;
      const f = fit(s.cv); if (!f) continue;
      s.draw(f.g, f.w, f.h, t, RM ? 1 : (s.sec ? progress(s.sec) : 0));
    }
  }
  function loop(now) { paint(now); requestAnimationFrame(loop); }
  const start = () => { if (RM) { paint(0); addEventListener('resize', () => paint(0)); addEventListener('scroll', () => paint(0), { passive: true }); } else requestAnimationFrame(loop); };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start, start);
})();
