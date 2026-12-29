






(function () {
  const NS = 'http://www.w3.org/2000/svg', LOOP = 1600; let box = null, spot = null, tick = 0, t0 = 0, raf = 0;
  const mk = (n, a, up) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (up) up.append(e); return e; };

  const fix = v => { if (!v) return null; if (!Array.isArray(v)) { const r = v.getBoundingClientRect(), b = v.matches('button, .btn, a') && r.width > r.height * 1.25 && /[가-힣]/.test(v.textContent); return { el: v, fx: b ? .86 : .5, fy: !b ? .5 : r.bottom + 26 > innerHeight ? .6 : .96 }; }   const r = v[0].getBoundingClientRect(); return r.width && r.height ? { el: v[0], fx: v[1] / r.width, fy: v[2] / r.height } : null; };
  const pt = q => { const r = q.el.getBoundingClientRect(); return r.width && document.contains(q.el) ? [r.left + r.width * q.fx, r.top + r.height * q.fy] : null; };
  const onScreen = q => { const p = q && pt(q); return p && p[0] > 0 && p[1] > 0 && p[0] < innerWidth && p[1] < innerHeight ? q : null; };
  const ease = k => k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k), part = (k, a, b) => ease(Math.max(0, Math.min(1, (k - a) / (b - a))));
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function build() {
    box = mk('svg', { class: 'stdg-hand', 'aria-hidden': 'true' });
    box.line = mk('path', { class: 'ln' }, box); box.end = mk('circle', { class: 'rg e', r: 17 }, box); box.wave = mk('circle', { class: 'wv', r: 20 }, box); box.ring = mk('circle', { class: 'rg', r: 21 }, box); box.hand = mk('g', {}, box);

    mk('path', { class: 'hd', d: 'M-5 5a5.500 5.500 0 0 1 11 0v17l2-1a5 5 0 0 1 7 2 5 5 0 0 1 8 2 5 5 0 0 1 7 4.500V42c0 11-7 18-17 18h-2c-7 0-11-3-15-9L-17 37c-2-3-1-6 1-7.500 3-2 6-1 8 1l3 3z' }, box.hand);
    mk('path', { class: 'hl', d: 'M6 22v9M15 24v7M23 26v6' }, box.hand); document.body.append(box);
  }
  let rest = false; const wake = again => { if (!spot || !rest || document.hidden) return; rest = false; if (again) t0 = performance.now(); raf = requestAnimationFrame(draw); };
  addEventListener('pointerdown', () => wake(true), true); document.addEventListener('visibilitychange', () => wake(true)); for (const t of ['resize', 'scroll']) addEventListener(t, () => wake(false), true);
  function draw(now) {
    raf = 0; if (!spot) return; const A = pt(spot.at), P = spot.path && spot.path.map(pt), Z = P ? P[P.length - 1] : spot.to ? pt(spot.to) : spot.then ? pt(spot.then) : null; if (!A || (P && P.some(q => !q))) { hide(); return; }
    const old = now - t0 >= LOOP * 8, C = calm() || old, k = C ? .3 : ((now - t0) % LOOP) / LOOP, two = !!spot.then && !!Z; let x = A[0], y = A[1], s = 1, w = 0;
    if (C) w = 0; else if (P) { const m = part(k, .16, .8) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(m)); x = P[i][0] + (P[i + 1][0] - P[i][0]) * (m - i); y = P[i][1] + (P[i + 1][1] - P[i][1]) * (m - i); s = k > .1 && k < .86 ? .9 : 1; }
    else if (spot.to && Z) { const m = part(k, .22, .72); x += (Z[0] - A[0]) * m; y += (Z[1] - A[1]) * m; s = k > .12 && k < .8 ? .9 : 1; }
    else if (two) { const m = part(k, .36, .62); x += (Z[0] - A[0]) * m; y += (Z[1] - A[1]) * m; s = (k > .14 && k < .3) || (k > .68 && k < .84) ? .86 : 1; }
    else if (spot.hold) { s = k > .15 && k < .85 ? .88 : 1; w = k > .15 && k < .85 ? (k - .15) / .7 : 0; } else { const u = k < .3 ? 1 - part(k, 0, .3) : k > .62 ? part(k, .62, 1) : 0; x += 10 * u; y += (A[1] + 88 > innerHeight ? -12 : 12) * u; s = k > .3 && k < .5 ? .86 : 1; w = k > .34 ? (k - .34) / .5 : 0; }

    const W = innerWidth, H = innerHeight, y1 = Z ? Math.max(A[1], Z[1]) : A[1], x1 = Z ? Math.max(A[0], Z[0]) : A[0], x0 = Z ? Math.min(A[0], Z[0]) : A[0], y0 = Z ? Math.min(A[1], Z[1]) : A[1], up = y1 + 88 > H, left = x1 + 54 > W && (x0 > 56 || x > W / 2), side = up && y0 < 100 ? (x1 + 80 > W ? 1 : -1) : 0, turn = side ? (62 + 36 * y / H) * side   : up ? (left ? 160 : -160) : left ? 24 : -12;
    box.setAttribute('viewBox', '0 0 ' + W + ' ' + H); box.hand.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + turn + ') scale(' + (left && !up ? -s : s) + ' ' + s + ')');
    box.ring.setAttribute('cx', A[0]); box.ring.setAttribute('cy', A[1]); box.end.style.display = box.line.style.display = Z ? '' : 'none'; if (Z) { box.end.setAttribute('cx', Z[0]); box.end.setAttribute('cy', Z[1]); box.line.setAttribute('d', 'M' + (P || [A, Z]).map(q => q[0] + ' ' + q[1]).join('L')); box.line.setAttribute('stroke-dasharray', two ? '2 9' : 'none'); }
    box.wave.style.opacity = w > 0 && w < 1 ? 1 - w : 0; box.wave.setAttribute('cx', A[0]); box.wave.setAttribute('cy', A[1]); box.wave.setAttribute('r', 21 + 16 * w);
    if (old) rest = true;   else if (calm()) tick = setTimeout(() => { raf = requestAnimationFrame(draw); }, 250); else raf = requestAnimationFrame(draw);
  }
  function show(o) {
    hide(); if (!o) return false; if (o.swipe) { const [e, dx, dy] = o.swipe, r = e.getBoundingClientRect(), m = Math.min(r.width, r.height) * .24, x = r.width / 2, y = r.height / 2; o = { at: [e, x - dx * m, y - dy * m], to: [e, x + dx * m, y + dy * m] }; }
    const path = o.path && o.path.map(fix); if (path) { if (path.length < 2 || path.some(q => !q)) return false; o = { at: o.path[0] }; } if (!o.at) return false; const at = fix(o.at); if (!at || !pt(at)) return false;
    spot = { at, to: fix(o.to), then: onScreen(fix(o.then)), hold: !!o.hold, path }; if (!box) build(); box.classList.add('on'); t0 = performance.now(); draw(t0); return true;
  }
  function hide() { spot = null; rest = false; cancelAnimationFrame(raf); clearTimeout(tick); if (box) box.classList.remove('on'); }
  window.STDG_FIRST = { show, hide, now: () => spot && { at: pt(spot.at), to: spot.to && pt(spot.to), then: spot.then && pt(spot.then), hold: spot.hold, path: spot.path && spot.path.map(pt) } };
})();
