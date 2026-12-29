

(function () {
  'use strict'; const D = document, X = window.STDG, G = D.documentElement.dataset.g, get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {   } };
  const T = { head: '오늘의 비틀기: ', go: '비틀어서 한다', no: '비틀기 없이', got: '되면 이 이름의 도장을 받는다. 안 되어도 잃는 것은 없다.', one: '되돌리기와 힌트가 없다.', sun: '해가 지기 전에 끝낸다. 해가 져도 판은 끝까지 할 수 있다.', lamp: '방금 누른 자리만 환하다.', big: '한 단계 큰 판이다.', down: '해가 졌다. 판은 그대로 이어 한다.', stop: '「한 번에」 판에는 되돌리기와 힌트가 없다' };
  const t = get('stdg-today'), k = t && t.tw, x = (window.STDG_TWISTS || {})[k], day = t && t.day, info = () => X.roundInfo() || {}; if (!x || !Array.isArray(t.g) || !t.g[2] || t.g[2][0] !== G) return;
  let on = false, off = null; const past = get('stdg-tw') || {}; if (past.day === day && past.end) return;
  const mark = v => put('stdg-tw', { day, end: v }), mine = () => on && info().kind === 'day';


  const RULE = {
    one() {
      const B = '#undoBtn, #hintBtn', stop = e => { if (!mine()) return; const b = e.type === 'keydown' ? !D.querySelector('.overlay.show') && /^[zhuㅋㅗㅕ]$/i.test(e.key) : e.target.closest && e.target.closest(B); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); if (e.type !== 'pointerdown') X.say(T.stop); };
      for (const n of ['click', 'pointerdown', 'keydown']) addEventListener(n, stop, true); D.querySelectorAll(B).forEach(b => b.classList.add('tw-no')); return () => { for (const n of ['click', 'pointerdown', 'keydown']) removeEventListener(n, stop, true); D.querySelectorAll('.tw-no').forEach(b => b.classList.remove('tw-no')); };
    },

    sun() {
      const s = D.createElement('i'), live = X.live; s.className = 'tw-sun'; let set = false; const lim = () => { const n = window.STDG_PACE && STDG_PACE.now, g = X.rivals.now(); return 1.2 * (n && n.rec || g && g.m && g.m[0] || 1e9); };
      const draw = v => { const p = Math.min(1, v / lim()), b = D.querySelector('.pc-t'); if (b && s.parentNode !== b) b.prepend(s); s.style.setProperty('--p', p.toFixed(3)); if (b) b.classList.toggle('tw-night', p >= 1); if (p >= 1 && !set) { set = true; X.say(T.down); } }; draw(0); if (!s.parentNode) setTimeout(() => draw(0), 600);
      const f = X.live = function (v) { const r = live.apply(X, arguments); if (mine() && typeof v === 'number') draw(v); return r; };
      return Object.assign(() => { s.remove(); const b = D.querySelector('.tw-night'); if (b) b.classList.remove('tw-night'); if (X.live === f) X.live = live; }, { win: r => typeof r.score === 'number' && r.score <= lim() });
    },


    lamp() {
      const P = [...D.querySelectorAll('.board-area .pic')].filter(e => e.getClientRects().length), B = P.length > 1 ? P : [D.querySelector('.stdg-bd') || D.querySelector('.board-area')], L = B.map(() => { const d = D.createElement('div'); d.className = 'tw-dark'; d.setAttribute('aria-hidden', 'true'); D.body.append(d); return d; }); let at = [.5, .5], hid = 0;
      const lay = () => B.forEach((b, i) => { const r = b.getBoundingClientRect(); L[i].style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;border-radius:' + getComputedStyle(b).borderRadius + ';--x:' + at[0] * r.width + 'px;--y:' + at[1] * r.height + 'px;--r:' + Math.max(62, Math.min(r.width, r.height) * .27) + 'px'; });
      const to = (x, y) => { for (const b of B) { const r = b.getBoundingClientRect(), p = [(x - r.left) / r.width, (y - r.top) / r.height]; if (p[0] < 0 || p[0] > 1 || p[1] < 0 || p[1] > 1) continue; at = p; lay(); return; } }, veil = v => L.forEach(d => { d.hidden = v; });
      const down = e => { if (e.target.closest && e.target.closest('#hintBtn')) { veil(true); clearTimeout(hid); hid = setTimeout(() => veil(false), 2600); } else if (e.isPrimary) to(e.clientX, e.clientY); }, foc = e => { const b = B.find(q => q.contains(e.target)), r = b && e.target.getBoundingClientRect(); if (r && r.width < b.offsetWidth * .6) to(r.left + r.width / 2, r.top + r.height / 2); };
      addEventListener('pointerdown', down, true); addEventListener('focusin', foc); addEventListener('resize', lay); const o = new ResizeObserver(lay); B.forEach(b => o.observe(b)); o.observe(D.body); lay(); const see = () => B.map(b => b.getBoundingClientRect().top).join(); let was = see(); const iv = setInterval(() => { const s = see(); if (s !== was) { was = s; lay(); } }, 120);   if (P.length > 1) { veil(true); const first = () => { removeEventListener('click', first, true); removeEventListener('keydown', first, true); if (on) veil(false); }; setTimeout(() => { addEventListener('click', first, true); addEventListener('keydown', first, true); }); }   return () => { clearInterval(iv); clearTimeout(hid); removeEventListener('pointerdown', down, true); removeEventListener('focusin', foc); removeEventListener('resize', lay); o.disconnect(); L.forEach(d => d.remove()); };
    },
    big: () => () => {   }
  };
  const quit = () => { on = false; if (off) off(); off = null; };
  function skip() { mark('no'); quit(); const m = k === 'big' && window.STDG_SMALL && STDG_SMALL(G); if (m) { const q = new URLSearchParams({ ui: '2', day, mode: m }); location.replace(location.pathname + '?' + q); } }
  function ask() {
    if (info().kind !== 'day' || D.querySelector('.overlay.show, .stdg-gate, .stdg-scene')) return false;
    X.overlay(T.head + x[2], T[k] + ' ' + T.got, [{ label: T.go, primary: true, onClick() { on = true; off = RULE[k](); } }, { label: T.no, onClick: skip }]); return true;
  }
  const fin = X.finish; X.finish = function (r) {
    if (mine() && r) { const ok = r.win && !(r.help > 0) && (!off.win || off.win(r)); quit(); if (ok) { mark('ok'); const s = get('stdg:stamps') || {}; s.got = s.got || {}; if (!s.got[x[0]]) { s.got[x[0]] = day; put('stdg:stamps', s); setTimeout(() => X.stampNote([x]), 2300); } } }
    return fin.apply(X, arguments);
  };
  const st = X.start; X.start = function () { const y = st.apply(X, arguments); if (on && info().kind !== 'day') quit(); return y; };
  let n = 0; const go = () => { if (!ask() && n++ < 20 && info().kind === 'day') setTimeout(go, 400); }; go();
  window.STDG_TW = { get on() { return on; }, k };
})();
