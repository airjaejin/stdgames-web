

'use strict';
(function () {
  const CSS = `
  .overlay .fp { text-align: left; }
  .overlay .fp .fr { display: flex; align-items: center; gap: var(--s2); min-height: 56px; border-top: 1px solid var(--line); } .overlay .fp .lb + .fr, .overlay .fp .lh + .fr { border-top: 0; }
  .overlay .fp .fr .t { flex: 1 1 0; min-width: 0; min-height: 44px; padding: 0; border: 0; background: none; color: var(--ink); font: inherit; font-size: var(--f2); font-weight: 700; line-height: 1.3; text-align: left; word-break: keep-all; overflow-wrap: anywhere; display: flex; flex-direction: column; justify-content: center; } .overlay .fp .fr button.t { cursor: pointer; }
  .overlay .fp .fr small { font-weight: 400; font-size: var(--f1); color: var(--muted); } .overlay .fp .fr .btn { flex: none; min-height: 44px; min-width: 72px; padding: 0 var(--s3); font-size: var(--f2); display: inline-flex; align-items: center; justify-content: center; text-decoration: none; }
  .overlay .fp .lh { display: flex; align-items: center; justify-content: space-between; margin-top: var(--s2); } .overlay .fp .lh .lb { margin: 0 auto 0 0; } .overlay .fp .lk { min-height: 44px; padding: 0 var(--s1); border: 0; background: none; color: var(--accent-text); font: inherit; font-size: var(--f2); font-weight: 700; cursor: pointer; }
  .overlay .fp .nm1 { display: flex; align-items: center; gap: var(--s3); padding: var(--s3); border-radius: var(--r2); background: var(--bg); } .overlay .fp .nm1 label { flex: 1 1 0; min-width: 0; font-size: var(--f1); color: var(--muted); } .overlay .fp .nm1 input { margin-top: var(--s1); }
  .overlay .fp .big { width: 100%; min-height: 48px; margin: var(--s2) 0 0; border-radius: var(--r2); } .overlay .fp .nt { margin: var(--s2) 0 0; font-size: var(--f1); line-height: 1.45; color: var(--muted); word-break: keep-all; } .overlay .fp .nt.on { color: var(--ink); font-weight: 700; }
  .overlay .fp canvas { display: block; margin: 0 auto; max-width: 100%; height: auto; border-radius: 8px; image-rendering: pixelated; } .overlay .fp .seg2 { display: flex; gap: var(--s2); } .overlay .fp .seg2 .btn { flex: 1 1 0; min-height: 44px; } .overlay .fp .seg2 .btn[aria-pressed="true"] { border-color: var(--accent); color: var(--accent-text); font-weight: 700; box-shadow: inset 0 0 0 1px var(--accent); }
  .overlay .fp .join { margin: 0 0 var(--s2); }`;
  const LIVE = 14 * 864e5, wa = t => { const c = String(t).charCodeAt(String(t).length - 1) - 0xAC00; return t + (c >= 0 && c <= 11171 ? (c % 28 ? '과' : '와') : /[013678]$/.test(t) ? '과' : '와'); }, ga = t => wa(t).slice(-1) === '과' ? t + '이' : t + '가';


  window.STDG_FRIENDS = function (H) {
    const S = window.STDG, by = H.by, M = H.more; let sort = 't', pn = 3;
    { const st = document.createElement('style'); st.textContent = CSS; document.head.append(st); }
    const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; if (t === 'button') e.type = 'button'; return e; };
    const win = (title, text, btns, cls) => { S.overlay(title, text, btns); const b = el('div', 'fp vs ' + (cls || '')); document.querySelector('.overlay .stdg-extra').append(b); return b; }, back = { label: '돌아가기', onClick: () => H.vs() };
    const btn = (label, on, cls, say) => { const b = el(typeof on === 'string' ? 'a' : 'button', cls === undefined ? 'btn' : cls, label); if (typeof on === 'string') b.href = on; else b.onclick = on; if (say) b.setAttribute('aria-label', say); return b; };
    const face = n => S.friends.face(n, S.badgeOf((list().find(f => f.al === n) || { name: n }).name, S.friends.me()));
    const pic = g => { const t = document.createElement('template'); t.innerHTML = H.icon(g); return t.content; };
    const toy = n => { const I = window.STDG_ICONS; if (!I || !I.two || !I.two()) return null; const t = document.createElement('span'); t.className = 'gic'; t.innerHTML = I.toy(n); return t; };
    const row = (head, name, sub, b, on) => { const r = el('div', 'fr'), t = el(on ? 'button' : 'span', 't', name); if (on) t.onclick = on; t.append(el('small', '', sub)); if (head) r.append(head); r.append(t); if (b) r.append(b); return r; };
    const list = () => S.friends.list(), al = n => (list().find(f => f.name === n) || { al: n }).al, turns = () => Object.values(by).filter(g => g.vs === 'turn' && (H.open().has(g.slug) || g.vsFirst));
    const when = t => { const d = H.dayOf(t), y = new Date(H.today + 'T12:00:00'); y.setDate(y.getDate() - 1); return d === H.today ? '오늘' : d === H.dayOf(y) ? '어제' : H.md(d); };


    function place() {
      const b = win('친구', '', [{ label: '닫기', primary: true }]), fl = list(), N = todo(fl);
      if (toy('ui-post')) { const m = el('div', 'mailhd'), n = fl.length; m.innerHTML = STDG_ICONS.toy('ui-post') + '<span></span><img class="an" src="shared/cast/rabbit_joy.webp" alt="">'; m.children[1].textContent = N.length ? '편지가 ' + N.length + '통 왔다' : n ? '친구 ' + n + '명' : '첫 편지를 보내 보자'; b.append(m); }
      if (N.length) b.append(el('p', 'lb', '지금 할 것'), ...N.slice(0, 3).map(x => row(face(x.who), x.who, x.say, btn(x.b, x.go, 'btn primary', x.who + ', ' + x.say + '. ' + x.b))));
      if (fl.length) {
        const h = el('div', 'lh'), n = N.length ? Math.max(2, 4 - N.length) : 5; h.append(el('p', 'lb', '친구 ' + fl.length + '명'), btn('모두 보기', all, 'lk'), btn('＋ 친구 더하기', add, 'lk')); b.append(h, ...fl.slice(0, n).map(man), el('p', 'lb', '여럿이'), week());
      } else b.append(...card());
      if (!fl.length) b.append(el('p', 'lb', '친구가 없어도'));
      const G = turns(), one = [row(toy('pop-four'), '한 폰으로 둘이서', G.slice(0, 2).map(g => g.title).join(', '), btn('고르기', two, 'btn', '한 폰으로 둘이서 할 게임 고르기')), row(toy('rule-dice'), '당번 정하기', '폰을 돌려 가며 한 판씩', btn('시작', pass, 'btn', '당번 정하기 시작'))];
      if (fl.length) b.append(S.fold('fr:one', '한 폰으로', '둘이서, 당번 정하기', one)); else b.append(...one, week()); b.append(S.fold('fr:join', '받은 코드 넣기', '', [join()]));
    }
    const rec = f => f.w + f.l + f.d ? f.w + '승 ' + f.l + '패' + (f.d ? ' ' + f.d + '무' : '') : '';
    const man = f => { const r = rec(f); return row(face(f.al), f.al, (r || '아직 한 판도 안 했다') + (f.t && r ? ' · ' + when(f.t) + ' 함께' : ''), btn(r ? '겨루기' : '첫 판', () => duel(f), 'btn', f.al + '에게 걸기'), () => M.friend(f)); };

    function todo(fl) {
      const L = [], now = Date.now(), gone = S.friends.gone,  T = (g, v, u) => g.title + ' ' + H.fmt(v) + u;
      for (const m of S.mail.list()) if (by[m.slug] && !gone(m.who) && m.me && !m.over && m.turn === m.me && now - m.t < 2 * LIVE) L.push({ k: 0, t: m.t, who: m.other, say: by[m.slug].title + ' · 내 차례', b: '두기', go: m.url });
      for (const v of S.series.list()) { const o = v.table.find(x => !x.me && !gone(x.name)); if (!o && v.table.some(x => !x.me)) continue; if (!v.over && now - v.t < LIVE && v.rounds.every(r => by[r.slug]) && (v.next || !o || !o.n)) L.push({ k: v.next && o && o.n ? 0 : v.next ? 3 : 4, t: v.t, who: o ? al(o.name) : '세 판 승부', say: v.next ? '세 판 승부 · ' + (3 - v.mineN) + '판 남음' : '세 판 승부 · 다 했다', b: v.next ? '이어 하기' : '보내기', go: () => M.series(v.id) }); }
      for (const x of S.room.open()) { const g = by[x.slug]; if (!g || x.k === 'wait' || gone(x.other)) continue; const who = x.other ? al(x.other) : ''; L.push(x.k === 'mine' ? { k: 0, t: x.t, who, say: T(g, x.v, x.u), b: '이겨 보기', go: S.room.url(x.code) } : { k: 1, t: x.t, who: who || g.title, say: T(g, x.mine, x.u) + ' · 아직 안 보냈다', b: '보내기', go: () => S.room.invite(x.code, g.title, H.vs, x.other) }); }
      for (const f of fl.slice(0, 5)) { const x = M.versus(f).filter(y => y.res)[0]; if (x && x.res === 'l' && !x.mail && x.mine !== null && now - x.t < LIVE && !L.some(y => y.who === f.al)) L.push({ k: 2, t: x.t, who: f.al, say: T(by[x.slug], x.his, x.u) + '. 나는 ' + H.fmt(x.mine) + x.u, b: '이겨 보기', go: x.url }); }
      return L.sort((a, b) => a.k - b.k || a.t - b.t);
    }
    function join() {
      const f = el('form', 'join'); f.innerHTML = '<input id="roomIn2" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="방 코드 8글자" aria-label="친구가 보낸 방 코드 8글자"><button class="btn" type="submit">들어가기</button>';
      f.onsubmit = e => { e.preventDefault(); const u = S.room.url(f.querySelector('input').value); if (u) location.href = u; else S.toast('방 코드가 맞지 않는다. 8242-82WN 같은 8글자다.'); }; return f;
    }


    function nameBox() { const d = el('div', 'nm1'), l = el('label', '', '친구에게 보일 내 이름'), i = el('input', 'stdg-nick'), me = S.friends.me(); i.maxLength = 8; i.value = S.friends.nick(); i.placeholder = me === '나' ? '예: 가람' : me; i.onchange = () => { S.friends.nick(i.value); d.firstChild.replaceWith(face(S.friends.me())); }; l.append(i); d.append(face(me), l); if (S.ui2 && !(navigator.connection || {}).saveData) { const r = new Image(); r.className = 'nmp'; r.alt = ''; r.src = 'shared/cast/h_rabbit.webp'; d.append(r); } d.input = i; return d; }
    let asked = false; const ready = (box, p) => { const n = S.friends.nick(box.input.value); if (n || asked) return true; asked = true; p.textContent = '이름을 적으면 친구가 알아본다. 비운 채 한 번 더 누르면 그대로 간다.'; p.className = 'nt on'; box.input.focus(); return false; };
    function card() {
      const n = nameBox(), p = el('p', 'nt', '받은 사람이 「친구 되기」를 한 번 누르면 된다. 설치도 가입도 없다.'); p.setAttribute('role', 'status');
      return [n, btn('내 카드 보내기', () => { if (ready(n, p)) send(); }, 'btn primary big'), btn('옆에 있으면 QR 보여 주기', () => { if (ready(n, p)) qr(); }, 'btn big'), p];
    }
    const myName = () => { const n = S.friends.me(); return n === '나' ? S.friends.anon() : n; };
    async function send() {
      const n = myName(), m = { title: '두뇌오락실', text: n + ': 두뇌 게임 같이 하자. 누르면 친구가 된다', url: S.friends.card(n) };
      if (navigator.share) try { await navigator.share(m); return; } catch (e) { if (e && e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(m.text + '\n' + m.url); S.toast('내 카드를 복사했다. 카톡에 붙여 넣으면 된다.'); } catch (e) { S.toast('복사가 안 된다. QR로 보여 주면 된다.'); }
    }
    function add() { win('친구 더하기', '', [back]).append(...card()); }
    function qr() { const n = myName(), b = win(n + '의 카드', '친구가 카메라로 찍고 「친구 되기」를 누른다. 그다음 친구의 QR을 내가 찍으면 서로 친구가 된다.', [{ label: '카드 보내기', keep: true, onClick: send }, back]), c = S.qr(S.friends.card(n), 220); if (c) { c.setAttribute('aria-label', '내 카드 QR 코드'); b.append(c); } else b.append(el('p', 'nt', 'QR을 만들지 못했다. 카드 보내기로 보내면 된다.')); }

    function take(raw) {
      const c = S.friends.cardOf(raw); if (!c) { S.toast('카드 링크가 잘렸다. 다시 보내 달라고 한다.'); return; } if (c.me) { H.vs(); S.toast('내 카드다. 친구에게 보내면 된다.'); return; }
      const n = nameBox(), p = el('p', 'nt', c.name + '에게 가는 것은 내 이름과 함께 한 판의 기록뿐이다. 전화번호와 카톡 아이디는 묻지 않는다.'), fresh = !S.friends.nick() && !list().length; p.setAttribute('role', 'status');
      const ok = () => { if (n.input.value.trim() === c.name) { p.textContent = ga(c.name) + ' 벌써 쓰는 이름이다. 다른 이름을 적는다.'; p.className = 'nt on'; n.input.focus(); return; } if (!ready(n, p)) return; const u = new URL(location.href.split('#')[0]); u.search = ''; u.searchParams.set('pf', raw); u.searchParams.set('fr', c.id); location.replace(u); };
      const b = win(ga(c.name) + ' 친구로 부른다', '', [{ label: '친구 되기', primary: true, keep: true, onClick: ok }].concat(fresh ? [{ label: '내가 ' + c.name + (/과$/.test(wa(c.name)) ? '이다' : '다'), keep: true, onClick: () => same(c) }] : [], [{ label: '닫기' }])); b.append(n, p);
    }

    function same(c) { S.friends.nick(c.name); S.friends.same(c.id); H.vs(); S.toast('여기서도 ' + c.name + ' 이름으로 한다. 지난 기록은 「나」의 기록 옮기기로 가져온다.'); }
    function first(id) {
      const f = list().find(x => x.ids.includes(id)); if (!f) { H.vs(); return; } const g = (M.picks(f).find(x => x.g.vs === 'rec' && (x.g.min || 3) < 3) || M.picks(f).find(x => x.g.vs === 'rec') || {}).g;
      const b = win(wa(f.al) + ' 친구가 됐다', '첫 판을 하고 보내면 ' + f.al + '의 목록에도 내가 선다.', (g ? [{ label: '첫 판 하기', primary: true, onClick: () => { const c = S.room.make(g.slug); S.room.aim(c, f.name); location.href = S.room.url(c); } }] : []).concat([{ label: '내 QR 보여 주기', onClick: qr }, back])); if (g) b.append(row(pic(g), g.title, H.mins(g.min || 3) + '. ' + g.rule));
    }


    const call = (f, g, b) => g.vs === 'turn' ? 'games/' + g.slug + '/index.html?vs=mail&to=' + encodeURIComponent(f.name) : () => { const c = S.room.make(g.slug); if (c) S.room.invite(c, g.title, b, f.name); };
    function duel(f) {
      const P = M.picks(f), b = win(f.al + '에게 걸기', '', [back]), one = x => row(pic(x.g), x.g.title, x.why, btn('걸기', call(f, x.g, () => duel(f)), 'btn', x.g.title + ', ' + f.al + '에게 걸기')), rest = P.slice(3).map(x => Object.assign({}, x, { why: H.mins(x.g.min || 3) + (x.g.vs === 'turn' ? ' · 한 수씩' : '') + (x.old ? ' · ' + x.why : '') })).sort((p, q) => q.old - p.old || (p.g.min || 3) - (q.g.min || 3));
      b.append(...P.slice(0, 3).map(one), row(null, '세 판 승부', '같은 세 판을 하고 많이 이긴 쪽이 이긴다', btn('고르기', () => M.pickSeries(() => duel(f), f), 'btn', f.al + '에게 세 판 승부 걸기'))); if (rest.length) b.append(S.fold('fr:more', '다른 게임', rest.length + '개', rest.map(one)));
    }

    function tail(f, box) {
      const d = el('div', 'fp'), l = el('p', 'lb', '별명'), i = el('input', 'stdg-nick'); i.maxLength = 12; i.value = f.al === f.name ? '' : f.al; i.placeholder = f.name; i.setAttribute('aria-label', f.name + '의 별명. 이 기기에서만 보인다'); i.onchange = () => { S.friends.alias(f.name, i.value); document.querySelector('.overlay h2').textContent = al(f.name); S.toast(i.value.trim() ? '별명을 붙였다. 나에게만 보인다.' : '별명을 지웠다.'); };
      d.append(l, i, btn('친구에서 지우기', () => { S.friends.remove(f.name); H.vs(); S.toast(f.al + ': 친구에서 지웠다. 그 친구의 링크를 다시 열면 또 생긴다.'); }, 'btn big')); box.append(d);
    }


    function all() {
      const b = win('친구 모두 보기', '', [back]), me = S.rank.info(), L = list().map(f => Object.assign({}, f)), on = me.on, s = el('div', 'seg2'); s.setAttribute('role', 'group'); s.setAttribute('aria-label', '차례');
      for (const [k, t] of [['t', '최근에 함께 한 차례'], ['p', '점수 차례']]) { const x = btn(t, () => { sort = k; all(); }); x.setAttribute('aria-pressed', String(sort === k)); s.append(x); } if (on) b.append(s);
      if (on && sort === 'p') { L.push({ al: S.friends.me() + (S.friends.me() === '나' ? '' : ' (나)'), p: me.p, rank: me, mine: true }); L.sort((x, y) => (y.p === null ? -1 : y.p) - (x.p === null ? -1 : x.p)); }
      b.append(...L.map(f => row(face(f.al), on && sort === 'p' && f.p !== null ? L.findIndex(x => x.p === f.p) + 1 + '위 ' + f.al : f.al, (!on ? '' : f.rank ? f.rank.label + ' · ' + H.fmt(f.p) + '점' : '점수를 아직 못 받았다') + (f.mine ? '' : (on ? ' · ' : '') + (rec(f) || '아직 한 판도 안 했다')), f.mine ? null : btn('겨루기', () => duel(f), 'btn', f.al + '에게 걸기'), f.mine ? null : () => M.friend(f))));
      const W = S.mail.list().filter(m => by[m.slug] && m.me && !m.over && m.turn !== m.me).slice(0, 4).map(m => row(pic(by[m.slug]), by[m.slug].title, m.other + ' 차례 · ' + m.count + '수', btn('보기', m.url, 'btn', by[m.slug].title + ' 보기'))).concat(S.room.open().filter(x => by[x.slug] && x.k === 'wait').slice(0, 4).map(x => row(pic(by[x.slug]), by[x.slug].title, (x.other ? al(x.other) + '의 ' : '') + '답을 기다린다', btn('다시 보내기', () => S.room.invite(x.code, by[x.slug].title, all, x.other), 'btn', by[x.slug].title + ' 다시 보내기'))));
      if (W.length) b.append(el('p', 'lb', '기다리는 판'), ...W);
      const R = S.room.list().filter(x => by[x.s] && x.rows && x.rows.length).slice(0, 5); if (R.length) b.append(el('p', 'lb', '내 대결방'), ...R.map(x => { const i = x.rows.findIndex(y => y[0] === x.me); return row(pic(by[x.s]), by[x.s].title, x.code + ' · ' + (i >= 0 ? i + 1 + '위' : '나는 아직') + ' / ' + x.rows.length + '명', btn('열기', S.room.url(x.code), 'btn', by[x.s].title + ' 방 열기')); }));
    }


    function week() {
      if (!S.week.on()) return ''; const n = S.week.ids().length, v = n && M.weekNow(), o = v ? v.now.filter(x => !x.me) : [];
      return row(toy('ui-cup'), '한 주 겨루기', v ? (o.length ? wa(al(o[0].name)) + (o.length > 1 ? ' 외 ' + (o.length - 1) + '명' : '') + (v.me.n ? ' · 내가 ' + v.me.rank + '위' : '') : '아직 나 혼자') : '열 사람까지, 한 주 동안 별을 모은다', btn(v ? '보기' : '만들기', n === 1 ? () => M.week(v.id) : () => M.weekBox(win('한 주 겨루기', '', [back])), 'btn', '한 주 겨루기 ' + (v ? '보기' : '만들기')));
    }
    function two() { win('한 폰으로 둘이서', '폰 하나를 가운데 두고 번갈아 둔다.', [back]).append(...turns().sort((a, b) => (a.min || 3) - (b.min || 3)).map(g => row(pic(g), g.title, H.mins(g.min || 3), btn('시작', 'games/' + g.slug + '/index.html?vs=two', 'btn', g.title + ' 둘이서 시작')))); }
    function pass() {
      const G = Object.values(by).filter(g => g.vs === 'rec' && (g.min || 3) <= 3 && H.open().has(g.slug)).sort((a, b) => (a.min || 3) - (b.min || 3)); const go = g => () => { const u = S.pass.start(g.slug, Array.from({ length: pn }, (x, i) => i + 1 + '번')); if (u) location.href = u; };
      const b = win('당번 정하기', '폰을 돌려 가며 한 판씩 한다. 꼴찌가 당번이다. 내 기록에는 남지 않는다.', [back]), s = el('div', 'seg2'); s.setAttribute('role', 'group'); s.setAttribute('aria-label', '몇 명이 하는가');
      for (const n of [2, 3, 4, 5, 6]) { const x = btn(n + '명', () => { pn = n; [...s.children].forEach((y, i) => y.setAttribute('aria-pressed', String(i + 2 === n))); }); x.style.minWidth = '0'; x.style.padding = '0'; x.setAttribute('aria-pressed', String(n === pn)); s.append(x); }
      b.append(s, ...G.map(g => row(pic(g), g.title, H.mins(g.min || 3), btn('시작', go(g), 'btn', g.title + '로 당번 정하기')))); if (!G.length) b.append(el('p', 'nt', '짧은 기록 게임을 하나 열면 할 수 있다.'));
    }
    return { place, take, first, tail, duel };
  };
})();
