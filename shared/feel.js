

(function () {
  'use strict'; const D = document, H = D.documentElement, X = window.STDG, G = H.dataset.g, still = () => matchMedia('(prefers-reduced-motion: reduce)').matches, coat = () => +getComputedStyle(H).getPropertyValue('--coat') || 6;
  let got = null; const sound = () => got || (got = new Promise(ok => { const s = D.createElement('script'); s.src = '../../shared/sound.js?v=f5f21ec8'; s.onload = ok; s.onerror = () => { got = null; ok(); }; D.head.append(s); })), on = () => X.settings.get().sound;

  window.STDG_FEEL = (name, ctx) => { const S = window.STDG_SOUND; if (S && S.play(ctx, name.replace(/^c(9|1\d)$/, 'c8'), coat())) return []; };
  if (on()) sound(); addEventListener('stdg-settings', () => { if (on()) sound(); });


  const vis = e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden', own = e => [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()); let sp = null;
  const things = () => { const L = [], R = D.createRange(); for (const e of D.querySelectorAll('.wrap *, .stdg-goal, .fl-row')) { if (e === sp || e.closest('.overlay, svg *')) continue; const box = e.matches('button, canvas, svg, img, input, .stdg-bd, .board-area, .fl-row, .topbar'); if (!(box || own(e)) || !vis(e)) continue; if (box) L.push(e.getBoundingClientRect()); else if (e.closest('.stdg-goal')) { R.selectNodeContents(e); for (const q of R.getClientRects()) L.push({ left: q.left - 14, right: q.right + 14, top: q.top - 4, bottom: q.bottom + 4 }); } else { R.selectNodeContents(e); L.push(...R.getClientRects()); } } return L; };
  function seat() {
    const b = D.querySelector('.stdg-bd') || D.querySelector('.board-area'), t = D.querySelector('.topbar'); if (!b || !t || H.matches('.stdg-lie, .stdg-big')) return null; const L = things(), r = b.getBoundingClientRect(), top = t.getBoundingClientRect().bottom + 2, right = Math.min(innerWidth - 4, Math.max(r.right, innerWidth - 12));
    for (let y = Math.min(r.top - 46, innerHeight - 48); y >= top; y -= 3) for (const x of [right - 44, right - 60, right - 90]) if (L.every(q => q.right <= x || q.left >= x + 44 || q.bottom <= y || q.top >= y + 44)) return [x, y];
    return null;
  }
  function speaker() {
    if (sp) { sp.remove(); sp = null; } if (on() || X.funStats().fin >= 3 || D.querySelector('.overlay.show, .stdg-gate')) return; const p = seat(); if (!p) return;
    sp = D.createElement('button'); sp.type = 'button'; sp.className = 'fe-snd'; sp.setAttribute('aria-label', '소리 켜기'); sp.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16.5 8.5l5 7m0-7l-5 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'; sp.style.left = p[0] + 'px'; sp.style.top = p[1] + 'px';
    sp.onclick = () => { X.settings.set('sound', 1); const b = sp; b.disabled = true; b.classList.add('on'); b.setAttribute('aria-label', '소리를 켰다'); sound().then(() => X.fx.sfx('ok')); setTimeout(() => { b.remove(); if (sp === b) sp = null; }, 900); }; D.body.append(sp);
  }
  const late = () => setTimeout(speaker, 700); let rz = 0; if (D.readyState === 'complete') late(); else addEventListener('load', late); addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(speaker, 300); });
  addEventListener('pointerup', () => { if (sp && !sp.disabled) setTimeout(() => { if (!sp || sp.disabled) return; const q = sp.getBoundingClientRect(); if (D.querySelector('.overlay.show') || things().some(r => r.right > q.left && r.left < q.right && r.bottom > q.top && r.top < q.bottom)) { sp.remove(); sp = null; } }, 60); }, { passive: true });


  const tw = () => { let t = null; try { t = JSON.parse(localStorage.getItem('stdg-today')); } catch (e) {   } const i = X.roundInfo(); const d = new Date(), here = new URLSearchParams(location.search), z = v => String(v).padStart(2, '0'); if (!t || !t.tw || !t.g || !t.g[2] || t.g[2][0] !== G || !i || i.kind !== 'day' || t.day !== d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate())) return; const q = new URLSearchParams(String(t.g[2][2]).split('?')[1]); q.delete('ui'); if (![...q].every(([a, b]) => here.get(a) === b) || (here.get('mode') && !q.get('mode'))) return;   const s = D.createElement('script'); s.src = '../../shared/twist.js?v=d4761044'; let n = 0; (function wait() { if (window.STDG_TWISTS) D.head.append(s); else if (n++ < 40) setTimeout(wait, 150); })(); }; tw();


  const HOP = { 1: [{ translate: '0 0' }, { translate: '0 -12px' }, { translate: '0 0' }], 2: [{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '8deg' }, { rotate: '0deg' }], 3: [{ scale: '1' }, { scale: '1.12' }, { scale: '1' }], 4: [{ rotate: '0deg', translate: '0 0' }, { rotate: '-7deg', translate: '-3px 0' }, { rotate: '6deg', translate: '3px 0' }, { rotate: '0deg', translate: '0 0' }], 5: [{ filter: 'brightness(1)' }, { filter: 'brightness(1.5)' }, { filter: 'brightness(1)' }], 6: [{ scale: '1 1' }, { scale: '1.1 .84' }, { scale: '.94 1.12' }, { scale: '1 1' }] };
  let last = null; addEventListener('pointerdown', e => { if (e.isPrimary && !e.target.closest('.overlay, .topbar, .controls')) last = [e.clientX, e.clientY]; }, { capture: true, passive: true });

  function cells(b) { const N = new Map(); for (const e of b.querySelectorAll('*')) { if (e.closest('svg') || e.tagName === 'CANVAS') continue; const r = e.getBoundingClientRect(); if (r.width < 14 || r.height < 14 || r.width > b.offsetWidth * .6) continue; const k = e.tagName + Math.round(r.width) + 'x' + Math.round(r.height); if (!N.has(k)) N.set(k, []); N.get(k).push(e); } const L = [...N.values()].sort((x, y) => y.length - x.length)[0]; return L && L.length >= 6 && L.length <= 160 ? L.filter(e => !L.includes(e.parentElement)) : []; }
  function ripple() {
    const b = D.querySelector('.stdg-bd') || D.querySelector('.board-area'); if (!b || still()) return; const B = b.getBoundingClientRect(), p = last && last[0] >= B.left && last[0] <= B.right && last[1] >= B.top && last[1] <= B.bottom ? last : [B.left + B.width / 2, B.top + B.height / 2], L = cells(b).map(e => { const r = e.getBoundingClientRect(); return [e, Math.hypot(r.left + r.width / 2 - p[0], r.top + r.height / 2 - p[1])]; }), far = Math.max(1, ...L.map(x => x[1])), K = HOP[coat()] || HOP[6]; window.__ripple = L.length;
    for (const [e, d] of L) e.animate(K, { duration: 380, delay: 60 + d / far * 250, easing: 'ease-in-out' });
    if (!L.length && window.STDG_MOOD) [0, 1, 2].forEach(i => setTimeout(() => STDG_MOOD.burst([B.left + B.width * (.22 + i * .28), B.top + B.height * .45], 9), i * 130));
  }
  const fin = X.finish; X.finish = function (r) { const x = fin.apply(X, arguments); if (r && r.win && !X.settings.get().calm) try { ripple(); } catch (e) {   } return x; };
})();
