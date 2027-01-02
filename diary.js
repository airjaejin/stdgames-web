


(function () {
  const CSS = `
  .flagCard { display: flex; align-items: center; gap: var(--s3); margin: 0 0 var(--s3); padding: var(--s3); border-radius: var(--r2); background: var(--panel); border: 1px solid var(--line); } .flagCard .stdg-flag { flex: none; width: 32px; height: 38px; } .flagCard b { display: block; font-size: var(--f2); } .flagCard small { display: block; font-size: var(--f1); line-height: 1.4; color: var(--muted); word-break: keep-all; }
  .overlay .dy { text-align: left; }
  .overlay .grd { min-height: 60px; margin: 0 0 4px; } .overlay .grd .lb { margin: 0 0 4px; } .g8 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; margin: 0 0 6px; } .g8 div { padding: 4px 2px; border-radius: 12px; background: var(--bg); text-align: center; } .g8 b { display: block; font-size: 18px; line-height: 1.25; color: var(--ink); white-space: nowrap; } .g8 .no b { font-size: 13px; line-height: 22px; font-weight: 400; color: var(--muted); } .g8 span { display: block; font-size: 13px; line-height: 1.25; color: var(--muted); }
  .grd .gm { display: flex; align-items: center; gap: 6px; } .grd .gm > span { flex: none; font-size: 13px; color: var(--muted); } .overlay .grd .gm .btn { flex: 1 1 0; width: auto; min-width: 0; min-height: 44px; margin: 0; padding: 0 4px; font-size: 15px; } .grd .gm .btn[aria-pressed="true"] { border-color: var(--accent); box-shadow: inset 0 0 0 2px var(--accent); font-weight: 700; }
  .overlay .dy .d3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin: 0 0 8px; }
  .overlay .dy .d3 div { border: 1px solid var(--line); border-radius: 10px; padding: 6px 8px; background: var(--bg); }
  .overlay .dy .d3 b { display: block; font-size: 17px; letter-spacing: -.3px; line-height: 1.3; color: var(--ink); white-space: nowrap; }
  .overlay .dy .d3 span { display: block; font-size: 13px; line-height: 1.3; color: var(--muted); word-break: keep-all; }
  .overlay .dy .hd { margin: 8px 0 2px; font-size: 14px; font-weight: 700; color: var(--ink); }
  @media (max-width: 300px) { .overlay .dy .alc { flex-wrap: wrap; } .overlay .dy .alc .btn { flex: 1 1 40%; } .overlay .dy .d3 { grid-template-columns: 1fr; } }
  .overlay .dy .ht { display: block; width: 100%; height: auto; cursor: pointer; }
  .overlay .dy .ht text { font-size: 13px; fill: var(--muted); }
  .overlay .dy .ht .z { fill: none; stroke: var(--muted); stroke-opacity: .5; }
  .overlay .dy .ht .c { fill: var(--accent); }
  .overlay .dy .ht .pk { fill: none; stroke: var(--ink); stroke-width: 1.6; }
  .overlay .dy .hn { margin: 2px 0 8px; font-size: 13px; line-height: 1.45; color: var(--ink); word-break: keep-all; }
  .overlay .dy .dh { margin: 10px 0 2px; font-size: 13px; font-weight: 700; color: var(--muted); }
  .overlay .dy .dr { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 48px; padding: 3px 0; border: 0; border-top: 1px solid var(--line); background: none; color: var(--ink); font: inherit; text-align: left; cursor: pointer; }
  .overlay .dy .dr:hover .t { color: var(--accent-text); }
  .overlay .dy .dr .t { flex: 1 1 0; min-width: 0; font-size: 14px; font-weight: 700; line-height: 1.3; word-break: keep-all; }
  .overlay .dy .dr .t small { display: block; font-size: 13px; font-weight: 400; color: var(--muted); }
  .overlay .dy .dr .v { flex: none; max-width: 38%; font-size: 14px; font-weight: 700; text-align: right; font-variant-numeric: tabular-nums; }
  .overlay .dy .dp { padding: 2px 0 10px; }
  .overlay .dy .acts { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0 0; }
  .overlay .dy .acts .btn { flex: 1 1 auto; min-height: 44px; padding: 4px 10px; font-size: 14px; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; }
  .overlay .dy .more2 { width: 100%; min-height: 44px; margin-top: 8px; }
  .overlay .h2h { display: flex; gap: 2px; margin: 2px 0 6px; height: 30px; }
  .overlay .h2h span { flex: 1 1 0; min-width: 40px; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; border-radius: 4px; border: 1.5px solid var(--accent); font-variant-numeric: tabular-nums; }
  .overlay .h2h .w { background: var(--accent); color: var(--accent-ink, #fff); } .overlay .h2h .d { border-style: dashed; border-color: var(--muted); color: var(--ink); } .overlay .h2h .l { border-color: var(--muted); color: var(--ink); }
  .overlay .last { display: flex; gap: 4px; margin: 0 0 6px; align-items: center; font-size: 13px; color: var(--muted); }
  .overlay .last i { font-style: normal; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: var(--ink); border: 1.5px solid var(--muted); }
  .overlay .last i.w { background: var(--accent); border-color: var(--accent); color: var(--accent-ink, #fff); } .overlay .last i.d { border-style: dashed; }
  .overlay .sr3 .vsr .mk { flex: none; min-width: 44px; text-align: center; font-size: 14px; font-weight: 700; color: var(--ink); }
  .overlay .sr3 .vsr .mk.w { color: var(--free, var(--ink)); }
  .overlay .sbd { display: flex; align-items: center; justify-content: center; gap: 12px; margin: 0 0 8px; color: var(--ink); font-size: 15px; font-weight: 700; }
  .overlay .sbd b { font-size: 30px; line-height: 1.1; font-variant-numeric: tabular-nums; }
  .overlay .sbd span { flex: 1 1 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .overlay .sbd span:first-child { text-align: right; } .overlay .sbd span:last-child { text-align: left; }
  .overlay .gft { text-align: center; }
  .overlay .gft .im { width: min(240px, 80%); margin: 0 auto 8px; border-radius: 12px; overflow: hidden; border: 1px solid var(--line); animation: giftPop .5s cubic-bezier(.2,1.5,.5,1) both; }
  .overlay .gft .im img { display: block; width: 100%; height: auto; }
  .overlay .gft b { font-size: 19px; color: var(--ink); } .overlay .gft p { margin: 4px 0 0; font-size: 14px; color: var(--muted); word-break: keep-all; }
  @keyframes giftPop { from { transform: scale(.4) rotate(-8deg); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .overlay .gft .im { animation: none; } }`;
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const jong = t => { const s = String(t), c = s.charCodeAt(s.length - 1) - 0xAC00; return c >= 0 && c <= 11171 ? c % 28 !== 0 : /[013678]$/.test(s); }, wa = t => t + (jong(t) ? '과' : '와');
  const dur = s => s >= 3600 ? Math.floor(s / 3600) + '시간 ' + Math.round(s % 3600 / 60) + '분' : s >= 60 ? Math.round(s / 60) + '분' : s + '초';
  const WD = ['일', '월', '화', '수', '목', '금', '토'], RV = ['', '🐢', '🐇', '🦊'], NUM = ['①', '②', '③'];

  const VILL = ['turtle', 'rabbit', 'fox', 'bear', 'squirrel', 'duck', 'cat', 'owl'], AIR = { dawn: ['#cfdff4', '#ffe3cf', '#f6ead6'], day: ['#aee0ee', '#dff1f0', '#f6ead6'], dusk: ['#8f7fbe', '#e2a7a6', '#f6cf9f'], night: ['#2f3179', '#6a5aa0', '#8c6f9a'] }, SOIL = { spring: '#b5d995', summer: '#a9cf8f', fall: '#dbb673', winter: '#eef4f6' };

  const talk = j => !j || j.n < 7 || j.n === 7 && !(j.done && j.cl), met = (j, fin) => { const n = j ? j.n : 0, k = !talk(j) ? 9 : n > 2 ? 8 : n > 1 ? 6 : n ? 5 : fin ? 2 : 1; return ['turtle', 'bear', 'rabbit', 'duck', 'squirrel', 'cat', 'fox', 'owl', 'star'].slice(0, k); };

  function hello(j, day, yest) {
    let H = (window.STDG_JOURNEY || {}).hello; if (!H) return null; if (window.STDG_TWO && !talk(j)) H = STDG_TWO.hello(H, j, day); let s = null; try { s = JSON.parse(localStorage.getItem('stdg:hello')); } catch (e) {   } if (!s || !Array.isArray(s.k)) s = { d: '', k: [] };
    if (s.d !== day) { const L = met(j, true).flatMap(w => (H[w] || []).map((t, i) => [w + i, t]).filter(([k, t]) => t && (yest || t[0] !== '~') && !s.k.includes(k) && !(s.k[0] || '').startsWith(w))); if (!L.length) return null; s = { d: day, k: [L[Math.floor(STDG.rng('hello:' + day)() * L.length)][0], ...s.k].slice(0, 9) }; try { localStorage.setItem('stdg:hello', JSON.stringify(s)); } catch (e) {   } }
    const w = s.k[0].replace(/\d+$/, ''), t = H[w] && H[w][+s.k[0].slice(w.length)]; return t ? { w: w === 'star' ? '별지기' : STDG_JOURNEY.cast[w][1], t: t.replace('~', '') } : null;
  }
  function head(hd, el, at, o) {
    const r = hd.getBoundingClientRect(), W = r.width, H = r.height, q = H >= 170 ? [58, 32, 8, 74, 142, 13] : H < 95 ? [40, 17, 3, 44, 66, 8] : H < 112 ? [46, 20, 4, 53, 80, 10] : H < 130 ? [48, 23, 4, 57, 98, 10] : [52, 23, 4, 66, 112, 10], [row, S, sag, top, ph, R] = q, T = talk(at.j), M = met(at.j, at.fin), eve = T || at.dark || o.tod === 'night', A = o.air = eve ? AIR.night : AIR[o.tod], Y = t => row + sag * 4 * t * (1 - t), wait = !!window.STDG_INTRO, V = VILL.concat('star').filter(x => M.includes(x)), N = W < 300 && V.length > 4 ? V.filter((x, i) => i % 2 === 0) : V, C = T ? 8 : 7, lamps = T ? Array.from({ length: 8 }, (x, i) => i < (at.j ? at.j.n + (at.j.done && at.j.cl ? 1 : 0) : 0)) : at.week, line = eve ? '#1c1530' : '#6b5743';
    let s = '<svg class="stdg-sky" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + (o.fest ? '' : '<circle cx="' + (W < 300 ? W * .8 : W < 345 ? 162 : W / 2) + '" cy="26" r="' + (W < 345 ? 8 : R) + '" fill="' + (eve ? '#fdf0c4' : o.tod === 'day' ? '#ffd35a' : '#ffb06a') + '"/>') + (o.svg.match(/<(?:circle|ellipse|path) class="(?:air|tw)"[^>]*\/>/g) || []).join('') + '<path d="M-4 ' + row + 'Q' + W / 2 + ' ' + (row + sag * 2) + ' ' + (W + 4) + ' ' + row + '" fill="none" stroke="' + line + '" stroke-width="1.5"/>';
    [3.5, 4.5, 2.5].slice(0, at.flags).forEach(k => { const x = W * k / 8, y = Y(k / 8); s += '<path class="flg" d="M' + (x - 6) + ' ' + y + 'h12l-6 11z" fill="#e5484d" stroke="#8f231d" stroke-width=".6"/>'; });
    s += '</svg>' + N.map((n, i) => '<img class="vp" alt="" src="shared/cast/' + (n === 'star' ? 'f_star_hi' : 'h_' + n) + '.webp" style="--i:' + i + ';height:' + Math.round(ph * .81) + 'px;top:' + (top + (i % 2 ? 0 : 3)) + 'px;left:' + (N.length < 2 ? W * .16 : W / N.length * (i + .5)) + 'px">').join('') + (N.length < 2 ? '<p class="vsay" style="left:' + (W * .16 + ph * .5) + 'px">' + STDG_JOURNEY.hi + '</p>' : '') + lamps.map((on, i) => '<img class="wl' + (on ? ' on' : '') + '" alt="" src="shared/cast/p_lamp' + (on ? '' : 'off') + '.webp" style="width:' + S + 'px;left:' + (W * (i + 1) / (C + 1) - S / 2) + 'px;top:' + (Y((i + 1) / (C + 1)) - 1) + 'px">').join('');
    el.innerHTML = s; hd.style.setProperty('--air', 'linear-gradient(' + A[0] + ',' + A[1] + ' 62%,' + A[2] + ')'); hd.style.setProperty('--soil', eve ? (o.season === 'winter' ? '#5b5285' : '#3b2f55') : SOIL[o.season]); o.label = T ? '밤의 별빛 마을. 등 여덟 개 가운데 ' + lamps.filter(Boolean).length + '개가 켜졌다.' : o.label.replace(/ 여덟 집 중 .*?켜졌다\./, ''); o.top = A[0]; if (o.fest && W < 430) o.fest = { icon: o.fest.icon, name: '' }; o.ink = eve ? '#ffffff' : '#1c2430';
    hd.classList.toggle('wait', wait); return () => { if (hd.classList.contains('wait')) { hd.classList.remove('wait'); hd.classList.add('peek'); setTimeout(() => hd.classList.remove('peek'), 900); } };
  }

  function town(box, at) { if (!at) return; const v = window.STDG_ART.sky(Object.assign({}, at, { w: Math.max(240, box.clientWidth), h: 112, id: 'town' })), e = document.createElement('div'); e.className = 'jtown'; e.setAttribute('role', 'img'); e.setAttribute('aria-label', v.label); e.innerHTML = v.svg; box.prepend(e); if (innerHeight < 730) requestAnimationFrame(() => { const c = box.closest('.card'); if (c) c.append(e); });   }
  window.STDG_MORE = function (H) {
    const S = STDG, by = H.by, pic = sl => '<span class="gic">' + STDG_ICONS.icon(sl, by[sl].group) + '</span>'; { const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); }
    const extra = () => document.querySelector('.overlay .stdg-extra'), dated = d => H.md(d) + ' (' + WD[new Date(d + 'T12:00:00').getDay()] + ')';
    const mon = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) - n * 7); return d; }, plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };


    let st = { f: 'all', n: 12, day: '', open: -1 };
    function resultOf(e) { const g = by[e.slug], u = S.statsFor(e.slug).unit || ''; return e.v !== null ? H.fmt(e.v) + u : g && g.vs === 'turn' ? (e.draw ? '비김' : e.win ? '이김' : '짐') : e.win ? '풀었다' : '끝'; }
    function diary(box) {
      const all = S.log.list().filter(e => by[e.slug]), days = S.log.days(); box.innerHTML = ''; box.className = 'dy';
      if (!all.length) { box.innerHTML = '<p class="hn">아직 끝낸 판이 없다. 한 판 끝내면 여기에 남는다.</p>'; return; }
      const wk = n => { const a = mon(n), ks = Array.from({ length: 7 }, (x, i) => H.dayOf(plus(a, i))); return { n: ks.reduce((s, k) => s + ((days[k] || [0])[0] || 0), 0), s: ks.reduce((s, k) => s + ((days[k] || [0, 0])[1] || 0), 0), b: all.filter(e => e.best && ks.includes(e.day)).length }; };
      const a = wk(0), b = wk(1), df = (x, y) => b.n ? '지난주 ' + (typeof y === 'string' ? y : H.fmt(y)) : '이번 주';
      const wks = 12, a0 = mon(wks - 1), P = 22.4, X0 = 24, Y0 = 18, lv = n => !n ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4, SZ = [0, 8, 11.5, 15, 18.5], OP = [0, .45, .65, .82, 1]; let cells = '', lab = '', pm = '', played = 0;
      for (let w = 0; w < wks; w++) for (let i = 0; i < 7; i++) {
        const d = plus(a0, w * 7 + i), k = H.dayOf(d); if (k > H.today) continue; const n = (days[k] || [0])[0] || 0, l = lv(n), cx = X0 + P * (w + .5), cy = Y0 + 20 * (i + .5); if (n) played++;
        if (i === 0 && String(d.getMonth()) !== pm) { pm = String(d.getMonth()); if (w < wks - 1) lab += '<text x="' + (cx - 9) + '" y="12">' + (d.getMonth() + 1) + '월</text>'; }
        cells += l ? '<rect class="c" x="' + (cx - SZ[l] / 2).toFixed(1) + '" y="' + (cy - SZ[l] / 2).toFixed(1) + '" width="' + SZ[l] + '" height="' + SZ[l] + '" rx="3" fill-opacity="' + OP[l] + '"/>' : '<circle class="z" cx="' + cx.toFixed(1) + '" cy="' + cy + '" r="2"/>';
        if (k === st.day || (!st.day && k === H.today)) cells += '<rect class="pk" x="' + (cx - 10.4).toFixed(1) + '" y="' + (cy - 9.6) + '" width="20.8" height="19.2" rx="4"' + (st.day ? '' : ' stroke-dasharray="3 3"') + '/>';
      }
      [0, 2, 4, 6].forEach(i => { lab += '<text x="2" y="' + (Y0 + 20 * (i + .5) + 4.5) + '">' + WD[(i + 1) % 7] + '</text>'; });
      const dayLine = st.day ? dated(st.day) + ': ' + ((days[st.day] || [0])[0] ? days[st.day][0] + '판' + (days[st.day][1] ? ' · ' + dur(days[st.day][1]) : '') : '쉰 날') : '지난 12주 동안 ' + played + '일 놀았다. 점이 클수록 많이 한 날. 누르면 그날 한 판만 보인다.';
      box.innerHTML = '<div class="d3"><div><b>' + H.fmt(a.n) + '판</b><span>' + df(a.n, b.n + '판') + '</span></div><div><b>' + dur(a.s) + '</b><span>' + df(a.s, dur(b.s)) + '</span></div><div><b>★ ' + a.b + '</b><span>새 최고' + (b.n ? '<br>지난주 ' + b.b : '') + '</span></div></div>'
        + '<svg class="ht" viewBox="0 0 296 160" role="img" aria-label="지난 12주: ' + played + '일 놀았다. 아래 목록에 날마다 한 판이 있다.">' + lab + cells + '</svg><p class="hn" aria-live="polite">' + esc(dayLine) + (st.day ? ' <button type="button" class="btn" data-all="1" style="min-height:40px;padding:2px 10px;font-size:13px">모두 보기</button>' : '') + '</p>'
        + '<div class="alc" role="group" aria-label="보기">' + [['all', '전체', () => true], ['best', '새 최고', e => e.best], ['fr', '친구와', e => e.friend], ['win', '이긴 판', e => e.win]].map(([k, t, fn]) => '<button type="button" class="btn" data-f="' + k + '" aria-pressed="' + (st.f === k) + '">' + t + '<small>' + all.filter(fn).length + '</small></button>').join('') + '</div><div class="ls"></div>';
      if (S.ui2) {
        const ht = box.querySelector('.ht'), hn = ht.nextElementSibling, al = box.querySelector('.alc'), F = [['best', '새 최고'], ['fr', '친구와'], ['win', '이긴 판']], fn = (F.find(x => x[0] === st.f) || [])[1];
        box.querySelector('.ls').before(S.fold('dy:cal', '🗓 열두 주 달력', st.day ? dated(st.day) + '만 보는 중' : '지난 12주 동안 ' + played + '일 놀았다', [ht, hn]), S.fold('dy:f', '골라 보기', fn ? fn + '만 보는 중' : '새 최고, 친구와, 이긴 판', [al]));
      }
      const svg = box.querySelector('.ht'); svg.onclick = e => { const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 296, y = (e.clientY - r.top) / r.height * 160, w = Math.floor((x - X0) / P), i = Math.floor((y - Y0) / 20); if (w < 0 || w >= wks || i < 0 || i > 6) return; const k = H.dayOf(plus(a0, w * 7 + i)); if (k > H.today) return; st.day = st.day === k ? '' : k; st.open = -1; st.n = 12; diary(box); };
      const al = box.querySelector('[data-all]'); if (al) al.onclick = () => { st.day = ''; diary(box); };
      box.querySelectorAll('[data-f]').forEach(x => { x.onclick = () => { st.f = x.dataset.f; st.open = -1; st.n = 12; diary(box); }; });
      const list = all.filter(e => (!st.day || e.day === st.day) && (st.f === 'all' || (st.f === 'best' ? e.best : st.f === 'fr' ? e.friend : e.win))), ls = box.querySelector('.ls'); let last = '';
      if (!list.length) ls.innerHTML = '<p class="hn">' + (st.day ? '이 날에는' : '아직') + ' 그런 판이 없다.</p>';
      for (const e of list.slice(0, st.n)) {
        if (e.day !== last) { last = e.day; const h = document.createElement('p'); h.className = 'dh'; const d = days[e.day]; h.textContent = (e.day === H.today ? '오늘 · ' : '') + dated(e.day) + (d ? ' · ' + d[0] + '판' : ''); ls.appendChild(h); }
        const b = document.createElement('button'), g = by[e.slug], sub = [e.secs ? dur(e.secs) : '', e.daily ? '오늘의 게임' : '', e.best ? '★ 새 최고' : '', e.rv ? RV[e.rv] + ' 넘음' : '', e.who ? wa(e.who) : ''].filter(Boolean);
        b.type = 'button'; b.className = 'dr'; b.setAttribute('aria-expanded', String(st.open === e.i)); b.innerHTML = pic(e.slug) + '<span class="t"></span><span class="v"></span>';
        b.querySelector('.t').textContent = g.title; if (sub.length) { const sm = document.createElement('small'); sm.textContent = sub.join(' · '); b.querySelector('.t').appendChild(sm); } b.querySelector('.v').textContent = resultOf(e);
        b.onclick = () => { st.open = st.open === e.i ? -1 : e.i; const y = b.getBoundingClientRect().top; diary(box); const nb = box.querySelector('.dr[data-i="' + e.i + '"]'), sc = box.closest('.card'); if (nb) { if (sc) sc.scrollTop += nb.getBoundingClientRect().top - y; nb.focus({ preventScroll: true }); } };
        b.dataset.i = e.i; ls.appendChild(b); if (st.open === e.i) ls.appendChild(panel(e, box));
      }
      if (list.length > st.n) { const m = document.createElement('button'); m.type = 'button'; m.className = 'btn more2'; m.textContent = '더 보기 (' + (list.length - st.n) + '판 남음)'; m.onclick = () => { st.n += 24; diary(box); }; ls.appendChild(m); }
      if (H.past) { const m = document.createElement('button'); m.type = 'button'; m.className = 'btn more2'; m.id = 'logPast'; m.textContent = '지난 게임 하기'; m.onclick = () => H.past(); box.appendChild(m); }
      S.dress(box);
    }
    function panel(e, box) {
      const p = document.createElement('div'), g = by[e.slug], s = S.statsFor(e.slug), tr = S.log.trend(S.log.list({ slug: e.slug, mode: e.mode, limit: 20 }), { dir: s.dir || s.fdir, unit: s.unit || '' }), rp = /^r/.test(e.ref) && S.replay.get(e.ref); p.className = 'dp';
      p.innerHTML = (tr ? '<p class="hd">이 게임의 최근 ' + tr.n + '판 (위로 갈수록 잘한 판)</p>' + tr.html : '') + '<div class="acts"></div>'; S.log.trendOn(p);
      const ac = p.querySelector('.acts'), link = (t, href) => { const a = document.createElement('a'); a.className = 'btn'; a.href = href; a.textContent = t; ac.appendChild(a); };
      if (rp) link('⏪ 복기', S.replay.url(e.ref)); else if (e.ref && !/^r/.test(e.ref)) link('같은 판 다시', S.log.url(e));
      link('새 판', 'games/' + e.slug + '/index.html');
      if (S.room.has(e.slug) || S.room.decode(e.ref)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = /^[0-9A-Z]{4}-/.test(e.ref) ? '이 판에 친구 부르기' : '친구 부르기'; b.onclick = () => { const code = /^[0-9A-Z]{4}-/.test(e.ref) ? e.ref : S.room.make(e.slug); if (code) S.room.invite(code, g.title, () => H.me('log')); }; ac.appendChild(b); }
      return p;
    }


    function versus(f) {
      const out = [], R = (f.res && f.res.r) || {}, M = (f.res && f.res.m) || {}, rl = S.room.list();
      for (const rm of rl) { const as = f.as(rm.code), x = (rm.rows || []).find(q => q[0] === as), me = (rm.rows || []).find(q => q[0] === rm.me); if (!x || !by[rm.s]) continue; out.push({ t: rm.t || 0, slug: rm.s, res: R[rm.code] || '', mine: me ? me[1] : null, his: x[1], u: rm.u || '', code: rm.code, url: S.room.url(rm.code) }); }
      for (const m of S.mail.list()) { const res = M[m.slug + ':' + m.id]; if (res && by[m.slug]) out.push({ t: m.t, slug: m.slug, res, mail: true, n: m.count, url: m.url }); }
      return out.sort((a, b) => b.t - a.t);
    }

    function picks(f) {
      const V = versus(f), op = H.open(), like = S.open.get().like || {}, r = S.rng('fr:' + H.today + f.name), out = [];
      for (const g of Object.values(by)) {
        const rec = g.vs === 'rec' && S.room.has(g.slug), noise = r(), v = f.by[g.slug]; if (!(rec || g.vs === 'turn') || !(op.has(g.slug) || g.vsFirst || v)) continue;
        const x = V.find(q => q.slug === g.slug && q.res), gap = x && rec && x.mine !== null ? Math.round(Math.abs(x.mine - x.his) * 100) / 100 : 0, close = gap && gap <= Math.abs(x.his) * .15; let sc, why;
        const wl = v && v.w + '승 ' + v.l + '패';
        if (v && x && x.res === 'l' && close) { sc = 12; why = '지난번에 ' + H.fmt(gap) + x.u + ' 차이로 졌다'; }
        else if (v && v.w === v.l && v.w) { sc = 11; why = wl + ', 아직 결판이 안 났다'; }
        else if (v && v.l > v.w) { sc = 9; why = wl + '로 뒤져 있다'; }
        else if (x && x.res === 'l') { sc = 9; why = '지난번에 졌다'; }
        else if (v && (v.w === v.l || (x && x.res === 'd'))) { sc = 10; why = '지난번에 비겼다'; }
        else if (v) { sc = close ? 6 : 3; why = close ? '지난번에 ' + H.fmt(gap) + x.u + ' 차이로 이겼다' : wl + '로 앞서 있다'; }
        else { const n = S.statsFor(g.slug).finishes || 0; sc = 4 + Math.min(3, n * .5) + (g.min < 3 ? 1.5 : 0); why = n ? '함께 안 해 본 게임' : '둘이 처음 하는 게임'; if (!n) why = '아직 안 해 본 게임'; }
        out.push({ g, why, sc: sc + (like[g.slug] || 0) * 2 + noise, old: !!v });
      }
      out.sort((a, b) => b.sc - a.sc); const head = []; for (const x of out) if (head.length < 3 && !head.some(y => y.g.group === x.g.group) && !(head.length === 2 && head.every(y => y.old) && x.old && out.some(y => !y.old && !head.some(z => z.g.group === y.g.group)))) head.push(x);
      return head.concat(out.filter(x => !head.includes(x)));
    }
    function pickRow(f, x, back, named) {
      const g = x.g, r = document.createElement('div'); r.className = 'vsr'; r.innerHTML = pic(g.slug) + '<span class="t"></span>'; r.querySelector('.t').textContent = named ? f.al + ' · ' + g.title : g.title; const sm = document.createElement('small'); sm.textContent = x.why; r.querySelector('.t').append(sm); r.append(duelBtn(f, g, back)); return r;
    }

    function nextRows(fl, n, back) {
      const used = new Set(); return fl.map(f => { const L = picks(f), x = L.find(q => !used.has(q.g.slug)); if (x) used.add(x.g.slug); return x && [f, x]; }).filter(Boolean).sort((a, b) => b[1].sc - a[1].sc).slice(0, n).map(([f, x]) => pickRow(f, x, back, true));
    }
    function duelBtn(f, g, back) {
      if (g.vs === 'turn') { const a = document.createElement('a'); a.className = 'btn'; a.href = 'games/' + g.slug + '/index.html?vs=mail' + (S.ui2 ? '&to=' + encodeURIComponent(f.name) : ''); a.textContent = '겨루기'; a.setAttribute('aria-label', g.title + ' 겨루기: ' + f.al); return a; }
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = '겨루기'; b.setAttribute('aria-label', g.title + ' 겨루기: ' + f.al); b.onclick = () => { const code = S.room.make(g.slug); if (code) S.room.invite(code, g.title, back, f.name); }; return b;
    }
    function friend(f) {
      const n = f.w + f.l + f.d, V = versus(f), done = V.filter(x => x.res), RT = { w: '이김', l: '짐', d: '비김' }; let run = 0; for (const x of done) { if (x.res === done[0].res) run++; else break; }
      const say = run >= 2 && done[0].res !== 'd' ? (done[0].res === 'w' ? ' · 지금 ' + run + '판 내리 이겼다' : ' · ' + run + '판 내리 졌다') : '';
      S.overlay(f.al, (f.al !== f.name ? '이름은 ' + f.name + ' · ' : '') + (f.rank ? '랭크 ' + f.rank.label + ' · ' + H.fmt(f.p) + '점' : '랭크 점수를 아직 못 받았다') + (f.wp !== null ? ' · 이번 주 ' + H.fmt(f.wp) + '점' : '') + (f.was ? '\n전에 쓰던 이름 ' + f.was : '') + '\n' + (n ? '나와 ' + f.w + '승 ' + f.l + '패' + (f.d ? ' ' + f.d + '무' : '') + say : '아직 붙어 본 판이 없다. 같은 방에서 둘 다 한 판을 끝내면 승패가 남는다.'),
        [{ label: '🏆 세 판 승부 걸기', primary: true, onClick: () => pickSeries(() => friend(f), f) }, { label: '돌아가기', onClick: H.vs }]);
      const ex = extra(), box = document.createElement('div'); box.className = 'vs dy'; ex.appendChild(box); let h = '';
      if (n) h += '<div class="h2h" role="img" aria-label="' + f.w + '승 ' + f.d + '무 ' + f.l + '패">' + [['w', f.w, '승'], ['d', f.d, '무'], ['l', f.l, '패']].filter(x => x[1]).map(x => '<span class="' + x[0] + '" style="flex-grow:' + x[1] + '">' + x[1] + x[2] + '</span>').join('') + '</div>';
      if (done.length) h += '<p class="last">최근 ' + done.slice(0, 8).map(x => '<i class="' + x.res + '">' + ({ w: '승', l: '패', d: '무' })[x.res] + '</i>').join('') + '</p>';
      box.innerHTML = h;
      { const hd = document.createElement('p'); hd.className = 'hd'; hd.textContent = wa(f.al) + ' 다음 판'; box.append(hd, ...picks(f).slice(0, 3).map(x => pickRow(f, x, () => friend(f)))); }
      if (V.length) {
        const hd = document.createElement('p'); hd.className = 'hd'; hd.textContent = '함께 한 판'; box.appendChild(hd);
        for (const x of V.slice(0, 6)) {
          const r = document.createElement('a'); r.className = 'vsr'; r.href = x.url; r.innerHTML = pic(x.slug) + '<span class="t"></span><span class="go"></span>'; const g = by[x.slug]; r.querySelector('.t').textContent = g.title;
          const sm = document.createElement('small'); sm.textContent = (x.t ? H.md(H.dayOf(x.t)) + ' · ' : '') + (x.mail ? x.n + '수' : '나 ' + (x.mine === null ? '아직' : H.fmt(x.mine) + x.u) + ' : ' + H.fmt(x.his) + x.u); r.querySelector('.t').appendChild(sm);
          r.querySelector('.go').textContent = x.mail ? RT[x.res] + ' ›' : x.mine === null ? '하러 가기 ›' : x.res === 'l' ? '짐 · 다시 붙기 ›' : (RT[x.res] || '') + ' ›'; box.appendChild(r);
        }
      }
      const list = Object.keys(f.by || {}).filter(sl => by[sl]).sort((a, b) => (f.by[b].w + f.by[b].l + f.by[b].d) - (f.by[a].w + f.by[a].l + f.by[a].d)); if (f.g && by[f.g] && !list.includes(f.g)) list.push(f.g);
      if (list.length) { const hd = document.createElement('p'); hd.className = 'hd'; hd.textContent = '게임별 전적'; box.appendChild(hd); }
      for (const sl of list) {
        const g = by[sl], v = f.by[sl], r = document.createElement('div'); r.className = 'vsr'; r.innerHTML = pic(sl) + '<span class="t"></span>'; r.querySelector('.t').textContent = g.title;
        const sm = document.createElement('small'); sm.textContent = v ? v.w + '승 ' + v.l + '패' + (v.d ? ' ' + v.d + '무' : '') : '아직 승패 없음'; r.querySelector('.t').appendChild(sm);
        if (g.vs === 'turn' || S.room.has(sl)) r.append(duelBtn(f, g, () => friend(f)));
        box.appendChild(r);
      }
      const p = document.createElement('p'); p.className = 'vslock'; p.textContent = '이 기기에서 같이 한 판만 센다. 친구 점수는 그 친구가 보낸 링크를 열 때 바뀐다.'; box.appendChild(p); if (H.tail) H.tail(f, box);
    }



    function newSeries(kind, f) {
      let list = kind === 'day' ? H.duel(H.today) : f ? picks(f).map(x => x.g).filter(g => S.room.has(g.slug) && (g.min || 3) <= 5).slice(0, 3) : [];
      if (kind !== 'day' && list.length < 3) {
        const op = H.open(), all = Object.values(by).filter(g => S.room.has(g.slug) && (g.min || 3) <= 3), own = all.filter(g => op.has(g.slug)), pool = own.length >= 3 ? own : all, sh = pool.map(g => [Math.random(), g]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
        const one = sh.find(g => g.min < 3); if (one) list.push(one); for (const g of sh) if (list.length < 3 && !list.some(x => x.group === g.group)) list.push(g); for (const g of sh) if (list.length < 3 && !list.includes(g)) list.push(g);
      }
      const codes = list.map(g => kind === 'day' ? H.dayCode(g, H.today) : S.room.make(g.slug)), id = S.series.make(codes, ''); if (!id) { S.toast('세 판을 만들지 못했다.'); return; }
      series(id);
    }
    function pickSeries(back, f) {
      S.overlay('🏆 세 판 승부', '같은 세 판을 각자 하고, 더 많이 이긴 쪽이 이긴다. 어떤 게임으로 할까?', [...(f ? [{ label: wa(f.al) + ' 하기 좋은 세 판', primary: true, onClick: () => newSeries('fit', f) }] : []), { label: '오늘의 세 판으로', primary: !f, onClick: () => newSeries('day') }, { label: '새로 세 판 뽑기', onClick: () => newSeries('new') }, { label: '돌아가기', onClick: back || H.vs }]);
    }
    const titleOf = v => { const o = v.table.filter(x => !x.me); return o.length ? wa(o[0].name) + (o.length > 1 ? ' 외 ' + (o.length - 1) + '명' : '') : '아직 상대 없음'; };

    function series(id, first) {
      const v = S.series.view(id); if (!v) { H.vs(); return; } const won = S.series.settle(id), me = v.table.find(x => x.me), op = v.table.find(x => !x.me), nx = v.next, i = v.rounds.indexOf(nx), got = !v.mineN && !!op && op.n > 0;
      const say = v.over ? (v.winner === 'me' ? '내가 이겼다!' : v.winner === 'tie' ? '비겼다. 한 번 더?' : v.winner + (jong(v.winner) ? '이' : '가') + ' 이겼다. 다음엔 내 차례다.') : nx ? got ? '친구가 ' + op.n + '판을 해 두었다. 같은 판을 하고, 더 잘한 판이 많은 쪽이 이긴다.' : (op && op.n ? '친구가 ' + op.n + '판을 해 두었다. ' : '') + (3 - v.mineN) + '판 남았다. 다 하면 결과를 링크로 보낼 수 있다.' : op && op.n ? '나는 세 판을 다 했다. 친구가 ' + (3 - op.n) + '판 남았다.' : '세 판을 다 했다. 이제 친구에게 보낼 차례. 친구가 같은 세 판을 하고 돌려보내면 결과가 나온다.';
      S.overlay('🏆 세 판 승부', say, (nx ? [{ label: NUM[i] + ' ' + by[nx.slug].title + ' 하러 가기', primary: true, onClick: () => { location.href = S.room.url(nx.code); } }].concat(got ? [] : [{ label: v.mineN ? '지금까지 보내기' : '친구에게 보내기', onClick: () => send(id) }]) : v.over ? [{ label: '한 번 더 겨루기', primary: true, onClick: () => newSeries('new') }, { label: '결과 보내기', onClick: () => send(id) }] : [{ label: '결과 보내기', primary: true, onClick: () => send(id) }]).concat([first ? { label: '닫기' } : { label: '돌아가기', onClick: H.vs }]));
      const ex = extra(), box = document.createElement('div'); box.className = 'vs sr3'; ex.appendChild(box);
      if (op && op.n) { const s = document.createElement('div'); s.className = 'sbd'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', '나 ' + me.w + '승, ' + op.name + ' ' + op.w + '승'); s.innerHTML = '<span></span><b></b><span></span>'; s.children[0].textContent = '나'; s.children[1].textContent = me.w + ' : ' + op.w; s.children[2].textContent = op.name; box.appendChild(s); }
      v.rounds.forEach((r, k) => {
        const a = document.createElement('a'), g = by[r.slug], o = r.rows.filter(x => !x[2])[0], w = r.mine === null ? '' : !o ? '함' : r.tie ? '비김' : r.win[0] && (r.rows.find(x => x[2]) || [])[0] === r.win[0] ? '이김' : '짐'; if (!g) return;
        a.className = 'vsr'; a.href = S.room.url(r.code); a.innerHTML = pic(r.slug) + '<span class="t"></span><span class="mk"></span>'; a.querySelector('.t').textContent = NUM[k] + ' ' + g.title;
        const sm = document.createElement('small'); sm.textContent = '나 ' + (r.mine === null ? '아직' : H.fmt(r.mine) + r.unit) + (o ? ' · ' + r.rows.filter(x => !x[2]).slice(0, 2).map(x => x[0] + ' ' + H.fmt(x[1]) + r.unit).join(' · ') : ''); a.querySelector('.t').appendChild(sm);
        const m = a.querySelector('.mk'); m.textContent = w ? (w === '이김' ? '○ ' : w === '짐' ? '✕ ' : '') + w : '›'; if (w === '이김') m.classList.add('w'); box.appendChild(a);
      });
      if (v.table.length > 2) { const p = document.createElement('p'); p.className = 'vslock'; p.textContent = v.table.map((x, k) => (k + 1) + '위 ' + (x.me ? '나' : x.name) + ' ' + x.w + '승').join(' · '); box.appendChild(p); }
      if (!first) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.style.cssText = 'min-height:40px;font-size:13px;margin-top:8px'; b.textContent = '이 승부 지우기'; b.onclick = () => { S.series.drop(id); S.toast('승부를 지웠다. 세 판의 기록은 남아 있다.'); H.vs(); }; box.appendChild(b); }
      if (won === 'me') setTimeout(() => { S.fx.party(120); S.fx.sfx('best'); S.fx.buzz('best'); }, 250);
    }
    function send(id) {
      const v = S.series.view(id); if (!v) return; const me = v.table.find(x => x.me);
      S.sheet({ title: '세 판 승부 보내기', game: '세 판 승부', emo: v.rounds.map((r, i) => NUM[i] + ' ' + by[r.slug].title + ' ' + (r.mine === null ? '□ 아직' : '■ ' + H.fmt(r.mine) + r.unit)).join('\n'), back: () => series(id), backLabel: '돌아가기', qrSay: '친구가 카메라로 찍으면 같은 세 판이 열린다. 내 기록까지 보내려면 링크로 보낸다.',
        text: '친구가 누르면 같은 세 판이 열린다. 다 하고 나면 친구가 링크를 돌려보낸다. ' + S.linkSay,
        short: '친구가 누르면 같은 세 판이 열린다. 다 하고 나면 친구가 링크를 돌려보낸다.', note: S.linkSay,
        make: n => ({ url: S.series.link(id, n), qr: S.series.short(id), text: '[두뇌오락실 세 판 승부]\n' + v.rounds.map((r, i) => NUM[i] + ' ' + by[r.slug].title + (r.mine === null ? '' : ' ' + H.fmt(r.mine) + r.unit)).join('\n') + '\n' + (me && me.n ? '같은 세 판이다. 넘을 수 있겠나 👇' : '같은 세 판으로 붙자 👇') }) });
    }

    function seriesBox(box, part) {
      const list = part === 'new' ? [] : S.series.list().filter(v => v.rounds.every(r => by[r.slug])).slice(0, 3);
      for (const v of list) {
        const b = document.createElement('button'), op = v.table.find(x => !x.me), me = v.table.find(x => x.me); b.type = 'button'; b.className = 'vsr alr2'; b.style.cssText = 'width:100%;background:none;border:0;border-top:1px solid var(--line);font:inherit;text-align:left;cursor:pointer;color:inherit';
        b.innerHTML = '<span class="t"></span><span class="go"></span>'; b.querySelector('.t').textContent = titleOf(v); const sm = document.createElement('small'); sm.textContent = v.rounds.map(r => by[r.slug].title).join(', '); b.querySelector('.t').appendChild(sm);
        b.querySelector('.go').textContent = (op && op.n ? me.w + ' : ' + op.w + ' · ' : '') + (v.over ? (v.winner === 'me' ? '이김' : v.winner === 'tie' ? '비김' : '짐') : v.next ? v.mineN + '/3판' : '친구 차례') + ' ›'; b.onclick = () => series(v.id); box.appendChild(b);
      }
      if (part === 'list') return;
      const r = document.createElement('div'); r.className = 'serrow'; for (const [k, t] of [['day', '오늘의 세 판으로'], ['new', '새로 세 판 뽑기']]) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.style.flex = '1 1 0'; b.style.minHeight = '44px'; b.textContent = t; b.onclick = () => newSeries(k); r.appendChild(b); } box.appendChild(r);
    }


    const DOW = ['월', '화', '수', '목', '금', '토', '일'], CNT = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉', '열'], NTH = ['첫', '둘째', '셋째'], LEFT = ['', '한', '두', '세'];
    const mateOf = v => { const o = v.now.filter(x => !x.me); return o.length ? o.slice(0, 2).map(x => x.name).join(', ') + (o.length > 2 ? ' 외 ' + (o.length - 2) + '명' : '') : '아직 나 혼자'; };
    const wkNow = () => { const V = S.week.ids().map(id => S.week.view(id)); return V[0] || null; };
    function newWeek() { const id = S.week.make(); if (!id) { S.toast('모임은 셋까지다. 하나에서 나오면 새로 만들 수 있다.'); return; } H.redraw(); week(id); }
    function week(id) {
      const v = id && S.week.view(id); if (!v) { H.vs(); return; } const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, add = (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return H.dayOf(x); };
      const end = add(v.W, 6), T = v.now, solo = T.length < 2, duel = H.duel(H.today), nx = duel.filter(g => (S.statsFor(g.slug).daily || {})[H.today] === undefined), send = () => S.week.sheet(id, () => week(id));
      const play = nx.length ? { label: NTH[duel.length - nx.length] + ' 판 하러 가기', primary: !solo, onClick: () => { location.href = H.dayUrl(nx[0], H.today); } } : null, share = { label: '한 주 표 보내기', primary: solo || !play, onClick: send };
      S.overlay('한 주 겨루기', H.md(v.W) + ' 월요일부터 ' + (v.W.slice(0, 7) === end.slice(0, 7) ? +end.slice(8) + '일' : H.md(end)) + ' 일요일까지. ' + S.week.end(v.W), (solo ? [share, play] : [play, share]).filter(Boolean).concat([{ label: '닫기' }]));
      const box = el('div', 'wk'); extra().append(box);
      const ids = S.week.ids(); if (ids.length > 1) { const g = el('div', 'wkg'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', '모임 고르기'); ids.slice().sort().forEach(k => { const b = el('button', 'btn', mateOf(S.week.view(k))); b.type = 'button'; b.setAttribute('aria-pressed', String(k === id)); b.onclick = () => week(k); g.append(b); }); box.append(g); }
      const t = el('table', 'wkt'), hd = el('thead'), bd = el('tbody'), ti = DOW.map((x, i) => add(v.W, i)).indexOf(H.today), tr = (...c) => { const r = el('tr'); r.append(...c); return r; }, sc = (e, s) => { e.setAttribute('scope', s); return e; };
      if (v.all.some(Boolean)) { const c = el('td', 'l', (CNT[T.filter(x => x.n).length] || '') + (T.filter(x => x.n).length > 2 ? '이 모두' : ' 다') + ' 한 날'); c.colSpan = 2; hd.append(tr(c, ...v.all.map(on => { const d = el('td', 'lamp'); if (on) d.innerHTML = '<span role="img" aria-label="모두 했다">🏮</span>'; return d; }), el('td'))); }
      { const a = sc(el('th', 'l'), 'col'); a.colSpan = 2; a.innerHTML = '<span class="stdg-sr">순위와 이름</span>'; hd.append(tr(a, ...DOW.map((x, i) => { const h = sc(el('th', i === ti ? 'now' : '', x), 'col'); if (i === ti) h.setAttribute('aria-label', x + ', 오늘'); return h; }), sc(el('th', 'sum', '별'), 'col'))); }
      for (const x of T) { const n = sc(el('th', 'nmc'), 'row'), w = el('div'); w.append(S.nameTag(x.name, x.b)); n.append(w); const r = tr(el('td', 'rk', x.n ? String(x.rank) : '·'), n, ...[...x.s].map((c, i) => el('td', i === ti ? 'now' : '', c === '0' ? '·' : c)), el('td', 'sum' + (x.n ? '' : ' yet'), x.n ? String(x.n) : '아직')); if (x.me) { r.className = 'me'; n.append(el('span', 'stdg-sr', ' (나)')); } bd.append(r); }
      t.append(hd, bd); box.append(t);

      const tip = el('div', 'wkb'), p = el('p'), d = v.up ? v.up.n - v.me.n : v.down ? v.me.n - v.down.n : 0, who = v.up || v.down; const miss = ti > 0 && [...v.me.s].slice(0, ti).some((c, i) => c === '0' && add(v.W, i) >= '2026-12-19');
      if (solo) p.append(el('b', '', '아직 나 혼자다.'), ' 표를 보내면 링크를 누른 친구가 이 표에 들어온다.'); else if (who) p.append(el('b', '', v.up ? who.name + '까지 별 ' + d + '개.' : d ? who.name + '보다 별 ' + d + '개 앞섰다.' : wa(who.name) + ' 별 수가 같다.'));
      p.append(' ' + (nx.length ? '오늘 ' + LEFT[nx.length] + ' 판이 남았다' : '오늘 세 판을 다 했다')); tip.append(p); if (miss) { const b = el('button', '', '빠진 날은 이번 주 안에 「지난 게임」에서 채운다'); b.type = 'button'; b.onclick = H.past; tip.append(b); } box.append(tip);
      const L = v.gather ? v.last : null; if (L) box.append(el('p', 'wkn', '지난주 표는 오늘까지 더 모으고 밤 12시에 닫는다. 지금 1위는 ' + L.filter(x => x.n === L[0].n).map(x => x.name).join(', ') + ', 별 ' + L[0].n + '개.')); else if (v.res && v.res.w === v.L && v.res.win.length) box.append(el('p', 'wkn', '지난주 1위는 ' + v.res.win.join(', ') + ', 별 ' + v.res.s + '개.'));
      if (v.h && !solo) { const h = new Date(v.h[1]), k = H.dayOf(h), hh = h.getHours(); box.append(el('p', 'wkn', '받은 링크까지의 표다. 마지막은 ' + v.h[0] + ', ' + (k === H.today ? (hh < 12 ? '오전 ' : '오후 ') + (hh % 12 || 12) + '시' : H.md(k)))); }
      S.dress(box);
    }

    function weekBox(box) {
      const ids = S.week.ids();
      for (const id of ids) {
        const v = S.week.view(id), r = document.createElement('div'); r.className = 'vsr'; r.innerHTML = '<button type="button" class="t"></button><span class="go"></span><button type="button" class="btn x">✕</button>'; const t = r.querySelector('.t'), x = r.querySelector('.x'), sm = document.createElement('small');
        t.textContent = mateOf(v); sm.textContent = v.me.n ? v.me.rank + '위 · 별 ' + v.me.n + '개' : '이번 주는 아직 별이 없다'; t.append(sm); t.onclick = () => week(id); r.querySelector('.go').textContent = '표 보기 ›'; r.querySelector('.go').onclick = () => week(id); r.classList.add('fr');
        x.setAttribute('aria-label', mateOf(v) + ' 모임에서 나오기'); x.onclick = () => { S.week.drop(id); H.redraw(); H.vs(); S.toast('모임에서 나왔다. 그 모임의 링크를 다시 열면 또 들어간다.'); }; box.append(r);
      }
      if (ids.length < S.week.max) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn wknew'; b.textContent = '새 모임 만들기'; b.onclick = newWeek; box.append(b); }
      const p = document.createElement('p'); p.className = 'vslock'; p.textContent = '둘에서 열 사람까지. 오늘의 세 판에서 딴 별을 한 주 동안 모은다. 하루에 아홉 개까지다.'; box.append(p);
    }


    const giftReady = () => !S.open.get().all && S.open.gift.left().length > 0 && Object.values(by).some(g => !H.open().has(g.slug));
    function gift() {
      const cs = H.suggest(H.open()), L = S.open.gift.left(); if (!cs.length || !L.length) { S.toast('선물은 이미 열었다.'); H.redraw(); return; }
      S.overlay('🎁 선물 상자', (L[0] === H.today ? '오늘의' : H.md(L[0]) + '의') + ' 세 판을 다 한 선물. 하나를 고르면 열쇠 없이 열린다.', [{ label: '나중에 고르기' }]);
      const pk = document.createElement('div'); pk.className = 'pk'; extra().appendChild(pk);
      for (const c of cs.slice(0, 3)) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'pkc'; b.innerHTML = '<span class="im">' + H.pic(c.g) + '</span><span class="tx"><span class="why"></span><span class="t"></span><span class="r"></span></span>';
        b.querySelector('.why').textContent = c.why; b.querySelector('.t').textContent = c.g.title; b.querySelector('.r').textContent = c.g.rule; b.onclick = () => giftTake(c); pk.appendChild(b);
      }
    }
    function giftTake(c) {
      if (!S.open.gift.take(c.g.slug)) { S.toast('선물은 이미 열었다.'); H.redraw(); return; }
      H.redraw(); S.overlay('🎁 선물 상자', '새 게임이 열렸다. 열쇠는 쓰지 않았다.', [{ label: '지금 해 보기', primary: true, onClick: () => { location.href = 'games/' + c.g.slug + '/index.html'; } }, { label: '나중에' }]);
      const box = document.createElement('div'); box.className = 'gft'; box.innerHTML = '<div class="im"><picture><source media="(prefers-color-scheme: dark)" srcset="games/' + c.g.slug + '/thumb-dark.webp"><img src="games/' + c.g.slug + '/thumb.webp" alt="" width="360" height="270"></picture></div><b></b><p></p><p></p>'; box.querySelector('b').textContent = c.g.title; box.querySelectorAll('p')[0].textContent = c.why; box.querySelectorAll('p')[1].textContent = c.g.rule; extra().appendChild(box);
      S.fx.party(90); S.fx.sfx('best');
    }

    function postcard(note, c, read) {
      const b = document.createElement('span'), im = new Image(); b.className = 'jcp'; b.innerHTML = STDG_PICS.card(c.id); im.alt = ''; im.onload = () => b.append(im); im.src = 'shared/cast/card_' + c.id + '.webp'; note.replaceChildren(b, c.card[1] + ' · ' + c.title + ': ' + c.was); if (read) { const r = document.createElement('button'); r.type = 'button'; r.className = 'btn jrd'; r.textContent = '이야기 다시 읽기'; r.onclick = read; note.append(r); }

      setTimeout(() => note.isConnected && note.scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), 80);
    }

    function flagCard() {
    const F = S.week.on() ? S.week.flags().filter(f => !f.day || f.day === H.today) : []; if (!F.length) return null; const f = F[0], c = document.createElement('div'); c.className = 'flagCard'; c.id = 'flagCard'; c.setAttribute('role', 'status'); c.append(S.flagEl(1).querySelector('svg')); const t = document.createElement('div'); t.innerHTML = '<b></b><small></small>'; t.firstChild.textContent = (f.w === H.addDay(S.week.of(), -7) ? '지난주' : H.md(f.w) + ' 주') + ' 한 주 겨루기 1위'; t.lastChild.textContent = H.many(f.n) + ' 사람 가운데 별 ' + f.s + '개. 깃발이 마을에 꽂혔다'; c.append(t); F.forEach(x => S.week.flagSeen(x.key)); return c;
  }

  function yearOf() { const y = +H.today.slice(0, 4); return H.today.slice(5, 7) === '01' && S.yearStats(y - 1).fin ? y - 1 : y; }
  function yearOpen() {
    const yr = yearOf(), f = S.yearStats(yr), top = f.top && STDG_GAMES.find(g => g.slug === f.top[0]);

    const kinds = {}; for (const g of STDG_GAMES) { const n = f.by[g.slug] || 0; if (n) kinds[g.kind] = (kinds[g.kind] || 0) + n; }
    const kTop = Object.entries(kinds).sort((a, b) => b[1] - a[1])[0], TAG = { think: '🧩 생각 탐험가', hand: '⚡ 번개 손', board: '♟️ 수 읽는 사람', luck: '🎲 운을 즐기는 사람' };
    const lines = !f.fin ? ['아직 끝낸 판이 없다.'] : [kTop ? '🏷️ ' + yr + '년의 이름표: ' + TAG[kTop[0]] + ' (끝낸 판의 ' + Math.round(kTop[1] / f.fin * 100) + '%)' : '', '🎮 끝낸 판 ' + H.fmt(f.fin) + '판 · 해 본 게임 ' + f.games + '개', top && f.top[1] ? '❤️ 가장 많이 한 게임: ' + top.title + ' (' + f.top[1] + '판)' : '', '📅 오늘의 게임 한 날 ' + f.dailyDays + '일 · 세 판 다 한 날 ' + f.fullDays + '일', '🔥 가장 긴 연속 ' + f.longest + '일', '★ 새 최고 ' + f.bests + '번', '🏅 새로 얻은 도장 ' + f.stamps.length + '개 ' + f.stamps.join('')].filter(Boolean);
    S.overlay(yr + '년 돌아보기', '이 기기에서 한 것만 셌다.', !f.fin ? [{ label: '닫기', primary: true }] : [{ label: '닫기' }, { label: '보내기', primary: true, keep: true, onClick: async () => {
      const text = '두뇌오락실 ' + yr + '년 돌아보기\n' + lines.join('\n'), url = location.href.split(/[?#]/)[0];
      if (navigator.share) { try { await navigator.share({ title: '두뇌오락실 ' + yr + '년', text, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(text + '\n' + url); S.toast('복사했다. 채팅창에 붙여 넣으면 된다.'); } catch (e) { S.toast('복사가 안 된다.'); }
    } }]);
    const ex = document.querySelector('.overlay .stdg-extra'); ex.innerHTML = '<p class="yr"></p>'; ex.firstChild.textContent = lines.join('\n');
  }

    function book(box, j, tale) {
      const b = document.createElement('button'), t = document.createElement('span'), lost = () => S.toast('이야기책을 받지 못했다. 인터넷이 되면 다시 펼 수 있다.'); b.type = 'button'; b.className = 'jbk'; b.innerHTML = '<img src="shared/toy/ui-book.webp" alt="" width="44" height="44"><span><b>이야기책</b><small>부탁을 들어줄 때마다 한 페이지씩 채워진다</small><i class="br"><i></i></i></span><em>펼치기</em>';
      const fill = () => { const [n, of, fresh] = window.STDG_TALE.pages(j); b.querySelector('small').textContent = n < of ? n + ' / ' + of + '페이지' + (fresh && fresh < n ? ' · 새로 ' + fresh : '') : n > 48 ? '96페이지를 다 채웠다' : '1부를 다 채웠다'; b.querySelector('.br i').style.width = n / of * 100 + '%'; };
      b.onclick = () => tale().then(() => window.STDG_TALE.book(null, fill)).catch(lost); box.prepend(b); tale().then(fill).catch(() => {});
    }
    function lastCard(cards, j) {
      const k = j.n + (j.done ? 1 : 0), b = cards.children[(k + cards.children.length - 1) % cards.children.length]; try { if (!k || j.d2 >= 0 || b.disabled || localStorage.getItem('stdg-jcard') === String(k)) return; localStorage.setItem('stdg-jcard', k); } catch (e) { return; } b.click();
    }


    function shelf(back) {
      STDG.overlay('장난감 선반', '게임을 한 번 끝내면 그 게임의 장난감이 놓인다.', [{ label: '돌아가기', onClick: back }]); const x = document.querySelector('.overlay .stdg-extra'); x.style.textAlign = 'left'; const sb = document.createElement('button'); sb.type = 'button'; sb.className = 'btn'; sb.textContent = '장난감이 본 것'; sb.onclick = () => seen(() => shelf(back)); x.append(sb);
      STDG_AREAS.forEach(([n]) => { const L = STDG_GAMES.filter(g => g.area === n), h = document.createElement('p'), d = document.createElement('div'); h.className = 'lb'; h.textContent = n + ' ' + L.filter(g => STDG.statsFor(g.slug).finishes).length + '/' + L.length; d.className = 'shelf'; for (let i = L.length; i % 5; i++) d.append(document.createElement('i')); L.slice().reverse().forEach(g => { const a = document.createElement('a'), on = STDG.statsFor(g.slug).finishes; a.href = H.open().has(g.slug) ? 'games/' + g.slug + '/index.html' : '#all'; a.className = on ? '' : 'no'; a.setAttribute('aria-label', g.title + (on ? '' : ', 아직')); a.innerHTML = STDG_ICONS.toy(g.slug); d.prepend(a); }); x.append(h, d); });
    }

    function seen(back) {
      const go = () => { STDG.overlay(window.STDG_SEEN ? STDG_SEEN.name : '장난감이 본 것', window.STDG_SEEN ? '' : '이야기를 받지 못했다. 인터넷이 되면 다시 볼 수 있다.', [{ label: '돌아가기', onClick: back }]); if (window.STDG_SEEN) { const x = document.querySelector('.overlay .stdg-extra'); x.style.textAlign = 'left'; STDG_SEEN.book(x); } };
      if (window.STDG_SEEN) return go(); const s = document.createElement('script'); s.src = 'shared/seen.js'; s.onload = s.onerror = go; document.head.append(s);
    }
    function room(back) {
      const T = STDG_ICONS.toy, own = STDG_GAMES.filter(g => STDG.statsFor(g.slug).finishes), last = own.map(g => [STDG.statsFor(g.slug).last || 0, g.slug]).sort((a, b) => b[0] - a[0]).slice(0, 2).map(x => x[1]), had = own.length, r = document.createElement('button'); r.type = 'button'; r.className = 'room'; r.setAttribute('aria-label', '내 방. 장난감 선반 보기, 모은 것 ' + had + '개');
      r.innerHTML = T('light-order', 'w1') + '<i class="sh"></i>' + T('ui-rug', 'rug') + T('ui-chair', 'ch') + '<img class="me" src="shared/cast/' + STDG_ICONS.me() + '_joy.webp" alt="">' + [last[0] || 'ui-pot1', last[1] || 'ui-toys'].map((x, i) => T(x, 'b x' + i)).join('') + '<span class="tag">장난감 ' + had + '/' + STDG_GAMES.length + '</span>'; r.onclick = () => shelf(back); return r;
    }

    const ASKER = { 거북: 'turtle', 토끼: 'rabbit', 여우: 'fox', 고양이: 'cat', 곰: 'bear', 다람쥐: 'squirrel', 오리: 'duck', 부엉이: 'owl' };
    function cozy() {
      document.querySelectorAll('#startGrid a.card[data-w]').forEach(a => { const w = ASKER[a.dataset.w.split(' ').pop()]; if (w && !a.querySelector('.fc')) a.insertAdjacentHTML('beforeend', '<img class="fc" src="shared/cast/f_' + w + '_hi.webp" alt="">'); });
      ['randBtn', 'jrRow'].forEach(k => { const e = document.getElementById(k); if (e) STDG.dress(e); });
      setTimeout(() => STDG.dress(document.querySelector('main')), 700);
      const d = document.querySelector('.duel:not(.day)'), t = d && d.querySelector('.tot'); if (t && !t.querySelector('.paws')) t.insertAdjacentHTML('afterbegin', '<span class="paws" aria-hidden="true">' + [0, 1, 2].map(i => '<i' + (i < +d.style.getPropertyValue('--dn') ? ' class="on"' : '') + '></i>').join('') + '</span>');
    }

    function drawers(pr) { const dr = document.createElement('div'), f = [...pr.querySelectorAll(':scope > .stdg-fd')]; dr.className = 'drawers'; if (f[0]) f[f.length - 1].after(dr); dr.append(...f); dr.querySelectorAll(':scope > .stdg-fd > summary small').forEach(e => { e.textContent = e.textContent.split(/ · |, /)[0]; }); }
    function areaPic(fd) { const a = STDG_AREAS[fd.dataset.ar][2], im = new Image(); if (!a) return; im.onload = () => { fd.firstChild.style.setProperty('--pic', 'url("' + im.src + '")'); fd.classList.add('pic'); }; im.src = 'shared/cast/ar_' + a + '.webp'; }

    if (window.BRAND && BRAND.mark && window.caches && !(navigator.connection || {}).saveData) addEventListener('load', () => setTimeout(() => caches.open('stdg-1').then(c => Promise.all(['start_eve', 'start_day', 'p_lampoff', 'p_lamp'].map(k => 'shared/cast/' + k + '.webp').map(u => c.match(u).then(r => r || c.add(u))))).then(() => { const v = localStorage.getItem('stdg:intro'); if (v && !/\+$/.test(v)) localStorage.setItem('stdg:intro', v + '+'); }).catch(() => {}), 5000));

    const CAME = { 3: ['세', '거북과 다람쥐가 차를 내놨다.'], 7: ['일곱', '곰이 갓 구운 빵을 들고 나왔다.'], 30: ['서른', '온 마을이 등을 켰다.'] };
    function came(done) {
      const n = Object.values(S.log.days()).filter(d => d && d[0] > 0).length, k = [30, 7, 3].find(x => n >= x); let was = 0; try { was = +localStorage.getItem('stdg-came') || 0; } catch (e) { return null; } if (!k || k <= was) return null;
      const seen = () => { try { localStorage.setItem('stdg-came', k); } catch (e) {   } }, t = (n === k ? CAME[k][0] + ' ' : n) + '번째 온 날'; if (done) return seen();
      return ['🏮 ' + t, '펼쳐 보기', () => { seen(); S.scene('day' + k, ['', '🏮', t + '이다', CAME[k][1], '별빛 마을']); }];
    }

    if (S.ui2 && !(navigator.connection || {}).saveData) { const EM = { '🐢': 'turtle', '🐇': 'rabbit', '🦊': 'fox', '🐻': 'bear', '🐿️': 'squirrel', '🦆': 'duck', '🦉': 'owl', '🐱': 'cat' }; let q = 0;
      const real = () => { q = 0; for (const e of document.querySelectorAll('.overlay.show :is(.stdg-face.pic, .fcs button, .jw li .who) .stdg-em')) { const k = EM[e.textContent.trim()], v = e.querySelector('svg'); if (!k || !v || e.dataset.f3) continue; e.dataset.f3 = 1; const i = new Image(); i.className = 'f3'; i.alt = ''; i.onload = () => v.replaceWith(i); i.src = 'shared/cast/f_' + k + '_' + (e.closest('.metop .stdg-nm') ? 'hi' : 'calm') + '.webp'; } };
      new MutationObserver(() => { if (!q && document.querySelector('.overlay.show')) q = requestAnimationFrame(real); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); }

    function grade(pr, on) {
      const e = document.createElement('div'); e.className = 'grd'; pr.prepend(e);
      const draw = () => {
        const R = window.STDG_PACE.rate, st = R.get(), A = window.STDG_AREAS.slice(0, 8);
        e.innerHTML = (on ? '<div class="g8" role="group" aria-label="내 급">' + A.map(a => { const n = (st.a[a[0]] || [0, 0, 0])[2], b = st.best[a[0]]; return '<div' + (b === undefined ? ' class="no"' : '') + '>' + (STDG_ICONS.two && STDG_ICONS.two() ? STDG_ICONS.toy(b === undefined ? n ? 'ui-pot1' : 'ui-pot1' : b < 4 ? 'ui-pot2' : 'ui-pot3') : '') + '<b>' + (b === undefined ? 3 - Math.min(2, n) + '판 뒤' : R.name(b)) + '</b><span>' + a[0] + '</span></div>'; }).join('') + '</div>' : '') + '<div class="gm" role="group" aria-label="맞수의 세기"><span>맞수</span>' + window.STDG_PACE.modes.map(m => '<button type="button" class="btn" data-m="' + m[0] + '" aria-pressed="' + (st.mode === m[0]) + '">' + m[1] + '</button>').join('') + '</div>';
        e.querySelectorAll('[data-m]').forEach(b => { b.onclick = () => { R.mode(+b.dataset.m); st.q = 1; R.mode(+b.dataset.m); draw(); e.querySelector('[data-m="' + b.dataset.m + '"]').focus(); }; });
      };
      if (window.STDG_PACE) return draw(); const s = document.createElement('script'); s.src = 'shared/pace.js'; s.onload = draw; s.onerror = () => e.remove(); document.head.append(s);
    }
    return { shelf, room, cozy, drawers, head, hello, met, town, book, grade, yearOf, yearOpen, AI: '일부 그림은 AI의 도움을 받아 만들었다.',   flagCard, postcard, lastCard, areaPic, came, by, diary, picks, versus, nextRows, reset() { st = { f: 'all', n: 12, day: '', open: -1 }; }, friend, series, pickSeries, newSeries, seriesBox, week, weekBox, weekNow: wkNow, gift, giftReady };
  };
})();
