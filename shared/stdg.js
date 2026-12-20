/* STDGames 공통 도구. 게임마다 <script src="../../shared/stdg.js"></script>
 *
 * 세는 장치 (어떤 게임을 다시 하는지 보는 근거): 사람을 알아볼 값은 받지 않고 이 브라우저의 localStorage에만 적는다.
 *   STDG.init('slug')            페이지를 열 때 한 번. 연 날을 적는다.
 *   STDG.start()                 한 판을 시작할 때 (새 판, 다시 하기 모두)
 *   STDG.finish({win, score, dir, unit})  한 판이 끝날 때 (이김/짐 모두).
 *                                score: 비교할 수. dir: 'high'(클수록 좋음, 기본) 또는 'low'(작을수록 좋음). unit: '점', '초', '번' 같은 단위
 *   STDG.best(value, 'high'|'low', unit)  최고 기록 갱신 시도, 새 기록이면 true. unit 은 목록 카드에 붙는 단위 (없으면 finish 의 unit)
 *   STDG.stats()                 {starts, finishes, wins, days:[], best, recent:[], daily:{날짜: 기록}, late:{날짜: 기록}, dtime:{날짜: 초}, dir, unit}
 *                                daily: 오늘의 판을 그날 한 기록 (연속 기록에 든다). late: 지난 날의 판을 나중에 한 기록 (연속 기록에 안 든다). dtime: 그 기록에 걸린 초
 *   STDG.emojiText()             마지막 판의 결과 그림 문자 (날, 🎯 기록, ⏱ 걸린 시간, ★ 새 최고, 최근 판 막대). 보내기 글에 붙는다
 *
 * 대결방 (서버 없음): 방 코드 8글자에 게임·고르기·판 번호(또는 날짜)가 담기고, 기록표는 링크(?room=&r=)에 실려 오가며 이 기기(stdg:rooms)에 합쳐진다.
 *   끝 알림에 '친구 부르기'(자유 판) 또는 '기록표 보내기'(대결방 판), '같은 판 다시' 가 저절로 붙는다. STDG.room.{decode, encode, list, url} 은 첫 화면용.
 * 같은 판 대결 (예전 꼴 ?seed=&target=&by= 링크도 그대로 연다):
 *   STDG.round()                 새 판을 만들 때마다 부른다. 이 판의 씨앗(32비트 정수)을 돌려준다.
 *                                주소에 ?seed= 이 있으면 첫 판은 그 씨앗 (친구의 도전장), ?day=YYYY-MM-DD 이면 그날 모두 같은 씨앗 (오늘의 대결).
 *                                게임은 이 씨앗으로 STDG.rng(seed) 를 만들어 판을 짠다. 그러면 같은 씨앗 = 같은 판이다.
 *   STDG.endRound()              같은 판 대결이 아닌 판을 시작할 때 부른다 (끝 알림에 도전장 단추가 붙지 않는다)
 *   STDG.challenge()             {seed, target, by, day} 주소로 받은 도전 (없으면 null)
 *   STDG.roundInfo()             {seed, kind:'challenge'|'day'|'free'} 지금 판
 *   STDG.setMode('hard')         난이도·크기처럼 판을 바꾸는 고르기가 있으면 판마다 알린다. 도전 링크에 mode= 로 담기고,
 *                                받는 쪽은 STDG.challenge().mode 를 읽어 같은 고르기로 첫 판을 만든다.
 *   판이 끝난 뒤의 알림에는 '도전장 보내기', '같은 판 다시' 단추와 도전 결과가 저절로 붙는다.
 *   round() 를 쓰지 않는 게임은 '결과 공유' 단추만 붙는다.
 *
 * 화면 도구:
 *   STDG.overlay(title, text, buttons)  buttons: [{label, primary, onClick}]
 *   STDG.hideOverlay()
 *   STDG.toast(text)
 *   STDG.share(text)             결과 글 + 이 게임 주소를 공유하거나 복사한다
 *   STDG.rng(seed)               씨앗 고정 난수 (0~1). seed는 수 또는 문자열
 *   STDG.todaySeed()             오늘 날짜 'YYYY-MM-DD' (매일 한 판용)
 *   STDG.wipeAll() / exportCode() / importCode(code)   이 기기의 모든 게임 기록 지우기 / 코드로 내보내기 / 코드에서 불러오기
 */
