/* 첫 화면의 창 가운데 기록과 친구에 관한 것: 놀이 일지, 친구 한 사람, 세 판 승부, 선물 상자.
 * index.html 이 STDG_MORE(H) 를 불러 쓴다. H: { by(slug→게임), fmt, mins(분 글), dayOf(시각→날짜), md(날짜→'12월 24일'), today, duel(날짜→그날의 세 게임), dayUrl(게임, 날짜), open()(열린 게임 Set), vs()(겨루기 창), past()(지난 날의 게임 창), suggest(열린 게임)→[{g, why}] 선물 후보, pic(게임)→그림, redraw() }
 * 기록은 모두 stdg.js 의 것을 읽는다 (STDG.log, STDG.friends, STDG.room, STDG.mail, STDG.series). 여기서는 그리기만 한다 */
(function () {
  const CSS = `
  .overlay .dy { text-align: left; }
  .overlay .dy .d3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin: 0 0 8px; }
  .overlay .dy .d3 div { border: 1px solid var(--line); border-radius: 10px; padding: 6px 8px; background: var(--bg); }
  .overlay .dy .d3 b { display: block; font-size: 17px; letter-spacing: -.3px; line-height: 1.3; color: var(--ink); white-space: nowrap; }
  .overlay .dy .d3 span { display: block; font-size: 13px; line-height: 1.3; color: var(--muted); word-break: keep-all; }
  .overlay .dy .hd { margin: 8px 0 2px; font-size: 14px; font-weight: 700; color: var(--ink); }
  @media (max-width: 300px) { .overlay .dy .alc { flex-wrap: wrap; } .overlay .dy .alc .btn { flex: 1 1 40%; } .overlay .dy .d3 { grid-template-columns: 1fr; } }
  .overlay .dy .ht { display: block; width: 100%; height: auto; cursor: pointer; }
  .overlay .dy .ht text { font-size: 12px; fill: var(--muted); }
  .overlay .dy .ht .z { fill: none; stroke: var(--muted); stroke-opacity: .5; }
  .overlay .dy .ht .c { fill: var(--accent); }
  .overlay .dy .ht .pk { fill: none; stroke: var(--ink); stroke-width: 1.6; }
  .overlay .dy .hn { margin: 2px 0 8px; font-size: 13px; line-height: 1.45; color: var(--ink); word-break: keep-all; }
  .overlay .dy .dh { margin: 10px 0 2px; font-size: 13px; font-weight: 700; color: var(--muted); }
  .overlay .dy .dr { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 48px; padding: 3px 0; border: 0; border-top: 1px solid var(--line); background: none; color: var(--ink); font: inherit; text-align: left; cursor: pointer; }
  .overlay .dy .dr:hover .t { color: var(--accent-text); }
  .overlay .dy .dr picture, .overlay .dy .dr img { flex: none; display: block; width: 44px; height: 33px; border-radius: 6px; object-fit: cover; }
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
  const jong = t => { const c = String(t).charCodeAt(String(t).length - 1) - 0xAC00; return c >= 0 && c <= 11171 && c % 28 !== 0; }, wa = t => t + (jong(t) ? '과' : '와');
  const pic = sl => '<picture><source media="(prefers-color-scheme: dark)" srcset="games/' + sl + '/thumb-dark.webp"><img src="games/' + sl + '/thumb.webp" alt="" width="44" height="33" loading="lazy" decoding="async"></picture>';
  const dur = s => s >= 3600 ? Math.floor(s / 3600) + '시간 ' + Math.round(s % 3600 / 60) + '분' : s >= 60 ? Math.round(s / 60) + '분' : s + '초';
  const WD = ['일', '월', '화', '수', '목', '금', '토'], RV = ['', '🐢', '🐇', '🦊'], NUM = ['①', '②', '③'];
  window.STDG_MORE = function (H) {
    const S = STDG, by = H.by; { const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); }
    const extra = () => document.querySelector('.overlay .stdg-extra'), dated = d => H.md(d) + ' (' + WD[new Date(d + 'T12:00:00').getDay()] + ')';
    const mon = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) - n * 7); return d; }, plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

    // ── 놀이 일지 ── 이번 주와 지난주, 12주 달력, 판 목록. 판을 누르면 그 게임의 추이와 '같은 판 다시'
    let st = { f: 'all', n: 12, day: '', open: -1 };
    function resultOf(e) { const g = by[e.slug], u = S.statsFor(e.slug).unit || ''; return e.v !== null ? H.fmt(e.v) + u : g && g.vs === 'turn' ? (e.draw ? '비김' : e.win ? '이김' : '짐') : e.win ? '풀었다' : '끝'; }
    function diary(box) {
      const all = S.log.list().filter(e => by[e.slug]), days = S.log.days(); box.innerHTML = ''; box.className = 'dy';
      if (!all.length) { box.innerHTML = '<p class="hn">아직 끝낸 판이 없다. 한 판 끝내면 날짜, 기록, 걸린 시간이 여기에 적힌다.</p>'; return; }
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
      const dayLine = st.day ? dated(st.day) + ': ' + ((days[st.day] || [0])[0] ? days[st.day][0] + '판' + (days[st.day][1] ? ' · ' + dur(days[st.day][1]) : '') : '쉰 날') : '지난 12주 가운데 ' + played + '일 놀았다. 점이 클수록 많이 한 날이다. 날을 누르면 그날의 판만 보인다.';
      box.innerHTML = '<div class="d3"><div><b>' + H.fmt(a.n) + '판</b><span>' + df(a.n, b.n + '판') + '</span></div><div><b>' + dur(a.s) + '</b><span>' + df(a.s, dur(b.s)) + '</span></div><div><b>★ ' + a.b + '</b><span>새 최고' + (b.n ? '<br>지난주 ' + b.b : '') + '</span></div></div>'
        + '<svg class="ht" viewBox="0 0 296 160" role="img" aria-label="지난 12주: ' + played + '일 놀았다. 아래 목록에 날마다 한 판이 있다.">' + lab + cells + '</svg><p class="hn" aria-live="polite">' + esc(dayLine) + (st.day ? ' <button type="button" class="btn" data-all="1" style="min-height:40px;padding:2px 10px;font-size:13px">모두 보기</button>' : '') + '</p>'
        + '<div class="alc" role="group" aria-label="보기">' + [['all', '전체', () => true], ['best', '새 최고', e => e.best], ['fr', '친구와', e => e.friend], ['win', '이긴 판', e => e.win]].map(([k, t, fn]) => '<button type="button" class="btn" data-f="' + k + '" aria-pressed="' + (st.f === k) + '">' + t + '<small>' + all.filter(fn).length + '</small></button>').join('') + '</div><div class="ls"></div>';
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
      if (H.past) { const m = document.createElement('button'); m.type = 'button'; m.className = 'btn more2'; m.id = 'logPast'; m.textContent = '지난 날의 게임 하기'; m.onclick = () => H.past(); box.appendChild(m); }
      S.dress(box);
    }
    function panel(e, box) {
      const p = document.createElement('div'), g = by[e.slug], s = S.statsFor(e.slug), tr = S.log.trend(S.log.list({ slug: e.slug, mode: e.mode, limit: 20 }), { dir: s.dir || s.fdir, unit: s.unit || '' }), rp = /^r/.test(e.ref) && S.replay.get(e.ref); p.className = 'dp';
      p.innerHTML = (tr ? '<p class="hd">이 게임의 최근 ' + tr.n + '판 (위로 갈수록 잘한 판)</p>' + tr.html : '') + '<div class="acts"></div>'; S.log.trendOn(p);
      const ac = p.querySelector('.acts'), link = (t, href) => { const a = document.createElement('a'); a.className = 'btn'; a.href = href; a.textContent = t; ac.appendChild(a); };
      if (rp) link('⏪ 복기', S.replay.url(e.ref)); else if (e.ref && !/^r/.test(e.ref)) link('같은 판 다시', S.log.url(e));
      link('새 판', 'games/' + e.slug + '/index.html');
      if (S.room.has(e.slug)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = /^[0-9A-Z]{4}-/.test(e.ref) ? '이 판에 친구 부르기' : '친구 부르기'; b.onclick = () => { const code = /^[0-9A-Z]{4}-/.test(e.ref) ? e.ref : S.room.make(e.slug); if (code) S.room.invite(code, g.title, () => H.me('log')); }; ac.appendChild(b); }
      return p;
    }

    // ── 친구 한 사람 ── 맞대결 막대, 최근 판들, 게임마다의 전적, 다시 겨루기
    function versus(f) { // 함께 한 판들: [{ t, slug, res, mine, his, code, url }] 새것부터
      const out = [], R = (f.res && f.res.r) || {}, M = (f.res && f.res.m) || {}, rl = S.room.list();
      for (const rm of rl) { const x = (rm.rows || []).find(q => q[0] === f.name), me = (rm.rows || []).find(q => q[0] === rm.me); if (!x || !by[rm.s]) continue; out.push({ t: rm.t || 0, slug: rm.s, res: R[rm.code] || '', mine: me ? me[1] : null, his: x[1], u: rm.u || '', code: rm.code, url: S.room.url(rm.code) }); }
      for (const m of S.mail.list()) { const res = M[m.slug + ':' + m.id]; if (res && by[m.slug]) out.push({ t: m.t, slug: m.slug, res, mail: true, n: m.count, url: m.url }); }
      return out.sort((a, b) => b.t - a.t);
    }
    function friend(f) {
      const n = f.w + f.l + f.d, V = versus(f), done = V.filter(x => x.res), RT = { w: '이김', l: '짐', d: '비김' }; let run = 0; for (const x of done) { if (x.res === done[0].res) run++; else break; }
      const say = run >= 2 && done[0].res !== 'd' ? (done[0].res === 'w' ? ' · 지금 ' + run + '판 내리 이겼다' : ' · ' + run + '판 내리 졌다. 설욕할 때다') : '';
      S.overlay(f.name, (f.rank ? '랭크 ' + f.rank.label + ' · ' + H.fmt(f.p) + '점' : '랭크 점수는 아직 모른다') + (f.wp !== null ? ' · 이번 주 ' + H.fmt(f.wp) + '점' : '') + '\n' + (n ? '나와 ' + f.w + '승 ' + f.l + '패' + (f.d ? ' ' + f.d + '무' : '') + say : '아직 승패가 갈린 판이 없다. 같은 방에서 둘 다 기록을 내면 적힌다.'),
        [{ label: '🏆 세 판 승부 걸기', primary: true, onClick: () => pickSeries(() => friend(f)) }, { label: '돌아가기', onClick: H.vs }]);
      const ex = extra(), box = document.createElement('div'); box.className = 'vs dy'; ex.appendChild(box); let h = '';
      if (n) h += '<div class="h2h" role="img" aria-label="' + f.w + '승 ' + f.d + '무 ' + f.l + '패">' + [['w', f.w, '승'], ['d', f.d, '무'], ['l', f.l, '패']].filter(x => x[1]).map(x => '<span class="' + x[0] + '" style="flex-grow:' + x[1] + '">' + x[1] + x[2] + '</span>').join('') + '</div>';
      if (done.length) h += '<p class="last">최근 ' + done.slice(0, 8).map(x => '<i class="' + x.res + '">' + ({ w: '승', l: '패', d: '무' })[x.res] + '</i>').join('') + '</p>';
      box.innerHTML = h;
      if (V.length) {
        const hd = document.createElement('p'); hd.className = 'hd'; hd.textContent = '함께 한 판'; box.appendChild(hd);
        for (const x of V.slice(0, 6)) {
          const r = document.createElement('a'); r.className = 'vsr'; r.href = x.url; r.innerHTML = pic(x.slug) + '<span class="t"></span><span class="go"></span>'; const g = by[x.slug]; r.querySelector('.t').textContent = g.title;
          const sm = document.createElement('small'); sm.textContent = (x.t ? H.md(H.dayOf(x.t)) + ' · ' : '') + (x.mail ? x.n + '수' : '나 ' + (x.mine === null ? '아직' : H.fmt(x.mine) + x.u) + ' : ' + H.fmt(x.his) + x.u); r.querySelector('.t').appendChild(sm);
          r.querySelector('.go').textContent = x.mail ? RT[x.res] + ' ›' : x.mine === null ? '하러 가기 ›' : x.res === 'l' ? '짐 · 설욕 ›' : (RT[x.res] || '') + ' ›'; box.appendChild(r);
        }
      }
      const list = Object.keys(f.by || {}).filter(sl => by[sl]).sort((a, b) => (f.by[b].w + f.by[b].l + f.by[b].d) - (f.by[a].w + f.by[a].l + f.by[a].d)); if (f.g && by[f.g] && !list.includes(f.g)) list.push(f.g); // 함께 했지만 아직 승패가 없는 게임
      if (list.length) { const hd = document.createElement('p'); hd.className = 'hd'; hd.textContent = '게임마다의 전적'; box.appendChild(hd); }
      for (const sl of list) {
        const g = by[sl], v = f.by[sl], r = document.createElement('div'); r.className = 'vsr'; r.innerHTML = pic(sl) + '<span class="t"></span>'; r.querySelector('.t').textContent = g.title;
        const sm = document.createElement('small'); sm.textContent = v ? v.w + '승 ' + v.l + '패' + (v.d ? ' ' + v.d + '무' : '') : '아직 승패 없음'; r.querySelector('.t').appendChild(sm);
        if (g.vs === 'turn') { const a = document.createElement('a'); a.className = 'btn'; a.href = 'games/' + sl + '/index.html?vs=mail'; a.textContent = '겨루기'; a.setAttribute('aria-label', g.title + ' 겨루기: ' + f.name); r.appendChild(a); }
        else if (S.room.has(sl)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = '겨루기'; b.setAttribute('aria-label', g.title + ' 겨루기: ' + f.name); b.onclick = () => { const code = S.room.make(sl); if (code) S.room.invite(code, g.title, () => friend(f)); }; r.appendChild(b); }
        box.appendChild(r);
      }
      const p = document.createElement('p'); p.className = 'vslock'; p.textContent = '전적은 이 기기에서 함께 한 판만 센다. 친구의 점수는 그 친구가 보낸 링크를 열 때 새로 적힌다.'; box.appendChild(p);
    }

    // ── 세 판 승부 ──
    function newSeries(kind) {
      let list = kind === 'day' ? H.duel(H.today) : [];
      if (kind !== 'day') { // 짧은 것 하나, 서로 다른 묶음의 둘. 열린 게임이 모자라면 맛보기까지 넓힌다
        const op = H.open(), all = Object.values(by).filter(g => S.room.has(g.slug) && (g.min || 3) <= 3), own = all.filter(g => op.has(g.slug)), pool = own.length >= 3 ? own : all, sh = pool.map(g => [Math.random(), g]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
        const one = sh.find(g => g.min < 3); if (one) list.push(one); for (const g of sh) if (list.length < 3 && !list.some(x => x.group === g.group)) list.push(g); for (const g of sh) if (list.length < 3 && !list.includes(g)) list.push(g);
      }
      const codes = list.map(g => kind === 'day' ? S.room.encode(g.slug, S.room.dayMode(g.slug), H.today, null) : S.room.make(g.slug)), id = S.series.make(codes, ''); if (!id) { S.toast('세 판을 만들지 못했다.'); return; }
      series(id);
    }
    function pickSeries(back) {
      S.overlay('🏆 세 판 승부', '같은 세 판을 저마다 한다. 판마다 더 잘한 쪽이 1승이고, 많이 이긴 쪽이 이긴다. 세 게임을 어떻게 고를까?', [{ label: '오늘의 세 판으로', primary: true, onClick: () => newSeries('day') }, { label: '새로 세 판 뽑기', onClick: () => newSeries('new') }, { label: '돌아가기', onClick: back || H.vs }]);
    }
    const titleOf = v => { const o = v.table.filter(x => !x.me); return o.length ? wa(o[0].name) + (o.length > 1 ? ' 외 ' + (o.length - 1) + '명' : '') : '아직 상대 없음'; };
    function series(id) {
      const v = S.series.view(id); if (!v) { H.vs(); return; } const won = S.series.settle(id), me = v.table.find(x => x.me), op = v.table.find(x => !x.me), nx = v.next, i = v.rounds.indexOf(nx);
      const say = v.over ? (v.winner === 'me' ? '내가 이겼다!' : v.winner === 'tie' ? '비겼다. 한 번 더 겨룬다.' : v.winner + (jong(v.winner) ? '이' : '가') + ' 이겼다. 다음 승부로 갚는다.') : nx ? (op && op.n ? '친구가 ' + op.n + '판을 해 두었다. ' : '') + (3 - v.mineN) + '판 남았다. 다 하면 링크로 결과를 보낸다.' : op && op.n ? '나는 세 판을 다 했다. 친구가 ' + (3 - op.n) + '판 남았다.' : '세 판을 다 했다. 이제 링크를 보낸다. 친구가 같은 세 판을 하고 돌려보내면 승부가 가려진다.';
      S.overlay('🏆 세 판 승부', say, (nx ? [{ label: NUM[i] + ' ' + by[nx.slug].title + ' 하러 가기', primary: true, onClick: () => { location.href = S.room.url(nx.code); } }, { label: v.mineN || (op && op.n) ? '지금까지 보내기' : '친구에게 보내기', onClick: () => send(id) }] : v.over ? [{ label: '한 번 더 겨루기', primary: true, onClick: () => newSeries('new') }, { label: '결과 보내기', onClick: () => send(id) }] : [{ label: '결과 보내기', primary: true, onClick: () => send(id) }]).concat([{ label: '돌아가기', onClick: H.vs }]));
      const ex = extra(), box = document.createElement('div'); box.className = 'vs sr3'; ex.appendChild(box);
      if (op && op.n) { const s = document.createElement('div'); s.className = 'sbd'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', '나 ' + me.w + '승, ' + op.name + ' ' + op.w + '승'); s.innerHTML = '<span></span><b></b><span></span>'; s.children[0].textContent = '나'; s.children[1].textContent = me.w + ' : ' + op.w; s.children[2].textContent = op.name; box.appendChild(s); }
      v.rounds.forEach((r, k) => {
        const a = document.createElement('a'), g = by[r.slug], o = r.rows.filter(x => !x[2])[0], w = r.mine === null ? '' : !o ? '함' : r.tie ? '비김' : r.win[0] && (r.rows.find(x => x[2]) || [])[0] === r.win[0] ? '이김' : '짐'; if (!g) return;
        a.className = 'vsr'; a.href = S.room.url(r.code); a.innerHTML = pic(r.slug) + '<span class="t"></span><span class="mk"></span>'; a.querySelector('.t').textContent = NUM[k] + ' ' + g.title;
        const sm = document.createElement('small'); sm.textContent = '나 ' + (r.mine === null ? '아직' : H.fmt(r.mine) + r.unit) + (o ? ' · ' + r.rows.filter(x => !x[2]).slice(0, 2).map(x => x[0] + ' ' + H.fmt(x[1]) + r.unit).join(' · ') : ''); a.querySelector('.t').appendChild(sm);
        const m = a.querySelector('.mk'); m.textContent = w ? (w === '이김' ? '○ ' : w === '짐' ? '✕ ' : '') + w : '›'; if (w === '이김') m.classList.add('w'); box.appendChild(a);
      });
      if (v.table.length > 2) { const p = document.createElement('p'); p.className = 'vslock'; p.textContent = v.table.map((x, k) => (k + 1) + '위 ' + (x.me ? '나' : x.name) + ' ' + x.w + '승').join(' · '); box.appendChild(p); }
      { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.style.cssText = 'min-height:40px;font-size:13px;margin-top:8px'; b.textContent = '이 승부 지우기'; b.onclick = () => { S.series.drop(id); S.toast('승부를 지웠다. 세 판의 기록은 그대로 남는다.'); H.vs(); }; box.appendChild(b); }
      if (won === 'me') setTimeout(() => { S.fx.party(120); S.fx.sfx('best'); S.fx.buzz('best'); }, 250);
    }
    function send(id) {
      const v = S.series.view(id); if (!v) return; const me = v.table.find(x => x.me);
      S.sheet({ title: '세 판 승부 보내기', game: '세 판 승부', emo: v.rounds.map((r, i) => NUM[i] + ' ' + by[r.slug].title + ' ' + (r.mine === null ? '□ 아직' : '■ ' + H.fmt(r.mine) + r.unit)).join('\n'), back: () => series(id), backLabel: '돌아가기', qrSay: '친구가 카메라로 찍으면 같은 세 판이 열린다. 기록은 링크로만 간다.',
        text: '친구가 링크를 누르면 같은 세 판이 열린다. 친구도 다 하면 링크를 돌려보낸다. 링크에는 이름, 기록, 랭크 점수만 담긴다.',
        make: n => ({ url: S.series.link(id, n), qr: S.series.short(id), text: '[STDGames 세 판 승부]\n' + v.rounds.map((r, i) => NUM[i] + ' ' + by[r.slug].title + (r.mine === null ? '' : ' ' + H.fmt(r.mine) + r.unit)).join('\n') + '\n' + (me && me.n ? '같은 세 판으로 넘어 본다 👇' : '같은 세 판으로 겨룬다 👇') }) });
    }
    // 겨루기 창에 놓을 칸: 하고 있는 승부 셋까지와 새로 걸기
    function seriesBox(box) {
      const list = S.series.list().filter(v => v.rounds.every(r => by[r.slug])).slice(0, 3);
      for (const v of list) {
        const b = document.createElement('button'), op = v.table.find(x => !x.me), me = v.table.find(x => x.me); b.type = 'button'; b.className = 'vsr alr2'; b.style.cssText = 'width:100%;background:none;border:0;border-top:1px solid var(--line);font:inherit;text-align:left;cursor:pointer;color:inherit';
        b.innerHTML = '<span class="t"></span><span class="go"></span>'; b.querySelector('.t').textContent = titleOf(v); const sm = document.createElement('small'); sm.textContent = v.rounds.map(r => by[r.slug].title).join(', '); b.querySelector('.t').appendChild(sm);
        b.querySelector('.go').textContent = (op && op.n ? me.w + ' : ' + op.w + ' · ' : '') + (v.over ? (v.winner === 'me' ? '이김' : v.winner === 'tie' ? '비김' : '짐') : v.next ? v.mineN + '/3판' : '친구 차례') + ' ›'; b.onclick = () => series(v.id); box.appendChild(b);
      }
      const r = document.createElement('div'); r.className = 'serrow'; for (const [k, t] of [['day', '오늘의 세 판으로'], ['new', '새로 세 판 뽑기']]) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.style.flex = '1 1 0'; b.style.minHeight = '44px'; b.textContent = t; b.onclick = () => newSeries(k); r.appendChild(b); } box.appendChild(r);
    }

    // ── 선물 상자 ── 오늘의 게임 셋을 다 한 날마다 하나: 후보 셋 가운데 고른 잠긴 게임이 열쇠 없이 열린다. 자정이 지나도 남아 있다 (셋까지)
    const giftReady = () => !S.open.get().all && S.open.gift.left().length > 0 && Object.values(by).some(g => !H.open().has(g.slug));
    function gift() {
      const cs = H.suggest(H.open()), L = S.open.gift.left(); if (!cs.length || !L.length) { S.toast('선물은 이미 열었다.'); H.redraw(); return; }
      S.overlay('🎁 선물 상자', (L[0] === H.today ? '오늘의' : H.md(L[0]) + '의') + ' 세 판을 다 한 선물이다. 하나를 고르면 열쇠 없이 열린다.', [{ label: '나중에 고르기' }]);
      const pk = document.createElement('div'); pk.className = 'pk'; extra().appendChild(pk);
      for (const c of cs.slice(0, 3)) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'pkc'; b.innerHTML = '<span class="im">' + H.pic(c.g) + '</span><span class="tx"><span class="why"></span><span class="t"></span><span class="r"></span></span>';
        b.querySelector('.why').textContent = c.why; b.querySelector('.t').textContent = c.g.title; b.querySelector('.r').textContent = c.g.rule; b.onclick = () => giftTake(c); pk.appendChild(b);
      }
    }
    function giftTake(c) {
      if (!S.open.gift.take(c.g.slug)) { S.toast('선물은 이미 열었다.'); H.redraw(); return; }
      H.redraw(); S.overlay('🎁 선물 상자', '고른 게임이 열렸다. 열쇠는 그대로다.', [{ label: '지금 해 보기', primary: true, onClick: () => { location.href = 'games/' + c.g.slug + '/index.html'; } }, { label: '나중에' }]);
      const box = document.createElement('div'); box.className = 'gft'; box.innerHTML = '<div class="im"><picture><source media="(prefers-color-scheme: dark)" srcset="games/' + c.g.slug + '/thumb-dark.webp"><img src="games/' + c.g.slug + '/thumb.webp" alt="" width="360" height="270"></picture></div><b></b><p></p><p></p>'; box.querySelector('b').textContent = c.g.title; box.querySelectorAll('p')[0].textContent = c.why; box.querySelectorAll('p')[1].textContent = c.g.rule; extra().appendChild(box);
      S.fx.party(90); S.fx.sfx('best');
    }
    return { diary, reset() { st = { f: 'all', n: 12, day: '', open: -1 }; }, friend, series, pickSeries, newSeries, seriesBox, gift, giftReady };
  };
})();
