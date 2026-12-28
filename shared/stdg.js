
































































































(function () {

  const MAKER = '', CONTACT = '', BUILT = '2026-12-29 · 248f591';



  let SEE = null, seeCode = '', seeGone = false;
  if (typeof document !== 'undefined') try {
    seeCode = (/[#&]see=([\w-]{8,})/.exec(location.hash) || [])[1] || ''; const n = !seeCode && (/[?&]see=(\d{1,4})(&|$)/.exec(location.search) || [])[1];
    if (n) { SEE = JSON.parse(sessionStorage.getItem('stdg-see' + n)); if (!SEE || !location.pathname.includes('/games/' + SEE.g + '/')) { SEE = null; seeGone = true; } }
    if (seeCode || SEE || seeGone) {
      const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k), box = Object.create({ getItem(k) { return own(this, k) ? this[k] : null; }, setItem(k, v) { this[k] = String(v); }, removeItem(k) { delete this[k]; }, clear() { for (const k of Object.keys(this)) delete this[k]; }, key(i) { return Object.keys(this)[i] || null; }, get length() { return Object.keys(this).length; } });
      if (SEE) { if (SEE.v) box['stdg:v'] = String(SEE.v); for (const k of Object.keys(SEE.s || {})) box['stdg:' + SEE.g + ':' + k] = SEE.s[k]; }
      Object.defineProperty(window, 'localStorage', { value: box, configurable: true }); if (window.localStorage !== box) throw Error('못 바꿔 끼웠다');
    }
  } catch (e) { SEE = null; seeCode = ''; }


  const luck = Math.random; let luckNow = SEE && SEE.r === (SEE.r | 0) ? SEE.r : (luck() * 4294967296) | 0, luckAt = luckNow, luckTask = luckNow, luckIdle = true, luckWait = false, luckMark = false, luckSet = false, seeUsed = false;
  if (typeof document !== 'undefined') Math.random = () => {
    if (luckIdle) { luckIdle = false; luckTask = luckNow; if (luckWait) { luckWait = false; luckAt = luckNow; luckMark = true; } Promise.resolve().then(() => { luckIdle = true; }); }
    luckNow = (luckNow + 0x6D2B79F5) | 0; let t = Math.imul(luckNow ^ (luckNow >>> 15), 1 | luckNow); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  function luckNote(here) {
    if (luckSet && !here) { luckSet = false; return; } if (!here && !luckIdle) { luckAt = luckTask; luckMark = false; return; }
    if (SEE && SEE.w && !seeUsed) { seeUsed = true; luckNow = SEE.r; }
    if (here) { luckAt = luckNow; luckMark = luckSet = true; } else { luckWait = true; Promise.resolve().then(() => { luckWait = false; }); }
  }

  try {
    const me = document.currentScript && document.currentScript.src;
    if (me && 'serviceWorker' in navigator && (location.hostname.endsWith('.github.io') || localStorage.getItem('stdg:sw') === '1')) {
      addEventListener('load', () => navigator.serviceWorker.register(new URL('../sw.js', me)).catch(() => {}));

      if (!navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => fetch(location.pathname).catch(() => {}), { once: true });
    }
  } catch (e) {   }
  const PREFIX = 'stdg:';
  const pub = s => PUBLIC + s + (UI2 ? '&ui=2' : '');
  const PUBLIC = 'https://airjaejin.github.io/stdgames-web/';
  const HAS_DOM = typeof document !== 'undefined';
  const REPLAY = HAS_DOM && typeof location !== 'undefined' && /[?&]rp=1(&|$)/.test(location.search);
  if (REPLAY) document.documentElement.classList.add('stdg-rp');
  let slug = null;
  let PASS = null, passDone = false;

  let dayAt = today();
  function today() {
    if (SEE && SEE.d) return SEE.d;
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }



  const BAD = PREFIX + 'bad:', BACK = PREFIX + 'back:', isPlain = v => !!v && typeof v === 'object' && !Array.isArray(v), hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const store = {
    ok: false, broken: [],
    raw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    putRaw(k, t) {
      if (REPLAY) return false; const extra = k === PREFIX + 'ghost' || k === PREFIX + 'rep';
      for (;;) { try { localStorage.setItem(k, t); return true; } catch (e) { if (extra || !freeUp(k)) return false; } }
    },
    put(k, v) { return store.putRaw(k, JSON.stringify(v)); },
    del(k) { try { localStorage.removeItem(k); return true; } catch (e) { return false; } },
    get(k) {
      const t = store.raw(k); if (t === null) return null;
      let v; try { v = JSON.parse(t); if (v === null || isPlain(v)) return v; } catch (e) {   }
      keepBad(k, t); return null;
    },
  };

  function freeUp(k) {
    for (const x of ['ghost', 'rep']) if (store.raw(PREFIX + x) !== null) return store.del(PREFIX + x);
    if (k === PREFIX + 'log' || k.startsWith(BAD) || k.startsWith(BACK)) return false;   let o = null; try { o = JSON.parse(store.raw(PREFIX + 'log')); } catch (e) {   }
    if (!o || !Array.isArray(o.a) || o.a.length <= 200) return false; o.a = o.a.slice(-200); try { localStorage.setItem(PREFIX + 'log', JSON.stringify(o)); return true; } catch (e) { return false; }
  }
  function keepBad(k, t) {
    if (REPLAY || !store.ok) return; let n = BAD + k.replace(/^stdg[:-]/, ''); if (store.raw(n) !== null) n += '.' + Date.now().toString(36);
    if (!store.put(n, { t: Date.now(), k, v: t })) return;
    store.del(k); store.broken.push(k); const at = x => { try { return +JSON.parse(store.raw(x)).t || 0; } catch (e) { return 0; } };
    try { Object.keys(localStorage).filter(x => x.startsWith(BAD)).sort((a, b) => at(b) - at(a)).slice(3).forEach(store.del); } catch (e) {   }
  }
  if (HAS_DOM && !REPLAY) store.ok = (() => { const k = PREFIX + 'probe', y = store.putRaw(k, '1') && store.raw(k) === '1'; store.del(k); return y; })();

  const DEV = PREFIX + 'dev', newTag = () => Array.from({ length: 4 }, () => 'abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(luck() * 31)]).join('');
  const isTag = t => /^[a-z2-9]{4}$/.test(t || '');
  function devId() { let a = store.raw(DEV) || ''; if (!isTag(a)) { a = newTag(); store.putRaw(DEV, a); } return a; }

  function meId() { if (!store.ok) return ''; let a = store.raw(PREFIX + 'me') || ''; if (!isTag(a)) { a = newTag(); store.putRaw(PREFIX + 'me', a); } return a; }
  if (store.ok) devId();
  const noSave = () => HAS_DOM && !REPLAY && !store.ok, NOSAVE = '이 브라우저에는 기록이 남지 않는다. 게임은 할 수 있다.';

  const load = s => store.get(PREFIX + s);


  const errSeen = new Set(); let errEl = null, opened = false;
  function errOn(text, src, line) {
    if (REPLAY) return; const at = String(src || '').split(/[?#]/)[0].split('/').slice(-2).join('/');
    const t = (String(text || '오류').replace(/(https?|file|blob):\S+/g, '…') + (at ? ' @' + at + (line ? ':' + line : '') : '')).replace(/\s+/g, ' ').slice(0, 120); if (errSeen.has(t) || errSeen.size >= 5) return; errSeen.add(t);
    let g = ''; try { g = slug ? (cur && cur.kind !== 'free' ? roomCode() : mbKey()) : ''; } catch (e) {   }
    const o = store.get(PREFIX + 'err'); store.put(PREFIX + 'err', { l: [[Math.floor(Date.now() / 1000), slug || '', String(g || '').slice(0, 24), t]].concat(o && Array.isArray(o.l) ? o.l : []).slice(0, 20) });
    const cut = !!pathSlug && document.readyState === 'loading' && !opened, early = cut || performance.now() < 5000;
    if (!early) errShow(false); else setTimeout(() => { if (!lostShow(cut)) errShow(true); }, cut ? 0 : 200);
  }

  function errFresh(early) {
    try { const sl = slug || pathSlug; if (sl) { resumeOf = null; store.del(PREFIX + sl + ':hold'); const x = early && KEPT[sl], pre = PREFIX + sl + ':'; if (x) for (const k of allKeys()) if (k.startsWith(pre) && x[0].test(k.slice(pre.length))) { const v = x[2] && store.get(k); if (v && x[2](v)) store.put(k, v); else keepBad(k, store.raw(k)); } } } catch (e) {   } location.reload();
  }

  function bareBoard() {
    const b = boardBox(); if (!b) return true; const r = b.getBoundingClientRect(); if (r.width < 40 || r.height < 40) return true;
    if (b.textContent.trim() || b.querySelector('svg, img, button, input')) return false; const cv = b.matches('canvas') ? b : b.querySelector('canvas'); if (!cv) return !b.children.length; if (!cv.width || !cv.height) return true;
    try { const t = document.createElement('canvas'); t.width = t.height = 16; const g = t.getContext('2d'); g.drawImage(cv, 0, 0, 16, 16); return !g.getImageData(0, 0, 16, 16).data.some((x, i) => i % 4 === 3 && x); } catch (e) { return false; }
  }


  if (HAS_DOM) { const on = () => { document.documentElement.dataset.on = '1'; }, go = () => { requestAnimationFrame(() => requestAnimationFrame(on)); setTimeout(on, 150); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); }
  function lostShow(cut) {
    const wrap = document.querySelector('.wrap'); if (!wrap || !pathSlug) return false; if (wrap.querySelector('.stdg-lost')) return true; if (!cut && !bareBoard()) return false;
    const held = kept(pathSlug), e = document.createElement('section'); e.className = 'stdg-lost'; e.setAttribute('role', 'alert'); e.innerHTML = '<h2>판을 펴지 못했다</h2><p></p><div class="controls"></div>';
    e.querySelector('p').textContent = (held ? '하던 판을 읽다가 멎었을 수 있다. 다시 열어도 그대로면 새 판으로 연다.' : '다시 열어도 그대로면 만든 사람에게 알린다.') + (store.ok ? ' 기록은 그대로 있다.' : '');
    const add = (t, on, cls) => { const b = document.createElement(typeof on === 'string' ? 'a' : 'button'); b.className = 'btn' + (cls || ''); b.textContent = t; if (typeof on === 'string') b.href = on; else { b.type = 'button'; b.onclick = on; } e.lastChild.appendChild(b); };
    add('다시 열기', () => location.reload(), ' primary'); if (held) add('새 판으로 열기', () => errFresh(true)); if (!SEE) add('이 판 알리기', () => tellOpen()); add('목록', '../../index.html');
    wrap.classList.add('lost'); wrap.appendChild(e); return true;
  }
  function errShow(early) {
    if (errEl || document.querySelector('.stdg-lost')) return; errEl = document.createElement('div'); errEl.className = 'stdg-err'; errEl.setAttribute('role', 'alert');
    const game = !!(slug || /\/games\/[a-z0-9-]+\//.test(location.pathname)), s = document.createElement('span'), add = (tag, text, on) => { const b = document.createElement(tag); b.textContent = text; if (tag === 'button') { b.type = 'button'; b.onclick = on; } else b.href = on; errEl.appendChild(b); return b; };
    s.textContent = '문제가 생겼다. ' + (store.ok ? '기록은 그대로 있다.' : ''); errEl.appendChild(s);
    add('button', game ? '새 판' : '다시 열기', () => errFresh(early));
    if (game) add('a', '목록', '../../index.html'); add('button', '✕', () => { errEl.remove(); errEl = null; }).setAttribute('aria-label', '닫기'); document.body.appendChild(errEl);
  }
  if (HAS_DOM) {
    const home = location.href.split('/').slice(0, 3).join('/');
    addEventListener('error', e => { if ((e.target && e.target !== window) || !String(e.filename || '').startsWith(home) || /ResizeObserver/.test(e.message)) return; errOn(e.message, e.filename, e.lineno); });
    addEventListener('unhandledrejection', e => { const r = e.reason; if (r instanceof Error && /^(Type|Reference|Range|Syntax)?Error$/.test(r.name) && !/fetch|network|load/i.test(r.message)) errOn(r.name + ': ' + r.message, (String(r.stack).match(/[\w-]+\/[\w.-]+\.(?:html|js)/) || [])[0]); });
  }
  function errList() { const o = store.get(PREFIX + 'err'); return (o && Array.isArray(o.l) ? o.l : []).map(x => ({ t: x[0] * 1000, slug: x[1], at: x[2], text: x[3] })); }
  function blank() { return { starts: 0, finishes: 0, wins: 0, days: [], best: null, recent: [], daily: {} }; }
  const save = data => store.put(PREFIX + slug, data);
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

  const REMADE = ['clue-rooms', 'domino-zones', 'crown-zones', 'slide-out', 'arrow-escape', 'five-lines', 'dot-chain', 'planet-merge', 'tower-stack', 'gap-flyer', 'pin-circle', 'ball-bricks', 'match3-rush', 'solo-capture', 'budget-merge', 'rule-dice', 'trap-fox', 'bubble-pick'];

  const LS = { keys: () => Object.keys(localStorage), raw: k => localStorage.getItem(k), set: (k, t) => localStorage.setItem(k, t), del: k => localStorage.removeItem(k) }, boxOf = o => ({ keys: () => Object.keys(o), raw: k => k in o ? o[k] : null, set: (k, t) => { o[k] = t; }, del: k => { delete o[k]; } });
  function remade(S) {
    const get1 = k => { try { return JSON.parse(S.raw(PREFIX + k)); } catch (e) { return null; } }, put1 = (k, v) => S.set(PREFIX + k, JSON.stringify(v)), is = s => REMADE.includes(s);
    try {
      if (!HAS_DOM || REPLAY || S.raw(PREFIX + 'remade') === '1') return;
      for (const k of S.keys()) if (REMADE.some(s => k.startsWith(PREFIX + s + ':'))) S.del(k);
      for (const s of REMADE) { const d = get1(s); if (!d || typeof d !== 'object') continue; for (const k of ['fbest', 'fdir', 'dir', 'unit', 'top', 'tdir', 'wb', 'mb', 'rv']) delete d[k]; d.best = null; d.recent = []; put1(s, d); }
      const lg = get1('log'); if (lg && Array.isArray(lg.a)) { for (const x of lg.a) if (Array.isArray(x) && is(x[1])) { x[2] = null; if (x.length > 5) x[5] = ''; if (x.length > 6) x[6] = ''; } put1('log', lg); }
      const gh = get1('ghost'); if (gh && typeof gh === 'object') { for (const k of Object.keys(gh)) if (is(k.split('|')[0])) delete gh[k]; put1('ghost', gh); }
      const rm = get1('rooms'); if (rm && typeof rm === 'object') { for (const k of Object.keys(rm)) if (rm[k] && is(rm[k].s)) delete rm[k]; put1('rooms', rm); }
      const se = get1('series'); if (se && typeof se === 'object') { for (const k of Object.keys(se)) if (se[k] && Array.isArray(se[k].c) && se[k].c.some(c => !decodeRoom(c))) delete se[k]; put1('series', se); }
      S.set(PREFIX + 'remade', '1');
    } catch (e) {   }
  }


  const VER = 2, STEPS = { 2: remade }, verOf = (v, rem) => +v || (rem === '1' ? 2 : 1), isGameKey = (k, t) => /^stdg:[a-z0-9-]+$/.test(k) && /"finishes":[1-9]/.test(t || '');

  function allKeys() { try { return Object.keys(localStorage).filter(k => k.startsWith('stdg') && !k.startsWith(BAD) && !k.startsWith(BACK)); } catch (e) { return []; } }
  function migrate() {
    if (REPLAY || !store.ok) return; const v = verOf(store.raw(PREFIX + 'v'), store.raw(PREFIX + 'remade')); if (v > VER) return;
    if (v < VER && allKeys().some(k => isGameKey(k, store.raw(k)))) { store.put(BACK + 'v' + VER, { t: Date.now(), o: Object.fromEntries(allKeys().map(k => [k, store.raw(k)])) }); }
    for (let n = v + 1; n <= VER; n++) STEPS[n](LS); if (store.raw(PREFIX + 'v') !== String(VER)) store.putRaw(PREFIX + 'v', String(VER));
  }
  const fmt = v => (typeof v === 'number' && isFinite(v)) ? (Number.isInteger(v) ? v.toLocaleString('ko-KR') : String(Math.round(v * 100) / 100)) : String(v);
  const better = (a, b, dir) => b === null || b === undefined || (dir === 'low' ? a < b : a > b);




  const ALPH = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1));
  const ROOM_GAMES = [
    [null],   ['quick-math', ['s']], ['number-hunt', ['4', '5', '6', '5r'], '5'], ['reaction'], ['memory-cards', ['4x4', '4x5', '6x6'], '4x4'], ['one-stroke'],
    [null, ['new', 'old']],   [null], [null], [null], [null],   [null],
    [null],   ['liar-baseball', ['lie', 'plain']], ['mix-pour', range(200, i => 'new-' + i).concat(range(100, i => 'old-' + i))],
    [null], ['pattern-iq'], ['light-bend', ['5', '6'], '5'], ['mobile-balance', ['1', '2', '3', '4', 'm'], 'm'],
    ['peg-jump', ['s', 'm', 'l'], 's'], ['hidden-ships', ['6', '7'], '6'], ['disc-move', ['3', '4', '5', 't3', 't4', 't5', 't6', 't7'], '4'], ['planet-merge'], ['tower-stack'], ['gap-flyer'], ['ball-bricks'], ['match3-rush'], ['budget-merge', ['5', '6', '7'], '6'], ['spot-diff'],
    ['light-order', ['60']], ['rule-switch'], ['firefly-watch', ['60']],
  ];

  const ROOM_MORE = [['block-count'], ['paper-holes'], ['n-back', ['1', '2', '3'], '1']];
  const ROOM_0 = ROOM_MORE.reduce((a, g) => a.concat([[g[0], null]], (g[1] || []).map(m => [g[0], m])), []), roomGame = sl => ROOM_GAMES.concat(ROOM_MORE).find(g => g[0] === sl);
  const SEEDS = 2097152;
  const DAY0 = Date.UTC(2026, 0, 1);
  const dayNum = day => { const [y, m, d] = day.split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - DAY0) / 864e5); };
  const dayStr = n => { const t = new Date(DAY0 + n * 864e5), p = x => String(x).padStart(2, '0'); return t.getUTCFullYear() + '-' + p(t.getUTCMonth() + 1) + '-' + p(t.getUTCDate()); };
  const check4 = (a, b, c, d) => hashStr(a + ':' + b + ':' + c + ':' + d) & 15;
  function encodeRoom(sl, mode, day, seed) {
    let gi = ROOM_GAMES.findIndex(g => g[0] === sl), mi; const md = mode === null || mode === undefined ? null : String(mode);
    if (gi < 0) { gi = 0; mi = ROOM_0.findIndex(x => x[0] === sl && x[1] === md) + 1; if (!mi) return null; }
    else { mi = md === null ? 0 : (ROOM_GAMES[gi][1] || []).indexOf(md) + 1; if (md !== null && mi === 0) return null; }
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
    const G = ROOM_GAMES[gi], ms = (G && G[1]) || [], at = gi === 0 ? ROOM_0[mi - 1] : G && G[0] && mi <= ms.length ? [G[0], mi ? ms[mi - 1] : null] : null;
    if (!at || check4(gi, mi, isDay, pay) !== ck) return null;
    return { slug: at[0], mode: at[1], day: isDay ? dayStr(pay) : null, seed: isDay ? null : pay, code: t.slice(0, 4) + '-' + t.slice(4) };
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

  function qrMake(text) {
    const bytes = [], s = unescape(encodeURIComponent(String(text))); for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i));
    const EC = [[7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28], [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26]];
    const NB = [[1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8], [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16]];
    const raw = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; } return Math.floor(r / 8); };
    const room = (v, l) => raw(v) - EC[l][v - 1] * NB[l][v - 1], need = v => 4 + (v < 10 ? 8 : 16) + bytes.length * 8;
    let ver = 0, lv = 0;
    for (let v = 1; v <= 20 && !ver; v++) if (need(v) <= room(v, 0) * 8) ver = v;
    if (!ver) return null;
    if (need(ver) <= room(ver, 1) * 8) lv = 1;

    const bits = [], put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(b => put(b, 8));
    const cap = room(ver, lv) * 8; put(0, Math.min(4, cap - bits.length)); put(0, (8 - bits.length % 8) % 8);
    for (let pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b, 0));

    const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; };
    const ec = EC[lv][ver - 1], nb = NB[lv][ver - 1], tot = raw(ver), nShort = nb - tot % nb, shortLen = Math.floor(tot / nb);
    const div = new Array(ec).fill(0); div[ec - 1] = 1;
    for (let i = 0, root = 1; i < ec; i++, root = mul(root, 2)) for (let j = 0; j < ec; j++) { div[j] = mul(div[j], root); if (j + 1 < ec) div[j] ^= div[j + 1]; }
    const blocks = [];
    for (let i = 0, k = 0; i < nb; i++) {
      const dat = cw.slice(k, k + shortLen - ec + (i < nShort ? 0 : 1)); k += dat.length;
      const rem = new Array(ec).fill(0);
      for (const b of dat) { const f = b ^ rem.shift(); rem.push(0); div.forEach((c, j) => { rem[j] ^= mul(c, f); }); }
      if (i < nShort) dat.push(0);
      blocks.push(dat.concat(rem));
    }
    const all = [];
    for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== shortLen - ec || j >= nShort) all.push(b[i]); });

    const n = ver * 4 + 17, m = new Uint8Array(n * n), fn = new Uint8Array(n * n);
    const setF = (x, y, d) => { if (x < 0 || y < 0 || x >= n || y >= n) return; m[y * n + x] = d ? 1 : 0; fn[y * n + x] = 1; };
    for (let i = 0; i < n; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
    for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); setF(cx + dx, cy + dy, d !== 2 && d !== 4); }
    const al = [];
    if (ver > 1) { const na = Math.floor(ver / 7) + 2, step = Math.ceil((n - 13) / (na * 2 - 2)) * 2; al.push(6); for (let p = n - 7; al.length < na; p -= step) al.splice(1, 0, p); }
    al.forEach((ax, i) => al.forEach((ay, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) setF(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }));
    const fmt = mask => {
      const d = ((lv ? 0 : 1) << 3) | mask; let rem = d; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const b = ((d << 10) | rem) ^ 0x5412, bit = i => (b >>> i) & 1;
      for (let i = 0; i <= 5; i++) setF(8, i, bit(i));
      setF(8, 7, bit(6)); setF(8, 8, bit(7)); setF(7, 8, bit(8));
      for (let i = 9; i < 15; i++) setF(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) setF(n - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) setF(8, n - 15 + i, bit(i));
      setF(8, n - 8, 1);
    };
    fmt(0);
    if (ver >= 7) { let rem = ver; for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25); const b = (ver << 12) | rem; for (let i = 0; i < 18; i++) { const a = n - 11 + i % 3, c = Math.floor(i / 3), d = (b >>> i) & 1; setF(a, c, d); setF(c, a, d); } }

    let k = 0;
    for (let right = n - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let v = 0; v < n; v++) for (let j = 0; j < 2; j++) {
        const x = right - j, y = ((right + 1) & 2) === 0 ? n - 1 - v : v;
        if (!fn[y * n + x] && k < all.length * 8) { m[y * n + x] = (all[k >>> 3] >>> (7 - (k & 7))) & 1; k++; }
      }
    }

    const MASK = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
    const flip = k2 => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fn[y * n + x] && MASK[k2](x, y)) m[y * n + x] ^= 1; };
    const score = () => {
      let p = 0, dark = 0;
      const line = get => {
        for (let a = 0; a < n; a++) {
          let run = 1, h = 0;
          for (let b = 0; b < n; b++) {
            const c = get(a, b);
            if (b && c === get(a, b - 1)) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1;
            h = ((h << 1) | c) & 0x7FF;
            if (b >= 10 && (h === 0x5D0 || h === 0x05D)) p += 40;
          }
        }
      };
      line((y, x) => m[y * n + x]); line((x, y) => m[y * n + x]);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const c = m[y * n + x]; dark += c;
        if (x + 1 < n && y + 1 < n && c === m[y * n + x + 1] && c === m[(y + 1) * n + x] && c === m[(y + 1) * n + x + 1]) p += 3;
      }
      return p + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
    };
    let best = 0, bestP = Infinity;
    for (let k2 = 0; k2 < 8; k2++) { flip(k2); fmt(k2); const p = score(); if (p < bestP) { bestP = p; best = k2; } flip(k2); }
    flip(best); fmt(best);
    return { n, ver, lv, mask: best, at: (x, y) => x >= 0 && y >= 0 && x < n && y < n && m[y * n + x] === 1 };
  }

  function qrCanvas(text, px) {
    const q = HAS_DOM ? qrMake(text) : null; if (!q || q.n > 81) return null;
    const c = document.createElement('canvas'), dpr = Math.min(3, window.devicePixelRatio || 1), sc = Math.max(2, Math.floor(px * dpr / (q.n + 8)));
    c.width = c.height = (q.n + 8) * sc; c.className = 'stdg-qr'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'QR 코드'); c.style.width = Math.round(c.width / dpr) + 'px';
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#000';
    for (let y = 0; y < q.n; y++) for (let x = 0; x < q.n; x++) if (q.at(x, y)) g.fillRect((x + 4) * sc, (y + 4) * sc, sc, sc);
    return c;
  }

  let newKeyAt = 0, keyFullAt = 0;
  let playing = false, touched = false, begun = false, begunBy = null, askBypass = false, boardAt = 0;
  const GIFT0 = '2026-12-25';
  function openGet() {
    let o = store.get(PREFIX + 'open');
    if (!o) {
      let played = 0; eachGame(v => { if (v.finishes > 0) played++; });
      o = { picked: [], keys: played || (UI2 && store.ok) ? 1 : 0, all: false };
    }
    o.picked = o.picked || []; o.like = o.like || {}; o.keys = Math.max(0, Math.min(3, o.keys || 0));
    o.wish = Array.isArray(o.wish) ? o.wish.filter(x => typeof x === 'string' && !o.picked.includes(x)).slice(0, 5) : [];  
    if (window.STDG_GAMES) {
      const gone = o.picked.filter(s => !STDG_GAMES.some(g => g.slug === s));
      if (gone.length) { o.picked = o.picked.filter(s => !gone.includes(s)); o.keys = Math.min(3, o.keys + gone.length); openPut(o); }
    }
    return o;
  }
  function openPut(o) { store.put(PREFIX + 'open', o); }
  function rooms() { return store.get(PREFIX + 'rooms') || {}; }
  function roomGet(code) { return rooms()[code] || null; }
  function roomPut(code, o) {
    const all = rooms(), x = all[code] = Object.assign({}, all[code] || {}, o, { t: Date.now() });
    if (x.nm) {
      const to = n => hasOwn(x.nm, n) ? x.nm[n] : n, d = x.d === 'low' ? 'low' : 'high'; x.rows = mergeRows([], (x.rows || []).map(r => [to(r[0]), r[1]]), d); if (x.me) x.me = to(x.me); if (x.to) x.to = to(x.to);
      if (x.gh) { const g = {}; for (const [k, v] of Object.entries(x.gh)) { const n = to(k); if (!hasOwn(g, n) || (Array.isArray(v) && better(v[0], g[n][0], d))) g[n] = v; } x.gh = g; }
    }
    const keys = Object.keys(all).sort((x, y) => all[y].t - all[x].t); for (const k of keys.slice(40)) delete all[k];
    store.put(PREFIX + 'rooms', all);
    friendSync(code, all[code]);
    return all[code];
  }

  function roomAka(code, old, to, sl) {
    const room = roomGet(code), was = (room && room.nm) || {}; if (!(room || sl) || !to || (!hasOwn(was, to) && (!old || old === to))) return;
    const nm = Object.assign({}, was); delete nm[to]; if (old && old !== to) { for (const k of Object.keys(nm)) if (nm[k] === old) nm[k] = to; nm[old] = to; }
    roomPut(code, Object.assign(room ? {} : { s: sl, rows: [] }, { nm }));
  }
  function nickNow() { try { return localStorage.getItem(PREFIX + 'nick') || ''; } catch (e) { return ''; } }

  const FACES = [['🦊', '여우'], ['🐇', '토끼'], ['🐱', '고양이'], ['🐢', '거북'], ['🐻', '곰'], ['🦆', '오리']];
  const SWEAR = /[시씨]발|씨팔|병신|개새|새끼|지랄|좆|엠창|느금|니미|창녀|섹스|자지|보지$|fuck|shit|bitch|cunt|nigg|fagg|dick$|porn|sex$/i;
  function nickBad(n) { const s = cleanName(n), L = [...s].length; return !s ? '' : L < 2 || L > 8 ? '이름은 2~8자로 적는다.' : !/^[가-힣A-Za-z0-9 ]+$/.test(s) ? '한글, 영문, 숫자로만 적는다.' : SWEAR.test(s.replace(/ /g, '')) ? '그 이름은 쓸 수 없다. 다른 이름을 적는다.' : ''; }
  function nickPut(n) {
    n = cleanName(n); if (!n || n === nickNow()) return nickNow(); if (!UI2) { store.putRaw(PREFIX + 'nick', n); return nickNow(); }
    const bad = nickBad(n); if (bad) { STDG.toast(bad); return nickNow(); }
    const all = rooms(), old = {}; for (const c of Object.keys(all)) old[c] = meIn(all[c]);
    { const k = faceAt(nickNow() || anonPeek(), myBadge()), w = wkGet(); if (k >= 0 && !Number.isInteger(w.fc)) { w.fc = k; wkPut(w); } } store.putRaw(PREFIX + 'nick', n);
    for (const [c, was] of Object.entries(old)) {
      const x = all[c], L = x.rows || [], to = L.some(r => r[0] === n) && was !== n ? was : n, on = k => k === was ? to : k; if (!was || (!x.me && !L.some(r => r[0] === was))) continue; x.me = to; if (to === was) continue;
      x.rows = L.map(r => [on(r[0]), r[1]]); if (isPlain(x.gh)) x.gh = Object.fromEntries(Object.entries(x.gh).map(([k, v]) => [on(k), v])); const nm = Object.fromEntries(Object.entries(x.nm || {}).map(([k, v]) => [k, on(v)])); delete nm[to]; nm[was] = to; x.nm = nm;
    }
    store.put(PREFIX + 'rooms', all); return nickNow();
  }

  const faceAt = (name, b) => { const c = b ? badge(b).c : -1; return c >= 0 ? c : FACES.findIndex(x => String(name).startsWith(x[1] + ' ')); };
  function faceEl(name, b) { const k = faceAt(name, b), e = mk('span', 'stdg-face ' + (k < 0 ? 'c' + [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 5 : 'pic'), k < 0 ? [...name][0] : FACES[k][0]); e.setAttribute('aria-hidden', 'true'); if (k >= 0) dress(e); return e; }
  const myName0 = () => nickNow() || anonName();

  function nameForm(done) {
    const d = mk('form', 'stdg-nf'), i = mk('input', 'stdg-nick'), b = mk('button', 'btn', '정하기'), p = mk('p', 'stdg-nt', '진짜 이름, 학교, 전화번호는 적지 않는다.'); p.setAttribute('role', 'status');
    i.maxLength = 8; i.value = nickNow(); i.placeholder = '2~8자'; i.autocomplete = 'off'; i.setAttribute('aria-label', '새 이름. 2~8자'); d.append(i, b, p);
    d.onsubmit = e => { e.preventDefault(); const n = cleanName(i.value), bad = n ? nickBad(n) : '이름은 2~8자로 적는다.'; if (bad && (!n || n !== nickNow())) { p.textContent = bad; p.classList.add('on'); i.focus(); return; } done(nickPut(n)); }; return d;
  }

  function anonName() { try { let a = localStorage.getItem(PREFIX + 'anon'); if (!a) { a = (UI2 ? FACES[Math.floor(luck() * 6)][1] : '친구') + ' ' + (100 + Math.floor(luck() * 900)); localStorage.setItem(PREFIX + 'anon', a); } return a; } catch (e) { return '친구 ' + (100 + Math.floor(luck() * 900)); } }

  


  const SET_KEY = 'stdg-set';
  function setGet() { let s = store.get(SET_KEY); return Object.assign({ sound: 0, buzz: 1, rank: 1, ghost: 1, calm: 0 }, s || {}); }
  function setPut(k, v) { const s = setGet(); s[k] = v; store.put(SET_KEY, s); if (HAS_DOM) try { window.dispatchEvent(new CustomEvent('stdg-settings', { detail: s })); } catch (e) {   } }
  const lessMotion = () => !HAS_DOM || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  let actx = null;

  const NOTES = {
    tap: [[880, .03, 'triangle', .03]],
    back: [[520, .04, 'triangle', .02]],
    ok: [[660, .08, 'sine', .08], [990, .12, 'sine', .07, .06]],
    bad: [[220, .12, 'square', .025], [175, .16, 'square', .025, .09]],
    pop: [[520, .05, 'triangle', .06], [780, .07, 'triangle', .05, .04]],
    win: [[523, .12, 'triangle', .07], [659, .12, 'triangle', .07, .1], [784, .12, 'triangle', .07, .2], [1047, .32, 'triangle', .08, .3]],
    best: [[784, .1, 'triangle', .07], [988, .1, 'triangle', .07, .09], [1175, .1, 'triangle', .07, .18], [1568, .36, 'sine', .07, .27], [2093, .28, 'sine', .04, .42]],
    stamp: [[1319, .2, 'sine', .06], [1760, .34, 'sine', .05, .08]],
  };
  function sfx(name, force) {
    if ((!setGet().sound && !force) || !NOTES[name] || !HAS_DOM) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const t0 = actx.currentTime + .01;
      for (const [f, dur, type, vol, at] of (window.STDG_MOOD && STDG_MOOD.notes[name]) || NOTES[name]) {
        const o = actx.createOscillator(), g = actx.createGain(), t = t0 + (at || 0);
        o.type = type; o.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + dur + .03);
      }
    } catch (e) {   }
  }

  function unlock() { if (!setGet().sound || !HAS_DOM) return; try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) {   } }
  const BUZZ = { ok: 10, bad: [30, 40, 30], win: [20, 40, 40], best: [30, 40, 30, 40, 70], stamp: [15, 30, 15], pop: 8 };
  function buzz(name) { try { if (setGet().buzz && BUZZ[name] && navigator.vibrate && !(navigator.userActivation && !navigator.userActivation.hasBeenActive)) navigator.vibrate(BUZZ[name]); } catch (e) {   } }


  function anim(el, cls) {
    if (!el || !el.classList || lessMotion()) return;
    const w = el.getBoundingClientRect ? el.getBoundingClientRect().width : 0, wide = HAS_DOM && w > innerWidth * .6;
    el.classList.toggle('stdg-wide', wide);
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls, 'stdg-wide'), 650);
  }


  function floatText(el, text, o) {
    if (!HAS_DOM || !el || lessMotion()) return;
    o = typeof o === 'object' && o ? o : { bad: o === true || o === 'bad', info: o === 'info' }; const bad = o.bad;

    const b = el.getBoundingClientRect ? el.getBoundingClientRect() : { left: +el.x || 0, top: +el.y || 0, width: 0, height: 0 }, s = document.createElement('span');
    s.className = 'stdg-float' + (bad ? ' bad' : o.info ? ' info' : '') + (o.small ? ' small' : ''); s.textContent = text; s.setAttribute('aria-hidden', 'true');
    s.style.top = Math.round(b.top + Math.min(b.height / 2, 40)) + 'px'; s.style.left = '0px';
    document.body.appendChild(s);
    const half = s.offsetWidth / 2, x = Math.max(6 + half, Math.min(innerWidth - 6 - half, b.left + b.width / 2));
    s.style.left = Math.round(x) + 'px'; setTimeout(() => s.remove(), 900);
  }

  function party(n) {
    if (!HAS_DOM || lessMotion() || !document.body || (window.STDG_MOOD && pathSlug)) return;
    const c = document.createElement('canvas'), W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
    c.className = 'stdg-party'; c.setAttribute('aria-hidden', 'true'); c.width = W * dpr; c.height = H * dpr; document.body.appendChild(c);
    const g = c.getContext('2d'); if (!g) { c.remove(); return; } g.scale(dpr, dpr);

    const wint = isWinter(), mon = new Date().getMonth(), se = wint || mon === 11 || mon < 2 ? 3 : mon < 5 ? 4 : mon < 8 ? 5 : 6, own = { 3: ['#5aa0e6', '#7fb8f0', '#3d8bd9'], 4: ['#f3a6bf', '#ea7fa2', '#f7c4d3'], 5: ['#f2b600', '#ffd24a', '#e59b00'], 6: ['#d9622b', '#e08a1e', '#b8452a'] }[se];
    const cols = wint ? ['#e5484d', '#1f9d55', '#f2b600', '#e5484d', '#1f9d55', '#f2b600', '#d6409f', '#12a5b5'] : ['#e5484d', '#2f6fde', '#1f9d55', '#f2b600', '#8e4ec6', '#f76b15', '#12a5b5', '#d6409f'], P = [];
    n = n || 70;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (luck() - .5) * 1.9, v = 7 + luck() * 8, mine = i % 2 === 0;
      P.push({ x: W / 2 + (luck() - .5) * 60, y: H * .42, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: luck() * 6.3, vr: (luck() - .5) * .35, w: mine ? 12 + luck() * 6 : 6 + luck() * 5, h: 9 + luck() * 6, c: mine ? own[i / 2 % 3] : cols[i % 8], s: mine ? se : i % 3 });
    }
    const t0 = performance.now(), LIFE = 1700;
    const step = now => {
      const t = now - t0; g.clearRect(0, 0, W, H); g.globalAlpha = Math.max(0, 1 - Math.max(0, t - LIFE * .55) / (LIFE * .45));
      for (const p of P) {
        p.vy += .32; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c;
        if (p.s === 0) g.fillRect(-p.w / 2, -p.h / 4, p.w, p.h / 2);
        else if (p.s === 1) { g.beginPath(); g.arc(0, 0, p.w / 2.4, 0, 6.3); g.fill(); }
        else if (p.s === 2) { g.beginPath(); g.moveTo(0, -p.h / 2.4); g.lineTo(p.w / 2, p.h / 3); g.lineTo(-p.w / 2, p.h / 3); g.closePath(); g.fill(); }
        else if (p.s === 4) { const q = p.w / 2; g.beginPath(); g.moveTo(0, q); g.bezierCurveTo(-q * 1.2, q * .2, -q * .8, -q, -q * .16, -q * .86); g.lineTo(0, -q * .56); g.lineTo(q * .16, -q * .86); g.bezierCurveTo(q * .8, -q, q * 1.2, q * .2, 0, q); g.fill(); }
        else if (p.s === 5) { g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, q = p.w / (k % 2 ? 4.6 : 2); g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.fill(); }
        else if (p.s === 6) { const q = p.w / 1.7; g.beginPath(); g.moveTo(0, -q); g.quadraticCurveTo(q * .85, 0, 0, q); g.quadraticCurveTo(-q * .85, 0, 0, -q); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, -q * .7); g.lineTo(0, q * 1.25); g.stroke(); }
        else { g.strokeStyle = p.c; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k < 3; k++) { const q = k * Math.PI / 3, dx = Math.cos(q) * p.w / 2, dy = Math.sin(q) * p.w / 2; g.moveTo(-dx, -dy); g.lineTo(dx, dy); } g.stroke(); }
        g.restore();
      }
      if (t < LIFE) requestAnimationFrame(step); else c.remove();
    };
    requestAnimationFrame(step);
  }


  let lastPt = null, dealAt = 0;

  function boardBox() {
    const wrap = HAS_DOM && document.querySelector('.wrap'), F = FRAME[pathSlug]; if (!wrap) return null;
    const own = F && F.board && wrap.querySelector(F.board); if (own) return own;
    let b = null, most = 0; for (const c of wrap.children) { if (c.matches('.topbar, .rule, .hud, .controls, .opts, .pick, .bar, .help, .dock, .dpad, .padrow, .stdg-sp, .stdg-near, .stdg-orig, .stdg-lost, p, details')) continue; const r = c.getBoundingClientRect(), a = r.width * r.height; if (a > most) { most = a; b = c; } }
    return b;
  }
  function wave(n) {
    if (!HAS_DOM || lessMotion()) return; const b = boardBox(); if (!b) return;
    const r = b.getBoundingClientRect(), l = Math.max(0, r.left), t = Math.max(0, r.top), w = Math.min(innerWidth, r.right) - l, h = Math.min(innerHeight, r.bottom) - t; if (w < 40 || h < 40) return;
    const p = lastPt && lastPt[0] >= l && lastPt[0] <= l + w && lastPt[1] >= t && lastPt[1] <= t + h ? lastPt : [l + w / 2, t + h / 2], R = Math.hypot(Math.max(p[0] - l, l + w - p[0]), Math.max(p[1] - t, t + h - p[1])) * 1.2;
    const e = document.createElement('div'); e.className = 'stdg-wave'; e.setAttribute('aria-hidden', 'true'); e.style.cssText = 'left:' + l + 'px;top:' + t + 'px;width:' + w + 'px;height:' + h + 'px';
    for (let i = 0; i < (n || 1); i++) { const c = document.createElement('i'); c.style.cssText = 'left:' + (p[0] - l - R) + 'px;top:' + (p[1] - t - R) + 'px;width:' + 2 * R + 'px;height:' + 2 * R + 'px;animation-delay:' + i * .17 + 's'; e.appendChild(c); }
    document.body.appendChild(e); setTimeout(() => e.remove(), 900 + (n || 1) * 170);
  }

  function deal() {
    if (!HAS_DOM || lessMotion() || performance.now() < 1500 || Date.now() - boardAt < 600 || Date.now() - dealAt < 500) return; dealAt = Date.now();
    requestAnimationFrame(() => { const b = boardBox(); if (!b) return; b.classList.remove('stdg-deal'); void b.offsetWidth; b.classList.add('stdg-deal'); setTimeout(() => b.classList.remove('stdg-deal'), 420); });
  }


  const SEOL = ['2027-02-06', '2027-02-07', '2027-02-08', '2027-02-09', '2028-01-26', '2028-01-27', '2028-01-28'];
  function season(d) {
    d = d || new Date(); const m = d.getMonth() + 1, dd = d.getDate();
    if (m === 12 && (dd === 24 || dd === 25)) return 'xmas';
    if (m === 12 && dd === 31) return 'eve';
    if (m === 1 && dd === 1) return 'ny';
    if (SEOL.includes(dayKey(d))) return 'seol';
    return (m === 12 && dd >= 20) || (m === 1 && dd <= 3) ? 'winter' : '';
  }
  const isWinter = d => { const s = season(d); return !!s && s !== 'seol'; };

  function snow(ms) {
    if (!HAS_DOM || lessMotion() || !document.body) return;
    const c = document.createElement('canvas'), hd = two() && document.querySelector('body > header'), W = innerWidth, H = hd ? hd.offsetHeight : innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
    c.className = 'stdg-party stdg-snow'; c.setAttribute('aria-hidden', 'true'); c.width = W * dpr; c.height = H * dpr; if (hd) c.style.cssText = 'position:absolute;height:100%;z-index:0'; (hd || document.body).appendChild(c);
    const g = c.getContext('2d'); if (!g) { c.remove(); return; } g.scale(dpr, dpr);
    const dark = !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches), col = dark || hd ? 'rgba(248,251,255,.92)' : 'rgba(110,165,225,.75)';
    const P = Array.from({ length: Math.round(W / 8) }, () => ({ x: luck() * W, y: -10 - luck() * H * .9, v: .5 + luck() * 1.1, r: 1.6 + luck() * 3.4, ph: luck() * 6.3 }));
    const t0 = performance.now(), LIFE = ms || 6000;
    const step = now => {
      const t = now - t0; g.clearRect(0, 0, W, H); g.globalAlpha = Math.max(0, Math.min(1, t / 500, (LIFE - t) / 1200)); g.fillStyle = col;
      for (const p of P) { p.y += p.v * (1 + p.r / 5); p.x += Math.sin(t / 800 + p.ph) * .4; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill(); }
      if (t < LIFE) requestAnimationFrame(step); else c.remove();
    };
    requestAnimationFrame(step);
  }


  function notePlace() {
    if (!stampEl) return;
    const put = (cls, k, v) => { stampEl.classList.remove('low', 'bar', 'slim', 'tight'); if (cls) stampEl.classList.add(cls); stampEl.style.top = stampEl.style.bottom = stampEl.style.minHeight = ''; if (k) stampEl.style[k] = Math.round(v) + 'px'; };
    const card = overlayEl && overlayEl.classList.contains('show') && overlayEl.querySelector('.card');
    if (!card) {
      put(pathSlug ? 'bar' : 'low'); const tb = pathSlug && document.querySelector('.topbar'); if (!tb) return;
      const h = Math.round(tb.getBoundingClientRect().bottom); if (h < 40) return;
      if (stampEl.offsetHeight > h) stampEl.classList.add('tight'); stampEl.style.minHeight = h + 'px'; return;
    }
    put(''); const h = stampEl.offsetHeight, r = card.getBoundingClientRect(), up = r.top, dn = innerHeight - r.bottom;
    if (up >= h + 8) put('', 'top', (up - h) / 2); else if (dn >= h + 8) put('low', 'bottom', (dn - h) / 2); else put('slim', 'top', Math.max(0, (up - 26) / 2));
  }

  function noteClear() {
    for (let i = noteQ.length - 1; i >= 0; i--) if (!noteQ[i][3]) noteQ.splice(i, 1);
    if (stampEl && stampEl.classList.contains('show') && stampEl.classList.contains('soft')) { clearTimeout(stampTimer); stampEl.classList.remove('show'); noteBusy = 0; setTimeout(() => { if (Date.now() < noteBusy) return; const n = noteQ.shift(); if (n) topNote.apply(null, n); }, 300); }
  }

  let stampEl = null, stampTimer = 0, noteBusy = 0; const noteQ = [];
  function topNote(ic, title, sub, loud, ms) {
    if (!HAS_DOM || !document.body || REPLAY) return;
    if (two() && resWait()) { if (noteHold.length < 4) noteHold.push([ic, title, sub, loud, ms]); return; }
    if (Date.now() < noteBusy) { if (noteQ.length < 3) noteQ.push([ic, title, sub, loud, ms]); return; }
    noteBusy = Date.now() + (ms || 3600) + 300;
    if (!stampEl) { stampEl = document.createElement('div'); stampEl.className = 'stdg-stampnote'; stampEl.setAttribute('role', 'status'); stampEl.setAttribute('aria-live', 'polite'); document.body.appendChild(stampEl); }
    stampEl.innerHTML = '<span class="ic" aria-hidden="true"></span><span class="tx"><b></b><small></small></span>';
    stampEl.querySelector('.ic').textContent = ic; stampEl.querySelector('b').textContent = title;
    const sm = stampEl.querySelector('small'); if (sub) sm.textContent = sub; else sm.remove();
    stampEl.classList.toggle('soft', !loud); dress(stampEl); stampEl.classList.remove('show'); notePlace();
    stampEl.classList.remove('show'); void stampEl.offsetWidth; stampEl.classList.add('show');
    if (loud) { sfx('stamp'); buzz('stamp'); }
    clearTimeout(stampTimer); stampTimer = setTimeout(() => { stampEl.classList.remove('show'); setTimeout(() => { noteBusy = 0; const n = noteQ.shift(); if (n) topNote.apply(null, n); }, 280); }, ms || 3600);
  }

  const two = () => HAS_DOM && document.documentElement.dataset.ui === '2'; let noteHold = [], resAt = 0;
  const resWait = () => (overlayEl && overlayEl.classList.contains('show') && overlayEl.classList.contains('res2')) || Date.now() - resAt < 3000;
  function noteFlush() { if (resWait() || !noteHold.length) return; const L = noteHold; noteHold = []; L.forEach(n => topNote.apply(null, n)); }
  if (HAS_DOM && !SEE) {
    addEventListener('pagehide', () => { if (noteHold.length) try { sessionStorage.setItem('stdg-notes', JSON.stringify(noteHold)); noteHold = []; } catch (e) {   } });
    addEventListener('load', () => { const L = notesTake(); if (L.length) setTimeout(() => L.forEach(n => topNote.apply(null, n)), 900); });
  }

  function notesTake() { let L = null; try { L = JSON.parse(sessionStorage.getItem('stdg-notes')); sessionStorage.removeItem('stdg-notes'); } catch (e) {   } return Array.isArray(L) ? L : []; }

  const BIG = {
    s7: '일주일 내내 왔다. 이쯤이면 버릇이다.',
    s30: '한 달 내내 왔다. 이걸 해내는 사람이 있다.',
    f100: '벌써 백 판이다. 첫 판이 뭐였는지 기억나나?',
    f300: '삼백 판째다. 이쯤 되면 단골이다.',
    g30: '게임 서른 가지를 해 봤다. 안 가리고 다 하는 편이다.',
    g50: '게임 쉰 가지를 해 봤다. 절반을 넘겼다.',
    d3x7: '오늘의 세 판을 다 한 날이 일곱 번째다.',
    b10: '최고 기록을 열 번 갈아 치웠다.',
    xmas: '메리 크리스마스! 성탄에도 한 판 했다.',
    eve: '올해 마지막 날까지 한 판. 올해도 고마웠다.',
    ny: '새해 첫 판을 끝냈다. 올해도 잘 부탁한다.',
    seol: '설날에도 한 판 했다. 새해 복 많이!',
  };
  function scene(id, o) {
    const x = o || STAMPS.find(y => y[0] === id), pc = o ? id : UI2 && { s7: 'day7', s30: 'day30' }[id]; if (!HAS_DOM || !x || !document.body) return false;
    const f = funStats(), el = document.createElement('div');
    el.className = 'stdg-scene'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'stdgSceneT');
    el.innerHTML = '<div class="box"><div class="ic" aria-hidden="true"></div><p class="kick">' + (o ? x[4] : x[4] ? '숨은 도장' : '큰 도장') + '</p><h2 id="stdgSceneT"></h2><p class="msg"></p><p class="st"></p><button class="btn primary" type="button">계속하기</button></div>';
    const ic = el.querySelector('.ic'); ic.textContent = x[1]; if (pc) { const im = new Image(); im.alt = ''; im.onload = () => ic.replaceChildren(im); im.src = 'shared/cast/card_' + pc + '.webp'; ic.className = 'ic pc'; } el.querySelector('h2').textContent = x[2]; el.querySelector('.msg').textContent = BIG[id] || x[3];
    el.querySelector('.st').textContent = '지금까지 ' + fmt(f.fin) + '판 · 해 본 게임 ' + f.games + '개 · 도장 ' + Object.keys(stampGet().got).length + '개';
    const btn = el.querySelector('button'), prev = document.activeElement;
    const key = e => { if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.key === 'Tab') { e.preventDefault(); btn.focus(); } };
    const close = () => { document.removeEventListener('keydown', key, true); el.classList.remove('show'); setTimeout(() => el.remove(), 260); if (prev && prev.focus) try { prev.focus({ preventScroll: true }); } catch (e) {   } };
    btn.onclick = close; el.addEventListener('click', e => { if (e.target === el) close(); });
    document.addEventListener('keydown', key, true); document.body.appendChild(el);
    requestAnimationFrame(() => { el.classList.add('show'); try { btn.focus({ preventScroll: true }); } catch (e) {   } });
    setTimeout(() => { sfx('best'); buzz('best'); party(140); }, 280);
    return true;
  }
  function scenePending() {
    const s = stampGet(), q = s.scene.filter(id => BIG[id]); if (!q.length) return false;
    s.scene = []; stampPut(s); return scene(q[q.length - 1]);
  }

  function welcome() {
    const T = today(), st = streakInfo(), byDay = {};
    eachGame(v => { for (const x of v.recent || []) if (x && typeof x.t === 'string') byDay[x.t] = (byDay[x.t] || 0) + 1; });
    if (byDay[T]) return null;
    const past = Object.keys(byDay).filter(d => d < T).sort(); if (!past.length) return null;
    const last = past[past.length - 1], gap = dayNum(T) - dayNum(last), n = byDay[last];
    const next = st.n && !st.today ? ' 오늘의 게임까지 하면 연속 ' + (st.n + 1) + '일째다.' : '';
    if (gap <= 1) return ['👋', '다시 왔다!', '어제 ' + n + '판 끝냈다.' + next];
    if (gap < 7) return ['👋', gap + '일 만이다. 어서 와!', mdTxt(last) + '에 ' + n + '판 끝냈다.' + (next || ' 오늘 세 판도 새로 나왔다.')];
    return ['🌱', '오랜만이다!', '마지막으로 한 날은 ' + mdTxt(last) + '이다. 짧은 판으로 슬슬 시작하면 된다.'];
  }
  const GREET = {
    xmas: ['🎄', '즐거운 성탄이다!', '오늘 한 판 끝내면 숨은 도장이 나온다.'],
    eve: ['🔔', '한 해의 마지막 날이다', '맨 위 🏅 단추에서 올해 기록을 한 번에 볼 수 있다.'],
    ny: ['🌄', '새해 첫날이다!', '올해 첫 판을 끝내면 숨은 도장이 나온다.'],
    seol: ['🧧', '설날이다', '오늘 한 판 끝내면 숨은 도장이 나온다.'],
  };


  function hiLine() {
    const f = season(); if (!funStats().fin) return ''; const w = welcome();
    if (f && GREET[f]) { if (f === 'eve') return '올해의 마지막 날'; if (!stampGet().got[f]) return { xmas: '성탄', ny: '새해 첫날', seol: '설날' }[f] + ', 한 판 끝내면 숨은 도장'; }
    return w && w[0] === '👋' && /^\d+일 만이다/.test(w[1]) ? w[1].split('.')[0] : w && w[0] === '🌱' ? '오랜만이다' : '';
  }
  function sceneWait() { const q = stampGet().scene.filter(id => BIG[id]); return q.length ? STAMPS.find(y => y[0] === q[q.length - 1]) : null; }
  function hello(delay) {
    if (!HAS_DOM) return '';
    if (two()) { const h2 = store.get('stdg-hi'); store.put('stdg-hi', { day: today() }); if (isWinter() && !(h2 && h2.day === today())) setTimeout(() => snow(7000), 300); return 'line'; }
    if (scenePending()) return 'scene';
    let h = store.get('stdg-hi');
    const T = today(), fin = funStats().fin, seen = h && h.day === T; if (seen && !(h.s && fin)) return '';
    store.put('stdg-hi', fin ? { day: T } : { day: T, s: 1 });
    if (isWinter() && !seen) setTimeout(() => snow(7000), 300);
    if (!fin) return '';  
    const sn = season(), g0 = GREET[sn], g = g0 && sn !== 'eve' && stampGet().got[sn] ? [g0[0], g0[1], '오늘도 한 판 하고 가자.'] : g0, w = welcome(),   say = g || w; if (!say) return '';
    setTimeout(() => topNote(say[0], say[1], g && w ? w[2].split('. ')[0].replace(/\.$/, '') + '. ' + g[2] : say[2], false, 5200), delay || 700);
    return g ? 'season' : 'welcome';
  }

  let wake = null, wakeT = 0, wakeAsk = false;
  function wakeOn() {
    if (!HAS_DOM || !navigator.wakeLock || document.hidden) return;
    clearTimeout(wakeT); wakeT = setTimeout(wakeOff, 180000);
    if (wake || wakeAsk) return; wakeAsk = true;
    navigator.wakeLock.request('screen').then(l => { wakeAsk = false; if (!playing) { l.release().catch(() => {}); return; } wake = l; l.addEventListener('release', () => { if (wake === l) wake = null; }); }).catch(() => { wakeAsk = false; });
  }
  function wakeOff() { clearTimeout(wakeT); const l = wake; wake = null; if (l) l.release().catch(() => {}); }

  const quietPersist = () => HAS_DOM && !/firefox|fxios/i.test(navigator.userAgent || '');
  async function keepAsk() { try { if (navigator.storage && navigator.storage.persist) return await navigator.storage.persist(); } catch (e) {   } return false; }
  async function keepState() { try { if (navigator.storage && navigator.storage.persisted) return await navigator.storage.persisted(); } catch (e) {   } return null; }


  const NOTGAME = new Set(['log', 'rep', 'ghost', 'rooms', 'series', 'friends', 'open', 'stamps', 'rank', 'journey', 'gift', 'peers', 'week'].map(k => PREFIX + k));
  function eachGame(fn) {
    try { for (const k of Object.keys(localStorage)) if (k.startsWith(PREFIX) && !NOTGAME.has(k) && !k.startsWith(BAD) && !k.startsWith(BACK)) { let v = null; try { v = JSON.parse(localStorage.getItem(k)); } catch (e) {   } if (v && typeof v === 'object' && typeof v.finishes === 'number') fn(v, k.slice(PREFIX.length)); } } catch (e) {   }
  }
  const dayKey = d => { const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };

  function dailyCount() { const m = {}; eachGame(v => { for (const d of Object.keys(v.daily || {})) m[d] = (m[d] || 0) + 1; }); return m; }

  function streakInfo(m) {
    m = m || dailyCount();
    const T = today(), d = new Date(); d.setHours(12, 0, 0, 0);
    const todayDone = !!m[T]; if (!todayDone) d.setDate(d.getDate() - 1);
    const week = x => { const y = new Date(x); y.setDate(y.getDate() - ((y.getDay() + 6) % 7)); return dayKey(y); };
    let n = 0, rest = 0, lastRest = false; const used = new Set();
    for (let i = 0; i < 800; i++) {
      const k = dayKey(d);
      if (m[k]) { n++; lastRest = false; }
      else if (!lastRest && !used.has(week(d))) { used.add(week(d)); rest++; lastRest = true; }
      else break;
      d.setDate(d.getDate() - 1);
    }
    if (lastRest) rest--;
    if (!n) rest = 0;
    const restNow = !todayDone && n > 0 && !m[dayKey(new Date(Date.now() - 864e5))];
    return { n, rest, today: todayDone, restNow };
  }


  function longestStreak(m) {
    m = m || dailyCount(); let best = 0;
    const week = x => { const y = new Date(x); y.setDate(y.getDate() - ((y.getDay() + 6) % 7)); return dayKey(y); };
    for (const k of Object.keys(m)) {
      const d = new Date(k + 'T12:00:00'); let n = 0, lastRest = false; const used = new Set();
      for (let i = 0; i < 800; i++) { const kk = dayKey(d); if (m[kk]) { n++; lastRest = false; } else if (!lastRest && !used.has(week(d))) { used.add(week(d)); lastRest = true; } else break; d.setDate(d.getDate() - 1); }
      best = Math.max(best, n);
    }
    return best;
  }

  function funStats() {
    const m = dailyCount(), st = streakInfo(m), T = today();
    let fin = 0, games = 0, top = null;
    eachGame((v, k) => { fin += v.finishes; if (v.finishes > 0) games++; if (!top || v.finishes > top[1]) top = [k, v.finishes]; });
    return { fin, games, top, streak: st.n, rest: st.rest, restNow: st.restNow, today: st.today, longest: Math.max(st.n, longestStreak(m)), dailyDays: Object.keys(m).length, fullDays: Object.keys(m).filter(d => m[d] >= 3).length, bests: stampGet().bests, todayN: m[T] || 0 };
  }

  const STAMPS = [
    ['f1', '🌱', '첫 판', '아무 게임이나 한 판 끝낸다'],
    ['f10', '🌿', '열 판', '모두 합쳐 10판 끝낸다'],
    ['f50', '🌳', '쉰 판', '모두 합쳐 50판 끝낸다'],
    ['f100', '⛰️', '백 판', '모두 합쳐 100판 끝낸다'],
    ['f300', '🌌', '삼백 판', '모두 합쳐 300판 끝낸다'],
    ['g5', '🧩', '다섯 게임', '서로 다른 게임 5개를 끝내 본다'],
    ['g15', '🗺️', '열다섯 게임', '서로 다른 게임 15개를 끝내 본다'],
    ['g30', '🎒', '서른 게임', '서로 다른 게임 30개를 끝내 본다'],
    ['g50', '👑', '쉰 게임', '서로 다른 게임 50개를 끝내 본다'],
    ['d1', '📅', '오늘의 한 판', '오늘의 게임을 한 판 한다'],
    ['d3', '✅', '오늘 세 판', '하루에 오늘의 게임 세 판을 모두 한다'],
    ['d3x7', '🗓️', '세 판씩 7일', '오늘의 게임 세 판을 모두 한 날이 7일'],
    ['s3', '🔥', '3일 연속', '오늘의 게임을 3일 이어서 한다'],
    ['s7', '🎆', '7일 연속', '7일 이어서 한다 (한 주에 하루는 빠져도 된다)'],
    ['s30', '🏆', '한 달 연속', '30일 이어서 한다'],
    ['b1', '✨', '새 최고', '내 최고 기록을 처음 깬다'],
    ['b10', '💫', '최고 열 번', '최고 기록을 10번 깬다'],
    ['late', '⏪', '지난 게임', '지난 게임을 한 판 한다'],
    ['room2', '🤝', '같이 한 판', '대결방 기록표에 두 사람 이상이 오른다'],
    ['room1', '🥇', '방에서 1위', '두 사람 이상인 대결방에서 1위를 한다'],
    ['sync1', '⏱️', '같이 시작', '친구와 같이 시작한 판을 끝낸다'],
    ['mail1', '📮', '한 수씩 한 판', '링크로 한 수씩 두는 판을 끝까지 둔다'],
    ['fr3', '👥', '친구 셋', '서로 다른 친구 세 사람과 겨룬다'],
    ['fw3', '🙌', '친구에게 세 번', '친구와 겨뤄 세 번 이긴다'],
    ['wk1', '🥉', '주간 메달', '한 주에 150점을 모아 동메달을 딴다'],
    ['wk3', '🥇', '금메달 주', '한 주에 800점을 모아 금메달을 딴다'],
    ['q3', '📋', '과제 셋', '한 주의 과제 셋을 모두 끝낸다'],
    ['ms5', '🎖️', '숙련도 5칸', '한 게임에서 숙련도 5칸을 다 채운다'],
    ['rv1', '🐢', '첫 맞수', '어느 게임에서든 맞수 거북을 넘는다'],
    ['rv2x5', '🐇', '토끼 다섯', '다섯 게임에서 맞수 토끼를 넘는다'],
    ['rv3', '🦊', '여우 잡기', '어느 게임에서든 맞수 여우를 넘는다'],
    ['rv3x5', '🌟', '여우 다섯', '다섯 게임에서 맞수 여우를 넘는다'],
    ['cl10', '💡', '힌트 없이 열 판', '힌트를 쓰지 않고 열 판을 푼다'],
    ['jr1', '🏮', '첫 등불', '별빛 마을 이야기 1장을 끝낸다'],
    ['jr4', '🎪', '장터까지', '별빛 마을 이야기 4장을 끝낸다'],
    ['jr8', '🌠', '별 보는 언덕', '별빛 마을 이야기 8장을 모두 끝낸다'],
    ['owl', '🦉', '올빼미', '자정부터 새벽 4시 사이에 한 판 끝낸다', 1],
    ['dawn', '🌅', '이른 아침', '새벽 5시부터 7시 사이에 한 판 끝낸다', 1],
    ['fan', '🎯', '단골', '한 게임을 열 판 끝낸다', 1],
    ['same5', '🔁', '한 우물', '하루에 한 게임을 다섯 판 끝낸다', 1],
    ['weekend', '🛋️', '주말 세 판', '토요일이나 일요일에 오늘의 게임 세 판을 모두 한다', 1],
    ['luck', '🍀', '네잎클로버', '판을 끝낼 때 가끔 나온다', 1],
    ['xmas', '🎄', '성탄 한 판', '12월 24일이나 25일에 한 판 끝낸다', 1],
    ['eve', '🔔', '한 해 마지막 판', '12월 31일에 한 판 끝낸다', 1],
    ['ny', '🌄', '새해 첫 판', '1월 1일에 한 판 끝낸다', 1],
    ['seol', '🧧', '설날 한 판', '설날 연휴에 한 판 끝낸다', 1],
  ];
  function stampGet() { let s = store.get(PREFIX + 'stamps'); s = s && typeof s === 'object' && !Array.isArray(s) ? s : {}; s.got = s.got && typeof s.got === 'object' && !Array.isArray(s.got) ? s.got : {}; s.bests = +s.bests || 0; s.cb = typeof s.cb === 'number' ? s.cb : s.bests;   s.scene = Array.isArray(s.scene) ? s.scene : []; return s; }
  function stampPut(s) { store.put(PREFIX + 'stamps', s); }

  function stampCheck(ev) {
    if (noSave()) return []; ev = ev || {};
    const s = stampGet(), T = today(), hr = new Date().getHours(), m = dailyCount(), st = streakInfo(m);
    let fin = 0, games = 0, fan = false, same5 = false, late = false, ms5 = false, rvA = 0, rvB = 0, rvC = 0, cl = 0;
    const jr0 = jrGet(), jrN = jr0 ? jr0.n + (jr0.done ? 1 : 0) : 0;
    const rkS = rankGet(), wkTop = Math.max(rkS.wp, ...rkS.h.map(x => x[1]));
    eachGame(v => { cl += v.cl | 0; if (v.rv >= 1) rvA++; if (v.rv >= 2) rvB++; if (v.rv >= 3) rvC++; if (starOf(gxOf(v)).n >= 5) ms5 = true; fin += v.finishes; if (v.finishes > 0) games++; if (v.finishes >= 10) fan = true; if (Object.keys(v.late || {}).length) late = true; const rc = (v.recent || []).filter(x => x.t === T); if (rc.length >= 5) same5 = true; });
    const full = Object.keys(m).filter(d => m[d] >= 3), rs = Object.values(rooms()).filter(x => x.rows && x.rows.length > 1), fl = friendList();
    if (ev.best) { s.bests++; if (!ev.tip) s.cb++; }
    const has = {
      f1: fin >= 1, f10: fin >= 10, f50: fin >= 50, f100: fin >= 100, f300: fin >= 300,
      g5: games >= 5, g15: games >= 15, g30: games >= 30, g50: games >= 50,
      d1: Object.keys(m).length > 0, d3: full.length > 0, d3x7: full.length >= 7,
      s3: st.n >= 3, s7: st.n >= 7, s30: st.n >= 30, b1: s.cb >= 1, b10: s.cb >= 10, late,
      room2: rs.length > 0, room1: rs.some(x => x.rows[0] && x.rows[0][0] === x.me),
      sync1: ev.fin && syncOn, mail1: Object.values(mails()).some(x => x && x.done), fr3: fl.length >= 3, fw3: fl.reduce((a, x) => a + x.w, 0) >= 3,
      wk1: wkTop >= MEDALS[0][2], wk3: wkTop >= MEDALS[2][2], q3: !!(rkS.q && rkS.q.w === rkS.w && rkS.q.all), ms5,
      rv1: rvA >= 1, rv2x5: rvB >= 5, rv3: rvC >= 1, rv3x5: rvC >= 5, cl10: cl >= 10,
      jr1: jrN >= 1, jr4: jrN >= 4, jr8: jrN >= 8,
      owl: ev.fin && hr < 4, dawn: ev.fin && hr >= 5 && hr < 7, fan, same5,
      weekend: full.some(d => { const w = new Date(d + 'T12:00:00').getDay(); return w === 0 || w === 6; }),
      luck: ev.fin && fin >= 3 && luck() < 1 / 25,
      xmas: ev.fin && season() === 'xmas', eve: ev.fin && season() === 'eve', ny: ev.fin && season() === 'ny', seol: ev.fin && season() === 'seol',
    };
    const fresh = [];
    for (const x of STAMPS) if (has[x[0]] && !s.got[x[0]]) { s.got[x[0]] = T; fresh.push(x); }
    const big = fresh.filter(x => BIG[x[0]]).map(x => x[0]); if (big.length) s.scene = s.scene.concat(big).slice(-6);
    stampPut(s);
    return fresh;
  }

  function stampNote(list) {
    if (!list || !list.length) return;
    topNote(list[0][1], '새 도장: ' + list.map(x => x[2]).join(', '), list.length === 1 ? list[0][3] + (BIG[list[0][0]] ? ' · 첫 화면에서 볼 수 있다' : '') : '도장 ' + list.length + '개를 한꺼번에 얻었다', true);
  }

  function countUp(p) {
    const r = lastResult; if (!p || !r || typeof r.score !== 'number' || !Number.isInteger(r.score) || Math.abs(r.score) < 4 || lessMotion()) return;
    const txt = fmt(r.score), node = [...p.childNodes].find(n => n.nodeType === 3 && n.nodeValue.includes(txt)); if (!node) return;
    const i = node.nodeValue.indexOf(txt), after = node.splitText(i); after.splitText(txt.length);

    const span = document.createElement('span'); span.className = 'stdg-count run'; span.dataset.n = fmt(0);
    after.replaceWith(span); span.textContent = txt;
    const t0 = performance.now(), D = 650, end = r.score;
    const step = now => { const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3); span.dataset.n = fmt(Math.round(end * e)); if (k < 1) requestAnimationFrame(step); else { span.classList.remove('run'); span.classList.add('done'); } };
    requestAnimationFrame(step);
  }

  let keepTried = false;
  function celebrate(r) {
    const fresh = r.stamps = stampCheck({ fin: true, best: !!r.best, tip: r.help > 0 });
    if (!keepTried && quietPersist() && Object.keys(stampGet().got).length >= 2) { keepTried = true; keepState().then(v => { if (v === false) keepAsk(); }); }

    const big = r.best || (r.rival && r.rival.fresh.length > 0) || (r.rank && (r.rank.up || r.rank.medal >= 0) && setGet().rank !== 0), win = r.win || big, first = r.win && get().wins === 1;
    foeHide(); if (win) wave(big ? 2 : 1); if (r.win) flow('word', !!(r.rival && r.rival.vs));
    setTimeout(() => {
      if (big) { sfx('best'); buzz('best'); party(110); }
      else if (win) { sfx('win'); buzz('win'); if (first) party(80); }
      if (win) afterHold(() => { const card = overlayEl && overlayEl.classList.contains('show') ? overlayEl.querySelector('.card') : null; if (card) anim(card, 'stdg-glow'); });
      if (fresh.length) setTimeout(() => { if (!r.stampSaid) stampNote(fresh); }, win ? 700 : 150);
    }, 180);
  }



  const TIERS = [['🪁', '연', 0], ['🎈', '풍선', 150], ['🦅', '독수리', 450], ['☁️', '구름', 900], ['🌈', '무지개', 1650], ['🌙', '달', 2700], ['☀️', '해', 4200], ['⭐', '별', 6000]];

  const MEDALS = [['🥉', '동메달', 150], ['🥈', '은메달', 400], ['🥇', '금메달', 800]];
  const medalOf = wp => { let i = -1; MEDALS.forEach((m, k) => { if (wp >= m[2]) i = k; }); return i; };

  const STAR_AT = [25, 80, 200, 450, 900];
  const gxOf = d => !d ? 0 : typeof d.gx === 'number' ? d.gx : (d.finishes || 0) * 5 + (d.wins || 0) * 5 + (d.finishes > 0 ? 20 : 0);
  const starOf = gx => { gx = Math.max(0, Math.floor(+gx || 0)); let n = 0; while (n < 5 && gx >= STAR_AT[n]) n++; const from = n ? STAR_AT[n - 1] : 0; return { n, gx, from, next: n < 5 ? STAR_AT[n] : null, left: n < 5 ? STAR_AT[n] - gx : 0, pct: n < 5 ? Math.round((gx - from) / (STAR_AT[n] - from) * 100) : 100, text: '●'.repeat(n) + '○'.repeat(5 - n) }; };

  function levelOf(p) {
    p = Math.max(0, Math.floor(+p || 0));
    let i = TIERS.length - 1; while (i > 0 && p < TIERS[i][2]) i--;
    const T = TIERS[i];
    if (i === TIERS.length - 1) return { lv: i * 3, tier: i, step: 0, icon: T[0], name: T[1], label: T[1], from: T[2], to: null, pct: 100, left: 0 };
    const span = (TIERS[i + 1][2] - T[2]) / 3, step = Math.min(2, Math.floor((p - T[2]) / span)), from = T[2] + step * span;
    return { lv: i * 3 + step, tier: i, step, icon: T[0], name: T[1], label: T[1] + ' ' + (step + 1), from, to: from + span, pct: Math.round((p - from) / span * 100), left: from + span - p };
  }
  const weekOf = t => { const d = t ? new Date(t) : new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dayKey(d); };

  function rankGet() {
    let s = store.get(PREFIX + 'rank');
    if (!s || typeof s !== 'object' || Array.isArray(s)) {

      let p = 0; const m = dailyCount();
      eachGame(v => { p += (v.finishes || 0) * 5 + (v.wins || 0) * 5 + (v.finishes > 0 ? 20 : 0); });
      p += Object.keys(m).reduce((a, d) => a + m[d] * 10 + (m[d] >= 3 ? 20 : 0), 0) + stampGet().bests * 15;
      s = { p };
    }
    s.p = Math.max(0, Math.floor(+s.p || 0)); s.wp = Math.max(0, Math.floor(+s.wp || 0)); s.lw = Math.max(0, Math.floor(+s.lw || 0));
    s.rm = s.rm && typeof s.rm === 'object' && !Array.isArray(s.rm) ? s.rm : {};
    const wk = weekOf();
    s.h = Array.isArray(s.h) ? s.h.filter(x => Array.isArray(x) && typeof x[0] === 'string' && typeof x[1] === 'number') : [];
    if (s.w !== wk) {
      if (s.w && s.wp > 0) s.h = [[s.w, s.wp]].concat(s.h).slice(0, 12);
      s.lw = s.w === weekOf(Date.now() - 7 * 864e5) ? s.wp : 0; s.wp = 0; s.w = wk; delete s.q;
    }
    return s;
  }
  function rankPut(s) { store.put(PREFIX + 'rank', s); }

  function rankAdd(parts, room) {
    parts = parts.filter(x => x[1] > 0);
    const s = rankGet(), n = parts.reduce((a, x) => a + x[1], 0), was = levelOf(s.p);
    if (room) { s.rm[room[0]] = room[1]; const ks = Object.keys(s.rm); for (const k of ks.slice(0, Math.max(0, ks.length - 40))) delete s.rm[k]; }
    if (!n && !room) return null;
    const beat = s.lw > 0 && s.wp <= s.lw && s.wp + n > s.lw, m0 = medalOf(s.wp);
    s.p += n; s.wp += n; rankPut(s);
    const now = levelOf(s.p), m1 = medalOf(s.wp);
    return { n, parts, was, now, up: now.lv > was.lv, beat, p: s.p, wp: s.wp, medal: m1 > m0 ? m1 : -1 };
  }
  const rankInfo = () => { const s = rankGet(), m = medalOf(s.wp); return Object.assign(levelOf(s.p), { p: s.p, wp: s.wp, lw: s.lw, on: setGet().rank !== 0, week: s.w, medal: m, medalLeft: m < MEDALS.length - 1 ? MEDALS[m + 1][2] - s.wp : 0, hist: s.h.slice(0, 8), quests: questList(s) }); };

  const QUESTS = {
    g3: ['🧩', '서로 다른 게임 셋을 끝낸다', 3, c => Object.keys(c.g).length],
    g5: ['🗺️', '서로 다른 게임 다섯을 끝낸다', 5, c => Object.keys(c.g).length],
    p10: ['🔟', '열 판을 끝낸다', 10, c => c.fin],
    w5: ['✌️', '다섯 판을 이긴다', 5, c => c.win],
    t3: ['🗓️', '사흘 한다', 3, c => Object.keys(c.d).length],
    b2: ['📈', '새 최고를 두 번 낸다', 2, c => c.best],
    d6: ['📅', '오늘의 게임을 여섯 판 끝낸다', 6, c => c.daily],
  };
  const QPOOL = [['g3', 'g5'], ['p10', 'w5', 't3'], ['b2', 'd6']];
  const questIds = wk => { const r = rng('quest:' + wk); return QPOOL.map(p => p[Math.floor(r() * p.length)]); };
  function questState(s) {
    const q = s.q && typeof s.q === 'object' && s.q.w === s.w ? s.q : { w: s.w };
    const c = q.c = Object.assign({ fin: 0, win: 0, best: 0, daily: 0 }, q.c && typeof q.c === 'object' ? q.c : {});
    c.g = c.g && typeof c.g === 'object' ? c.g : {}; c.d = c.d && typeof c.d === 'object' ? c.d : {};
    q.done = q.done && typeof q.done === 'object' ? q.done : {};
    return q;
  }
  function questList(s) { s = s || rankGet(); const q = questState(s); return questIds(s.w).map(id => { const x = QUESTS[id]; return { id, icon: x[0], text: x[1], n: Math.min(x[2], x[3](q.c)), of: x[2], done: !!q.done[id] }; }); }

  function questTick(f) {
    const s = rankGet(), q = questState(s), c = q.c, out = [], ids = questIds(s.w);
    c.fin++; if (f.win) c.win++; if (f.best) c.best++; if (f.daily) c.daily++; if (f.slug) c.g[f.slug] = 1; c.d[today()] = 1;
    for (const id of ids) if (!q.done[id] && QUESTS[id][3](c) >= QUESTS[id][2]) { q.done[id] = 1; out.push(['주간 과제', 30, id]); }
    if (!q.all && ids.every(id => q.done[id])) { q.all = 1; out.push(['과제 셋 모두', 40]); }
    s.q = q; rankPut(s);
    return out;
  }



  const anonPeek = () => { try { return localStorage.getItem(PREFIX + 'anon') || ''; } catch (e) { return ''; } };
  const meIn = room => (room && room.me && room.me !== '나') ? room.me : nickNow() || anonPeek();
  function friends() { return store.get(PREFIX + 'friends') || {}; }
  function friendPut(name, fn) {
    name = cleanName(name); if (!name || name === '나' || name === '친구') return;
    const all = friends(), o = all[name] = Object.assign({}, all[name]);
    o.r = o.r && typeof o.r === 'object' ? o.r : {}; o.m = o.m && typeof o.m === 'object' ? o.m : {};
    fn(o); o.t = Date.now();
    for (const [k, n] of [['r', 40], ['m', 40], ['rn', 80]]) { const ks = Object.keys(o[k] || {}); for (const x of ks.slice(0, Math.max(0, ks.length - n))) delete o[k][x]; }
    const names = Object.keys(all).sort((a, b) => (all[b].t || 0) - (all[a].t || 0)); for (const k of names.slice(30)) delete all[k];
    store.put(PREFIX + 'friends', all);
  }


  function friendMove(name, id) {
    const all = friends(), was = Object.keys(all).find(k => isPlain(all[k]) && [].concat(all[k].id || []).includes(id)); if (!was || was === name) return null;
    const a = all[was], ids = [].concat(a.id), one = ids.length < 2, b = Object.assign({}, hasOwn(all, name) ? all[name] : {}), rn = Object.assign({}, a.rn), his = k => one || (rn[k] && rn[k][0] === id);
    b.rn = Object.assign({}, b.rn); if (one) for (const k of Object.keys(a.r || {}).concat(Object.keys(a.m || {}))) if (!rn[k]) rn[k] = [id, was];
    for (const f of ['r', 'm']) { b[f] = Object.assign({}, b[f]); a[f] = Object.assign({}, a[f]); for (const k of Object.keys(a[f])) if (his(k)) { b[f][k] = a[f][k]; delete a[f][k]; } }
    for (const k of Object.keys(rn)) if (his(k)) { b.rn[k] = rn[k]; delete rn[k]; }
    a.rn = rn; a.id = ids.filter(x => x !== id); b.id = [...new Set([].concat(b.id || [], id))]; b.tp = Object.assign({}, b.tp, a.tp && a.tp[id] >= 0 ? { [id]: a.tp[id] } : {}); b.was = was; if (one && a.al && !b.al) b.al = a.al; b.g = b.g || a.g; b.t = Date.now(); if (one) delete all[was];
    all[name] = b; store.put(PREFIX + 'friends', all); return { was, one };
  }

  const friendAt = (key, name, all) => Object.keys(all).find(k => isPlain(all[k]) && all[k].rn && Array.isArray(all[k].rn[key]) && all[k].rn[key][1] === name) || '';
  const aliasOf = n => { const o = hasOwn(friends(), n) && friends()[n]; return (o && o.al) || n; };

  const roomFrom = code => { const all = friends(), L = Object.keys(all).filter(k => isPlain(all[k]) && all[k].rn && Array.isArray(all[k].rn[code])); return L.length === 1 ? L[0] : ''; };

  function friendSync(code, room) {
    const rows = (room && room.rows) || []; if (!rows.length || !room.s) return;
    const me = meIn(room), mine = rows.find(x => x[0] === me), dir = room.d === 'low' ? 'low' : 'high', all = friends();
    for (const x of rows) {
      const nm = cleanName(x[0]); if (!nm || nm === me || nm === '나') continue;
      const res = mine ? (x[1] === mine[1] ? 'd' : better(mine[1], x[1], dir) ? 'w' : 'l') : null, at = friendAt(code, nm, all) || nm, old = all[at];
      if (old && old.g === room.s && (old.r || {})[code] === (res || undefined)) continue;
      friendPut(at, o => { if (res) o.r[code] = res; o.g = room.s; });
    }
  }

  function friendList() {
    const all = friends(), wk = weekOf();
    return Object.keys(all).filter(k => all[k] && typeof all[k] === 'object' && !all[k].x).map(k => {
      const o = all[k], rs = Object.values(o.r || {}).concat(Object.values(o.m || {})), p = typeof o.p === 'number' && isFinite(o.p) ? o.p : null;
      const by = {}, add = (sl, res) => { if (!sl || !'wld'.includes(res)) return; const b = by[sl] = by[sl] || { w: 0, l: 0, d: 0 }; b[res]++; };
      for (const [code, res] of Object.entries(o.r || {})) add((decodeRoom(code) || {}).slug, res);
      for (const [key, res] of Object.entries(o.m || {})) add(String(key).split(':')[0], res);
      return { name: k, al: o.al || k, ids: [].concat(o.id || []), p, rank: p === null ? null : levelOf(p), wp: o.wk === wk && typeof o.wp === 'number' && isFinite(o.wp) ? o.wp : null, w: rs.filter(x => x === 'w').length, l: rs.filter(x => x === 'l').length, d: rs.filter(x => x === 'd').length, by, res: { r: o.r || {}, m: o.m || {} }, was: o.was || '', as: code => ((o.rn || {})[code] || [])[1] || k, g: o.g || '', t: o.t || 0, pt: o.pt || 0 };
    }).sort((a, b) => b.t - a.t);
  }
  const pfOf = n => { n = cleanName(n); if (!n) return null; const s = rankGet(), id = meId(); return n + '~' + s.p + '~' + s.wp + '~' + s.w + (id ? '~' + id + pfMore() : ''); };
  const LINKBASE = '링크에는 이름, 기록, 랭크 점수, 그리고 이름이 바뀌어도 알아보게 하는 네 글자만 들어간다.';
  const linkSay = () => { const o = wkOn() ? wkGet() : null, L = !o ? [] : [Object.keys(o.g).length ? '한 주 겨루기의 내 별' : '', o.pn || flagsOf(o) || Number.isInteger(o.fc) || Number.isInteger(o.tg) || Object.keys(o.g).length ? '이름표' : ''].filter(Boolean); return L.length ? LINKBASE.replace('랭크 점수,', '랭크 점수, ' + L.join(', ') + ',') : LINKBASE; };






  const WKEY = PREFIX + 'week', WKMAX = 10, WKG = 3, wkOn = () => setGet().rank !== 0 && store.ok, weekAdd = (w, n) => dayAdd(w, n * 7), isWk = w => /^\d{4}-\d\d-\d\d$/.test(w || '') && weekOf(w + 'T12:00:00') === w;
  const starIn = (v, day) => !v ? 0 : v.ds && v.ds[day] ? Math.min(3, v.ds[day] | 0) : (v.daily && v.daily[day] !== undefined) || (v.late && v.late[day] !== undefined) ? 1 : 0;

  function myStars(w) {
    const D = range(7, i => dayAdd(w, i - 1)), a = D.map(() => []), G = store.get('stdg-days') || {};
    eachGame((v, k) => D.forEach((d, i) => { if (Array.isArray(G[d]) && !G[d].includes(k)) return; const n = v.dw && v.dw[d] !== undefined ? v.dw[d] | 0 : starIn(v, d); if (n > 0) a[i].push(Math.min(3, n)); }));
    return a.map(x => x.sort((p, q) => q - p).slice(0, 3).reduce((s, n) => s + n, 0)).join('');
  }
  const wkSum = s => [...s].reduce((a, c) => a + +c, 0), nowMin = () => Math.floor(Date.now() / 6e4);

  function badge(t) { const x = String(t || '').split('.'); return { t: /^[0-7]$/.test(x[0]) ? +x[0] : -1, p: STAMPS.some(s => s[0] === x[1]) ? x[1] : '', f: Math.min(999, Math.max(0, Math.floor(+x[2] || 0))), c: /^[0-5]$/.test(x[3]) ? +x[3] : -1 }; }
  const badgeTxt = b => (b.t < 0 ? '' : b.t) + '.' + b.p + '.' + (b.f || '') + (b.c >= 0 ? '.' + b.c : '');
  const wkRow = x => { if (!Array.isArray(x)) return null; const n = cleanName(x[0]); return n && /^\d{7}$/.test(x[1]) ? [n, x[1], badgeTxt(badge(x[2])), Math.min(nowMin() + 1440, Math.max(0, Math.floor(+x[3] || 0)))] : null; };
  const wkBest = (a, b) => { if (!a || !b) return a || b; const k = x => x[0] + '~' + x[2], n = b[3] !== a[3] ? (b[3] > a[3] ? b : a) : k(b) > k(a) ? b : a; return [n[0], [...a[1]].map((c, i) => c > b[1][i] ? c : b[1][i]).join(''), n[2], n[3]]; };
  const wkOpen = w => { const W = weekOf(); return w === W || (w === weekAdd(W, -1) && today() === W); };
  function wkGet() {
    const o = store.get(WKEY) || {}, O = x => isPlain(x) ? x : {}; o.g = O(o.g); o.f = O(o.f); o.o = Array.isArray(o.o) ? o.o.filter(isTag) : []; if (!REPLAY && !SEE && store.ok) wkTidy(o); return o;
  }
  const wkPut = o => store.put(WKEY, o);

  function wkTidy(o) {
    const W = weekOf(), L = weekAdd(W, -1), was = JSON.stringify(o);
    for (const id of Object.keys(o.g)) {
      const g = o.g[id]; if (!isTag(id) || !isPlain(g)) { delete o.g[id]; continue; } g.w = isPlain(g.w) ? g.w : {};
      for (const w of Object.keys(g.w).sort()) {
        if (!isWk(w) || !isPlain(g.w[w])) { delete g.w[w]; continue; }
        if (w < W && !wkOpen(w) && !(g.c >= w)) {
          const T = wkTable(o, id, w).filter(x => x.n > 0), top = T.length > 1 ? T[0].n : 0, win = T.filter(x => top && x.n === top); g.c = w; g.r = { w, win: win.map(x => x.name), n: T.length, s: top };
          if (win.some(x => x.me) && !o.f[id + '|' + w]) o.f[id + '|' + w] = [top, T.length, ''];
        }
        if (w < L) delete g.w[w];
      }
    }
    if (JSON.stringify(o) !== was) wkPut(o);
  }

  function wkTable(o, id, w) {
    const rows = (o.g[id].w || {})[w] || {}, me = meId(), L = []; let s = myStars(w);
    for (const k of Object.keys(rows)) { const r = wkRow(rows[k]); if (!r) continue; if (k === me || o.o.includes(k)) s = [...s].map((c, i) => c > r[1][i] ? c : r[1][i]).join(''); else L.push({ tag: k, name: r[0], s: r[1], n: wkSum(r[1]), me: false, b: r[2], t: r[3] }); }
    const M = L.filter(x => x.n > 0).concat([{ tag: me, name: nickNow() || anonPeek() || '나', s, n: wkSum(s), me: true, b: myBadge(o), t: nowMin() }]).sort((a, b) => b.n - a.n || (b.me ? 1 : 0) - (a.me ? 1 : 0) || (a.tag < b.tag ? -1 : 1));
    M.forEach(x => { x.rank = M.filter(y => y.n > x.n).length + 1; }); return M;
  }
  const flagsOf = o => Object.keys(o.f).length;

  function myBadge(o) { o = o || wkGet(); const now = levelOf(rankGet().p).tier, p = o.pn && stampGet().got[o.pn] ? o.pn : ''; return badgeTxt({ t: Number.isInteger(o.tg) && o.tg >= 0 && o.tg <= now ? o.tg : now, p, f: flagsOf(o), c: Number.isInteger(o.fc) ? o.fc : -1 }); }
  const wkIds = o => Object.keys(o.g).sort((a, b) => (o.g[b].t || 0) - (o.g[a].t || 0) || (a < b ? -1 : 1));

  function wkView(id, o) {
    o = o || wkGet(); const g = o.g[id]; if (!g) return null; const W = weekOf(), L = weekAdd(W, -1), now = wkTable(o, id, W), me = now.find(x => x.me), oth = now.filter(x => !x.me), on = now.filter(x => x.n > 0), lastT = g.w[L] ? wkTable(o, id, L).filter(x => x.n > 0) : [];
    return { id, W, L, now, last: lastT.length > 1 ? lastT : null, me, up: oth.filter(x => x.n > me.n).pop() || null, down: oth.find(x => x.n <= me.n) || null, all: range(7, i => on.length > 1 && on.every(x => x.s[i - 1] > '0')), res: g.r || null, h: Array.isArray(g.h) ? g.h : null, gather: today() === W && lastT.length > 1 };
  }
  function wkMake() { const o = wkGet(); if (Object.keys(o.g).length >= WKG) return ''; const id = newTag(); o.g[id] = { t: Date.now(), w: {} }; wkPut(o); return id; }

  function wkAdd(g, w, tag, row) { const r = wkRow(row); if (!r || !isTag(tag) || !wkOpen(w) || g.c >= w) return false; const far = dayAdd(today(), 1); r[1] = [...r[1]].map((c, i) => dayAdd(w, i) > far ? '0' : c).join('');   const m = g.w[w] = g.w[w] || {}; if (!m[tag] && Object.keys(m).filter(k => k !== meId()).length >= WKMAX - 1 && tag !== meId()) return false; m[tag] = wkBest(wkRow(m[tag]), r); return true; }
  const b64 = t => { let s = ''; for (const c of new TextEncoder().encode(t)) s += String.fromCharCode(c); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const un64 = t => { try { const s = atob(String(t).replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(s, c => c.charCodeAt(0))); } catch (e) { return ''; } };

  function wkLink(id, name, only) {
    const o = wkGet(), g = o.g[id]; if (!g) return ''; const n = cleanName(name) || nickNow() || anonName(), W = weekOf(), L = weekAdd(W, -1), out = [id + '~' + meId()], seen = new Set();
    for (const w of [W].concat(wkOpen(L) ? [L] : [])) { const T = wkTable(o, id, w).filter(x => (x.me && w === W) || (x.n > 0 && (x.me || !only))).slice(0, WKMAX); if (T.length) out.push(w + '*' + T.map(x => { const a = seen.has(x.tag); seen.add(x.tag); return [x.tag, a ? '' : x.me ? n : x.name, x.s, a ? '' : x.b, x.t.toString(36)].join('~'); }).join('*')); }
    const u = pub('?wk=' + b64(out.join('\n'))); return u.length > 1500 && out.length > 2 ? pub('?wk=' + b64(out.slice(0, 2).join('\n'))) : u;
  }

  function wkTake(code) {
    const L = un64(code).split('\n'), [id, from] = String(L[0] || '').split('~'); if (!isTag(id) || !isTag(from) || !store.ok) return null;
    const S = L.slice(1, 4).map(x => x.split('*')).filter(x => isWk(x[0])).map(x => [x[0], x.slice(1, WKMAX + 1).map(y => y.split('~')).filter(y => y.length === 5).map(y => [y[0], [y[1], y[2], y[3], parseInt(y[4], 36)]])]); if (!S.length) return null;
    { const nm = {}; for (const [, R] of S) for (const y of R) if (y[1][0]) nm[y[0]] = nm[y[0]] || y[1]; else if (nm[y[0]]) { y[1][0] = nm[y[0]][0]; y[1][2] = nm[y[0]][2]; } }
    const o = wkGet(), me = meId(), isNew = !o.g[id], cur0 = S.find(x => x[0] === weekOf()); if (isNew && Object.keys(o.g).length >= WKG) return { full: 1 }; if (isNew && cur0 && cur0[1].length >= WKMAX && !cur0[1].some(x => x[0] === me)) return { full: 2 };
    const g = o.g[id] = o.g[id] || { w: {} }, had = {}; for (const w of Object.keys(g.w)) had[w] = Object.keys(g.w[w]); let by = '', n = 0; for (const [w, R] of S) for (const [t, r] of R) { if (t === from && t !== me) by = cleanName(r[0]); if (wkAdd(g, w, t, r)) n++; }
    if (by) g.h = [by, Date.now()]; g.t = Date.now(); wkPut(o); return { id, by, isNew, old: !n };
  }

  function wkHeard(v, id, name) {
    if (!isWk(v[3]) || !v[6]) return; const o = wkGet(), gs = String(v[6]).split('.').filter(k => o.g[k]).slice(0, WKG); if (!gs.length) return;
    for (const k of gs) { const g = o.g[k], t = parseInt(v[9], 36), a = wkAdd(g, v[3], id, [name, v[7], v[5], t]), b = v[8] ? wkAdd(g, weekAdd(v[3], -1), id, [name, v[8], v[5], t]) : false; if (a || b) g.h = [name, Date.now()]; } wkPut(o);
  }

  function pfMore() {
    if (!wkOn()) return ''; const o = wkGet(), b = badge(myBadge(o)), own = b.p || b.f || b.c >= 0 || Number.isInteger(o.tg) ? badgeTxt(b) : '', gs = wkIds(o), W = weekOf(), L = weekAdd(W, -1);
    return gs.length ? '~' + [own, gs.join('.'), myStars(W), wkOpen(L) ? myStars(L) : '', nowMin().toString(36)].join('~') : own ? '~' + own : '';
  }

  const FLAG = '<svg class="stdg-flag" viewBox="0 0 14 16" width="13" height="15" aria-hidden="true" focusable="false"><path d="M3 1.6V15" stroke="var(--flag-pole)" stroke-width="2" stroke-linecap="round"/><path d="M4 2h9.4l-2.6 3.4 2.6 3.4H4z" fill="var(--flag)"/></svg>';
  function flagEl(n) { const f = document.createElement('span'); f.className = 'stdg-fl'; f.innerHTML = FLAG + '<b aria-hidden="true"></b><span class="stdg-sr"></span>'; f.querySelector('b').textContent = n; f.lastChild.textContent = ' 깃발 ' + n + '개'; return f; }
  function nameTag(name, b, o) {
    o = o || {}; const x = typeof b === 'number' ? { t: levelOf(b).tier, p: '', f: 0 } : badge(b), e = document.createElement('span'), nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = name;
    if (setGet().rank === 0 || x.t < 0) { e.append(nm); return e; } const T = document.createElement('span'), ic = document.createElement('span'); e.className = 'stdg-tgw'; T.className = 'stdg-tg t' + x.t; T.title = TIERS[x.t][1]; ic.className = 'ic'; ic.setAttribute('aria-hidden', 'true'); ic.textContent = TIERS[x.t][0]; T.append(ic, nm);
    if (x.p) { const s = STAMPS.find(y => y[0] === x.p), p = document.createElement('span'); p.className = 'pn'; p.title = s[2]; p.setAttribute('aria-hidden', 'true'); p.textContent = s[1]; T.append(p); }
    e.append(T); if (x.f && !o.bare) e.append(flagEl(x.f)); dress(T); return e;
  }

  function badgeOf(name, me) { if (name === me) return myBadge(); const f = friends()[name]; return !isPlain(f) || f.x ? '' : f.b && badge(f.b).t >= 0 ? f.b : typeof f.p === 'number' ? badgeTxt({ t: levelOf(f.p).tier, p: '', f: 0 }) : ''; }

  const endSay = W => { const n = Math.round((new Date(dayAdd(W, 6) + 'T12:00:00') - new Date(today() + 'T12:00:00')) / 864e5); return n < 1 ? '오늘 끝난다' : n === 1 ? '내일 끝난다' : n + '일 남았다'; };
  function wkNear() { const o = wkGet(), id = wkIds(o)[0], v = id && wkView(id, o); return v && (v.up || v.down) ? v : null; }
  function oppRow(r) {
    if (!wkOn() || r.bare || r.calm || r.guest) return null; const mk = (who, say, pct, sub) => { const e = document.createElement('div'), a = document.createElement('div'), b = document.createElement('b'), bar = document.createElement('div'); e.className = 'stdg-opp'; a.className = 'h'; b.textContent = say; a.append(who, b); bar.className = 'bar'; bar.setAttribute('aria-hidden', 'true'); bar.innerHTML = '<i></i>'; bar.firstChild.style.width = Math.max(4, Math.min(100, Math.round(pct * 100))) + '%'; e.append(a, bar); if (sub) { const s = document.createElement('small'); s.textContent = sub; e.append(s); } return e; };
    const v = wkNear(); if (v) { const p = v.up || v.down, d = Math.abs(p.n - v.me.n); return mk(nameTag(p.name, p.b, { bare: 1 }), d ? '별 ' + d + '개 ' + (v.up ? '앞에 있다' : '뒤에 있다') : '별 수가 같다', v.up ? v.me.n / v.up.n : 1, '한 주 겨루기 ' + v.me.rank + '위 · ' + endSay(v.W)); }
    if (typeof r.score !== 'number' || (r.dir === 'low' && r.win === false)) return null; const low = r.dir === 'low', u = r.unit || '', gap = x => scoreTxt(Math.round(Math.abs(x - r.score) * 100) / 100, u), pct = x => low ? (r.score ? x / r.score : 1) : (x ? r.score / x : 1), who = (ic, t) => { const e = document.createElement('span'); e.className = 'who'; e.append(ic + ' ', t); dress(e); return e; };
    const rv = r.rival; if (rv && !rv.vs && rv.m && rv.dir === r.dir) { const n = rivalN(goalNow, r.score); if (n < 3 && rv.m[n] !== r.score) return mk(who(RIVALS[n][0], RIVALS[n][1]), RIVALS[n][1] + '까지 ' + gap(rv.m[n]), pct(rv.m[n])); }
    const b = bestOf(r, get()); if (!b || b[1] !== r.dir || !better(b[0], r.score, r.dir)) return null; return mk(who('👤', '지난 최고의 나'), gap(b[0]) + ' 앞에 있다', pct(b[0]));
  }

  function wkSheet(id, back, label) {
    const v = wkView(id); if (!v) return null; const md = d => +d.slice(5, 7) + '월 ' + +d.slice(8) + '일', rows = n => v.now.filter(x => x.n > 0).map(x => x.rank + '위 ' + (x.me ? n : x.name) + ' ★' + x.n).join('\n');
    return inviteSheet({ title: '한 주 표 보내기', game: '한 주 겨루기', emo: rows(v.me.name) || '아직 별이 없다', back, backLabel: label || '돌아가기', qrSay: '친구가 카메라로 찍으면 모임에 들어온다. 표까지 보내려면 링크로 보낸다.',
      text: '링크를 누른 친구가 모임에 들어온다. 표에 있는 사람 모두의 이름과 별이 함께 간다.', short: '링크를 누른 친구가 모임에 들어온다. 표에 있는 사람 모두의 이름과 별이 함께 간다.', note: '링크에는 사람마다 이름, 날마다의 별, 이름표, 그리고 이름이 바뀌어도 알아보게 하는 네 글자가 들어간다.',
      make: n => ({ url: wkLink(id, n), qr: wkLink(id, n, true), text: '[두뇌오락실 한 주 겨루기]\n' + md(v.W) + '부터 ' + md(dayAdd(v.W, 6)) + '까지\n' + (rows(n || v.me.name) ? rows(n || v.me.name) + '\n' : '') + '날마다 같은 세 판에서 별을 모은다. 눌러서 표 보기 👇' }) });
  }




  const firstOf = g => (UI2 ? g.first2 : g.first) || 0;
  function starters(games, extra) {
    const x = new Set(extra || []);
    return games.map((g, i) => [g, i]).filter(p => !x.has(p[0].slug) && (firstOf(p[0]) || (p[0].duel && p[0].min <= 3))).sort((a, b) => (firstOf(a[0]) || 99) - (firstOf(b[0]) || 99) || a[0].min - b[0].min || a[1] - b[1]).slice(0, 3).map(p => p[0]);
  }
  function openSlugs(games, extra) {
    const o = openGet(), set = new Set(o.picked), j = jrGet(); let old = false, was = false;
    for (const g of games) { const s = load(g.slug); if (o.all || (firstOf(g) && firstOf(g) <= 3) || (s && (s.starts > 0 || s.finishes > 0))) set.add(g.slug); if (s && s.finishes > 0 && s.days && s.days[0] <= '2026-12-25') old = true; if (UI2 && s && s.finishes > 0 && s.days && s.days[0] < window.STDG_BRAIN0) was = true; }
    if (was) games.forEach(g => { if (g.first && g.first <= 3) set.add(g.slug); });
    if (old) ['one-stroke', 'lights-off'].forEach(s => { if (games.some(g => g.slug === s)) set.add(s); });
    if (j && !j.done) j.asks.forEach(a => { if (games.some(g => g.slug === a.s)) set.add(a.s); });
    if (UI2) for (const s of window.STDG_OPEN9 || []) if (games.some(g => g.slug === s)) set.add(s);
    starters(games, extra).forEach(g => set.add(g.slug)); (extra || []).forEach(x => set.add(x));
    return set;
  }

  const SHOWN = PREFIX + 'shown', SHOW_DAYS = 2, REST_DAYS = 3;
  function shownGet() { let o = store.get(SHOWN); return o && typeof o === 'object' ? o : {}; }
  const dayAdd = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return dayKey(d); };
  const pressed = (s, x) => { const v = load(s) || {}; return (v.starts || 0) > (x[3] || 0) || (v.days || []).some(d => d >= x[0]); };
  function resting(s, m) { const x = (m || shownGet())[s], T = today(); return !!(Array.isArray(x) && x[1] >= SHOW_DAYS && x[2] < T && T <= dayAdd(x[2], REST_DAYS) && !pressed(s, x)); }
  function recoShown(list) {
    const T = today(), m = shownGet(); let ch = false;
    for (const s of list) { const x = m[s]; if (Array.isArray(x) && x[2] === T) continue; ch = true; m[s] = !Array.isArray(x) || x[1] >= SHOW_DAYS || pressed(s, x) || dayAdd(x[2], 14) < T ? [T, 1, T, (load(s) || {}).starts || 0] : [x[0], x[1] + 1, T, x[3]]; }
    if (ch) store.put(SHOWN, m);
  }

  function recoPass(list) { const T = today(), m = shownGet(); for (const s of list) m[s] = [T, SHOW_DAYS, dayAdd(T, -1), (load(s) || {}).starts || 0]; store.put(SHOWN, m); }

  const MV = [/^game$/, v => v.m.length > 0], notDay = v => v.m !== 'daily' || v.day === today();
  const KEPT = {
    'box-claim': MV, 'cham-gonu': MV, 'mini-checkers': MV, 'nine-boards': MV, 'pop-four': MV, 'mixed-chess': [/^game2?$/, v => v.seq.length > 0],
    'clue-rooms': [/^game:/, v => v.phase !== 'win' && v.phase !== 'lost' && v.pos.some(x => x >= 0)], 'domino-zones': [/^game:(?!day)/, v => !v.done && v.pos.some(Boolean)], 'mix-pour': [/^game:/, v => v.hist.length > 0],
    'cross-math': [/^cur$/, v => notDay(v) && v.on.some(x => x >= 0)], 'house-clues': [/^cur$/, v => notDay(v) && v.put.some(x => x >= 0)], 'mine-path': [/^round$/, v => v.i > 0 || (!!v.cur && v.cur.path.length > 1)], 'mine-rules': [/^save:/, () => true],
    'rule-dice': [/^run:/, v => v.phase !== 'over' && (!v.day || v.day === today()) && (v.p > 1 || v.t > 1 || v.r > 0)], 'rule-sudoku': [/^save:/, v => !v.done && v.val.some((x, i) => x && !v.p.given[i])], 'shuffled-nonogram': [/^save:/, v => Object.keys(v).length > 0],
    sudoku: [/^save$/, v => !v.done && v.cells.some((x, i) => x && !v.puzzle[i])], 'picture-cards': [/^data$/, v => Object.values(v.now || {}).some(x => x && x.moves > 0 && (!x.day || x.day === today())), v => { if (!Object.keys(v.now || {}).length) return false; v.now = {}; return true; }],
  };
  function kept(s) {
    if (store.raw(PREFIX + s + ':hold') !== null) return true; const x = KEPT[s]; if (!x) return false; const pre = PREFIX + s + ':';
    try { return Object.keys(localStorage).some(k => { if (!k.startsWith(pre) || !x[0].test(k.slice(pre.length))) return false; try { const v = JSON.parse(localStorage.getItem(k)); return isPlain(v) && !!x[1](v); } catch (e) { return false; } }); } catch (e) { return false; }
  }

  function recommend(games, opt) {
    opt = opt || {};
    const open = opt.open || openSlugs(games, opt.today), skip = new Set(opt.skip || []), o = openGet(), like = o.like || {}, now = Date.now();
    const st = {}, gs = {}, ks = {}, lg = {}, shown = shownGet(), topOf = {}, likeOf = {};
    for (const g of games) { const f = (load(g.slug) || {}).finishes || 0; if (f && (!topOf[g.group] || f > topOf[g.group][0])) topOf[g.group] = [f, g]; if (like[g.slug] > 0) likeOf[g.group] = g; }
    for (const g of games) { const s = st[g.slug] = Object.assign(blank(), load(g.slug) || {}); gs[g.group] = (gs[g.group] || 0) + s.finishes; ks[g.kind] = (ks[g.kind] || 0) + s.finishes; }

    const gw = {}, L = logList({ limit: 200 }), hr = new Date().getHours(), len = L.filter(e => { const d = Math.abs(new Date(e.t * 1000).getHours() - hr); return Math.min(d, 24 - d) <= 2; }).slice(0, 12).map(e => (games.find(g => g.slug === e.slug) || {}).min || 3).sort((a, b) => a - b), fitMin = len.length >= 5 ? len[len.length >> 1] : 0;
    for (const g of games) { const s = st[g.slug], d = s.last ? (now - s.last) / 864e5 : 99; gw[g.group] = (gw[g.group] || 0) + s.finishes * (d < 14 ? 1 : d < 45 ? .5 : .25); }

    const missOf = s => { const e = L.find(x => x.slug === s.slug), v = s.v; if (!e || e.mode || e.v === null || e.best || typeof v.fbest !== 'number' || v.finishes < 3) return ''; const gap = Math.round(Math.abs(e.v - v.fbest) * 100) / 100; return gap && gap <= Math.abs(v.fbest) * .1 ? scoreTxt(gap, v.unit || '') : ''; };
    for (const [sl, v] of Object.entries(like)) { const g = games.find(x => x.slug === sl); if (g) lg[g.group] = (lg[g.group] || 0) + v; }

    const fr = {}, all = rooms();
    for (const code of Object.keys(all)) {
      const rm = all[code], dec = decodeRoom(code);
      if (!rm || !rm.s || !rm.rows || !rm.rows.length || !dec || dec.day || now - (rm.t || 0) > 14 * 864e5) continue;
      const me = meIn(rm), i = rm.rows.findIndex(x => x[0] === me), top = rm.rows[0];
      if (top[0] === me || top[0] === '나' || (fr[rm.s] && fr[rm.s].t > rm.t)) continue;
      fr[rm.s] = { code, who: top[0], mine: i >= 0, t: rm.t };
    }
    const jr = jrGet(), jrAsk = jr && !jr.done ? (jrLeft(jr) ? jr.asks.filter(a => !a.d) : jr.asks) : [];
    const half = games.filter(g => kept(g.slug)).sort((a, b) => (st[b.slug].on || 0) - (st[a.slug].on || 0)).map(g => g.slug);
    const r = rng('reco:' + today()), out = [];
    for (const g of games) {
      const noise = r(); if ((!open.has(g.slug) && !fr[g.slug]) || skip.has(g.slug)) continue;
      const s = st[g.slug], days = s.last ? (now - s.last) / 864e5 : null, f = fr[g.slug];
      const miss = days !== null && days >= .25 && !f ? missOf({ slug: g.slug, v: s }) : '', ms = s.finishes ? starOf(gxOf(s)) : null;
      let sc = Math.min(6, gw[g.group] || 0) * .5 + Math.min(6, ks[g.kind] || 0) * .2 + (lg[g.group] || 0) * 2 + (like[g.slug] || 0) * 3 + noise, why, k, href = null;
      if (f) { sc += f.mine ? 6 : 15; why = f.mine ? f.who + '에게 뒤져 있다' : f.who + '의 방이 기다린다'; k = 'friend'; href = 'games/' + g.slug + '/index.html?room=' + f.code; }
      else if (half.includes(g.slug)) { sc += half[0] === g.slug ? 17 : 4; why = '하다 만 판'; k = 'resume'; }
      else if (!s.finishes && o.picked.includes(g.slug) && !s.starts) { sc += 6; why = '새로 연 게임'; k = 'new'; }
      else if (!s.finishes) { sc += 3 + (firstOf(g) ? Math.max(0, 4 - firstOf(g)) * 2 : 0); why = o.all || !store.ok ? '아직 안 해 본 게임' : '끝내면 열쇠 하나'; k = 'key'; }
      else if (miss) { sc += 5; why = '최고까지 ' + miss; k = 'near'; }
      else if (like[g.slug] > 0) { sc += days !== null && days >= 2 ? 4 : 1; why = '재미있다고 한 게임'; k = 'like'; }
      else if (ms && ms.n < 5 && ms.pct >= 75 && days >= .25) { sc += 3.5; why = '숙련 ' + (ms.n + 1) + '칸이 눈앞이다'; k = 'ms'; }
      else if (days !== null && days >= 7 && s.finishes >= 2) { sc += 3; why = '오랜만이다'; k = 'back'; }
      else if ((lg[g.group] || 0) > 0 && likeOf[g.group]) { sc += 2; why = eul(likeOf[g.group].title) + ' 좋아해서'; k = 'taste'; }
      else if ((gs[g.group] || 0) - s.finishes >= 3 && topOf[g.group] && topOf[g.group][1] !== g) { sc += 1.5; why = eul(topOf[g.group][1].title) + ' 자주 해서'; k = 'taste'; }
      else { why = days !== null && days < 1 ? '오늘 한 게임' : '해 본 게임'; k = 'played'; }
      const ja = jrAsk.find(a => a.s === g.slug);
      if (ja && !f && k !== 'resume' && !(like[g.slug] < 0)) { sc += 5 - jrAsk.indexOf(ja) * .5; why = jrLeft(jr) ? ja.i + ' ' + ja.w + '의 부탁' : '🏮 승부 한 판'; k = 'ask'; }
      if (fitMin && (g.min || 3) <= fitMin) sc += 1; if (s.starts >= 4 && s.finishes < s.starts * .3) sc -= 3;
      if (like[g.slug] < 0) sc -= 8;
      if (days !== null && days < .25 && k !== 'friend' && k !== 'resume') sc -= 3;
      const rest = resting(g.slug, shown); if (rest) sc -= 12;
      out.push({ g, why, k, sc, href, rest });
    }
    out.sort((a, b) => b.sc - a.sc);

    const head = [], rest = [];
    const no = x => like[x.g.slug] < 0 && x.k !== 'friend';
    for (const x of out) (x.k !== 'played' && !x.rest && !no(x) && head.length < 3 && !head.some(y => y.g.group === x.g.group) ? head : rest).push(x);
    head.forEach(x => { x.top = true; });
    return head.concat(rest);
  }

  function recoPick(games, opt) {
    opt = opt || {}; const open = opt.open || openSlugs(games, opt.today), list = recommend(games, Object.assign({}, opt, { open })).filter(x => open.has(x.g.slug)); if (!list.length) return null;
    const min = Math.min(...list.map(x => x.sc)), w = list.map(x => Math.pow(x.sc - min + 1, 1.5)); let t = luck() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < list.length; i++) { t -= w[i]; if (t <= 0) return list[i]; }
    return list[list.length - 1];
  }

  function recoNext() {
    if (!HAS_DOM || !window.STDG_GAMES) return null;
    let td = []; { const t = store.get('stdg-today'); if (t && t.day === today() && Array.isArray(t.g)) td = t.g.map(x => x[0]); }
    const jr = jrGet(), ask = jr && !jr.done ? jr.asks.filter(a => !a.d || !jrLeft(jr)).map(a => a.s) : [];
    const x = recommend(window.STDG_GAMES, { today: td, skip: (jr && !jr.done && !jrLeft(jr) ? [] : [slugNow()]).concat(td.filter(t => !ask.includes(t))) })[0]; return x && x.top ? x : null;
  }

  let gamesAsked = false, picsAsked = false;
  const lateJs = L => { for (const src of L) { const s = document.createElement('script'); s.src = '../../' + src; s.async = true; s.onerror = () => {}; s.onload = () => { nearLock(); if (goalNow) banner(); faceVars(); vsDress(); dress(document.querySelector('.stdg-vs')); dress(overlayEl); skyTint(); }; document.head.appendChild(s); } };
  const needPics = () => { if (picsAsked || !HAS_DOM || !pathSlug) return; picsAsked = true; lateJs(['shared/pics.js?v=8a288c7e', 'shared/art.js?v=cecb09b3'].concat(UI2 && !REPLAY ? ['shared/mood.js?v=9d49493a', 'shared/flow.js?v=6ee2b581'] : [])); };

  let FLOW = null; const flow = (k, ...a) => { if (!UI2 || REPLAY) return; if (!FLOW && window.STDG_FLOW) FLOW = window.STDG_FLOW({ still: lessMotion, mood: moodPut, now: () => STDG.rivals.now(), tail }); if (FLOW) try { return FLOW[k](...a); } catch (e) {   } };
  function needGames() {
    if (!HAS_DOM || window.STDG_GAMES || gamesAsked || !pathSlug) return; gamesAsked = true; lateJs(['games.js?v=d8f8aefd']); needPics();
  }

  function nearLock() {
    const near = document.querySelector('.stdg-near'); if (!near || near.dataset.k || !window.STDG_GAMES || !store.ok) return; near.dataset.k = '1'; if (openGet().all || !funStats().fin) return;
    const t = store.get('stdg-today'), op = openSlugs(window.STDG_GAMES, t && t.day === today() && Array.isArray(t.g) ? t.g.map(x => x[0]) : []);
    for (const a of near.querySelectorAll('a')) { const s = (a.getAttribute('href').match(/^\.\.\/([a-z0-9-]+)\//) || [])[1]; if (!s || op.has(s)) continue; const n = a.textContent; a.textContent = '🔒 ' + n; a.setAttribute('aria-label', '아직 안 열린 게임: ' + n + '. 전체 게임에서 연다'); a.href = '../../index.html#all'; }
  }

  function skyTint() { if (window.STDG_ART && window.matchMedia) document.documentElement.style.setProperty('--stdg-sky', STDG_ART.tone(new Date(), matchMedia('(prefers-color-scheme: dark)').matches)); }

  let vsSeen = false; function vsDress() { const bar = document.querySelector('.topbar'); if (vsSeen || !bar || !window.MutationObserver) return; vsSeen = true; let q = 0; const go = () => { if (!q) q = requestAnimationFrame(() => { q = 0; dress(document.querySelector('.stdg-vs')); }); }; new MutationObserver(go).observe(bar, { childList: true, subtree: true, characterData: true }); go(); }
  const dress = el => { if (el && window.STDG_ART) try { window.STDG_ART.dress(el); } catch (e) {   } };

  const Q = typeof URLSearchParams !== 'undefined' && HAS_DOM && typeof location !== 'undefined' ? new URLSearchParams(location.search) : { get: () => null };
  const pathSlug = HAS_DOM && typeof location !== 'undefined' ? (location.pathname.match(/games\/([^/]+)\//) || [])[1] : null;



  const FRAME = {
    'think-ladder': { old: 1 }, 'pattern-iq': { keep: '#opts', board: '.mx', low: '#opts' }, 'trick-quiz': { board: '.qcard', low: '#choices' }, 'quick-math': { board: '.problem', low: '#pad' },
    'bubble-pick': { pick: '#prevBtn, #nextBtn', low: '.controls' }, 'dot-chain': { pick: '#prevBtn, #nextBtn' }, 'lights-off': { lv: ['#lvName'] }, 'one-stroke': { lv: ['#lvName'] }, 'pipe-flip': { lv: ['#lvName'] },
    'arrow-escape': { pick: '#prevBtn, #lvBtn, #nextBtn', lv: ['#level', , '단계'] }, 'switch-escape': { pick: '#prevBtn, #lvBtn, #nextBtn', lv: ['#lv', , '단계'], low: '.dpad' }, 'crumble-push': { to: ['#hintBtn', '#dpad'], low: '#dpad', help: '#legend' },
    'mix-pour': { pick: '.bar', lv: ['#stageNo', , '판'], board: '.board-box' }, 'mine-rules': { pick: '.bar', low: '.dock' }, 'mine-path': { pick: '#dayBtn', low: '.dock' }, 'shuffled-nonogram': { pick: '.bar', low: '.dock', to: ['#hintBtn', '.under'] }, 'rule-sudoku': { pick: 'section.pick', low: '.dock', say: '빈칸을 누르고 숫자를 누른다. 가로줄, 세로줄, 2×3 칸마다 1~6을 한 번씩 쓴다.' }, 'clue-rooms': { say: '아이를 고르고 숨은 칸을 누른다. 아무도 없는 방에 보물이 있다.' },
    'omok-puzzle': { pick: '.list, .note', lv: ['#now', '.line'], say: '둘 자리를 누르고 「두기」를 누른다. 정해진 수 안에 흑 다섯 줄을 만든다.' }, 'spin-breaker': { pick: '.controls', low: '.rotpad' }, 'rule-dice': { board: '#table', low: '#playArea' }, 'fake-coin': { board: '#scale', low: '#btns', top: '.task' },
    'river-cross': { board: '.scene' }, 'disc-move': { board: '.stage' }, 'cross-math': { board: '.field', low: '#dock' }, 'house-clues': { pick: '.live', to: ['.clock', '.chead'], board: '#street', keep: '#opts', low: '#acts', top: '' }, 'hex-sweeper': { pick: '#ngTog', board: '#area' },
    'sudoku': { low: '#pad' }, 'picture-cards': { pick: '#albumBtn' }, 'fading-omok': { pick: '#againBtn' }, 'trap-fox': { pick: '#againBtn' }, 'sum-cross': { low: '#pad' }, 'make-number': { board: '#tiles', low: '#btns', top: '.goal' }, 'liar-baseball': { board: '#log', low: '#play', top: '' }, 'hidden-rule': { board: '#play', low: '#choices', top: '' },
    'n-back': { low: '#sameBtn' }, 'rule-switch': { low: '#opts', go: 1 }, 'number-hunt': { go: 1 }, 'block-count': { low: '#pad' }, 'tail-throw': { low: '.padrow' }, 'twin-snakes': { low: '#dpad' }, 'tower-stack': { low: '#hand' }, 'spot-diff': { low: '.sdfoot', go: 2 }, 'reaction': { low: '#trials' }, 'nine-boards': { pick: '#preBtn' }, 'domino-zones': { pick: '#todayBtn' },
  };
  const PICKS = '.opts, .modes, .modebar, .sizes, .sizebar, .lvbar, .lvgrid, .levels, .lvnote, .pick > .seg, .bar > .seg, .toprow > .seg, .hud > .seg, .bar > .btn, p.rec, label.opt', BOARDS = '.board-area, .play, #play, .stage, .scene, .board-box, .field, .scroller', LOWS = '.controls, .dock, .dpad, .padrow, .btnrow';
  const UI2 = HAS_DOM && !REPLAY && (() => { const q = Q.get('ui'); if (SEE) return q === '2';   try { if (q === '1' || q === '2') sessionStorage.setItem('stdg-ui', q); return sessionStorage.getItem('stdg-ui') === '2'; } catch (e) { return q === '2'; } })();
  let menuEl = null, menuFocus = null; const skin = u => { u = '<link rel=stylesheet href=' + u + '>'; document.readyState === 'loading' ? document.write(u) : document.head.insertAdjacentHTML('beforeend', u); };
  function frame() { const E = document.documentElement;
    const bar = document.querySelector('.topbar'), wrap = document.querySelector('.wrap'), F = FRAME[pathSlug] || {};

    const goalRow = (rule, put) => { if (!rule || !rule.dataset.goal || !firstDays() || kept(pathSlug)) return;   const g = document.createElement('p'); g.className = 'stdg-goal'; for (const [t, k] of [['b', 'goal'], ['span', 'hand'], ['small', 'more']]) if (rule.dataset[k]) { const e = document.createElement(t); e.textContent = rule.dataset[k]; (g.firstChild || g.appendChild(document.createElement('div'))).append(e, ' '); } put(g); wrap.classList.add('stdg-new', 'stdg-hush'); };
    if (!UI2 || !pathSlug || !wrap) return; if (F.old) { const r = wrap.querySelector('.rule'); skin('../../shared/mood-ladder.css?v=2348fc4f'); E.dataset.skin = '2'; goalRow(r, g => r.before(g)); return; } if (!bar) return;
    E.dataset.ui = '2'; E.dataset.g = pathSlug; skin('../../shared/mood.css?v=211777bb');
    const kids = () => [...wrap.children], keep = F.keep ? [...wrap.querySelectorAll(F.keep)] : [], q = s => s ? wrap.querySelector(s) : null;
    const board = q(F.board) || kids().find(e => e.matches(BOARDS)) || null, help = wrap.querySelector(':scope > details.help'), rule = wrap.querySelector(':scope > .rule');
    for (const c of kids()) if (parseFloat(getComputedStyle(c).marginLeft) < 0) c.classList.add('stdg-wide');

    if (board) for (const c of kids()) if (c.matches('.controls') && c.compareDocumentPosition(board) & Node.DOCUMENT_POSITION_FOLLOWING) (help || null) ? help.before(c) : wrap.append(c);

    const pick = [...wrap.querySelectorAll(PICKS)].concat(F.pick ? [...wrap.querySelectorAll(F.pick)] : []).filter((e, i, a) => a.indexOf(e) === i && !keep.some(k => k.contains(e)) && !e.contains(board) && !a.some(x => x !== e && x.contains(e)));
    const lvFrom = F.lv && q(F.lv[0]), hint = pick.map(e => e.querySelector('#hintBtn')).find(Boolean);
    ensureOverlay(); menuEl = document.createElement('div'); menuEl.className = 'overlay stdg-menu'; menuEl.id = 'stdgMenu'; menuEl.setAttribute('role', 'dialog'); menuEl.setAttribute('aria-modal', 'true'); menuEl.setAttribute('aria-labelledby', 'stdgMenuT');
    menuEl.innerHTML = '<div class="card"><div class="mh"><h2 id="stdgMenuT">메뉴</h2><button type="button" class="icon-btn mx" aria-label="메뉴 닫기">닫기</button></div><div class="mpick"></div><div class="mrow"></div><div class="mset"></div></div>';
    document.body.appendChild(menuEl);
    const box = menuEl.querySelector('.mpick'), row = menuEl.querySelector('.mrow');
    pick.sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1).forEach(e => { if (!e.matches('button')) { box.appendChild(e); return; } let r = box.lastElementChild; if (!r || !r.matches('.mbtns')) { r = document.createElement('div'); r.className = 'mbtns'; box.appendChild(r); } r.appendChild(e); }); if (!pick.length) box.hidden = true;
    if (hint) { const c = document.createElement('div'); c.className = 'controls'; c.append(hint); help ? help.before(c) : wrap.append(c); const l = q(F.low); if (l) l.after(c); }
    if (F.to && q(F.to[0]) && q(F.to[1])) q(F.to[1]).append(q(F.to[0])); if (F.help && help && q(F.help)) help.append(q(F.help));
    for (const e of kids()) if (e.matches('.bar, .pick, .toprow, .hud, .controls') && !e.children.length) e.remove();

    const nb = bar.querySelector('#newBtn'), again = nb && /^(처음부터|다시)$/.test(nb.textContent.trim()), ctl = [...wrap.children].find(e => e.matches('.controls')) || wrap.querySelector('.controls');
    const mb = document.createElement('button'); mb.type = 'button'; mb.className = 'icon-btn'; mb.id = 'stdgMenuBtn'; mb.textContent = '메뉴'; mb.dataset.ic = 'menu'; mb.setAttribute('aria-haspopup', 'dialog'); mb.onclick = () => menuShow(true);
    { const a = bar.querySelector(':scope > a'); if (a) { a.dataset.ic = 'home'; a.textContent = '첫 화면'; } } if (nb) nb.dataset.ic = again ? 'again' : 'fresh';
    if (nb) { nb.replaceWith(mb); nb.classList.remove('icon-btn'); nb.classList.add('btn'); if (nb.textContent.trim() === '다시') nb.textContent = '처음부터'; if (again && ctl && ![...wrap.querySelectorAll('button')].some(x => /^(처음부터|다시)$/.test(x.textContent.trim()))) ctl.appendChild(nb); else row.appendChild(nb); } else bar.appendChild(mb);
    if (help) { help.classList.add('mhelp'); help.querySelector('summary').dataset.ic = 'book'; if (rule) { const t = document.createElement('p'); t.className = 'mrule'; t.textContent = rule.textContent; help.querySelector('summary').after(t); if (F.say) rule.textContent = F.say; if (window.MutationObserver) new MutationObserver(() => { if (!rule.classList.contains('stdg-vs')) t.textContent = rule.textContent; }).observe(rule, { childList: true, characterData: true, subtree: true }); } menuEl.querySelector('.mset').after(help); }
    { const l = menuEl.querySelector('select[data-foe]'); if (l) for (const o of l.options) if (RIVALS[o.value - 1] && !/ · /.test(o.textContent)) o.textContent += ' · ' + RIVALS[o.value - 1][1]; }
    { const near = wrap.querySelector(':scope > .stdg-near'); if (near) menuEl.firstChild.append(near); }
    goalRow(rule, g => wrap.prepend(g));

    if (rule) { const s = load(pathSlug); if (s && s.finishes >= 3) wrap.classList.add('stdg-norule'); }

    { const o = menuEl.querySelector('[data-orig]'), s = load(pathSlug); if (o && rule && !(s && s.finishes) && !/[?&](day|seed|m|see|room)=/.test(location.search)) { const sel = o.closest('select'), c = document.createElement('button'), show = () => { c.hidden = sel ? sel.value === o.value : o.getAttribute('aria-pressed') === 'true' || o.classList.contains('on'); }, later = () => setTimeout(show, 80); c.type = 'button'; c.className = 'stdg-orig'; c.textContent = o.dataset.orig; c.onclick = () => { if (sel) { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); } else o.click(); }; rule.after(c); later(); for (const t of ['click', 'change']) document.addEventListener(t, later, true); } }

    const hud = wrap.querySelector(':scope > .hud'), thin = () => { for (const s of wrap.querySelectorAll('.hud .stat, .bar > .stat')) { const b = s.querySelector('b'), l = s.querySelector('span'), clock = !!b && b.id === 'time', nil = !!(b && l && (!clock || wrap.classList.contains('stdg-new') && /^0([:.]0+)?$/.test(b.textContent.trim())) && !(s.id && b.id !== 'best') && (/^[-–?…]?$/.test(b.textContent.trim()) || /최고|최단|기록$|^(푼 판|깬 단계)$/.test(l.textContent) || (wrap.classList.contains('stdg-new') && /^[-–]?0([:.]0+)?초?$/.test(b.textContent.trim())))); if (clock && l && /최고|최단/.test(l.textContent) && !l.classList.contains('nil')) l.classList.add('nil'); if (s.classList.contains('nil') !== nil) s.classList.toggle('nil', nil); } };
    if (lvFrom) {
      let to = F.lv[1] ? q(F.lv[1]) : hud; if (!to) { to = document.createElement('div'); to.className = 'hud'; if (board) { let e = board; while (e.parentNode !== wrap) e = e.parentNode; e.before(to); } }
      const m = document.createElement('span'); m.className = 'stdg-lv'; const copy = () => { const t = lvFrom.textContent.trim() + (F.lv[2] || ''); if (m.textContent !== t) m.textContent = t; }; copy(); to.prepend(m); if (window.MutationObserver) new MutationObserver(copy).observe(lvFrom, { childList: true, characterData: true, subtree: true });
    }
    thin(); if (window.MutationObserver) for (const h of wrap.querySelectorAll('.hud, .bar')) new MutationObserver(thin).observe(h, { childList: true, characterData: true, subtree: true });

    for (const b of wrap.querySelectorAll('.controls > button')) { const t = b.textContent.trim(); if (t === '다시') b.textContent = '처음부터'; if (/^(prev|next)$/.test(b.dataset.ic)) b.textContent = t.replace(/\s*[◀▶]\s*/g, ''); b.style.order = /^(되돌리기|제자리로)/.test(t) ? 1 : /^(처음부터|다시|처음 배치로|모두 )/.test(t) ? 2 : /^(힌트|추천 수)/.test(t) ? 4 : 3; }

    const sp = c => { const i = document.createElement('i'); i.className = 'stdg-sp ' + c; i.setAttribute('aria-hidden', 'true'); return i; }, child = e => { while (e && e.parentNode !== wrap) e = e.parentNode; return e; };
    const B = child(board), low = child(q(F.low)) || (B && kids().slice(kids().indexOf(B) + 1).find(e => e.matches(LOWS)));
    if (B) B.classList.add('stdg-bd'); if (low && low !== B) low.classList.add('stdg-lo');
    { const a = F.top === undefined ? B : q(F.top); if (a) a.before(sp('a')); } if (low && low !== B) low.before(sp('b')); else if (B && !F.top) wrap.append(sp('b'));

    if (F.go) { const c = q('#cover'), g = document.createElement('div'), up = () => wrap.classList.toggle('stdg-idle', !c.hidden); g.className = 'controls stdg-go'; g.append(q('#startBtn')); wrap.append(g); if (F.go === 2) wrap.classList.add('stdg-swap'); up(); new MutationObserver(up).observe(c, { attributes: true, attributeFilter: ['hidden'] }); }

    const R = E; let q0 = 0, q1 = 0; const open = () => { cancelAnimationFrame(q0); clearTimeout(q1); R.classList.remove('stdg-fold'); }, fold = e => { R.classList.add('stdg-fold'); cancelAnimationFrame(q0); clearTimeout(q1); if (!e || e.type !== 'resize') q0 = requestAnimationFrame(() => { q0 = requestAnimationFrame(open); }); q1 = setTimeout(open, 200); };
    R.classList.add('stdg-fold'); addEventListener('load', fold); addEventListener('resize', fold, true);
    for (const t of ['click', 'change']) document.addEventListener(t, e => { if (e.target.closest && e.target.closest('.overlay, #newBtn')) fold(); }, true);
    if (B && window.matchMedia) layFit(B);
    menuEl.addEventListener('click', e => { if (e.target === menuEl || e.target.closest('.mx')) { menuShow(false); return; } const b = e.target.closest('button'); if (b && (b.closest('.mrow') || (b.closest('.mpick') && !b.matches('.tog, #lvBtn, #listBtn, #bookBtn')) || (b.closest('.stdg-set') && /기록|친구/.test(b.textContent)))) menuShow(false); }, true);
    menuEl.addEventListener('change', e => { if (e.target.matches('select')) menuShow(false); });
    menuEl.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); menuShow(false); return; }
      if (e.key !== 'Tab') return; const all = [...menuEl.querySelectorAll('button, select, summary, a[href]')].filter(x => !x.disabled && x.offsetParent !== null), a = all[0], z = all[all.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
  }


  let inner = null; const innerStep = () => { if (UI2 && !(window.history.state && window.history.state.stdgWin)) window.history.pushState({ stdgWin: 1 }, ''); };
  if (HAS_DOM && UI2 && window.MutationObserver && window.history && window.history.pushState) {
    let cur = null; const mine = () => !!(window.history.state && window.history.state.stdgWin), top = () => [...document.querySelectorAll('.overlay.show:not(.res2):not(.stdg-gate)')].pop() || null;
    const shut = o => { const x = o.querySelector('.mx') || [...o.querySelectorAll('button')].find(b => /닫기/.test(b.getAttribute('aria-label') || b.textContent) && b.offsetParent); if (x) x.click(); if (o.classList.contains('show')) o.classList.remove('show'); };
    new MutationObserver(() => { const o = top(); if (o && !cur && !mine() && !(navigator.userActivation && !navigator.userActivation.isActive)) window.history.pushState({ stdgWin: 1 }, ''); cur = o; }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class'] });
    addEventListener('popstate', () => { if (mine() || /^#(all|vs|me)$/.test(location.hash) && !window.history.state) return;   const o = top(); if (o) { shut(o); cur = top(); if (inner && inner.on()) innerStep(); } else if (inner && inner.on()) { inner.go(); if (inner.on()) innerStep(); } else window.history.back(); });
    addEventListener('pagehide', () => menuShow(false));
  }

  let tallMore = 0; const LIE = '(orientation: landscape) and (max-height: 520px) and (min-width: 560px)';

  function layFit(B) {
    const D = document.documentElement, lie = matchMedia(LIE), slim = matchMedia('(max-width: 599px)'); let busy = false, again = false, redo = false, t9 = 0;
    const core = () => { let t = 1e9, b = 0, l = 1e9, r = 0; const c = [...B.querySelectorAll('canvas, svg'), ...B.children].filter(x => x.getClientRects().length && x.getBoundingClientRect().height > 40); for (const x of c.length ? c : [B]) { const q = x.getBoundingClientRect(); t = Math.min(t, q.top); b = Math.max(b, q.bottom); l = Math.min(l, q.left); r = Math.max(r, q.right); } return { w: r - l, h: b - t }; };
    const poke = async () => { busy = true; dispatchEvent(new Event('resize')); await new Promise(f => setTimeout(f, 170)); await new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f))); busy = false; };
    const lay = async () => {
      if (busy) return; D.classList.toggle('stdg-lie', lie.matches);
      if (!lie.matches) { tallMore = 0; if (redo || B.style.maxWidth) { if (redo) D.classList.remove('stdg-tight'); redo = false; B.style.maxWidth = ''; await poke(); } if (!slim.matches) D.classList.remove('stdg-tight'); else if (!D.classList.contains('stdg-tight') && D.scrollHeight > innerHeight + 1) { D.classList.add('stdg-tight'); await poke(); } return; }
      D.classList.remove('stdg-tight'); B.style.maxWidth = ''; scrollTo(0, 0); if (redo) { redo = false; await poke(); } if (/auto|scroll/.test(getComputedStyle(B).overflowY)) return;
      for (let i = 0; i < 6; i++) {
        const c = core(), room = innerHeight - 12;
        if (c.h > room + 1) { if (tallMore > 0) { tallMore = Math.max(0, tallMore - (c.h - room)); await poke(); if (core().h < c.h - 1) continue; } B.style.maxWidth = Math.floor(Math.min(B.clientWidth, c.w) * room / c.h) + 'px'; await poke(); if (core().h > c.h - 1) break; }
        else if (room - c.h > 8 && B.parentNode.clientWidth && B.clientWidth - c.w > 8 && tallMore < 400) { tallMore += room - c.h; await poke(); if (core().h <= c.h + 1) break; } else break;
      }
      if ([...B.parentNode.children].some(e => e !== B && e.getClientRects().length && e.getBoundingClientRect().bottom > innerHeight + 1)) D.classList.add('stdg-tight');
    };
    const later = ms => { clearTimeout(t9); t9 = setTimeout(() => lay().then(() => { if (again && !busy) { again = false; redo = true; later(60); } }), ms); };
    D.classList.toggle('stdg-lie', lie.matches); addEventListener('load', () => later(60)); addEventListener('resize', e => { if (busy) { if (e.isTrusted) again = true; return; } D.classList.toggle('stdg-lie', lie.matches); later(260); }, true);
    document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.overlay, #newBtn')) later(420); }, true);
  }


  let handAt = null, handOn = false, handMore = false, handTwo = 0, handGone = 0, handBad = -1, handT = 0;
  const firstDays = () => { const s = load(pathSlug); return !SEE && !(s && s.finishes >= 3); };
  const handGet = () => { try { const v = handAt && handAt(); return !v ? null : Array.isArray(v) || v.nodeType ? { at: v } : v; } catch (e) { handGet.err = e; return null; } };
  const needHand = () => window.STDG_FIRST ? Promise.resolve() : needHand.p || (needHand.p = new Promise((ok, no) => { const s = document.createElement('script'); s.src = '../../shared/first.js?v=594ce592'; s.onload = ok; s.onerror = () => { needHand.p = null; no(); }; document.head.append(s); }));

  function handShow(wait, left) {
    clearTimeout(handT); handOn = true; handT = setTimeout(() => needHand().then(() => {
      if (!handOn) return; const v = document.querySelector('.overlay.show, .stdg-gate, .stdg-scene.show') || document.hidden ? null : handGet();
      if (!v || !window.STDG_FIRST.show(v)) { if (left > 0) handShow(120, left - 1); else { handOn = false; twoEnd(); } } else handMore = !!v.more;
    }).catch(() => { handOn = false; twoEnd(); }), wait);
  }
  const twoEnd = () => { if (handTwo) handGone += performance.now() - handTwo; handTwo = 0; };
  function handOff() { if (!handOn) return; const more = handMore; handOn = handMore = false; twoEnd(); clearTimeout(handT); if (window.STDG_FIRST) window.STDG_FIRST.hide(); if (handBad < 0) return; if (more) { handTwo = performance.now(); handShow(200, 200); return; } if (!PASS && !REPLAY && !SEE) { const d = get(); if (!d.hand) { d.hand = 1; save(d); } } }
  function firstHand(fn) {
    handAt = fn; if (!UI2 || REPLAY || SEE) return; const h = document.querySelector('details.help');
    if (h && !h.querySelector('.stdg-show')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn stdg-show'; b.textContent = '👆 첫 수 보여 줘'; b.onclick = () => { menuShow(false); if (handGet()) handShow(60, 20); else STDG.toast('지금은 짚어 줄 수가 없다. 새 판에서 다시 누르면 된다.'); }; h.append(b); }
    const d = load(pathSlug); if (PASS || kept(pathSlug) || (d && (d.finishes || d.hand))) return; handBad = 0; needHand().catch(() => {   }); const go = () => handShow(400, 80); document.readyState === 'complete' ? go() : addEventListener('load', go);
    addEventListener('resize', () => { if (handOn && window.STDG_FIRST) handShow(200, 20); });
  }

  function menuShow(on) {
    if (!menuEl || menuEl.classList.contains('show') === on) return;
    const away = v => { try { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); } finally { delete document.hidden; } };
    if (on) { menuFocus = document.activeElement; const set = menuEl.querySelector('.mset'), k = String(!!(goalNow && goalNow.m)); if (set.dataset.k !== k) { set.dataset.k = k; set.innerHTML = ''; set.appendChild(setRow()); } noteClear(); away(true); menuEl.classList.add('show'); try { menuEl.querySelector('.mx').focus({ preventScroll: true }); } catch (e) {   } }
    else { menuEl.classList.remove('show'); const h = menuEl.querySelector('details.help'); if (h) h.open = false; if (!document.hidden) away(false); if (menuFocus && document.contains(menuFocus)) try { menuFocus.focus({ preventScroll: true }); } catch (e) {   } }
  }



  const LOGMAX = 600, LOGKEY = PREFIX + 'log';
  function logGet() {
    let o = store.get(LOGKEY);
    if (o && typeof o === 'object' && Array.isArray(o.a)) { o.a = o.a.filter(x => Array.isArray(x) && typeof x[0] === 'number' && typeof x[1] === 'string'); o.d = o.d && typeof o.d === 'object' && !Array.isArray(o.d) ? o.d : {}; return o; }

    const a = []; eachGame((v, k) => { for (const x of v.recent || []) if (x && /^\d{4}-\d\d-\d\d$/.test(x.t) && typeof x.s === 'number') a.push([Math.floor(new Date(x.t + 'T12:00:00').getTime() / 1000), k, x.s, 0, 256]); });
    a.sort((x, y) => x[0] - y[0]); const d = {}; for (const x of a) { const k = dayKey(new Date(x[0] * 1000)); d[k] = d[k] || [0, 0]; d[k][0]++; }
    return { a, d };
  }
  function logPut(o) { store.put(LOGKEY, o); }

  function boardRef() { if (!cur) return ''; const c = roomCode(); if (c) return c; if (cur.kind === 'day' && CH && CH.day) return 'd' + CH.day + (curMode ? '~' + curMode : ''); return 's' + (cur.seed >>> 0).toString(36) + (curMode ? '~' + curMode : ''); }
  function logAdd(r, dayFirst, rep) {
    const o = logGet(), now = Date.now(), T = today(), room = cur && cur.kind !== 'free' && roomCode() ? roomGet(roomCode()) : null, me = room ? myName(room) : '';
    const other = r.calm ? '' : mailNow && mailNow.me ? mailNow.names[mailNow.me === 1 ? 1 : 0] || '친구' : room && (room.rows || []).some(x => x[0] !== me) ? leader(room, me)[0] : cur && cur.kind === 'challenge' && CH && CH.by ? CH.by : '';
    const fl = (r.win ? 1 : 0) | (r.draw ? 2 : 0) | (r.best ? 4 : 0) | (r.wbest ? 8 : 0) | (r.clean ? 16 : 0) | (!r.calm && cur && cur.kind === 'day' && CH && CH.day === T ? 32 : 0) | (other && !(mailNow && mailNow.me) ? 64 : 0) | (mailNow && mailNow.me ? 128 : 0) | (r.rival ? Math.min(3, r.rival.n) * 512 : 0);
    const e = [Math.floor(now / 1000), slugNow(), typeof r.score === 'number' ? r.score : null, r.secs || 0, fl, mbKey() === '_' ? '' : mbKey(), r.calm ? '' : rep || boardRef(), other];
    while (e.length > 5 && !e[e.length - 1]) e.pop();
    o.a.push(e); if (o.a.length > LOGMAX) o.a = o.a.slice(-LOGMAX);
    const day = o.d[T] = Array.isArray(o.d[T]) ? o.d[T] : [0, 0]; day[0]++; day[1] += Math.min(3600, r.secs || 0);
    const ks = Object.keys(o.d).sort(); for (const k of ks.slice(0, Math.max(0, ks.length - 400))) delete o.d[k];
    const yy = T.slice(0, 4); o.y = o.y && typeof o.y === 'object' && !Array.isArray(o.y) ? o.y : {}; const ym = o.y[yy] = o.y[yy] && typeof o.y[yy] === 'object' ? o.y[yy] : {}; ym[e[1]] = (ym[e[1]] | 0) + 1; if (r.best) ym._b = (ym._b | 0) + 1;
    logPut(o);
  }


  const YEAR0 = 2026;
  function yearStats(y) {
    const o = logGet(), Y = {}, of = k => Y[k] = Y[k] || {}, seen = {};
    for (const x of o.a) { const k = new Date(x[0] * 1000).getFullYear(), m = seen[k] = seen[k] || {}; m[x[1]] = (m[x[1]] | 0) + 1; if ((x[4] | 0) & 4) m._b = (m._b | 0) + 1; }
    for (const src of [seen, o.y && typeof o.y === 'object' ? o.y : {}]) for (const k of Object.keys(src)) for (const s of Object.keys(src[k] || {})) of(k)[s] = Math.max(of(k)[s] | 0, src[k][s] | 0);
    const by = {}; let bests = of(y)._b | 0;
    if (y === YEAR0) { const later = s => Object.keys(Y).reduce((a, k) => a + (+k > YEAR0 ? Y[k][s] | 0 : 0), 0); eachGame((v, s) => { const n = v.finishes - later(s); if (n > 0) by[s] = n; }); bests = Math.max(0, stampGet().bests - later('_b')); }
    else for (const s of Object.keys(of(y))) if (s !== '_b') by[s] = of(y)[s];
    const all = dailyCount(), m = {}, got = stampGet().got, top = Object.entries(by).sort((a, b) => b[1] - a[1])[0] || null;
    for (const d of Object.keys(all)) if (d.startsWith(y + '-')) m[d] = all[d];
    return { y, by, top, bests, fin: Object.values(by).reduce((a, n) => a + n, 0), games: Object.keys(by).length, dailyDays: Object.keys(m).length, fullDays: Object.keys(m).filter(d => m[d] >= 3).length, longest: longestStreak(m), stamps: STAMPS.filter(x => String(got[x[0]] || '').startsWith(y + '-')).map(x => x[1]) };
  }
  function logList(opt) {
    opt = opt || {}; const out = [], a = logGet().a, max = opt.limit || LOGMAX;
    for (let i = a.length - 1; i >= 0 && out.length < max; i--) {
      const x = a[i], fl = x[4] | 0, ref = typeof x[6] === 'string' ? x[6] : '';
      if ((opt.slug && x[1] !== opt.slug) || (opt.who && x[7] !== opt.who) || (opt.mode !== undefined && (x[5] || '') !== opt.mode)) continue;
      out.push({ i, t: x[0], day: dayKey(new Date(x[0] * 1000)), slug: x[1], v: typeof x[2] === 'number' ? x[2] : null, secs: x[3] | 0, win: !!(fl & 1), draw: !!(fl & 2), best: !!(fl & 4), wbest: !!(fl & 8), clean: !!(fl & 16), daily: !!(fl & 32), friend: !!(fl & 192), mail: !!(fl & 128), approx: !!(fl & 256), rv: (fl >> 9) & 3, mode: x[5] || '', ref, who: x[7] || '' });
    }
    return out;
  }

  function logUrl(e) {
    const base = 'games/' + e.slug + '/index.html', r = e.ref || '';
    if (/^[0-9A-Z]{4}-[0-9A-Z]{4}$/.test(r)) return STDG.room.url(r) || base;
    const m = r.match(/^([sd])([0-9a-z-]+)(?:~([\w.-]{1,20}))?$/); if (!m) return base;
    if (m[1] === 'd') return /^\d{4}-\d\d-\d\d$/.test(m[2]) ? base + '?day=' + m[2] + (m[3] ? '&mode=' + encodeURIComponent(m[3]) : '') : base;
    const n = parseInt(m[2], 36); return isFinite(n) && n >= 0 && n <= 4294967295 ? base + '?seed=' + n + (m[3] ? '&mode=' + encodeURIComponent(m[3]) : '') : base;
  }

  function repGet() { return store.get(PREFIX + 'rep') || {}; }
  function repAdd(r) {
    const v = HAS_DOM && window.__vs; if (!v || typeof v.moves !== 'function' || typeof v.opts !== 'function') return '';
    try {
      const mv = v.moves().map(mailTok).filter(Boolean); if (mv.length < 2) return '';
      const all = repGet(), id = 'r' + Date.now().toString(36); all[id] = [slugNow(), String(v.opts() || '').replace(/[^0-9A-Za-z_-]/g, '').slice(0, 24), mv.join('.'), Math.floor(Date.now() / 1000), r.draw ? 'd' : r.win ? 'w' : 'l', mailNow && mailNow.me ? mailNow.names[mailNow.me === 1 ? 1 : 0] || '친구' : goalNow && goalNow.vs ? RIVALS[goalNow.vs - 1][1] : ''];
      for (const k of Object.keys(all).sort((a, b) => (all[b][3] || 0) - (all[a][3] || 0)).slice(20)) delete all[k];
      return store.put(PREFIX + 'rep', all) ? id : '';
    } catch (e) { return ''; }
  }

  function repNow() {
    const v = HAS_DOM && window.__vs; if (!v || typeof v.moves !== 'function' || typeof v.opts !== 'function' || !v.over || !v.over()) return '';
    const mv = v.moves().map(mailTok).filter(Boolean).join('.'), x = lastResult && lastResult.rep && repGet()[lastResult.rep]; return mv.includes('.') ? 'replay.html?g=' + slugNow() + '&o=' + encodeURIComponent(String(v.opts() || '').replace(/[^0-9A-Za-z_-]/g, '').slice(0, 24)) + '&m=' + mv + (x && x[2] === mv ? '&w=' + x[4] : '') : '';
  }
  function repUrl(id) { const x = repGet()[id]; return x ? 'replay.html?g=' + x[0] + '&o=' + encodeURIComponent(x[1]) + '&m=' + x[2] + '&w=' + x[4] + (x[5] ? '&v=' + encodeURIComponent(x[5]) : '') : 'index.html'; }



  const GN = 24, GHRE = /^[hl][0-9a-z]{1,6}(\.-?[0-9a-z]{0,6}){24}$/, NOGHOST = ['liar-baseball', 'arrow-escape'];
  let ghPts = [], ghBad = false, ghNow, ghX = 0, ghY = 0, ghSaid = false, lastProg = null;
  const ghKey = () => slugNow() + '|' + mbKey();
  function ghosts() { return store.get(PREFIX + 'ghost') || {}; }
  function ghReset() { ghPts = []; ghBad = false; ghNow = undefined; ghX = ghY = 0; lastProg = null; if (HAS_DOM) { const m = document.querySelector('.topbar .stdg-gh'); if (m) m.remove(); } }
  function ghEnc(pts, X, low) {
    if (pts.length < 3 || !(X > 0)) return '';
    const v = []; let k = 0, last = 0;
    for (let i = 1; i <= GN; i++) { const x = X * i / GN; while (k < pts.length && pts[k][0] <= x + 1e-9) last = pts[k++][1]; v.push(Math.round(last)); }
    if (low) v[GN - 1] = 100;
    if (new Set(v).size < 3) return '';
    let p = 0; return (low ? 'l' : 'h') + Math.round(X * (low ? 1 : 100)).toString(36) + '.' + v.map(x => { const d = x - p; p = x; return d === 0 ? '' : (d < 0 ? '-' : '') + Math.abs(d).toString(36); }).join('.');
  }
  function ghDec(str) {
    if (typeof str !== 'string' || str.length > 220 || !GHRE.test(str)) return null;
    const a = str.slice(1).split('.'), X = parseInt(a[0], 36), low = str[0] === 'l', v = [0]; if (!(X > 0)) return null;
    for (const t of a.slice(1)) v.push(v[v.length - 1] + (t === '' ? 0 : t[0] === '-' ? -parseInt(t.slice(1) || '0', 36) : parseInt(t, 36)));
    return { low, X: low ? X : X / 100, v };
  }
  const ghAt = (g, x) => g.v[Math.max(0, Math.min(GN, Math.floor(x / g.X * GN + 1e-6)))];

  function ghPick() {
    const dir = goalNow && goalNow.m ? goalNow.dir : null; if (!dir || PASS || setGet().ghost === 0 || NOGHOST.includes(slugNow())) return null;
    let who = '', g = null;
    if (cur && cur.kind !== 'free' && CH && CH.room && !modeOff()) {
      const room = roomGet(CH.room), me = room && myName(room); let top = null;
      for (const [n, x] of Object.entries((room && room.gh) || {})) if (n !== me && Array.isArray(x) && typeof x[0] === 'number' && better(x[0], top, dir)) { const d = ghDec(x[1]); if (d && d.low === (dir === 'low')) { top = x[0]; who = n; g = d; } }
    }
    if (!g) { const x = ghosts()[ghKey()]; if (Array.isArray(x)) { g = ghDec(x[1]); if (g && g.low !== (dir === 'low')) g = null; } }
    return g ? { g, who } : null;
  }
  function ghTick() {
    if (!playing || !goalNow || !goalNow.m || liveNow === null || lastProg === null) return;
    const low = goalNow.dir === 'low', x = low ? liveNow : lastProg, y = low ? lastProg * 100 : liveNow, L = ghPts[ghPts.length - 1];
    if (!low && L && x < L[0] - .02) ghBad = true;
    while (ghPts.length && ghPts[ghPts.length - 1][0] >= x) ghPts.pop();
    if (x >= 0 && ghPts.length < 4000) ghPts.push([x, y]);
    ghX = x; ghY = y;
    if (ghNow === undefined) { ghNow = ghPick(); if (ghNow && ghNow.who && !ghSaid && HAS_DOM) { ghSaid = true; topNote('👻', ghNow.who + '의 그림자', '이 판을 하던 때 그대로 따라온다. ▲ 앞섬, ▼ 뒤짐', false, 3600); } }
    if (!HAS_DOM) return;
    const bar = document.querySelector('.topbar'); let m = bar && bar.querySelector('.stdg-gh');
    if (!ghNow || !low || !bar) { if (m) m.remove(); return; }
    if (!m) { m = document.createElement('i'); m.className = 'stdg-gh'; m.setAttribute('aria-hidden', 'true'); bar.appendChild(m); }
    m.style.left = Math.max(0, Math.min(100, ghAt(ghNow.g, x))) + '%';
  }

  function ghText() {
    if (!ghNow || ghNow === undefined || !playing || ghPts.length < 2) return null;
    const g = ghNow.g, who = ghNow.who ? ghNow.who + '의 그림자' : '지난 최고의 나', done = g.low && ghX > g.X;
    if (done) return { short: '👻 끝냄', full: ' ' + who + (ghNow.who ? '는' : '는') + ' 이미 끝냈다.' };
    const d = Math.round((ghY - ghAt(g, ghX)) * 10) / 10, u = g.low ? '%' : (goalNow.unit || '점');
    return d === 0 ? { short: '👻 나란히', full: ' ' + who + '와 나란히 간다.' } : { short: '👻 ' + (d > 0 ? '▲' : '▼') + fmt(Math.abs(d)) + (g.low ? '%' : ''), full: ' ' + who + '보다 ' + fmt(Math.abs(d)) + u + ' ' + (d > 0 ? '앞섰다.' : '뒤졌다.') };
  }

  function ghSave(r) {
    if (!goalNow || !goalNow.m || typeof r.score !== 'number' || ghBad || NOGHOST.includes(slugNow())) return '';
    const low = goalNow.dir === 'low'; if ((low && r.win === false) || goalNow.dir !== r.dir) return '';
    const enc = ghEnc(ghPts, low ? r.score : Math.max(...ghPts.map(p => p[0]), 0), low); if (!enc) return '';
    const all = ghosts(), k = ghKey(), old = all[k];
    if (!Array.isArray(old) || !ghDec(old[1]) || better(r.score, old[0], r.dir)) { delete all[k]; all[k] = [r.score, enc, today()]; const ks = Object.keys(all); for (const x of ks.slice(0, Math.max(0, ks.length - 80))) delete all[x]; store.put(PREFIX + 'ghost', all); }
    return enc;
  }

  function ghRoom(room, name, score, enc, dir) {
    const gh = Object.assign({}, room && room.gh && typeof room.gh === 'object' ? room.gh : {}); if (!enc || !ghDec(enc) || typeof score !== 'number') return gh;
    if (!Array.isArray(gh[name]) || better(score, gh[name][0], dir)) gh[name] = [score, enc];
    const ks = Object.keys(gh).sort((a, b) => dir === 'low' ? gh[a][0] - gh[b][0] : gh[b][0] - gh[a][0]); for (const k of ks.slice(3)) if (k !== name) delete gh[k];
    return gh;
  }


  function sers() { return store.get(PREFIX + 'series') || {}; }
  function serPut(id, o) { const all = sers(); all[id] = Object.assign({}, all[id] || {}, o); const ks = Object.keys(all).sort((a, b) => (all[b].t || 0) - (all[a].t || 0)); for (const k of ks.slice(12)) delete all[k]; store.put(PREFIX + 'series', all); }
  const serId = codes => hashStr(codes.join('.')).toString(36);
  function serMake(codes, by) { codes = (codes || []).map(c => (decodeRoom(c) || {}).code).filter(Boolean); if (codes.length !== 3 || new Set(codes).size !== 3) return null; const id = serId(codes), o = sers()[id]; serPut(id, { c: codes, t: Date.now(), by: by || (o && o.by) || '' }); return id; }

  function serView(id) {
    const s = sers()[id]; if (!s || !Array.isArray(s.c)) return null;
    const who = {}, meName = nickNow() || anonPeek() || '나';
    const rounds = s.c.map(code => {
      const rm = decodeRoom(code), room = roomGet(code) || {}, me = room.me ? myName(room) : meName, rows = ownRows(room, me), dir = room.d === 'low' ? 'low' : 'high';
      const list = rows.map(x => [x[0] === me ? '\u0001' : x[0], x[1]]), top = list.length > 1 ? list.reduce((b, x) => better(x[1], b, dir) ? x[1] : b, null) : null, win = top === null ? [] : list.filter(x => x[1] === top).map(x => x[0]);
      for (const x of list) { const p = who[x[0]] = who[x[0]] || { w: 0, n: 0 }; p.n++; if (win.length === 1 && win[0] === x[0]) p.w++; }
      const mine = list.find(x => x[0] === '\u0001');
      return { code, slug: rm ? rm.slug : room.s, rows: list.map(x => [x[0] === '\u0001' ? me : x[0], x[1], x[0] === '\u0001']), dir, unit: room.u || '', mine: mine ? mine[1] : null, win: win.map(x => x === '\u0001' ? me : x), tie: win.length > 1 };
    });
    if (!who['\u0001']) who['\u0001'] = { w: 0, n: 0 };
    const table = Object.keys(who).map(n => ({ name: n === '\u0001' ? meName : n, w: who[n].w, n: who[n].n, me: n === '\u0001' })).sort((a, b) => b.w - a.w || b.n - a.n || (b.me ? 1 : 0) - (a.me ? 1 : 0));
    const full = table.filter(x => x.n >= 3), mineN = who['\u0001'].n, next = rounds.find(x => x.mine === null) || null, over = full.length > 1;
    return { id, t: s.t || 0, by: s.by || '', rounds, table, mineN, next, over, winner: over ? (table[0].w === table[1].w ? 'tie' : table[0].me ? 'me' : table[0].name) : '', noted: !!s.n };
  }
  const serOf = code => { const all = sers(); return Object.keys(all).filter(k => Array.isArray(all[k].c) && all[k].c.includes(code)).sort((a, b) => (all[b].t || 0) - (all[a].t || 0))[0] || null; };

  function serSettle(id) { const v = serView(id); if (!v || !v.over || v.noted) return ''; serPut(id, { n: 1 }); rankAdd(v.winner === 'me' ? [['세 판 승부', 15], ['승부에서 이김', 15]] : [['세 판 승부', 15]]); return v.winner; }
  function serLink(id, name) {
    const s0 = sers()[id]; if (!s0) return ''; const u = new URL(PUBLIC), me = cleanName(name) || nickNow() || anonName();
    for (const code of s0.c) { const room = roomGet(code), old = room && myName(room); if (!room || !(room.rows || []).some(x => x[0] === old)) continue; const gh = room.gh && typeof room.gh === 'object' ? Object.fromEntries(Object.entries(room.gh).map(([k, x]) => [k === old ? me : k, x])) : {}; roomPut(code, { me, rows: mergeRows([], ownRows(room, me).map(x => [x[0] === old ? me : x[0], x[1]]), room.d || 'high'), gh }); roomAka(code, old, me); }
    const v = serView(id);
    u.searchParams.set('s3', v.rounds.map(x => x.code.replace('-', '')).join('.'));
    const ppl = {}; v.rounds.forEach((r, i) => r.rows.forEach(x => { const n = x[2] ? me : x[0]; (ppl[n] = ppl[n] || ['', '', ''])[i] = x[1]; }));
    const names = Object.keys(ppl).slice(0, 6); if (names.length) { u.searchParams.set('sr', names.map(n => cleanName(n) + '~' + ppl[n].join('~')).join('*')); u.searchParams.set('sd', v.rounds.map(r => r.dir === 'low' ? 'l' : 'h').join('')); u.searchParams.set('su', v.rounds.map(r => r.unit || '').join('~')); }
    const gh = v.rounds.map(r => { const room = roomGet(r.code) || {}, x = room.gh && room.gh[room.me || me]; return Array.isArray(x) ? x[1] : ''; }); if (gh.some(Boolean)) u.searchParams.set('sg', gh.join('~'));
    u.searchParams.set('by', me); u.searchParams.set('pf', pfOf(me)); if (UI2) u.searchParams.set('ui', '2'); return u.toString();
  }

  function serTake(q) {
    const codes = String(q.get('s3') || '').split('.').map(c => (decodeRoom(c) || {}).code).filter(Boolean); if (codes.length !== 3) return null;
    const by = cleanName(q.get('by')), dirs = String(q.get('sd') || ''), us = String(q.get('su') || '').split('~').map(x => x.replace(/[<>&"']/g, '').slice(0, 4)), gh = String(q.get('sg') || '').split('~');
    const ppl = String(q.get('sr') || '').split('*').map(x => x.split('~')).filter(x => x.length === 4 && cleanName(x[0])).slice(0, 6);
    codes.forEach((code, i) => {
      const dir = dirs[i] === 'l' ? 'low' : 'high', room = roomGet(code) || {}, rows = ppl.filter(x => x[i + 1] !== '' && isFinite(+x[i + 1])).map(x => [cleanName(x[0]), +x[i + 1]]); if (!rows.length) return;
      const mineBy = by && by !== nickNow() && by !== anonPeek() ? rows.find(x => x[0] === by) : null, d = room.d || dir;
      roomPut(code, Object.assign({ s: decodeRoom(code).slug, rows: mergeRows(room.rows || [], rows, d), d }, us[i] ? { u: us[i] } : {}, mineBy && gh[i] ? { gh: ghRoom(room, by, mineBy[1], gh[i], d) } : {}));
    });
    sentTop(); return serMake(codes, by);
  }

  function serRow() {
    const code = cur && cur.kind !== 'free' ? roomCode() : null, id = code && serOf(code), v = id && serView(id); if (!v) return null;
    const won = serSettle(id), me = v.table.find(x => x.me), top = v.table.find(x => !x.me);
    return { id, v, won, text: '🏆 세 판 승부 ' + v.mineN + '/3' + (top && top.n ? ' · 나 ' + me.w + ' : ' + top.w + ' ' + top.name : '') + (won ? won === 'me' ? ' · 이겼다!' : won === 'tie' ? ' · 비겼다' : ' · 졌다' : ''), next: v.next ? (() => { const g = window.STDG_GAMES && window.STDG_GAMES.find(x => x.slug === v.next.slug); return { url: STDG.room.url(v.next.code), title: g ? g.title : '다음 게임' }; })() : null };
  }


  function passGet() { let p = store.get(PREFIX + 'pass'); return p && typeof p === 'object' && typeof p.slug === 'string' && Array.isArray(p.names) && p.names.length >= 2 && Array.isArray(p.rows) && Date.now() - (p.t || 0) < 3 * 3600e3 ? p : null; }
  function passPut(p) { if (p) store.put(PREFIX + 'pass', p); else store.del(PREFIX + 'pass'); }
  { const p = HAS_DOM && Q.get('pass') === '1' ? passGet() : null; if (p && p.slug === pathSlug && p.rows.length < p.names.length) PASS = p; }






  let seeOf = null;
  let resumeOf = null, resumeWas = '', resuming = false, resumeT = 0; const holdKey = () => PREFIX + slug + ':hold';
  function resumeSave() {
    if (!resumeOf) return; clearTimeout(resumeT); let s = null; try { s = resumeOf.get(); } catch (e) { return; }
    const t = s ? JSON.stringify(s) : ''; if (t === resumeWas) return; resumeWas = t; if (t) store.putRaw(holdKey(), '{"v":' + resumeOf.v + ',"t":' + Date.now() + ',"s":' + t + '}'); else store.del(holdKey());
  }
  function resumeDrop() { if (resumeOf && !resuming && !mailNow) { resumeWas = ''; store.del(holdKey()); } }
  function resume(o) {
    if (HAS_DOM && !REPLAY) seeOf = { v: o.v || 1, get: o.get }; if (!HAS_DOM || REPLAY || PASS || CH || SH || !store.ok) return false;
    if (!resumeOf) { const later = () => { clearTimeout(resumeT); resumeT = setTimeout(resumeSave, 150); }; for (const t of ['pointerup', 'keyup', 'click']) document.addEventListener(t, later, true); addEventListener('pagehide', resumeSave); document.addEventListener('visibilitychange', () => { if (document.hidden) resumeSave(); }); }
    resumeOf = { v: o.v || 1, get: o.get }; if (mailNow || Q.get('vs') === 'mail') return false;   const x = store.get(holdKey()); if (!x) return false; let ok = false;
    if (x.v === resumeOf.v && isPlain(x.s) && (SEE || Date.now() - x.t < 60 * 864e5)) { resuming = true; try { ok = o.set(x.s) !== false; } catch (e) { ok = false; } resuming = false; }
    if (ok) { resumeWas = JSON.stringify(x.s); tipUsed = x.s.hints > 0; } else store.del(holdKey());
    if (ok && !o.get()) { resumeWas = ''; store.del(holdKey()); }
    if (ok && o.two && x.s.cpu && Q.get('vs') === 'two') STDG.overlay('새 판을 시작할까?', '컴퓨터와 두던 판은 없어진다.', [{ label: '계속 두기' }, { label: '둘이 두기', primary: true, onClick: o.two }]);
    return ok;
  }



  const seeText = x => typeof x === 'string' ? !/[<>&`"'\\]/.test(x) : !x || typeof x !== 'object' || Object.keys(x).every(k => seeText(k) && seeText(x[k]));
  const SEEMAX = 6000, seeSafe = t => { if (typeof t !== 'string' || t.length > SEEMAX || /[<>&`]/.test(t)) return false; let v; try { v = JSON.parse(t); } catch (e) { return seeText(t); } return seeText(v); };
  const SEEQ = { seed: /^\d{1,10}$/, day: /^\d{4}-\d\d-\d\d$/, mode: /^[\w.-]{1,20}$/, vs: /^two$/, m: /^[\w~.-]{1,6000}$/ };
  let seatOf = null;

  let seeWas = null, seeEnd = false, seeBase = null;
  const seeDrop = () => { seeWas = seeBase = null; seeEnd = false; };

  function seeNow() {
    const pre = PREFIX + slugNow() + ':', K = KEPT[slugNow()], o = { s: {}, q: {}, k: null, hold: '', old: '', b: '', live: !K && !seeOf, d: dayAt, r: luckAt, w: luckMark ? 1 : 0 }; let old = '';
    for (const key of allKeys()) if (key.startsWith(pre)) {
      const v = store.raw(key), n = key.slice(pre.length); if (v === null || v.slice(0, 5) === 'data:') continue;   if (n === 'hold') { old = v; continue; }
      o.s[n] = v; if (K && K[0].test(n)) { o.b += v; try { if (!o.live) o.live = !!K[1](JSON.parse(v)); } catch (e) {   } }
    }
    if (mailNow) { o.q.m = mailStr(mailNow); return o; }
    try { if (seatOf) o.k = JSON.parse(JSON.stringify(seatOf.get())); } catch (e) {   }
    if (o.k !== null) o.live = true;

    if (seeOf) try { const x = resumeOf || seeOf.get() ? seeOf.get(true) : null; if (x) { o.b = o.hold = JSON.stringify(x); o.live = true; } } catch (e) { if (resumeOf) o.old = old; }
    if (cur) { if (cur.kind === 'day' && CH && CH.day) o.q.day = CH.day; else o.q.seed = String(cur.seed >>> 0); if (curMode) o.q.mode = curMode; } if (Q.get('vs') === 'two') o.q.vs = 'two';
    return o;
  }

  const seeVs = () => { const v = window.__vs; return v && typeof v.over === 'function' ? !!v.over() : null; }, seeDone = () => { try { const o = seeVs(); return o === null ? seeEnd : o; } catch (e) { return seeEnd; } };
  let seeHand = -1e9;
  function seeStep(e) {
    if (e.type !== 'click') seeHand = performance.now(); else if (performance.now() - seeHand < 1000 && e.isTrusted) return;
    if (window.__vs) { if (seeDone()) return; seeEnd = false; } const n = seeNow(); if (seeEnd) { if (seeBase === null) seeBase = n.b; if (n.b === seeBase || !n.live) return; seeEnd = false; }
    if (n.live || !seeWas) seeWas = n;
  }
  if (HAS_DOM && pathSlug && !SEE && !REPLAY) for (const t of ['pointerdown', 'keydown', 'click']) document.addEventListener(t, e => { try { seeStep(e); } catch (e) {   } }, true);

  function seeHold(j) { const x = JSON.parse(j), t = () => JSON.stringify({ v: seeOf.v, t: Date.now(), s: x }); for (const h of ['hist', 'h']) while (Array.isArray(x[h]) && x[h].length && t().length > SEEMAX) x[h] = x[h].slice(Math.ceil(x[h].length / 4)); return t(); }
  function seeMake() {
    if (resumeOf) resumeSave(); const n = seeNow(), x = seeDone() && seeWas && !n.hold && !mailNow ? seeWas : n, s = {}; let q = Object.assign({}, x.q), lost = !seeText(x.k);
    const put = (k, v) => { if (seeSafe(v)) s[k] = v; else lost = true; }; for (const k of Object.keys(x.s)) put(k, x.s[k]); if (x.hold) put('hold', seeHold(x.hold)); else if (x.old) put('hold', x.old);
    if (s.hold) q = {}; for (const k of Object.keys(q)) if (!SEEQ[k].test(q[k])) { delete q[k]; lost = true; }
    return { c: lost ? 1 : undefined, g: slugNow(), v: VER, d: x.d, r: x.r, w: x.w, k: x.k === null ? undefined : x.k, u: two() ? 2 : 1, q, b: BUILT, s };
  }
  const zip = (u, how) => new Response(new Blob([u]).stream().pipeThrough(how)).arrayBuffer().then(b => new Uint8Array(b));
  async function seePack(o) {
    let u = new TextEncoder().encode(JSON.stringify(o)), k = 'a', s = ''; if (typeof CompressionStream === 'function') try { u = await zip(u, new CompressionStream('deflate-raw')); k = 'b'; } catch (e) {   }
    for (const c of u) s += String.fromCharCode(c); return k + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  async function seeRead(c) {
    let u = Uint8Array.from(atob(c.slice(1).replace(/-/g, '+').replace(/_/g, '/')), x => x.charCodeAt(0)); if (c[0] === 'b') u = await zip(u, new DecompressionStream('deflate-raw'));
    const v = JSON.parse(new TextDecoder().decode(u)), o = { g: pathSlug, s: {}, q: {} }; if (!isPlain(v) || v.g !== pathSlug) throw Error('다른 게임의 판');
    if (/^\d{4}-\d\d-\d\d$/.test(v.d)) o.d = v.d; if (v.r === (v.r | 0)) o.r = v.r; if (v.w === 1) o.w = 1; o.v = v.v > 0 && v.v < 1000 ? v.v | 0 : VER; if (v.k !== undefined && seeText(v.k)) o.k = v.k; o.u = v.u === 2 ? 2 : 1; o.b = String(v.b || '').replace(/[^\w .:+-]/g, '').slice(0, 40);
    if (isPlain(v.q)) for (const k of Object.keys(SEEQ)) if (typeof v.q[k] === 'string' && SEEQ[k].test(v.q[k])) o.q[k] = v.q[k]; if (isPlain(v.s)) for (const k of Object.keys(v.s)) if (/^[\w:.-]{1,60}$/.test(k) && seeSafe(v.s[k])) o.s[k] = v.s[k];
    return o;
  }

  function seeFail(h, t) { const go = () => location.replace(location.pathname); STDG.overlay(h, t, [{ label: '이 게임 하기', primary: true, onClick: go }], { onEsc: go }); }
  function seeOpen() {
    const R = document.documentElement; R.style.visibility = 'hidden';
    seeRead(seeCode).then(o => { let n = 1; try { while (sessionStorage.getItem('stdg-see' + n) !== null) n++; sessionStorage.setItem('stdg-see' + n, JSON.stringify(o)); } catch (e) { throw Error('저장'); } location.replace(location.pathname + '?' + new URLSearchParams(Object.assign({ see: String(n), ui: String(o.u) }, o.q))); })
      .catch(e => { R.style.visibility = ''; seeFail('판을 읽지 못했다', e.message === '저장' ? '이 브라우저는 저장이 막혀 있어 받은 판을 펴지 못한다. 다른 브라우저로 연다.' : seeCode[0] === 'b' && typeof DecompressionStream !== 'function' ? '이 브라우저는 오래되어 받은 판을 풀지 못한다. 다른 브라우저로 연다.' : '주소가 잘린 채 온 것 같다. 받은 글을 통째로 다시 복사해 연다.'); });
  }

  function devText() {
    const u = navigator.userAgent, m = re => (re.exec(u) || [])[1] || '', pad = /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1), fs = Math.round(parseFloat(getComputedStyle(document.documentElement).fontSize));
    const os = pad ? '아이패드 ' + m(/(?:OS|Version)[ /]([\d_.]+)/) : /iPhone|iPod/.test(u) ? '아이폰 iOS ' + m(/OS ([\d_]+)/).replace(/_/g, '.') : /Android/.test(u) ? '안드로이드 ' + m(/Android ([\d.]+)/) : /Windows/.test(u) ? '윈도' : /CrOS/.test(u) ? '크롬북' : /Macintosh/.test(u) ? '맥' : '리눅스';
    const app = /KAKAOTALK/i.test(u) ? '카카오톡 안' : /NAVER\(/.test(u) ? '네이버 앱 안' : /Instagram/.test(u) ? '인스타그램 안' : /FBAN|FBAV/.test(u) ? '페이스북 안' : / Line\//.test(u) ? '라인 안' : '';
    const br = [['삼성 인터넷', /SamsungBrowser\/(\d+)/], ['웨일', /Whale\/(\d+)/], ['엣지', /Edg\w*\/(\d+)/], ['파이어폭스', /(?:Firefox|FxiOS)\/(\d+)/], ['크롬', /(?:CriOS|Chrome)\/(\d+)/], ['사파리', /Version\/([\d.]+)/]].find(x => x[1].test(u));
    return [os.trim(), app, br ? br[0] + ' ' + m(br[1]) : '', '화면 ' + innerWidth + '×' + innerHeight, fs !== 16 ? '글자 ' + fs + 'px' : '', matchMedia('(prefers-color-scheme: dark)').matches ? '어두운 화면' : '', two() ? '새 화면' : ''].filter(Boolean).join(', ');
  }
  async function tellText() {
    const n = new Date(), p = x => String(x).padStart(2, '0'); let code = ''; try { code = await seePack(seeMake()); } catch (e) {   } const part = seePart();
    const er = errList().filter(x => (x.slug || slugNow()) === slugNow() && n - x.t < 36e5).slice(0, 2).map(x => '오류: ' + x.text);
    const rep = repNow();
    return ['[이 판 알리기] ' + gameName() + ' (' + slugNow() + ')', '이상한 점: ', '판 주소: ' + PUBLIC + 'games/' + slugNow() + '/index.html' + (code ? '#see=' + code : ''), ...(part ? ['(판이 길어 주소에 다 담지 못했다)'] : []), ...(rep ? ['복기: ' + PUBLIC + rep] : []), '사이트: ' + (BUILT || '시험판'), '기기: ' + devText(), '때: ' + n.getFullYear() + '-' + p(n.getMonth() + 1) + '-' + p(n.getDate()) + ' ' + p(n.getHours()) + ':' + p(n.getMinutes())].concat(er).join('\n');
  }
  const seePart = () => { try { return !!seeMake().c; } catch (e) { return true; } };
  async function tellOpen() {
    const text = await tellText(), val = () => overlayEl.querySelector('.stdg-tellbox').value, copy = async () => { STDG.toast(await copyText(val()) ? '복사했다. ' + (CONTACT ? '메일이나 ' : '') + '채팅창에 붙여 넣어 보내면 된다.' : '복사가 안 된다. 글을 길게 눌러 복사한다.'); };
    const mail = { label: '메일로 보내기', primary: true, keep: true, onClick: () => { location.href = 'mailto:' + CONTACT + '?subject=' + encodeURIComponent('이 판 알리기: ' + gameName()) + '&body=' + encodeURIComponent(val()); } }, send = { label: '보내기', keep: true, onClick: async () => { try { await navigator.share({ text: val() }); } catch (e) { if (!e || e.name !== 'AbortError') copy(); } } };
    STDG.overlay('이 판 알리기', '아래 글을 ' + (CONTACT ? '' : '이 게임을 알려 준 사람에게 ') + '보내면 같은 판을 그대로 펴서 본다. 저절로 보내지 않는다.', (CONTACT ? [mail] : []).concat([{ label: '글 복사', primary: !CONTACT, keep: true, onClick: copy }], navigator.share ? [send] : [], [{ label: '닫기' }]), { keepResult: true });
    const ex = overlayEl.querySelector('.stdg-extra'), t = document.createElement('textarea'), s = document.createElement('p'); t.className = 'stdg-tellbox'; t.rows = 7; t.spellcheck = false; t.setAttribute('aria-label', '보낼 글'); t.value = text; s.className = 'stdg-tellnote'; s.textContent = (seePart() ? '판이 길어 주소에 다 담지 못했다. 화면 사진을 함께 보내면 좋다. ' : '') + '무엇이 이상했는지 한 줄 적으면 좋다. 이름은 들어 있지 않다. 판 주소에는 이 게임에서 깬 단계와 기록이 들어 있다.'; ex.append(t, s);
  }

  function rivalOf(r, was) {
    const raw = goalNow.vs ? (r.win ? goalNow.vs : 0) : typeof r.score === 'number' && goalNow.dir === r.dir && !(r.dir === 'low' && r.win === false) ? rivalN(goalNow, r.score) : 0, n = r.help > 0 ? 0 : raw;
    return { n, was, m: goalNow.m, dir: goalNow.dir, vs: goalNow.vs, u: goalNow.unit || '', fresh: [], tip: n < raw ? raw : 0 };
  }

  function lateFrame() { const ov = overlayEl; if (!(ov && ov.classList.contains('show') && !ov.querySelector('.stdg-rec'))) return; resultSaved = [ov.querySelector('h2').textContent, ov.querySelector('p').textContent, null]; addRoundButtons(ov.querySelector('.controls')); resultFrame(ov); lastFinish = 0; }

  function bareFinish(r) {
    playing = false; touched = false; wakeOff(); noteClear(); r = Object.assign({}, r || {}); const own = typeof r.secs === 'number' && r.secs > 0;
    r.bare = true; r.stamps = []; r.dir = r.dir || 'high'; r.unit = r.unit || '점'; if (typeof r.score !== 'number' || !isFinite(r.score)) r.score = null; r.key = mbKey(); r.onDay = today();
    r.secs = own ? Math.round(r.secs) : startAt && Date.now() - startAt < 3 * 3600e3 ? Math.max(1, Math.round((Date.now() - startAt) / 1000)) : null; startAt = 0; if (goalNow) r.rival = rivalOf(r, 3);
    lastFinish = Date.now(); lastResult = r; lastCur = cur; foeHide(); if (r.win) { wave(1); setTimeout(() => { sfx('win'); buzz('win'); }, 180); }
    say('판이 끝났다.' + (r.score !== null ? ' 기록 ' + fmt(r.score) + r.unit + '.' : '') + ' ' + NOSAVE); liveNow = null; liveHold = 0; banner(); lateFrame();
  }

  const RECSAY = /(첫|새)( 최고| 최단)? ?(기록|점수)/;
  function bareText(t) { return String(t || '').split('\n').map(l => { if (!RECSAY.test(l)) return l; const x = l.split(' · ').map(y => (y.match(/[^.!]+[.!]*/g) || []).map(z => z.trim()).filter(z => z && !RECSAY.test(z)).join(' ')).filter(Boolean).join(' · '); return x || null; }).filter(l => l !== null).join('\n'); }


  const CALMKEY = 'stdg-calm', CALMSAY = '시간 없이 한 판은 맞수, 랭크, 친구 방에 올리지 않는다'; let calmOn = false;
  const calmGet = () => { const o = store.get(CALMKEY), v = o && typeof o === 'object' ? o[slugNow()] : null; return Array.isArray(v) ? v : [0, null, 'high', '']; };
  function calmFinish(r) {
    resumeDrop(); playing = false; touched = false; wakeOff(); noteClear(); r = Object.assign({}, r || {}); const own = typeof r.secs === 'number' && r.secs > 0;
    r.calm = true; r.stamps = []; r.dir = r.dir || 'high'; r.unit = r.unit || '점'; if (typeof r.score !== 'number' || !isFinite(r.score)) r.score = null; r.key = mbKey(); r.onDay = today();
    r.secs = own ? Math.round(r.secs) : startAt && Date.now() - startAt < 3 * 3600e3 ? Math.max(1, Math.round((Date.now() - startAt) / 1000)) : null; startAt = 0;
    try { if (localStorage.getItem(PREFIX + 'rank') === null) rankPut(rankGet()); if (localStorage.getItem(LOGKEY) === null) logPut(logGet()); } catch (e) {   }
    const d = get(), c = calmGet(), hit = r.score !== null && !(r.score === 0 && r.dir !== 'low') && better(r.score, c[1] === null ? undefined : c[1], r.dir); r.cprev = c[1]; r.chit = hit;
    const all = store.get(CALMKEY) || {}; all[slugNow()] = [c[0] + 1, hit ? r.score : c[1], r.dir, r.unit]; store.put(CALMKEY, all);
    d.finishes++; if (r.win) d.wins++; d.last = Date.now(); const ok = d.finishes === 1 ? openGet() : null; save(d);
    if (ok && !ok.all) { if (ok.keys < 3) { ok.keys++; openPut(ok); newKeyAt = Date.now(); } else keyFullAt = Date.now(); }
    journeyTick(r); logAdd({ win: r.win, secs: r.secs, score: null, calm: true }, false, '');
    lastFinish = Date.now(); lastResult = r; lastCur = cur; resAt = Date.now(); setTimeout(noteFlush, 3100); foeHide(); if (r.win) { wave(1); setTimeout(() => { sfx('win'); buzz('win'); }, 180); }
    say('판이 끝났다.' + (r.score !== null ? ' 기록 ' + fmt(r.score) + r.unit + '.' : '') + ' ' + CALMSAY + '.'); liveNow = null; liveHold = 0; banner(); lateFrame();
  }
  function passFinish(r) {
    playing = false; touched = false; wakeOff();
    r = Object.assign({}, r || {}); r.guest = true; r.dir = r.dir === 'low' ? 'low' : 'high'; r.unit = r.unit || '점';
    if (typeof r.score !== 'number' || !isFinite(r.score) || (r.dir === 'low' && r.win === false)) r.score = null;
    if (!passDone) { passDone = true; const p = passGet(); if (p && p.slug === pathSlug && p.rows.length < p.names.length) { p.rows.push([p.names[p.rows.length], r.score]); p.dir = r.dir; p.unit = r.unit; p.t = Date.now(); passPut(p); } }
    lastFinish = Date.now(); lastResult = r; lastCur = cur;
    if (HAS_DOM) { sfx('win'); buzz('win'); }
    liveNow = null; liveHold = 0; banner();
    if (!HAS_DOM) return;
    if (overlayEl && overlayEl.classList.contains('show') && !overlayEl.querySelector('.stdg-pass')) { passFrame(overlayEl); lastFinish = 0; }
    setTimeout(() => { if (!(overlayEl && overlayEl.classList.contains('show') && overlayEl.querySelector('.stdg-pass'))) STDG.overlay('끝', r.score === null ? '기록이 안 남는 판이다.' : '기록 ' + fmt(r.score) + r.unit, [], { result: true }); }, 2600);  
  }

  function passFrame(el) {
    const p = passGet(); if (!p) return;
    const ex = el.querySelector('.stdg-extra'), ctr = el.querySelector('.controls'), foot = el.querySelector('.stdg-foot'), esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const low = p.dir === 'low', u = p.unit || '점', n = p.rows.length, N = p.names.length, done = n >= N, val = x => x[1] === null ? (low ? Infinity : -Infinity) : x[1];
    const order = p.rows.slice().sort((a, b) => low ? val(a) - val(b) : val(b) - val(a)), worst = order.length ? val(order[order.length - 1]) : 0, who = order.filter(x => val(x) === worst).map(x => x[0]);
    const box = document.createElement('div'); box.className = 'stdg-pass';
    let h = '<p class="ph">📱 당번 정하기 · ' + (done ? '모두 끝났다' : n + ' / ' + N + '명') + '</p><ol>';
    order.forEach(x => { const last = done && val(x) === worst; h += '<li' + (last ? ' class="last"' : '') + '><span>' + (order.findIndex(y => val(y) === val(x)) + 1) + '위 ' + esc(x[0]) + (last ? (who.length > 1 ? ' ← 한 판 더' : ' ← 당번') : '') + '</span><b>' + (x[1] === null ? '기록 없음' : fmt(x[1]) + esc(u)) + '</b></li>'; });
    h += '</ol><p class="pw">' + (!done ? '다음은 ' + esc(p.names[n]) + ' 차례. 폰을 넘기면 새 판이 나온다.' : who.length > 1 ? '꼴찌가 ' + who.length + '명이다: ' + who.map(esc).join(', ') + '. 이 사람들끼리 한 판 더!' : '오늘의 당번은 ' + esc(who[0]) + '.') + ' (' + (low ? '낮을수록' : '높을수록') + ' 좋다)</p>';
    box.innerHTML = h; const old = ex.querySelector('.stdg-pass'); if (old) old.remove(); ex.prepend(box);
    ctr.innerHTML = ''; foot.innerHTML = '';
    const btn = (label, primary, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (primary ? ' primary' : ''); b.textContent = label; b.onclick = fn; ctr.appendChild(b); return b; };
    const again = names => { passPut({ slug: p.slug, names, rows: [], t: Date.now() }); location.reload(); };
    if (!done) btn(p.names[n] + ' 시작', true, () => location.reload());
    else { if (who.length > 1 && who.length < N) btn('꼴찌끼리 한 판 더', true, () => again(who)); btn('모두 한 판 더', !(who.length > 1 && who.length < N), () => again(p.names)); }
    btn('그만하기', false, () => { passPut(null); location.href = '../../index.html'; });
    resultSaved = null;
  }


  let sentBy = ''; const sentTop = () => { if (sentBy) friendPut(sentBy, () => {}); };
  if (HAS_DOM && Q.get('pf') !== null) {
    const v = String(Q.get('pf')).split('~'), n = cleanName(v[0]), p = Math.floor(+v[1]), wp = Math.floor(+v[2]), wk = /^\d{4}-\d\d-\d\d$/.test(v[3] || '') ? v[3] : '', id = isTag(v[4]) ? v[4] : '', real = n && n !== '나' && n !== '친구';
    const rms = [Q.get('room'), Q.get('pv')].concat(String(Q.get('s3') || '').split('.')).map(decodeRoom).filter(Boolean), ml = pathSlug && String(Q.get('m') || '').split('~')[0].toUpperCase();
    try { const u = new URL(location.href); u.searchParams.delete('pf'); window.history.replaceState(null, '', u.toString()); } catch (e) {   }
    const note = (ic, t, s, ms) => setTimeout(() => topNote(ic, t, s, false, ms), 900);
    if (real && id && id !== store.raw(PREFIX + 'me')) wkHeard(v, id, n);
    if (real && id && id === store.raw(PREFIX + 'me')) {
      for (const rm of rms) { const room = roomGet(rm.code); if (!room || !room.me) roomPut(rm.code, { s: rm.slug, me: n, rows: (room && room.rows) || [] }); else if (!friendAt(rm.code, n, friends())) roomAka(rm.code, n, room.me); }
    } else if (real && (n === nickNow() || n === anonPeek())) {
      if (id) note('👤', '보낸 사람의 이름이 나와 같다: ' + n, '내가 보낸 링크가 아니면 한 사람이 이름을 바꿔야 기록표에 따로 적힌다.', 5200);
    } else if (real && isFinite(p) && p >= 0 && p < 1e7) {

      const fs = friends(), cur = id && Object.keys(fs).find(k => isPlain(fs[k]) && [].concat(fs[k].id || []).includes(id)), tp = cur ? (fs[cur].tp || {})[id] : -1, stale = !!cur && cur !== n && (p < tp || (p === tp && n === fs[cur].was));
      const to = stale ? cur : n, mv = id && !stale ? friendMove(n, id) : null, aka = [];
      friendPut(to, o => {
        if (id) {
          o.id = [...new Set([].concat(o.id || [], id))].slice(-6); o.rn = Object.assign({}, o.rn); o.tp = Object.assign({}, o.tp, { [id]: Math.max(p, (o.tp || {})[id] || 0) });
          for (const [k, sl] of rms.map(x => [x.code, x.slug]).concat(ml && ml.length === 5 ? [[pathSlug + ':' + ml]] : [])) { const q = o.rn[k]; aka.push([k, q ? (q[0] === id ? q[1] : '') : mv && mv.one ? mv.was : ''], [k, stale ? n : '', sl]); o.rn[k] = [id, to]; }
        }
        if (!stale) { o.p = p; o.pt = Date.now(); if (badge(v[5]).t >= 0) o.b = badgeTxt(badge(v[5])); else delete o.b; if (wk && isFinite(wp) && wp >= 0 && wp <= p) { o.wp = wp; o.wk = wk; } } delete o.x; if (pathSlug) o.g = pathSlug;
      });
      sentBy = to; for (const [k, old, sl] of aka) roomAka(k, old, to, sl);
      const lv = levelOf(stale ? friends()[to].p || 0 : p); if (!UI2 || (!ml && (!rms[0] || rms[0].slug !== pathSlug || Q.get('at') !== null || Q.get('s3') !== null))) note(lv.icon, '보낸 사람: ' + to, mv ? '전에 쓰던 이름은 ' + mv.was + '. ' + (mv.one ? '친구 칸의 이름도 바꿨다.' : '친구 칸에 따로 적었다.') : '랭크 ' + lv.label + '. 친구 칸에 적었다.', mv ? 4600 : 3200);
    }
  }

  const PV = (() => { const rm = HAS_DOM && Q.get('pr') && decodeRoom(Q.get('pv')); if (!rm) return null; const x = roomGet(rm.code), d = Q.get('pd') === 'l' ? 'low' : 'high', u = (Q.get('pu') || '').replace(/[<>&"']/g, '').slice(0, 4); return roomPut(rm.code, Object.assign({ s: rm.slug, d, rows: mergeRows((x && x.rows) || [], parseRows(Q.get('pr')), d) }, u ? { u } : {})); })();
  const CH = (() => {
    const unit = (Q.get('unit') || Q.get('u') || '').replace(/[<>&"']/g, '').slice(0, 4) || null;
    const dir = Q.get('d') === 'l' ? 'low' : Q.get('d') === 'h' ? 'high' : null;
    const rm = decodeRoom(Q.get('room'));
    if (rm && rm.slug === pathSlug) {
      const local = roomGet(rm.code), d = dir || (local && local.d) || 'high';
      let rows = mergeRows((local && local.rows) || [], parseRows(Q.get('r')), d);
      const gq = String(Q.get('gh') || '').split('~'), gn = cleanName(gq[0]), gr = gn && gn !== nickNow() && gn !== anonPeek() ? rows.find(x => x[0] === gn) : null;
      if (rows.length || local) rows = roomPut(rm.code, Object.assign({ s: rm.slug, rows, d, u: unit || (local && local.u) || null }, gr && gq[1] ? { gh: ghRoom(local, gn, gr[1], gq[1], d) } : {})).rows; sentTop();
      return { seed: rm.seed, day: rm.day, mode: rm.mode, room: rm.code, rows, dir: d, unit: unit || (local && local.u) || null, target: null, by: '' };
    }
    const day = /^\d{4}-\d{2}-\d{2}$/.test(Q.get('day') || '') ? Q.get('day') : null;
    const raw = Q.get('seed'), seed = raw === null ? null : (/^\d+$/.test(raw) ? (Number(raw) >>> 0) : hashStr(raw));
    const t = Q.get('target'), target = t !== null && t !== '' && isFinite(+t) ? +t : null;
    const by = cleanName(Q.get('by'));
    const mode = (Q.get('mode') || '').replace(/[^\w.-]/g, '').slice(0, 20) || null;
    return seed !== null || day ? { seed, target, by, day, mode, unit, dir, room: null, rows: [] } : null;
  })();

  const shKey = k => String(k).replace(/[^0-9A-Za-z가-힣_.:-]/g, '').slice(0, 24) || '_';
  const SH = (() => {
    const t = Q.get('vt'); if (CH || !pathSlug || t === null) return null;
    const vs = /^v[123]$/.test(t) ? +t[1] : 0, v = !vs && t.trim() !== '' && isFinite(+t) && Math.abs(+t) < 1e9 ? +t : null; if (!vs && v === null) return null;
    return { vs, v, key: shKey(Q.get('vk') || '_'), dir: Q.get('vd') === 'l' ? 'low' : 'high', unit: (Q.get('u') || '').replace(/[<>&"']/g, '').slice(0, 4) };
  })();
  const shOn = (key, dir) => !!SH && SH.v !== null && SH.key === shKey(key) && (!dir || SH.dir === dir);
  function shareRec() {
    const r = lastResult; if (!r || r.guest) return {};
    if (typeof r.score === 'number' && !(r.dir === 'low' && r.win === false)) return { vt: r.score, vk: r.key === '_' ? null : shKey(r.key), vd: r.dir === 'low' ? 'l' : null, u: r.unit === '점' ? null : r.unit };
    return r.win && r.rival && r.rival.vs ? { vt: 'v' + r.rival.vs } : {};
  }
  if (HAS_DOM && SH) setTimeout(() => {
    if (SH.vs) { const R = RIVALS[SH.vs - 1]; topNote('👤', '친구가 ' + R[0] + ' ' + eul(R[1]) + ' 이겼다', '이번엔 내 차례다.', false, 5200); return; }
    const same = goalNow === null || shOn(mbKey()); topNote('👤', '친구의 기록 ' + fmt(SH.v) + (SH.unit || '점'), same ? '이 기록을 넘으면 이긴다.' : '다른 난이도에서 낸 기록이다. 그 난이도로 바꾸면 맨 위에 나온다.', false, 5200);
  }, 900);
  let curMode = null, cur = null, firstRound = true, lastFinish = 0, lastResult = null, lastCur = null, lastBestAt = 0, recBestAt = 0, startAt = 0;
  const mdTxt = day => { const [, m, dd] = String(day).split('-').map(Number); return m + '월 ' + dd + '일'; };
  const timeTxt = s => s < 60 ? s + '초' : Math.floor(s / 60) + '분' + (s % 60 ? ' ' + (s % 60) + '초' : '');

  function spark(vals, dir) {
    if (vals.length < 2) return '';
    const lo = Math.min(...vals), hi = Math.max(...vals), B = '▁▂▃▄▅▆▇█';
    return vals.map(v => { let k = hi === lo ? 0.5 : (v - lo) / (hi - lo); if (dir === 'low') k = 1 - k; return B[Math.round(k * 7)]; }).join('');
  }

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

  function roomCode() {
    if (!cur) return null;
    if (cur.kind !== 'free') return CH && CH.room && !modeOff() ? CH.room : null;
    return encodeRoom(slugNow(), curMode, cur.kind === 'day' ? CH.day : null, cur.kind === 'day' ? null : cur.seed);
  }

  function modeOff() { return !!(cur && cur.kind !== 'free' && CH && CH.mode !== null && CH.mode !== undefined && curMode !== null && curMode !== CH.mode); }
  function myName(room) { return (room && room.me && room.me !== '나') ? room.me : nickNow() || anonName(); }

  const ownRows = (room, me) => (room.rows || []).map(x => x[0] === '나' && room.me === '나' ? [me, x[1]] : x);
  function leader(room, me) { return room && (room.rows || []).find(r => r[0] !== me) || null; }
  let overlayEl = null, toastEl = null, toastTimer = null, lastFocus = null, onEsc = null, resultSaved = null, shownAt = 0, downAt = -1, holdT = 0, holdQ = [];

  const HOLD = 720;
  function unhold() { if (!holdT) return; clearTimeout(holdT); holdT = 0; overlayEl.classList.remove('hold'); shownAt = performance.now(); const q = holdQ; holdQ = []; q.forEach(f => f()); }
  function holdDrop() { if (holdT) clearTimeout(holdT); holdT = 0; holdQ = []; if (overlayEl) overlayEl.classList.remove('hold'); }
  const afterHold = f => { if (holdT) holdQ.push(f); else f(); };
  function ensureOverlay() {
    if (overlayEl) return overlayEl;
    overlayEl = document.createElement('div');
    overlayEl.className = 'overlay';
    overlayEl.setAttribute('role', 'dialog'); overlayEl.setAttribute('aria-modal', 'true'); overlayEl.setAttribute('aria-labelledby', 'stdgOvT');
    overlayEl.setAttribute('aria-describedby', 'stdgOvP');
    overlayEl.innerHTML = '<div class="card"><button type="button" class="ox">✕</button><h2 id="stdgOvT"></h2><p id="stdgOvP"></p><div class="stdg-extra"></div><div class="controls" style="margin:0"></div><div class="stdg-foot"></div></div>';
    document.body.appendChild(overlayEl);
    if (window.MutationObserver) { let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; dress(overlayEl); }); }).observe(overlayEl, { childList: true, subtree: true, characterData: true }); }
    vsDress();

    overlayEl.addEventListener('click', e => { if (e.detail > 0 && downAt <= shownAt && performance.now() - shownAt < 1500) { e.preventDefault(); e.stopPropagation(); } }, true);
    overlayEl.addEventListener('click', e => { if (e.target !== overlayEl || e.defaultPrevented || !overlayEl.classList.contains('res2') || overlayEl.classList.contains('hold')) return; STDG.hideOverlay(); peekOn(); });
    overlayEl.addEventListener('pointerdown', () => unhold(), true); document.addEventListener('keydown', e => { if (holdT) { e.preventDefault(); e.stopPropagation(); unhold(); } }, true);

    overlayEl.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); const f = onEsc; STDG.hideOverlay(); if (f) f(); return; }
      if (e.key !== 'Tab' || overlayEl.classList.contains('place')) return;
      const all = [...overlayEl.querySelectorAll('button, a[href], input, textarea, select, summary, [tabindex]:not([tabindex="-1"])')].filter(x => !x.disabled && x.offsetParent !== null);
      if (!all.length) return;
      const a = all[0], z = all[all.length - 1];
      if (e.shiftKey && (document.activeElement === a || !overlayEl.contains(document.activeElement))) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && (document.activeElement === z || !overlayEl.contains(document.activeElement))) { e.preventDefault(); a.focus(); }
    });
    return overlayEl;
  }


  const foldOn = new Map();
  function fold(id, name, sub, nodes, o) {
    o = o || {}; const d = document.createElement('details'), s = document.createElement('summary'), t = document.createElement('span'), box = document.createElement('div'); let tapped = false;
    d.className = 'stdg-fd' + (o.one ? ' one' : ''); d.dataset.fd = id; t.textContent = name; if (sub) { const m = document.createElement('small'); m.textContent = sub; t.append(' ', m); }
    if (o.group) d.setAttribute('name', o.group); s.append(t); box.append(...nodes); d.append(s, box); d.open = foldOn.has(id) ? foldOn.get(id) : !!o.open;
    s.addEventListener('click', () => { tapped = true; });
    d.addEventListener('toggle', e => { if (e.target !== d || !d.isConnected) return; foldOn.set(id, d.open); if (tapped && d.open) d.scrollIntoView({ block: 'nearest', behavior: lessMotion() ? 'auto' : 'smooth' }); tapped = false; });
    return d;
  }


  function bigFit() {
    const D = document.documentElement, pr = document.getElementById('stdgPr'), c = bigFit.c || (bigFit.c = document.createElement('canvas').getContext('2d')); c.font = '15px ' + getComputedStyle(pr).fontFamily; const k = pr.getBoundingClientRect().width / (c.measureText(pr.textContent).width || 1); bigFit.k = k > 1.15 ? k : 1; if (D.classList.contains('stdg-big') !== k > 1.15) { D.classList.toggle('stdg-big', k > 1.15); setTimeout(() => dispatchEvent(new Event('resize')), 0); }  
    const h = document.querySelector('.topbar h1'), v = document.querySelector('.topbar .stdg-vs'); if (!h) return; const set = (e, s) => { if (e.style.fontSize !== s) e.style.fontSize = s; }, rows = () => { const g = document.createRange(); g.selectNodeContents(h); return new Set([...g.getClientRects()].filter(q => q.width > 1).map(q => Math.round(q.top))).size; };
    const fit = (e, over, top, min) => { if (!over()) return; for (let f = top; f >= min; f--) { set(e, f + 'px'); if (!over()) return; } };
    set(h, ''); if (v) set(v, ''); if (k <= 1.15) return;
    fit(h, () => rows() > 2 || h.scrollWidth > h.clientWidth + 1, 17, 7); if (v && !v.hidden) { fit(v, () => v.scrollWidth > v.clientWidth + 1, 12, 6); }
  }
  if (UI2) addEventListener('DOMContentLoaded', () => {
    const pr = document.createElement('span'); pr.id = 'stdgPr'; pr.setAttribute('aria-hidden', 'true'); pr.textContent = '가나다라마바사아자차'; pr.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;pointer-events:none;font-size:15px;letter-spacing:0'; const box = document.createElement('div'); box.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; box.append(pr); document.body.append(box); bigFit();
    let w = 0; const go = () => { if (w) return; w = setTimeout(() => { w = 0; bigFit(); }, 16); }; if (window.ResizeObserver) new ResizeObserver(go).observe(pr); addEventListener('resize', go);
    const tb = document.querySelector('.topbar'); if (tb) new MutationObserver(() => { if (document.documentElement.classList.contains('stdg-big')) go(); }).observe(tb, { subtree: true, childList: true, characterData: true });
  });
  function gameName() { const h = HAS_DOM && document.querySelector('.topbar h1'); return (h && h.textContent.trim()) || (HAS_DOM ? document.title.split(' · ')[0] : ''); }
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) {   }
    try { const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e) { return false; }
  }
  function link(params, here) {
    const u = here ? new URL(location.href.split('?')[0].split('#')[0]) : new URL(PUBLIC + 'games/' + slugNow() + '/index.html'); if (UI2 && !here) u.searchParams.set('ui', '2');
    for (const [k, v] of Object.entries(params)) if (v !== null && v !== undefined && v !== '') u.searchParams.set(k, v);
    return u.toString();
  }

  const jong = t => { const s = String(t), c = s.charCodeAt(s.length - 1) - 0xAC00; return c >= 0 && c <= 11171 ? c % 28 !== 0 : /[013678]$/.test(s); }, eul = t => t + (jong(t) ? '을' : '를'), ro = t => { const s = String(t), c = s.charCodeAt(s.length - 1) - 0xAC00; return jong(s) && !(c >= 0 ? c % 28 === 8 : /[178]$/.test(s)) ? '으로' : '로'; };
  function jrGet() {
    let j = store.get(PREFIX + 'journey');
    if (!j || typeof j !== 'object' || !Array.isArray(j.asks) || typeof j.n !== 'number') return null;
    j.asks = j.asks.filter(a => a && typeof a.s === 'string'); j.cards = Array.isArray(j.cards) ? j.cards.filter(x => typeof x === 'string') : []; j.rv = j.rv === 2 || j.rv === 3 ? j.rv : 1; j.card = Array.isArray(j.card) ? j.card : ['🏮', '등불'];
    return j;
  }
  function jrPut(j) { store.put(PREFIX + 'journey', j); }
  const jrLeft = j => j.asks.filter(a => !a.d).length;

  function journeyTick(r) {
    const j = jrGet(); if (!j || j.done) return [];
    const a = j.asks.find(x => x.s === slugNow()), dayNow = cur && cur.kind === 'day' && CH && (CH.day === today() || CH.day === r.onDay); if (!a && !(dayNow && !jrLeft(j))) return [];
    const out = [];
    if (a && !a.d) { a.d = 1; out.push(['부탁', 10]); r.jr = { k: 'ask', i: a.i, w: a.w, n: j.asks.length - jrLeft(j), of: j.asks.length, fin: !jrLeft(j), rv: j.rv }; }
    else if (!jrLeft(j)) {
      j.tries = (j.tries | 0) + 1;
      const beat = !!(r.rival && r.rival.n >= j.rv), how = beat ? 'rival' : r.best ? 'best' : j.tries >= 3 ? 'grit' : '';
      if (how) {
        j.done = today(); if (!j.cards.includes(j.id)) j.cards.push(j.id); out.push(['장 끝냄', 30]);
        const o = openGet(); let key = false; if (!o.all && o.keys < 3) { o.keys++; openPut(o); key = true; }
        r.jr = { k: 'done', t: j.t, card: j.card, how, rv: j.rv, key, n: j.n + 1 };
      } else r.jr = { k: 'try', left: 3 - j.tries, rv: j.rv };
    } else return [];
    jrPut(j); return out;
  }

  function jrStrip(r) {
    const x = r && r.jr; if (!x) return null;
    const el = document.createElement('span'), R = RIVALS[(x.rv || 1) - 1], br = two() ? '\n' : ' · '; el.className = 'stdg-jr';
    if (x.k === 'ask') { el.classList.add('new'); el.textContent = '🏮 ' + x.i + ' ' + x.w + '의 부탁을 들어줬다 (' + x.n + '/' + x.of + ')' + (x.fin ? br + '이제 승부다. ' + R[0] + ' ' + eul(R[1]) + ' 넘거나 새 최고를 내면 이긴다' : ''); }
    else if (x.k === 'try') el.textContent = '🏮 승부는 아직이다' + br + R[0] + ' ' + eul(R[1]) + ' 넘거나 새 최고를 내야 한다 (' + x.left + '판 더 하면 그냥 보내 준다)';
    else {
      el.classList.add('new');
      el.append('🏮 ' + (x.how === 'rival' ? R[0] + ' ' + eul(R[1]) + ' 넘었다' : x.how === 'best' ? '새 최고를 냈다' : '세 판을 채웠다') + (two() ? br : '. ') + '\'' + x.t + '\'' + (jong(x.t) ? '을' : '를') + ' 끝냈다 · 엽서 ' + x.card[0] + (x.key ? ' · 🔑 열쇠 하나' : '') + ' ');
      const a = document.createElement('a'); a.href = '../../index.html#journey'; a.textContent = '이야기 ›'; el.append(a);
    }
    return el;
  }

  function jrNote() {
    if (PASS) { const p = PASS, n = p.rows.length; topNote('📱', p.names[n] + ' 차례', '당번 정하기 ' + (n + 1) + '/' + p.names.length + ' · 내 기록에는 안 남는다', false, 3600); return; }
    if (!HAS_DOM || !pathSlug || (cur && cur.kind !== 'free' && !(cur.kind === 'day' && CH && CH.day === today())) || mailNow || SH || !funStats().fin) return;  
    const j = jrGet(); if (!j || j.done) return; const a = j.asks.find(x => x.s === pathSlug); if (!a && !(cur && cur.kind === 'day' && !jrLeft(j))) return; const T = today();
    if (a && !a.d) { if (a.nt === T) return; a.nt = T; jrPut(j); topNote(a.i, a.w + '의 부탁', a.q, false, 4200); }
    else if (!jrLeft(j) && j.fn !== T) { j.fn = T; jrPut(j); const R = RIVALS[j.rv - 1]; topNote('🏮', '승부', '맞수 ' + R[0] + ' ' + eul(R[1]) + ' 넘거나 새 최고를 내면 \'' + j.t + '\' 장이 끝난다.', false, 4800); }
  }

  const RIVALS = [['🐢', '거북', 10], ['🐇', '토끼', 15], ['🦊', '여우', 25]];



  let foeEl = null, foeAt = 0, foeT = 0, foeRun = 0, foeHiN = 0; const foeSaid = {};
  function foeHide() { clearTimeout(foeT); if (foeEl) foeEl.classList.remove('show'); }
  function foe(kind, o) {
    o = o || {}; if (!HAS_DOM || !kind) return false; const n = o.n || (!mailNow && goalNow && goalNow.vs) || 0, A = window.STDG_ART, bar = document.querySelector('.topbar');
    if (kind === 'ow') foeRun = Math.max(1, foeRun + 1); else if (kind === 'hah') foeRun = Math.min(-1, foeRun - 1);
    if (!n || !A || !A.foe || !bar || PASS || REPLAY || document.hidden || (stampEl && stampEl.classList.contains('show')) || (overlayEl && overlayEl.classList.contains('show'))) return false;
    const now = Date.now(); if (!o.now && now - foeAt < 8000) return false;
    if (!o.n && kind === 'ow' && foeRun >= 3) { kind = 'cold'; foeRun = 0; } else if (!o.n && kind === 'hah' && foeRun <= -3) { kind = 'hot'; foeRun = 0; }
    if (!o.n || o.n === foeN) moodPut(kind);
    const k = n + kind, x = A.foe(n, kind, foeSaid[k] = k in foeSaid ? foeSaid[k] + 1 : Math.floor(luck() * 3)); if (!x) return false;
    if (!foeEl) { foeEl = document.createElement('div'); foeEl.className = 'stdg-foe'; foeEl.setAttribute('aria-hidden', 'true'); } if (foeEl.parentNode !== bar) bar.appendChild(foeEl);
    foeEl.innerHTML = x.face + '<span></span>'; const s = foeEl.lastChild; if (o.fact) { const b = document.createElement('b'); b.textContent = o.fact; s.append(b); } s.append(x.text);
    foeEl.classList.remove('show'); void foeEl.offsetWidth; foeEl.classList.add('show'); foeAt = now; clearTimeout(foeT); foeT = setTimeout(foeHide, 2200); return true;
  }

  const FOEPIC = ['', 'turtle', 'rabbit', 'fox'], MYPIC = ['fox', 'rabbit', 'cat', 'turtle', 'bear', 'duck']; let foeN = 0, moodT = 0, hfEl = null, sideOn = false; const PIC = {};
  const picUrl = (k, m) => { const P = window.STDG_PICS, id = k + '.' + (m || '') + (P && P.n); if (!PIC[id] && P) PIC[id] = 'url("data:image/svg+xml,' + encodeURIComponent(P.face(k, m || '').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')) + '")'; return PIC[id] || 'none'; };
  const myPic = () => MYPIC[faceAt(nickNow() || anonPeek(), myBadge())] || 'cat';
  function faceVars() {
    if (!UI2 || !pathSlug) return; if (!window.STDG_PICS) return needPics(); const C = document.documentElement.classList, S = document.documentElement.style, me = myPic(), foe = FOEPIC[foeN] || 'turtle', set = (k, v) => { if (S.getPropertyValue(k) !== v) S.setProperty(k, v); };
    set('--pme', picUrl(me)); set('--pfoe', picUrl(foe)); set('--pth', picUrl(foe, 'think')); set('--ptwo', picUrl(me === 'rabbit' ? 'cat' : 'rabbit')); set('--powl', picUrl('owl'));
    for (let i = 1; i < 4; i++) set('--stdg-f' + i, picUrl(FOEPIC[i])); C.toggle('stdg-twin', me === foe); C.toggle('stdg-calm', !!setGet().calm);
  }

  function foeFace(n) {
    if (!UI2 || !pathSlug) return; const bar = document.querySelector('.topbar'); if (!bar) return; if (n !== foeN) { foeN = n; clearTimeout(moodT); } faceVars(); const on = !!n && !sideOn;
    if (on && !hfEl) { hfEl = document.createElement('i'); hfEl.className = 'stdg-hf'; hfEl.setAttribute('aria-hidden', 'true'); } if (on && hfEl.parentNode !== bar) bar.append(hfEl); else if (!on && hfEl) hfEl.remove();
    bar.classList.toggle('stdg-fc', on); tail();
  }

  function sides(a, b, me) {
    if (!UI2) return; const k = me < 0 ? ['me', 'two'] : me ? ['foe', 'me'] : ['me', 'foe']; if (a.dataset.face === k[0] && b.dataset.face === k[1]) return;
    a.dataset.face = k[0]; b.dataset.face = k[1]; sideOn = true; a.parentNode.classList.add('stdg-two'); if (document.querySelector('.topbar')) document.querySelector('.topbar').classList.add('stdg-side'); faceVars(); foeFace(foeN);
  }

  function moodPut(kind) {
    const M = window.STDG_ART && window.STDG_ART.moods, m = M && M[kind], D = document.documentElement; if (!UI2 || !m || !foeN || !window.STDG_PICS) return; D.style.setProperty('--pfoe', picUrl(FOEPIC[foeN], m)); D.classList.remove('stdg-hop'); void D.offsetWidth; if (m === 'joy' || m === 'oops') D.classList.add('stdg-hop');
    clearTimeout(moodT); moodT = setTimeout(() => { D.classList.remove('stdg-hop'); faceVars(); }, 2200);
  }

  function tail() {
    const g = document.querySelector('.stdg-new > .stdg-goal'), b = g && g.firstChild; if (!b || !b.style) return; const w = document.querySelector('.fl-big .fl-face'), f = w && w.offsetParent ? null : hfEl && hfEl.isConnected && hfEl.offsetParent ? hfEl : null; g.classList.toggle('talk', !!f || !!w || sideOn); g.classList.toggle('low', !f && (!!w || sideOn)); g.classList.toggle('left', !!w || !!document.querySelector('.side[data-face="foe"]:first-child')); if (!f) return;
    const q = b.getBoundingClientRect(), x = f.getBoundingClientRect(); b.style.setProperty('--tail', Math.round(Math.max(14, Math.min(q.width - 24, x.left + x.width / 2 - q.left - 5))) + 'px');
  }
  if (UI2) for (const t of ['load', 'resize']) addEventListener(t, () => requestAnimationFrame(tail));

  const OWLAT = 'div#say, #msg, #tip, #phase, #info, #note, #status, #dayNote, #sayP, .hintline, .hintcard > p, #stNote';
  const owlAll = () => [...document.querySelectorAll(OWLAT)].filter(x => !x.closest('.overlay'));
  if (UI2 && pathSlug && !REPLAY) document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-ic="hint"]'); if (!b || b.disabled) return; const was = new Map(owlAll().map(x => [x, x.textContent])), t0 = Date.now();
    const look = () => { const hit = owlAll().find(x => x.offsetParent && x.textContent.trim() && x.textContent !== was.get(x) && !x.querySelector(OWLAT)); if (hit) owl(hit); else if (Date.now() - t0 < 8000) setTimeout(look, 60); }; setTimeout(look, 0);
  }, true);
  let owlOff = null; function owl(el) {
    if (owlOff) owlOff(); faceVars(); const t0 = Date.now(), D = document.documentElement; let txt = '', hand = false; const used = () => { hand = true; };
    const put = () => { delete el.dataset.owl; txt = el.textContent; const h = el.offsetHeight, y = D.scrollHeight, bad = () => el.scrollHeight > el.clientHeight + 1 || D.scrollHeight > Math.max(y, innerHeight); el.dataset.owl = '1'; if (bad()) el.dataset.owl = 'sm'; if (bad()) delete el.dataset.owl; if (el.getBoundingClientRect().bottom > innerHeight) el.scrollIntoView({ block: 'nearest' }); };
    put(); const mo = new MutationObserver(() => { if (el.textContent === txt) return; if (!hand && el.textContent.trim() && Date.now() - t0 < 4000) put(); else owlOff(); }); mo.observe(el, { childList: true, subtree: true, characterData: true });
    for (const t of ['pointerdown', 'keydown']) addEventListener(t, used, true); owlOff = () => { mo.disconnect(); for (const t of ['pointerdown', 'keydown']) removeEventListener(t, used, true); delete el.dataset.owl; owlOff = null; };
  }

  function foeHi() {
    foeRun = 0; if (document.querySelector('.stdg-new > .stdg-goal')) return;   let left = 5; const t0 = Date.now(), go = () => { const n = playing && !mailNow && goalNow && goalNow.vs; if (!n || n === foeHiN || foeAt > t0) return; if (foe('hi', { now: true })) foeHiN = n; else if (--left > 0) setTimeout(go, 800); };
    setTimeout(go, 700);
  }

  function nearOf(r) {
    if (!r || typeof r.score !== 'number' || !r.score || r.hit || (r.dir === 'low' && r.win === false)) return null;
    const rv = r.rival, u = (rv && rv.u) || r.unit || '', low = r.dir === 'low', gap = v => Math.round(Math.abs(v - r.score) * 100) / 100, near = v => typeof v === 'number' && Math.abs(v) >= 5 && gap(v) > 0 && gap(v) <= Math.max(1, Math.abs(v) * .08);
    if (rv && !rv.vs && !(r.help > 0) && rv.m && rv.n < 3 && rv.n >= rv.was && rv.dir === r.dir && near(rv.m[rv.n])) return { n: rv.n + 1, gap: gap(rv.m[rv.n]), u, low };
    const o = bestOf(r, get()); return o && o[1] === r.dir && near(o[0]) ? { n: 0, gap: gap(o[0]), u, low } : null;
  }

  function foeRow(r) {
    const rv = r && r.rival; let n = 0, kind = '', fact = '', k = '';
    if (rv && rv.vs) { n = rv.vs; k = 'vs'; const t = RIVALS[n - 1][1]; kind = r.draw ? 'draw' : r.win ? 'lost' : 'won'; fact = r.draw ? t + (jong(t) ? '과' : '와') + ' 비겼다' : r.win ? eul(t) + ' 이겼다' + (rv.fresh.length ? ' (처음)' : '') : t + (jong(t) ? '이' : '가') + ' 이겼다'; }
    else if (rv && rv.fresh.length) { n = rv.n; k = 'rv'; kind = 'lost'; fact = eul(RIVALS[n - 1][1]) + ' 처음 넘었다'; }
    else if (rv && rv.tip > rv.was) { n = rv.tip; k = 'near'; kind = 'tip'; fact = '힌트를 써서 ' + RIVALS[n - 1][1] + (jong(RIVALS[n - 1][1]) ? '은' : '는') + ' 치지 않는다'; }
    else { const x = nearOf(r); if (!x) return null; n = x.n; k = 'near'; kind = 'won'; const t = n ? RIVALS[n - 1][1] : '내 최고', g = fmt(x.gap) + x.u; fact = '아깝다! ' + t + (x.low ? '보다 ' + g + (/초|분/.test(x.u) ? ' 늦었다' : ' 더 들었다') : '까지 ' + g); }
    const el = document.createElement('div'), A = window.STDG_ART, x = n && A && A.foe ? A.foe(n, kind, Math.floor(luck() * 3)) : null, b = document.createElement('b'), s = document.createElement('span');
    el.className = 'stdg-fr'; if (x) el.innerHTML = x.face; else if (n) el.textContent = RIVALS[n - 1][0]; b.textContent = fact; s.append(b); if (x && x.text) { const q = document.createElement('small'); q.textContent = '“' + x.text + '”'; s.append(q); } el.append(s);
    return { el, k, kind };
  }


  const LVSEL = ['#lvSeg, #lvSel, #vsSel, #diffSeg, #tabs', '#sizeSeg, #nSeg, #seg'], LVSKIP = /^(오늘|끝없이|둘이서|링크|새 문제|무작위|컴퓨터와|내가|탑$)/;
  function lvNow() {
    if (!HAS_DOM) return null;
    for (const q of LVSEL) for (const g of document.querySelectorAll(q)) {
      const sel = g.matches('select'), E = sel ? [...g.options] : [...g.querySelectorAll('button')], on = (e, i) => sel ? i === g.selectedIndex : e.getAttribute('aria-pressed') === 'true' || e.getAttribute('aria-checked') === 'true' || e.classList.contains('on') || e.classList.contains('active');
      const L = E.map((e, i) => ({ name: (sel ? e.textContent.split(' · ')[0] : (e.querySelector('b') || e.firstChild || e).textContent).trim(), on: on(e, i), go() { if (sel) { g.selectedIndex = i; g.dispatchEvent(new Event('change', { bubbles: true })); } else e.click(); } })).filter(x => x.name && !LVSKIP.test(x.name));
      if (L.length < 2) continue; const at = L.findIndex(x => x.on); return at < 0 ? null : { L, at };
    }
    return null;
  }
  function stepTick(d, r) {
    if (cur && cur.kind !== 'free') return; const lv = lvNow(); if (!lv) return; const nm = lv.L[lv.at].name, k = Array.isArray(d.sk) && d.sk[0] === nm ? d.sk : [nm, 0, 0];
    if (r.win) { if (!(r.help > 0)) k[1]++; k[2] = 0; } else if (r.win === false && !r.draw) { k[2]++; k[1] = 0; } d.sk = k;
    const to = k[1] >= 3 ? lv.L[lv.at + 1] : k[2] >= 3 && lv.at > 0 ? lv.L[lv.at - 1] : null, id = to && nm + '>' + to.name;
    if (to && !((d.so && d.so[id]) >= 2)) r.step = { id, up: k[1] >= 3, to: to.name, go: to.go, clean: r.help === 0 };
  }
  let goalNow = null, liveNow = null, livePassed = {}, liveHold = 0, tipUsed = false;
  if (HAS_DOM) document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#hintBtn')) tipUsed = true; }, true);
  function goalSet(marks, opt) {
    opt = opt || {}; if (calmOn) marks = null;   liveNow = null; livePassed = {}; liveHold = 0; goalNow = null; seeDrop();
    if (Array.isArray(marks) && marks.length === 3 && marks.every(x => typeof x === 'number' && isFinite(x))) {
      const dir = opt.dir === 'low' || opt.dir === 'high' ? opt.dir : marks[0] > marks[2] ? 'low' : 'high';
      const ok = dir === 'low' ? marks[0] > marks[1] && marks[1] > marks[2] : marks[0] < marks[1] && marks[1] < marks[2];
      if (ok) goalNow = { m: marks.slice(), dir, unit: opt.unit ? String(opt.unit) : null, vs: 0, key: opt.key === undefined || opt.key === null ? null : String(opt.key) };
    } else if (opt.vs === 1 || opt.vs === 2 || opt.vs === 3) goalNow = { m: null, dir: 'high', unit: null, vs: opt.vs, key: null };
    if (HAS_DOM) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner(); }
  }

  const mbKey = () => goalNow && goalNow.key !== null ? goalNow.key : curMode === null ? '_' : curMode;
  const mbOf = d => { const o = d && d.mb && d.mb[mbKey()]; return Array.isArray(o) ? o : null; };

  const topOf = d => topFix(d, mbKey() !== '_' ? mbOf(d) : d && typeof d.fbest === 'number' ? [d.fbest, d.fdir] : null);
  const bestOf = (r, d) => r.kb && r.kb.key !== '_' ? topFix(d, [r.kb.now, r.dir]) : topOf(d);

  const lvGame = d => d.unit === '단계' && HAS_DOM && !!window.__vs, lvLost = L => v => L.some(x => x.v === v && !x.win && !x.approx) && !L.some(x => x.v === v && x.win);
  function lvBest(d, o) {
    if (!d.wins) return null; const own = mbKey() !== '_', L = logList({ slug: slugNow(), mode: own ? mbKey() : undefined }), lost = lvLost(L);
    const V = [o && o[0]].concat(own ? [] : [d.rv | 0], own || !Array.isArray(d.top) ? [] : d.top.map(x => x && x[0])).filter(v => typeof v === 'number' && !lost(v)).concat(L.filter(x => x.win && x.v !== null).map(x => x.v)), m = Math.max(0, ...V);
    return m ? [m, 'high'] : null;
  }
  const topFix = (d, o) => { if (lvGame(d)) o = lvBest(d, o); return o && typeof o[0] === 'number' && !(o[0] === 0 && o[1] !== 'low') ? o : null; };
  const rivalN = (g, v) => !g || !g.m || typeof v !== 'number' ? 0 : g.m.filter(x => g.dir === 'low' ? v <= x : v >= x).length;

  function targets(on) {
    const g = goalNow && goalNow.m ? goalNow : null, d = slug ? get() : blank(), out = [];
    const dir = g ? g.dir : on && lastResult && lastResult.dir ? lastResult.dir : d.fdir || d.dir || 'high', u = (g && g.unit) || (on ? lastUnit() : d.unit) || '점';
    if (g) g.m.forEach((x, i) => out.push({ v: x, ic: RIVALS[i][0], name: RIVALS[i][1], k: 'r' + i }));
    if (on && CH && CH.room) { const room = roomGet(CH.room), me = room && myName(room); ((room && room.rows) || []).forEach(x => { if (x[0] !== me && typeof x[1] === 'number') out.push({ v: x[1], ic: '👤', name: x[0], k: 'f' + x[0] }); }); }
    else if (on && CH && CH.target !== null) out.push({ v: CH.target, ic: '👤', name: CH.by || '친구', k: 'ch' });
    else if (!on) { const mb = mbOf(d), mv = mb && mb[1] === dir ? mb[0] : !mb && mbKey() === '_' && d.fdir === dir ? d.fbest : undefined; if (typeof mv === 'number' && !(mv === 0 && dir !== 'low')) out.push({ v: mv, ic: '★', name: '내 최고', k: 'me' }); if (shOn(mbKey(), dir)) out.push({ v: SH.v, ic: '👤', name: '친구', k: 'sh' }); }
    out.sort((a, b) => dir === 'low' ? b.v - a.v : a.v - b.v);
    return { list: out, dir, u };
  }
  const tipless = () => (HAS_DOM && document.getElementById('hintBtn') ? '힌트 없이 ' : '');

  function chase(on) {
    const g = goalNow, v = liveNow, gap = (a, b) => fmt(Math.round(Math.abs(a - b) * 100) / 100);
    if (g && g.vs) { const R = RIVALS[g.vs - 1], won = slug && (get().rv | 0) >= g.vs; return { short: '상대 ' + R[0] + ' ' + R[1] + (won ? ' ✓' : ''), full: '상대는 컴퓨터 맞수 ' + R[1] + (g.vs === 1 ? '과' : '와') + ' 둔다. ' + (won ? '전에 이긴 적이 있다.' : tipless() + '아직 못 이겨 본 맞수다.') }; }
    if (!g && v === null) return null;
    const T = targets(on), L = T.list, u = T.u, low = T.dir === 'low', lab = x => x.ic + ' ' + x.name + ' ' + fmt(x.v) + u, rn = x => x.k[0] === 'r' ? +x.k[1] + 1 : 0;
    if (!L.length) return null;
    if (v === null) {
      const mb0 = slug ? mbOf(get()) : null, rv = Math.min(3, mb0 ? mb0[2] | 0 : mbKey() === '_' && slug ? get().rv | 0 : 0), me = L.find(x => x.k === 'me'), tail = me ? ' · 최고 ' + fmt(me.v) + u : '', mine = me ? ' 내 최고 기록 ' + fmt(me.v) + u + '.' : '';
      const sh = L.find(y => y.k === 'sh'); if (sh && !(me && (low ? me.v < sh.v : me.v > sh.v))) return { short: '👤 친구 ' + fmt(sh.v) + u + tail, full: '친구의 기록 ' + fmt(sh.v) + u + '. 이걸 넘으면 된다.' + mine };
      if (rv >= 3) return { short: '맞수 셋 넘음' + tail, full: '이 판의 맞수 셋을 모두 넘었다.' + mine };
      const x = L.find(y => y.k === 'r' + rv);
      return { short: lab(x) + tail, full: '다음 맞수 ' + x.name + ': ' + tipless() + fmt(x.v) + u + (low ? ' 안에 끝내면' : ' 이상이면') + ' 넘는다.' + mine };
    }
    if (!low) {
      const nx = L.find(x => x.v > v);
      if (!nx) return { short: (L.some(x => x.k === 'me') ? '★ 새 최고 가는 중' : '모두 넘었다') + ' · ' + fmt(v) + u, full: '더 넘을 기록이 없다. 지금 ' + fmt(v) + u + '.' };
      return { n: rn(nx), short: lab(nx) + (v > 0 ? '까지 ' + gap(nx.v, v) + u : ''), full: '다음 상대 ' + nx.name + ' ' + fmt(nx.v) + u + '까지 ' + gap(nx.v, v) + u + ' 남았다.' };
    }
    const alive = L.filter(x => x.v >= v), nx = alive[alive.length - 1];
    if (!nx) return { short: '맞수는 놓쳤다 · 끝까지', full: '맞수들은 이미 놓쳤다. 그래도 끝까지 풀면 기록은 남는다.' };
    return { n: rn(nx), short: lab(nx) + ' · 남은 ' + gap(nx.v, v) + u, full: nx.name + ' ' + fmt(nx.v) + u + '까지 ' + gap(nx.v, v) + u + ' 남았다.' };
  }
  function liveSet(v) {
    if (calmOn) return;
    if (typeof v !== 'number' || !isFinite(v)) { if (liveNow !== null) { liveNow = null; liveHold = 0; if (HAS_DOM) banner(); } return; }
    if (v === liveNow) return;
    const first = liveNow === null; liveNow = v; ghTick(); if (!HAS_DOM) return;
    const on = !!(cur && cur.kind !== 'free'), T = targets(on);
    let hit = null;
    if (T.dir !== 'low') for (const x of T.list) if ((x.k[0] === 'r' ? v >= x.v : v > x.v) && !livePassed[x.k]) { livePassed[x.k] = 1; hit = x; }
    if (first || (hit && hit.k[0] === 'r' && tipUsed)) hit = null;  
    banner();
    if (hit) {
      const r = document.querySelector('.stdg-vs');
      if (r) { const t = hit.ic + ' ' + hit.name + ' 넘음!'; r.classList.remove('two'); r.textContent = t; r.title = t; r.setAttribute('aria-label', t); anim(r, 'stdg-flash'); liveHold = Date.now() + 1400; setTimeout(() => { if (Date.now() >= liveHold) banner(); }, 1450); }
      if (hit.k[0] === 'r') foe('ow', { n: +hit.k[1] + 1, fact: hit.name + ' 넘음!', now: true });
      sfx('ok'); buzz('ok'); say((hit.k === 'me' ? '내 최고 기록을' : hit.k[0] === 'r' ? '맞수 ' + hit.name + (hit.k === 'r0' ? '을' : '를') : hit.name + '의 기록을') + ' 넘었다. 지금 ' + fmt(v) + T.u + '.');
    }
  }
  function progSet(x) {
    if (!HAS_DOM) return; const bar = document.querySelector('.topbar'); if (!bar) return;
    let p = bar.querySelector('.stdg-prog');
    if (x === null || x === undefined || !isFinite(x)) { if (p) p.remove(); return; }
    if (!p) { p = document.createElement('i'); p.className = 'stdg-prog'; p.setAttribute('aria-hidden', 'true'); bar.appendChild(p); }
    p.style.width = Math.round(Math.max(0, Math.min(1, x)) * 1000) / 10 + '%';
    const x2 = Math.max(0, Math.min(1, x)); if (x2 !== lastProg) { lastProg = x2; ghTick(); if (ghNow && liveNow !== null) banner(); }
  }

  function rivalStrip(r) {
    const rv = r && r.rival, clean = r && r.clean ? '힌트 없이 ✓' : '';
    if (!rv || (rv.vs && !r.win)) { if (!clean) return null; const e = document.createElement('span'); e.className = 'stdg-rv'; e.textContent = '힌트 없이 풀었다 ✓'; return e; }
    const el = document.createElement('span'); el.className = 'stdg-rv'; if (rv.fresh.length) el.classList.add('new');
    const done = () => { if (clean) el.append(' · ' + clean); return el; };
    if (rv.vs && !rv.tip) { const R = RIVALS[rv.vs - 1]; el.textContent = '맞수 ' + R[0] + ' ' + R[1] + (rv.vs === 1 ? '을' : '를') + ' 이겼다' + (rv.fresh.length ? ' (처음)' : ''); return done(); }
    if (rv.tip) { el.textContent = '힌트를 쓴 판이라 맞수는 치지 않는다'; return el; }
    const u = rv.u || r.unit || '', low = rv.dir === 'low', n = rv.n;  
    if (n >= 3) { el.textContent = '맞수 셋을 모두 넘었다 🐢🐇🦊'; return done(); }
    el.append('맞수 ');
    for (let i = 0; i < n; i++) { const c = document.createElement('b'); c.textContent = RIVALS[i][0] + '✓ '; if (rv.fresh.includes(i)) c.className = 'new'; el.appendChild(c); }
    const nx = rv.m[n], has = typeof r.score === 'number' && r.dir === rv.dir && !(low && r.win === false);
    el.append(RIVALS[n][0] + ' ' + RIVALS[n][1] + ' ' + fmt(nx) + u + (has ? (low ? '보다 ' : '까지 ') + fmt(Math.round(Math.abs(nx - r.score) * 100) / 100) + u + (low ? ' 늦었다' : '') : low ? ' 안에' : ' 넘기'));
    return done();
  }

  const rvNow = () => { const o = slug ? mbOf(get()) : null; return Math.min(3, o ? o[2] | 0 : mbKey() === '_' && slug ? get().rv | 0 : 0); };
  function banner() {
    if (!HAS_DOM) return; bannerPut(); flow('row');
  }
  function bannerPut() {
    if (mailNow && !SEE) { mailBanner(); return; }
    if (PASS || SEE) {
      const bar0 = document.querySelector('.topbar'); let e = document.querySelector('.stdg-vs');
      if (!e) { e = document.createElement('p'); e.className = 'rule stdg-vs'; e.setAttribute('aria-live', 'polite'); if (bar0) bar0.appendChild(e); else return; }
      if (bar0) bar0.classList.add('stdg-hasvs');
      if (SEE) { e.textContent = '📮 받은 판' + (SEE.d ? ' · ' + mdTxt(SEE.d) : ''); e.title = '받은 판 보기' + (SEE.b ? '. 사이트 ' + SEE.b : '') + '. 내 기록에는 안 남는다.'; e.setAttribute('aria-label', e.title); return; }
      const p = passGet() || PASS, n = p.rows.length, N = p.names.length, t = passDone || n >= N ? '📱 당번 정하기 · ' + n + '/' + N + '명 끝' : '📱 당번 정하기 · ' + p.names[n] + ' 차례 (' + (n + 1) + '/' + N + ')';
      e.textContent = t; e.title = t + '. 내 기록에는 안 남는다.'; e.setAttribute('aria-label', e.title); return;
    }
    const bar = document.querySelector('.topbar'), rule = document.querySelector('.rule:not(.stdg-vs)');
    const on = cur && cur.kind !== 'free', ch = chase(on);
    let r = document.querySelector('.stdg-vs');
    const d0 = !on && slug ? get() : null, top0 = d0 && topOf(d0), mine = top0 && d0.unit && !(d0.unit === '단계' && !goalNow) ?   fmt(top0[0]) + ((goalNow && goalNow.unit) || d0.unit) : '';
    const ms = d0 && (d0.finishes > 0 || mine) ? starOf(gxOf(d0)) : null;
    if (bar) bar.classList.toggle('stdg-hasvs', !!(on || mine || ms || ch));
    foeFace(!ch || PASS ? 0 : ch.n || (goalNow && goalNow.vs) || Math.min(3, rvNow() + 1));
    if (!on && !mine && !ms && !ch) { if (r) r.remove(); return; }
    if (!r) {
      r = document.createElement('p'); r.className = 'rule stdg-vs'; r.setAttribute('aria-live', 'polite');
      if (bar) bar.appendChild(r); else if (rule) rule.before(r); else return;
    }

    const say = (short, full, tail) => { r.textContent = short; r.classList.toggle('two', !!tail); if (tail) { const a = document.createElement('span'), z = document.createElement('span'); a.textContent = short; z.textContent = tail; r.textContent = ''; r.append(a, z); } r.title = full; r.setAttribute('aria-label', full); if (goalNow && goalNow.vs && !on) r.dataset.vs = '1'; else delete r.dataset.vs; };
    r.setAttribute('aria-live', liveNow === null ? 'polite' : 'off');  
    if (ch && (!on || liveNow !== null)) { if (Date.now() >= liveHold) { const g = liveNow !== null ? ghText() : null; say(g ? ch.short.replace('내 최고', '최고') : ch.short, ch.full + (g ? g.full : ''), g ? ' ' + g.short : ''); } return; }
    if (!on) { say((mine ? '내 최고 ' + mine + ' · ' : '숙련도 ') + ms.text, (mine ? '내 최고 기록 ' + mine + '. ' + (top0[1] === 'low' ? '낮을수록' : '높을수록') + ' 좋다. ' : '') + '숙련도 5칸 중 ' + ms.n + '.'); return; }
    const u = lastUnit();
    if (CH.room) {
      const room = roomGet(CH.room), rows = (room && room.rows) || [], top = rows[0], rm = decodeRoom(CH.room);
      const mine1 = top && top[0] === meIn(room), no1 = !top ? '' : (mine1 ? (rows.length > 1 ? '내가 1위 ' : '내 기록 ') : '1위 ' + top[0] + ' ') + fmt(top[1]) + u;
      const name = rm && rm.day === today() ? '오늘의 게임' : rm && rm.day && rm.day < today() ? mdTxt(rm.day) + '의 게임' : '대결방 ' + CH.room;
      say(name + ' · ' + (no1 || '아직 기록 없음'),
        (name.startsWith('대결방') ? name : name + ' (방 ' + CH.room + ')') + ' · ' + (no1 ? no1 + (rows.length > 1 || !mine1 ? ' (' + rows.length + '명)' : '') : '아직 기록이 없다') + '. 같은 판이다.');
      return;
    }
    const who = CH.by ? CH.by + '님' : '친구';
    if (CH.target !== null) say(who + '의 ' + fmt(CH.target) + u + '에 도전 중이다', who + '의 ' + fmt(CH.target) + u + '에 도전 중이다. ' + (cur.kind === 'day' ? '오늘은 모두 같은 판이다.' : '같은 판이다.'));
    else if (cur.kind === 'day') { if (CH.day === today()) say('오늘의 대결 판', '오늘은 모두 같은 판이다.'); else say(mdTxt(CH.day) + '의 판', mdTxt(CH.day) + '의 판이다. 그날 모두 같은 판이었다.'); }
    else say(who + '와 같은 판', who + '와 같은 판이다.');
  }
  function lastUnit() { return (CH && CH.unit) || get().unit || '점'; }
  function tableText(room, me, u, max) {
    const rows = (room && room.rows) || [], lines = [];
    rows.forEach((r, i) => { const rank = rows.findIndex(x => x[1] === r[1]) + 1; if (i < max || r[0] === me) lines.push(rank + '위 ' + r[0] + ' ' + fmt(r[1]) + u + (r[0] === me && r[0] !== '나' ? ' ← 나' : '')); });
    return lines.join('\n');
  }

  function versus(room, u) {
    const rows = (room && room.rows) || [], me = myName(room), i = rows.findIndex(x => x[0] === me); if (rows.length !== 2 || i < 0 || rows[0][1] === rows[1][1]) return '';
    const o = rows[1 - i][0], d = ' (' + fmt(Math.abs(Math.round((rows[0][1] - rows[1][1]) * 100) / 100)) + (u || '') + ' 차이)'; return i === 0 ? eul(o) + ' 이겼다!' + d : o + (jong(o) ? '이' : '가') + ' 이겼다' + d;
  }

  function roomDue(room) { const x = room && (room.rows || []).find(r => r[0] === meIn(room)); return !!x && x[1] !== room.sn; }
  function roomSent(code) { const room = roomGet(code), x = room && (room.rows || []).find(r => r[0] === meIn(room)); if (room) roomPut(code, Object.assign({ iv: Date.now() }, x ? { sn: x[1] } : {})); }

  function rematchUrl() { const c = encodeRoom(slugNow(), curMode || (CH && CH.mode) || null, null, Math.floor(luck() * SEEDS)); return c ? link({ room: c }, true) : ''; }
  function resultLine(r) {
    if (r.calm) return '';
    if (SH && (!cur || cur.kind === 'free') && typeof r.score === 'number' && r.win !== false && shOn(r.key, r.dir)) { const u = r.unit || '', win = r.dir === 'low' ? r.score < SH.v : r.score > SH.v; return '\n친구 ' + fmt(SH.v) + u + ' → 나 ' + fmt(r.score) + u + ' · ' + (r.score === SH.v ? '비겼다!' : win ? '이겼다!' : '아직 친구가 앞선다'); }
    if (!cur || cur.kind === 'free' || r.score === undefined || r.score === null) return '';
    if (modeOff()) return '\n\n방에서 정한 크기와 달라서 기록표에는 안 넣었다.';
    const code = roomCode(), room = code && roomGet(code), u = r.unit;
    if (room && room.rows && room.rows.length) {
      const me = myName(room), rows = room.rows, i = rows.findIndex(x => x[0] === me), top = leader(room, me);
      let head = '';
      const tie = rows.length > 1 && i >= 0 && rows.filter(x => x[1] === rows[0][1]).length > 1 && rows[i][1] === rows[0][1];
      if (rows.length > 1) head = versus(room, u) || (tie ? '공동 1위다!' : i === 0 ? '1위다!' : top ? '1위 ' + top[0] + '까지 ' + fmt(Math.abs(Math.round((top[1] - rows[i][1]) * 100) / 100)) + u + '. 같은 판으로 한 번 더?' : '');
      if (rows.length === 1 && i === 0) return '\n대결방 ' + code + ' · 아직 나 혼자다';
      if (two() && versus(room, u)) return '\n' + head + '\n' + tableText(room, me, u, 5);
      return '\n대결방 ' + code + ' 기록표 (' + rows.length + '명)\n' + tableText(room, me, u, 5) + (head ? '\n' + head : '');
    }
    if (!CH || CH.target === null) return '';
    const diff = r.score - CH.target, who = CH.by ? CH.by + '님' : '상대', win = r.dir === 'low' ? diff < 0 : diff > 0;
    return '\n\n' + who + ' ' + fmt(CH.target) + u + ' → 나 ' + fmt(r.score) + u + '\n' + (diff === 0 ? '비겼다!' : win ? '이겼다! (' + fmt(Math.abs(diff)) + u + ' 차이)' : '졌다. (' + fmt(Math.abs(diff)) + u + ' 차이) 같은 판으로 한 번 더?');
  }
  function sameBoardUrl() {
    if (SEE) return location.href; if (!cur) return location.pathname;
    const code = roomCode(), room = code && roomGet(code);
    if (code) return link({ room: code, r: room ? rowsStr(room.rows || []) : null, u: lastResult && lastResult.unit, d: lastResult && lastResult.dir === 'low' ? 'l' : null }, true);
    return link(cur.kind === 'day' ? { day: CH.day, target: CH.target, by: CH.by, mode: curMode, unit: CH.unit } : { seed: cur.seed, target: cur.kind === 'challenge' ? CH.target : null, by: cur.kind === 'challenge' ? CH.by : null, mode: curMode, unit: cur.kind === 'challenge' ? CH.unit : null }, true);
  }
  function addRoundButtons(box) {
    if (!box || box.querySelector('.stdg-share')) return;
    const el = overlayEl, r = lastResult;
    const line = r && resultLine(r), p = el.querySelector('p');
    if (line && !p.textContent.includes(line.trim().split('\n')[0])) p.textContent += line;
    const add = (label, fn, k) => { const b = document.createElement('button'); b.className = 'btn stdg-share'; b.dataset.k = k; b.textContent = label; b.onclick = fn; box.appendChild(b); };
    if (SEE) add('같은 판 다시', () => location.reload(), 'again');
    else if (cur && r && r.score !== undefined && r.score !== null) {
      if (!r.calm) add(cur.kind === 'free' ? '친구 부르기' : roomCode() ? '기록표 보내기' : '도전장 보내기', () => STDG.sendChallenge(), 'send');
      add('같은 판 다시', () => { location.href = sameBoardUrl(); }, 'again');
    } else if (!(mailNow && mailNow.me)) {
      if (r && r.rep) add('복기', () => { location.href = '../../' + repUrl(r.rep); }, 'rep');
      add('결과 공유', () => STDG.share(el.querySelector('h2').textContent + (p.dataset.full || p.textContent ? '\n' + (p.dataset.full || p.textContent) : '') + (r && r.secs ? '\n⏱ ' + timeTxt(r.secs) : '')), 'share');
    }
  }


  function recordLine(pText) {
    const r = lastResult; if (!r) return null; if (r.bare) return { badge: '', text: NOSAVE, ms: null, rv: rivalStrip(r), jr: null };
    const d = get(), u = r.unit || '', parts = [], hint = (r.dir === 'low' ? '낮을수록' : '높을수록') + ' 좋다';
    let badge = '';
    if (r.score !== null && r.score !== undefined && !(r.rival && r.rival.vs && u === '단계')) {  
      const S = fmt(r.score) + u, said = pText.includes(fmt(r.score)), kb = r.kb && r.kb.key !== '_' ? r.kb : null, prev = kb ? kb.prev : r.prev;
      const best = kb ? prev !== null && better(r.score, prev, r.dir) : r.best, hit = kb ? best || (prev === null && !(r.score === 0 && r.dir !== 'low')) : r.hit;
      if (hit && !pText.includes('최고')) {
        badge = best ? '★ 새 최고' : '★ 첫 기록';
        if (!best) parts.push(S + ' (' + hint + ')');
        else { if (!said) parts.push(S); parts.push(typeof prev === 'number' ? '지난 최고 ' + fmt(prev) + u + ' (' + hint + ')' : hint); }
      } else {
        if (!said) parts.push('이번 ' + S);
        const o = bestOf(r, d), has = !!o && o[1] === r.dir && !(o[0] === 0 && r.dir !== 'low'), top = has ? o[0] : 0, tie = has && !hit && top === r.score && d.finishes > 1;
        if (has) parts.push(tie ? '최고와 같다 (' + hint + ')' : '최고 ' + fmt(top) + u + ' (' + hint + ')');
        const gap = has && !tie ? Math.round(Math.abs(r.score - top) * 100) / 100 : 0, near = gap > 0 && gap <= Math.max(1, Math.abs(top) * .1) && !nearOf(r);
        if (!hit && !tie) { if (r.wbest) parts.push('이번 주 최고'); else if (near) parts.push('최고까지 ' + fmt(gap) + u); else if (!kb && r.place >= 2 && r.place <= 5 && r.of >= 3) parts.push('내 기록 ' + r.place + '위'); }
      }
    }
    return { badge, text: parts.join(' · '), ms: r.star || null, rv: rivalStrip(r), jr: jrStrip(r) };
  }
  function resultFrame(el, said, noRec) {
    const ex = el.querySelector('.stdg-extra'), foot = el.querySelector('.stdg-foot');
    const line = noRec ? null : recordLine(said !== undefined ? said : el.querySelector('h2').textContent + ' ' + el.querySelector('p').textContent);

    const rk = lastResult && lastResult.rank;
    if (rk && rk.n && setGet().rank !== 0) {
      const row = document.createElement('div'), why = rk.parts.map(x => x[0] + ' ' + x[1]).join(' · '); row.className = 'stdg-rank' + (rk.up ? ' up' : ''); row.title = why;
      row.innerHTML = '<span class="rk"></span><span class="bar" aria-hidden="true"><i></i></span><span class="pt"></span><span class="stdg-sr"></span>';
      row.querySelector('.rk').textContent = (rk.up ? '⬆ ' : '') + rk.now.icon + ' ' + rk.now.label;
      row.querySelector('.pt').textContent = '+' + rk.n + '점' + (rk.medal >= 0 ? ' ' + MEDALS[rk.medal][0] : '');
      row.querySelector('.stdg-sr').textContent = ' (' + why + (rk.now.to ? '. 다음 단계까지 ' + rk.now.left + '점' : '') + (rk.medal >= 0 ? '. 이번 주 ' + MEDALS[rk.medal][1] : '') + ')';
      const bar = row.querySelector('i'), from = rk.up ? 0 : Math.max(0, Math.round((rk.p - rk.n - rk.now.from) / (rk.now.to ? rk.now.to - rk.now.from : 1) * 100));
      bar.style.width = (lessMotion() ? rk.now.pct : from) + '%'; if (!lessMotion()) afterHold(() => setTimeout(() => { bar.style.width = rk.now.pct + '%'; }, 350));
      ex.prepend(row);
    }
    if (line && (line.text || line.ms || line.rv || line.jr)) {
      const div = document.createElement('div'); div.className = 'stdg-rec';
      if (line.badge) { const b = document.createElement('span'); b.className = 'stdg-newbest'; b.textContent = line.badge; div.append(b, ' ' + line.text); } else div.textContent = line.text;
      if (line.ms) {
        const up = line.ms.now > line.ms.was, m = document.createElement('span'); m.className = 'stdg-ms' + (up ? ' up' : '');
        m.innerHTML = '<span aria-hidden="true"></span><span class="stdg-sr"></span>';
        m.firstChild.textContent = (line.text ? ' · ' : '') + '숙련도 ' + line.ms.s.text + (up ? ' ⬆' : ''); m.lastChild.textContent = ' 숙련도 5칸 중 ' + line.ms.now + (up ? ', 한 칸 늘었다' : '') + '.';
        div.append(m);
      }
      if (line.rv) div.append(line.rv);  
      if (line.jr) div.append(line.jr);  
      ex.prepend(div);
    }
    const fr = noRec || !lastResult || lastResult.guest ? null : foeRow(lastResult); if (fr) ex.prepend(fr.el);  
    if (!/\/games\/[^/]+\//.test(location.pathname)) return;
    const o = openGet(), me = slugNow(), now = Date.now();
    let h = '';

    let nextToday = false; const I = { crossed: '', today: null, sr: null, key: '', rc: null };
    const crossed = !!(cur && cur.kind === 'day' && CH && lastResult && CH.day === lastResult.onDay && CH.day !== today());
    if (crossed) I.crossed = '자정 전에 시작한 판이라 ' + mdTxt(CH.day) + ' 판으로 적었다';
    if (crossed) h += '<div class="stdg-row"><span class="stdg-today">' + (lastResult.stars ? '<b class="stdg-st" aria-label="그날의 별 ' + lastResult.stars + '개">' + '★'.repeat(lastResult.stars) + '☆'.repeat(3 - lastResult.stars) + '</b> ' : '') + '자정 전에 시작한 판이라 ' + mdTxt(CH.day) + ' 기록으로 남겼다. 오늘 세 판은 새로 나와 있다.</span></div>';
    if (cur && cur.kind === 'day' && CH && CH.day === today()) {
      let t = store.get('stdg-today');
      if (t && t.day === today() && t.g && t.g.some(x => x[0] === me)) {
        const doneN = t.g.filter(x => { const v = load(x[0]); return v && v.daily && v.daily[t.day] !== undefined; }).length;
        const next = t.g.find(x => { const v = load(x[0]); return !(v && v.daily && v.daily[t.day] !== undefined); });
        const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
        const gift = !next && !openGet().all && STDG.open.gift.left().length > 0; I.today = { n: doneN, of: t.g.length, next: next || null, gift };

        const sn = lastResult && lastResult.stars, st3 = sn ? '<b class="stdg-st" aria-label="오늘의 별 ' + sn + '개">' + '★'.repeat(sn) + '☆'.repeat(3 - sn) + '</b> ' : '';
        h += '<div class="stdg-row"><span class="stdg-today">' + st3 + (doneN >= t.g.length ? mdTxt(t.day) + ' 오늘의 게임 ' + doneN + '/' + t.g.length + ' 모두 끝냈다.' + (gift ? ' 선물 상자가 왔다.' : ' 내일 새 세 판이 나온다.') : mdTxt(t.day) + ' 오늘의 게임 ' + doneN + '/' + t.g.length + '판 끝') + '</span>'
          + (next ? '<a class="btn primary stdg-next" href="../../' + esc(next[2]) + '">다음 판: ' + esc(next[1]) + '</a>' : gift ? '<a class="btn primary stdg-next" href="../../index.html">🎁 열러 가기</a>' : '') + '</div>';
        if (next || gift) nextToday = true;
      }
    }
    let inSer = false;
    { const sr = serRow(), e2 = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);  
      if (sr) { inSer = true; I.sr = sr; }
      if (sr && nextToday) h += '<a class="stdg-ser" href="../../index.html#series=' + sr.id + '">' + e2(sr.text) + ' ›</a>';
      else if (sr) { h += '<div class="stdg-row stdg-ser"><span class="stdg-today">' + e2(sr.text) + '</span>' + (sr.next ? '<a class="btn primary stdg-next" href="../../' + e2(sr.next.url) + '">다음 판: ' + e2(sr.next.title) + '</a>' : '<a class="btn stdg-next" href="../../index.html#series=' + sr.id + '">승부 보기</a>') + '</div>'; if (sr.next) nextToday = true; }
      if (sr && sr.won === 'me') setTimeout(() => { party(120); sfx('best'); }, 700); }
    const keyRow = t => (I.key = t) && '<div class="stdg-row"><span class="stdg-key">' + t + '</span><a class="btn primary stdg-pick" href="../../index.html#pick">새 게임 열기</a></div>';
    if (now - newKeyAt < 10000) h += keyRow('🔑 열쇠를 하나 얻었다 (' + o.keys + '개)');
    else if (now - keyFullAt < 10000) h += keyRow('🔑 열쇠는 셋까지만 모인다. 하나 쓰면 또 받는다');

    else if (!o.all && o.keys > 0) h += keyRow('🔑 안 쓴 열쇠가 ' + o.keys + '개 있다');

    const d = load(me) || {};
    if (!inSer && !o.all && o.like[me] === undefined && (d.finishes || 0) >= 1 && !d.lkq) h += '<div class="stdg-like" role="group" aria-label="이 게임이 재미있었는지. 새 게임을 고를 때 쓴다"><p>이 게임 어떤가?</p><button class="btn" type="button" data-v="1">👍 좋다</button><button class="btn" type="button" data-v="-1">👎 별로</button></div>';
    if (!nextToday && el.querySelector('.controls .btn.primary')) h = h.replace(/btn primary stdg-pick/g, 'btn stdg-pick');  
    if (nextToday) { h = h.replace(/btn primary stdg-pick/g, 'btn stdg-pick'); el.querySelectorAll('.controls .btn.primary').forEach(b => b.classList.remove('primary')); }
    const rc = I.rc = nextToday ? null : recoNext(), esc2 = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    foot.innerHTML = h + (rc ? '<div class="stdg-nextrow"><a class="stdg-reco" href="../../' + esc2(rc.href || 'games/' + rc.g.slug + '/index.html') + '"><small>다음 추천 · ' + esc2(rc.why) + '</small><b>' + esc2(rc.g.title) + ' ›</b></a><a class="stdg-back" href="../../index.html">다른 게임 고르기</a></div>' : '<a class="stdg-back" href="../../index.html">다른 게임 고르기</a>');
    foot.querySelectorAll('.stdg-like button').forEach(b => { b.onclick = () => {
      const v = +b.dataset.v, o2 = openGet(); o2.like[me] = v; openPut(o2);
      const box = b.parentNode; box.innerHTML = '<p>' + (v > 0 ? '이런 게임을 더 보여 주겠다.' : '다른 종류로 보여 주겠다.') + '</p>'; box.setAttribute('aria-live', 'polite');
    }; });
    if (!noRec && el === overlayEl && lastResult) { if (two()) resultTwo(el, fr, I); else resultFold(el, fr && fr.k); }
  }



  const scoreTxt = (v, u) => u === '초' && Number.isInteger(v) && v >= 60 ? timeTxt(v) : fmt(v) + (u || ''), ORD = ['첫째', '둘째', '셋째'];
  const BESTLINE = /^(.{0,9} )?(새 (최고|최단)? ?기록|첫 기록|최고|최단|기록)( 기록)?[은는]?(이다(?=:))?[ \d:.,분초점수번개문제×밤층판단계%]*(이다|입니다|이에요|예요)?[.!]?( 전에는 .*| ?\(지난 기록 .*\))?$/;

  function trimText(txt, r, num) {
    if (!num) return txt.split('\n').map(t => t.trim()).filter(Boolean);
    const v = r.score, S = [fmt(v) + (r.unit || ''), v + (r.unit || ''), num].concat(r.unit === '초' ? [Math.floor(v / 60) + ':' + String(Math.floor(v % 60)).padStart(2, '0'), Number(v).toFixed(2) + '초'] : []), same = t => { const x = t.replace(/^(점수|합계|시간|걸린 시간) /, '').replace(/ ?(걸렸다)?[.!]?$/, ''); return S.includes(x) || /^(점수|합계) /.test(t) && (x === String(v) || x === fmt(v)); };
    const cut = t => { const i = t.indexOf('. '); return i > 0 && same(t.slice(0, i + 1)) ? t.slice(i + 2).trim() : t; };
    return txt.split('\n').map(t => cut(t.trim())).filter(t => t && !BESTLINE.test(t)).map(t => t.split(' · ').filter(x => !same(x)).join(' · ')).filter(Boolean);
  }

  function bestName(key) { const n = /^L\d/.test(key); if (key === '_') return ''; const lv = n || (goalNow && goalNow.vs) ? null : lvNow();   return lv ? lv.L[lv.at].name + ' ' : n ? '이 단계 ' : '이 판 '; }

  function recText(r, d) {
    if (r.bare) return ['', NOSAVE]; if (r.calm) return [r.chit ? (r.cprev === null ? '★ 첫 기록' : '★ 새 최고') : '', (r.cprev !== null ? (r.chit ? '지난 최고 ' : '시간 없이 최고 ') + scoreTxt(r.cprev, r.unit) + '. ' : '') + CALMSAY];
    if (typeof r.score !== 'number' || (r.rival && r.rival.vs) || (r.dir === 'low' && r.win === false)) return null;
    const u = r.unit || '', kb = r.kb || { prev: null, now: null, key: '_' }, own = kb.key !== '_', name = bestName(kb.key), hint = d.finishes <= 3 ? ' (' + (r.dir === 'low' ? '낮을수록' : '높을수록') + ' 좋다)' : '';
    const kbest = kb.prev !== null && better(r.score, kb.prev, r.dir);
    if (r.best && !own) return ['★ 새 최고', '지난 최고 ' + scoreTxt(r.prev, u) + hint];
    if (kbest) return ['★ ' + name + '새 최고', '지난 최고 ' + scoreTxt(kb.prev, u) + hint];
    if (r.hit && !r.best) return ['★ 첫 기록', hint.trim()];
    if (kb.prev === null && own && !(r.score === 0 && r.dir === 'high')) return ['★ ' + name + '첫 기록', hint.trim()];
    const top = own ? kb.now : d.fbest; if (typeof top !== 'number' || (top === 0 && r.dir !== 'low')) return null;
    return ['', top === r.score && !(u === '단계' && r.win === false) ? name + '최고와 같다' : name + '최고 ' + scoreTxt(top, u) + (r.wbest ? ' · 이번 주 최고' : !own && r.place >= 2 && r.place <= 5 && r.of >= 3 ? ' · 내 기록 ' + r.place + '위' : '')];
  }
  const STARSAY = ['★ 끝냄', '★★ 힌트 없이 토끼보다 잘함', '★★★ 힌트 없이 여우보다 잘함'];
  const star3 = () => { if (setGet().star3) return true; let y = false; eachGame(v => { if (v.ds && Object.keys(v.ds).some(k => v.ds[k] >= 3)) y = true; }); return y; };

  function roomRows(p, room, u, L) {
    const me = myName(room), rows = room.rows, by = new Map(rows.filter((r, i) => i < 5 || r[0] === me).map((r, i) => [tableText(room, me, u, 5).split('\n')[i], r])); if (!L.some(t => by.has(t))) return; p.textContent = '';
    L.forEach((t, i) => { const r = by.get(t); if (!r) { if (t === versus(room, u)) { const h = document.createElement('b'); h.className = 'stdg-vh'; h.textContent = t; p.append(h); } else p.append((i && !by.has(L[i - 1]) ? '\n' : '') + t); return; } const e = document.createElement('span'), a = document.createElement('i'), b = document.createElement('b'); e.className = 'stdg-rr' + (r[0] === me ? ' me' : ''); a.textContent = rows.findIndex(x => x[1] === r[1]) + 1 + '위'; b.textContent = fmt(r[1]) + u; e.append(a, nameTag(r[0], badgeOf(r[0], me)), b); if (r[0] === me && me !== '나') { const s = document.createElement('span'); s.className = 'stdg-sr'; s.textContent = ' (나)'; e.append(s); } p.append(e); });
  }
  function resultTwo(el, fr, I) {
    const r = lastResult, d = get(), h2 = el.querySelector('h2'), p = el.querySelector('p'), ex = el.querySelector('.stdg-extra'), foot = el.querySelector('.stdg-foot'), box = el.querySelector('.controls');
    const fin = funStats().fin, early = fin <= EARLY, vs = !!(r.rival && r.rival.vs), room = !!(cur && cur.kind !== 'free' && CH && (CH.room || CH.target !== null || cur.kind === 'challenge')) && !I.today, mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
    el.classList.add('res2');

    const num = typeof r.score === 'number' && !vs && r.unit !== '단계' && !(r.win === false && (r.dir === 'low' || r.score === 0)) && !h2.textContent.includes(fmt(r.score) + (r.unit || '')) ? scoreTxt(r.score, r.unit) : '', top = mk('div', 'stdg-top');
    if (num) top.append(mk('div', 'stdg-n', num));
    if (r.stars) { const s = mk('div', 'stdg-stars', '★'.repeat(r.stars) + '☆'.repeat(3 - r.stars)); s.setAttribute('role', 'img'); s.setAttribute('aria-label', '오늘의 별 셋 중 ' + r.stars); top.append(s);

      if (r.stars >= 3) setPut('star3', 1); else if (!star3()) { const w = mk('div', 'stdg-sw');   for (const t of STARSAY) w.append(mk('span', '', t), ' '); top.append(w); } }
    if (top.childNodes.length) h2.after(top);

    p.dataset.full = p.textContent; let alone = ''; const L = trimText(p.textContent, r, num).filter(t => { if (/^대결방 .*아직 나 혼자다$/.test(t)) { alone = t; return false; } return true; });

    let cutTxt = ''; if (window.STDG_FLOW && r.win && num && !room && !SH) { const st = L.filter(t => t.includes(' · ')), q = st.join(' · ').split(' · '); if (q.length > 2) { cutTxt = q.slice(2).join(' · '); const i = L.indexOf(st[0]), keep = L.filter(t => !st.includes(t)); keep.splice(i, 0, q.slice(0, 2).join(' · ')); L.splice(0, L.length, ...keep); } }
    p.textContent = L.join('\n'); p.hidden = !L.length;
    { const c0 = room && setGet().rank !== 0 ? roomCode() : null, rm = c0 && roomGet(c0); if (rm && rm.rows && !modeOff()) roomRows(p, rm, r.unit || '', L); }

    const old = ex.querySelector('.stdg-rec'), rk = ex.querySelector('.stdg-rank'), rt = recText(r, d); ex.innerHTML = '';
    if (rt && (rt[0] || rt[1])) { const e = mk('div', 'stdg-rec'); if (rt[0]) e.append(mk('span', 'stdg-newbest', rt[0])); if (rt[1]) e.append(rt[0] ? ' ' : '', mk('span', 'stdg-rt', rt[1])); ex.append(e); }
    if (vs && fr) ex.append(fr.el);
    const opp = early || vs || room ? null : oppRow(r); if (opp) ex.append(opp);

    if (UI2 && store.ok && !room && (r.named || (fin <= EARLY && !nickNow() && !store.raw('stdg-named')))) {
      r.named = true; store.putRaw('stdg-named', '1'); const e = mk('div', 'stdg-nm'), draw = () => { const n = myName0(), t = mk('span', 't', n), b = mk('button', 'btn', '바꾸기'); b.type = 'button'; t.append(mk('small', '', '이 기록의 이름')); b.setAttribute('aria-label', '이름 바꾸기. 지금은 ' + n); e.replaceChildren(faceEl(n, myBadge()), t, b); b.onclick = () => { const f = nameForm(draw); e.replaceChildren(f); f.firstChild.focus(); }; }; draw(); ex.append(e);
    }

    const jr = old && old.querySelector('.stdg-jr'), like = foot.querySelector('.stdg-like'), keyNew = Date.now() - newKeyAt < 10000, ownAll = [...box.querySelectorAll('.btn:not(.stdg-share)')]; let n = null;
    if (r.step && ownAll.some(b => b.textContent.includes(r.step.to))) r.step = null;
    const soft = !early && !r.best;
    if (I.crossed) n = { k: 'day', t: I.crossed };
    else if (I.sr) n = { k: 'ser', t: I.sr.text, act: I.sr.next ? null : ['승부 보기', '../../index.html#series=' + I.sr.id] };
    else if (I.today && I.today.gift) n = { k: 'gift', t: '🎁 오늘의 세 판을 다 했다. 선물 상자가 왔다' };
    else if (early) n = I.key ? { k: 'key', t: I.key, act: ['새 게임 열기', '../../index.html#pick'] } : null;
    else if (wkOn() && r.rank && r.rank.now && r.rank.now.tier > r.rank.was.tier) { const t = r.rank.now, e = mk('div', 'stdg-got'), s = mk('span'); s.append(mk('b', '', t.name + (jong(t.name) ? '이' : '가') + ' 되었다'), mk('small', '', '새 이름표가 열렸다')); e.append(s, nameTag(nickNow() || anonPeek() || '나', badgeTxt({ t: t.tier, p: '', f: 0 }))); n = { k: 'tag', el: e }; }
    else if (jr) n = { k: 'jr', el: jr, act: r.jr.k === 'done' ? ['이야기 보기', '../../index.html#journey'] : null };
    else if (fr && fr.k === 'rv') n = { k: 'rv', el: fr.el };
    else if (r.stamps && r.stamps.length) n = { k: 'st', t: r.stamps[0][1] + ' 새 도장: ' + r.stamps.map(x => x[2]).join(', ') };
    else if (I.today && !I.today.next && I.today.n >= I.today.of) n = { k: 'fin', t: '오늘의 세 판을 다 했다. 내일 새 세 판이 나온다' };
    else if (soft && r.step) n = { k: 'step', t: r.step.up ? '세 판 내리 ' + (r.step.clean ? '힌트 없이 ' : '') + '해냈다' : '쉬운 판으로 손을 풀어도 좋다', act: [r.step.to + (r.step.up ? '도 해 보기' : ' 하기'), () => { STDG.hideOverlay(); r.step.go(); }] };
    else if (soft && fr && fr.k === 'near' && (!opp || fr.kind === 'tip'))   n = { k: 'near', el: fr.el };
    else if (I.key && keyNew) n = { k: 'key', t: I.key, act: ['새 게임 열기', '../../index.html#pick'] };
    else if (soft && r.win && !I.today && !setGet().sound && !(setGet().sndq >= 2)) n = { k: 'snd', t: '소리를 켜면 손맛이 산다', act: ['🔊 소리 켜기', b => { setPut('sound', 1); unlock(); sfx('best'); b.disabled = true; b.textContent = '켰다'; }] };
    else if (soft && like && !room && !I.today) n = { k: 'like' };
    if (n && n.k === 'step' && !r.stepped) { r.stepped = true; d.so = d.so && typeof d.so === 'object' ? d.so : {}; d.so[r.step.id] = (d.so[r.step.id] | 0) + 1; save(d); }
    if (n && n.k === 'snd') setPut('sndq', (setGet().sndq | 0) + 1); if (n && n.k === 'like') { d.lkq = 1; save(d); }
    if (n && n.k === 'st') { r.stampSaid = true; noteHold = noteHold.filter(x => !/^새 도장/.test(x[1])); afterHold(() => { sfx('stamp'); buzz('stamp'); }); }
    if (n && n.el) { const a = n.el.querySelector('a'); if (a) a.remove(); }
    if (n && n.k !== 'like') { const e = n.el || mk('p', 'stdg-nw', n.t); e.classList.add('stdg-one'); ex.append(e); }
    if (stampEl && stampEl.classList.contains('show')) { r.noted = stampEl.querySelector('.ic').textContent + ' ' + stampEl.querySelector('b').textContent; stampEl.classList.remove('show'); clearTimeout(stampTimer); noteBusy = 0; noteHold = noteHold.concat(noteQ.splice(0)).slice(0, 4); } if (r.noted && !n) { const w = r.noted.split(', '); ex.append(mk('p', 'stdg-nw stdg-one', w.length > 2 ? w[0].split(':')[0] + ' ' + w.length + '개' : r.noted)); }

    if (fin <= 2 && !ex.querySelector('.stdg-nm .btn') && !setGet().sound && !room && (r.snd || !setGet().sndq)) { if (!r.snd) setPut('sndq', 1); r.snd = true; const b = mk('button', 'fl-snd', '🔊 소리 켜기'); b.type = 'button'; b.onclick = () => { setPut('sound', 1); unlock(); sfx('best'); b.disabled = true; b.textContent = '🔊 켰다'; }; ex.append(b); }

    const T = I.today && I.today.next && I.today.next[0] !== slugNow() ? I.today.next : null, main = I.sr && I.sr.next ? ['다음 판: ' + I.sr.next.title, '../../' + I.sr.next.url] : T ? ['오늘의 ' + (ORD[I.today.n] || '다음') + ' 판: ' + T[1], '../../' + T[2]] : I.today && I.today.gift ? ['🎁 선물 열러 가기', '../../index.html'] : null;
    const btn = (label, go, cls) => { const b = document.createElement(typeof go === 'string' ? 'a' : 'button'); b.className = 'btn' + (cls || ''); b.textContent = label; if (typeof go === 'string') b.href = go; else { b.type = 'button'; b.onclick = () => go(b); } return b; };
    const isPeek = b => /^(판|탑|그림|하늘) 보기$|^닫기$/.test(b.textContent.trim()), peeks = ownAll.filter(isPeek), own = ownAll.filter(b => !isPeek(b)), share = [...box.querySelectorAll('.stdg-share')], by = k => share.find(b => b.dataset.k === k);
    for (const k of ['send', 'share']) { const b = by(k); if (b && !room) b.textContent = '결과 보내기'; }
    const prim = own.find(b => b.classList.contains('primary')) || own[0] || null; let first = main ? btn(main[0], main[1], ' primary stdg-next') : prim; if (first && first !== prim && prim) prim.classList.remove('primary'); if (first) first.classList.add('primary');

    const rc = room && !main && !I.sr && !modeOff() ? roomCode() : null, rm = rc && roomGet(rc); let duel = null;
    if (rm && by('send')) { by('send').textContent = '친구에게 기록 보내기'; if (roomDue(rm)) duel = by('send'); else if (rm.rows.length > 1) { const u = rematchUrl(); if (u) duel = btn('새 판으로 다시 붙기', u); } }
    if (duel) { if (first) first.classList.remove('primary'); first = duel; first.classList.add('primary'); }
    const acts = [], alt = main ? [] : own.filter(b => b !== first && (duel || b !== prim)); if (r.win === false && alt[0]) acts.push(alt[0]);   if (n && n.act) acts.push(btn(n.act[0], n.act[1])); if (duel) acts.push(by('again')); else if (room) acts.push(by('send')); acts.push(...alt);
    const wk = I.today && !room && !early && wkOn() ? wkIds(wkGet())[0] : ''; if (wk) { const s = resultSaved; acts.push(by('again'), btn('한 주 표 보내기', () => wkSheet(wk, () => { if (s) STDG.overlay(s[0], s[1], s[2] || [{ label: '닫기', primary: true }], { result: true }); }, '결과로 돌아가기'))); }
    if (!early || room) acts.push(by('again'), by('send'), by('share'), by('rep')); const A = acts.filter((b, i) => b && b !== first && acts.indexOf(b) === i), show = n && n.k === 'like' ? [] : A.slice(0, 2), rest = [...(main ? own : []), ...A.filter(b => !show.includes(b)), ...share.filter(b => b !== first && !A.includes(b))];
    box.innerHTML = ''; if (first) box.append(first); show.forEach(b => box.append(b));
    if (n && n.k === 'like') { const b = [...like.querySelectorAll('button')], q = mk('p', 'stdg-nw stdg-one', '이 게임 어떤가?'); ex.append(q); b.forEach(x => { const f = x.onclick; x.onclick = () => { f.call(x); q.textContent = +x.dataset.v > 0 ? '이런 게임을 더 보여 주겠다' : '다른 종류로 보여 주겠다'; b.forEach(y => y.remove()); }; box.append(x); }); }

    const m = mk('details', 'stdg-more'), reco = foot.querySelector('.stdg-reco'), back = btn('첫 화면', '../../index.html', ''); m.innerHTML = '<summary>더 보기</summary>'; back.className = 'stdg-back';
    if (alone) m.append(mk('p', 'stdg-al', alone));
    if (old) { const q = mk('div', 'stdg-rec'); for (const s of ['.stdg-ms', '.stdg-rv', '.stdg-jr']) { const e = old.querySelector(s); if (e && !(n && n.el === e)) q.append(e); } const s = q.querySelector('.stdg-ms span'); if (s) s.textContent = s.textContent.replace(/^ · /, ''); if (q.childNodes.length) m.append(q); }
    if (rk) m.append(rk); if (r.noted && n) m.append(mk('p', 'stdg-al', r.noted));   if (r.stamps && r.stamps.length && !(n && n.k === 'st')) m.append(mk('p', 'stdg-al', r.stamps[0][1] + ' 새 도장: ' + r.stamps.map(x => x[2]).join(', ')));
    if (r.stars && !el.querySelector('.stdg-sw')) m.append(mk('p', 'stdg-al', STARSAY.join(' · ')));
    { const c = mk('div', 'controls'); rest.concat(peeks.slice(0, 1)).forEach(b => c.append(b)); if (c.childNodes.length) m.append(c); }
    if (I.key && !(n && n.k === 'key')) { const e = mk('div', 'stdg-row'); e.append(mk('span', 'stdg-key', I.key), btn('새 게임 열기', '../../index.html#pick', ' stdg-pick')); m.append(e); }
    if (reco) m.append(reco); if (like && !(n && n.k === 'like')) m.append(like);
    if (cutTxt) m.append(mk('p', 'stdg-al', cutTxt));
    foot.innerHTML = ''; const links = mk('div', 'stdg-links'); if (m.childNodes.length > 1) links.append(m); links.append(back); foot.append(links);
    flow('res', el, r, { room, near: !!(opp || (n && /^(near|rv)$/.test(n.k)) || r.bare) });
  }

  let peekEl = null;
  function peekOff() { if (peekEl) { peekEl.remove(); peekEl = null; } }
  function peekOn() {
    peekOff(); const el = overlayEl, main = el.querySelector('.controls > .btn.primary'); peekEl = document.createElement('div'); peekEl.className = 'stdg-peek'; const a = document.createElement('button'); a.type = 'button'; a.className = 'btn'; a.textContent = '결과 보기';
    a.onclick = () => { peekOff(); if (el.classList.contains('res2')) { shownAt = performance.now(); el.classList.add('show'); } }; peekEl.append(a);
    if (main) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn primary'; b.textContent = main.textContent; b.onclick = () => { peekOff(); main.click(); }; peekEl.append(b); }
    document.body.append(peekEl); try { a.focus({ preventScroll: true }); } catch (e) {   }
  }




  const EARLY = 3;
  function resultFold(el, fk) {
    const ex = el.querySelector('.stdg-extra'), foot = el.querySelector('.stdg-foot'), box = el.querySelector('.controls'), r = lastResult; if (foot.querySelector('.stdg-more')) return;
    const early = funStats().fin <= EARLY, rec = ex.querySelector('.stdg-rec'), m = document.createElement('details'), keyRow = foot.querySelector('.stdg-key') && foot.querySelector('.stdg-key').parentNode, next = foot.querySelector('.stdg-next');
    if (r.step && [...box.querySelectorAll('.btn:not(.stdg-share)')].some(b => b.textContent.includes(r.step.to))) r.step = null;
    const news = early ? 'key' : r.best ? 'best' : r.jr ? 'jr' : r.rival && r.rival.fresh.length ? 'rv' : r.step ? 'step' : fk === 'near' ? 'near' : Date.now() - newKeyAt < 10000 ? 'key' : r.win && !next && !setGet().sound && !setGet().sndq ? 'snd' : '';
    m.className = 'stdg-more'; m.innerHTML = '<summary>더 보기</summary>';
    const take = e => { if (e) m.append(e); }, offer = (cls, text, label, fn) => { const o = document.createElement('div'), t = document.createElement('span'), b = document.createElement('button'); o.className = 'stdg-row ' + cls; t.className = 'stdg-today'; t.textContent = text; b.type = 'button'; b.className = 'btn'; b.textContent = label; b.onclick = () => fn(o, t, b); o.append(t, b); foot.prepend(o); };
    if (fk && fk !== 'vs' && fk !== news) take(ex.querySelector('.stdg-fr'));
    if (news === 'step') { const s = r.step, d = get(); d.so = d.so && typeof d.so === 'object' ? d.so : {}; d.so[s.id] = (d.so[s.id] | 0) + 1; save(d); offer('stdg-step', s.up ? '세 판 내리 ' + (s.clean ? '힌트 없이 ' : '') + '해냈다' : '쉬운 판으로 손을 풀어도 좋다', s.to + (s.up ? '도 해 보기' : ' 하기'), () => { STDG.hideOverlay(); s.go(); }); }
    if (news === 'snd') { setPut('sndq', 1); offer('stdg-snd', '소리를 켜면 손맛이 산다', '🔊 켜기', (o, t, b) => { setPut('sound', 1); unlock(); sfx('best'); t.textContent = '켰다. 끄는 곳은 ' + (menuEl ? '메뉴' : '하는 법') + '에 있다'; b.remove(); }); }
    if (rec) {
      const r2 = document.createElement('div'); r2.className = 'stdg-rec';
      for (const [k, q] of [['ms', '.stdg-ms'], ['rv', '.stdg-rv'], ['jr', '.stdg-jr']]) { const e = rec.querySelector(q); if (e && (k !== news || (k === 'rv' && fk))) r2.append(e); }
      if (r2.childNodes.length) { const s = r2.querySelector('.stdg-ms span'); if (s) s.textContent = s.textContent.replace(/^ · /, ''); m.append(r2); }
      if (!rec.textContent.trim()) rec.remove();
    }
    take(ex.querySelector('.stdg-rank'));

    const vs = !!(cur && cur.kind !== 'free' && CH && (CH.room || CH.target !== null || cur.kind === 'challenge')), own = [...box.querySelectorAll('.btn:not(.stdg-share)')].length, ORDER = ['send', 'share', 'again', 'rep'];
    const showKey = keyRow && news === 'key', shares = [...box.querySelectorAll('.stdg-share')].sort((a, b) => ORDER.indexOf(a.dataset.k) - ORDER.indexOf(b.dataset.k));
    const left = Math.max(vs ? 1 : 0, vs ? 5 - own - (next ? 1 : 0) - (showKey ? 1 : 0) : early ? 0 : 3 - own), fold = shares.slice(left);
    const like = foot.querySelector('.stdg-like');
    if (like && !(!news && !next && !vs)) take(like); else if (like) { const d = get(); d.lkq = 1; save(d); }
    if (keyRow && !showKey) take(keyRow);
    take(foot.querySelector('.stdg-reco'));
    if (fold.length) { const c = document.createElement('div'); c.className = 'controls'; fold.forEach(b => c.append(b)); m.append(c); }
    const nr = foot.querySelector('.stdg-nextrow'); if (nr) { const bk = nr.querySelector('.stdg-back'); if (bk) nr.replaceWith(bk); }
    m.addEventListener('toggle', () => { if (stampEl && stampEl.classList.contains('show')) notePlace(); });
    if (m.childNodes.length > 1) foot.append(m);
  }



  async function cardArt(r) {
    const A = window.STDG_ART; if (!A) return {}; const load1 = async svg => { const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await im.decode(); return im; };
    try { const j = jrGet(), sky = await load1(A.sky({ w: 540, h: 150, now: new Date(), dark: false, lit: j ? j.cards : [], id: 'card', air: false }).svg), n = r.rival ? Math.min(3, r.rival.n) : 0, tb = wkOn() ? badge(myBadge()) : null, EM = window.STDG_PICS && STDG_PICS.EM, tsv = ic => { const nm = EM && EM[ic]; return nm ? load1(STDG_PICS.mark(nm).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')) : null; }, tag = tb && tb.t >= 0 ? Object.assign(tb, { ic: await tsv(TIERS[tb.t][0]), st: tb.p ? await tsv(STAMPS.find(s => s[0] === tb.p)[1]) : null }) : null, face = n ? await load1(A.face(['', 'turtle', 'rabbit', 'fox'][n]).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" ')) : null; return { sky, face, tag }; } catch (e) { return {}; }
  }
  function cardImage(r, nick, code, art) {
    art = art || {};
    const c = document.createElement('canvas'); c.width = c.height = 1080; const g = c.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 1080, 1080); grd.addColorStop(0, '#2f6fde'); grd.addColorStop(1, '#1d4aa3');
    g.fillStyle = grd; g.fillRect(0, 0, 1080, 1080);
    g.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.roundRect ? g.roundRect(760 - i * 40, 80 + i * 150, 260, 120, 24) : g.rect(760 - i * 40, 80 + i * 150, 260, 120); g.fill(); }
    const F = '"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif';
    g.fillStyle = '#fff'; g.textBaseline = 'alphabetic';
    g.font = '700 54px ' + F; g.fillText('두뇌오락실', 80, 140);
    g.font = '700 84px ' + F; g.fillText(gameName(), 80, 330);
    g.font = '800 210px ' + F; const sw = Math.min(820, g.measureText(fmt(r.score)).width); g.fillText(fmt(r.score), 80, 580, 820);
    g.font = '700 70px ' + F; g.fillText(r.unit, 80 + sw + 16, 580);
    g.font = '600 46px ' + F; g.fillStyle = 'rgba(255,255,255,.92)';
    const lines = [(code ? '대결방 ' + code : '같은 판 대결') + ' · ' + today(), (Date.now() - recBestAt < 8000 ? '최고 기록 갱신!' : ''), (nick && nick !== '나' ? nick + '의 도전장' : '도전장') + ' · 넘을 수 있을까?'].filter(Boolean);
    const LY = i => (art.sky ? 662 : 720) + i * (art.sky ? 58 : 80); lines.forEach((t, i) => { if (!art.tag || i < lines.length - 1 || !nick || nick === '나') g.fillText(t, 80, LY(i)); });
    if (art.tag && nick && nick !== '나') {
      const T = art.tag, y = LY(lines.length - 1), nw = Math.min(400, g.measureText(nick).width), W = nw + 44 + (T.ic ? 54 : 0) + (T.st ? 54 : 0); let x = 102;
      g.fillStyle = ['#e1e6ec', '#fbd6dc', '#f0dcbd', '#cfe6f5', '#fbeec0', '#ddd7f5', '#fde39a', '#cddaff'][T.t]; g.beginPath(); g.roundRect ? g.roundRect(80, y - 44, W, 58, 16) : g.rect(80, y - 44, W, 58); g.fill();
      if (T.ic) { g.drawImage(T.ic, x - 8, y - 38, 46, 46); x += 46; } g.fillStyle = '#1b2026'; g.fillText(nick, x, y, 400); x += nw + 6; if (T.st) g.drawImage(T.st, x, y - 38, 46, 46); x = 80 + W + 14;
      if (T.f) { g.fillStyle = '#ffd9d3'; g.fillRect(x, y - 38, 5, 48); g.beginPath(); g.moveTo(x + 5, y - 38); g.lineTo(x + 39, y - 38); g.lineTo(x + 31, y - 25); g.lineTo(x + 39, y - 12); g.lineTo(x + 5, y - 12); g.fill(); x += 46; g.fillStyle = '#fff'; g.fillText(T.f, x, y); x += g.measureText(T.f).width + 14; }
      g.fillStyle = 'rgba(255,255,255,.92)'; g.fillText('의 도전장', x, y, 1000 - x); }
    if (art.face) { g.beginPath(); g.arc(900, 420, 116, 0, 7); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill(); g.drawImage(art.face, 812, 332, 176, 176); }
    if (art.sky) g.drawImage(art.sky, 0, 805, 1080, 300);
    return c;
  }

  let sayEl = null;
  function sayLine() {
    if (!HAS_DOM || !document.body) return null;
    if (!sayEl) { sayEl = document.createElement('div'); sayEl.className = 'stdg-say'; sayEl.setAttribute('role', 'status'); sayEl.setAttribute('aria-live', 'polite'); sayEl.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap'; document.body.appendChild(sayEl); }
    return sayEl;
  }
  function say(t) { const e = sayLine(); if (!e) return; e.textContent = ''; setTimeout(() => { e.textContent = t; }, 50); }

  function setRow(opt) {
    opt = opt || {};
    const box = document.createElement('div'); box.className = 'stdg-set';
    const mk = (k, on, off) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn';
      const draw = () => { const v = !!setGet()[k]; b.textContent = v ? on : off; b.setAttribute('aria-pressed', String(v)); };
      b.onclick = () => { setPut(k, setGet()[k] ? 0 : 1); draw(); if (k === 'sound' && setGet().sound) sfx('ok'); if (k === 'buzz' && setGet().buzz) buzz('stamp'); };
      draw(); window.addEventListener('stdg-settings', draw); return b;
    };
    box.append(mk('sound', '🔊 소리 켬', '🔇 소리 끔'));
    if (HAS_DOM && navigator.vibrate) box.append(mk('buzz', '📳 진동 켬', '📴 진동 끔'));
    if ((slug || pathSlug) && goalNow && goalNow.m && !NOGHOST.includes(slugNow())) box.append(mk('ghost', '👻 그림자 켬', '👻 그림자 끔'));
    if (UI2 && opt.calm) box.append(mk('calm', '🕰️ 시간 없이 하기 켬', '🕰️ 시간 없이 하기 끔'));
    if (opt.rank) box.append(mk('rank', '🪁 랭크 보임', '🪁 랭크 숨김'));
    if (slug || pathSlug) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = '📊 내 기록'; b.onclick = () => myStats(); box.append(b); }
    if ((slug || pathSlug) && roomGame(slug || pathSlug)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = '👥 친구 부르기'; b.onclick = () => invite(); box.append(b); }
    return box;
  }

  function myStats() {
    if (!HAS_DOM) return;
    const d = get(), u = (goalNow && goalNow.unit) || d.unit || '', best = topOf(d), dir = best ? best[1] : d.fdir || d.dir || 'high', has = !!best, ms = starOf(gxOf(d)), wk = weekOf(), own = mbKey() !== '_';
    const lost = x => lvGame(d) && !x.win, gone = lvGame(d) ? lvLost(logList({ slug: slugNow() })) : () => false;
    const wkBest = own || lvGame(d) ? logList({ slug: slugNow(), mode: own ? mbKey() : undefined }).filter(x => x.v !== null && !lost(x) && !(x.v === 0 && dir !== 'low') && weekOf(x.t * 1000) === wk).reduce((a, x) => a === null || better(x.v, a, dir) ? x.v : a, null) : Array.isArray(d.wb) && d.wb[0] === wk && d.wb[2] === dir ? d.wb[1] : null;
    STDG.overlay('내 기록 · ' + gameName(), !d.finishes ? '아직 끝낸 판이 없다.' : has ? bestName(mbKey()) + '최고 ' + fmt(best[0]) + u + ' (' + (dir === 'low' ? '낮을수록' : '높을수록') + ' 좋다)' : own && typeof d.fbest === 'number' ? '지금 고르기로 남긴 기록은 아직 없다.' : '이 게임은 판 수와 이긴 판만 센다.', [{ label: '닫기', primary: true }], { keepResult: true });
    const ex = overlayEl.querySelector('.stdg-extra'), esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    let h = '<div class="stdg-my"><div class="msr"><b>숙련도 <span aria-hidden="true">' + ms.text + '</span><span class="stdg-sr">5칸 중 ' + ms.n + '</span></b><span class="bar" aria-hidden="true"><i style="width:' + ms.pct + '%"></i></span><small>' + (ms.next ? '다음 칸까지 ' + ms.left + '점' : '다섯 칸을 다 채웠다') + '</small></div>';
    h += '<div class="grid"><div><b>' + fmt(d.finishes) + '</b><span>끝낸 판</span></div><div><b>' + fmt(d.wins) + '</b><span>이긴 판</span></div><div><b>' + (d.days || []).length + '</b><span>한 날</span></div><div><b>' + (has && wkBest !== null ? fmt(wkBest) + esc(u) : '–') + '</b><span>이번 주 최고</span></div></div>';
    if (goalNow) { const rv = Math.min(3, own && goalNow.m ? (mbOf(d) || [])[2] | 0 : d.rv | 0), gu = goalNow.unit || u; h += '<p class="rvr">맞수 ' + RIVALS.map((R, i) => '<span' + (i < rv ? ' class="on"' : '') + '>' + R[0] + ' ' + R[1] + (goalNow.m ? ' ' + fmt(goalNow.m[i]) + esc(gu) : '') + (i < rv ? ' ✓' : '') + '</span>').join(' ') + '</p>'; }
    const tr = trend(logList({ slug: slugNow(), mode: mbKey() === '_' ? '' : mbKey(), limit: 20 }), { dir, unit: u, marks: goalNow && goalNow.m });
    if (tr) h += '<p class="hd">최근 ' + tr.n + '판' + (mbKey() === '_' ? '' : ' (지금 고르기)') + '</p>' + tr.html;
    const top = has && d.tdir === dir && Array.isArray(d.top) ? d.top.filter(x => Array.isArray(x) && typeof x[0] === 'number' && !gone(x[0])).slice(0, 5) : [];
    if (top.length) h += '<p class="hd">내 기록 다섯' + (own ? ' (모든 고르기)' : '') + '</p><ol>' + top.map(x => '<li><b>' + fmt(x[0]) + esc(u) + '</b><span>' + (x[1] ? mdTxt(x[1]) : '') + '</span></li>').join('') + '</ol>';

    const me = nickNow() || anonPeek(), fb = {}, all = rooms();
    for (const code of Object.keys(all)) { const rm = all[code]; if (!rm || rm.s !== slugNow() || !Array.isArray(rm.rows)) continue; const rd = rm.d === 'low' ? 'low' : 'high', mine = meIn(rm);
      for (const x of rm.rows) { const nm = cleanName(x[0]); if (!nm || nm === mine || nm === me || nm === '나') continue; if (!fb[nm] || better(x[1], fb[nm][0], rd)) fb[nm] = [x[1], rm.u || u]; } }
    const fl = Object.keys(fb).slice(0, 3);
    if (fl.length) h += '<p class="hd">같은 방에서 붙은 친구</p><ol class="fr">' + fl.map(n => '<li><b>' + esc(n) + '</b><span>' + fmt(fb[n][0]) + esc(fb[n][1]) + '</span></li>').join('') + '</ol>';
    ex.innerHTML = h + '</div>'; trendOn(ex);
  }


  function trend(list, o) {
    const P = list.filter(x => typeof x.v === 'number' && (x.win || x.approx || o.unit !== '단계' || x.slug === 'pin-circle')).slice(0, 20).reverse(), n = P.length; if (n < 2) return null;
    const low = o.dir === 'low', v = P.map(x => x.v), W = 300, H = 104, L = 8, RR = 62, T = 10, B = 12; let lo = Math.min(...v), hi = Math.max(...v);
    const pad = (hi - lo) * .15 || Math.max(1, Math.abs(hi) * .1), mk = (o.marks || []).map((m, i) => [m, i]).filter(x => x[0] >= lo - (hi - lo || 1) * .6 && x[0] <= hi + (hi - lo || 1) * .6); for (const x of mk) { lo = Math.min(lo, x[0]); hi = Math.max(hi, x[0]); } lo -= pad; hi += pad;
    const X = i => Math.round((L + (W - L - RR) * (n === 1 ? .5 : i / (n - 1))) * 10) / 10, Y = a => { const k = (a - lo) / (hi - lo); return Math.round((T + (H - T - B) * (low ? k : 1 - k)) * 10) / 10; };
    const bi = v.reduce((b, a, i) => better(a, v[b], o.dir) ? i : b, 0), u = o.unit || ''; let s = '', used = [];
    for (const [m, i] of mk) { const y = Y(m); if (used.some(z => Math.abs(z - y) < 14)) continue; used.push(y); s += '<path d="M' + L + ' ' + y + 'H' + (W - RR + 6) + '" class="rf"/><text x="' + (W - RR + 10) + '" y="' + (y + 4.5) + '" class="lb">' + RIVALS[i][1] + ' ' + fmt(m) + '</text>'; }
    s += '<path d="' + v.map((a, i) => (i ? 'L' : 'M') + X(i) + ' ' + Y(a)).join('') + '" class="ln"/>';
    s += v.map((a, i) => '<circle cx="' + X(i) + '" cy="' + Y(a) + '" r="' + (i === n - 1 || i === bi ? 4.5 : 2.6) + '" class="' + (i === bi ? 'bs' : 'pt') + '"/>').join('') + '<circle r="7" class="cu" visibility="hidden"/>';
    const say = i => (P[i].approx ? mdTxt(P[i].day) : mdTxt(P[i].day) + ' ' + new Date(P[i].t * 1000).getHours() + '시') + ' · ' + fmt(v[i]) + u + (i === bi ? ' (이 가운데 최고)' : i === n - 1 ? ' (마지막 판)' : ''), d = v[n - 1] - v[0], up = low ? d < 0 : d > 0;
    return { n, html: '<div class="stdg-tr" data-p="' + v.map((a, i) => X(i) + ',' + Y(a)).join(' ') + '"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="최근 ' + n + '판의 기록: ' + v.map(a => fmt(a) + u).join(', ') + '">' + s + '</svg><p aria-live="polite">' + say(n - 1) + '</p><i hidden>' + P.map((x, i) => say(i)).join('|').replace(/[<>&]/g, '') + '</i></div>', up };
  }
  function trendOn(root) {
    root.querySelectorAll('.stdg-tr').forEach(b => {
      const svg = b.querySelector('svg'), cu = b.querySelector('.cu'), out = b.querySelector('p'), say = b.querySelector('i').textContent.split('|'), P = b.dataset.p.split(' ').map(x => x.split(',').map(Number));
      const at = e => { const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 300; let k = 0; P.forEach((p, i) => { if (Math.abs(p[0] - x) < Math.abs(P[k][0] - x)) k = i; }); cu.setAttribute('cx', P[k][0]); cu.setAttribute('cy', P[k][1]); cu.setAttribute('visibility', 'visible'); out.textContent = say[k]; };
      svg.addEventListener('pointermove', at); svg.addEventListener('pointerdown', at);
    });
  }
  function labelCanvases() {
    if (!menuEl && /\/games\/[^/]+\//.test(location.pathname)) document.querySelectorAll('details.help').forEach(h => { if (!h.querySelector('.stdg-set')) h.appendChild(setRow()); });
    if (/\/games\/[^/]+\//.test(location.pathname) && !SEE && !REPLAY) document.querySelectorAll('details.help').forEach(h => { if (h.querySelector('.stdg-tell')) return; const p = document.createElement('p'), b = document.createElement('button'); p.className = 'stdg-tell'; b.type = 'button'; b.textContent = '이 판 알리기'; b.onclick = tellOpen; b.dataset.ic = 'share'; p.append('판이 이상하면', b); h.appendChild(p); });
    sayLine();
    const wrap = document.querySelector('.wrap'); if (wrap && !document.querySelector('main, [role="main"]')) wrap.setAttribute('role', 'main');
    const top = document.querySelector('.topbar'); if (top && !top.closest('main, [role="main"], header, [role="banner"]')) top.setAttribute('role', 'banner');
    document.querySelectorAll('canvas').forEach(c => {
      if (c.width < 100 && c.clientWidth < 100) { if (!c.getAttribute('aria-label')) c.setAttribute('aria-hidden', 'true'); return; }
      if (!c.getAttribute('aria-label')) { c.setAttribute('role', 'img'); c.setAttribute('aria-label', gameName() + ' 판. 규칙은 위에, 하는 법은 아래에 있다.'); }
    });

    document.querySelectorAll('#msg, .msg, #status, .status, #note, #info, #verdict, #why, #exp, #phase, #turninfo, #turnTo, #tip, #modeLine, #trapped, #solved, #sayNo, #sayGo, #chipText, #fb').forEach(e => { if (!e.closest('[aria-live]') && !e.querySelector('[aria-live]')) e.setAttribute('aria-live', 'polite'); });
  }
  if (HAS_DOM) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', labelCanvases); else setTimeout(labelCanvases, 0); }


  if (HAS_DOM) {
    const outside = t => !t || !t.closest || t.closest('.topbar, .overlay, details, footer, .toast, #newBtn');
    const reading = t => t && t.closest && t.closest('.rule, .lead');
    document.addEventListener('pointercancel', e => { if (begunBy === e.pointerId) { begun = false; begunBy = null; } }, true);
    document.addEventListener('pointerup', () => { begunBy = null; }, true);
    const touchOn = () => { handOff(); const w = document.querySelector('.stdg-hush'); if (w) w.classList.remove('stdg-hush'); };
    const mark = e => { if (!outside(e.target) && !reading(e.target) && !begun) { begun = true; begunBy = e.pointerId; } if (!outside(e.target)) { touchOn(); boardAt = Date.now(); lastPt = [e.clientX, e.clientY]; if (playing) { touched = true; if (!startAt) startAt = boardAt; } } };
    document.addEventListener('pointerdown', mark, true); document.addEventListener('click', e => { if (!e.detail && !outside(e.target)) touchOn(); }, true);
    document.addEventListener('pointerdown', () => { downAt = performance.now(); if (playing) wakeOn(); }, true);
    document.addEventListener('visibilitychange', () => { if (document.hidden) wakeOff(); else if (playing) wakeOn(); });
    document.addEventListener('keydown', e => { if (e.key !== 'Tab' && e.key !== 'Escape' && !e.altKey && !e.ctrlKey && !e.metaKey && !(e.target && e.target.closest && (e.target.closest('.overlay') || ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.topbar, details')))))  { touchOn(); boardAt = Date.now(); lastPt = null; begun = true; if (playing) { touched = true; if (!startAt) startAt = boardAt; } } }, true);
    document.addEventListener('click', e => {
      const b = e.target && e.target.closest && e.target.closest('#newBtn');
      if (!b || askBypass || b.dataset.ask === 'own' || !playing || !touched || !/^(새 판|다시|처음부터)$/.test(b.textContent.trim())) return;
      if (overlayEl && overlayEl.classList.contains('show')) return;
      e.preventDefault(); e.stopImmediatePropagation();
      STDG.overlay('지금 판을 버릴까?', '하던 판은 기록이 안 남는다.', [
        { label: '새 판', primary: true, onClick: () => { touched = false; askBypass = true; try { b.click(); } finally { askBypass = false; } } },
        { label: '계속하기' },
      ]);
    }, true);
  }

  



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
    cv.addEventListener('pointerdown', e => { if (!e.isTrusted) return; on = false; box.style.display = 'none'; });
    window.addEventListener('resize', later); window.addEventListener('scroll', later, { passive: true });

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

    const send = (type, rr, cc, el) => { const q = o.rect(rr, cc); if (!q) return; const b = cv.getBoundingClientRect(), sx = b.width / (cv.clientWidth || b.width) || 1; (el || cv).dispatchEvent(new PointerEvent(type, { bubbles: true, clientX: b.left + (q.x + q.w / 2) * sx, clientY: b.top + (q.y + q.h / 2) * sx, pointerId: 1, pointerType: 'mouse', button: 0, buttons: type === 'pointerup' ? 0 : 1, isPrimary: true })); };
    const api = { pos: () => [r, c], set(rr, cc) { r = rr; c = cc; place(); }, place: later, send, get on() { return on && document.activeElement === cv; } };
    window.__kb = api;
    return api;
  }




  function inviteSheet(o) {
    const back = o.back || (() => {}), more = o.more || [], w2 = two(); let asked = !w2 || !!nickNow() || !!store.raw('stdg-nickask');
    const btns = [{ k: 'send', label: w2 && o.to ? aliasOf(o.to) + '에게 보내기' : '링크 보내기', primary: true, keep: true, onClick: () => send() }, { k: 'qr', label: 'QR 보이기', keep: true, onClick: () => qrShow() }]
      .concat(more.map(b => ({ k: b.k, label: b.label, keep: true, onClick: () => b.onClick(nameNow()) })), [{ label: o.backLabel || '닫기', onClick: back }]);
    STDG.overlay(o.title, (w2 && o.short) || o.text, btns, { onEsc: back, keepResult: true });
    const el = overlayEl, ex = el.querySelector('.stdg-extra'), p = el.querySelector('p'); el.classList.add('stdg-inv');
    ex.innerHTML = '<div class="stdg-qrbox" hidden><p class="stdg-qrsay"></p></div>' + (o.code ? '<button type="button" class="stdg-code"></button>' : '') + '<input class="stdg-nick" maxlength="12" placeholder="내 이름 (별명)" aria-label="내 이름">';
    if (o.code) { const cb = ex.querySelector('.stdg-code'); cb.textContent = '방 코드 ' + o.code; cb.setAttribute('aria-label', '방 코드 ' + o.code + ' 복사'); cb.onclick = async () => STDG.toast(await copyText(o.code) ? '방 코드를 복사했다.' : '복사가 안 된다.'); }
    if (o.emo) { const pre = document.createElement('pre'); pre.className = 'stdg-emo'; pre.setAttribute('aria-label', '함께 보낼 결과: ' + o.emo.replace(/\n/g, ', ')); pre.textContent = o.emo; ex.prepend(pre); }
    const inp = ex.querySelector('input'); if (w2) inp.maxLength = 8; const box = ex.querySelector('.stdg-qrbox'), button = k => el.querySelector('.btn[data-k="' + k + '"]'), qb = button('qr');
    if (w2) {
      const line = (cls, t) => { const e = document.createElement('p'); e.className = cls; e.textContent = t; return e; }, foot = el.querySelector('.stdg-foot'), in2 = more.filter(b => !b.main);
      const lb = line('stdg-lb', '친구에게 보일 이름'); inp.before(lb);
      if (nickNow()) { const b = mk('button', 'stdg-nk', (o.keep || nickNow()) + ' 이름으로 보낸다 · 바꾸기'); b.type = 'button'; b.onclick = () => { b.remove(); lb.hidden = inp.hidden = false; inp.focus(); }; lb.hidden = inp.hidden = true; inp.after(b); }
      foot.append(fold('inv', '다른 방법', ['QR', o.code ? '방 코드' : ''].concat(in2.map(b => b.label.replace(/^[^가-힣]+/, ''))).filter(Boolean).join(', '), [box, qb, ...in2.map(b => button(b.k)), ex.querySelector('.stdg-code')].filter(Boolean)));
      if (o.note) foot.append(line('stdg-nt', o.note));
    }
    inp.value = (w2 && !o.keep && nickNow()) || o.name || nickNow() || anonName(); if (w2 && inp.value === anonName()) { inp.placeholder = '비우면 「' + inp.value + '」'; inp.value = ''; }
    const nameNow = () => { const n = cleanName(inp.value); if (n && n !== o.keep) nickPut(n); return w2 && n && n !== o.keep ? nickNow() : n; }, badNow = () => { const n = cleanName(inp.value); return w2 && n && n !== o.keep && n !== nickNow() ? nickBad(n) : ''; };
    function qrShow(force) {
      const on = force !== undefined ? force : box.hidden;
      if (on) {
        const m = o.make(nameNow()), c = qrCanvas(m.qr || m.url, 184);
        box.querySelectorAll('canvas').forEach(x => x.remove());
        if (!c) { STDG.toast('링크가 길어서 QR로는 안 된다. 링크로 보내면 된다.'); return; }
        c.setAttribute('aria-label', '초대 QR 코드'); box.prepend(c);
        box.querySelector('.stdg-qrsay').textContent = (typeof o.qrSay === 'function' ? o.qrSay() : o.qrSay) || '친구가 카메라로 찍으면 같은 판이 열린다.';
      }
      box.hidden = !on; if (!w2) { p.hidden = on; const emo = ex.querySelector('.stdg-emo'); if (emo) emo.hidden = on; }
      qb.textContent = on ? 'QR 숨기기' : 'QR 보이기';
    }
    async function send() {
      if (badNow()) { STDG.toast(badNow()); inp.focus(); return; }
      if (!asked && !nameNow()) { asked = true; store.putRaw('stdg-nickask', '1'); const q = mk('p', 'stdg-nt', '이름을 적으면 친구가 알아본다. 비운 채 한 번 더 누르면 그대로 보낸다.'); q.setAttribute('role', 'status'); inp.after(q); inp.focus(); return; }
      const m = o.make(nameNow());
      if (navigator.share) { try { await navigator.share({ title: o.game || gameName() || '두뇌오락실', text: m.text, url: m.url }); if (o.sent) o.sent(); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      STDG.toast(await copyText(m.text + '\n' + m.url) ? '링크를 복사했다. 단톡방에 붙여 넣으면 된다.' : '복사가 안 된다.');
      if (o.sent) o.sent();
    }
    inp.onchange = () => { if (!box.hidden) qrShow(true); };
    return { el, p, nameNow, send, refresh() { if (!box.hidden) qrShow(true); }, title(t) { el.querySelector('h2').textContent = t; }, button };
  }
  const mk = (tag, cls, t) => { const e = document.createElement(tag); if (cls) e.className = cls; if (t) e.textContent = t; return e; };
  const clockTxt = at => { const d = new Date(at * 1000); return d.getHours() + '시 ' + d.getMinutes() + '분' + (d.getSeconds() ? ' ' + d.getSeconds() + '초' : ''); };
  const linkOf = (sl, params) => { const u = new URL(PUBLIC + 'games/' + sl + '/index.html'); for (const [k, v] of Object.entries(params)) if (v !== null && v !== undefined && v !== '') u.searchParams.set(k, v); if (UI2) u.searchParams.set('ui', '2'); return u.toString(); };

  function chatLine(me, game, room, at) {
    const L = me + ': ' + game, rows = room.rows || [], u = room.u || '', m = rows.find(x => x[0] === me), o = rows.filter(x => x[0] !== me); if (at) return L + ' 같이 하자. ' + clockTxt(at) + '에 시작한다';
    if (!m) return L + ' 한 판 붙자'; const s = L + ' ' + fmt(m[1]) + u; if (!o.length) return s + '. 이겨 봐';
    if (o.length > 1) return s + '. ' + rows.length + '명 가운데 ' + (rows.filter(x => better(x[1], m[1], room.d)).length + 1) + '위다';
    const d = fmt(Math.abs(m[1] - o[0][1])) + u + ' 차이로 '; return m[1] === o[0][1] ? s + '. 비겼다. 한 판 더' : better(m[1], o[0][1], room.d) ? s + '! ' + d + '이겼다' : s + '. ' + d + '졌다. 한 판 더';
  }
  const prev = room => { const p = room.pv && roomGet(room.pv); return p && (p.rows || []).length ? { pv: room.pv, pr: rowsStr(p.rows), pu: p.u || null, pd: p.d === 'low' ? 'l' : null } : {}; };

  function roomSheet(x) {
    const code = x.code, r = x.r, room0 = roomGet(code) || {};
    const u = r ? r.unit : room0.u || null, dir = r ? r.dir : room0.d || null;
    const foe = (room0.rows || []).map(y => y[0]).filter(n => n !== meIn(room0)), to = !two() ? '' : x.to || room0.to || (foe.length === 1 ? friendAt(code, foe[0], friends()) || foe[0] : foe.length ? '' : roomFrom(code));
    let at = 0, iv = null, sh = null;
    const stop = () => { clearInterval(iv); iv = null; at = 0; };
    const back = () => { stop(); if (x.back) x.back(); };
    const make = n => {
      const room = roomGet(code) || {}, old = room.me, me = n || myName(room);
      let rows = (room.rows || []).map(y => y[0] === old && old !== me ? [me, y[1]] : y);
      if (r) rows = mergeRows(rows, [[me, r.score]], r.dir);
      const g0 = room.gh && typeof room.gh === 'object' ? Object.fromEntries(Object.entries(room.gh).map(([k, v]) => [k === old && old !== me ? me : k, v])) : {}, gh = r && r.gh ? ghRoom({ gh: g0 }, me, r.score, r.gh, r.dir) : g0;
      let sv = roomPut(code, Object.assign({ s: x.slug, me, rows, gh }, to ? { to } : {}, u ? { u } : {}, dir ? { d: dir } : {})); if (old && old !== '나') { roomAka(code, old, me); sv = roomGet(code) || sv; }
      const has = sv.rows.length > 0, atq = at ? at.toString(36) : null, mg = has && Array.isArray(gh[me]) ? me + '~' + gh[me][1] : null;
      return {
        url: linkOf(x.slug, Object.assign({ room: code, r: has ? rowsStr(sv.rows) : null, u: has ? u : null, d: has && dir === 'low' ? 'l' : null, at: atq, gh: mg, pf: pfOf(me) }, prev(sv))),
        qr: pub('?r=' + code.replace('-', '') + (atq ? '&at=' + atq : '')),
        text: two() ? chatLine(me, x.game, sv, at) : '[' + x.game + ' 대결방 ' + code + ']\n' + (at ? '⏱ ' + clockTxt(at) + '에 같이 시작한다. 그 전에 들어와야 한다.\n' : x.emo ? x.emo + '\n' : '')
          + (has ? tableText(sv, null, u || '', 3).replace(/ ← 나/g, '') + (sv.rows.length > 3 ? '\n외 ' + (sv.rows.length - 3) + '명' : '') + '\n' : '') + '같은 판으로 붙자. 링크를 누르거나 첫 화면에 방 코드를 넣으면 된다 👇',
      };
    };
    const enter = () => { const q = at ? at.toString(36) : null; make(sh.nameNow()); clearInterval(iv); location.href = x.enter(q); };

    function together() {
      if (at) return enter();
      at = Math.ceil((Date.now() + 60e3) / 10e3) * 10;
      const say = () => {
        const left = Math.ceil(at - Date.now() / 1000);
        if (overlayEl !== sh.el || !sh.el.classList.contains('show') || !sh.el.classList.contains('stdg-inv')) { stop(); return; }
        if (left <= 3) return enter();
        sh.title('같이 시작 · ' + left + '초');
      };
      sh.p.textContent = '⏱ ' + clockTxt(at) + '에 같이 시작한다. 그 전에 친구가 링크나 QR로 들어와 있으면 둘이 동시에 시작한다.';
      sh.button('at').textContent = '지금 들어가기';
      if (!r && !pathSlug) sh.button('in').hidden = true;
      say(); iv = setInterval(say, 250); sh.refresh();
    }

    function onward(n) { make(n); const c = rematchUrl(), rm = c && decodeRoom(new URL(c).searchParams.get('room')); if (!rm) return; roomPut(rm.code, { s: rm.slug, me: (roomGet(code) || {}).me, rows: [], to, pv: code }); location.href = c; }
    async function image(n) {
      const m = make(n), c = cardImage(r, n, code, await cardArt(r));
      const blob = await new Promise(res => c.toBlob(res, 'image/png'));
      const file = blob && new File([blob], 'dunoe-' + x.slug + '.png', { type: 'image/png' });
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: m.text + '\n' + m.url }); roomSent(code); back(); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      roomSent(code); try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) {   }
      STDG.toast((await copyText(m.text + '\n' + m.url)) ? '그림은 저장했고 링크는 복사했다.' : '그림을 저장했다.');
      back();
    }
    sh = inviteSheet({
      title: to && (r || roomDue(room0)) ? '기록 보내기' : to ? aliasOf(to) + '에게 걸기' : x.inRoom || (!r && two() && roomDue(room0)) ? '기록표 보내기' : '친구 부르기', to, game: x.game, code, emo: x.emo, name: room0.me && room0.me !== '나' ? room0.me : '', keep: two() && foe.includes(nickNow()) ? myName(room0) : '',
      text: '링크를 누르거나, QR을 찍거나, 첫 화면에 방 코드를 넣으면 친구도 같은 판을 한다.' + (r ? ' 기록표는 링크를 주고받을 때마다 쌓인다.' : '') + ' 기록표에 쓸 이름을 적는다. ' + linkSay(),
      short: '링크를 누른 친구도 같은 판을 한다.' + (r ? ' 기록표는 링크를 주고받을 때마다 쌓인다.' : ''), note: linkSay(),
      make, back, backLabel: x.backLabel, sent: () => { roomSent(code); const p = roomGet(code); if (p && p.pv) { roomSent(p.pv); roomPut(code, { pv: '' }); } if (!at && pathSlug) back(); },
      qrSay: () => at ? '⏱ ' + clockTxt(at) + '에 같이 시작한다. 친구가 카메라로 찍는다.' : '',
      more: [{ k: 'at', label: '⏱ 같이 시작', onClick: together }].concat(r && to && two() ? [{ k: 'on', label: '한 판 더 걸고 보내기', main: true, onClick: onward }] : [], r ? [{ k: 'img', label: '그림으로 저장', onClick: image }] : !pathSlug ? [{ k: 'in', label: '방에 들어가기', main: true, onClick: enter }] : []),
    });
    return sh;
  }

  function invite() {
    if (!cur) { STDG.toast('판을 시작해야 친구를 부를 수 있다.'); return; }
    const r = lastResult && lastCur === cur && lastResult.score !== undefined && lastResult.score !== null && !lastResult.calm ? lastResult : null;
    const code = roomCode(), saved = r ? resultSaved : null;
    const back = () => { if (saved) STDG.overlay(saved[0], saved[1], saved[2] || [{ label: '닫기', primary: true }], { result: true }); if (code) banner(); };
    const emo = r ? emojiText(r) : '';
    if (code) return roomSheet({ slug: slugNow(), game: gameName(), code, r, emo, back, backLabel: saved ? '결과로 돌아가기' : '닫기', inRoom: cur.kind !== 'free', enter: q => link({ room: code, at: q }, true) });
    if (!r) { STDG.toast('도전장은 판을 끝낸 뒤에 보낼 수 있다.'); return; }

    inviteSheet({
      title: '친구 부르기', text: '친구가 같은 판으로 ' + fmt(r.score) + r.unit + '에 도전한다. 링크에 쓸 이름을 적는다.', emo, back, backLabel: saved ? '결과로 돌아가기' : '닫기', sent: back,
      make: n => ({
        url: link(Object.assign(cur.kind === 'day' ? { day: CH.day, target: r.score, by: n, mode: curMode, unit: r.unit } : { seed: cur.seed, target: r.score, by: n, mode: curMode, unit: r.unit }, { pf: pfOf(n) })),
        text: '[' + gameName() + ']\n' + (emo || fmt(r.score) + r.unit) + '\n' + (n ? n + '의 ' : '') + '도전장이 왔다 (똑같은 판)\n이길 수 있으면 눌러 봐 👇',
      }),
    });
  }

  let syncOn = false, syncPaid = false;
  function gate() {
    const raw = Q.get('at'), went = Q.get('go');
    const strip = () => { const u = new URL(location.href); u.searchParams.delete('at'); u.searchParams.delete('go'); return u; };
    if (went !== null && raw === null) { try { window.history.replaceState(null, '', strip().toString()); } catch (e) {   } if (went === '1') { syncOn = true; setTimeout(() => STDG.toast('시작! 친구와 같은 판이다.'), 300); } return; }
    if (raw === null || !pathSlug) return;
    const at = parseInt(raw, 36), left = at - Date.now() / 1000;
    if (!(left > 0 && left < 900)) {
      try { window.history.replaceState(null, '', strip().toString()); } catch (e) {   }
      if (left <= 0 && left > -600) setTimeout(() => STDG.toast('친구가 ' + timeTxt(Math.max(1, Math.round(-left))) + ' 먼저 시작했다. 지금 바로 간다.'), 300);
      return;
    }
    const el = document.createElement('div'); el.className = 'stdg-gate'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'stdgGateT');
    el.innerHTML = '<div class="card"><h2 id="stdgGateT">같이 시작</h2><p class="n" aria-hidden="true"></p><p class="t"></p><p class="s">친구도 이 화면을 보고 있으면 동시에 시작한다.</p><button type="button" class="btn">혼자 먼저 시작</button></div>';
    document.body.appendChild(el);
    el.querySelector('.t').textContent = clockTxt(at) + '에 시작한다';
    const num = el.querySelector('.n'), btn = el.querySelector('.btn'); let last = -1, iv = 0;
    const go = on => { clearInterval(iv); const u = strip(); u.searchParams.set('go', on ? '1' : '0'); location.replace(u.toString()); };
    const tick = () => {
      const s = Math.ceil(at - Date.now() / 1000);
      if (s <= 0) return go(true);
      if (s !== last) { last = s; num.textContent = s; num.classList.remove('stdg-bump'); void num.offsetWidth; num.classList.add('stdg-bump'); if (s <= 3) { sfx('tap'); buzz('tap'); } if (s % 10 === 0 || s <= 3) say('시작까지 ' + s + '초'); }
    };
    btn.onclick = () => go(false);
    el.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Tab') { e.preventDefault(); btn.focus(); } }, true);
    tick(); iv = setInterval(tick, 100); wakeOn();
    try { btn.focus({ preventScroll: true }); } catch (e) {   }
  }

  function duelGate() {
    if (!UI2 || !sentBy || !CH || !CH.room || Q.get('at') !== null || Q.get('s3') !== null) return;
    const room = roomGet(CH.room), rows = (room && room.rows) || [], me = meIn(room), mine = rows.find(x => x[0] === me), his = rows.find(x => x[0] === sentBy), u = lastUnit(), low = CH.dir === 'low', by = aliasOf(sentBy), ga = by + (jong(by) ? '이' : '가');
    const el = mk('div', 'stdg-gate duel'), c = mk('div', 'card'), place = mine ? rows.filter(x => better(x[1], mine[1], CH.dir)).length + 1 : 0;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'stdgGateT');
    if (!mine) { const i = mk('img', 'og'); i.alt = ''; i.width = 1200; i.height = 630; i.onerror = () => i.remove(); i.src = 'og.jpg'; c.append(i); }
    const h = mk('h2', '', !mine ? (his ? fmt(his[1]) + u + '보다 ' + (low ? '낮으면' : '높으면') + ' 이긴다' : '똑같은 판을 한다') : versus(room, u) || (rows.length > 1 ? (rows.length === 2 ? '비겼다' : rows.length + '명 가운데 ' + place + '위다') : ga + ' 다시 보냈다')); h.id = 'stdgGateT'; c.append(mk('p', 't', !mine ? ga + ' 불렀다 · ' + gameName() : gameName()), h);
    if (rows.length > (mine ? 0 : 1)) { const L = mk('div', 'rows'); rows.forEach((x, i) => { if (i > 4 && x[0] !== me) return; const r = mk('p', 'stdg-rr' + (x[0] === me ? ' me' : '')), n = nameTag(x[0], badgeOf(x[0], me)); r.append(mk('i', '', rows.findIndex(y => y[1] === x[1]) + 1 + '위'), n, mk('b', '', fmt(x[1]) + u)); if (x[0] === me) r.append(mk('span', 'stdg-sr', ' (나)')); L.append(r); }); c.append(L); }
    c.append(mk('p', 's', !mine ? ((document.querySelector('.rule:not(.stdg-vs)') || {}).textContent || '똑같은 판을 각자 한다.').trim() : '기록은 ' + (low ? '낮을수록' : '높을수록') + ' 좋다.'));
    const B = mk('div', 'controls'), add = (t, on, main) => { const b = mk('button', 'btn' + (main ? ' primary' : ''), t); b.type = 'button'; b.onclick = typeof on === 'string' ? () => { location.href = on; } : on; B.append(b); };
    const again = () => { const x = new URL(location.href); x.searchParams.set('go', '0'); location.replace(x.toString()); }, nu = mine ? rematchUrl() : '', win = !!mine && place === 1;
    { const R = (PV && PV.rows) || [], t = R.length === 2 && R[0][1] === R[1][1] ? fmt(R[0][1]) + (PV.u || '') : '', v = t ? t + ro(t) + ' 비겼다' : PV && versus(PV, PV.u || ''); if (v) c.append(mk('p', 's', '앞 판은 ' + v)); }
    if (!mine) add(his ? '도전하기' : '시작', again, true);
    else { if (nu && win) add('새 판으로 다시 붙기', nu, true); add('이 판 다시 하기', again, !(nu && win)); if (nu && !win) add('새 판으로 다시 붙기', nu); }
    add('첫 화면', '../../index.html'); c.append(B); if (!mine) c.append(mk('p', 's f', '설치도 가입도 없이 바로 한다')); el.append(c); document.body.appendChild(el);
    const F = [...B.children]; el.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Tab') { e.preventDefault(); F[(F.indexOf(document.activeElement) + (e.shiftKey ? F.length - 1 : 1)) % F.length].focus(); } }, true);
    try { F[0].focus({ preventScroll: true }); } catch (e) {   }
  }
  if (HAS_DOM) { const g = () => { gate(); duelGate(); }; if (document.body) g(); else document.addEventListener('DOMContentLoaded', g); }





  const MAILKEY = 'stdg-mail';
  let mailNow = null;
  function mails() { return store.get(MAILKEY) || {}; }
  function mailPut(key, o) {
    const all = mails(); all[key] = Object.assign({}, all[key] || {}, o, { t: Date.now() });
    const keys = Object.keys(all).sort((a, b) => (all[b].t || 0) - (all[a].t || 0)); for (const k of keys.slice(20)) delete all[k];
    store.put(MAILKEY, all);
  }
  const mailTok = s => String(s === undefined || s === null ? '' : s).replace(/[^0-9A-Za-z]/g, '').slice(0, 8);
  const mailStr = g => g.id + '~' + g.opts + '~' + g.moves.join('.') + '~' + (g.over ? 0 : g.turn);
  const mailQuery = g => ({ m: mailStr(g), mn: g.names[0] || g.names[1] ? cleanName(g.names[0]) + '~' + cleanName(g.names[1]) : null });
  function mailParse(str) {
    const p = String(str || '').split('~'); if (p.length < 4) return null;
    const id = p[0].toUpperCase().replace(/[^0-9A-Z]/g, ''); if (id.length !== 5) return null;
    const t = +p[3];
    return { id, opts: p[1].replace(/[^0-9A-Za-z_-]/g, '').slice(0, 24), moves: p[2] ? p[2].split('.').map(mailTok).filter(Boolean).slice(0, 600) : [], turn: t === 1 || t === 2 ? t : 0 };
  }
  function mailSave() {
    const g = mailNow; if (!g || REPLAY) return;
    mailPut(g.key, { me: g.me, mv: g.moves.join('.'), o: g.opts, turn: g.over ? 0 : g.turn, n: g.names.slice(0, 2), to: g.to || '', done: g.counted ? 1 : 0 });
    if (!SEE) try { window.history.replaceState(null, '', link(mailQuery(g), true)); } catch (e) {   }
    mailBanner();
  }
  const mailView = () => mailNow ? { id: mailNow.id, opts: mailNow.opts, moves: mailNow.moves.slice(), me: mailNow.me, turn: mailNow.turn, over: mailNow.over, names: mailNow.names.slice(), isNew: mailNow.isNew, fresh: mailNow.fresh } : null;
  const mailOther = g => (g.me && aliasOf(g.names[g.me === 1 ? 1 : 0] || g.to || '')) || '친구';

  function mailBanner() {
    if (!HAS_DOM) return;
    const g = mailNow, bar = document.querySelector('.topbar'); let r = document.querySelector('.stdg-vs');
    if (bar) bar.classList.toggle('stdg-hasvs', !!g); foeFace(0);
    if (!g) { if (r) r.remove(); return; }
    if (!r) { r = document.createElement('p'); r.className = 'rule stdg-vs'; r.setAttribute('aria-live', 'polite'); const rule = document.querySelector('.rule:not(.stdg-vs)'); if (bar) bar.appendChild(r); else if (rule) rule.before(r); else return; }
    const s = '한 수씩 · ' + (g.over ? '끝난 판' : !g.me ? '구경' : g.turn === g.me ? '내 차례' : mailOther(g) + ' 차례');
    r.textContent = s; r.title = s; r.setAttribute('aria-label', s + (g.me ? '. ' + mailOther(g) + '와 링크로 한 수씩 둔다.' : ''));
  }
  function mailSheet(info) {
    const g = mailNow; if (!g) return;
    info = g.info = info || g.info || {}; const w2 = two(), oth = g.me ? g.names[g.me === 1 ? 1 : 0] || g.to || '' : '';
    return inviteSheet({ to: oth,
      title: w2 && oth && !g.over ? '둔 수 보내기' : g.over ? '결과 보내기' : '수 보내기', name: g.me ? g.names[g.me - 1] : '', qrSay: '친구가 카메라로 찍으면 이 판이 열린다.',
      text: (info.text ? info.text + '\n' : '') + (g.over ? '끝난 판을 친구에게 보낸다.' : '이 링크를 친구에게 보낸다. 친구가 두고 다시 보내 준 링크를 누르면 이어서 둘 수 있다.'),
      make: n => {
        if (n && g.me && g.names[g.me - 1] !== n) { g.names[g.me - 1] = n; mailSave(); }
        return { url: linkOf(slugNow(), Object.assign(mailQuery(g), g.me ? { pf: pfOf(n || g.names[g.me - 1]) } : {})), text: w2 ? (n || '친구') + ': ' + gameName() + (g.over ? ' 끝났다. 결과 보기' : ' 뒀다. 네 차례') : '[' + gameName() + ' · 한 수씩 두기]\n' + (info.text ? info.text + '\n' : '') + (g.over ? '판이 끝났다. 눌러서 결과 보기 👇' : (n || '친구') + '의 차례가 끝났다. 이제 네 차례 👇') };
      },
      more: info.undo && !g.over ? [{ k: 'undo', label: '수 바꾸기', main: true, onClick: () => { STDG.hideOverlay(); info.undo(); } }] : [],
    });
  }
  const mailApi = {


    load() {
      if (mailNow) return mailView();
      const g = mailParse(Q.get('m')); if (!g || !pathSlug) return null;
      if (REPLAY) { mailNow = { key: slugNow() + ':' + g.id, id: g.id, opts: g.opts, moves: g.moves, turn: 1, over: true, me: 0, names: ['', ''], isNew: false, fresh: false, counted: true }; return mailView(); }
      const key = slugNow() + ':' + g.id, old = mails()[key], nm = String(Q.get('mn') || '').split('~').map(cleanName);

      let me = g.moves.length ? g.turn : 2, moves = g.moves, turn = g.turn, fresh = true;
      const names = [nm[0] || '', nm[1] || ''];
      if (old && typeof old === 'object') {
        me = old.me === 1 || old.me === 2 ? old.me : 0;
        const om = String(old.mv || '').split('.').map(mailTok).filter(Boolean);
        if (om.length >= moves.length) { moves = om; turn = old.turn === 1 || old.turn === 2 ? old.turn : 0; fresh = false; }
        (Array.isArray(old.n) ? old.n : []).slice(0, 2).forEach((x, i) => { if (!names[i]) names[i] = cleanName(x); });
      }
      if (me) names[me - 1] = nickNow() || names[me - 1] || '';
      mailNow = { key, id: g.id, opts: g.opts, moves, turn: turn || 1, over: turn === 0, me, names, isNew: !old, fresh, to: (old && old.to) || '', counted: !!(old && old.done) };
      { const other = me ? names[me === 1 ? 1 : 0] : '', at = other && (friendAt(key, other, friends()) || other), known = other && friends()[at]; if (other && !(known && known.g === slugNow())) friendPut(at, o => { o.g = slugNow(); }); }
      if (UI2 && sentBy && me) { const w = sentBy + (jong(sentBy) ? '이' : '가'), mineT = turn === me, end = turn === 0; setTimeout(() => topNote('📮', end ? w + ' 끝난 판을 보냈다' : fresh ? w + (moves.length ? ' 두고 보냈다' : ' 불렀다') : '이미 받은 수다', end ? '판에서 결과를 본다.' : mineT ? '이제 내 차례다. 두면 보낼 링크가 나온다.' : '지금은 ' + sentBy + '의 차례다.', false, 3600), 900); }
      mailSave();
      return mailView();
    },

    create(opts) {
      let id = ''; for (let i = 0; i < 5; i++) id += ALPH[Math.floor(luck() * 32)];
      mailNow = { key: slugNow() + ':' + id, id, opts: String(opts || '').replace(/[^0-9A-Za-z_-]/g, '').slice(0, 24), moves: [], turn: 1, over: false, me: 1, names: [nickNow() || '', ''], isNew: true, fresh: false, to: cleanName(Q.get('to')), counted: false };
      mailSave();
      return mailView();
    },


    sent(moves, info) {
      const g = mailNow; if (!g) return;
      info = info || {};
      g.moves = (moves || []).map(mailTok).filter(Boolean); g.over = !!info.over; g.turn = info.turn === 2 ? 2 : 1; g.fresh = false; g.info = info;
      mailSave();
      if (!info.quiet && g.me && (g.over || g.turn !== g.me)) { const sh = mailSheet(info), A = navigator.userActivation; if (UI2 && nickNow() && navigator.share && A && A.isActive && matchMedia('(pointer: coarse)').matches) sh.send(); }
    },
    open() { mailSheet(); },
    now: mailView,

    done() { const g = mailNow; if (!g || !g.me || g.counted) return false; g.counted = true; mailSave(); return true; },

    leave() {
      if (!mailNow) return; mailNow = null; mailBanner();
      try { const u = new URL(location.href); u.searchParams.delete('m'); u.searchParams.delete('mn'); u.searchParams.delete('vs'); u.searchParams.delete('to'); window.history.replaceState(null, '', u.toString()); } catch (e) {   }
    },

    list() {
      const all = mails();
      return Object.keys(all).filter(k => all[k] && typeof all[k] === 'object' && k.includes(':')).map(k => {
        const o = all[k], sl = k.split(':')[0], id = k.split(':')[1], n = Array.isArray(o.n) ? o.n.map(cleanName) : ['', ''], me = o.me === 1 || o.me === 2 ? o.me : 0, turn = o.turn === 1 || o.turn === 2 ? o.turn : 0;
        const mv = String(o.mv || '').split('.').map(mailTok).filter(Boolean);
        return { slug: sl, id, me, turn, over: turn === 0, t: o.t || 0, count: mv.length, other: (me && aliasOf(n[me === 1 ? 1 : 0] || o.to || '')) || '친구', who: (me && (n[me === 1 ? 1 : 0] || o.to)) || '', url: 'games/' + sl + '/index.html?m=' + encodeURIComponent(id + '~' + String(o.o || '').replace(/[^0-9A-Za-z_-]/g, '') + '~' + mv.join('.') + '~' + turn) + (n[0] || n[1] ? '&mn=' + encodeURIComponent((n[0] || '') + '~' + (n[1] || '')) : '') };
      }).filter(x => x.count > 0).sort((a, b) => b.t - a.t);
    },
  };

  migrate();
  if (HAS_DOM) frame();
  if (HAS_DOM && !REPLAY) setTimeout(() => { if (store.broken.length) topNote('🧺', '깨진 기록이 있어 새로 적는다', '원본은 이 기기에 따로 남겨 두었다', false, 6000); }, 1700);
  window.STDG = {
    big: () => bigFit.k || 1, tall: () => innerHeight + tallMore, lie: () => document.documentElement.classList.contains('stdg-lie'),
    inside: o => { inner = o; return innerStep; },
    ui2: UI2,
    kbGrid,


    inlineResult(box, said, opt) {
      if (!HAS_DOM || !box) return;
      box.classList.add('stdg-inline'); box.innerHTML = '<div class="stdg-extra"></div><div class="stdg-foot"></div>';
      const room = lastResult ? resultLine(lastResult).trim() : '';
      if (room) { const p = document.createElement('p'); p.className = 'stdg-roomtxt'; p.textContent = room; box.prepend(p); }
      resultFrame(box, said || '', opt && opt.rec === false);
    },
    clearInline(box) { if (box) box.innerHTML = ''; },
    say,

    fx: {

      good(el, text, o) { o = o || {}; flow('hit', o.at || el, 7, 1); sfx('ok'); if (o.buzz !== false) buzz('ok'); anim(el, 'stdg-bump'); if (text) floatText(o.at || el, text, { small: o.small }); },
      bad(el, text, o) { o = o || {}; flow('miss'); if (handBad >= 0 && ++handBad === 3) handShow(900, 20); sfx('bad'); if (o.buzz !== false) buzz('bad'); anim(el, 'stdg-shake'); if (text) floatText(o.at || el, text, { bad: true, small: o.small }); },
      pop(el, text, o) { o = o || {}; flow('hit', o.at || el, 5, !!text); sfx('pop'); if (o.buzz !== false) buzz('pop'); anim(el, 'stdg-bump'); if (text) floatText(o.at || el, text, { small: o.small }); },
      tap() { sfx('tap'); },
      back() { sfx('back'); },
      unlock,
      flash(el) { anim(el, 'stdg-flash'); },


      combo(el, n, o) {
        o = o || {}; n = n || 1; anim(el, 'stdg-bump'); if (o.buzz !== false) buzz('ok');
        if (setGet().sound) { const k = Math.min(n, 12); NOTES['c' + k] = NOTES['c' + k] || [[523 * Math.pow(2, (k - 1) / 12 * 2), .09, 'triangle', .07], [523 * Math.pow(2, (k + 3) / 12 * 2), .12, 'sine', .05, .06]]; sfx('c' + k); }
        flow('hit', o.at || el, Math.min(12, 5 + n), 1); if (!(n >= 3 && flow('combo', n, o.label)) && n >= 3 && o.float !== false) floatText(o.at || el, '×' + n + ' ' + (o.label || '연속'), { small: o.small });
      },
      party, sfx, buzz, anim, float: floatText,
    },
    settings: { get: setGet, set: setPut },

    rank: { info: rankInfo, of: levelOf, tiers: TIERS.map(x => ({ icon: x[0], name: x[1], from: x[2] })), medals: MEDALS.map(x => ({ icon: x[0], name: x[1], at: x[2] })) },

    mastery: sl => starOf(gxOf(load(sl || slugNow()))),

    goal: goalSet, live: liveSet, progress: progSet, foe,

    journey: { get: jrGet, put: jrPut, left: j => (j ? jrLeft(j) : 0) },

    log: { list: logList, days: () => logGet().d, url: logUrl, trend, trendOn, start() { try { if (localStorage.getItem(LOGKEY) === null) logPut(logGet()); } catch (e) {   } } },
    replay: { url: repUrl, get: id => repGet()[id] || null, on: REPLAY },
    ghost: { of: k => ghosts()[k] || null, dec: ghDec, enc: ghEnc, now: () => (ghNow ? { who: ghNow.who, x: ghX, y: ghY, g: ghAt(ghNow.g, ghX) } : null) },

    dayStars(s, day) { return starIn(load(s), day); },


    week: { on: wkOn, make: wkMake, ids: () => wkIds(wkGet()), view: id => wkView(id), link: wkLink, take: wkTake, sheet: wkSheet, end: endSay, max: WKG, stars: myStars, of: weekOf,
      drop(id) { const o = wkGet(); delete o.g[id]; wkPut(o); },
      flags() { const o = wkGet(); return Object.keys(o.f).map(k => ({ key: k, w: k.split('|')[1], s: o.f[k][0], n: o.f[k][1], day: o.f[k][2] || '' })).sort((a, b) => a.w < b.w ? 1 : a.w > b.w ? -1 : 0); },
      flagSeen(k) { const o = wkGet(); if (o.f[k] && !o.f[k][2]) { o.f[k][2] = today(); wkPut(o); } },
      look() { const o = wkGet(); return { tg: o.tg, pn: o.pn || '', b: myBadge(o) }; }, setLook(x) { const o = wkGet(); if ('tg' in x) o.tg = x.tg; if ('pn' in x) o.pn = x.pn; if ('fc' in x) o.fc = x.fc; wkPut(o); } },
    nameTag, badgeOf, flagEl,

    get linkSay() { return linkSay(); },
    series: { make: serMake, view: serView, list: () => Object.keys(sers()).map(serView).filter(Boolean).sort((a, b) => b.t - a.t), link: serLink, short: id => { const x = sers()[id]; return x ? pub('?s3=' + x.c.map(c => c.replace('-', '')).join('.')) : ''; }, take: serTake, of: serOf, settle: serSettle, who: () => { const n = nickNow(); return { name: n || anonName(), own: !!n }; }, drop(id) { const all = sers(); delete all[id]; store.put(PREFIX + 'series', all); } },
    dress, fold, sheet: inviteSheet,

    pass: { get: passGet, stop: () => passPut(null), on: () => !!PASS,
      start(sl, names) { names = (names || []).map(x => String(x).trim().slice(0, 8)).filter(Boolean).slice(0, 6); if (names.length < 2 || !/^[a-z0-9-]+$/.test(String(sl))) return null; passPut({ slug: sl, names, rows: [], t: Date.now() }); return 'games/' + sl + '/index.html?pass=1'; } },
    rivals: { list: RIVALS.map(x => ({ icon: x[0], name: x[1], pts: x[2] })), of: sl => Math.min(3, (load(sl || slugNow()) || {}).rv | 0), now: () => goalNow ? { m: goalNow.m && goalNow.m.slice(), dir: goalNow.dir, unit: goalNow.unit, vs: goalNow.vs, live: liveNow, rv: Math.min(3, get().rv | 0), own: rvNow(), tip: tipUsed, off: !!(mailNow || PASS || SEE) } : null },
    myStats,

    friends: {
      list: friendList,
      remove(n) { const all = friends(); if (!all[n]) return; all[n].x = 1; store.put(PREFIX + 'friends', all); },
      restore(n) { const all = friends(); if (!all[n]) return; delete all[n].x; store.put(PREFIX + 'friends', all); },
      gone: n => !!(hasOwn(friends(), n) && friends()[n].x),
      me: () => nickNow() || anonPeek() || '나',
      anon: anonName, same(id) { if (isTag(id)) store.putRaw(PREFIX + 'me', id); },
      nick(n) { return nickPut(n); },
      face: faceEl, faceAt, FACES, form: nameForm, mine: myName0,
      alias(n, v) { const all = friends(); if (!all[n]) return; v = cleanName(v); if (v && v !== n) all[n].al = v; else delete all[n].al; store.put(PREFIX + 'friends', all); },
      card: n => pub('?card=' + encodeURIComponent(pfOf(n) || '')),
      cardOf(t) { const v = String(t || '').split('~'), n = cleanName(v[0]); return n && isTag(v[4]) ? { name: n, id: v[4], me: v[4] === store.raw(PREFIX + 'me') } : null; },
    },

    reco: { list: recommend, open: openSlugs, starters, first: firstOf, shown: recoShown, pass: recoPass, resting: s => resting(s), next: recoNext, pick: recoPick },
    streak: () => streakInfo(), days: () => dailyCount(),
    funStats, yearStats,

    stamps() { const g = stampGet().got; return STAMPS.map(x => ({ id: x[0], icon: x[1], name: x[2], how: x[3], hidden: !!x[4], got: g[x[0]] || '' })); },
    stampCheck: ev => stampCheck(ev),
    stampNote,
    setRow,
    season, snow, scene, hello, hiLine, sceneWait, sceneShow: scenePending, welcome, note: topNote, notesTake,
    keep: { ask: keepAsk, state: keepState },

    open: {
      get: openGet,
      pick(s) { const o = openGet(); if (o.keys < 1 || o.picked.includes(s)) return false; o.picked.push(s); o.keys--; openPut(o); return true; },
      gift: { day() { try { return localStorage.getItem(PREFIX + 'gift') || ''; } catch (e) { return ''; } },

        left() { const last = STDG.open.gift.day(), m = dailyCount(), T = today(); return Object.keys(m).filter(d => m[d] >= 3 && d > last && d >= GIFT0 && d <= T).sort().slice(-3); },
        fresh() { const m = dailyCount(), L = STDG.open.gift.left(); return !!L.length && Object.keys(m).filter(d => m[d] >= 3 && d <= L[0]).length % 3 === 0; },
        take(s) { const L = STDG.open.gift.left(), o = openGet(); if (!L.length) return false; try { localStorage.setItem(PREFIX + 'gift', L[0]); } catch (e) { return false; } if (s && !o.picked.includes(s)) { o.picked.push(s); openPut(o); } return true; } },
      like(s, v) { const o = openGet(); if (v) o.like[s] = v > 0 ? 1 : -1; else delete o.like[s]; openPut(o); },
      wish(s, on) { const o = openGet(), i = o.wish.indexOf(s); if (on && i < 0) { if (o.wish.length >= 5) return false; o.wish.push(s); } else if (!on && i >= 0) o.wish.splice(i, 1); openPut(o); return true; },  
      all() { const o = openGet(); o.all = true; openPut(o); },
    },

    inkOn(c) {
      const m = String(c).trim().match(/^#([0-9a-f]{6}|[0-9a-f]{3})$/i), r = String(c).match(/\d+(\.\d+)?/g);
      let v = m ? (m[1].length === 3 ? m[1].split('').map(x => parseInt(x + x, 16)) : [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16))) : r ? r.slice(0, 3).map(Number) : [128, 128, 128];
      const L = v.map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }), Y = 0.2126 * L[0] + 0.7152 * L[1] + 0.0722 * L[2];
      return (1.05 / (Y + 0.05)) >= ((Y + 0.05) / 0.05) ? '#fff' : '#000';
    },
    init(s) {
      slug = s; if (HAS_DOM && !REPLAY) { setTimeout(needGames, 1200); setTimeout(jrNote, 1500); }
      if (HAS_DOM) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner(); }  
      if (REPLAY) return;
      const d = get();
      const t = today();
      if (!d.days.includes(t)) d.days.push(t);
      save(d);
    },
    start() { seeDrop(); if (!resuming) luckNote(); opened = true; dayAt = today(); liveNow = null; livePassed = {}; liveHold = 0; tipUsed = false; peekOff(); ghReset(); if (HAS_DOM) { const pg = document.querySelector('.topbar .stdg-prog'); if (pg) pg.style.width = '0%'; }
      resumeDrop(); if (!PASS && !REPLAY) { const d = get(); if (!resuming) d.starts++; d.on = Date.now(); save(d); } begun = false; if (handBad >= 0 && (load(slug) || {}).hand) handBad = -1;   { const w = HAS_DOM && document.querySelector('.stdg-new'); if (w) { if (!firstDays() || resuming) w.classList.remove('stdg-new', 'stdg-hush'); else if (Date.now() - boardAt > 400) w.classList.add('stdg-hush'); } }   begunBy = null; touched = Date.now() - boardAt < 400; startAt = touched ? boardAt : 0; playing = true; wakeOn(); if (HAS_DOM) { deal(); foeHi(); } },
    finish(r) {
      if (REPLAY) return;   seeEnd = true; seeBase = null;
      if (PASS) { passFinish(r); return; }  
      if (noSave()) { bareFinish(r); return; }  
      if (calmOn) { calmFinish(r); return; }  
      resumeDrop();
      const ghFrom = ghPts.length;
      playing = false; touched = false; wakeOff();
      r = Object.assign({}, r || {}); if (goalNow && goalNow.vs && r.unit === '단계' && !r.win) r.score = undefined;  
      const ownSecs = typeof r.secs === 'number' && r.secs > 0; r.onDay = startAt ? dayKey(new Date(startAt)) : today();   r.secs = ownSecs ? Math.round(r.secs) : startAt && Date.now() - startAt < 3 * 3600e3 ? Math.max(1, Math.round((Date.now() - startAt) / 1000)) : null; startAt = 0;
      try { if (localStorage.getItem(PREFIX + 'rank') === null) rankPut(rankGet()); if (localStorage.getItem(LOGKEY) === null) logPut(logGet()); } catch (e) {   }
      const d = get(), gx0 = gxOf(d); d.finishes++; r.key = mbKey(); noteClear();
      if (r.win) d.wins++;

      const T = today(), tf = Array.isArray(d.tf) && d.tf[0] === T ? d.tf[1] : 0, rk = [['판', tf < 3 ? 5 : 1]]; d.tf = [T, tf + 1];
      let dayFirst = false, award = null, dsWas = 0;
      if (d.finishes === 1) rk.push(['처음 끝낸 게임', 20]);
      if (r.win) rk.push(['이김', 5]);
      if (typeof r.score === 'number' && isFinite(r.score)) {
        r.dir = r.dir || d.dir || 'high'; r.unit = r.unit || d.unit || '점'; if (r.unit === '초' && !ownSecs && r.score > 0) r.secs = Math.max(1, Math.round(r.score));
        const same = d.dir === r.dir && (!d.unit || d.unit === r.unit);
        d.dir = r.dir; d.unit = r.unit;


        const zero = v => v === 0 && r.dir !== 'low'; let fb = d.fdir === r.dir && !zero(d.fbest) ? d.fbest : undefined;
        if (fb === undefined || fb === null) for (const x of (same ? d.recent || [] : [])) if (typeof x.s === 'number' && !zero(x.s) && better(x.s, fb, r.dir)) fb = x.s;
        if (!(fb === undefined && r.score === 0 && r.dir !== 'low') && better(r.score, fb, r.dir)) { d.fbest = r.score; d.fdir = r.dir; recBestAt = Date.now(); r.best = fb !== undefined && fb !== null; r.hit = true; r.prev = r.best ? fb : null; }
        else if (fb !== undefined) { d.fbest = fb; d.fdir = r.dir; } else r.prev = null;
        if (r.best) { const tb = Array.isArray(d.tb) && d.tb[0] === T ? d.tb[1] : 0; d.tb = [T, tb + 1]; if (tb < 2) rk.push(['새 최고', 15]); }

        const wk = weekOf();
        if (!Array.isArray(d.wb) || d.wb[0] !== wk || d.wb[2] !== r.dir || zero(d.wb[1])) d.wb = [wk, r.score, r.dir];
        else if (better(r.score, d.wb[1], r.dir)) { d.wb[1] = r.score; if (!r.hit) { r.wbest = true; rk.push(['이번 주 최고', 5]); } }

        if (!(r.score === 0 && r.dir !== 'low')) {
          let top = d.tdir === r.dir && Array.isArray(d.top) ? d.top.filter(x => Array.isArray(x) && typeof x[0] === 'number') : null;
          if (!top) { top = (d.recent || []).filter(x => typeof x.s === 'number').map(x => [x.s, x.t]); if (typeof fb === 'number' && !top.some(x => x[0] === fb)) top.push([fb, '']); }
          top.push([r.score, T]); top.sort((a, b) => r.dir === 'low' ? a[0] - b[0] : b[0] - a[0]);
          r.place = top.findIndex(x => x[0] === r.score) + 1; r.of = Math.min(5, top.length); d.top = top.slice(0, 5); d.tdir = r.dir;
        }
        d.recent = [{ t: today(), s: r.score }].concat(d.recent || []).slice(0, 5);
        if (cur && cur.kind === 'day') dsWas = starIn(d, CH.day);

        if (cur && cur.kind === 'day' && CH.day <= today()) {
          const k = CH.day === today() || CH.day === r.onDay ? 'daily' : 'late'; d[k] = d[k] || {}; if (k === 'daily' && d[k][CH.day] === undefined) dayFirst = true;
          if (better(r.score, d[k][CH.day], r.dir)) { d[k][CH.day] = r.score; if (r.secs) { d.dtime = trimDays(d.dtime || {}); d.dtime[CH.day] = r.secs; } }
          if (k === 'late') trimDays(d.late);
        }
        const code = cur && cur.kind !== 'free' ? roomCode() : null;
        if (code) {
          const room = roomGet(code) || {}, me = myName(room), sv = roomPut(code, { s: slugNow(), me, u: r.unit, d: r.dir, rows: mergeRows(ownRows(room, me), [[me, r.score]], r.dir), gh: ghRoom(room, me, r.score, (r.gh = ghFrom ? ghSave(r) : ''), r.dir) });

          if (sv.rows.length > 1) { const had = rankGet().rm[code] || 0, mine = sv.rows.find(x => x[0] === me), want = mine && mine[1] === sv.rows[0][1] ? 2 : 1; if (want > had) { if (!had) rk.push(['친구와 한 판', 10]); if (want === 2) rk.push(['방 1위', 10]); award = [code, want]; } }
        }
      } else r.score = null;
      if (mailNow && mailNow.me) {
        rk.push(['한 수씩 한 판', 10]);
        const other = mailNow.names[mailNow.me === 1 ? 1 : 0], key = mailNow.key, res = r.draw ? 'd' : r.win ? 'w' : 'l';
        if (other) friendPut(friendAt(key, other, friends()) || other, o => { o.m[key] = res; o.g = slugNow(); });
      }
      if (syncOn && !syncPaid) { syncPaid = true; rk.push(['같이 시작', 5]); }
      if (goalNow) {
        const was = Math.min(3, d.rv | 0), n = (r.rival = rivalOf(r, was)).n;
        for (let i = was; i < n; i++) { rk.push(['맞수 ' + RIVALS[i][1], RIVALS[i][2]]); r.rival.fresh.push(i); }
        if (n > was) d.rv = n;
      }
      if (typeof r.score === 'number' && (r.dir === 'low' || r.dir === 'high') && !(r.dir === 'low' && r.win === false)) {  
        const mk = mbKey(), mb = d.mb && typeof d.mb === 'object' ? d.mb : {}, o = Array.isArray(mb[mk]) && mb[mk][1] === r.dir && !(mb[mk][0] === 0 && r.dir === 'high') ? mb[mk] : null, nn = r.rival && !r.rival.vs ? r.rival.n : 0, none = r.score === 0 && r.dir === 'high';
        r.kb = { prev: o ? o[0] : null, now: o && !better(r.score, o[0], r.dir) ? o[0] : r.score, key: mk };
        if (!none && (!o || better(r.score, o[0], r.dir) || nn > (o[2] | 0))) { if (!(mk in mb) && Object.keys(mb).length >= 40) delete mb[Object.keys(mb)[0]]; mb[mk] = [o && !better(r.score, o[0], r.dir) ? o[0] : r.score, r.dir, Math.max(nn, o ? o[2] | 0 : 0)]; d.mb = mb; }
      }
      if (r.gh === undefined) r.gh = ghFrom && typeof r.score === 'number' ? ghSave(r) : '';  
      if (cur && cur.kind === 'day' && CH && CH.day <= today() && typeof r.score === 'number') {  
        const n = r.stars = Math.max(1, r.rival && !r.rival.vs ? r.rival.n : r.win && !(r.help > 0) ? 2 : 1); if (weekOf() > weekOf(CH.day + 'T12:00:00') && !(d.dw && d.dw[CH.day] !== undefined)) d.dw = trimDays(Object.assign({}, d.dw, { [CH.day]: dsWas }));   d.ds = trimDays(d.ds && typeof d.ds === 'object' ? d.ds : {}); if (!(d.ds[CH.day] >= n)) d.ds[CH.day] = n; }
      journeyTick(r).forEach(x => rk.push(x));  
      if (r.win && r.help === 0) { r.clean = true; d.cl = (d.cl | 0) + 1; }  
      stepTick(d, r); d.last = Date.now();
      const ok = d.finishes === 1 ? openGet() : null;
      save(d);
      if (ok && !ok.all) { if (ok.keys < 3) { ok.keys++; openPut(ok); newKeyAt = Date.now(); } else keyFullAt = Date.now(); }
      if (dayFirst) {
        rk.push(['오늘의 게임', 10]);
        const t = store.get('stdg-today'); if (t && t.day === CH.day && Array.isArray(t.g) && t.g.length > 1 && t.g.every(x => { const v = load(x[0]); return v && v.daily && v.daily[CH.day] !== undefined; })) rk.push(['오늘 세 판', 20]);
      }
      questTick({ slug: slugNow(), win: !!r.win, best: !!r.best, daily: dayFirst }).forEach(x => rk.push(x));
      r.rank = rankAdd(rk, award);

      d.gx = gx0 + rk.filter(x => x[1] > 0 && !/과제|세 판|부탁|장 마침/.test(x[0])).reduce((a, x) => a + x[1], 0); save(d);
      r.star = { was: starOf(gx0).n, now: starOf(d.gx).n, s: starOf(d.gx) };
      if (HAS_DOM && r.rank && setGet().rank !== 0) {
        const qd = rk.filter(x => x[2]).map(x => QUESTS[x[2]][1]), all = rk.some(x => x[0] === '과제 셋 모두'), rr = r.rank, notes = [];
        if (qd.length) notes.push(['📋', '주간 과제 ' + (all ? '셋을 모두 끝냈다' : '하나를 끝냈다'), qd.join(' · ') + ' · +' + (qd.length * 30 + (all ? 40 : 0)) + '점']);
        if (rr.medal >= 0) notes.push([MEDALS[rr.medal][0], '이번 주 ' + MEDALS[rr.medal][1], '이번 주에 ' + MEDALS[rr.medal][2] + '점을 넘었다']);
        else if (rr.beat) notes.push(['📈', '지난주보다 많이 모았다', '이번 주 ' + rr.wp + '점']);
        if (notes.length) setTimeout(() => notes.forEach(n => topNote(n[0], n[1], n[2], false, 3200)), 1500);
      }
      r.rep = repAdd(r); logAdd(r, dayFirst, r.rep);
      lastFinish = Date.now(); lastResult = r; lastCur = cur; if (two()) { resAt = Date.now(); setTimeout(noteFlush, 3100); }
      if (HAS_DOM) celebrate(r);
      say('판이 끝났다.' + (r.score !== null && r.score !== undefined ? ' 기록 ' + fmt(r.score) + (r.unit || '') + '.' : '') + (r.hit ? (r.best ? ' 새 최고 기록.' : ' 첫 기록.') : '') + (r.rank && setGet().rank !== 0 ? ' 랭크 점수 ' + r.rank.n + '점.' + (r.rank.up ? ' 랭크가 올랐다. ' + r.rank.now.label + '.' : '') : ''));
      liveNow = null; liveHold = 0; banner();
      lateFrame();
    },
    best(value, dir, unit) {
      if (PASS || REPLAY || noSave()) return false;  
      if (calmOn) return !!(lastResult && lastResult.calm && lastResult.chit);  
      const d = get();
      if (unit) d.bestUnit = unit;
      const b = d.best === null || (dir === 'low' ? value < d.best : value > d.best);
      if (dir) d.dir = dir;
      if (b) { d.best = value; lastBestAt = Date.now(); }
      save(d);
      return b;
    },
    calm(want, rule) { calmOn = UI2 && !PASS && !REPLAY && want !== false && !!setGet().calm; const e = calmOn && rule && document.querySelector('.wrap > .rule'); if (e && e.textContent !== rule) e.textContent = rule; return calmOn; },
    stats() { return calmOn ? Object.assign({}, get(), { best: calmGet()[1] }) : get(); },
    statsFor(s) { return Object.assign(blank(), load(s) || {}); },


    near: {
      on: UI2,
      from() { const o = !UI2 || PASS || REPLAY || !cur || cur.kind !== 'free' ? null : store.get(PREFIX + slug + ':near'), a = o && o.a; if (!Array.isArray(a) || !a.length) return -1; const b = a.slice(-3).map(Number).sort((x, y) => x - y); return (b[(b.length - 1) >> 1] || 0) - 1; },
      keep(v) { if (!UI2 || PASS || REPLAY || !isFinite(v)) return; const k = PREFIX + slug + ':near', o = store.get(k); store.put(k, { a: (o && Array.isArray(o.a) ? o.a : []).concat(v).slice(-3) }); },
    },
    modeBest() { const o = calmOn ? [calmGet()[1]] : topOf(get()); return o ? o[0] : null; },
    round(again) {
      let seed, kind = 'free';
      if (again !== undefined) seed = again; else if (firstRound && CH) { if (CH.seed !== null) { seed = CH.seed; kind = 'challenge'; } else { seed = daySeed(CH.day); kind = 'day'; } }
      else seed = Math.floor(Math.random() * SEEDS);
      firstRound = false; cur = { seed, kind };
      if (HAS_DOM) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner(); }
      return seed;
    },
    endRound() { cur = null; if (HAS_DOM) banner(); },
    setMode(m) { curMode = m === null || m === undefined ? null : String(m); },
    challenge() { return CH ? Object.assign({}, CH) : null; },
    roundInfo() { return cur ? Object.assign({}, cur) : null; },
    sameBoardUrl,
    resultText: r => resultLine(Object.assign({}, r)),

    sendChallenge() { invite(); },
    invite,

    mail: mailApi,

    vsMode() { const v = Q.get('vs'); return v === 'two' || v === 'mail' ? v : null; },
    qr: qrCanvas, qrMake,

    room: {
      decode: decodeRoom,
      encode: encodeRoom,
      has: sl => !!(sl && roomGame(sl)),

      make(sl) { const g = sl && roomGame(sl); return g ? encodeRoom(sl, g[2] || null, null, Math.floor(luck() * SEEDS)) : null; },
      aim(code, to) { const rm = decodeRoom(code); if (rm) roomPut(rm.code, { s: rm.slug, rows: [], to }); },

      invite(code, name, back, to) {
        const rm = decodeRoom(code); if (!rm) return null;
        return roomSheet({ slug: rm.slug, game: name || rm.slug, code: rm.code, r: null, emo: '', to, back, backLabel: back ? '뒤로' : '닫기', enter: q => 'games/' + rm.slug + '/index.html?room=' + rm.code + (q ? '&at=' + q : '') });
      },

      open() {
        const sr = STDG.series.list().reduce((a, v) => a.concat(v.rounds.map(r => r.code)), []), out = [];
        for (const x of STDG.room.list()) {
          const rm = decodeRoom(x.code), me = meIn(x), rows = x.rows || [], o = rows.find(r => r[0] !== me), m = rows.find(r => r[0] === me); if (!rm || rm.day || sr.includes(x.code) || Date.now() - x.t > 14 * 864e5) continue;
          const k = o && !m ? 'mine' : m && (o || x.iv) && roomDue(x) ? 'send' : !o && x.iv ? 'wait' : ''; if (k) out.push({ code: x.code, slug: rm.slug, k, t: k === 'wait' ? x.iv : x.t, other: o ? o[0] : x.to || roomFrom(x.code), mine: m ? m[1] : null, v: o ? o[1] : null, u: x.u || '' });
        }
        return out;
      },
      dayMode: s => (roomGame(s) || [])[2] || null,
      list() { const all = rooms(); return Object.keys(all).map(k => Object.assign({ code: k }, all[k])).sort((a, b) => b.t - a.t); },
      url(code) { const rm = decodeRoom(code); if (!rm) return null; const room = roomGet(rm.code); return 'games/' + rm.slug + '/index.html?room=' + rm.code + (room && room.rows && room.rows.length ? '&r=' + encodeURIComponent(rowsStr(room.rows)) + (room.d === 'low' ? '&d=l' : '') + (room.u ? '&u=' + encodeURIComponent(room.u) : '') : ''); },
    },

    firstEnd: () => !!(UI2 && lastResult && lastResult.prev === null && !(lastResult.kb && lastResult.kb.prev !== null) && Date.now() - lastFinish < 5000),
    overlay(title, text, buttons, opt) {
      if (window.STDG_FIRST) window.STDG_FIRST.hide();
      if (REPLAY) return;
      menuShow(false);
      const el = ensureOverlay(); holdDrop(); if (lastResult && lastResult.bare && ((opt && opt.result) || Date.now() - lastFinish < 5000)) { if (RECSAY.test(title)) title = '끝났다'; text = bareText(text); }
      else if (this.firstEnd()) { if (/새( 최고| 최단)? ?(기록|점수)/.test(title)) title = '끝!'; text = bareText(text); }
      el.querySelector('h2').textContent = title;
      el.querySelector('p').textContent = text || '';
      el.querySelector('.stdg-extra').innerHTML = '';
      el.querySelector('.stdg-foot').innerHTML = '';
      el.classList.remove('stdg-inv', 'res2'); el.querySelector('p').hidden = false; delete el.querySelector('p').dataset.full; peekOff(); { const t = el.querySelector('.stdg-top'); if (t) t.remove(); }
      const isResult = (opt && opt.result) || Date.now() - lastFinish < 5000;

      let list = buttons && buttons.length ? buttons : [{ label: '닫기', primary: true }]; const ox = el.querySelector('.ox'), xb = two() && !isResult && list.find(b => /^(닫기|돌아가기|뒤로|결과로 돌아가기)$/.test(b.label));
      el.classList.toggle('win2', !!xb); if (xb) { list = list.filter(b => b !== xb); ox.setAttribute('aria-label', xb.label); ox.onclick = () => { STDG.hideOverlay(); if (xb.onClick) xb.onClick(); }; }
      onEsc = (opt && opt.onEsc) || (xb && xb.onClick) || null;
      resultSaved = isResult ? [title, text, buttons] : (opt && opt.keepResult ? resultSaved : null);
      const left = isResult && lastFinish && lastResult && lastResult.win && !lastResult.guest && !lessMotion() ? HOLD - (Date.now() - lastFinish) : 0;
      if (left > 80) { el.classList.add('hold'); holdT = setTimeout(unhold, left); }
      const box = el.querySelector('.controls');
      box.innerHTML = '';
      list.forEach(b => {
        const btn = document.createElement('button');
        btn.className = 'btn' + (b.primary ? ' primary' : ''); if (b.k) btn.dataset.k = b.k;
        btn.textContent = isResult && b.label === '다시' ? (b.primary ? '새 판' : '다시 풀기') : b.label;
        btn.onclick = () => { if (!b.keep) STDG.hideOverlay(); if (b.onClick) b.onClick(); else if (el.classList.contains('res2') && !b.keep) peekOn(); };
        box.appendChild(btn);
      });
      if (isResult && lastResult && lastResult.guest) { passFrame(el); lastFinish = 0; }  
      else if (isResult) { addRoundButtons(box); resultFrame(el); afterHold(() => countUp(el.querySelector('.stdg-n') || el.querySelector('p'))); lastFinish = 0; }
      if (!el.classList.contains('show')) { lastFocus = document.activeElement; shownAt = performance.now(); }
      if (!isResult) noteClear();
      el.classList.add('show'); if (stampEl && stampEl.classList.contains('show')) notePlace();
      const first = box.querySelector('.btn.primary') || (xb ? ox : box.querySelector('.btn'));
      if (first) afterHold(() => { try { first.focus({ preventScroll: true }); } catch (e) {   } });
    },
    hideOverlay() {
      if (!overlayEl || !overlayEl.classList.contains('show')) return;
      holdDrop(); overlayEl.classList.remove('show'); setTimeout(() => { if (!overlayEl.classList.contains('show')) foldOn.clear(); }, 0); if (noteHold.length) { resAt = 0; setTimeout(noteFlush, 350); }
      if (lastFocus && lastFocus.focus && document.contains(lastFocus)) try { lastFocus.focus({ preventScroll: true }); } catch (e) {   }
    },


    clock() { return (handTwo || performance.now()) - handGone; },
    held() { return HAS_DOM && !begun && !PASS && !(cur && cur.kind !== 'free' && CH && (CH.room || CH.target !== null || cur.kind === 'challenge')); },
    async share(text) {
      const url = slug ? link(shareRec()) : location.href.split('#')[0], body = gameName() + ' · 두뇌오락실\n' + text;
      if (navigator.share) { try { await navigator.share({ title: gameName(), text: body, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      STDG.toast(await copyText(body + '\n' + url) ? '복사했다. 채팅창에 붙여 넣으면 된다.' : '복사가 안 된다. 주소창의 주소를 보내면 된다.');
    },
    wipeAll() {
      try { Object.keys(localStorage).filter(k => k.startsWith('stdg')).forEach(k => localStorage.removeItem(k)); } catch (e) {   }
    },
    exportCode() {
      if (store.ok) devId(); const o = {}; try { allKeys().filter(k => !/^stdg:(ghost|rep|err|shown|pass|wkseen|sw|intro)$|:hold$|:thumb:|^stdg-(hi|today|days)$/.test(k)).forEach(k => { o[k] = localStorage.getItem(k); });   } catch (e) {   }
      return 'STDG1:' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
    },


    mergeCode(code) {
      const m = String(code || '').trim().match(/^STDG1:([A-Za-z0-9+/=]+)$/); if (!m) return { err: -1 };
      let o; try { o = JSON.parse(decodeURIComponent(escape(atob(m[1])))); } catch (e) { return { err: -1 }; } if (!isPlain(o)) return { err: -1 }; for (const k of Object.keys(o)) if (typeof o[k] !== 'string') delete o[k];
      const ver = verOf(o[PREFIX + 'v'], o[PREFIX + 'remade']); if (ver > VER) return { err: -2 }; if (!store.ok) return { err: -3 };
      devId(); if (store.raw(PREFIX + 'rank') === null) rankPut(rankGet()); if (store.raw(LOGKEY) === null) logPut(logGet());
      for (let n = ver + 1; n <= VER; n++) STEPS[n](boxOf(o));
      const mine = Object.fromEntries(allKeys().map(k => [k, store.raw(k)])), r = window.STDG_MERGE.merge(mine, o, { known: window.STDG_GAMES ? new Set(window.STDG_GAMES.map(g => g.slug)) : null }); if (r.same) return { same: true };
      const ch = Object.keys(r.out).filter(k => r.out[k] !== mine[k]); if (!ch.length) return { none: true, now: r.now };
      if (!store.put(BACK + 'in', { t: Date.now(), n: r.now, o: mine })) return { err: -3 };
      for (const k of ch) if (!store.putRaw(k, r.out[k])) { STDG.undo.go(); return { err: -3 }; }
      return { was: r.was, now: r.now };
    },

    undo: {
      at() { const b = store.get(BACK + 'in'); return b && isPlain(b.o) && Date.now() - b.t < 7 * 864e5 ? b.t : 0; },
      after() { const b = store.get(BACK + 'in'); let n = 0; eachGame(v => { n += v.finishes | 0; }); return b && b.n >= 0 ? Math.max(0, n - b.n) : 0; },
      go() {
        if (!STDG.undo.at()) return false; const b = store.get(BACK + 'in'); let all = true; allKeys().forEach(store.del);
        for (const [k, v] of Object.entries(b.o)) if (typeof v === 'string' && !store.putRaw(k, v) && k !== PREFIX + 'ghost' && k !== PREFIX + 'rep') all = false;
        if (all) store.del(BACK + 'in'); return all;
      },
    },
    errs: errList,
    built: BUILT, maker: MAKER, contact: CONTACT, device: devText,

    first: Object.assign(firstHand, { get: () => ({ v: handGet(), err: handGet.err && String(handGet.err.stack || handGet.err).slice(0, 300) }) }),

    sized(fn, ms) { let t = 0; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { const c = document.documentElement.classList, was = c.contains('stdg-fold'); c.add('stdg-fold'); try { fn(); } finally { if (!was) c.remove('stdg-fold'); } }, ms || 60); }); },

    tog(b, on, name, old) { const t = UI2 ? name : old; if (b.textContent !== t) b.textContent = t; b.setAttribute('aria-pressed', String(!!on)); },
    cpu: lv => UI2 && RIVALS[lv - 1] ? RIVALS[lv - 1][1] : '컴퓨터',
    cpuGa(lv) { const t = this.cpu(lv); return t + (jong(t) ? '이' : '가'); },
    thinking(on) { const b = UI2 && document.querySelector('.topbar'); if (b) b.classList.toggle('stdg-th', !!on); },
    firstTo(b, who, two) { b.textContent = UI2 ? (who === '나' ? '내가' : who) + ' 먼저' : '먼저: ' + who; if (UI2) b.dataset.who = two ? 'two' + two : who === '나' ? 'me' : 'foe'; },
    sides, faces: faceVars,
    hinted() { tipUsed = true; },
    seat(o) { if (!HAS_DOM || REPLAY) return; seatOf = o; if (SEE && SEE.k !== undefined) { luckNow = SEE.r | 0; seeUsed = true; o.set(SEE.k); } },
    fresh() { luckNote(true); },
    tell: { open: tellOpen, text: tellText, make: seeMake, pack: seePack, on: SEE },
    resume, kept,
    store, noSave: NOSAVE,
    toast(text) {
      if (REPLAY) return;
      if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite'); document.body.appendChild(toastEl); }
      toastEl.textContent = text;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
    },
    rng,
    todaySeed: today,
    emojiText: () => emojiText(lastResult), spark, timeTxt, last: () => lastResult,
    hash: hashStr,
  };
  if (seeCode) seeOpen();
  if (seeGone) { let n = 0; const say = () => { if (!document.querySelector('.overlay.show')) seeFail('받은 판이 없다', '받은 판은 처음 연 탭에만 있다. 받은 글의 판 주소를 다시 누른다.'); if (++n < 8) setTimeout(say, 400); }; addEventListener('load', say); }
  if (HAS_DOM && pathSlug) addEventListener('hashchange', () => { if (/[#&]see=[\w-]{8,}/.test(location.hash)) location.reload(); });
})();
