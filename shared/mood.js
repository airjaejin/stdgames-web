

(function () {
  'use strict'; const D = document, MAX = 40, rnd = (a, b) => a + Math.random() * (b - a), still = () => matchMedia('(prefers-reduced-motion: reduce)').matches, BASE = D.currentScript ? D.currentScript.src.replace(/mood\.js.*$/, '') : '../../shared/', spr = {};

  const glow = (...s) => (g, h) => { const q = g.createRadialGradient(h, h, 0, h, h, h); s.forEach(([o, c]) => q.addColorStop(o, c)); g.fillStyle = q; g.fillRect(0, 0, h * 2, h * 2); };
  const DRAW = {
    spark: [48, glow([0, '#fffbe6'], [.22, '#ffe08a'], [.5, '#ffbe3dbb'], [1, '#ffb02e00'])], fly: [48, glow([0, '#fdffd8'], [.2, '#dfff7a'], [.5, '#a8e04a88'], [1, '#8fd03a00'])], snow: [48, glow([0, '#fff'], [.62, '#fff'], [.74, '#c9d9ee'], [.86, '#b4c9e455'], [1, '#b4c9e400'])],
    petal: [44, (g, h) => { g.translate(h, h); g.fillStyle = '#f6a8bb'; g.beginPath(); g.moveTo(0, -18); g.bezierCurveTo(15, -12, 12, 14, 0, 17); g.bezierCurveTo(-12, 14, -15, -12, 0, -18); g.fill(); g.fillStyle = '#fbd0da'; g.beginPath(); g.ellipse(-3, -4, 4, 9, .2, 0, 7); g.fill(); }],
    wood: [20, (g) => { g.fillStyle = '#a56f3b'; g.fillRect(2, 5, 15, 9); g.fillStyle = '#e2b27c'; g.fillRect(3, 5, 12, 6); }], crumb: [20, (g) => { g.fillStyle = '#d9943f'; g.beginPath(); g.arc(10, 11, 7, 0, 7); g.fill(); g.fillStyle = '#f5cf86'; g.beginPath(); g.arc(9, 9, 5, 0, 7); g.fill(); }],
    shav: [44, (g, h) => { g.lineCap = 'round'; g.lineJoin = 'round'; const w = () => { g.beginPath(); for (let a = 0; a < 9.4; a += .3) g.lineTo(h + Math.cos(a) * (4 + a * 1.5), h + Math.sin(a) * (4 + a * 1.5)); g.stroke(); }; g.lineWidth = 7; g.strokeStyle = '#b9793c'; w(); g.lineWidth = 4.5; g.strokeStyle = '#f0c48c'; w(); }], lamp: [48, glow([0, '#fff'], [.3, '#ffffffee'], [.55, '#fff6cc99'], [1, '#fff0b000'])], grass: [28, (g, h) => { g.translate(h, h); g.fillStyle = '#6fbb50'; g.beginPath(); g.ellipse(0, 0, 4, 12, .5, 0, 7); g.fill(); }],
  };
  const img = k => { if (spr[k]) return spr[k]; if (DRAW[k]) { const c = spr[k] = D.createElement('canvas'); c.width = c.height = DRAW[k][0]; DRAW[k][1](c.getContext('2d'), DRAW[k][0] / 2); return c; } const i = spr[k] = new Image(); i.src = BASE + 'cast/' + k + '.webp'; return i; };
  const ready = i => i.tagName === 'CANVAS' || (i.complete && i.naturalWidth > 0);

  const COAT = { 1: ['wood', 'spark'], 2: ['crumb', 'spark'], 3: ['shav', 'spark'], 4: ['grass', 'petal'], 5: ['spark'], 6: ['p_star', 'spark'] }, SEA = [['snow'], ['petal', 'petal', 'p_flower'], ['fly'], ['p_leaf', 'p_leaf', 'p_acorn']], sea = () => SEA[[0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 0][new Date().getMonth()]];
  let cv = null, g = null, P = [], raf = 0, last = 0;
  function add(o) {
    if (P.length >= MAX) return; P.push(Object.assign({ vx: 0, vy: 0, g: 0, r: 0, vr: 0, s: 20, sw: 0, ph: rnd(0, 6.3), t: 0, life: .35, k: 'spark' }, o)); if (raf) return;
    const d = Math.min(2, devicePixelRatio || 1); if (!cv) { cv = D.createElement('canvas'); cv.className = 'mood-air'; cv.setAttribute('aria-hidden', 'true'); g = cv.getContext('2d'); if (!g) return; } cv.width = innerWidth * d; cv.height = innerHeight * d; g.setTransform(d, 0, 0, d, 0, 0); D.body.append(cv); last = performance.now(); raf = requestAnimationFrame(step);
  }
  function step(now) {
    const dt = Math.min(.034, (now - last) / 1000); last = now; g.clearRect(0, 0, innerWidth, innerHeight); let box = null, B = null;
    P = P.filter(p => {
      p.t += dt; if (p.t < 0) return true; if (p.t > p.life || (p.el && !p.el.isConnected)) return false; p.vy += p.g * dt; p.x += (p.vx + Math.sin(p.t * 2.4 + p.ph) * p.sw) * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      const q = p.t / p.life, i = img(p.k); if (!ready(i)) return true; g.save(); if (p.el) { if (box !== p.el) { box = p.el; B = box.getBoundingClientRect(); } g.beginPath(); g.rect(B.left, B.top, B.width, B.height); g.clip(); g.translate(B.left, B.top); }
      g.globalAlpha = Math.min(1, (1 - q) * 2.6) * (p.k === 'fly' ? .55 + .45 * Math.sin(p.t * 7 + p.ph) : 1); g.translate(p.x, p.y); g.rotate(p.r); const w = i.naturalWidth || i.width, h = i.naturalHeight || i.height, m = p.s * Math.min(1, p.t * 14 + .3) / Math.max(w, h); g.drawImage(i, -w * m / 2, -h * m / 2, w * m, h * m); g.restore(); return true;
    });
    if (P.length) raf = requestAnimationFrame(step); else { raf = 0; cv.remove(); }
  }

  const FC = {}, FM = { '': 'hi', sad: 'calm' }; let face0 = null, open = false;
  function face(k, m) {
    m = m || ''; const id = k + '.' + m, P = window.STDG_PICS; if (FC[id] !== undefined || !P || !face0 || !/^http/.test(location.protocol) || (navigator.connection || {}).saveData) return; FC[id] = ''; if (m === 'think') { face(k, 'joy'); face(k, 'oops'); }
    fetch(BASE + 'cast/f_' + k + '_' + (FM[m] || m) + '.webp').then(r => r.ok ? r.blob() : Promise.reject()).then(b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); })).then(u => { FC[id] = '<svg class="stdg-face" viewBox="0 0 96 96" aria-hidden="true"><image href="' + u + '" width="96" height="96"/></svg>'; P.n = (P.n || 0) + 1; for (const e of D.querySelectorAll('[data-f="' + id + '"]')) if (e.tagName === 'SPAN') e.innerHTML = FC[id]; else e.outerHTML = FC[id]; clearTimeout(face.q); face.q = setTimeout(() => STDG.faces(), 60); }).catch(() => {});
  }
  const wrap = () => { const P = window.STDG_PICS; if (!P || face0) return; face0 = P.face; P.n = 1; P.face = (k, m) => { if (open) face(k, m); return FC[k + '.' + (m || '')] || (m && FC[k + '.'] && FC[k + '.' + m] === undefined ? FC[k + '.'] : '') || face0(k, m).replace('<svg ', '<svg data-f="' + k + '.' + (m || '') + '" '); }; };

  const WHO = { turtle: 'omok-puzzle janggi-mate solo-capture peg-jump disc-move five-lines trap-fox arrow-escape river-cross slide-out lights-off one-stroke dot-chain crumble-push switch-escape mix-pour', fox: 'domino-zones matchsticks make-number number-match quick-math cross-math sum-cross budget-merge mobile-balance', duck: 'rule-dice clump-pop match3-rush pin-circle bubble-pick ball-bricks spin-breaker tail-throw twin-snakes planet-merge gap-flyer tower-stack', bear: 'block-count slide-blocked rect-split paper-holes picture-cards light-bend pipe-flip color-link', squirrel: 'number-hunt firefly-watch spot-diff', cat: 'light-order n-back memory-cards', rabbit: 'reaction rule-switch' }, TOY = { 1: 'p_tea', 2: 'p_bun', 3: 'p_book', 4: 'p_mushroom', 5: 'p_lamp', 6: 'p_clover' }, vis = e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden', box4 = e => e.getBoundingClientRect(); let pk = null, me = null, eyes = [], pq = 0, was = '';
  const jump = e => { if (e && !still()) e.animate([{ transform: 'none' }, { transform: 'translateY(-9px) scale(.97, 1.04)', offset: .4 }, { transform: 'scale(1.05, .94)', offset: .8 }, { transform: 'none' }], { duration: 360, easing: 'ease-out' }); };
  const off = () => { for (const o of eyes) o.disconnect(); eyes = []; if (pk) pk.remove(); pk = me = null; was = ''; };

  const own = e => [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()), slide = up => { if (!pk) return; pk.classList.toggle('low', up < 24); pk.style.setProperty('--dn', Math.max(0, 62 - up) + 'px'); }; let rq = 0; const soon = () => { if (!rq) rq = setTimeout(() => { rq = 0; stand(); }, 60); };
  function stand() {
    const E = D.documentElement; if (D.querySelector('.overlay.show')) return; if (E.classList.contains('stdg-big') || E.classList.contains('stdg-lie') || E.classList.contains('stdg-tight')) return off();
    const row = [...D.querySelectorAll('.controls, .dock, .btnrow, .stdg-lo')].filter(e => vis(e) && !e.closest('.overlay') && e.querySelector('button')).sort((a, b) => box4(a).top - box4(b).top).pop(); if (!row) return off();
    const B = [...row.querySelectorAll('button')].filter(vis).map(box4), top = Math.min(...B.map(b => b.top)), line = B.filter(b => b.top < top + 6).sort((a, b) => a.left - b.left), R = box4(row), last = line[line.length - 1], all = [...D.querySelectorAll('.wrap *')].filter(e => !(row.contains(e) && e.closest('button, .mood-peek')) && !e.closest('.overlay'));

    let low = 0, txt = 0; const mid = last.left + last.width / 2, half = me && me.naturalWidth ? 31 * me.naturalWidth / me.naturalHeight + 3 : 44, over = b => b.width > 1 && b.right > mid - half && b.left < mid + half && b.bottom <= top + 2 && b.bottom > low, rg = D.createRange();
    for (const e of all) { const pic = e.matches('canvas, svg, img, input, .stdg-bd'); if (e.contains(row) || !(pic || own(e)) || !vis(e) || +getComputedStyle(e).opacity <= .05) continue; if (pic) { const b = box4(e); if (over(b)) { low = b.bottom; txt = 0; } } else { rg.selectNodeContents(e); for (const b of rg.getClientRects()) if (over(b)) { low = b.bottom; txt = 1; } } }
    const gap = top - low, h = 62, up = Math.min(h, Math.floor(gap - (txt ? 1 : 6))), f = window.STDG && STDG.rivals.now(), g = E.dataset.g, w = Object.keys(WHO).find(k => (' ' + WHO[k] + ' ').includes(' ' + g + ' ')) || (' mixed-chess pop-four nine-boards shrink-omok line-flip bomb-flip fading-omok pick-yut gonu cham-gonu seed-sow first-capture cross-block mini-checkers box-claim '.includes(' ' + g + ' ') ? ['turtle', 'rabbit', 'fox'][(f && f.vs || 1) - 1] : 'owl'), id = [w, Math.round(top - R.top), Math.round(last.left), Math.round(R.width), line.length].join(); if (id === was && pk && pk.isConnected) return slide(up); off(); if (up < 24) return; was = id;
    const quiet = all.filter(e => { if (e.children.length || e.contains(row) || e.matches('canvas, svg, img, input, svg *') || e.textContent.trim()) return false; const b = box4(e); return b.width > 40 && b.bottom > low && b.top < top; });
    if (getComputedStyle(row).position === 'static') row.style.position = 'relative'; const box = pk = D.createElement('div'), pic = (k, c) => { const i = new Image(); i.className = c; i.alt = ''; i.draggable = false; i.onclick = () => jump(i); i.src = BASE + 'cast/' + k + '.webp'; return i; }, V = (k, v) => box.style.setProperty(k, v);
    box.className = 'mood-peek'; slide(up); box.setAttribute('aria-hidden', 'true'); box.style.bottom = (R.bottom - top) + 'px'; const i = me = pic('h_' + w, 'who'); i.onload = () => { if (pk !== box) return; soon(); V('--h', h + 'px'); V('--r', i.naturalWidth / i.naturalHeight); V('--x', (last.left + last.width / 2 - R.left) + 'px'); box.append(i); row.append(box); };
    if (line.length > 2) { V('--tx', (line[0].left - R.left + 14) + 'px'); const c = TOY[getComputedStyle(E).getPropertyValue('--coat').trim()]; if (c) { const y = pic(c, 'toy'); y.onload = () => box.append(y); } }
    for (const e of all) if (own(e) && !e.closest('svg')) { const b = box4(e).bottom; if (!vis(e) || (b > top - 90 && b <= top + 2)) {   const o = new MutationObserver(soon); o.observe(e, { childList: true, characterData: true, subtree: true }); eyes.push(o); } }
    for (const e of quiet) { const o = new MutationObserver(soon); o.observe(e, { childList: true, characterData: true, subtree: true }); eyes.push(o); }
  }
  const peek = () => { clearTimeout(pq); pq = setTimeout(stand, 450); };
  const wq = setInterval(() => { wrap(); if (face0) clearInterval(wq); }, 60); setTimeout(() => clearInterval(wq), 9000); window.STDG_MOOD = { tilt() { if (me && !still()) me.animate([{ transform: 'none' }, { transform: 'rotate(-7deg)', offset: .35 }, { transform: 'rotate(5deg)', offset: .7 }, { transform: 'none' }], { duration: 320, easing: 'ease-in-out' }); }, face: (k, m) => { open = true; wrap(); face(k, m); for (const e of D.querySelectorAll('svg[data-f]')) face(...e.dataset.f.split('.')); },

    burst(p, n, half) { if (still()) return; jump(me); const K = D.documentElement.dataset.g === 'lights-off' ? ['p_star', 'lamp'] : COAT[getComputedStyle(D.documentElement).getPropertyValue('--coat').trim()] || ['spark', 'p_star']; n = Math.min(12, half ? Math.ceil(n / 2) : n); for (let i = 0; i < n; i++) { const a = 6.283 * i / n + rnd(-.3, .3), v = rnd(90, 190); add({ x: p[0] + Math.cos(a) * 12, y: p[1] + Math.sin(a) * 12, k: K[i % K.length], vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50, g: 300, s: rnd(18, 28), r: rnd(0, 6), vr: rnd(-5, 5), life: rnd(.36, .45) }); } },

    fall(el, half) { if (still() || !el) return; const w = el.offsetWidth, h = el.offsetHeight, K = sea(); for (let i = 0; i < (half ? 8 : 16); i++) { const k = K[i % K.length], f = k === 'fly'; add({ el, k, x: rnd(0, w), y: f ? rnd(h * .3, h) : -rnd(4, 30), vx: rnd(-14, 14), vy: f ? rnd(-24, -6) : rnd(70, 125), sw: rnd(12, 36), s: f ? rnd(16, 28) : rnd(11, 21), vr: rnd(-1.8, 1.8), life: rnd(1.1, 1.6), t: -rnd(0, .5) }); } },

    notes: (n, c) => (window.STDG_FEEL && STDG_FEEL(n, c)) || ({ tap: [[620, .05, 'sine', .05]], ok: [[659, .2, 'sine', .08], [988, .3, 'sine', .07, .08]], bad: [[294, .14, 'sine', .05], [262, .2, 'sine', .045, .1]], pop: [[523, .09, 'sine', .07], [784, .12, 'sine', .06, .045]], win: [[523, .25, 'sine', .07], [659, .25, 'sine', .07, .12], [784, .25, 'sine', .07, .24], [1047, .6, 'sine', .08, .36]], stamp: [[165, .1, 'sine', .14], [1568, .5, 'sine', .04, .1]] })[n],
  };

  const go = () => { open = true; wrap(); if (window.STDG_PICS) STDG_PICS.n = (STDG_PICS.n || 0) + 1; if (window.STDG && STDG.faces) STDG.faces(); if (!(navigator.connection || {}).saveData) { peek(); addEventListener('resize', peek); addEventListener('pointerup', peek, true); addEventListener('keyup', peek); } const s = img('p_star'), on = () => D.documentElement.classList.add('mood-star'); if (ready(s)) on(); else s.onload = on; if (still()) return; for (const k of sea()) img(k); }; setTimeout(go, 2500);
})();