(function () {
  // 오프라인으로 하기: 공개 주소(github.io)에서만 서비스 워커를 단다 (시험 때는 localStorage stdg:sw=1). sw.js 는 사이트 맨 위에 있다
  try {
    const me = document.currentScript && document.currentScript.src;
    if (me && 'serviceWorker' in navigator && (location.hostname.endsWith('.github.io') || localStorage.getItem('stdg:sw') === '1'))
      addEventListener('load', () => navigator.serviceWorker.register(new URL('../sw.js', me)).catch(() => {}));
  } catch (e) { /* 막힌 브라우저면 그냥 온라인으로 쓴다 */ }
  const PREFIX = 'stdg:';
  const PUBLIC = 'https://airjaejin.github.io/stdgames-web/'; // 도전장 링크는 늘 누구나 열 수 있는 이 주소로 만든다
  const HAS_DOM = typeof document !== 'undefined';
  let slug = null;

  function today() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function load(s) {
    try { return JSON.parse(localStorage.getItem(PREFIX + s)) || null; } catch (e) { return null; }
  }
  function blank() { return { starts: 0, finishes: 0, wins: 0, days: [], best: null, recent: [], daily: {} }; }
  function save(data) {
    try { localStorage.setItem(PREFIX + slug, JSON.stringify(data)); } catch (e) { /* 저장이 막힌 브라우저 */ }
  }
  function get() { return Object.assign(blank(), load(slug) || {}); }

  function hashStr(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return h >>> 0;
  }
  function rng(seed) {
    let a = typeof seed === 'string' ? hashStr(seed) : (seed >>> 0);
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const fmt = v => (typeof v === 'number' && isFinite(v)) ? (Number.isInteger(v) ? v.toLocaleString('ko-KR') : String(Math.round(v * 100) / 100)) : String(v);
  const better = (a, b, dir) => b === null || b === undefined || (dir === 'low' ? a < b : a > b);

  // ── 대결방 ──
  // 방 코드 8글자(XXXX-XXXX)에 게임 번호, 고르기(난이도 등), 판 번호(또는 날짜), 확인 값이 담긴다. 서버가 없다.
  // 기록표는 링크의 r= 에 실려 단톡방을 오가며 쌓이고, 이 기기에도 남는다 (stdg:rooms).
  const ALPH = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1));
  const ROOM_GAMES = [ // 차례를 바꾸지 않는다 (방 코드에 이 번호가 담긴다). 새 게임은 맨 뒤에 (32개까지). 셋째 값: 오늘의 게임 방의 기본 고르기
    [null], /* 지운 게임 자리 (20장 1분 카드) */ ['quick-math'], ['number-hunt', ['4', '5', '6'], '5'], ['reaction'], ['memory-cards', ['4x4', '4x5', '6x6'], '4x4'], ['one-stroke'],
    [null, ['new', 'old']], /* 지운 게임 자리 (쏠리는 블록 놓기). 번호를 지키려고 남긴다 */ ['planet-merge'], ['tower-stack'], ['gap-flyer'], ['ball-bricks'], ['match3-rush'],
    [null], /* 지운 게임 자리 (낱말 맞히기) */ ['liar-baseball', ['lie', 'plain']], ['mix-pour', range(200, i => 'new-' + i).concat(range(100, i => 'old-' + i))],
    ['budget-merge', ['64', '128', '256']], ['pattern-iq'],
  ];
  const SEEDS = 2097152; // 2^21 판
  const DAY0 = Date.UTC(2026, 0, 1);
  const dayNum = day => { const [y, m, d] = day.split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - DAY0) / 864e5); };
  const dayStr = n => { const t = new Date(DAY0 + n * 864e5), p = x => String(x).padStart(2, '0'); return t.getUTCFullYear() + '-' + p(t.getUTCMonth() + 1) + '-' + p(t.getUTCDate()); };
  const check4 = (a, b, c, d) => hashStr(a + ':' + b + ':' + c + ':' + d) & 15;
  function encodeRoom(sl, mode, day, seed) {
    const gi = ROOM_GAMES.findIndex(g => g[0] === sl); if (gi < 0) return null;
    const modes = ROOM_GAMES[gi][1] || [], mi = mode === null || mode === undefined ? 0 : modes.indexOf(String(mode)) + 1;
    if (mode !== null && mode !== undefined && mi === 0) return null;
    const isDay = day ? 1 : 0, pay = day ? dayNum(day) : seed;
    if (!Number.isInteger(pay) || pay < 0 || pay >= SEEDS) return null;
    let v = (((gi * 512 + mi) * 2 + isDay) * SEEDS + pay) * 16 + check4(gi, mi, isDay, pay), out = '';
    for (let k = 0; k < 8; k++) { out = ALPH[v % 32] + out; v = Math.floor(v / 32); }
    return out.slice(0, 4) + '-' + out.slice(4);
  }
  function decodeRoom(code) {
    const t = String(code || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
    if (t.length !== 8) return null;
    let v = 0; for (const ch of t) { const k = ALPH.indexOf(ch); if (k < 0) return null; v = v * 32 + k; }
    const ck = v % 16; v = Math.floor(v / 16); const pay = v % SEEDS; v = Math.floor(v / SEEDS);
    const isDay = v % 2; v = Math.floor(v / 2); const mi = v % 512, gi = Math.floor(v / 512);
    if (!ROOM_GAMES[gi] || !ROOM_GAMES[gi][0] || check4(gi, mi, isDay, pay) !== ck) return null;
    const modes = ROOM_GAMES[gi][1] || []; if (mi > modes.length) return null;
    return { slug: ROOM_GAMES[gi][0], mode: mi ? modes[mi - 1] : null, day: isDay ? dayStr(pay) : null, seed: isDay ? null : pay, code: t.slice(0, 4) + '-' + t.slice(4) };
  }
  const cleanName = n => String(n || '').replace(/[<>~*]/g, '').trim().slice(0, 12);
  function parseRows(str) {
    if (!str) return [];
    return str.split('*').slice(0, 30).map(x => { const k = x.lastIndexOf('~'); return [cleanName(x.slice(0, k)), Number(x.slice(k + 1))]; }).filter(r => r[0] && isFinite(r[1]));
  }
  const rowsStr = rows => rows.slice(0, 30).map(r => cleanName(r[0]) + '~' + r[1]).join('*');
  const sortRows = (rows, dir) => rows.slice().sort((a, b) => dir === 'low' ? a[1] - b[1] : b[1] - a[1]);
  function mergeRows(a, b, dir) {
    const m = new Map(); for (const [n, v] of a.concat(b)) if (!m.has(n) || better(v, m.get(n), dir)) m.set(n, v);
    return sortRows([...m.entries()], dir);
  }
  // 조금씩 열기: 게임을 처음 끝낼 때마다 열쇠 하나 (많아야 3개). 열쇠로 목록에서 새 게임 하나를 연다
  let newKeyAt = 0, keyFullAt = 0;
  let playing = false, touched = false, askBypass = false, boardAt = 0; // 판을 시작해 손댄 뒤 끝내기 전이면 '새 판' 전에 묻는다
  function openGet() {
    let o = null; try { o = JSON.parse(localStorage.getItem(PREFIX + 'open')); } catch (e) { /* 막힘 */ }
    if (!o) {
      let played = 0; try { for (const k of Object.keys(localStorage)) if (k.startsWith(PREFIX)) { const v = JSON.parse(localStorage.getItem(k)); if (v && v.finishes > 0) played++; } } catch (e) { /* 막힘 */ }
      o = { picked: [], keys: played ? 1 : 0, all: false };
    }
    o.picked = o.picked || []; o.like = o.like || {}; o.keys = Math.max(0, Math.min(3, o.keys || 0));
    if (window.STDG_GAMES) { // 열쇠로 연 게임이 지워졌으면 열쇠를 돌려준다
      const gone = o.picked.filter(s => !STDG_GAMES.some(g => g.slug === s));
      if (gone.length) { o.picked = o.picked.filter(s => !gone.includes(s)); o.keys = Math.min(3, o.keys + gone.length); openPut(o); }
    }
    return o;
  }
  function openPut(o) { try { localStorage.setItem(PREFIX + 'open', JSON.stringify(o)); } catch (e) { /* 막힘 */ } }
  function rooms() { try { return JSON.parse(localStorage.getItem(PREFIX + 'rooms')) || {}; } catch (e) { return {}; } }
  function roomGet(code) { return rooms()[code] || null; }
  function roomPut(code, o) {
    const all = rooms(); all[code] = Object.assign({}, all[code] || {}, o, { t: Date.now() });
    const keys = Object.keys(all).sort((x, y) => all[y].t - all[x].t); for (const k of keys.slice(40)) delete all[k];
    try { localStorage.setItem(PREFIX + 'rooms', JSON.stringify(all)); } catch (e) { /* 막힘 */ }
    return all[code];
  }
  function nickNow() { try { return localStorage.getItem(PREFIX + 'nick') || ''; } catch (e) { return ''; } }
  // 이름을 안 적은 사람: 모두 '나'가 되면 친구 기록표에서 두 사람이 한 줄로 합쳐진다. 이 기기에 '친구 123' 같은 이름을 하나 정해 둔다
  function anonName() { try { let a = localStorage.getItem(PREFIX + 'anon'); if (!a) { a = '친구 ' + (100 + Math.floor(Math.random() * 900)); localStorage.setItem(PREFIX + 'anon', a); } return a; } catch (e) { return '친구 ' + (100 + Math.floor(Math.random() * 900)); } }

  const Q = typeof URLSearchParams !== 'undefined' && HAS_DOM && typeof location !== 'undefined' ? new URLSearchParams(location.search) : { get: () => null };
  const pathSlug = HAS_DOM && typeof location !== 'undefined' ? (location.pathname.match(/games\/([^/]+)\//) || [])[1] : null;
  const CH = (() => {
    const unit = (Q.get('unit') || Q.get('u') || '').replace(/[<>&"']/g, '').slice(0, 4) || null;
    const dir = Q.get('d') === 'l' ? 'low' : Q.get('d') === 'h' ? 'high' : null;
    const rm = decodeRoom(Q.get('room'));
    if (rm && rm.slug === pathSlug) {
      const local = roomGet(rm.code), d = dir || (local && local.d) || 'high';
      const rows = mergeRows((local && local.rows) || [], parseRows(Q.get('r')), d);
      if (rows.length || local) roomPut(rm.code, { s: rm.slug, rows, d, u: unit || (local && local.u) || null });
      return { seed: rm.seed, day: rm.day, mode: rm.mode, room: rm.code, rows, dir: d, unit: unit || (local && local.u) || null, target: null, by: '' };
    }
    const day = /^\d{4}-\d{2}-\d{2}$/.test(Q.get('day') || '') ? Q.get('day') : null;
    const raw = Q.get('seed'), seed = raw === null ? null : (/^\d+$/.test(raw) ? (Number(raw) >>> 0) : hashStr(raw));
    const t = Q.get('target'), target = t !== null && t !== '' && isFinite(+t) ? +t : null;
    const by = cleanName(Q.get('by'));
    const mode = (Q.get('mode') || '').replace(/[^\w.-]/g, '').slice(0, 20) || null;
    return seed !== null || day ? { seed, target, by, day, mode, unit, dir, room: null, rows: [] } : null;
  })();
  let curMode = null, cur = null, firstRound = true, lastFinish = 0, lastResult = null, lastBestAt = 0, recBestAt = 0, startAt = 0;
  const mdTxt = day => { const [, m, dd] = String(day).split('-').map(Number); return m + '월 ' + dd + '일'; };
  const timeTxt = s => s < 60 ? s + '초' : Math.floor(s / 60) + '분' + (s % 60 ? ' ' + (s % 60) + '초' : '');
  // 최근 판 막대 (왼쪽이 오래된 판, 오른쪽이 이번 판). 높을수록 잘한 판이다 (낮을수록 좋은 기록은 뒤집는다)
  function spark(vals, dir) {
    if (vals.length < 2) return '';
    const lo = Math.min(...vals), hi = Math.max(...vals), B = '▁▂▃▄▅▆▇█';
    return vals.map(v => { let k = hi === lo ? 0.5 : (v - lo) / (hi - lo); if (dir === 'low') k = 1 - k; return B[Math.round(k * 7)]; }).join('');
  }
  // 결과 그림 문자: 글 없는 퍼즐도 단톡방에 한눈에 보이게 (기록, 걸린 시간, 새 최고, 최근 판 막대)
  function emojiText(r) {
    if (!r) return '';
    const d = get(), top = [], lines = [];
    if (cur && cur.kind === 'day' && CH && CH.day) lines.push(mdTxt(CH.day) + (CH.day === today() ? ' 오늘의 게임' : '의 게임'));
    if (r.score !== null && r.score !== undefined) top.push('🎯 ' + fmt(r.score) + (r.unit || ''));
    if (r.secs) top.push('⏱ ' + timeTxt(r.secs));
    if (r.best) top.push('★ 새 최고');
    if (top.length) lines.push(top.join(' · '));
    const sp = r.score !== null && r.score !== undefined ? spark((d.recent || []).filter(x => typeof x.s === 'number').slice(0, 5).reverse().map(x => x.s), r.dir) : '';
    if (sp) lines.push('최근 판 ' + sp);
    return lines.join('\n');
  }
  const trimDays = o => { const k = Object.keys(o).sort(); for (const x of k.slice(0, Math.max(0, k.length - 60))) delete o[x]; return o; };
  function slugNow() { return slug || pathSlug || 'game'; }
  function daySeed(day) { return hashStr('day:' + day + ':' + slugNow()); }
  // 지금 판의 방 코드 (만들 수 없으면 null: 예전 링크의 큰 판 번호 등)
  function roomCode() {
    if (!cur) return null;
    if (cur.kind !== 'free') return CH && CH.room && !modeOff() ? CH.room : null; // 예전 꼴 링크(seed, target)는 방 없이 1:1 도전
    return encodeRoom(slugNow(), curMode, cur.kind === 'day' ? CH.day : null, cur.kind === 'day' ? null : cur.seed);
  }
  // 방(도전장)에 담긴 고르기와 지금 판의 고르기가 다르면 같은 판이 아니다. 그 판은 기록표에 넣지 않는다
  function modeOff() { return !!(cur && cur.kind !== 'free' && CH && CH.mode !== null && CH.mode !== undefined && curMode !== null && curMode !== CH.mode); }
  function myName(room) { return (room && room.me && room.me !== '나') ? room.me : nickNow() || anonName(); }
  // 예전 판이 '나'로 적어 둔 내 줄은 지금 이름으로 바꾼다
  const ownRows = (room, me) => (room.rows || []).map(x => x[0] === '나' && room.me === '나' ? [me, x[1]] : x);
  function leader(room, me) { return room && (room.rows || []).find(r => r[0] !== me) || null; }
  let overlayEl = null, toastEl = null, toastTimer = null, lastFocus = null, onEsc = null, resultSaved = null, shownAt = 0, downAt = -1;
  function ensureOverlay() {
    if (overlayEl) return overlayEl;
    overlayEl = document.createElement('div');
    overlayEl.className = 'overlay';
    overlayEl.setAttribute('role', 'dialog'); overlayEl.setAttribute('aria-modal', 'true'); overlayEl.setAttribute('aria-labelledby', 'stdgOvT');
    overlayEl.setAttribute('aria-describedby', 'stdgOvP');
    overlayEl.innerHTML = '<div class="card"><h2 id="stdgOvT"></h2><p id="stdgOvP"></p><div class="stdg-extra"></div><div class="controls" style="margin:0"></div><div class="stdg-foot"></div></div>';
    document.body.appendChild(overlayEl);
    // 판을 끝낸 손가락의 누름이 막 뜬 창의 단추에 떨어지지 않게: 창이 뜨기 전에 시작한 누름의 click 은 받지 않는다 (새로 누르면 받는다)
    overlayEl.addEventListener('click', e => { if (e.detail > 0 && downAt <= shownAt && performance.now() - shownAt < 1500) { e.preventDefault(); e.stopPropagation(); } }, true);
    // Esc 는 닫기, Tab 은 대화상자 안에서만 돈다
    overlayEl.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); const f = onEsc; STDG.hideOverlay(); if (f) f(); return; }
      if (e.key !== 'Tab') return;
      const all = [...overlayEl.querySelectorAll('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])')].filter(x => !x.disabled && x.offsetParent !== null);
      if (!all.length) return;
      const a = all[0], z = all[all.length - 1];
      if (e.shiftKey && (document.activeElement === a || !overlayEl.contains(document.activeElement))) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && (document.activeElement === z || !overlayEl.contains(document.activeElement))) { e.preventDefault(); a.focus(); }
    });
    return overlayEl;
  }
  function gameName() { const h = HAS_DOM && document.querySelector('.topbar h1'); return (h && h.textContent.trim()) || (HAS_DOM ? document.title.split(' · ')[0] : ''); }
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) { /* 복사 막힘 */ }
    try { const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e) { return false; }
  }
  function link(params, here) {
    const u = here ? new URL(location.href.split('?')[0].split('#')[0]) : new URL(PUBLIC + 'games/' + slugNow() + '/index.html');
    for (const [k, v] of Object.entries(params)) if (v !== null && v !== undefined && v !== '') u.searchParams.set(k, v);
    return u.toString();
  }
  // 대결 중이면 맨 위 제목 아래에 대결 내용을 짧게 한 줄 둔다. 규칙 줄은 그대로 두고, 판 높이도 늘지 않는다
  function banner() {
    if (!HAS_DOM) return;
    const bar = document.querySelector('.topbar'), rule = document.querySelector('.rule:not(.stdg-vs)');
    const on = cur && cur.kind !== 'free';
    let r = document.querySelector('.stdg-vs');
    if (bar) bar.classList.toggle('stdg-hasvs', !!on);
    if (!on) { if (r) r.remove(); return; }
    if (!r) {
      r = document.createElement('p'); r.className = 'rule stdg-vs'; r.setAttribute('aria-live', 'polite');
      if (bar) bar.appendChild(r); else if (rule) rule.before(r); else return;
    }
    const say = (short, full) => { r.textContent = short; r.title = full; r.setAttribute('aria-label', full); };
    const u = lastUnit();
    if (CH.room) {
      const room = roomGet(CH.room), rows = (room && room.rows) || [], top = rows[0], rm = decodeRoom(CH.room);
      const name = rm && rm.day === today() ? '오늘의 게임' : rm && rm.day && rm.day < today() ? mdTxt(rm.day) + '의 게임' : '대결방 ' + CH.room; // 오늘의 게임 방, 지난 날의 게임 방은 그렇게 부른다
      say(name + ' · ' + (top ? '1위 ' + top[0] + ' ' + fmt(top[1]) + u : '아직 기록 없음'),
        (name.startsWith('대결방') ? name : name + ' (방 ' + CH.room + ')') + ' · ' + (top ? '1위 ' + top[0] + ' ' + fmt(top[1]) + u + ' (' + rows.length + '명)' : '아직 기록이 없다') + '. 같은 판이다.');
      return;
    }
    const who = CH.by ? CH.by + '님' : '친구';
    if (CH.target !== null) say(who + '의 ' + fmt(CH.target) + u + '에 도전 중이다', who + '의 ' + fmt(CH.target) + u + '에 도전 중이다. ' + (cur.kind === 'day' ? '오늘의 대결 판이다.' : '같은 판이다.'));
    else if (cur.kind === 'day') { if (CH.day === today()) say('오늘의 대결 판', '오늘의 대결: 오늘은 모두 같은 판이다.'); else say(mdTxt(CH.day) + '의 판', mdTxt(CH.day) + '의 판이다. 그날 모두 같은 판이었다.'); }
    else say(who + '와 같은 판', who + '와 같은 판이다.');
  }
  function lastUnit() { return (CH && CH.unit) || get().unit || '점'; }
  function tableText(room, me, u, max) {
    const rows = (room && room.rows) || [], lines = [];
    rows.forEach((r, i) => { const rank = rows.findIndex(x => x[1] === r[1]) + 1; if (i < max || r[0] === me) lines.push(rank + '위 ' + r[0] + ' ' + fmt(r[1]) + u + (r[0] === me && r[0] !== '나' ? ' ← 나' : '')); });
    return lines.join('\n');
  }
  function resultLine(r) {
    if (!cur || cur.kind === 'free' || r.score === undefined || r.score === null) return '';
    if (modeOff()) return '\n\n방과 다른 크기(고르기)로 한 판이라 대결방 기록표에 넣지 않았다.';
    const code = roomCode(), room = code && roomGet(code), u = r.unit;
    if (room && room.rows && room.rows.length) {
      const me = myName(room), rows = room.rows, i = rows.findIndex(x => x[0] === me), top = leader(room, me);
      let head = '';
      const tie = rows.length > 1 && i >= 0 && rows.filter(x => x[1] === rows[0][1]).length > 1 && rows[i][1] === rows[0][1];
      if (rows.length > 1) head = tie ? '공동 1위다!' : i === 0 ? '1위다!' : top ? '1위 ' + top[0] + '까지 ' + fmt(Math.abs(Math.round((top[1] - rows[i][1]) * 100) / 100)) + u + '. 같은 판으로 다시 해 본다.' : '';
      if (rows.length === 1 && i === 0) return '\n대결방 ' + code + ' · 아직 나 혼자다'; // 한 줄로 (결과 창이 한 화면에 들게)
      return '\n대결방 ' + code + ' 기록표 (' + rows.length + '명)\n' + tableText(room, me, u, 5) + (head ? '\n' + head : '');
    }
    if (!CH || CH.target === null) return '';
    const diff = r.score - CH.target, who = CH.by ? CH.by + '님' : '상대', win = r.dir === 'low' ? diff < 0 : diff > 0;
    return '\n\n' + who + ' ' + fmt(CH.target) + u + ' → 나 ' + fmt(r.score) + u + '\n' + (diff === 0 ? '비겼다!' : win ? '이겼다! (' + fmt(Math.abs(diff)) + u + ' 차이)' : '졌다. (' + fmt(Math.abs(diff)) + u + ' 차이) 같은 판으로 다시 해 본다.');
  }
  function sameBoardUrl() {
    if (!cur) return location.pathname;
    const code = roomCode(), room = code && roomGet(code);
    if (code) return link({ room: code, r: room ? rowsStr(room.rows || []) : null, u: lastResult && lastResult.unit, d: lastResult && lastResult.dir === 'low' ? 'l' : null }, true);
    return link(cur.kind === 'day' ? { day: CH.day, target: CH.target, by: CH.by, mode: curMode, unit: CH.unit } : { seed: cur.seed, target: cur.kind === 'challenge' ? CH.target : null, by: cur.kind === 'challenge' ? CH.by : null, mode: curMode, unit: cur.kind === 'challenge' ? CH.unit : null }, true);
  }
  function addRoundButtons(box) {
    if (!box || box.querySelector('.stdg-share')) return;
    const el = overlayEl, r = lastResult;
    const line = r && resultLine(r), p = el.querySelector('p');
    if (line && !p.textContent.includes(line.trim().split('\n')[0])) p.textContent += line;
    const add = (label, fn) => { const b = document.createElement('button'); b.className = 'btn stdg-share'; b.textContent = label; b.onclick = fn; box.appendChild(b); };
    if (cur && r && r.score !== undefined && r.score !== null) {
      add(cur.kind === 'free' ? '친구 부르기' : roomCode() ? '기록표 보내기' : '도전장 보내기', () => STDG.sendChallenge());
      add('같은 판 다시', () => { location.href = sameBoardUrl(); });
    } else {
      add('결과 공유', () => STDG.share(el.querySelector('h2').textContent + (p.textContent ? '\n' + p.textContent : '') + (r && r.secs ? '\n⏱ ' + timeTxt(r.secs) : '')));
    }
  }
  // 결과 화면 공통 줄: 기록, 최고와 그 방향, 새 최고, 끝낸 판 수
  function recordLine(pText) {
    const r = lastResult; if (!r) return '';
    const d = get(), u = r.unit || '', parts = [];
    if (r.score !== null && r.score !== undefined) {
      if (!pText.includes(fmt(r.score))) parts.push('이번 ' + fmt(r.score) + u);
      if (typeof d.fbest === 'number' && d.fdir === r.dir && !(d.fbest === 0 && r.dir !== 'low')) parts.push('최고 ' + fmt(d.fbest) + u + ' (' + (r.dir === 'low' ? '낮을수록' : '높을수록') + ' 좋다)');
      if (Date.now() - recBestAt < 8000 && !pText.includes('최고')) parts.unshift('새 최고 기록!');
    }
    parts.push('끝낸 판 ' + d.finishes + '번');
    return parts.join(' · ');
  }
  function resultFrame(el, said, noRec) {
    const ex = el.querySelector('.stdg-extra'), foot = el.querySelector('.stdg-foot');
    const line = noRec ? '' : recordLine(said !== undefined ? said : el.querySelector('h2').textContent + ' ' + el.querySelector('p').textContent);
    if (line) { const div = document.createElement('div'); div.className = 'stdg-rec'; div.textContent = line; ex.prepend(div); }
    if (!/\/games\/[^/]+\//.test(location.pathname)) return;
    const o = openGet(), me = slugNow(), now = Date.now();
    let h = '';
    // 오늘의 게임을 하는 중이면: 오늘 몇 판 끝냈는지와 다음 판 (첫 화면이 적어 둔 오늘의 세 판으로)
    let nextToday = false;
    if (cur && cur.kind === 'day' && CH && CH.day === today()) {
      let t = null; try { t = JSON.parse(localStorage.getItem('stdg-today')); } catch (e) { /* 막힘 */ }
      if (t && t.day === today() && t.g && t.g.some(x => x[0] === me)) {
        const doneN = t.g.filter(x => { const v = load(x[0]); return v && v.daily && v.daily[t.day] !== undefined; }).length;
        const next = t.g.find(x => { const v = load(x[0]); return !(v && v.daily && v.daily[t.day] !== undefined); });
        const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
        // 한 줄에: 왼쪽 진행, 오른쪽 다음 판 단추 (결과 창이 한 화면에 들도록)
        h += '<div class="stdg-row"><span class="stdg-today">' + (doneN >= t.g.length ? '오늘의 게임 ' + doneN + '/' + t.g.length + ' 모두 끝냈다. 내일 새 세 판이 나온다.' : '오늘의 게임 ' + doneN + '/' + t.g.length + '판 끝') + '</span>'
          + (next ? '<a class="btn primary stdg-next" href="../../' + esc(next[2]) + '">다음 판: ' + esc(next[1]) + '</a>' : '') + '</div>';
        if (next) nextToday = true;
      }
    }
    const keyRow = t => '<div class="stdg-row"><span class="stdg-key">' + t + '</span><a class="btn primary stdg-pick" href="../../index.html#pick">새 게임 열기</a></div>';
    if (now - newKeyAt < 10000) h += keyRow('🔑 열쇠를 하나 얻었다 (' + o.keys + '개)');
    else if (now - keyFullAt < 10000) h += keyRow('🔑 열쇠가 이미 셋이라 더 받지 못했다. 먼저 하나를 쓴다');
    // 첫 화면에는 고르기 단추가 없다. 쓰지 않은 열쇠가 있으면 결과 화면에서 쓰게 한다
    else if (!o.all && o.keys > 0) h += keyRow('🔑 쓰지 않은 열쇠가 ' + o.keys + '개 있다');
    // 취향 묻기: 아직 답하지 않은 게임에서, 처음 세 판까지만 묻는다. 답은 새 게임 후보를 고를 때 쓴다
    const d = load(me) || {};
    if (!o.all && o.like[me] === undefined && (d.finishes || 0) >= 1 && d.finishes <= 3) h += '<div class="stdg-like" role="group" aria-label="이 게임이 취향에 맞는지. 새 게임 후보를 고를 때 쓴다"><p>취향에 맞나?</p><button class="btn" type="button" data-v="1">👍 맞다</button><button class="btn" type="button" data-v="-1">👎 안 맞다</button></div>';
    if (nextToday) { h = h.replace(/btn primary stdg-pick/g, 'btn stdg-pick'); el.querySelectorAll('.controls .btn.primary').forEach(b => b.classList.remove('primary')); } // 주 단추는 하나: 오늘의 다음 판
    foot.innerHTML = h + '<a class="stdg-back" href="../../index.html">다른 게임 고르기</a>';
    foot.querySelectorAll('.stdg-like button').forEach(b => { b.onclick = () => {
      const v = +b.dataset.v, o2 = openGet(); o2.like[me] = v; openPut(o2);
      const box = b.parentNode; box.innerHTML = '<p>' + (v > 0 ? '알았다. 이런 게임을 먼저 권한다.' : '알았다. 다른 갈래 게임을 먼저 권한다.') + '</p>'; box.setAttribute('aria-live', 'polite');
    }; });
  }

  // 결과 그림 (정사각 1080) : 게임 이름, 기록, 날짜, 도전 문구
  function cardImage(r, nick, code) {
    const c = document.createElement('canvas'); c.width = c.height = 1080; const g = c.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 1080, 1080); grd.addColorStop(0, '#2f6fde'); grd.addColorStop(1, '#1d4aa3');
    g.fillStyle = grd; g.fillRect(0, 0, 1080, 1080);
    g.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.roundRect ? g.roundRect(760 - i * 40, 80 + i * 150, 260, 120, 24) : g.rect(760 - i * 40, 80 + i * 150, 260, 120); g.fill(); }
    const F = '"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif';
    g.fillStyle = '#fff'; g.textBaseline = 'alphabetic';
    g.font = '700 54px ' + F; g.fillText('STDGames', 80, 140);
    g.font = '700 84px ' + F; g.fillText(gameName(), 80, 330);
    g.font = '800 210px ' + F; const sw = Math.min(820, g.measureText(fmt(r.score)).width); g.fillText(fmt(r.score), 80, 580, 820);
    g.font = '700 70px ' + F; g.fillText(r.unit, 80 + sw + 16, 580);
    g.font = '600 46px ' + F; g.fillStyle = 'rgba(255,255,255,.92)';
    const lines = [(code ? '대결방 ' + code : '같은 판 대결') + ' · ' + today(), (Date.now() - recBestAt < 8000 ? '최고 기록 갱신!' : ''), (nick && nick !== '나' ? nick + '의 도전장' : '도전장') + ' · 넘을 수 있을까?'].filter(Boolean);
    lines.forEach((t, i) => g.fillText(t, 80, 720 + i * 80));
    g.font = '500 34px ' + F; g.fillStyle = 'rgba(255,255,255,.75)'; g.fillText('airjaejin.github.io/stdgames-web', 80, 1010);
    return c;
  }
  // 화면 읽기 프로그램용 숨은 알림 줄: 판이 끝나면 결과를 읽어 준다 (STDG.say 로 게임도 쓴다)
  let sayEl = null;
  function sayLine() {
    if (!HAS_DOM || !document.body) return null;
    if (!sayEl) { sayEl = document.createElement('div'); sayEl.className = 'stdg-say'; sayEl.setAttribute('role', 'status'); sayEl.setAttribute('aria-live', 'polite'); sayEl.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap'; document.body.appendChild(sayEl); }
    return sayEl;
  }
  function say(t) { const e = sayLine(); if (!e) return; e.textContent = ''; setTimeout(() => { e.textContent = t; }, 50); }
  function labelCanvases() {
    sayLine();
    const wrap = document.querySelector('.wrap'); if (wrap && !document.querySelector('main, [role="main"]')) wrap.setAttribute('role', 'main'); // 화면 읽기 프로그램의 '본문으로 가기'
    const top = document.querySelector('.topbar'); if (top && !top.closest('main, [role="main"], header, [role="banner"]')) top.setAttribute('role', 'banner'); // 맨 위 줄(목록, 제목, 새 판)도 영역 안에
    document.querySelectorAll('canvas').forEach(c => {
      if (c.width < 100 && c.clientWidth < 100) { if (!c.getAttribute('aria-label')) c.setAttribute('aria-hidden', 'true'); return; } // 작은 장식 그림은 읽지 않는다
      if (!c.getAttribute('aria-label')) { c.setAttribute('role', 'img'); c.setAttribute('aria-label', gameName() + ' 판. 규칙은 위에, 하는 법은 아래 도움말에 있다.'); }
    });
    // 판정·안내 줄이 바뀌면 화면 읽기 프로그램이 읽어 준다
    document.querySelectorAll('#msg, .msg, #status, .status, #note, #info, #verdict, #why, #exp, #phase, #turninfo, #turnTo, #tip, #modeLine, #trapped, #solved, #sayNo, #sayGo, #chipText, #fb').forEach(e => { if (!e.closest('[aria-live]') && !e.querySelector('[aria-live]')) e.setAttribute('aria-live', 'polite'); });
  }
  if (HAS_DOM) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', labelCanvases); else setTimeout(labelCanvases, 0); }
  // 하던 판을 묻지 않고 지우지 않는다: 판에 손댄 뒤 끝내기 전에 맨 위 '새 판'(다시, 처음부터)을 누르면 한 번 묻는다.
  // 스스로 묻는 게임은 단추에 data-ask="own" 을 단다
  if (HAS_DOM) {
    const outside = t => !t || !t.closest || t.closest('.topbar, .overlay, details, footer, .toast');
    const mark = e => { if (!outside(e.target)) { boardAt = Date.now(); if (playing) { touched = true; if (!startAt) startAt = boardAt; } } };
    document.addEventListener('pointerdown', mark, true);
    document.addEventListener('pointerdown', () => { downAt = performance.now(); }, true); // 결과 창이 뜨기 전에 시작한 누름인지 가린다
    document.addEventListener('keydown', e => { if (e.key !== 'Tab' && e.key !== 'Escape' && !e.altKey && !e.ctrlKey && !e.metaKey && !(e.target && e.target.closest && (e.target.closest('.overlay') || ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.topbar, details')))))  { boardAt = Date.now(); if (playing) { touched = true; if (!startAt) startAt = boardAt; } } }, true); // 판 글쇠는 맨 위 단추에 초점이 있어도 판을 움직인다
    document.addEventListener('click', e => {
      const b = e.target && e.target.closest && e.target.closest('#newBtn');
      if (!b || askBypass || b.dataset.ask === 'own' || !playing || !touched || !/^(새 판|다시|처음부터)$/.test(b.textContent.trim())) return;
      if (overlayEl && overlayEl.classList.contains('show')) return;
      e.preventDefault(); e.stopImmediatePropagation();
      STDG.overlay('지금 판을 버릴까?', '하던 판은 기록되지 않는다.', [
        { label: '새 판', primary: true, onClick: () => { touched = false; askBypass = true; try { b.click(); } finally { askBypass = false; } } },
        { label: '계속하기' },
      ]);
    }, true);
  }

  /* 캔버스 판을 키보드로: 방향키로 칸을 고르고 Enter/Space 로 누른다.
     o.rows(), o.cols(): 칸 수. o.rect(r,c): 캔버스 안 칸 자리 {x,y,w,h} (CSS px), 없는 칸은 null.
     o.act(r,c): Enter/Space. o.keys: {'f': (r,c)=>…} 다른 글쇠. o.say(r,c): 읽어 줄 말.
     o.move(r,c,dr,dc): 방향키를 게임이 먼저 받는다 (true 를 돌려주면 커서는 그대로). o.help: 하는 법에 붙일 줄. */
  function kbGrid(cv, o) {
    let r = 0, c = 0, on = false;
    cv.tabIndex = 0;
    const box = document.createElement('div');
    box.className = 'kbcur'; box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'position:absolute;pointer-events:none;border:3px solid var(--accent);border-radius:6px;box-shadow:0 0 0 2px var(--bg),inset 0 0 0 2px var(--bg);z-index:5;display:none;box-sizing:border-box';
    document.body.appendChild(box);
    const live = document.createElement('span');
    live.setAttribute('aria-live', 'polite');
    live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
    document.body.appendChild(live);
    const rows = () => o.rows(), cols = () => o.cols();
    function ok(rr, cc) { return rr >= 0 && cc >= 0 && rr < rows() && cc < cols() && !!o.rect(rr, cc); }
    function fix() {
      r = Math.max(0, Math.min(rows() - 1, r)); c = Math.max(0, Math.min(cols() - 1, c));
      if (ok(r, c)) return;
      // 가장 가까운 있는 칸으로
      let best = null, bd = 1e9;
      for (let i = 0; i < rows(); i++) for (let j = 0; j < cols(); j++) if (ok(i, j)) { const d = Math.abs(i - r) * 2 + Math.abs(j - c); if (d < bd) { bd = d; best = [i, j]; } }
      if (best) { r = best[0]; c = best[1]; }
    }
    function place() {
      if (!on || document.activeElement !== cv) { box.style.display = 'none'; return; }
      fix();
      const q = o.rect(r, c); if (!q) { box.style.display = 'none'; return; }
      const b = cv.getBoundingClientRect(), sx = b.width / (cv.clientWidth || b.width) || 1;
      box.style.left = (b.left + window.scrollX + q.x * sx - 2) + 'px'; box.style.top = (b.top + window.scrollY + q.y * sx - 2) + 'px';
      box.style.width = (q.w * sx + 4) + 'px'; box.style.height = (q.h * sx + 4) + 'px';
      box.style.display = 'block';
    }
    function say() { live.textContent = o.say ? o.say(r, c) : (r + 1) + '째 줄 ' + (c + 1) + '째 칸'; }
    function later() { requestAnimationFrame(place); }
    cv.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.overlay.show')) return;
      const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      if (d) {
        e.preventDefault(); on = true; fix();
        if (o.move && o.move(r, c, d[0], d[1])) { place(); say(); return; }
        let rr = r + d[0], cc = c + d[1];
        while (rr >= 0 && cc >= 0 && rr < rows() && cc < cols() && !ok(rr, cc)) { rr += d[0]; cc += d[1]; }
        if (ok(rr, cc)) { r = rr; c = cc; }
        place(); say(); return;
      }
      const k = e.key === ' ' || e.key === 'Enter' ? 'act' : e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const fn = k === 'act' ? o.act : o.keys && o.keys[k];
      if (fn) { e.preventDefault(); on = true; fix(); fn(r, c); later(); }
    });
    cv.addEventListener('focus', () => { if (cv.matches(':focus-visible')) on = true; place(); });
    cv.addEventListener('blur', () => { box.style.display = 'none'; });
    cv.addEventListener('pointerdown', e => { if (!e.isTrusted) return; on = false; box.style.display = 'none'; }); // 키보드가 보낸 가짜 누름은 커서를 끄지 않는다
    window.addEventListener('resize', later); window.addEventListener('scroll', later, { passive: true });
    // 아무것도 고르지 않은 채 방향키를 누르면 판으로 간다
    document.addEventListener('keydown', e => {
      if (!/^Arrow/.test(e.key) || e.ctrlKey || e.metaKey || e.altKey) return;
      const a = document.activeElement;
      if ((a && a !== document.body) || document.querySelector('.overlay.show')) return;
      e.preventDefault(); on = true; cv.focus(); place(); say();
    });
    const lab = cv.getAttribute('aria-label') || (gameName() + ' 판');
    cv.setAttribute('role', 'application');
    cv.setAttribute('aria-label', lab.replace(/ 규칙은.*$/, '') + ' 방향키로 칸을 고르고 Enter 로 누른다.');
    const ul = document.querySelector('.help ul');
    if (ul && o.help !== false) { const li = document.createElement('li'); li.textContent = '키보드: ' + (o.help || '방향키로 칸을 고르고 Enter 나 Space 로 누른다.'); ul.appendChild(li); }
    // send: 칸 한가운데를 누른 것처럼 포인터 사건을 보낸다 (끌기로 하는 게임을 키보드로 할 때)
    const send = (type, rr, cc, el) => { const q = o.rect(rr, cc); if (!q) return; const b = cv.getBoundingClientRect(), sx = b.width / (cv.clientWidth || b.width) || 1; (el || cv).dispatchEvent(new PointerEvent(type, { bubbles: true, clientX: b.left + (q.x + q.w / 2) * sx, clientY: b.top + (q.y + q.h / 2) * sx, pointerId: 1, pointerType: 'mouse', button: 0, buttons: type === 'pointerup' ? 0 : 1, isPrimary: true })); };
    const api = { pos: () => [r, c], set(rr, cc) { r = rr; c = cc; place(); }, place: later, send, get on() { return on && document.activeElement === cv; } };
    window.__kb = api; // 시험이 본다
    return api;
  }

  window.STDG = {
    kbGrid,
    // 결과를 알림 창 대신 판 아래에 보이는 게임: 그 자리(box)에 공통 줄(기록, 대결방 기록표, 열쇠, 취향, 다른 게임 고르기)을 채운다.
    // said: 게임이 이미 보여 준 결과 글 (같은 말을 되풀이하지 않게). STDG.finish 뒤에 부른다
    inlineResult(box, said, opt) {
      if (!HAS_DOM || !box) return;
      box.classList.add('stdg-inline'); box.innerHTML = '<div class="stdg-extra"></div><div class="stdg-foot"></div>';
      const room = lastResult ? resultLine(lastResult).trim() : '';
      if (room) { const p = document.createElement('p'); p.className = 'stdg-roomtxt'; p.textContent = room; box.prepend(p); }
      resultFrame(box, said || '', opt && opt.rec === false); // rec:false 는 기록 줄을 빼고 열쇠·취향·다른 게임 고르기만
    },
    clearInline(box) { if (box) box.innerHTML = ''; },
    say, // 화면 읽기 프로그램에 한 줄 읽힌다
    // 열린 게임: picked(고른 것), keys(남은 열쇠), all(모두 열기)
    open: {
      get: openGet,
      pick(s) { const o = openGet(); if (o.keys < 1 || o.picked.includes(s)) return false; o.picked.push(s); o.keys--; openPut(o); return true; },
      like(s, v) { const o = openGet(); if (v) o.like[s] = v > 0 ? 1 : -1; else delete o.like[s]; openPut(o); },
      all() { const o = openGet(); o.all = true; openPut(o); },
    },
    // inkOn(배경색): 그 위에 쓸 무늬 색. 흰색과 검은색 가운데 대비가 큰 쪽
    inkOn(c) {
      const m = String(c).trim().match(/^#([0-9a-f]{6}|[0-9a-f]{3})$/i), r = String(c).match(/\d+(\.\d+)?/g);
      let v = m ? (m[1].length === 3 ? m[1].split('').map(x => parseInt(x + x, 16)) : [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16))) : r ? r.slice(0, 3).map(Number) : [128, 128, 128];
      const L = v.map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }), Y = 0.2126 * L[0] + 0.7152 * L[1] + 0.0722 * L[2];
      return (1.05 / (Y + 0.05)) >= ((Y + 0.05) / 0.05) ? '#fff' : '#000';
    },
    init(s) {
      slug = s;
      const d = get();
      const t = today();
      if (!d.days.includes(t)) d.days.push(t);
      save(d);
    },
    start() { const d = get(); d.starts++; save(d); touched = Date.now() - boardAt < 400; startAt = touched ? boardAt : 0; playing = true; }, // 판을 눌러 시작했으면 그 누름도 손댄 것. 걸린 시간은 처음 손댄 때부터 잰다
    finish(r) {
      playing = false; touched = false;
      r = Object.assign({}, r || {});
      const ownSecs = typeof r.secs === 'number' && r.secs > 0; r.secs = ownSecs ? Math.round(r.secs) : startAt && Date.now() - startAt < 3 * 3600e3 ? Math.max(1, Math.round((Date.now() - startAt) / 1000)) : null; startAt = 0; // 걸린 시간: 게임이 자기 시계 값(secs)을 주면 그것, 아니면 판에 처음 손댄 때부터
      const d = get(); d.finishes++;
      if (r.win) d.wins++;
      if (typeof r.score === 'number' && isFinite(r.score)) {
        r.dir = r.dir || d.dir || 'high'; r.unit = r.unit || d.unit || '점'; if (r.unit === '초' && !ownSecs && r.score > 0) r.secs = Math.max(1, Math.round(r.score)); // 기록이 초면 화면 시계와 같게 그 값을 쓴다
        d.dir = r.dir; d.unit = r.unit;
        // 결과 줄의 '최고'는 이 판 기록과 같은 잣대(fbest)로만 센다. 처음 재는 사람은 지난 기록 다섯에서 시작한다
        let fb = d.fdir === r.dir ? d.fbest : undefined;
        if (fb === undefined || fb === null) for (const x of (d.dir === r.dir ? d.recent || [] : [])) if (typeof x.s === 'number' && better(x.s, fb, r.dir)) fb = x.s;
        if (!(fb === undefined && r.score === 0 && r.dir !== 'low') && better(r.score, fb, r.dir)) { d.fbest = r.score; d.fdir = r.dir; recBestAt = Date.now(); r.best = fb !== undefined && fb !== null; }
        else if (fb !== undefined) { d.fbest = fb; d.fdir = r.dir; }
        d.recent = [{ t: today(), s: r.score }].concat(d.recent || []).slice(0, 5);
        // 오늘의 판은 daily (연속 기록에 든다), 지난 날의 판을 나중에 하면 late (연속 기록에 넣지 않는다). 앞날의 판은 적지 않는다
        if (cur && cur.kind === 'day' && CH.day <= today()) {
          const k = CH.day === today() ? 'daily' : 'late'; d[k] = d[k] || {};
          if (better(r.score, d[k][CH.day], r.dir)) { d[k][CH.day] = r.score; if (r.secs) { d.dtime = trimDays(d.dtime || {}); d.dtime[CH.day] = r.secs; } }
          if (k === 'late') trimDays(d.late);
        }
        const code = cur && cur.kind !== 'free' ? roomCode() : null;
        if (code) { const room = roomGet(code) || {}, me = myName(room); roomPut(code, { s: slugNow(), me, u: r.unit, d: r.dir, rows: mergeRows(ownRows(room, me), [[me, r.score]], r.dir) }); }
      } else r.score = null;
      d.last = Date.now();
      const ok = d.finishes === 1 ? openGet() : null; // 저장 전에 읽어야 처음 상태(열쇠 수)를 이 판 빼고 센다
      save(d);
      if (ok && !ok.all) { if (ok.keys < 3) { ok.keys++; openPut(ok); newKeyAt = Date.now(); } else keyFullAt = Date.now(); }
      lastFinish = Date.now(); lastResult = r;
      say('판이 끝났다.' + (r.score !== null && r.score !== undefined ? ' 기록 ' + fmt(r.score) + (r.unit || '') + '.' : '') + (Date.now() - recBestAt < 3000 ? ' 새 최고 기록.' : ''));
      banner(); // 대결방 줄도 이 판 기록으로 새로 쓴다;
      if (overlayEl && overlayEl.classList.contains('show') && !overlayEl.querySelector('.stdg-rec')) { const ov = overlayEl; resultSaved = [ov.querySelector('h2').textContent, ov.querySelector('p').textContent, null]; addRoundButtons(ov.querySelector('.controls')); resultFrame(ov); lastFinish = 0; }
    },
    best(value, dir, unit) {
      const d = get();
      if (unit) d.bestUnit = unit;
      const b = d.best === null || (dir === 'low' ? value < d.best : value > d.best);
      if (dir) d.dir = dir;
      if (b) { d.best = value; lastBestAt = Date.now(); }
      save(d);
      return b;
    },
    stats() { return get(); },
    statsFor(s) { return Object.assign(blank(), load(s) || {}); },

    round() {
      let seed, kind = 'free';
      if (firstRound && CH) { if (CH.seed !== null) { seed = CH.seed; kind = 'challenge'; } else { seed = daySeed(CH.day); kind = 'day'; } }
      else seed = Math.floor(Math.random() * SEEDS); // 방 코드에 담기는 크기
      firstRound = false; cur = { seed, kind };
      if (HAS_DOM) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner(); }
      return seed;
    },
    endRound() { cur = null; if (HAS_DOM) banner(); }, // 같은 판 대결이 아닌 판(정해진 단계, 주소 없이 연 오늘의 판)을 시작할 때
    setMode(m) { curMode = m === null || m === undefined ? null : String(m); },
    challenge() { return CH ? Object.assign({}, CH) : null; },
    roundInfo() { return cur ? Object.assign({}, cur) : null; },
    sameBoardUrl,
    resultText: r => resultLine(Object.assign({}, r)),
    // 친구 부르기 / 기록표 보내기: 방 코드와 기록표가 담긴 링크를 보낸다
    sendChallenge() {
      const r = lastResult; if (!r || !cur) return;
      const code = roomCode(), inRoom = cur.kind !== 'free' && !!code, room0 = code ? roomGet(code) : null;
      const saved = resultSaved, back = () => { if (saved) { STDG.overlay(saved[0], saved[1], saved[2] || [{ label: '닫기', primary: true }], { result: true }); } };
      STDG.overlay(inRoom ? '기록표 보내기' : '친구 부르기', code
        ? '친구가 링크를 누르거나 첫 화면에 방 코드를 넣으면 같은 판에서 겨룬다. 기록표가 링크에 실려 오가며 쌓인다. 기록표에 적힐 내 이름을 적는다.'
        : '친구가 같은 판으로 ' + fmt(r.score) + r.unit + '에 도전한다. 링크에 적힐 내 이름을 적는다.', [
        { label: '링크 보내기', primary: true, onClick: () => go(false).then(back) },
        { label: '그림으로 저장', onClick: () => go(true).then(back) },
        { label: '결과로 돌아가기', onClick: back },
      ], { onEsc: back, keepResult: true });
      const ex = overlayEl.querySelector('.stdg-extra');
      ex.innerHTML = (code ? '<div class="stdg-code" aria-label="방 코드"></div>' : '') + '<input class="stdg-nick" maxlength="12" placeholder="내 이름 (별명)" aria-label="내 이름">';
      if (code) ex.querySelector('.stdg-code').textContent = '방 코드 ' + code;
      const emo = emojiText(r);
      if (emo) { const pre = document.createElement('pre'); pre.className = 'stdg-emo'; pre.setAttribute('aria-label', '함께 보낼 결과: ' + emo.replace(/\n/g, ', ')); pre.textContent = emo; ex.prepend(pre); }
      const inp = ex.querySelector('input'); inp.value = (room0 && room0.me && room0.me !== '나') ? room0.me : nickNow() || anonName();
      async function go(asImage) {
        const n = cleanName(inp.value);
        try { if (n) localStorage.setItem(PREFIX + 'nick', n); } catch (e) { /* 막힘 */ }
        let url, text;
        if (code) {
          const room = roomGet(code) || {}, old = room.me, me = n || myName(room);
          let rows = (room.rows || []).map(x => x[0] === old && old !== me ? [me, x[1]] : x);
          rows = mergeRows(rows, [[me, r.score]], r.dir);
          const saved = roomPut(code, { s: slugNow(), me, u: r.unit, d: r.dir, rows });
          url = link({ room: code, r: rowsStr(saved.rows), u: r.unit, d: r.dir === 'low' ? 'l' : null });
          text = '[' + gameName() + ' 대결방 ' + code + ']\n' + (emo ? emo + '\n' : '') + tableText(saved, null, r.unit, 3).replace(/ ← 나/g, '') + (saved.rows.length > 3 ? '\n외 ' + (saved.rows.length - 3) + '명' : '') + '\n같은 판으로 겨룬다. 링크를 누르거나 첫 화면에서 방 코드를 넣는다 👇';
        } else {
          url = link(cur.kind === 'day' ? { day: CH.day, target: r.score, by: n, mode: curMode, unit: r.unit } : { seed: cur.seed, target: r.score, by: n, mode: curMode, unit: r.unit });
          text = '[' + gameName() + ']\n' + (emo || fmt(r.score) + r.unit) + '\n' + (n ? n + '의 ' : '') + '도전장이다 (같은 판 그대로 대결)\n넘을 수 있으면 눌러 봐 👇';
        }
        if (asImage) {
          const c = cardImage(r, n, code);
          const blob = await new Promise(res => c.toBlob(res, 'image/png'));
          const file = blob && new File([blob], 'stdgames-' + slugNow() + '.png', { type: 'image/png' });
          if (file && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: text + '\n' + url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
          try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { /* 막힘 */ }
          STDG.toast((await copyText(text + '\n' + url)) ? '그림을 저장하고 링크를 복사했다.' : '그림을 저장했다.');
          return;
        }
        if (navigator.share) { try { await navigator.share({ title: gameName(), text, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
        STDG.toast(await copyText(text + '\n' + url) ? '링크를 복사했다. 단톡방에 붙여 넣는다.' : '복사가 막혔다.');
      }
      // 이름을 바꿔 보냈으면 게임 위 대결방 줄도 새 이름으로 (보내기를 마치면 다시 쓴다)
      const go0 = go; go = async a => { try { await go0(a); } finally { if (code) banner(); } };
    },
    // 첫 화면용: 방 코드 풀기, 이 기기의 대결방 목록, 방 주소
    room: {
      decode: decodeRoom,
      encode: encodeRoom,
      dayMode: s => (ROOM_GAMES.find(g => g[0] === s) || [])[2] || null, // 오늘의 게임 방에 담을 기본 고르기
      list() { const all = rooms(); return Object.keys(all).map(k => Object.assign({ code: k }, all[k])).sort((a, b) => b.t - a.t); },
      url(code) { const rm = decodeRoom(code); if (!rm) return null; const room = roomGet(rm.code); return 'games/' + rm.slug + '/index.html?room=' + rm.code + (room && room.rows && room.rows.length ? '&r=' + encodeURIComponent(rowsStr(room.rows)) + (room.d === 'low' ? '&d=l' : '') + (room.u ? '&u=' + encodeURIComponent(room.u) : '') : ''); },
    },

    overlay(title, text, buttons, opt) {
      const el = ensureOverlay();
      el.querySelector('h2').textContent = title;
      el.querySelector('p').textContent = text || '';
      el.querySelector('.stdg-extra').innerHTML = '';
      el.querySelector('.stdg-foot').innerHTML = '';
      onEsc = (opt && opt.onEsc) || null;
      const isResult = (opt && opt.result) || Date.now() - lastFinish < 5000;
      resultSaved = isResult ? [title, text, buttons] : (opt && opt.keepResult ? resultSaved : null);
      const box = el.querySelector('.controls');
      box.innerHTML = '';
      (buttons && buttons.length ? buttons : [{ label: '닫기', primary: true }]).forEach(b => {
        const btn = document.createElement('button');
        btn.className = 'btn' + (b.primary ? ' primary' : '');
        btn.textContent = isResult && b.label === '다시' ? '새 판' : b.label; // 결과 화면에서는 '같은 판 다시'와 헷갈리지 않게
        btn.onclick = () => { if (!b.keep) STDG.hideOverlay(); if (b.onClick) b.onClick(); }; // keep: 누르고도 창을 둔다
        box.appendChild(btn);
      });
      if (isResult) { addRoundButtons(box); resultFrame(el); lastFinish = 0; } // 판이 끝난 뒤 처음 뜨는 알림에만
      if (!el.classList.contains('show')) { lastFocus = document.activeElement; shownAt = performance.now(); }
      el.classList.add('show');
      const first = box.querySelector('.btn.primary') || box.querySelector('.btn');
      if (first) try { first.focus({ preventScroll: true }); } catch (e) { /* 옛 브라우저 */ }
    },
    hideOverlay() {
      if (!overlayEl || !overlayEl.classList.contains('show')) return;
      overlayEl.classList.remove('show');
      if (lastFocus && lastFocus.focus && document.contains(lastFocus)) try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* 옛 브라우저 */ }
    },
    async share(text) {
      const url = slug ? link({}) : location.href.split('#')[0], body = gameName() + ' · STDGames\n' + text;
      if (navigator.share) { try { await navigator.share({ title: gameName(), text: body, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      STDG.toast(await copyText(body + '\n' + url) ? '결과와 주소를 복사했다. 붙여 넣어 보낸다.' : '복사가 막혔다. 주소창의 주소를 보낸다.');
    },
    wipeAll() {
      try { Object.keys(localStorage).filter(k => k.startsWith('stdg')).forEach(k => localStorage.removeItem(k)); } catch (e) { /* 막힘 */ }
    },
    exportCode() {
      const o = {}; try { Object.keys(localStorage).filter(k => k.startsWith('stdg')).forEach(k => { o[k] = localStorage.getItem(k); }); } catch (e) { /* 막힘 */ }
      return 'STDG1:' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
    },
    importCode(code) {
      const m = String(code || '').trim().match(/^STDG1:([A-Za-z0-9+/=]+)$/); if (!m) return -1;
      let o; try { o = JSON.parse(decodeURIComponent(escape(atob(m[1])))); } catch (e) { return -1; }
      let n = 0; const games = new Set(), known = HAS_DOM && window.STDG_GAMES ? new Set(window.STDG_GAMES.map(g => g.slug)) : null;
      for (const [k, v] of Object.entries(o)) if (k.startsWith('stdg') && typeof v === 'string') { try { localStorage.setItem(k, v); n++; const g = k.split(':')[1]; if (k.split(':').length === 2 && g && (!known || known.has(g))) games.add(g); } catch (e) { /* 막힘 */ } }
      STDG.importedGames = games.size; // 기록이 담긴 게임 수 (첫 화면 알림에 쓴다)
      return n;
    },
    toast(text) {
      if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite'); document.body.appendChild(toastEl); }
      toastEl.textContent = text;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
    },
    rng,
    todaySeed: today,
    emojiText: () => emojiText(lastResult), spark, timeTxt,
    hash: hashStr,
  };
})();
