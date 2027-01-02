

{ const ROOT = document.currentScript.src.replace(/[^/]*$/, '');
window.STDG_FLOW = api => {
  const D = document, H = D.documentElement, $ = (q, e) => (e || D).querySelector(q), still = api.still;
  const T = { to: ['거북까지 ', '토끼까지 ', '여우까지 '], last: ['하나만 더 하면 거북!', '하나만 더 하면 토끼!', '하나만 더 하면 여우!'], keep: ['거북 ', '토끼 ', '여우 '], in: '까지', all: '별 셋!', miss: '끝까지 해 보자', tip: '힌트를 쓴 판이라 별은 치지 않는다', done: '다 됐다!', won: '이겼다!', combo: '연속', full: '별 셋을 다 모았다', more: ' 더', less: ' 줄이기', name: '이 기록의 이름', snd: '🔊 소리 켜기', toy: '장난감이 선반에 놓였다', goal: '끝까지', clean: '힌트 없이', one: '힌트를 쓰면 별은 하나', edit: '바꾸기', edit2: '이름 바꾸기. 지금은 ' };
  const WHO = ['turtle', 'rabbit', 'fox'], EMO = { turtle: '🐢', rabbit: '🐇', fox: '🦊', owl: '🦉' };
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7L12 17.7l-6.3 3.4 1.3-7L1.8 9.2l7.1-.9z"/></svg>';
  { const s = D.createElement('script'); s.src = '../../shared/feel.js?v=b4277872'; D.head.append(s); }
  if (/^(number-hunt|sudoku|cross-math|hidden-ships|memory-cards|color-link|slide-out|tower-stack|house-clues|clue-rooms|sum-cross|rule-sudoku|domino-zones|crown-zones|room-loop|rect-split|island-bridge|light-bend|mobile-balance|make-number|shuffled-nonogram|mine-trap|hex-sweeper|number-match|spot-diff|peg-jump|one-stroke|lights-off|disc-move|crumble-push|river-cross|slide-blocked|picture-cards|mix-pour|liar-baseball|matchsticks|hidden-rule|switch-escape|trap-fox|budget-merge|block-count|paper-holes|pattern-iq|trick-quiz|five-lines|clump-pop|match3-rush|planet-merge|n-back|reaction|light-order|firefly-watch|rule-switch|quick-math|gap-flyer|ball-bricks|spin-breaker|tail-throw|twin-snakes|rule-dice|mixed-chess|pop-four|nine-boards|shrink-omok|line-flip|bomb-flip|fading-omok|pick-yut|gonu|cham-gonu|seed-sow|first-capture|box-claim|cross-block|mini-checkers)$/.test(H.dataset.g || '')) { const s = D.createElement('script'); s.src = '../../shared/pace.js?v=dee5ad72'; s.onload = () => row(); D.head.append(s); }
  const num = v => Number.isInteger(v) ? v.toLocaleString('ko-KR') : v.toFixed(1), gap = (a, b) => num(Math.round(Math.abs(a - b) * 10) / 10);
  const mk = (tag, cls) => { const e = D.createElement(tag); e.className = cls; e.setAttribute('aria-hidden', 'true'); return e; };




  const by = (g, n, v) => { const b = g.by, t = b ? (Math.floor(v / b) + 1) * b : 0; return n && n < 3 && t && t < g.m[n] ? t : 0; };
  const one = (g, n, v) => v > 0 && Number.isInteger(v) && g.m[n] - v === 1 && g.m[n] >= 3;
  let el = null, lit = -1, was = '', small = false, queued = 0, turned = 0, again = null;
  const count = (g, v) => g.m.filter(m => g.dir === 'high' ? v >= m : v <= m).length;
  const pos = (g, v) => { const [a, b, c] = g.m, q = (x, p, r) => (x - p) / (r - p || 1) / 3; if (g.dir === 'high') return v <= 0 ? 0 : v < a ? v / a / 3 : v < b ? 1 / 3 + q(v, a, b) : v < c ? 2 / 3 + q(v, b, c) : 1; return v <= c ? 1 - v / (c || 1) / 3 : v <= b ? 2 / 3 - q(v, c, b) : v <= a ? 1 / 3 - q(v, b, a) : 0; };
  function make() {
    el = mk('div', 'fl-row'); el.innerHTML = '<i class="fl-face"></i><span class="fl-mid"><span class="fl-txt"></span><span class="fl-rail"><i class="fl-fill"></i>' + [1, 2, 3].map(i => '<b class="fl-st" style="left:' + i / 3 * 100 + '%">' + STAR + '</b>').join('') + '</span></span><b class="fl-val"></b>';
    again = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; place(); }); };
    addEventListener('resize', () => { turned = Date.now(); again(); }); addEventListener('load', again); if (window.ResizeObserver) { const o = new ResizeObserver(again); D.querySelectorAll('.stdg-sp').forEach(e => o.observe(e)); }
    new MutationObserver(again).observe(H, { attributes: true, attributeFilter: ['class'] });
  }


  function place() {
    if (!el || H.classList.contains('stdg-fold')) return; const a = $('.stdg-sp.a'), bar = $('.topbar'), over = Math.max(0, H.scrollHeight - innerHeight);
    const room = a ? [...D.querySelectorAll('.stdg-sp')].reduce((s, e) => s + e.offsetHeight, 0) - over : 0, is = H.classList.contains('fl-big'), fits = is ? room >= 60 : room >= 64 && (!H.classList.contains('fl-play') || Date.now() - turned < 1500), big = !!a && !small && fits && H.classList.contains('fl-on') && !el.classList.contains('flv') && !H.matches('.stdg-lie, .stdg-big');
    if (big !== is) H.classList.toggle('fl-big', big); const to = big ? a : bar; if (to && el.parentNode !== to) { to.append(el); api.tail(); }
  }
  function row() {
    const g = api.now(), on = !!(g && !g.off && (g.m || g.vs)); if (on !== H.classList.contains('fl-on')) H.classList.toggle('fl-on', on); if (!on) return; if (!el) make(); el.classList.toggle('flv', !g.m);
    const key = g.m ? g.m.join() + g.dir : 'v' + g.vs, seen = key === was && g.live !== null, S = el.querySelectorAll('.fl-st'); was = key;
    if (!g.m) S.forEach((e, i) => { e.classList.toggle('on', i < g.rv); e.classList.toggle('now', i === g.vs - 1); });
    else {
      const v = g.live === null ? 0 : g.live, n = count(g, v), low = g.dir === 'low', u = g.unit || '', shown = g.tip ? 0 : n;
      $('.fl-fill', el).style.transform = 'scaleX(' + Math.max(.001, pos(g, v)).toFixed(4) + ')';
      S.forEach((e, i) => { const y = i < shown; if (y === e.classList.contains('on')) return; e.classList.toggle('on', y); if (seen && lit >= 0 && !still()) e.animate(y ? [{ transform: 'translate(-50%,-50%) scale(.6)' }, { transform: 'translate(-50%,-50%) scale(1.7) rotate(18deg)', offset: .45 }, { transform: 'translate(-50%,-50%)' }] : [{ transform: 'translate(-50%,-50%) scale(1.3)' }, { transform: 'translate(-50%,-50%)' }], { duration: y ? 520 : 260, easing: 'ease-out' }); });
      if (seen && lit > shown && !g.tip) api.mood('hah'); lit = shown;
      const val = $('.fl-val', el), t = num(v); val.hidden = g.live === null; if (val.dataset.v !== t + u) { val.dataset.v = t + u; val.textContent = t; const s = D.createElement('small'); s.textContent = u; val.append(s); }
      $('.fl-txt', el).textContent = g.tip ? T.tip : low ? (n ? T.keep[n - 1] + num(g.m[n - 1]) + u + T.in : T.miss) : n < 3 ? (one(g, n, v) ? T.last[n] : by(g, n, v) ? num(by(g, n, v)) + u + T.in + ' ' + gap(by(g, n, v), v) + u : T.to[n] + gap(g.m[n], v) + u) : T.all; { const y = !g.tip && !low && g.live !== null && n < 3 && one(g, n, v); if (y !== el.classList.contains('last')) el.classList.toggle('last', y); }
      $('.fl-face', el).style.backgroundImage = g.live === null ? 'var(--stdg-f' + Math.max(1, low ? n : Math.min(3, n + 1)) + ')' : '';
      if (H.classList.contains('fl-big')) requestAnimationFrame(() => dup(v));
    }
    if (el.parentNode) again(); else place(); if (window.STDG_PACE) STDG_PACE.row(el, g);
  }

  let same = null; function dup(v) {
    if (!(v > 1)) return; const all = [...D.querySelectorAll('.wrap > .hud .stat')].filter(e => e.getClientRects().length || e.classList.contains('fl-dup')), hit = all.filter(e => { const b = $('b', e); return b && b.textContent.trim().replace(/,/g, '') === String(v); });
    same = same ? same.filter(e => hit.includes(e)) : hit; D.querySelectorAll('.fl-dup').forEach(e => { if (!same.includes(e)) e.classList.remove('fl-dup', 'not1'); }); if (same[0]) { same[0].classList.add('fl-dup'); same[0].classList.toggle('not1', all.length > 1); }
  }


  const pool = []; let pi = 0, fly = 0, flyAt = 0, late = 0;

  const soon = f => requestAnimationFrame(() => setTimeout(f));
  const bit = cls => D.body.appendChild(mk('i', 'fl-bit ' + cls)), at = (e, p) => { e.style.left = p[0] + 'px'; e.style.top = p[1] + 'px'; };
  addEventListener('pointerdown', e => {
    if (!e.isPrimary || !e.target.closest || e.target.closest('.overlay, .topbar, #stdgMenu')) return; if (e.target.closest('.stdg-bd, .stdg-lo, .board-area')) H.classList.add('fl-play');
    if (still() || !e.target.closest('.stdg-bd, .stdg-lo, .board-area, canvas, .controls')) return; const xy = [e.clientX, e.clientY], t0 = performance.now(); soon(() => { late = late * .6 + (performance.now() - t0) * .4; if (late > 34) return; const r = pool[pi] || (pool[pi] = bit('ring')); pi = (pi + 1) % 4; at(r, xy);
    r.animate([{ transform: 'translate(-50%,-50%) scale(.35)', opacity: .75 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], { duration: 300, easing: 'ease-out' }); });
  }, { capture: true, passive: true });
  addEventListener('keydown', () => H.classList.add('fl-play'), { capture: true, once: true });
  const mid = e => { if (!e) return null; if (!e.getBoundingClientRect) return typeof e.x === 'number' ? [e.x, e.y] : null; const b = e.getBoundingClientRect(); return b.width ? [b.left + b.width / 2, b.top + b.height / 2] : null; };
  const hit = (e, n, star) => { if (still() || (late > 34 && !window.STDG_MOOD)) return; const p = mid(e); if (p) soon(() => burst(p, n, star)); };
  function burst(p, n, star) {

    if (window.STDG_MOOD) STDG_MOOD.burst(p, n, late > 34); else for (let i = 0; i < n; i++) { const d = bit('dot k' + i % 3), a = Math.PI * 2 * i / n + i % 2 * .4, r = 28 + i % 3 * 9; at(d, p); d.animate([{ transform: 'translate(-50%,-50%)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * r + 'px,' + (Math.sin(a) * r + 8) + 'px) scale(.3)', opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.15,.7,.4,1)' }).onfinish = () => d.remove(); }
    const t = star && el && H.classList.contains('fl-on') && !el.classList.contains('flv') && mid($('.fl-val', el)); if (!t || fly > 3 || performance.now() - flyAt < 90) return; fly++; flyAt = performance.now();
    const s = bit('star'), x = t[0] - p[0], y = t[1] - p[1]; s.innerHTML = STAR; at(s, p);
    s.animate([{ transform: 'translate(-50%,-50%) scale(.4)' }, { transform: 'translate(calc(-50% + ' + (x * .25 + 24) + 'px),calc(-50% + ' + y * .3 + 'px)) scale(1.15)', offset: .4 }, { transform: 'translate(calc(-50% + ' + x + 'px),calc(-50% + ' + y + 'px)) scale(.6)' }], { duration: 460, easing: 'ease-in-out' }).onfinish = () => { s.remove(); fly--; el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 180 }); };
  }
  let cb = null, cbT = 0;
  function combo(n, label) {
    if (still()) return false; if (!cb) cb = D.body.appendChild(mk('div', 'fl-combo')); const b = $('.stdg-bd') || $('.board-area'), r = b && b.getBoundingClientRect(); cb.style.left = Math.min(innerWidth - 60, Math.max(60, r ? r.left + r.width / 2 : innerWidth / 2)) + 'px'; cb.style.top = Math.max(64, (r ? r.top : 120) - 14) + 'px'; cb.dataset.hot = n >= 8 ? 3 : n >= 5 ? 2 : 1;
    const k = D.createElement('b'); k.textContent = n; cb.replaceChildren(k, (label || T.combo) + '!'); cb.classList.add('on'); cb.animate([{ transform: 'translate(-50%,-50%) scale(.7)' }, { transform: 'translate(-50%,-50%) scale(1.18)', offset: .5 }, { transform: 'translate(-50%,-50%)' }], { duration: 240 }); clearTimeout(cbT); cbT = setTimeout(miss, 1300); return true;
  }
  function miss() { if (cb) cb.classList.remove('on'); }


  const figs = {}, TALL = 640;
  function fetchFigs() { const g = api.now(), vs = g && g.vs; for (const k of vs ? [WHO[g.vs - 1] + '_joy', WHO[g.vs - 1] + '_sad'] : g && g.m ? WHO.map(w => w + '_joy').concat('turtle_sad', 'owl_joy') : ['owl_joy', 'turtle_sad', 'owl_sad']) if (!figs[k]) (figs[k] = new Image()).src = ROOT + 'cast/' + k + '.webp'; }
  const idle = window.requestIdleCallback || (f => setTimeout(f, 200)); if (innerHeight >= TALL && !(navigator.connection || {}).saveData) setTimeout(() => idle(fetchFigs, { timeout: 4000 }), 2500);

  const SL = (/\/games\/([\w-]+)\//.exec(location.pathname) || [])[1]; if (SL && !(navigator.connection || {}).saveData) setTimeout(() => idle(() => { const j = STDG.journey.get(); if (window.STDG_SEEN || STDG.statsFor(SL).finishes || j && !j.done && j.asks.some(a => a.s === SL && !a.d)) return; const s = D.createElement('script'); s.src = ROOT + 'seen.js'; D.head.append(s); }, { timeout: 4000 }), 4000);


  function word(vs) { miss(); if (still()) return; const e = D.body.appendChild(mk('div', 'fl-word')); e.textContent = vs ? T.won : T.done; e.animate([{ transform: 'translate(-50%,-50%) scale(.5)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.12)', opacity: 1, offset: .3 }, { transform: 'translate(-50%,-50%)', opacity: 1, offset: .8 }, { transform: 'translate(-50%,-50%)', opacity: 0 }], { duration: 900, easing: 'ease-out' }).onfinish = () => e.remove(); }


  function toyIn(ov, old) {
    const g = (/\/games\/([\w-]+)\//.exec(location.pathname) || [])[1], ex = $('.stdg-extra', ov), card = $('.card', ov); let d = null; try { d = JSON.parse(localStorage.getItem('stdg:' + g)); } catch (e) {   } if (!d || d.finishes !== 1 || STDG.tell.on || !ex) return;
    if (!old && window.STDG_SEEN && !$('.tl', ov)) { const e = STDG_SEEN.strip(g); if (e) { ex.append(e); requestAnimationFrame(() => { e.fit(); const m = $('.stdg-more', ov), n = $('.fl-snd', ex), o = $('p.stdg-one', ex), full = () => card.scrollHeight > card.clientHeight + 1; if (full() && n) m ? m.append(n) : n.remove(); if (full() && o && m) m.append(o); if (full()) { if (o) ex.append(o); e.remove(); toyIn(ov, true); } }); return; } }
    const a = D.createElement('a'), i = new Image(), s = D.createElement('span'), b = D.createElement('b'), one = $('p.stdg-one', ex); a.className = 'stdg-got fl-toy' + (one ? ' stdg-one' : ''); a.href = '../../index.html#shelf'; a.style.cssText = 'display:flex;align-items:center;gap:8px;color:inherit;text-decoration:none;justify-content:flex-start;padding:4px 12px;min-height:48px;box-sizing:border-box'; i.alt = ''; i.style.cssText = 'width:44px;height:44px;flex:none;object-fit:contain'; i.onerror = () => i.remove(); i.src = '../../shared/toy/' + g + '.webp'; b.textContent = T.toy; s.append(b);
    if (one) { const t = D.createElement('small'); t.append(...one.childNodes); s.append(t); one.replaceWith(a); } else ex.append(a); a.append(i, s);
    requestAnimationFrame(() => { if (card.scrollHeight > card.clientHeight + 1) { const n = $('.fl-snd', ex), m = $('.stdg-more', ov); if (n) m ? m.append(n) : n.remove(); } requestAnimationFrame(() => { if (a.isConnected && card.scrollHeight > card.clientHeight + 1) { if (one) { one.append(...$('small', s).childNodes); a.replaceWith(one); } else a.remove(); } }); });
  }

  function say3(card, r, g, n) {
    const was = $('.fl-say', card); if (was) was.remove(); if (n < 0 || !g || !$('.fl-3s', card)) return; const e = D.createElement('div'), day = r.stars > 0, u = g.unit || r.unit || '', w = i => T.keep[i] + (g.m ? num(g.m[i]) + u : ''); e.className = 'fl-say';
    if (r.help > 0) e.textContent = day ? T.one : T.tip;
    else (g.how ? [T.goal].concat(g.how) : g.m ? [day ? T.goal : w(0), w(1), w(2)] : day ? [T.goal, T.clean] : [0, 1, 2].map(i => T.keep[i].trim())).forEach((t, i) => { const s = D.createElement(i < n ? 'b' : 'span'); s.textContent = '★'.repeat(i + 1) + ' ' + t; e.append(i ? ' ' : '', s); });
    $('h2', card).after(e); const x = $('.stdg-sw', card); if (x) x.remove();
  }
  function res(ov, r, o) { toyIn(ov);
    const card = $('.card', ov), g = api.now(), rv = r.rival, tip = r.help > 0, sc = typeof r.score === 'number' ? r.score : null, m = !r.calm && g && g.m && sc !== null ? g : null; ov.classList.add('fl-res');
    const n = r.calm || r.bare ? -1 : r.stars ? r.stars : g && g.vs ? (r.win && !tip ? g.vs : 0) : m ? tip || (m.dir === 'low' && r.win === false) ? 0 : count(m, sc) : -1, good = !!(r.win || n > 0 || (window.STDG_PACE && STDG_PACE.won())), who = g && g.vs && !r.calm ? WHO[g.vs - 1] : n > 0 ? WHO[n - 1] : n === 0 && !good ? 'turtle' : 'owl';
    const goal = good && !n && m && m.dir === 'high' ? m.m[0] : 0, lamps = goal > 1 && goal < 7 && sc > 0 ? '<span class="fl-lamps">' + Array.from({ length: goal }, (_, i) => '<i' + (i < sc ? ' class="on"' : '') + ' style="--i:' + i + '"></i>').join('') + '</span>' : '';
    const old = $('.fl-top', card); if (old) old.remove(); const t = mk('div', 'fl-top' + (good ? '' : ' no')), A = window.STDG_ART, mo = good ? g && g.vs && !r.calm ? 'oops' : 'joy' : g && g.vs ? 'joy' : 'think'; t.innerHTML = '<i class="fl-rays"></i><span class="fl-who">' + (A && A.face(who, mo) || EMO[who]) + '</span>' + (n < 0 || (good && !n) ? lamps : '<span class="fl-3s">' + [0, 1, 2].map(i => '<b' + (i < n ? ' class="on"' : '') + ' style="--i:' + i + '">' + STAR + '</b>').join('') + '</span>'); card.prepend(t); $('.fl-who', t).dataset.f = who + '.' + mo; if (window.STDG_MOOD) STDG_MOOD.face(who, mo);
    const im = figs[who + (good ? '_joy' : '_sad')]; if (im && im.complete && im.naturalWidth && innerHeight >= TALL) {
      const f = $('.fl-who', t), i = new Image(); i.className = 'fl-fig'; i.alt = ''; i.src = im.src; f.replaceWith(i); t.classList.add('fig'); requestAnimationFrame(() => { if (card.scrollHeight > card.clientHeight + 1) { i.replaceWith(f); t.classList.remove('fig'); } });
    }
    if (good && window.STDG_MOOD) setTimeout(() => STDG_MOOD.fall(t, late > 34), 320); else if (!good) t.append(mk('i', 'fl-lamp'));
    say3(card, r, g, n);
    const nx = $('.fl-next', card); if (nx) nx.remove(); if (window.STDG_PACE && STDG_PACE.res(card, r)) return; if (!m || tip || o.room) return; const u = m.unit || r.unit || '', k = count(m, sc), low = m.dir === 'low', t10 = low ? 0 : by(m, k, sc), op = t10 && $('.stdg-opp:not(:has(small)) .h > b', card);  
    if (op) { op.textContent = num(t10) + u + T.in + ' ' + gap(t10, sc) + u + T.more; op.dataset.lampd = sc % m.by ? 'off' : 'lit'; $('.stdg-opp .bar i', card).style.width = Math.max(4, Math.round(sc % m.by / m.by * 100)) + '%'; } if (o.near || r.stars) return; if (low && r.win === false) return;
    const p = D.createElement('div'); p.className = 'fl-next';   if (t10) p.dataset.lampd = sc % m.by ? 'off' : 'lit'; p.textContent = k > 2 ? T.full : t10 ? num(t10) + u + T.in + ' ' + gap(t10, sc) + u + T.more : T.to[k] + gap(m.m[k], sc) + u + (low ? T.less : T.more); ($('.stdg-top', card) || $('h2', card)).after(p);
  }

  function nm(ex, r, badge) {
    r.named = true; try { localStorage.setItem('stdg-named', '1'); } catch (e) {   } const F = STDG.friends, e = D.createElement('div'); e.className = 'stdg-nm';
    const draw = () => { const n = F.mine(), t = D.createElement('span'), s = D.createElement('small'), b = D.createElement('button'); t.className = 't'; t.textContent = n; s.textContent = T.name; t.append(s); b.className = 'btn'; b.type = 'button'; b.textContent = T.edit; b.setAttribute('aria-label', T.edit2 + n); e.replaceChildren(F.face(n, badge()), t, b); b.onclick = () => { const f = F.form(draw); e.replaceChildren(f); f.firstChild.focus(); }; }; draw(); ex.append(e);
  }
  function snd(ex, r, on, put) { if (!r.snd) put('sndq', 1); r.snd = true; const b = D.createElement('button'); b.className = 'fl-snd'; b.type = 'button'; b.textContent = T.snd; b.onclick = () => on(b); ex.append(b); }
  return { row, nm, snd, hit, miss: () => { miss(); if (window.STDG_MOOD) STDG_MOOD.tilt(); }, combo, word, res };
}; }
