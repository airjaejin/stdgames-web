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
 *   끝 알림에 '친구 부르기'(자유 판) 또는 '기록표 보내기'(대결방 판), '같은 판 다시' 가 저절로 붙는다. STDG.room.{decode, encode, list, url, has, make, invite} 는 첫 화면용.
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
 * 겨루기 (games.js 의 vs: 'rec' 기록 겨루기 / 'turn' 턴 겨루기):
 *   STDG.invite()                초대 창: 링크 보내기, QR, 방 코드(누르면 복사), 내 이름, ⏱ 같이 시작. round() 를 쓰는 게임이면 따로 할 일이 없다
 *                                (결과 창의 '친구 부르기', 도움말의 '👥 친구 부르기'가 이것을 연다). 같이 시작은 주소의 at= 시각까지 함께 센 뒤 같은 순간에 판을 연다.
 *   STDG.mail                    턴 게임의 '링크로 한 수씩': 판 전체(둔 수의 차례)를 링크에 담아 주고받는다. 본보기는 games/shrink-omok
 *     .load()                    주소에 판이 있으면 { id, opts, moves[], me(1|2, 구경 0), turn, over, names, isNew, fresh }, 없으면 null
 *     .create(opts)              새 판 (만든 기기가 1 = 먼저 두는 쪽). opts: 판을 바꾸는 고르기 (영문·숫자·-_ 24자까지)
 *     .sent(moves, {turn, over, text, undo, quiet})  둔 뒤에 부른다. 차례가 넘어갔으면 '수 보내기' 창이 뜬다. 수 글자는 영문·숫자 1~8자
 *     .done()                    끝난 판을 이 기기에서 처음 세는 때만 true (그때만 STDG.finish 를 부른다)
 *     .open() / .now() / .leave() / .list()   창 다시 열기 / 지금 판 / 그만두기 / 두고 있는 판들 (첫 화면용)
 *   STDG.vsMode()                주소의 vs= : 'two' 한 기기에서 둘이, 'mail' 링크로 한 수씩 (첫 화면의 겨루기 창이 붙여 보낸다)
 *   STDG.qr(text, px)            QR 그림 (canvas, 흰 바탕). 바깥 도구 없이 만든다. 너무 길면 null
 *   시험: tools/invite.mjs (초대 창, QR, 같이 시작, 첫 화면), tools/vs.mjs (한 수씩 주고받기). 턴 게임은 window.__vs 를 둔다.
 *
 * 랭크, 친구, 추천 (서버 없음. 게임은 따로 할 일이 없다. finish 가 셈하고 결과 창이 보여 준다):
 *   랭크      이 기기에서 모은 점수(stdg:rank)로 정하는 단계. 연→풍선→독수리→구름→무지개→달→해→별, 이름마다 세 걸음. 내려가지 않고 전 세계 순위는 없다.
 *             점수: 판 5(같은 게임 넷째 판부터 1), 이김 5, 처음 끝낸 게임 20, 새 최고 15(게임마다 하루 두 번), 이번 주 최고 5,
 *                   오늘의 게임 10, 오늘 세 판 20, 친구와 한 판 10, 방 1위 10, 한 수씩 한 판 10, 같이 시작 5
 *             STDG.rank.info() {p 모은 점수, wp 이번 주, lw 지난주, label '풍선 2', icon, pct, left, on}, STDG.rank.of(점수), STDG.rank.tiers
 *             설정 rank: 0 이면 보이지 않는다 (점수는 계속 쌓인다)
 *   주간      이번 주 점수로 메달: 동 150, 은 400, 금 800 (STDG.rank.medals). 주가 바뀌면 0점에서 다시, 지난 주들은 열두 주까지 남는다.
 *             주간 과제 셋: 고루 하기 / 꾸준히 / 잘 하기에서 하나씩, 그 주 월요일로 골라 누구나 같다. 하나에 30점, 셋을 다 하면 40점 더.
 *             STDG.rank.info() 에 week, medal(-1~2), medalLeft, hist [[주, 점수]…], quests [{id, icon, text, n, of, done}] 가 더 있다
 *   숙련      게임마다 다섯 칸 (●●○○○). 그 게임에서 얻은 랭크 점수(gx, 과제와 세 판 점수는 뺀다)가 25, 80, 200, 450, 900 을 넘을 때 한 칸씩.
 *             STDG.mastery(slug) {n, gx, left, pct, text}. 결과 줄 끝과 판 위 줄, 첫 화면 카드에 보인다. STDG.myStats() 게임 안 '📊 내 기록' 창
 *   맞수      게임마다 넘을 기록 셋: 🐢 거북 → 🐇 토끼 → 🦊 여우 (서버 없이도 판마다 넘을 상대가 있다). 게임이 판을 시작할 때마다 알린다:
 *             STDG.goal([a, b, c], {dir, unit})  쉬운 것부터 셋. dir 을 안 주면 커지는 차례는 'high', 작아지는 차례는 'low'. 이 고르기에 견줄 기록이 없으면 STDG.goal(null)
 *                                                단계나 크기마다 기록이 다르면 {key: 'L3'} 처럼 이름을 준다 (내 최고와 다음 맞수를 그 이름별로 센다. STDG.setMode 를 쓰는 게임은 그 고르기가 이름이다)
 *             STDG.goal(null, {vs: 1|2|3})       컴퓨터와 두는 판: 지금 상대가 몇째 맞수인가 (쉬움 1, 보통 2, 어려움 3). 이기면 넘은 것이다
 *             STDG.live(v)                       판 도중의 지금 값 (점수, 흐른 초, 둔 수). 판 위 줄이 '🐇 토끼 25점까지 4점'처럼 다음 상대와 차이를 보인다.
 *                                                방에서는 방 사람들의 기록, 도전장이면 친구의 기록, 혼자면 내 최고도 넘을 상대가 된다. 넘는 순간 줄이 번쩍인다
 *             STDG.progress(0~1)                 판 진행 띠 (맨 위 줄 아래 3px, 판 높이는 그대로). 새 판(start)이면 0으로. null 이면 숨긴다
 *             처음 넘으면 랭크 점수: 거북 10, 토끼 15, 여우 25 (게임마다 한 번씩). 결과 창에 맞수 줄이 붙는다.
 *             힌트가 있는 게임은 STDG.finish 에 help: 이 판에서 쓴 힌트 수 를 더한다. 0 으로 이기면 맞수 줄에 '힌트 없이 ✓' (힌트는 계속 공짜이고 기록도 그대로 인정한다)
 *             STDG.rivals.list, .of(slug) 넘은 수(0~3), .now() {m, dir, unit, vs, live, rv}
 *   여정      '별빛 마을' 사람들의 의뢰: 왜 이 게임을 지금 하는지(상황)를 준다. 한 장 = 의뢰 셋 + 승부 하나, 장을 마치면 엽서와 점수, 다음 장은 다음 날 열린다.
 *             이야기 글은 첫 화면이 journey.js 에서 읽어 지금 장의 것만 stdg:journey 에 적어 둔다 (게임 화면은 그것만 읽는다). 게임은 아무것도 하지 않아도 된다:
 *             의뢰 게임을 한 판 끝내면 의뢰가 끝나고(+10점), 셋을 다 하면 승부(의뢰 게임에서 그 장의 맞수를 넘거나 내 최고를 새로 쓴다. 세 번 버티면 그냥 지나간다)가 열린다.
 *             놓친 날에 사라지는 것은 없다. STDG.journey.get() / .put(j) / .left(j)
 *   당번 정하기 폰 하나를 돌려 가며 같은 게임을 한 판씩 하고, 기록이 가장 낮은 사람이 당번이다 (점심 당번, 설거지 당번 같은 것을 정하는 자리). 첫 화면의 겨루기 창에서 시작한다.
 *             이 판들은 손님 판이다: 내 기록·랭크·열쇠·여정·도장에 넣지 않는다. 판은 사람마다 새로 나온다 (앞사람의 판을 보고 외울 수 없게).
 *             게임은 아무것도 하지 않아도 된다 (STDG.finish 의 score 를 쓴다). STDG.pass.start(slug, names) → 갈 주소, .get(), .stop()
 *   친구      신청이 없다. 링크로 함께 한 사람(방 기록표의 이름, 한 수씩 둔 상대)이 저절로 적힌다 (stdg:friends).
 *             보내는 링크에 pf=이름~점수~이번 주 점수~그 주 가 실려 가고, 받은 쪽은 적은 뒤 주소에서 뗀다. QR 에는 싣지 않는다.
 *             STDG.friends.list() [{name, p, wp 이번 주(그 주 것일 때만), rank, w, l, d, by {slug: {w, l, d}}, g 함께 한 게임, t}], .remove(name), .restore(name), .me()
 *   추천      STDG.reco.list(games, {open, skip, today}) [{g, why 까닭, k, href, top}] 까닭이 있는 것이 앞에 (top 은 셋까지),
 *             STDG.reco.open(games, extra) 열린 게임, STDG.reco.next() 결과 창의 '다음 추천' (게임 화면은 games.js 를 뒤늦게 읽는다),
 *             STDG.reco.pick(games, {open}) 아무거나 한 판: 열린 게임에서 권하는 점수가 높을수록 잘 뽑힌다
 *   열기      STDG.open.get() {keys 열쇠(셋까지), picked 열쇠로 연 게임, like 취향 답, wish 찜(잠긴 게임, 다섯까지), all 모두 열기},
 *             .pick(slug) 열쇠 하나로 연다, .like(slug, ±1), .wish(slug, 켬/끔), .all(). 첫 화면의 '전체 게임' 창이 쓴다 (잠긴 게임은 이름만)
 *   시험: tools/rank.mjs, tools/open.mjs
 *
 * 화면 도구:
 *   STDG.overlay(title, text, buttons)  buttons: [{label, primary, onClick}]
 *   STDG.hideOverlay()
 *   STDG.toast(text)
 *   STDG.share(text)             결과 글 + 이 게임 주소를 공유하거나 복사한다
 *   STDG.held()                  아직 판에 손대지 않았으면 참. 시계가 있는 게임은 참인 동안 시간을 세지 않는다 (친구와 겨루는 판에서는 늘 거짓)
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
  const REPLAY = HAS_DOM && typeof location !== 'undefined' && /[?&]rp=1(&|$)/.test(location.search); // 복기 화면 안의 판: 아무것도 적지 않고, 창과 알림을 띄우지 않는다
  if (REPLAY) document.documentElement.classList.add('stdg-rp');
  let slug = null;
  let PASS = null, passDone = false; // 당번 정하기(폰 돌려 하기)를 하는 중인가. 이 판들은 내 기록에 넣지 않는다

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
  // 규칙을 새로 짠 게임 (2026-12-25): 옛 규칙의 최고·맞수·방·그림자를 한 번 비운다. 한 판 수, 한 날, 숙련, 도장은 남긴다. 옛 기록을 불러오면 다시 한 번 비운다
  const REMADE = ['clue-rooms', 'domino-zones', 'crown-zones', 'slide-out', 'arrow-escape', 'five-lines', 'dot-chain', 'planet-merge', 'tower-stack', 'gap-flyer', 'pin-circle', 'ball-bricks', 'match3-rush', 'solo-capture', 'budget-merge', 'rule-dice', 'trap-fox', 'bubble-pick'];
  function remade() {
    const get1 = k => { try { return JSON.parse(localStorage.getItem(PREFIX + k)); } catch (e) { return null; } }, put1 = (k, v) => localStorage.setItem(PREFIX + k, JSON.stringify(v)), is = s => REMADE.includes(s);
    try {
      if (!HAS_DOM || REPLAY || localStorage.getItem(PREFIX + 'remade') === '1') return;
      for (const k of Object.keys(localStorage)) if (REMADE.some(s => k.startsWith(PREFIX + s + ':'))) localStorage.removeItem(k);
      for (const s of REMADE) { const d = get1(s); if (!d || typeof d !== 'object') continue; for (const k of ['fbest', 'fdir', 'dir', 'unit', 'top', 'tdir', 'wb', 'mb', 'rv']) delete d[k]; d.best = null; d.recent = []; put1(s, d); }
      const lg = get1('log'); if (lg && Array.isArray(lg.a)) { for (const x of lg.a) if (Array.isArray(x) && is(x[1])) { x[2] = null; if (x.length > 5) x[5] = ''; if (x.length > 6) x[6] = ''; } put1('log', lg); }
      const gh = get1('ghost'); if (gh && typeof gh === 'object') { for (const k of Object.keys(gh)) if (is(k.split('|')[0])) delete gh[k]; put1('ghost', gh); }
      const rm = get1('rooms'); if (rm && typeof rm === 'object') { for (const k of Object.keys(rm)) if (rm[k] && is(rm[k].s)) delete rm[k]; put1('rooms', rm); }
      const se = get1('series'); if (se && typeof se === 'object') { for (const k of Object.keys(se)) if (se[k] && Array.isArray(se[k].c) && se[k].c.some(c => !decodeRoom(c))) delete se[k]; put1('series', se); }
      localStorage.setItem(PREFIX + 'remade', '1');
    } catch (e) { /* 저장이 막힌 브라우저 */ }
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
    [null, ['new', 'old']], /* 지운 게임 자리 (쏠리는 블록 놓기). 번호를 지키려고 남긴다 */ [null], [null], [null], [null], /* 규칙을 새로 짠 다섯 게임의 옛 번호 (옛 방의 기록과 섞이지 않게 맨 뒤의 새 번호를 쓴다) */ [null],
    [null], /* 지운 게임 자리 (낱말 맞히기) */ ['liar-baseball', ['lie', 'plain']], ['mix-pour', range(200, i => 'new-' + i).concat(range(100, i => 'old-' + i))],
    [null], ['pattern-iq'], ['light-bend', ['5', '6'], '5'], ['mobile-balance', ['1', '2', '3', '4', 'm'], 'm'],
    ['peg-jump', ['s', 'm', 'l'], 's'], ['hidden-ships', ['6', '7'], '6'], ['disc-move', ['3', '4', '5'], '4'], ['planet-merge'], ['tower-stack'], ['gap-flyer'], ['ball-bricks'], ['match3-rush'], ['budget-merge', ['5', '6', '7'], '6'], ['spot-diff'],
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
  // QR 코드 (바이트 방식, 오류 정정 L·M, 20판까지). 바깥 도구 없이 만든다. 돌려주는 것: { n, at(x, y) }, 너무 길면 null
  function qrMake(text) {
    const bytes = [], s = unescape(encodeURIComponent(String(text))); for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i));
    const EC = [[7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28], [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26]];
    const NB = [[1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8], [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16]];
    const raw = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; } return Math.floor(r / 8); };
    const room = (v, l) => raw(v) - EC[l][v - 1] * NB[l][v - 1], need = v => 4 + (v < 10 ? 8 : 16) + bytes.length * 8;
    let ver = 0, lv = 0;
    for (let v = 1; v <= 20 && !ver; v++) if (need(v) <= room(v, 0) * 8) ver = v;
    if (!ver) return null;
    if (need(ver) <= room(ver, 1) * 8) lv = 1; // 같은 크기에 들어가면 더 튼튼한 M
    // 자료 비트 → 코드워드
    const bits = [], put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(b => put(b, 8));
    const cap = room(ver, lv) * 8; put(0, Math.min(4, cap - bits.length)); put(0, (8 - bits.length % 8) % 8);
    for (let pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b, 0));
    // 리드 솔로몬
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
    // 판: 정해진 무늬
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
    // 자료 놓기 (오른쪽 아래에서 두 줄씩 지그재그)
    let k = 0;
    for (let right = n - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let v = 0; v < n; v++) for (let j = 0; j < 2; j++) {
        const x = right - j, y = ((right + 1) & 2) === 0 ? n - 1 - v : v;
        if (!fn[y * n + x] && k < all.length * 8) { m[y * n + x] = (all[k >>> 3] >>> (7 - (k & 7))) & 1; k++; }
      }
    }
    // 가리개 여덟 가지 가운데 벌점이 가장 낮은 것
    const MASK = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
    const flip = k2 => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fn[y * n + x] && MASK[k2](x, y)) m[y * n + x] ^= 1; };
    const score = () => {
      let p = 0, dark = 0;
      const line = get => { // 같은 색 다섯 이상, 찾기 무늬 닮은 줄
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
  // QR 그림 (늘 흰 바탕에 검은 점, 둘레 여백 4칸). 너무 길어 점이 잘아지면 null
  function qrCanvas(text, px) {
    const q = HAS_DOM ? qrMake(text) : null; if (!q || q.n > 81) return null;
    const c = document.createElement('canvas'), dpr = Math.min(3, window.devicePixelRatio || 1), sc = Math.max(2, Math.floor(px * dpr / (q.n + 8)));
    c.width = c.height = (q.n + 8) * sc; c.className = 'stdg-qr'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'QR 코드'); c.style.width = Math.round(c.width / dpr) + 'px';
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#000';
    for (let y = 0; y < q.n; y++) for (let x = 0; x < q.n; x++) if (q.at(x, y)) g.fillRect((x + 4) * sc, (y + 4) * sc, sc, sc);
    return c;
  }
  // 조금씩 열기: 게임을 처음 끝낼 때마다 열쇠 하나 (많아야 3개). 열쇠로 목록에서 새 게임 하나를 연다
  let newKeyAt = 0, keyFullAt = 0;
  let playing = false, touched = false, begun = false, begunBy = null, askBypass = false, boardAt = 0; // 판을 시작해 손댄 뒤 끝내기 전이면 '새 판' 전에 묻는다
  const GIFT0 = '2026-12-25'; // 선물 상자가 생긴 날. 그 전의 날은 세지 않는다
  function openGet() {
    let o = null; try { o = JSON.parse(localStorage.getItem(PREFIX + 'open')); } catch (e) { /* 막힘 */ }
    if (!o) {
      let played = 0; try { for (const k of Object.keys(localStorage)) if (k.startsWith(PREFIX)) { const v = JSON.parse(localStorage.getItem(k)); if (v && v.finishes > 0) played++; } } catch (e) { /* 막힘 */ }
      o = { picked: [], keys: played ? 1 : 0, all: false };
    }
    o.picked = o.picked || []; o.like = o.like || {}; o.keys = Math.max(0, Math.min(3, o.keys || 0));
    o.wish = Array.isArray(o.wish) ? o.wish.filter(x => typeof x === 'string' && !o.picked.includes(x)).slice(0, 5) : []; /* 찜: 잠긴 게임 가운데 다음에 열고 싶은 것 (다섯까지). 열면 빠진다 */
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
    friendSync(code, all[code]);
    return all[code];
  }
  function nickNow() { try { return localStorage.getItem(PREFIX + 'nick') || ''; } catch (e) { return ''; } }
  // 이름을 안 적은 사람: 모두 '나'가 되면 친구 기록표에서 두 사람이 한 줄로 합쳐진다. 이 기기에 '친구 123' 같은 이름을 하나 정해 둔다
  function anonName() { try { let a = localStorage.getItem(PREFIX + 'anon'); if (!a) { a = '친구 ' + (100 + Math.floor(Math.random() * 900)); localStorage.setItem(PREFIX + 'anon', a); } return a; } catch (e) { return '친구 ' + (100 + Math.floor(Math.random() * 900)); } }

  /* 재미 장치: 소리, 진동, 축하 조각, 도장, 쉼표가 있는 연속 기록.
   *   설정은 'stdg-set' (기록 묶음 밖이라 기록 지우기·옮기기에 섞이지 않는다): 소리 기본 끔, 진동 기본 켬(되는 폰만),
   *   움직임은 기기의 '동작 줄이기'를 따른다. 게임은 STDG.fx.good(el) / bad(el) / pop(el, '+1') / tap() 를 부른다 */
  const SET_KEY = 'stdg-set';
  function setGet() { let s = null; try { s = JSON.parse(localStorage.getItem(SET_KEY)); } catch (e) { /* 막힘 */ } return Object.assign({ sound: 0, buzz: 1, rank: 1, ghost: 1 }, s || {}); }
  function setPut(k, v) { const s = setGet(); s[k] = v; try { localStorage.setItem(SET_KEY, JSON.stringify(s)); } catch (e) { /* 막힘 */ } if (HAS_DOM) try { window.dispatchEvent(new CustomEvent('stdg-settings', { detail: s })); } catch (e) { /* 옛 브라우저 */ } } // 바뀌면 'stdg-settings' 사건을 알린다
  const lessMotion = () => !HAS_DOM || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  let actx = null;
  // [높이 Hz, 길이 초, 소리 꼴, 크기, 시작 초]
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
      for (const [f, dur, type, vol, at] of NOTES[name]) {
        const o = actx.createOscillator(), g = actx.createGain(), t = t0 + (at || 0);
        o.type = type; o.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + dur + .03);
      }
    } catch (e) { /* 소리가 막힌 브라우저 */ }
  }
  // 누르는 손길 안에서 소리 장치만 깨운다 (소리는 내지 않는다)
  function unlock() { if (!setGet().sound || !HAS_DOM) return; try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) { /* 막힘 */ } }
  const BUZZ = { ok: 10, bad: [30, 40, 30], win: [20, 40, 40], best: [30, 40, 30, 40, 70], stamp: [15, 30, 15], pop: 8 };
  function buzz(name) { try { if (setGet().buzz && BUZZ[name] && navigator.vibrate && !(navigator.userActivation && !navigator.userActivation.hasBeenActive)) navigator.vibrate(BUZZ[name]); } catch (e) { /* 진동 없는 기기 */ } } // 아직 한 번도 누르지 않은 화면에서는 부르지 않는다 (브라우저가 막는다)
  // 잠깐 붙였다 떼는 움직임 꼴 (stdg-bump 튀기, stdg-shake 흔들기, stdg-glow 빛나기)
  // 폭이 화면만 한 요소는 작게 튀기고 작게 흔든다 (옆으로 넘치지 않게). scale·translate 속성을 써서 transform 으로 자리 잡은 요소와 겹치지 않는다
  function anim(el, cls) {
    if (!el || !el.classList || lessMotion()) return;
    const w = el.getBoundingClientRect ? el.getBoundingClientRect().width : 0, wide = HAS_DOM && w > innerWidth * .6;
    el.classList.toggle('stdg-wide', wide);
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls, 'stdg-wide'), 650);
  }
  // el 위에서 글이 떠올랐다 사라진다 (+1, 연쇄 ×3 같은 것)
  // o: true 또는 'bad' 빨강, 'info' 보통 글색, {bad, info, small} (small: 작은 글, 칸이 많은 판용)
  function floatText(el, text, o) {
    if (!HAS_DOM || !el || lessMotion()) return;
    o = typeof o === 'object' && o ? o : { bad: o === true || o === 'bad', info: o === 'info' }; const bad = o.bad;
    // el: 요소, 또는 화면 자리 {x, y} (캔버스 게임은 캔버스 안 자리에 캔버스의 화면 자리를 더해 넘긴다)
    const b = el.getBoundingClientRect ? el.getBoundingClientRect() : { left: +el.x || 0, top: +el.y || 0, width: 0, height: 0 }, s = document.createElement('span');
    s.className = 'stdg-float' + (bad ? ' bad' : o.info ? ' info' : '') + (o.small ? ' small' : ''); s.textContent = text; s.setAttribute('aria-hidden', 'true');
    s.style.top = Math.round(b.top + Math.min(b.height / 2, 40)) + 'px'; s.style.left = '0px';
    document.body.appendChild(s);
    const half = s.offsetWidth / 2, x = Math.max(6 + half, Math.min(innerWidth - 6 - half, b.left + b.width / 2)); // 화면 안으로
    s.style.left = Math.round(x) + 'px'; setTimeout(() => s.remove(), 900);
  }
  // 축하 조각: 판을 이기면 결과 창 위로 흩날린다. 누름을 막지 않는다
  function party(n) {
    if (!HAS_DOM || lessMotion() || !document.body) return;
    const c = document.createElement('canvas'), W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
    c.className = 'stdg-party'; c.setAttribute('aria-hidden', 'true'); c.width = W * dpr; c.height = H * dpr; document.body.appendChild(c);
    const g = c.getContext('2d'); if (!g) { c.remove(); return; } g.scale(dpr, dpr);
    const wint = isWinter(), cols = wint ? ['#e5484d', '#1f9d55', '#f2b600', '#e5484d', '#1f9d55', '#f2b600', '#d6409f', '#12a5b5'] : ['#e5484d', '#2f6fde', '#1f9d55', '#f2b600', '#8e4ec6', '#f76b15', '#12a5b5', '#d6409f'], P = [];
    n = n || 70;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - .5) * 1.9, v = 7 + Math.random() * 8, flake = wint && i % 2 === 0;
      P.push({ x: W / 2 + (Math.random() - .5) * 60, y: H * .42, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6.3, vr: (Math.random() - .5) * .35, w: flake ? 12 + Math.random() * 6 : 6 + Math.random() * 5, h: 9 + Math.random() * 6, c: flake ? ['#5aa0e6', '#7fb8f0', '#3d8bd9'][i % 3] : cols[i % 8], s: flake ? 3 : i % 3 });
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
        else { g.strokeStyle = p.c; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k < 3; k++) { const q = k * Math.PI / 3, dx = Math.cos(q) * p.w / 2, dy = Math.sin(q) * p.w / 2; g.moveTo(-dx, -dy); g.lineTo(dx, dy); } g.stroke(); }
        g.restore();
      }
      if (t < LIFE) requestAnimationFrame(step); else c.remove();
    };
    requestAnimationFrame(step);
  }

  // 철: 성탄(12/24~25), 한 해 마지막 날, 새해 첫날, 설날 연휴는 인사와 숨은 도장. 12월 20일~1월 3일은 축하 조각에 눈송이가 섞이고 첫 화면에 눈이 온다
  const SEOL = ['2027-02-06', '2027-02-07', '2027-02-08', '2027-02-09', '2028-01-26', '2028-01-27', '2028-01-28']; // 설날은 2027-02-07(일, 대체공휴일 02-09), 2028-01-27 (한국천문연구원 음양력 표)
  function season(d) {
    d = d || new Date(); const m = d.getMonth() + 1, dd = d.getDate();
    if (m === 12 && (dd === 24 || dd === 25)) return 'xmas';
    if (m === 12 && dd === 31) return 'eve';
    if (m === 1 && dd === 1) return 'ny';
    if (SEOL.includes(dayKey(d))) return 'seol';
    return (m === 12 && dd >= 20) || (m === 1 && dd <= 3) ? 'winter' : '';
  }
  const isWinter = d => { const s = season(d); return !!s && s !== 'seol'; };
  // 눈: 화면 위에서 천천히 내린다 (누름은 그대로 지나간다)
  function snow(ms) {
    if (!HAS_DOM || lessMotion() || !document.body) return;
    const c = document.createElement('canvas'), W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
    c.className = 'stdg-party stdg-snow'; c.setAttribute('aria-hidden', 'true'); c.width = W * dpr; c.height = H * dpr; document.body.appendChild(c);
    const g = c.getContext('2d'); if (!g) { c.remove(); return; } g.scale(dpr, dpr);
    const dark = !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches), col = dark ? 'rgba(235,244,255,.9)' : 'rgba(110,165,225,.75)';
    const P = Array.from({ length: Math.round(W / 8) }, () => ({ x: Math.random() * W, y: -10 - Math.random() * H * .9, v: .5 + Math.random() * 1.1, r: 1.6 + Math.random() * 3.4, ph: Math.random() * 6.3 }));
    const t0 = performance.now(), LIFE = ms || 6000;
    const step = now => {
      const t = now - t0; g.clearRect(0, 0, W, H); g.globalAlpha = Math.max(0, Math.min(1, t / 500, (LIFE - t) / 1200)); g.fillStyle = col;
      for (const p of P) { p.y += p.v * (1 + p.r / 5); p.x += Math.sin(t / 800 + p.ph) * .4; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill(); }
      if (t < LIFE) requestAnimationFrame(step); else c.remove();
    };
    requestAnimationFrame(step);
  }
  // 알림의 자리: 읽고 누를 것을 가리지 않는 곳. 창이 떠 있으면 그 위나 아래의 빈 곳, 빈 곳이 없으면 맨 위에 한 줄.
  // 첫 화면에서는 아래쪽(제목과 카드 이름을 덮지 않게), 게임에서는 머리줄 위에 납작하게(규칙 줄과 판이 그대로 보인다)
  function notePlace() {
    if (!stampEl) return;
    const put = (cls, k, v) => { stampEl.classList.remove('low', 'bar', 'slim', 'tight'); if (cls) stampEl.classList.add(cls); stampEl.style.top = stampEl.style.bottom = stampEl.style.minHeight = ''; if (k) stampEl.style[k] = Math.round(v) + 'px'; };
    const card = overlayEl && overlayEl.classList.contains('show') && overlayEl.querySelector('.card');
    if (!card) {
      put(pathSlug ? 'bar' : 'low'); const tb = pathSlug && document.querySelector('.topbar'); if (!tb) return;
      const h = Math.round(tb.getBoundingClientRect().bottom); if (h < 40) return; // 머리줄이 밀려 올라갔으면 제 높이대로
      if (stampEl.offsetHeight > h) stampEl.classList.add('tight'); stampEl.style.minHeight = h + 'px'; return; // 머리줄을 꼭 맞게 덮는다: 맞수 줄이 반쯤 잘려 보이지 않게
    }
    put(''); const h = stampEl.offsetHeight, r = card.getBoundingClientRect(), up = r.top, dn = innerHeight - r.bottom;
    if (up >= h + 8) put('', 'top', (up - h) / 2); else if (dn >= h + 8) put('low', 'bottom', (dn - h) / 2); else put('slim', 'top', Math.max(0, (up - 26) / 2));
  }
  // 판이 끝나면 판을 시작할 때의 알림(부탁, 인사)은 거둔다. 새 도장처럼 이번 판이 준 것은 그 뒤에 뜬다
  function noteClear() {
    for (let i = noteQ.length - 1; i >= 0; i--) if (!noteQ[i][3]) noteQ.splice(i, 1);
    if (stampEl && stampEl.classList.contains('show') && stampEl.classList.contains('soft')) { clearTimeout(stampTimer); stampEl.classList.remove('show'); noteBusy = 0; setTimeout(() => { if (Date.now() < noteBusy) return; const n = noteQ.shift(); if (n) topNote.apply(null, n); }, 300); }
  }
  // 위쪽 알림 (새 도장, 인사): 결과 창을 가리지 않게 화면 위에 잠깐
  let stampEl = null, stampTimer = 0, noteBusy = 0; const noteQ = [];
  function topNote(ic, title, sub, loud, ms) {
    if (!HAS_DOM || !document.body || REPLAY) return;
    if (Date.now() < noteBusy) { if (noteQ.length < 3) noteQ.push([ic, title, sub, loud, ms]); return; } // 앞의 알림이 떠 있으면 그 뒤에 (셋까지 기다린다)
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
  // 큰 도장: 오래 해 온 사람에게 한 번뿐인 장면 (첫 화면에서 보인다)
  const BIG = {
    s7: '일주일을 이어서 왔다. 작은 습관이 하나 생겼다.',
    s30: '한 달을 이어서 왔다. 정말 꾸준하다.',
    f100: '백 판을 끝냈다. 첫 한 판이 여기까지 왔다.',
    f300: '삼백 판을 끝냈다. 이제 이곳의 단골이다.',
    g30: '서른 가지 게임을 해 봤다. 넓게 즐기는 사람이다.',
    g50: '쉰 가지 게임을 해 봤다. 거의 다 둘러보았다.',
    d3x7: '오늘의 세 판을 다 한 날이 이레가 되었다.',
    b10: '내 최고 기록을 열 번 깼다. 지난번의 나보다 나아졌다.',
    xmas: '성탄에 한 판 했다. 즐거운 성탄이다.',
    eve: '한 해의 마지막 날에도 한 판 했다. 올해도 고마웠다.',
    ny: '새해 첫 판을 했다. 올해도 즐겁게 생각하며 논다.',
    seol: '설날에도 한 판 했다. 넉넉한 한 해가 되기를.',
  };
  function scene(id) {
    const x = STAMPS.find(y => y[0] === id); if (!HAS_DOM || !x || !document.body) return false;
    const f = funStats(), el = document.createElement('div');
    el.className = 'stdg-scene'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'stdgSceneT');
    el.innerHTML = '<div class="box"><div class="ic" aria-hidden="true"></div><p class="kick">' + (x[4] ? '숨은 도장' : '큰 도장') + '</p><h2 id="stdgSceneT"></h2><p class="msg"></p><p class="st"></p><button class="btn primary" type="button">이어 간다</button></div>';
    el.querySelector('.ic').textContent = x[1]; el.querySelector('h2').textContent = x[2]; el.querySelector('.msg').textContent = BIG[id] || x[3];
    el.querySelector('.st').textContent = '지금까지 ' + fmt(f.fin) + '판 · 해 본 게임 ' + f.games + '개 · 도장 ' + Object.keys(stampGet().got).length + '개';
    const btn = el.querySelector('button'), prev = document.activeElement;
    const key = e => { if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.key === 'Tab') { e.preventDefault(); btn.focus(); } };
    const close = () => { document.removeEventListener('keydown', key, true); el.classList.remove('show'); setTimeout(() => el.remove(), 260); if (prev && prev.focus) try { prev.focus({ preventScroll: true }); } catch (e) { /* 없음 */ } };
    btn.onclick = close; el.addEventListener('click', e => { if (e.target === el) close(); });
    document.addEventListener('keydown', key, true); document.body.appendChild(el);
    requestAnimationFrame(() => { el.classList.add('show'); try { btn.focus({ preventScroll: true }); } catch (e) { /* 없음 */ } });
    setTimeout(() => { sfx('best'); buzz('best'); party(140); }, 280);
    return true;
  }
  function scenePending() {
    const s = stampGet(), q = s.scene.filter(id => BIG[id]); if (!q.length) return false;
    s.scene = []; stampPut(s); return scene(q[q.length - 1]);
  }
  // 다시 온 날: 마지막으로 한 날과 그날 끝낸 판 수, 오늘 하면 연속 며칠째인지
  function welcome() {
    const T = today(), st = streakInfo(), byDay = {};
    eachGame(v => { for (const x of v.recent || []) if (x && typeof x.t === 'string') byDay[x.t] = (byDay[x.t] || 0) + 1; });
    if (byDay[T]) return null;
    const past = Object.keys(byDay).filter(d => d < T).sort(); if (!past.length) return null;
    const last = past[past.length - 1], gap = dayNum(T) - dayNum(last), n = byDay[last];
    const next = st.n && !st.today ? ' 오늘의 게임을 하면 연속 ' + (st.n + 1) + '일째다.' : '';
    if (gap <= 1) return ['👋', '다시 왔다!', '어제 ' + n + '판 끝냈다.' + next];
    if (gap < 7) return ['👋', gap + '일 만이다. 반갑다!', mdTxt(last) + '에 ' + n + '판 끝냈다.' + (next || ' 오늘의 게임 세 판이 기다린다.')];
    return ['🌱', '오랜만이다!', '마지막으로 한 날은 ' + mdTxt(last) + '이다. 짧은 한 판부터 해 본다.'];
  }
  const GREET = {
    xmas: ['🎄', '즐거운 성탄이다!', '오늘 한 판 끝내면 숨은 도장이 나온다.'],
    eve: ['🔔', '한 해의 마지막 날이다', '맨 위 🏅 단추에서 올해를 돌아볼 수 있다.'],
    ny: ['🌄', '새해 첫날이다!', '올해 첫 판을 끝내면 숨은 도장이 나온다.'],
    seol: ['🧧', '설날이다', '오늘 한 판 끝내면 숨은 도장이 나온다.'],
  };
  // 첫 화면에서 하루 한 번: 큰 도장 장면이 먼저, 아니면 철 인사, 아니면 다시 온 날 인사. 겨울이면 눈
  function hello(delay) {
    if (!HAS_DOM) return '';
    if (scenePending()) return 'scene';
    let h = null; try { h = JSON.parse(localStorage.getItem('stdg-hi')); } catch (e) { /* 깨짐 */ }
    const T = today(), fin = funStats().fin, seen = h && h.day === T; if (seen && !(h.s && fin)) return '';
    try { localStorage.setItem('stdg-hi', JSON.stringify(fin ? { day: T } : { day: T, s: 1 })); } catch (e) { /* 막힘 */ }
    if (isWinter() && !seen) setTimeout(() => snow(7000), 300);
    if (!fin) return ''; /* 처음 온 사람에게는 첫 판을 끝낸 뒤에 인사한다 */
    const g = GREET[season()], w = welcome(), say = g || w; if (!say) return '';
    setTimeout(() => topNote(say[0], say[1], g && w ? w[2].split('. ')[0] + '. ' + g[2] : say[2], false, 5200), delay || 700);
    return g ? 'season' : 'welcome';
  }
  // 오래 생각하는 판에서 화면이 꺼지지 않게: 판을 시작하면 잡고, 끝내거나 숨기거나 3분 손대지 않으면 놓는다
  let wake = null, wakeT = 0, wakeAsk = false;
  function wakeOn() {
    if (!HAS_DOM || !navigator.wakeLock || document.hidden) return;
    clearTimeout(wakeT); wakeT = setTimeout(wakeOff, 180000);
    if (wake || wakeAsk) return; wakeAsk = true;
    navigator.wakeLock.request('screen').then(l => { wakeAsk = false; if (!playing) { l.release().catch(() => {}); return; } wake = l; l.addEventListener('release', () => { if (wake === l) wake = null; }); }).catch(() => { wakeAsk = false; });
  }
  function wakeOff() { clearTimeout(wakeT); const l = wake; wake = null; if (l) l.release().catch(() => {}); }
  // 기록 지키기: 브라우저가 함부로 지우지 않게 부탁한다 (크롬·사파리는 묻지 않고 정한다. 파이어폭스는 물으니 단추를 누를 때만)
  const quietPersist = () => HAS_DOM && !/firefox|fxios/i.test(navigator.userAgent || '');
  async function keepAsk() { try { if (navigator.storage && navigator.storage.persist) return await navigator.storage.persist(); } catch (e) { /* 없음 */ } return false; }
  async function keepState() { try { if (navigator.storage && navigator.storage.persisted) return await navigator.storage.persisted(); } catch (e) { /* 없음 */ } return null; }

  // 이 기기의 모든 게임 기록 (값에 finishes 가 있는 stdg:<slug>)
  const NOTGAME = new Set(['log', 'rep', 'ghost', 'rooms', 'series', 'friends', 'open', 'stamps', 'rank', 'journey', 'gift'].map(k => PREFIX + k)); // 게임 기록이 아닌 큰 것들은 읽지 않는다
  function eachGame(fn) {
    try { for (const k of Object.keys(localStorage)) if (k.startsWith(PREFIX) && !NOTGAME.has(k)) { let v = null; try { v = JSON.parse(localStorage.getItem(k)); } catch (e) { /* 다른 값 */ } if (v && typeof v === 'object' && typeof v.finishes === 'number') fn(v, k.slice(PREFIX.length)); } } catch (e) { /* 막힘 */ }
  }
  const dayKey = d => { const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };
  // 오늘의 판을 한 날 → 그날 한 판 수
  function dailyCount() { const m = {}; eachGame(v => { for (const d of Object.keys(v.daily || {})) m[d] = (m[d] || 0) + 1; }); return m; }
  // 연속 기록: 오늘의 게임을 한 날이 이어진 수. 주(월~일)마다 하루는 쉬어도 이어진다 (쉼표). 이틀 내리 쉬면 끊긴다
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
    if (lastRest) rest--; // 앞에 이어진 날이 없으면 쉼표가 아니다
    if (!n) rest = 0;
    const restNow = !todayDone && n > 0 && !m[dayKey(new Date(Date.now() - 864e5))]; // 어제를 쉼표로 넘겼다: 오늘 하면 이어진다
    return { n, rest, today: todayDone, restNow };
  }

  // 가장 길었던 연속 (같은 쉼표 규칙). 한 날마다 그날에서 거꾸로 센다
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
  // 첫 화면 '내 기록' 창이 쓰는 셈
  function funStats() {
    const m = dailyCount(), st = streakInfo(m), T = today();
    let fin = 0, games = 0, top = null;
    eachGame((v, k) => { fin += v.finishes; if (v.finishes > 0) games++; if (!top || v.finishes > top[1]) top = [k, v.finishes]; });
    return { fin, games, top, streak: st.n, rest: st.rest, restNow: st.restNow, today: st.today, longest: Math.max(st.n, longestStreak(m)), dailyDays: Object.keys(m).length, fullDays: Object.keys(m).filter(d => m[d] >= 3).length, bests: stampGet().bests, todayN: m[T] || 0 };
  }
  // 도장: [id, 그림, 이름, 얻는 법, 숨김]. 숨은 도장은 얻기 전에 '?' 로만 보인다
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
    ['d3x7', '🗓️', '세 판 이레', '오늘의 게임 세 판을 모두 한 날이 7일'],
    ['s3', '🔥', '사흘 연속', '오늘의 게임을 3일 이어서 한다'],
    ['s7', '🎆', '이레 연속', '7일 이어서 한다 (주에 하루는 쉬어도 된다)'],
    ['s30', '🏆', '한 달 연속', '30일 이어서 한다'],
    ['b1', '✨', '새 최고', '내 최고 기록을 처음 깬다'],
    ['b10', '💫', '최고 열 번', '최고 기록을 10번 깬다'],
    ['late', '⏪', '지난 날', '지난 날의 게임을 한 판 한다'],
    ['room2', '🤝', '함께 한 판', '대결방 기록표에 두 사람 이상이 오른다'],
    ['room1', '🥇', '방에서 1위', '두 사람 이상인 대결방에서 1위를 한다'],
    ['sync1', '⏱️', '같이 시작', '친구와 같이 시작한 판을 끝낸다'],
    ['mail1', '📮', '한 수씩 한 판', '링크로 한 수씩 두는 판을 끝까지 둔다'],
    ['fr3', '👥', '친구 셋', '서로 다른 친구 세 사람과 겨룬다'],
    ['fw3', '🙌', '친구에게 세 번', '친구와 겨뤄 세 번 이긴다'],
    ['wk1', '🥉', '주간 메달', '한 주에 150점을 모아 동메달을 딴다'],
    ['wk3', '🥇', '금메달 주', '한 주에 800점을 모아 금메달을 딴다'],
    ['q3', '📋', '과제 셋', '한 주의 과제 셋을 모두 끝낸다'],
    ['ms5', '🎖️', '숙련 다섯', '한 게임에서 숙련 다섯 칸을 채운다'],
    ['rv1', '🐢', '첫 맞수', '어느 게임에서든 맞수 거북을 넘는다'],
    ['rv2x5', '🐇', '토끼 다섯', '다섯 게임에서 맞수 토끼를 넘는다'],
    ['rv3', '🦊', '여우 잡기', '어느 게임에서든 맞수 여우를 넘는다'],
    ['rv3x5', '🌟', '여우 다섯', '다섯 게임에서 맞수 여우를 넘는다'],
    ['cl10', '💡', '힌트 없이 열 판', '힌트를 쓰지 않고 열 판을 푼다'],
    ['jr1', '🏮', '첫 등불', '여정의 첫 장을 마친다'],
    ['jr4', '🎪', '장터까지', '여정의 넷째 장을 마친다'],
    ['jr8', '🌠', '별 보는 언덕', '여정 여덟 장을 모두 마친다'],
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
  function stampGet() { let s = null; try { s = JSON.parse(localStorage.getItem(PREFIX + 'stamps')); } catch (e) { /* 막힘 */ } s = s && typeof s === 'object' && !Array.isArray(s) ? s : {}; s.got = s.got && typeof s.got === 'object' && !Array.isArray(s.got) ? s.got : {}; s.bests = +s.bests || 0; s.scene = Array.isArray(s.scene) ? s.scene : []; return s; }
  function stampPut(s) { try { localStorage.setItem(PREFIX + 'stamps', JSON.stringify(s)); } catch (e) { /* 막힘 */ } }
  // 지금 기록으로 얻은 도장을 적고, 새로 얻은 것을 돌려준다
  function stampCheck(ev) {
    ev = ev || {};
    const s = stampGet(), T = today(), hr = new Date().getHours(), m = dailyCount(), st = streakInfo(m);
    let fin = 0, games = 0, fan = false, same5 = false, late = false, ms5 = false, rvA = 0, rvB = 0, rvC = 0, cl = 0;
    const jr0 = jrGet(), jrN = jr0 ? jr0.n + (jr0.done ? 1 : 0) : 0; // 여정: 마친 장 수
    const rkS = rankGet(), wkTop = Math.max(rkS.wp, ...rkS.h.map(x => x[1]));
    eachGame(v => { cl += v.cl | 0; if (v.rv >= 1) rvA++; if (v.rv >= 2) rvB++; if (v.rv >= 3) rvC++; if (starOf(gxOf(v)).n >= 5) ms5 = true; fin += v.finishes; if (v.finishes > 0) games++; if (v.finishes >= 10) fan = true; if (Object.keys(v.late || {}).length) late = true; const rc = (v.recent || []).filter(x => x.t === T); if (rc.length >= 5) same5 = true; });
    const full = Object.keys(m).filter(d => m[d] >= 3), rs = Object.values(rooms()).filter(x => x.rows && x.rows.length > 1), fl = friendList();
    if (ev.best) s.bests++;
    const has = {
      f1: fin >= 1, f10: fin >= 10, f50: fin >= 50, f100: fin >= 100, f300: fin >= 300,
      g5: games >= 5, g15: games >= 15, g30: games >= 30, g50: games >= 50,
      d1: Object.keys(m).length > 0, d3: full.length > 0, d3x7: full.length >= 7,
      s3: st.n >= 3, s7: st.n >= 7, s30: st.n >= 30, b1: s.bests >= 1, b10: s.bests >= 10, late,
      room2: rs.length > 0, room1: rs.some(x => x.rows[0] && x.rows[0][0] === x.me),
      sync1: ev.fin && syncOn, mail1: Object.values(mails()).some(x => x && x.done), fr3: fl.length >= 3, fw3: fl.reduce((a, x) => a + x.w, 0) >= 3,
      wk1: wkTop >= MEDALS[0][2], wk3: wkTop >= MEDALS[2][2], q3: !!(rkS.q && rkS.q.w === rkS.w && rkS.q.all), ms5,
      rv1: rvA >= 1, rv2x5: rvB >= 5, rv3: rvC >= 1, rv3x5: rvC >= 5, cl10: cl >= 10,
      jr1: jrN >= 1, jr4: jrN >= 4, jr8: jrN >= 8,
      owl: ev.fin && hr < 4, dawn: ev.fin && hr >= 5 && hr < 7, fan, same5,
      weekend: full.some(d => { const w = new Date(d + 'T12:00:00').getDay(); return w === 0 || w === 6; }),
      luck: ev.fin && fin >= 3 && Math.random() < 1 / 25,
      xmas: ev.fin && season() === 'xmas', eve: ev.fin && season() === 'eve', ny: ev.fin && season() === 'ny', seol: ev.fin && season() === 'seol',
    };
    const fresh = [];
    for (const x of STAMPS) if (has[x[0]] && !s.got[x[0]]) { s.got[x[0]] = T; fresh.push(x); }
    const big = fresh.filter(x => BIG[x[0]]).map(x => x[0]); if (big.length) s.scene = s.scene.concat(big).slice(-6);
    stampPut(s);
    return fresh;
  }
  // 새 도장 알림: 화면 위쪽에 잠깐 (결과 창을 가리지 않게)
  function stampNote(list) {
    if (!list || !list.length) return;
    topNote(list[0][1], '새 도장: ' + list.map(x => x[2]).join(', '), list.length === 1 ? list[0][3] + (BIG[list[0][0]] ? ' · 첫 화면에 장면이 있다' : '') : '도장 ' + list.length + '개를 한꺼번에 얻었다', true);
  }
  // 결과 창 글 속 이번 기록(정수, 4 이상)을 0에서 세어 올린다
  function countUp(p) {
    const r = lastResult; if (!p || !r || typeof r.score !== 'number' || !Number.isInteger(r.score) || Math.abs(r.score) < 4 || lessMotion()) return;
    const txt = fmt(r.score), node = [...p.childNodes].find(n => n.nodeType === 3 && n.nodeValue.includes(txt)); if (!node) return;
    const i = node.nodeValue.indexOf(txt), after = node.splitText(i); after.splitText(txt.length);
    // 글(textContent)은 처음부터 끝 값 그대로 두고, 세는 숫자는 겉그림(::after)으로만 보인다
    const span = document.createElement('span'); span.className = 'stdg-count run'; span.dataset.n = fmt(0);
    after.replaceWith(span); span.textContent = txt;
    const t0 = performance.now(), D = 650, end = r.score;
    const step = now => { const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3); span.dataset.n = fmt(Math.round(end * e)); if (k < 1) requestAnimationFrame(step); else { span.classList.remove('run'); span.classList.add('done'); } };
    requestAnimationFrame(step);
  }
  // 판이 끝나면: 이기면 소리와 조각, 새 최고면 더 크게, 새 도장이면 알림
  let keepTried = false;
  function celebrate(r) {
    const fresh = stampCheck({ fin: true, best: !!r.best });
    if (!keepTried && quietPersist() && Object.keys(stampGet().got).length >= 2) { keepTried = true; keepState().then(v => { if (v === false) keepAsk(); }); }
    const big = r.best || (r.rank && (r.rank.up || r.rank.medal >= 0) && setGet().rank !== 0), win = r.win || big;
    setTimeout(() => {
      if (big) { sfx('best'); buzz('best'); party(110); }
      else if (win) { sfx('win'); buzz('win'); party(60); }
      const card = overlayEl && overlayEl.classList.contains('show') ? overlayEl.querySelector('.card') : null;
      if (card && win) anim(card, 'stdg-glow');
      if (fresh.length) setTimeout(() => stampNote(fresh), win ? 700 : 150);
    }, 180);
  }

  // ── 랭크 ── 이 기기에서 한 놀이로 오르는 단계. 한번 오르면 내려가지 않는다. 서버가 없으니 전 세계 순위는 없다: 친구와는 링크에 실려 온 점수로만 견준다
  // 점수는 많이 하기보다 잘 하고 고루 하면 더 받는다 (같은 게임을 하루에 여러 판 하면 판 점수가 준다). 단계 이름은 하늘로 오르는 것들이다
  const TIERS = [['🪁', '연', 0], ['🎈', '풍선', 150], ['🦅', '독수리', 450], ['☁️', '구름', 900], ['🌈', '무지개', 1650], ['🌙', '달', 2700], ['☀️', '해', 4200], ['⭐', '별', 6000]];
  // 주간 메달: 이번 주에 모은 점수로 (남과 견주지 않는다). 주가 바뀌면 다시 0에서
  const MEDALS = [['🥉', '동메달', 150], ['🥈', '은메달', 400], ['🥇', '금메달', 800]];
  const medalOf = wp => { let i = -1; MEDALS.forEach((m, k) => { if (wp >= m[2]) i = k; }); return i; };
  // 게임별 숙련: 그 게임에서 얻은 랭크 점수(gx)로 다섯 칸. 처음 재는 게임은 지난 판 수와 이긴 판 수로 셈한다
  const STAR_AT = [25, 80, 200, 450, 900];
  const gxOf = d => !d ? 0 : typeof d.gx === 'number' ? d.gx : (d.finishes || 0) * 5 + (d.wins || 0) * 5 + (d.finishes > 0 ? 20 : 0);
  const starOf = gx => { gx = Math.max(0, Math.floor(+gx || 0)); let n = 0; while (n < 5 && gx >= STAR_AT[n]) n++; const from = n ? STAR_AT[n - 1] : 0; return { n, gx, from, next: n < 5 ? STAR_AT[n] : null, left: n < 5 ? STAR_AT[n] - gx : 0, pct: n < 5 ? Math.round((gx - from) / (STAR_AT[n] - from) * 100) : 100, text: '●'.repeat(n) + '○'.repeat(5 - n) }; };
  // 점수 → 단계. lv: 0부터 (이름마다 세 걸음, 맨 위 '별'은 하나), from·to: 이 걸음의 점수 구간, left: 다음 걸음까지 남은 점수
  function levelOf(p) {
    p = Math.max(0, Math.floor(+p || 0));
    let i = TIERS.length - 1; while (i > 0 && p < TIERS[i][2]) i--;
    const T = TIERS[i];
    if (i === TIERS.length - 1) return { lv: i * 3, tier: i, step: 0, icon: T[0], name: T[1], label: T[1], from: T[2], to: null, pct: 100, left: 0 };
    const span = (TIERS[i + 1][2] - T[2]) / 3, step = Math.min(2, Math.floor((p - T[2]) / span)), from = T[2] + step * span;
    return { lv: i * 3 + step, tier: i, step, icon: T[0], name: T[1], label: T[1] + ' ' + (step + 1), from, to: from + span, pct: Math.round((p - from) / span * 100), left: from + span - p };
  }
  const weekOf = t => { const d = t ? new Date(t) : new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dayKey(d); }; // 그 주의 월요일
  // p: 모은 점수, w: 이번 주(월요일 날짜), wp: 이번 주 점수, lw: 지난주 점수, rm: 방마다 받은 친구 점수 (한 번씩만)
  function rankGet() {
    let s = null; try { s = JSON.parse(localStorage.getItem(PREFIX + 'rank')); } catch (e) { /* 막힘 */ }
    if (!s || typeof s !== 'object' || Array.isArray(s)) {
      // 랭크가 생기기 전에 한 놀이로 첫 점수를 셈한다
      let p = 0; const m = dailyCount();
      eachGame(v => { p += (v.finishes || 0) * 5 + (v.wins || 0) * 5 + (v.finishes > 0 ? 20 : 0); });
      p += Object.keys(m).reduce((a, d) => a + m[d] * 10 + (m[d] >= 3 ? 20 : 0), 0) + stampGet().bests * 15;
      s = { p };
    }
    s.p = Math.max(0, Math.floor(+s.p || 0)); s.wp = Math.max(0, Math.floor(+s.wp || 0)); s.lw = Math.max(0, Math.floor(+s.lw || 0));
    s.rm = s.rm && typeof s.rm === 'object' && !Array.isArray(s.rm) ? s.rm : {};
    const wk = weekOf();
    s.h = Array.isArray(s.h) ? s.h.filter(x => Array.isArray(x) && typeof x[0] === 'string' && typeof x[1] === 'number') : []; // 지난 주들 [월요일, 점수] (새것부터 열두 주)
    if (s.w !== wk) { // 주가 바뀌면 이번 주 점수는 0에서 (지난주 점수는 견주려고 남긴다), 과제도 새로
      if (s.w && s.wp > 0) s.h = [[s.w, s.wp]].concat(s.h).slice(0, 12);
      s.lw = s.w === weekOf(Date.now() - 7 * 864e5) ? s.wp : 0; s.wp = 0; s.w = wk; delete s.q;
    }
    return s;
  }
  function rankPut(s) { try { localStorage.setItem(PREFIX + 'rank', JSON.stringify(s)); } catch (e) { /* 막힘 */ } }
  // parts: [[까닭, 점수], ...]. 돌려주는 것: { n, parts, was, now, up(걸음이 올랐다), beat(지난주의 나를 막 넘었다) }
  function rankAdd(parts, room) {
    parts = parts.filter(x => x[1] > 0);
    const s = rankGet(), n = parts.reduce((a, x) => a + x[1], 0), was = levelOf(s.p);
    if (room) { s.rm[room[0]] = room[1]; const ks = Object.keys(s.rm); for (const k of ks.slice(0, Math.max(0, ks.length - 40))) delete s.rm[k]; }
    if (!n && !room) return null;
    const beat = s.lw > 0 && s.wp <= s.lw && s.wp + n > s.lw, m0 = medalOf(s.wp);
    s.p += n; s.wp += n; rankPut(s);
    const now = levelOf(s.p), m1 = medalOf(s.wp);
    return { n, parts, was, now, up: now.lv > was.lv, beat, p: s.p, wp: s.wp, medal: m1 > m0 ? m1 : -1 }; // medal: 이 판으로 새로 딴 주간 메달 (없으면 -1)
  }
  const rankInfo = () => { const s = rankGet(), m = medalOf(s.wp); return Object.assign(levelOf(s.p), { p: s.p, wp: s.wp, lw: s.lw, on: setGet().rank !== 0, week: s.w, medal: m, medalLeft: m < MEDALS.length - 1 ? MEDALS[m + 1][2] - s.wp : 0, hist: s.h.slice(0, 8), quests: questList(s) }); };
  // ── 주간 과제 ── 주마다 셋, 누구나 같다 (그 주 월요일로 고른다). 하나에 30점, 셋을 다 하면 40점 더. 혼자서도, 열린 게임만으로도 할 수 있는 것만 둔다
  const QUESTS = {
    g3: ['🧩', '서로 다른 게임 셋을 끝낸다', 3, c => Object.keys(c.g).length],
    g5: ['🗺️', '서로 다른 게임 다섯을 끝낸다', 5, c => Object.keys(c.g).length],
    p10: ['🔟', '열 판을 끝낸다', 10, c => c.fin],
    w5: ['✌️', '다섯 판을 이긴다', 5, c => c.win],
    t3: ['🗓️', '사흘 한다', 3, c => Object.keys(c.d).length],
    b2: ['📈', '새 최고를 두 번 낸다', 2, c => c.best],
    d6: ['📅', '오늘의 게임을 여섯 판 끝낸다', 6, c => c.daily],
  };
  const QPOOL = [['g3', 'g5'], ['p10', 'w5', 't3'], ['b2', 'd6']]; // 고루 하기 / 많이·꾸준히 / 잘 하기에서 하나씩
  const questIds = wk => { const r = rng('quest:' + wk); return QPOOL.map(p => p[Math.floor(r() * p.length)]); };
  function questState(s) {
    const q = s.q && typeof s.q === 'object' && s.q.w === s.w ? s.q : { w: s.w };
    const c = q.c = Object.assign({ fin: 0, win: 0, best: 0, daily: 0 }, q.c && typeof q.c === 'object' ? q.c : {});
    c.g = c.g && typeof c.g === 'object' ? c.g : {}; c.d = c.d && typeof c.d === 'object' ? c.d : {};
    q.done = q.done && typeof q.done === 'object' ? q.done : {};
    return q;
  }
  function questList(s) { s = s || rankGet(); const q = questState(s); return questIds(s.w).map(id => { const x = QUESTS[id]; return { id, icon: x[0], text: x[1], n: Math.min(x[2], x[3](q.c)), of: x[2], done: !!q.done[id] }; }); }
  // 판 하나가 끝날 때: 이번 주 셈을 올리고, 막 끝난 과제의 점수 줄을 돌려준다 [[까닭, 점수, 과제 id]]
  function questTick(f) {
    const s = rankGet(), q = questState(s), c = q.c, out = [], ids = questIds(s.w);
    c.fin++; if (f.win) c.win++; if (f.best) c.best++; if (f.daily) c.daily++; if (f.slug) c.g[f.slug] = 1; c.d[today()] = 1;
    for (const id of ids) if (!q.done[id] && QUESTS[id][3](c) >= QUESTS[id][2]) { q.done[id] = 1; out.push(['주간 과제', 30, id]); }
    if (!q.all && ids.every(id => q.done[id])) { q.all = 1; out.push(['과제 셋 모두', 40]); }
    s.q = q; rankPut(s);
    return out;
  }

  // ── 친구 ── 친구 맺기도 서버도 없다. 링크로 함께 한 사람이 이 기기에 적힌다: 이름, 링크에 실려 온 랭크 점수(p), 방마다의 승패(r), 한 수씩 둔 판의 승패(m), 마지막에 함께 한 게임(g)
  const anonPeek = () => { try { return localStorage.getItem(PREFIX + 'anon') || ''; } catch (e) { return ''; } };
  const meIn = room => (room && room.me && room.me !== '나') ? room.me : nickNow() || anonPeek(); // 그 방에서의 내 이름 (이름을 새로 짓지 않고 읽기만)
  function friends() { try { const o = JSON.parse(localStorage.getItem(PREFIX + 'friends')); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function friendPut(name, fn) {
    name = cleanName(name); if (!name || name === '나' || name === '친구') return;
    const all = friends(), o = all[name] = Object.assign({}, all[name]);
    o.r = o.r && typeof o.r === 'object' ? o.r : {}; o.m = o.m && typeof o.m === 'object' ? o.m : {};
    fn(o); o.t = Date.now();
    for (const k of ['r', 'm']) { const ks = Object.keys(o[k]); for (const x of ks.slice(0, Math.max(0, ks.length - 40))) delete o[k][x]; }
    const names = Object.keys(all).sort((a, b) => (all[b].t || 0) - (all[a].t || 0)); for (const k of names.slice(30)) delete all[k];
    try { localStorage.setItem(PREFIX + 'friends', JSON.stringify(all)); } catch (e) { /* 막힘 */ }
  }
  // 방 기록표에서: 같은 방에 오른 사람마다 그 방의 승패를 적는다 (내 기록이 아직 없으면 사람만 적는다). 같은 값이면 다시 쓰지 않는다
  function friendSync(code, room) {
    const rows = (room && room.rows) || []; if (!rows.length || !room.s) return;
    const me = meIn(room), mine = rows.find(x => x[0] === me), dir = room.d === 'low' ? 'low' : 'high', all = friends();
    for (const x of rows) {
      const nm = cleanName(x[0]); if (!nm || nm === me || nm === '나') continue;
      const res = mine ? (x[1] === mine[1] ? 'd' : better(mine[1], x[1], dir) ? 'w' : 'l') : null, old = all[nm];
      if (old && old.g === room.s && (old.r || {})[code] === (res || undefined)) continue;
      friendPut(nm, o => { if (res) o.r[code] = res; o.g = room.s; });
    }
  }
  // 첫 화면용: [{ name, p(받은 점수, 모르면 null), rank(그 점수의 단계), w, l, d, g, t, pt }] 최근에 함께 한 사람부터. 지운 사람(x)은 뺀다
  function friendList() {
    const all = friends(), wk = weekOf();
    return Object.keys(all).filter(k => all[k] && typeof all[k] === 'object' && !all[k].x).map(k => {
      const o = all[k], rs = Object.values(o.r || {}).concat(Object.values(o.m || {})), p = typeof o.p === 'number' && isFinite(o.p) ? o.p : null;
      const by = {}, add = (sl, res) => { if (!sl || !'wld'.includes(res)) return; const b = by[sl] = by[sl] || { w: 0, l: 0, d: 0 }; b[res]++; }; // 게임마다의 전적
      for (const [code, res] of Object.entries(o.r || {})) add((decodeRoom(code) || {}).slug, res);
      for (const [key, res] of Object.entries(o.m || {})) add(String(key).split(':')[0], res);
      return { name: k, p, rank: p === null ? null : levelOf(p), wp: o.wk === wk && typeof o.wp === 'number' && isFinite(o.wp) ? o.wp : null, w: rs.filter(x => x === 'w').length, l: rs.filter(x => x === 'l').length, d: rs.filter(x => x === 'd').length, by, res: { r: o.r || {}, m: o.m || {} }, g: o.g || '', t: o.t || 0, pt: o.pt || 0 };
    }).sort((a, b) => b.t - a.t);
  }
  const pfOf = n => { n = cleanName(n); if (!n) return null; const s = rankGet(); return n + '~' + s.p + '~' + s.wp + '~' + s.w; }; // 링크에 싣는 내 이름, 랭크 점수, 이번 주 점수와 그 주

  // ── 추천 ── 열린 게임 가운데 지금 권할 것을 까닭 한마디와 함께 고른다. 처음에는 맛보기 차례, 놀수록 취향·오랜만·친구가 든다
  // 열린 게임: 맛보기 셋, 열쇠로 고른 것, 한 번이라도 해 본 것, 오늘의 게임(extra)
  // 맛보기 셋: '먼저 해 볼 것' 차례(first)에서 오늘의 게임과 겹치지 않는 앞의 셋. 겹친 만큼 다음 차례로 채운다 (맛보기 3 + 오늘의 게임 3이 늘 여섯이다)
  function starters(games, extra) {
    const x = new Set(extra || []);
    return games.map((g, i) => [g, i]).filter(p => !x.has(p[0].slug) && (p[0].first || (p[0].duel && p[0].min <= 3))).sort((a, b) => (a[0].first || 99) - (b[0].first || 99) || a[0].min - b[0].min || a[1] - b[1]).slice(0, 3).map(p => p[0]);
  }
  function openSlugs(games, extra) {
    const o = openGet(), set = new Set(o.picked), j = jrGet(); let old = false;
    for (const g of games) { const s = load(g.slug); if (o.all || (g.first && g.first <= 3) || (s && (s.starts > 0 || s.finishes > 0))) set.add(g.slug); if (s && s.finishes > 0 && s.days && s.days[0] <= '2026-12-25') old = true; }
    if (old) ['one-stroke', 'lights-off'].forEach(s => { if (games.some(g => g.slug === s)) set.add(s); }); // 맛보기가 바뀌기 전부터 하던 사람: 그때의 맛보기도 그대로 열려 있다
    if (j && !j.done) j.asks.forEach(a => { if (games.some(g => g.slug === a.s)) set.add(a.s); }); // 부탁받은 게임은 열려 있다
    starters(games, extra).forEach(g => set.add(g.slug)); (extra || []).forEach(x => set.add(x));
    return set;
  }
  // 추천 칸에 이틀 보였는데 열어 보지 않은 게임은 사흘 쉰다. stdg:shown = { slug: [처음 보인 날, 보인 날 수, 마지막으로 보인 날, 그때까지 연 횟수] }
  const SHOWN = PREFIX + 'shown', SHOW_DAYS = 2, REST_DAYS = 3;
  function shownGet() { let o = null; try { o = JSON.parse(localStorage.getItem(SHOWN)); } catch (e) { /* 깨짐 */ } return o && typeof o === 'object' ? o : {}; }
  const dayAdd = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return dayKey(d); };
  const pressed = (s, x) => { const v = load(s) || {}; return (v.starts || 0) > (x[3] || 0) || (v.days || []).some(d => d >= x[0]); }; // 보인 뒤에 열어 봤다
  function resting(s, m) { const x = (m || shownGet())[s], T = today(); return !!(Array.isArray(x) && x[1] >= SHOW_DAYS && x[2] < T && T <= dayAdd(x[2], REST_DAYS) && !pressed(s, x)); }
  function recoShown(list) { // 첫 화면이 오늘 보인 추천을 적는다 (게임마다 하루 한 번)
    const T = today(), m = shownGet(); let ch = false;
    for (const s of list) { const x = m[s]; if (Array.isArray(x) && x[2] === T) continue; ch = true; m[s] = !Array.isArray(x) || x[1] >= SHOW_DAYS || pressed(s, x) || dayAdd(x[2], 14) < T ? [T, 1, T, (load(s) || {}).starts || 0] : [x[0], x[1] + 1, T, x[3]]; }
    if (ch) try { localStorage.setItem(SHOWN, JSON.stringify(m)); } catch (e) { /* 막힘 */ }
  }
  // opt: { open(Set), today([slug]: 오늘의 게임), skip([slug]) }. 돌려주는 것: [{ g, why, k(까닭 갈래), href(친구 방이면 그 주소) }] 권하는 차례
  function recommend(games, opt) {
    opt = opt || {};
    const open = opt.open || openSlugs(games, opt.today), skip = new Set(opt.skip || []), o = openGet(), like = o.like || {}, now = Date.now();
    const st = {}, gs = {}, ks = {}, lg = {}, shown = shownGet(), topOf = {}, likeOf = {}; // topOf, likeOf: 묶음마다 가장 많이 한 게임, 좋다고 한 게임 (까닭에 이름을 쓴다)
    for (const g of games) { const f = (load(g.slug) || {}).finishes || 0; if (f && (!topOf[g.group] || f > topOf[g.group][0])) topOf[g.group] = [f, g]; if (like[g.slug] > 0) likeOf[g.group] = g; }
    for (const g of games) { const s = st[g.slug] = Object.assign(blank(), load(g.slug) || {}); gs[g.group] = (gs[g.group] || 0) + s.finishes; ks[g.kind] = (ks[g.kind] || 0) + s.finishes; }
    for (const [sl, v] of Object.entries(like)) { const g = games.find(x => x.slug === sl); if (g) lg[g.group] = (lg[g.group] || 0) + v; }
    // 친구가 만든 방 (날짜 방은 뺀다): 내가 아직 안 했거나, 친구가 앞서 있는 방
    const fr = {}, all = rooms();
    for (const code of Object.keys(all)) {
      const rm = all[code], dec = decodeRoom(code);
      if (!rm || !rm.s || !rm.rows || !rm.rows.length || !dec || dec.day || now - (rm.t || 0) > 14 * 864e5) continue;
      const me = meIn(rm), i = rm.rows.findIndex(x => x[0] === me), top = rm.rows[0];
      if (top[0] === me || top[0] === '나' || (fr[rm.s] && fr[rm.s].t > rm.t)) continue;
      fr[rm.s] = { code, who: top[0], mine: i >= 0, t: rm.t };
    }
    const jr = jrGet(), jrAsk = jr && !jr.done ? (jrLeft(jr) ? jr.asks.filter(a => !a.d) : jr.asks) : []; // 여정: 남은 의뢰 (다 했으면 승부를 볼 게임들)
    const r = rng('reco:' + today()), out = [];
    for (const g of games) {
      const noise = r(); if ((!open.has(g.slug) && !fr[g.slug]) || skip.has(g.slug)) continue; // 친구의 방이 기다리는 게임은 아직 안 열었어도 권한다
      const s = st[g.slug], days = s.last ? (now - s.last) / 864e5 : null, f = fr[g.slug];
      let sc = Math.min(6, gs[g.group] || 0) * .5 + Math.min(6, ks[g.kind] || 0) * .2 + (lg[g.group] || 0) * 2 + (like[g.slug] || 0) * 3 + noise, why, k, href = null;
      if (f) { sc += f.mine ? 6 : 15; why = f.mine ? f.who + '에게 뒤져 있다' : f.who + '의 방이 기다린다'; k = 'friend'; href = 'games/' + g.slug + '/index.html?room=' + f.code; }
      else if (!s.finishes && o.picked.includes(g.slug) && !s.starts) { sc += 6; why = '새로 연 게임'; k = 'new'; }
      else if (!s.finishes && s.starts > 0) { sc += 5; why = '하다 만 게임'; k = 'resume'; }
      else if (!s.finishes) { sc += 3 + (g.first ? Math.max(0, 4 - g.first) * 2 : 0); why = o.all ? '아직 안 해 본 게임' : '끝내면 열쇠 하나'; k = 'key'; }
      else if (like[g.slug] > 0) { sc += days !== null && days >= 2 ? 4 : 1; why = '좋다고 한 게임'; k = 'like'; }
      else if (days !== null && days >= 7 && s.finishes >= 2) { sc += 3; why = '오랜만이다'; k = 'back'; }
      else if ((lg[g.group] || 0) > 0 && likeOf[g.group]) { sc += 2; why = eul(likeOf[g.group].title) + ' 좋다고 해서'; k = 'taste'; }
      else if ((gs[g.group] || 0) - s.finishes >= 3 && topOf[g.group] && topOf[g.group][1] !== g) { sc += 1.5; why = eul(topOf[g.group][1].title) + ' 자주 해서'; k = 'taste'; }
      else { why = days !== null && days < 1 ? '오늘 한 게임' : '해 본 게임'; k = 'played'; }
      const ja = jrAsk.find(a => a.s === g.slug);
      if (ja && !f && !(like[g.slug] < 0)) { sc += 5 - jrAsk.indexOf(ja) * .5; why = jrLeft(jr) ? ja.i + ' ' + ja.w + '의 부탁' : '🏮 승부 한 판'; k = 'ask'; }
      if (like[g.slug] < 0) sc -= 8;
      if (days !== null && days < .25 && k !== 'friend') sc -= 3; // 방금 한 것은 뒤로
      const rest = resting(g.slug, shown); if (rest) sc -= 12; // 이틀 보여도 안 누른 것은 사흘 쉰다
      out.push({ g, why, k, sc, href, rest });
    }
    out.sort((a, b) => b.sc - a.sc);
    // 앞의 셋은 묶음이 겹치지 않게 (겹치면 뒤로 보낸다)
    const head = [], rest = [];
    for (const x of out) (x.k !== 'played' && !x.rest && head.length < 3 && !head.some(y => y.g.group === x.g.group) ? head : rest).push(x);
    head.forEach(x => { x.top = true; }); // top: 까닭이 있어 앞에 내세울 추천 (셋까지)
    return head.concat(rest);
  }
  // 아무거나 한 판: 권하는 점수가 높을수록 잘 뽑힌다 (방금 한 것, 안 맞다고 한 것은 드물게). 친구 방 주소는 빼고 게임만
  function recoPick(games, opt) {
    opt = opt || {}; const open = opt.open || openSlugs(games, opt.today), list = recommend(games, Object.assign({}, opt, { open })).filter(x => open.has(x.g.slug)); if (!list.length) return null; // 열린 게임만 (친구 방이 기다려도 안 연 게임은 뺀다)
    const min = Math.min(...list.map(x => x.sc)), w = list.map(x => Math.pow(x.sc - min + 1, 1.5)); let t = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < list.length; i++) { t -= w[i]; if (t <= 0) return list[i]; }
    return list[list.length - 1];
  }
  // 게임 화면의 결과 창에서 다음에 권할 게임 하나 (오늘의 게임과 지금 게임은 뺀다). 게임 목록(games.js)이 아직 안 왔으면 null
  function recoNext() {
    if (!HAS_DOM || !window.STDG_GAMES) return null;
    let td = []; try { const t = JSON.parse(localStorage.getItem('stdg-today')); if (t && t.day === today() && Array.isArray(t.g)) td = t.g.map(x => x[0]); } catch (e) { /* 막힘 */ }
    const jr = jrGet(), ask = jr && !jr.done ? jr.asks.filter(a => !a.d || !jrLeft(jr)).map(a => a.s) : []; // 여정의 의뢰는 오늘의 게임이어도 권한다 (다 했으면 승부를 볼 게임: 지금 게임도 된다)
    const x = recommend(window.STDG_GAMES, { today: td, skip: (jr && !jr.done && !jrLeft(jr) ? [] : [slugNow()]).concat(td.filter(t => !ask.includes(t))) })[0]; return x && x.top ? x : null;
  }
  // 게임 화면은 게임 목록을 싣지 않는다. 결과 창의 추천에 쓰려고 판이 열린 뒤 한가할 때 가져온다
  let gamesAsked = false;
  function needGames() {
    if (!HAS_DOM || window.STDG_GAMES || gamesAsked || !pathSlug) return; gamesAsked = true;
    for (const src of ['../../games.js', '../../shared/art.js']) { const s = document.createElement('script'); s.src = src; s.async = true; s.onerror = () => {}; s.onload = () => { dress(overlayEl); skyTint(); }; document.head.appendChild(s); }
  }
  // 게임 화면 맨 위에 지금 하늘빛을 아주 옅게 깐다 (글씨 대비는 그대로)
  function skyTint() { if (window.STDG_ART && window.matchMedia) document.documentElement.style.setProperty('--sky', window.STDG_ART.tone(new Date(), matchMedia('(prefers-color-scheme: dark)').matches)); }
  const dress = el => { if (el && window.STDG_ART) try { window.STDG_ART.dress(el); } catch (e) { /* 그림이 없어도 글자로 보인다 */ } };

  const Q = typeof URLSearchParams !== 'undefined' && HAS_DOM && typeof location !== 'undefined' ? new URLSearchParams(location.search) : { get: () => null };
  const pathSlug = HAS_DOM && typeof location !== 'undefined' ? (location.pathname.match(/games\/([^/]+)\//) || [])[1] : null;
  // ── 놀이 일지 ── stdg:log = { a: [끝낸 판들, 새것이 뒤], d: { 날짜: [판 수, 걸린 초] } }
  // 판 한 줄 = [초(1970부터), slug, 기록|null, 걸린 초, 표시, 고르기 이름, 판 주소(방 코드 | s씨앗 | d날짜 | r복기 번호), 함께 한 사람]
  // 표시(비트): 1 이김, 2 비김, 4 새 최고, 8 이번 주 최고, 16 힌트 없이, 32 오늘의 게임, 64 같은 방에 다른 사람, 128 한 수씩, 256 시각을 모름(옛 기록에서 옮긴 것), 512부터는 넘은 맞수 수
  const LOGMAX = 600, LOGKEY = PREFIX + 'log';
  function logGet() {
    let o = null; try { o = JSON.parse(localStorage.getItem(LOGKEY)); } catch (e) { /* 깨짐 */ }
    if (o && typeof o === 'object' && Array.isArray(o.a)) { o.a = o.a.filter(x => Array.isArray(x) && typeof x[0] === 'number' && typeof x[1] === 'string'); o.d = o.d && typeof o.d === 'object' && !Array.isArray(o.d) ? o.d : {}; return o; }
    // 처음: 게임마다 남아 있던 지난 다섯 판에서 시작한다 (날짜만 있고 시각은 모른다)
    const a = []; eachGame((v, k) => { for (const x of v.recent || []) if (x && /^\d{4}-\d\d-\d\d$/.test(x.t) && typeof x.s === 'number') a.push([Math.floor(new Date(x.t + 'T12:00:00').getTime() / 1000), k, x.s, 0, 256]); });
    a.sort((x, y) => x[0] - y[0]); const d = {}; for (const x of a) { const k = dayKey(new Date(x[0] * 1000)); d[k] = d[k] || [0, 0]; d[k][0]++; }
    return { a, d };
  }
  function logPut(o) { try { localStorage.setItem(LOGKEY, JSON.stringify(o)); } catch (e) { /* 막힘 */ } }
  // 이 판을 다시 여는 표시: 방 코드가 되는 판은 방 코드, 아니면 날짜나 씨앗
  function boardRef() { if (!cur) return ''; const c = roomCode(); if (c) return c; if (cur.kind === 'day' && CH && CH.day) return 'd' + CH.day + (curMode ? '~' + curMode : ''); return 's' + (cur.seed >>> 0).toString(36) + (curMode ? '~' + curMode : ''); }
  function logAdd(r, dayFirst, rep) {
    const o = logGet(), now = Date.now(), T = today(), room = cur && cur.kind !== 'free' && roomCode() ? roomGet(roomCode()) : null, me = room ? myName(room) : '';
    const other = mailNow && mailNow.me ? mailNow.names[mailNow.me === 1 ? 1 : 0] || '친구' : room && (room.rows || []).some(x => x[0] !== me) ? leader(room, me)[0] : cur && cur.kind === 'challenge' && CH && CH.by ? CH.by : '';
    const fl = (r.win ? 1 : 0) | (r.draw ? 2 : 0) | (r.best ? 4 : 0) | (r.wbest ? 8 : 0) | (r.clean ? 16 : 0) | (cur && cur.kind === 'day' && CH && CH.day === T ? 32 : 0) | (other && !(mailNow && mailNow.me) ? 64 : 0) | (mailNow && mailNow.me ? 128 : 0) | (r.rival ? Math.min(3, r.rival.n) * 512 : 0);
    const e = [Math.floor(now / 1000), slugNow(), typeof r.score === 'number' ? r.score : null, r.secs || 0, fl, mbKey() === '_' ? '' : mbKey(), rep || boardRef(), other];
    while (e.length > 5 && !e[e.length - 1]) e.pop();
    o.a.push(e); if (o.a.length > LOGMAX) o.a = o.a.slice(-LOGMAX);
    const day = o.d[T] = Array.isArray(o.d[T]) ? o.d[T] : [0, 0]; day[0]++; day[1] += Math.min(3600, r.secs || 0);
    const ks = Object.keys(o.d).sort(); for (const k of ks.slice(0, Math.max(0, ks.length - 400))) delete o.d[k];
    logPut(o);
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
  // 그 판을 다시 여는 주소 (첫 화면 기준). 다시 만들 수 없는 판이면 게임 주소
  function logUrl(e) {
    const base = 'games/' + e.slug + '/index.html', r = e.ref || '';
    if (/^[0-9A-Z]{4}-[0-9A-Z]{4}$/.test(r)) return STDG.room.url(r) || base;
    const m = r.match(/^([sd])([0-9a-z-]+)(?:~([\w.-]{1,20}))?$/); if (!m) return base;
    if (m[1] === 'd') return /^\d{4}-\d\d-\d\d$/.test(m[2]) ? base + '?day=' + m[2] + (m[3] ? '&mode=' + encodeURIComponent(m[3]) : '') : base;
    const n = parseInt(m[2], 36); return isFinite(n) && n >= 0 && n <= 4294967295 ? base + '?seed=' + n + (m[3] ? '&mode=' + encodeURIComponent(m[3]) : '') : base;
  }
  // ── 복기 ── 턴 게임(window.__vs 가 있는 게임)의 끝난 판. stdg:rep = { 번호: [slug, 고르기, 수.수.수, 초, 결과 w|l|d, 상대] }, 새것 스물까지
  function repGet() { try { const o = JSON.parse(localStorage.getItem(PREFIX + 'rep')); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function repAdd(r) {
    const v = HAS_DOM && window.__vs; if (!v || typeof v.moves !== 'function' || typeof v.opts !== 'function') return '';
    try {
      const mv = v.moves().map(mailTok).filter(Boolean); if (mv.length < 2) return '';
      const all = repGet(), id = 'r' + Date.now().toString(36); all[id] = [slugNow(), String(v.opts() || '').replace(/[^0-9A-Za-z_-]/g, '').slice(0, 24), mv.join('.'), Math.floor(Date.now() / 1000), r.draw ? 'd' : r.win ? 'w' : 'l', mailNow && mailNow.me ? mailNow.names[mailNow.me === 1 ? 1 : 0] || '친구' : goalNow && goalNow.vs ? RIVALS[goalNow.vs - 1][1] : ''];
      for (const k of Object.keys(all).sort((a, b) => (all[b][3] || 0) - (all[a][3] || 0)).slice(20)) delete all[k];
      localStorage.setItem(PREFIX + 'rep', JSON.stringify(all)); return id;
    } catch (e) { return ''; }
  }
  function repUrl(id) { const x = repGet()[id]; return x ? 'replay.html?g=' + x[0] + '&o=' + encodeURIComponent(x[1]) + '&m=' + x[2] + '&w=' + x[4] + (x[5] ? '&v=' + encodeURIComponent(x[5]) : '') : 'index.html'; }
  // ── 그림자 ── 지난 최고 판의 내가(방이면 친구가) 같이 간다. 서버 없이도 판 내내 견줄 상대가 있다.
  // 큰 수가 좋은 게임: 판의 같은 지점(progress)에서의 점수. 작은 수가 좋은 게임: 같은 시각(또는 같은 수)에서의 진행. live 와 progress 를 함께 부르는 게임에만 있다
  // 적는 꼴: h|l + 끝난 값(36진수) + '.' + 24칸의 늘어난 만큼. stdg:ghost = { 'slug|고르기': [기록, 글, 날] }, 방의 것은 rooms[code].gh = { 이름: [기록, 글] }
  const GN = 24, GHRE = /^[hl][0-9a-z]{1,6}(\.-?[0-9a-z]{0,6}){24}$/, NOGHOST = ['liar-baseball', 'arrow-escape']; // 진행이 곧 쓴 횟수이거나 단계마다 처음으로 돌아가는 게임은 뺀다
  let ghPts = [], ghBad = false, ghNow, ghX = 0, ghY = 0, ghSaid = false, lastProg = null;
  const ghKey = () => slugNow() + '|' + mbKey();
  function ghosts() { try { const o = JSON.parse(localStorage.getItem(PREFIX + 'ghost')); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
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
  // 이 판의 그림자: 방이면 그 방에서 가장 앞선 친구, 아니면 이 고르기의 내 지난 최고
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
  function ghTick() { // live 나 progress 가 바뀔 때마다: 지금 자리를 적고 그림자의 자리를 보인다
    if (!playing || !goalNow || !goalNow.m || liveNow === null || lastProg === null) return;
    const low = goalNow.dir === 'low', x = low ? liveNow : lastProg, y = low ? lastProg * 100 : liveNow, L = ghPts[ghPts.length - 1];
    if (!low && L && x < L[0] - .02) ghBad = true; // 진행이 뒤로 가는 게임(단계마다 처음부터)은 견줄 수 없다
    while (ghPts.length && ghPts[ghPts.length - 1][0] >= x) ghPts.pop(); // 되돌리기로 수가 줄면 그 뒤의 자국을 지운다
    if (x >= 0 && ghPts.length < 4000) ghPts.push([x, y]);
    ghX = x; ghY = y;
    if (ghNow === undefined) { ghNow = ghPick(); if (ghNow && ghNow.who && !ghSaid && HAS_DOM) { ghSaid = true; topNote('👻', ghNow.who + '의 그림자', '같은 판을 할 때의 빠르기로 같이 간다. ▲ 앞섬, ▼ 뒤짐', false, 3600); } }
    if (!HAS_DOM) return;
    const bar = document.querySelector('.topbar'); let m = bar && bar.querySelector('.stdg-gh');
    if (!ghNow || !low || !bar) { if (m) m.remove(); return; }
    if (!m) { m = document.createElement('i'); m.className = 'stdg-gh'; m.setAttribute('aria-hidden', 'true'); bar.appendChild(m); }
    m.style.left = Math.max(0, Math.min(100, ghAt(ghNow.g, x))) + '%';
  }
  // 판 위 줄 끝에 붙는 글: 앞섬 ▲, 뒤짐 ▼
  function ghText() {
    if (!ghNow || ghNow === undefined || !playing || ghPts.length < 2) return null;
    const g = ghNow.g, who = ghNow.who ? ghNow.who + '의 그림자' : '지난 최고의 나', done = g.low && ghX > g.X;
    if (done) return { short: '👻 끝냄', full: ' ' + who + (ghNow.who ? '는' : '는') + ' 이미 끝냈다.' };
    const d = Math.round((ghY - ghAt(g, ghX)) * 10) / 10, u = g.low ? '%' : (goalNow.unit || '점');
    return d === 0 ? { short: '👻 나란히', full: ' ' + who + '와 나란히 간다.' } : { short: '👻 ' + (d > 0 ? '▲' : '▼') + fmt(Math.abs(d)) + (g.low ? '%' : ''), full: ' ' + who + '보다 ' + fmt(Math.abs(d)) + u + ' ' + (d > 0 ? '앞섰다.' : '뒤졌다.') };
  }
  // 판이 끝났을 때: 이 고르기의 그림자가 없거나 그것보다 잘했으면 새로 적는다. 돌려주는 글은 방과 초대 링크에 싣는다
  function ghSave(r) {
    if (!goalNow || !goalNow.m || typeof r.score !== 'number' || ghBad || NOGHOST.includes(slugNow())) return '';
    const low = goalNow.dir === 'low'; if ((low && r.win === false) || goalNow.dir !== r.dir) return '';
    const enc = ghEnc(ghPts, low ? r.score : Math.max(...ghPts.map(p => p[0]), 0), low); if (!enc) return '';
    const all = ghosts(), k = ghKey(), old = all[k];
    if (!Array.isArray(old) || !ghDec(old[1]) || better(r.score, old[0], r.dir)) { delete all[k]; all[k] = [r.score, enc, today()]; const ks = Object.keys(all); for (const x of ks.slice(0, Math.max(0, ks.length - 80))) delete all[x]; try { localStorage.setItem(PREFIX + 'ghost', JSON.stringify(all)); } catch (e) { /* 막힘 */ } }
    return enc;
  }
  // 방에 그림자를 적는다 (이름마다 가장 잘한 것 하나, 셋까지)
  function ghRoom(room, name, score, enc, dir) {
    const gh = Object.assign({}, room && room.gh && typeof room.gh === 'object' ? room.gh : {}); if (!enc || !ghDec(enc) || typeof score !== 'number') return gh;
    if (!Array.isArray(gh[name]) || better(score, gh[name][0], dir)) gh[name] = [score, enc];
    const ks = Object.keys(gh).sort((a, b) => dir === 'low' ? gh[a][0] - gh[b][0] : gh[b][0] - gh[a][0]); for (const k of ks.slice(3)) if (k !== name) delete gh[k];
    return gh;
  }
  // ── 세 판 승부 ── 방 셋을 묶은 것. 판마다 더 잘한 쪽이 1승, 두 판을 먼저 이기면 이긴다. 기록은 방 기록표에서 읽으므로 따로 적지 않는다
  // stdg:series = { 번호: { c: [코드, 코드, 코드], t, by, n: 1(끝을 알림) } } 열둘까지. 링크는 첫 화면 주소에 ?s3=코드.코드.코드&sr=기록표
  function sers() { try { const o = JSON.parse(localStorage.getItem(PREFIX + 'series')); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function serPut(id, o) { const all = sers(); all[id] = Object.assign({}, all[id] || {}, o); const ks = Object.keys(all).sort((a, b) => (all[b].t || 0) - (all[a].t || 0)); for (const k of ks.slice(12)) delete all[k]; try { localStorage.setItem(PREFIX + 'series', JSON.stringify(all)); } catch (e) { /* 막힘 */ } }
  const serId = codes => hashStr(codes.join('.')).toString(36);
  function serMake(codes, by) { codes = (codes || []).map(c => (decodeRoom(c) || {}).code).filter(Boolean); if (codes.length !== 3 || new Set(codes).size !== 3) return null; const id = serId(codes), o = sers()[id]; serPut(id, { c: codes, t: Date.now(), by: by || (o && o.by) || '' }); return id; }
  // 한 승부의 지금: rounds [{ code, slug, rows, dir, unit, mine, win(이긴 이름들) }], table [{ name, w, n(한 판 수), me }], doneMe, next, over(둘 이상이 세 판을 다 했다), winner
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
  // 승부가 가려졌으면 한 번만 점수로 적는다. 돌려주는 것: 이번에 막 가려졌으면 'me' | 'tie' | 이름, 아니면 ''
  function serSettle(id) { const v = serView(id); if (!v || !v.over || v.noted) return ''; serPut(id, { n: 1 }); rankAdd(v.winner === 'me' ? [['세 판 승부', 15], ['승부에서 이김', 15]] : [['세 판 승부', 15]]); return v.winner; }
  function serLink(id, name) {
    const s0 = sers()[id]; if (!s0) return ''; const u = new URL(PUBLIC), me = cleanName(name) || nickNow() || anonName();
    for (const code of s0.c) { const room = roomGet(code), old = room && myName(room); if (!room || !(room.rows || []).some(x => x[0] === old)) continue; const gh = room.gh && typeof room.gh === 'object' ? Object.fromEntries(Object.entries(room.gh).map(([k, x]) => [k === old ? me : k, x])) : {}; roomPut(code, { me, rows: mergeRows([], ownRows(room, me).map(x => [x[0] === old ? me : x[0], x[1]]), room.d || 'high'), gh }); }
    const v = serView(id);
    u.searchParams.set('s3', v.rounds.map(x => x.code.replace('-', '')).join('.'));
    const ppl = {}; v.rounds.forEach((r, i) => r.rows.forEach(x => { const n = x[2] ? me : x[0]; (ppl[n] = ppl[n] || ['', '', ''])[i] = x[1]; }));
    const names = Object.keys(ppl).slice(0, 6); if (names.length) { u.searchParams.set('sr', names.map(n => cleanName(n) + '~' + ppl[n].join('~')).join('*')); u.searchParams.set('sd', v.rounds.map(r => r.dir === 'low' ? 'l' : 'h').join('')); u.searchParams.set('su', v.rounds.map(r => r.unit || '').join('~')); }
    const gh = v.rounds.map(r => { const room = roomGet(r.code) || {}, x = room.gh && room.gh[room.me || me]; return Array.isArray(x) ? x[1] : ''; }); if (gh.some(Boolean)) u.searchParams.set('sg', gh.join('~'));
    u.searchParams.set('by', me); u.searchParams.set('pf', pfOf(me)); return u.toString();
  }
  // 받은 링크: 방 셋의 기록표에 더하고 승부를 적는다
  function serTake(q) {
    const codes = String(q.get('s3') || '').split('.').map(c => (decodeRoom(c) || {}).code).filter(Boolean); if (codes.length !== 3) return null;
    const by = cleanName(q.get('by')), dirs = String(q.get('sd') || ''), us = String(q.get('su') || '').split('~').map(x => x.replace(/[<>&"']/g, '').slice(0, 4)), gh = String(q.get('sg') || '').split('~');
    const ppl = String(q.get('sr') || '').split('*').map(x => x.split('~')).filter(x => x.length === 4 && cleanName(x[0])).slice(0, 6);
    codes.forEach((code, i) => {
      const dir = dirs[i] === 'l' ? 'low' : 'high', room = roomGet(code) || {}, rows = ppl.filter(x => x[i + 1] !== '' && isFinite(+x[i + 1])).map(x => [cleanName(x[0]), +x[i + 1]]); if (!rows.length) return;
      const mineBy = by && by !== nickNow() && by !== anonPeek() ? rows.find(x => x[0] === by) : null, d = room.d || dir;
      roomPut(code, Object.assign({ s: decodeRoom(code).slug, rows: mergeRows(room.rows || [], rows, d), d }, us[i] ? { u: us[i] } : {}, mineBy && gh[i] ? { gh: ghRoom(room, by, mineBy[1], gh[i], d) } : {}));
    });
    return serMake(codes, by);
  }
  // 결과 창의 한 줄: 이 방이 세 판 승부의 하나면 몇 판째인지와 다음 판
  function serRow() {
    const code = cur && cur.kind !== 'free' ? roomCode() : null, id = code && serOf(code), v = id && serView(id); if (!v) return null;
    const won = serSettle(id), me = v.table.find(x => x.me), top = v.table.find(x => !x.me);
    return { id, v, won, text: '🏆 세 판 승부 ' + v.mineN + '/3' + (top && top.n ? ' · 나 ' + me.w + ' : ' + top.w + ' ' + top.name : '') + (won ? won === 'me' ? ' · 이겼다!' : won === 'tie' ? ' · 비겼다' : ' · 졌다' : ''), next: v.next ? (() => { const g = window.STDG_GAMES && window.STDG_GAMES.find(x => x.slug === v.next.slug); return { url: STDG.room.url(v.next.code), title: g ? g.title : '다음 게임' }; })() : null };
  }

  // ── 당번 정하기 ── stdg:pass = { slug, names[], rows[[이름, 기록|null]], dir, unit, t }
  function passGet() { let p = null; try { p = JSON.parse(localStorage.getItem(PREFIX + 'pass')); } catch (e) { /* 깨짐 */ } return p && typeof p === 'object' && typeof p.slug === 'string' && Array.isArray(p.names) && p.names.length >= 2 && Array.isArray(p.rows) && Date.now() - (p.t || 0) < 3 * 3600e3 ? p : null; }
  function passPut(p) { try { if (p) localStorage.setItem(PREFIX + 'pass', JSON.stringify(p)); else localStorage.removeItem(PREFIX + 'pass'); } catch (e) { /* 막힘 */ } }
  { const p = HAS_DOM && Q.get('pass') === '1' ? passGet() : null; if (p && p.slug === pathSlug && p.rows.length < p.names.length) PASS = p; }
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
    setTimeout(() => { if (!(overlayEl && overlayEl.classList.contains('show') && overlayEl.querySelector('.stdg-pass'))) STDG.overlay('끝', r.score === null ? '기록이 없는 판이다.' : '기록 ' + fmt(r.score) + r.unit, [], { result: true }); }, 2600); /* 게임이 결과 창을 늦게 띄우거나 안 띄워도 넘길 수 있게 */
  }
  // 결과 창: 지금까지의 차례표와 넘기는 단추 (게임의 단추는 치운다)
  function passFrame(el) {
    const p = passGet(); if (!p) return;
    const ex = el.querySelector('.stdg-extra'), ctr = el.querySelector('.controls'), foot = el.querySelector('.stdg-foot'), esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const low = p.dir === 'low', u = p.unit || '점', n = p.rows.length, N = p.names.length, done = n >= N, val = x => x[1] === null ? (low ? Infinity : -Infinity) : x[1];
    const order = p.rows.slice().sort((a, b) => low ? val(a) - val(b) : val(b) - val(a)), worst = order.length ? val(order[order.length - 1]) : 0, who = order.filter(x => val(x) === worst).map(x => x[0]);
    const box = document.createElement('div'); box.className = 'stdg-pass';
    let h = '<p class="ph">📱 당번 정하기 · ' + (done ? '모두 끝났다' : n + ' / ' + N + '명') + '</p><ol>';
    order.forEach(x => { const last = done && val(x) === worst; h += '<li' + (last ? ' class="last"' : '') + '><span>' + (order.findIndex(y => val(y) === val(x)) + 1) + '위 ' + esc(x[0]) + (last ? (who.length > 1 ? ' ← 한 판 더' : ' ← 당번') : '') + '</span><b>' + (x[1] === null ? '기록 없음' : fmt(x[1]) + esc(u)) + '</b></li>'; });
    h += '</ol><p class="pw">' + (!done ? '다음은 ' + esc(p.names[n]) + ' 차례다. 폰을 넘긴다. 판은 새로 나온다.' : who.length > 1 ? '꼴찌가 ' + who.length + '명이다: ' + who.map(esc).join(', ') + '. 그 사람들끼리 한 판 더 한다.' : '오늘의 당번은 ' + esc(who[0]) + '.') + ' (' + (low ? '낮을수록' : '높을수록') + ' 좋다)</p>';
    box.innerHTML = h; const old = ex.querySelector('.stdg-pass'); if (old) old.remove(); ex.prepend(box);
    ctr.innerHTML = ''; foot.innerHTML = '';
    const btn = (label, primary, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (primary ? ' primary' : ''); b.textContent = label; b.onclick = fn; ctr.appendChild(b); return b; };
    const again = names => { passPut({ slug: p.slug, names, rows: [], t: Date.now() }); location.reload(); };
    if (!done) btn(p.names[n] + ' 시작', true, () => location.reload());
    else { if (who.length > 1 && who.length < N) btn('꼴찌끼리 한 판 더', true, () => again(who)); btn('모두 한 판 더', !(who.length > 1 && who.length < N), () => again(p.names)); }
    btn('그만하기', false, () => { passPut(null); location.href = '../../index.html'; });
    resultSaved = null;
  }
  const CH = (() => {
    const unit = (Q.get('unit') || Q.get('u') || '').replace(/[<>&"']/g, '').slice(0, 4) || null;
    const dir = Q.get('d') === 'l' ? 'low' : Q.get('d') === 'h' ? 'high' : null;
    const rm = decodeRoom(Q.get('room'));
    if (rm && rm.slug === pathSlug) {
      const local = roomGet(rm.code), d = dir || (local && local.d) || 'high';
      const rows = mergeRows((local && local.rows) || [], parseRows(Q.get('r')), d);
      const gq = String(Q.get('gh') || '').split('~'), gn = cleanName(gq[0]), gr = gn && gn !== nickNow() && gn !== anonPeek() ? rows.find(x => x[0] === gn) : null; // 보낸 사람의 그림자
      if (rows.length || local) roomPut(rm.code, Object.assign({ s: rm.slug, rows, d, u: unit || (local && local.u) || null }, gr && gq[1] ? { gh: ghRoom(local, gn, gr[1], gq[1], d) } : {}));
      return { seed: rm.seed, day: rm.day, mode: rm.mode, room: rm.code, rows, dir: d, unit: unit || (local && local.u) || null, target: null, by: '' };
    }
    const day = /^\d{4}-\d{2}-\d{2}$/.test(Q.get('day') || '') ? Q.get('day') : null;
    const raw = Q.get('seed'), seed = raw === null ? null : (/^\d+$/.test(raw) ? (Number(raw) >>> 0) : hashStr(raw));
    const t = Q.get('target'), target = t !== null && t !== '' && isFinite(+t) ? +t : null;
    const by = cleanName(Q.get('by'));
    const mode = (Q.get('mode') || '').replace(/[^\w.-]/g, '').slice(0, 20) || null;
    return seed !== null || day ? { seed, target, by, day, mode, unit, dir, room: null, rows: [] } : null;
  })();
  // '결과 공유'로 받은 주소: 보낸 기록(vt)과 그 단계·고르기 이름(vk). 같은 잣대의 판에서 넘을 상대가 된다. 이름은 싣지 않는다
  const shKey = k => String(k).replace(/[^0-9A-Za-z가-힣_.:-]/g, '').slice(0, 24) || '_';
  const SH = (() => {
    const t = Q.get('vt'); if (CH || !pathSlug || t === null) return null;
    const vs = /^v[123]$/.test(t) ? +t[1] : 0, v = !vs && t.trim() !== '' && isFinite(+t) && Math.abs(+t) < 1e9 ? +t : null; if (!vs && v === null) return null;
    return { vs, v, key: shKey(Q.get('vk') || '_'), dir: Q.get('vd') === 'l' ? 'low' : 'high', unit: (Q.get('u') || '').replace(/[<>&"']/g, '').slice(0, 4) };
  })();
  const shOn = (key, dir) => !!SH && SH.v !== null && SH.key === shKey(key) && (!dir || SH.dir === dir);
  function shareRec() { // 결과 공유 주소에 실을 것: 기록을 재는 게임은 기록, 컴퓨터와 두는 게임은 이긴 맞수
    const r = lastResult; if (!r || r.guest) return {};
    if (typeof r.score === 'number' && !(r.dir === 'low' && r.win === false)) return { vt: r.score, vk: r.key === '_' ? null : shKey(r.key), vd: r.dir === 'low' ? 'l' : null, u: r.unit === '점' ? null : r.unit };
    return r.win && r.rival && r.rival.vs ? { vt: 'v' + r.rival.vs } : {};
  }
  if (HAS_DOM && SH) setTimeout(() => {
    if (SH.vs) { const R = RIVALS[SH.vs - 1]; topNote('👤', '친구가 ' + R[0] + ' ' + eul(R[1]) + ' 이겼다', '나도 이겨 본다.', false, 5200); return; }
    const same = goalNow === null || shOn(mbKey()); topNote('👤', '친구의 기록 ' + fmt(SH.v) + (SH.unit || '점'), same ? '이 기록을 넘어 본다.' : '다른 단계나 어려움에서 낸 기록이다. 그 판을 열면 맨 위에 나온다.', false, 5200);
  }, 900);
  // 링크에 실려 온 보낸 사람의 이름과 랭크 점수: 친구 칸에 적고 주소에서는 뗀다. 내 링크를 내가 연 것이면 넘어간다
  if (HAS_DOM && Q.get('pf') !== null) {
    const v = String(Q.get('pf')).split('~'), n = cleanName(v[0]), p = Math.floor(+v[1]), wp = Math.floor(+v[2]), wk = /^\d{4}-\d\d-\d\d$/.test(v[3] || '') ? v[3] : '';
    try { const u = new URL(location.href); u.searchParams.delete('pf'); history.replaceState(null, '', u.toString()); } catch (e) { /* 막힘 */ }
    if (n && n !== '나' && isFinite(p) && p >= 0 && p < 1e7 && n !== nickNow() && n !== anonPeek()) {
      friendPut(n, o => { o.p = p; o.pt = Date.now(); if (wk && isFinite(wp) && wp >= 0 && wp <= p) { o.wp = wp; o.wk = wk; } delete o.x; if (pathSlug) o.g = pathSlug; });
      const lv = levelOf(p); setTimeout(() => topNote(lv.icon, '보낸 사람: ' + n, '랭크 ' + lv.label + '. 친구 칸에 적었다.', false, 3200), 900);
    }
  }
  let curMode = null, cur = null, firstRound = true, lastFinish = 0, lastResult = null, lastCur = null, lastBestAt = 0, recBestAt = 0, startAt = 0;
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
    if (window.MutationObserver) { let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; dress(overlayEl); }); }).observe(overlayEl, { childList: true, subtree: true, characterData: true }); }
    // 판을 끝낸 손가락의 누름이 막 뜬 창의 단추에 떨어지지 않게: 창이 뜨기 전에 시작한 누름의 click 은 받지 않는다 (새로 누르면 받는다)
    overlayEl.addEventListener('click', e => { if (e.detail > 0 && downAt <= shownAt && performance.now() - shownAt < 1500) { e.preventDefault(); e.stopPropagation(); } }, true);
    // Esc 는 닫기, Tab 은 대화상자 안에서만 돈다
    overlayEl.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); const f = onEsc; STDG.hideOverlay(); if (f) f(); return; }
      if (e.key !== 'Tab') return;
      const all = [...overlayEl.querySelectorAll('button, a[href], input, textarea, select, summary, [tabindex]:not([tabindex="-1"])')].filter(x => !x.disabled && x.offsetParent !== null);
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
  // ── 여정 ── 지금 장: { v, n(몇째 장, 0부터), id, t(곳 이름), rv(승부의 맞수 1~3), card[그림, 이름], day(연 날), asks[{ s, g(게임 이름), i, w(부탁한 사람), q(부탁), d(끝냄) }], tries, done(마친 날), cards[얻은 엽서] }
  const jong = t => { const c = String(t).charCodeAt(String(t).length - 1) - 0xAC00; return c >= 0 && c <= 11171 && c % 28 !== 0; }, eul = t => t + (jong(t) ? '을' : '를');
  function jrGet() {
    let j = null; try { j = JSON.parse(localStorage.getItem(PREFIX + 'journey')); } catch (e) { /* 깨짐 */ }
    if (!j || typeof j !== 'object' || !Array.isArray(j.asks) || typeof j.n !== 'number') return null;
    j.asks = j.asks.filter(a => a && typeof a.s === 'string'); j.cards = Array.isArray(j.cards) ? j.cards.filter(x => typeof x === 'string') : []; j.rv = j.rv === 2 || j.rv === 3 ? j.rv : 1; j.card = Array.isArray(j.card) ? j.card : ['🏮', '등불'];
    return j;
  }
  function jrPut(j) { try { localStorage.setItem(PREFIX + 'journey', JSON.stringify(j)); } catch (e) { /* 막힘 */ } }
  const jrLeft = j => j.asks.filter(a => !a.d).length;
  // 판이 끝났을 때: 의뢰 게임이면 의뢰를 끝내고, 의뢰를 다 한 뒤의 판은 승부다. 랭크 점수 줄을 돌려주고, 결과 창에 쓸 것은 r.jr 에 적는다
  function journeyTick(r) {
    const j = jrGet(); if (!j || j.done) return [];
    const a = j.asks.find(x => x.s === slugNow()), dayNow = cur && cur.kind === 'day' && CH && (CH.day === today() || CH.day === r.onDay); if (!a && !(dayNow && !jrLeft(j))) return []; // 의뢰를 다 하면 승부는 의뢰 게임이나 오늘의 게임 아무거나로 된다
    const out = [];
    if (a && !a.d) { a.d = 1; out.push(['의뢰', 10]); r.jr = { k: 'ask', i: a.i, w: a.w, n: j.asks.length - jrLeft(j), of: j.asks.length, fin: !jrLeft(j), rv: j.rv }; }
    else if (!jrLeft(j)) {
      j.tries = (j.tries | 0) + 1;
      const beat = !!(r.rival && r.rival.n >= j.rv), how = beat ? 'rival' : r.best ? 'best' : j.tries >= 3 ? 'grit' : '';
      if (how) {
        j.done = today(); if (!j.cards.includes(j.id)) j.cards.push(j.id); out.push(['장 마침', 30]);
        const o = openGet(); let key = false; if (!o.all && o.keys < 3) { o.keys++; openPut(o); key = true; }
        r.jr = { k: 'done', t: j.t, card: j.card, how, rv: j.rv, key, n: j.n + 1 };
      } else r.jr = { k: 'try', left: 3 - j.tries, rv: j.rv };
    } else return [];
    jrPut(j); return out;
  }
  // 결과 창의 여정 줄
  function jrStrip(r) {
    const x = r && r.jr; if (!x) return null;
    const el = document.createElement('span'), R = RIVALS[(x.rv || 1) - 1]; el.className = 'stdg-jr';
    if (x.k === 'ask') { el.classList.add('new'); el.textContent = '🏮 의뢰 ' + x.n + '/' + x.of + ' · ' + x.i + ' ' + x.w + '의 부탁을 들어줬다' + (x.fin ? ' · 이제 승부다: 한 판 더 해서 ' + R[0] + ' ' + eul(R[1]) + ' 넘거나 새 최고를 쓴다' : ''); }
    else if (x.k === 'try') el.textContent = '🏮 승부는 아직이다 · ' + R[0] + ' ' + eul(R[1]) + ' 넘거나 새 최고를 쓴다 (' + x.left + '판 더 버티면 길을 내준다)';
    else {
      el.classList.add('new');
      el.append('🏮 ' + (x.how === 'rival' ? R[0] + ' ' + eul(R[1]) + ' 넘었다. ' : x.how === 'best' ? '새 최고를 썼다. ' : '세 판을 버텼다. ') + '\'' + x.t + '\'' + (jong(x.t) ? '을' : '를') + ' 마쳤다 · 엽서 ' + x.card[0] + (x.key ? ' · 🔑 열쇠 하나' : '') + ' ');
      const a = document.createElement('a'); a.href = '../../index.html#journey'; a.textContent = '여정 보기 ›'; el.append(a);
    }
    return el;
  }
  // 게임을 열었을 때: 이 게임이 지금 의뢰면 누가 왜 부탁했는지 한 번 알린다 (하루 한 번, 방·도전장 판에서는 끼어들지 않는다)
  function jrNote() {
    if (PASS) { const p = PASS, n = p.rows.length; topNote('📱', p.names[n] + ' 차례', '당번 정하기 ' + (n + 1) + '/' + p.names.length + ' · 이 판은 내 기록에 넣지 않는다', false, 3600); return; }
    if (!HAS_DOM || !pathSlug || (cur && cur.kind !== 'free' && !(cur.kind === 'day' && CH && CH.day === today())) || mailNow || SH || !funStats().fin) return; /* 처음 온 사람의 첫 판에는 끼어들지 않는다 */
    const j = jrGet(); if (!j || j.done) return; const a = j.asks.find(x => x.s === pathSlug); if (!a && !(cur && cur.kind === 'day' && !jrLeft(j))) return; const T = today();
    if (a && !a.d) { if (a.nt === T) return; a.nt = T; jrPut(j); topNote(a.i, a.w + '의 부탁', a.q, false, 4200); }
    else if (!jrLeft(j) && j.fn !== T) { j.fn = T; jrPut(j); const R = RIVALS[j.rv - 1]; topNote('🏮', '승부', '맞수 ' + R[0] + ' ' + eul(R[1]) + ' 넘거나 내 최고를 새로 쓰면 \'' + j.t + '\' 장이 끝난다.', false, 4800); }
  }
  // ── 맞수 ── 게임마다 넘을 기록 셋. 이름은 쉬운 것부터 거북, 토끼, 여우. 처음 넘을 때 랭크 점수를 준다
  const RIVALS = [['🐢', '거북', 10], ['🐇', '토끼', 15], ['🦊', '여우', 25]];
  let goalNow = null, liveNow = null, livePassed = {}, liveHold = 0;
  function goalSet(marks, opt) {
    opt = opt || {}; liveNow = null; livePassed = {}; liveHold = 0; goalNow = null;
    if (Array.isArray(marks) && marks.length === 3 && marks.every(x => typeof x === 'number' && isFinite(x))) {
      const dir = opt.dir === 'low' || opt.dir === 'high' ? opt.dir : marks[0] > marks[2] ? 'low' : 'high';
      const ok = dir === 'low' ? marks[0] > marks[1] && marks[1] > marks[2] : marks[0] < marks[1] && marks[1] < marks[2];
      if (ok) goalNow = { m: marks.slice(), dir, unit: opt.unit ? String(opt.unit) : null, vs: 0, key: opt.key === undefined || opt.key === null ? null : String(opt.key) };
    } else if (opt.vs === 1 || opt.vs === 2 || opt.vs === 3) goalNow = { m: null, dir: 'high', unit: null, vs: opt.vs, key: null };
    if (HAS_DOM) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner(); }
  }
  // 기록을 따로 세는 이름: goal 의 key (단계 같은 것), 없으면 setMode 의 고르기, 그것도 없으면 '_'. d.mb[이름] = [내 최고, 방향, 넘은 맞수 수]
  const mbKey = () => goalNow && goalNow.key !== null ? goalNow.key : curMode === null ? '_' : curMode;
  const mbOf = d => { const o = d && d.mb && d.mb[mbKey()]; return Array.isArray(o) ? o : null; };
  const rivalN = (g, v) => !g || !g.m || typeof v !== 'number' ? 0 : g.m.filter(x => g.dir === 'low' ? v <= x : v >= x).length;
  // 이 판에서 넘을 상대들 (쉬운 것부터): 맞수 셋, 방이면 방 사람들, 도전장이면 그 친구, 혼자면 내 최고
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
  // 판 위 줄에 쓸 글: 값이 없으면 다음 맞수, 값이 있으면 다음에 넘을 상대와 차이. 없으면 null
  function chase(on) {
    const g = goalNow, v = liveNow, gap = (a, b) => fmt(Math.round(Math.abs(a - b) * 100) / 100);
    if (g && g.vs) { const R = RIVALS[g.vs - 1], won = slug && (get().rv | 0) >= g.vs; return { short: '상대 ' + R[0] + ' ' + R[1] + (won ? ' ✓' : ''), full: '컴퓨터 맞수 ' + R[1] + (g.vs === 1 ? '과' : '와') + ' 둔다. ' + (won ? '이미 이겨 본 맞수다.' : '이기면 이 맞수를 넘는다.') }; }
    if (!g && v === null) return null;
    const T = targets(on), L = T.list, u = T.u, low = T.dir === 'low', lab = x => x.ic + ' ' + x.name + ' ' + fmt(x.v) + u;
    if (!L.length) return null;
    if (v === null) {
      const mb0 = slug ? mbOf(get()) : null, rv = Math.min(3, mb0 ? mb0[2] | 0 : mbKey() === '_' && slug ? get().rv | 0 : 0), me = L.find(x => x.k === 'me'), tail = me ? ' · 최고 ' + fmt(me.v) + u : '', mine = me ? ' 내 최고 기록 ' + fmt(me.v) + u + '.' : '';
      const sh = L.find(y => y.k === 'sh'); if (sh && !(me && (low ? me.v < sh.v : me.v > sh.v))) return { short: '👤 친구 ' + fmt(sh.v) + u + tail, full: '친구의 기록 ' + fmt(sh.v) + u + '. 넘어 본다.' + mine };
      if (rv >= 3) return { short: '맞수 셋 넘음' + tail, full: '이 판의 맞수 셋을 모두 넘었다.' + mine };
      const x = L.find(y => y.k === 'r' + rv);
      return { short: lab(x) + tail, full: '다음 맞수 ' + x.name + ': ' + fmt(x.v) + u + (low ? ' 안에 끝내면' : ' 이상이면') + ' 넘는다.' + mine };
    }
    if (!low) {
      const nx = L.find(x => x.v > v);
      if (!nx) return { short: (L.some(x => x.k === 'me') ? '★ 새 최고 가는 중' : '모두 넘었다') + ' · ' + fmt(v) + u, full: '넘을 기록을 모두 넘었다. 지금 ' + fmt(v) + u + '.' };
      return { short: lab(nx) + (v > 0 ? '까지 ' + gap(nx.v, v) + u : ''), full: '다음 상대 ' + nx.name + ' ' + fmt(nx.v) + u + '까지 ' + gap(nx.v, v) + u + ' 남았다.' };
    }
    const alive = L.filter(x => x.v >= v), nx = alive[alive.length - 1]; // 아직 잡을 수 있는 것 가운데 가장 어려운 것
    if (!nx) return { short: '맞수는 지나갔다 · 끝까지 간다', full: '넘을 기록은 모두 지나갔다. 끝까지 풀면 기록은 남는다.' };
    return { short: lab(nx) + ' · 남은 ' + gap(nx.v, v) + u, full: nx.name + ' ' + fmt(nx.v) + u + '까지 ' + gap(nx.v, v) + u + ' 남았다.' };
  }
  function liveSet(v) {
    if (typeof v !== 'number' || !isFinite(v)) { if (liveNow !== null) { liveNow = null; liveHold = 0; if (HAS_DOM) banner(); } return; }
    if (v === liveNow) return;
    const first = liveNow === null; liveNow = v; ghTick(); if (!HAS_DOM) return;
    const on = !!(cur && cur.kind !== 'free'), T = targets(on);
    let hit = null;
    if (T.dir !== 'low') for (const x of T.list) if ((x.k[0] === 'r' ? v >= x.v : v > x.v) && !livePassed[x.k]) { livePassed[x.k] = 1; hit = x; } // 넘는 순간 (여럿이면 가장 어려운 것)
    if (first) hit = null; /* 판의 첫 값은 바탕이다. 이어 하는 판에서 이미 넘어 있던 맞수를 다시 알리지 않는다 */
    banner();
    if (hit) {
      const r = document.querySelector('.stdg-vs');
      if (r) { const t = hit.ic + ' ' + hit.name + ' 넘음!'; r.classList.remove('two'); r.textContent = t; r.title = t; r.setAttribute('aria-label', t); anim(r, 'stdg-flash'); liveHold = Date.now() + 1400; setTimeout(() => { if (Date.now() >= liveHold) banner(); }, 1450); }
      sfx('ok'); buzz('ok'); say((hit.k === 'me' ? '내 최고 기록을' : hit.k[0] === 'r' ? '맞수 ' + hit.name + (hit.k === 'r0' ? '을' : '를') : hit.name + '의 기록을') + ' 넘었다. 지금 ' + fmt(v) + T.u + '.');
    }
  }
  function progSet(x) {
    if (!HAS_DOM) return; const bar = document.querySelector('.topbar'); if (!bar) return;
    let p = bar.querySelector('.stdg-prog');
    if (x === null || x === undefined || !isFinite(x)) { if (p) p.remove(); return; }
    if (!p) { p = document.createElement('i'); p.className = 'stdg-prog'; p.setAttribute('aria-hidden', 'true'); bar.appendChild(p); }
    p.style.width = Math.round(Math.max(0, Math.min(1, x)) * 1000) / 10 + '%';
    const x2 = Math.max(0, Math.min(1, x)); if (x2 !== lastProg) { lastProg = x2; ghTick(); if (ghNow && liveNow !== null) banner(); } // 그림자와 견준 글을 새로 쓴다
  }
  // 결과 창의 맞수 줄: 이번 판에 넘은 것은 ✓, 다음 것은 남은 차이
  function rivalStrip(r) {
    const rv = r && r.rival, clean = r && r.clean ? '힌트 없이 ✓' : '';
    if (!rv || (rv.vs && !r.win)) { if (!clean) return null; const e = document.createElement('span'); e.className = 'stdg-rv'; e.textContent = '힌트 없이 풀었다 ✓'; return e; }
    const el = document.createElement('span'); el.className = 'stdg-rv'; if (rv.fresh.length) el.classList.add('new');
    const done = () => { if (clean) el.append(' · ' + clean); return el; };
    if (rv.vs) { const R = RIVALS[rv.vs - 1]; el.textContent = '맞수 ' + R[0] + ' ' + R[1] + (rv.vs === 1 ? '을' : '를') + ' 이겼다' + (rv.fresh.length ? ' (처음)' : ''); return done(); }
    const u = rv.u || r.unit || '', low = rv.dir === 'low', n = rv.n; /* 단위는 맞수를 정할 때 준 것 (진 판은 finish 에 단위가 없을 수 있다) */
    if (n >= 3) { el.textContent = '맞수 셋을 모두 넘었다 🐢🐇🦊'; return done(); }
    el.append('맞수 ');
    for (let i = 0; i < n; i++) { const c = document.createElement('b'); c.textContent = RIVALS[i][0] + '✓ '; if (rv.fresh.includes(i)) c.className = 'new'; el.appendChild(c); }
    const nx = rv.m[n], has = typeof r.score === 'number' && r.dir === rv.dir && !(low && r.win === false);
    el.append(RIVALS[n][0] + ' ' + RIVALS[n][1] + ' ' + fmt(nx) + u + (has ? (low ? '보다 ' : '까지 ') + fmt(Math.round(Math.abs(nx - r.score) * 100) / 100) + u + (low ? ' 늦었다' : '') : low ? ' 안에' : ' 넘기'));
    return done();
  }
  // 대결 중이면 맨 위 제목 아래에 대결 내용을 짧게 한 줄 둔다. 규칙 줄은 그대로 두고, 판 높이도 늘지 않는다
  function banner() {
    if (!HAS_DOM) return;
    if (mailNow) { mailBanner(); return; } // 한 수씩 두는 판은 그 줄을 쓴다
    if (PASS) { // 당번 정하기: 누구 차례인지
      const bar0 = document.querySelector('.topbar'); let e = document.querySelector('.stdg-vs');
      if (!e) { e = document.createElement('p'); e.className = 'rule stdg-vs'; e.setAttribute('aria-live', 'polite'); if (bar0) bar0.appendChild(e); else return; }
      if (bar0) bar0.classList.add('stdg-hasvs');
      const p = passGet() || PASS, n = p.rows.length, N = p.names.length, t = passDone || n >= N ? '📱 당번 정하기 · ' + n + '/' + N + '명 끝' : '📱 당번 정하기 · ' + p.names[n] + ' 차례 (' + (n + 1) + '/' + N + ')';
      e.textContent = t; e.title = t + '. 이 판은 내 기록에 넣지 않는다.'; e.setAttribute('aria-label', e.title); return;
    }
    const bar = document.querySelector('.topbar'), rule = document.querySelector('.rule:not(.stdg-vs)');
    const on = cur && cur.kind !== 'free', ch = chase(on);
    let r = document.querySelector('.stdg-vs');
    const d0 = !on && slug ? get() : null, mine = d0 && typeof d0.fbest === 'number' && !(d0.fbest === 0 && d0.fdir !== 'low') && d0.unit ? fmt(d0.fbest) + d0.unit : '';
    const ms = d0 && (d0.finishes > 0 || mine) ? starOf(gxOf(d0)) : null; // 이 게임의 숙련 (끝낸 판이 있을 때)
    if (bar) bar.classList.toggle('stdg-hasvs', !!(on || mine || ms || ch));
    if (!on && !mine && !ms && !ch) { if (r) r.remove(); return; }
    if (!r) {
      r = document.createElement('p'); r.className = 'rule stdg-vs'; r.setAttribute('aria-live', 'polite');
      if (bar) bar.appendChild(r); else if (rule) rule.before(r); else return;
    }
    // 그림자 글(tail)은 좁아도 잘리지 않는다: 앞 글이 먼저 줄어든다
    const say = (short, full, tail) => { r.textContent = short; r.classList.toggle('two', !!tail); if (tail) { const a = document.createElement('span'), z = document.createElement('span'); a.textContent = short; z.textContent = tail; r.textContent = ''; r.append(a, z); } r.title = full; r.setAttribute('aria-label', full); };
    r.setAttribute('aria-live', liveNow === null ? 'polite' : 'off'); /* 판 도중 값은 자주 바뀌므로 읽어 주지 않는다 (넘는 순간만 따로 알린다) */
    if (ch && (!on || liveNow !== null)) { if (Date.now() >= liveHold) { const g = liveNow !== null ? ghText() : null; say(g ? ch.short.replace('내 최고', '최고') : ch.short, ch.full + (g ? g.full : ''), g ? ' ' + g.short : ''); } return; }
    if (!on) { say((mine ? '내 최고 ' + mine + ' · ' : '숙련 ') + ms.text, (mine ? '내 최고 기록 ' + mine + '. ' + (d0.fdir === 'low' ? '낮을수록' : '높을수록') + ' 좋다. ' : '') + '숙련 다섯 가운데 ' + ms.n + '.'); return; }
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
    if (SH && (!cur || cur.kind === 'free') && typeof r.score === 'number' && r.win !== false && shOn(r.key, r.dir)) { const u = r.unit || '', win = r.dir === 'low' ? r.score < SH.v : r.score > SH.v; return '\n친구 ' + fmt(SH.v) + u + ' → 나 ' + fmt(r.score) + u + ' · ' + (r.score === SH.v ? '비겼다!' : win ? '이겼다!' : '아직 친구가 앞선다'); }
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
    const add = (label, fn, k) => { const b = document.createElement('button'); b.className = 'btn stdg-share'; b.dataset.k = k; b.textContent = label; b.onclick = fn; box.appendChild(b); };
    if (cur && r && r.score !== undefined && r.score !== null) {
      add(cur.kind === 'free' ? '친구 부르기' : roomCode() ? '기록표 보내기' : '도전장 보내기', () => STDG.sendChallenge(), 'send');
      add('같은 판 다시', () => { location.href = sameBoardUrl(); }, 'again');
    } else if (!(mailNow && mailNow.me)) { // 링크로 한 수씩 두는 판은 게임이 '결과 보내기'를 붙인다. 같은 일을 하는 단추를 둘 두지 않는다
      if (r && r.rep) add('복기', () => { location.href = '../../' + repUrl(r.rep); }, 'rep');
      add('결과 공유', () => STDG.share(el.querySelector('h2').textContent + (p.textContent ? '\n' + p.textContent : '') + (r && r.secs ? '\n⏱ ' + timeTxt(r.secs) : '')), 'share');
    }
  }
  // 결과 화면 공통 줄: 기록, 최고와 그 방향, 끝낸 판 수. 돌려주는 것: { badge(★ 새 최고 / ★ 첫 기록), text }
  // 새 최고: 지난 최고를 보인다 (같은 수를 두 번 쓰지 않는다). 그 밖에는 최고와 함께 이번 주 최고, 내 기록 몇 위(다섯 안)
  function recordLine(pText) {
    const r = lastResult; if (!r) return null;
    const d = get(), u = r.unit || '', parts = [], hint = (r.dir === 'low' ? '낮을수록' : '높을수록') + ' 좋다';
    let badge = '';
    if (r.score !== null && r.score !== undefined) {
      const S = fmt(r.score) + u, said = pText.includes(fmt(r.score));
      if (r.hit && !pText.includes('최고')) {
        badge = r.best ? '★ 새 최고' : '★ 첫 기록';
        if (!r.best) parts.push(S + ' (' + hint + ')');
        else { if (!said) parts.push(S); parts.push(typeof r.prev === 'number' ? '지난 최고 ' + fmt(r.prev) + u + ' (' + hint + ')' : hint); }
      } else {
        if (!said) parts.push('이번 ' + S);
        const has = typeof d.fbest === 'number' && d.fdir === r.dir && !(d.fbest === 0 && r.dir !== 'low'), tie = has && !r.hit && d.fbest === r.score && d.finishes > 1;
        if (has) parts.push(tie ? '최고와 같다 (' + hint + ')' : '최고 ' + fmt(d.fbest) + u + ' (' + hint + ')');
        const gap = has && !tie ? Math.round(Math.abs(r.score - d.fbest) * 100) / 100 : 0, near = gap > 0 && gap <= Math.max(1, Math.abs(d.fbest) * .1); // 아깝게 못 미친 판 (최고의 열에 하나 안쪽)
        if (!r.hit && !tie) { if (r.wbest) parts.push('이번 주 최고'); else if (near) parts.push('최고까지 ' + fmt(gap) + u); else if (r.place >= 2 && r.place <= 5 && r.of >= 3) parts.push('내 기록 ' + r.place + '위'); }
      }
    }
    return { badge, text: parts.join(' · '), ms: r.star || null, rv: rivalStrip(r), jr: jrStrip(r) }; // ms: 이 게임의 숙련 { was, now, s }
  }
  function resultFrame(el, said, noRec) {
    const ex = el.querySelector('.stdg-extra'), foot = el.querySelector('.stdg-foot');
    const line = noRec ? null : recordLine(said !== undefined ? said : el.querySelector('h2').textContent + ' ' + el.querySelector('p').textContent);
    // 랭크 줄: 지금 단계, 다음 걸음까지의 막대, 이번 판에 받은 점수 (까닭은 눌러 두면 뜨는 글과 화면 읽기에)
    const rk = lastResult && lastResult.rank;
    if (rk && rk.n && setGet().rank !== 0) {
      const row = document.createElement('div'), why = rk.parts.map(x => x[0] + ' ' + x[1]).join(' · '); row.className = 'stdg-rank' + (rk.up ? ' up' : ''); row.title = why;
      row.innerHTML = '<span class="rk"></span><span class="bar" aria-hidden="true"><i></i></span><span class="pt"></span><span class="stdg-sr"></span>';
      row.querySelector('.rk').textContent = (rk.up ? '⬆ ' : '') + rk.now.icon + ' ' + rk.now.label;
      row.querySelector('.pt').textContent = '+' + rk.n + '점' + (rk.medal >= 0 ? ' ' + MEDALS[rk.medal][0] : '');
      row.querySelector('.stdg-sr').textContent = ' (' + why + (rk.now.to ? '. 다음 걸음까지 ' + rk.now.left + '점' : '') + (rk.medal >= 0 ? '. 이번 주 ' + MEDALS[rk.medal][1] : '') + ')';
      const bar = row.querySelector('i'), from = rk.up ? 0 : Math.max(0, Math.round((rk.p - rk.n - rk.now.from) / (rk.now.to ? rk.now.to - rk.now.from : 1) * 100));
      bar.style.width = (lessMotion() ? rk.now.pct : from) + '%'; if (!lessMotion()) setTimeout(() => { bar.style.width = rk.now.pct + '%'; }, 350);
      ex.prepend(row);
    }
    if (line && (line.text || line.ms || line.rv || line.jr)) {
      const div = document.createElement('div'); div.className = 'stdg-rec';
      if (line.badge) { const b = document.createElement('span'); b.className = 'stdg-newbest'; b.textContent = line.badge; div.append(b, ' ' + line.text); } else div.textContent = line.text;
      if (line.ms) { // 숙련 다섯 칸 (칸이 늘면 ⬆)
        const up = line.ms.now > line.ms.was, m = document.createElement('span'); m.className = 'stdg-ms' + (up ? ' up' : '');
        m.innerHTML = '<span aria-hidden="true"></span><span class="stdg-sr"></span>';
        m.firstChild.textContent = (line.text ? ' · ' : '') + '숙련 ' + line.ms.s.text + (up ? ' ⬆' : ''); m.lastChild.textContent = ' 숙련 다섯 가운데 ' + line.ms.now + (up ? ', 한 칸 늘었다' : '') + '.';
        div.append(m);
      }
      if (line.rv) div.append(line.rv); /* 맞수 줄 */
      if (line.jr) div.append(line.jr); /* 여정 줄 */
      ex.prepend(div);
    }
    if (!/\/games\/[^/]+\//.test(location.pathname)) return;
    const o = openGet(), me = slugNow(), now = Date.now();
    let h = '';
    // 오늘의 게임을 하는 중이면: 오늘 몇 판 끝냈는지와 다음 판 (첫 화면이 적어 둔 오늘의 세 판으로)
    let nextToday = false;
    const crossed = !!(cur && cur.kind === 'day' && CH && lastResult && CH.day === lastResult.onDay && CH.day !== today()); // 자정을 넘겨 끝낸 그날의 판
    if (crossed) h += '<div class="stdg-row"><span class="stdg-today">' + (lastResult.stars ? '<b class="stdg-st" aria-label="그날의 별 ' + lastResult.stars + '개">' + '★'.repeat(lastResult.stars) + '☆'.repeat(3 - lastResult.stars) + '</b> ' : '') + '자정 전에 시작해 ' + mdTxt(CH.day) + ' 판으로 적었다. 이제 새 세 판이 나와 있다.</span></div>';
    if (cur && cur.kind === 'day' && CH && CH.day === today()) {
      let t = null; try { t = JSON.parse(localStorage.getItem('stdg-today')); } catch (e) { /* 막힘 */ }
      if (t && t.day === today() && t.g && t.g.some(x => x[0] === me)) {
        const doneN = t.g.filter(x => { const v = load(x[0]); return v && v.daily && v.daily[t.day] !== undefined; }).length;
        const next = t.g.find(x => { const v = load(x[0]); return !(v && v.daily && v.daily[t.day] !== undefined); });
        const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
        const gift = !next && !openGet().all && STDG.open.gift.left().length > 0;
        // 한 줄에: 왼쪽 진행, 오른쪽 다음 판 단추 (결과 창이 한 화면에 들도록)
        const sn = lastResult && lastResult.stars, st3 = sn ? '<b class="stdg-st" aria-label="오늘의 별 ' + sn + '개">' + '★'.repeat(sn) + '☆'.repeat(3 - sn) + '</b> ' : ''; // 오늘의 별
        h += '<div class="stdg-row"><span class="stdg-today">' + st3 + (doneN >= t.g.length ? mdTxt(t.day) + ' 오늘의 게임 ' + doneN + '/' + t.g.length + ' 모두 끝냈다.' + (gift ? ' 선물 상자가 왔다.' : ' 내일 새 세 판이 나온다.') : mdTxt(t.day) + ' 오늘의 게임 ' + doneN + '/' + t.g.length + '판 끝') + '</span>'
          + (next ? '<a class="btn primary stdg-next" href="../../' + esc(next[2]) + '">다음 판: ' + esc(next[1]) + '</a>' : gift ? '<a class="btn primary stdg-next" href="../../index.html">🎁 열러 가기</a>' : '') + '</div>'; // 셋째 판 뒤에는 첫 화면의 '오늘은 여기까지'로
        if (next || gift) nextToday = true;
      }
    }
    let inSer = false;
    { const sr = serRow(), e2 = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); /* 세 판 승부의 한 판이면 몇 판째인지와 다음 판 */
      if (sr) inSer = true;
      if (sr && nextToday) h += '<a class="stdg-ser" href="../../index.html#series=' + sr.id + '">' + e2(sr.text) + ' ›</a>';
      else if (sr) { h += '<div class="stdg-row stdg-ser"><span class="stdg-today">' + e2(sr.text) + '</span>' + (sr.next ? '<a class="btn primary stdg-next" href="../../' + e2(sr.next.url) + '">다음 판: ' + e2(sr.next.title) + '</a>' : '<a class="btn stdg-next" href="../../index.html#series=' + sr.id + '">승부 보기</a>') + '</div>'; if (sr.next) nextToday = true; }
      if (sr && sr.won === 'me') setTimeout(() => { party(120); sfx('best'); }, 700); }
    const keyRow = t => '<div class="stdg-row"><span class="stdg-key">' + t + '</span><a class="btn primary stdg-pick" href="../../index.html#pick">새 게임 열기</a></div>';
    if (now - newKeyAt < 10000) h += keyRow('🔑 열쇠를 하나 얻었다 (' + o.keys + '개)');
    else if (now - keyFullAt < 10000) h += keyRow('🔑 열쇠가 이미 셋이라 더 받지 못했다. 먼저 하나를 쓴다');
    // 첫 화면에는 고르기 단추가 없다. 쓰지 않은 열쇠가 있으면 결과 화면에서 쓰게 한다
    else if (!o.all && o.keys > 0) h += keyRow('🔑 쓰지 않은 열쇠가 ' + o.keys + '개 있다');
    // 취향 묻기: 아직 답하지 않은 게임에서 한 번만 묻는다 (새 소식이 없는 판에. resultFold). 그 전에는 '더 보기' 안에 있다. 답은 새 게임 후보를 고를 때 쓴다
    const d = load(me) || {};
    if (!inSer && !o.all && o.like[me] === undefined && (d.finishes || 0) >= 1 && !d.lkq) h += '<div class="stdg-like" role="group" aria-label="이 게임이 취향에 맞는지. 새 게임 후보를 고를 때 쓴다"><p>취향에 맞나?</p><button class="btn" type="button" data-v="1">👍 맞다</button><button class="btn" type="button" data-v="-1">👎 안 맞다</button></div>';
    if (!nextToday && el.querySelector('.controls .btn.primary')) h = h.replace(/btn primary stdg-pick/g, 'btn stdg-pick'); /* 파란 단추는 한 창에 하나 */
    if (nextToday) { h = h.replace(/btn primary stdg-pick/g, 'btn stdg-pick'); el.querySelectorAll('.controls .btn.primary').forEach(b => b.classList.remove('primary')); } // 주 단추는 하나: 오늘의 다음 판
    const rc = nextToday ? null : recoNext(), esc2 = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    foot.innerHTML = h + (rc ? '<div class="stdg-nextrow"><a class="stdg-reco" href="../../' + esc2(rc.href || 'games/' + rc.g.slug + '/index.html') + '"><small>다음 추천 · ' + esc2(rc.why) + '</small><b>' + esc2(rc.g.title) + ' ›</b></a><a class="stdg-back" href="../../index.html">다른 게임 고르기</a></div>' : '<a class="stdg-back" href="../../index.html">다른 게임 고르기</a>');
    foot.querySelectorAll('.stdg-like button').forEach(b => { b.onclick = () => {
      const v = +b.dataset.v, o2 = openGet(); o2.like[me] = v; openPut(o2);
      const box = b.parentNode; box.innerHTML = '<p>' + (v > 0 ? '알았다. 이런 게임을 먼저 권한다.' : '알았다. 다른 갈래 게임을 먼저 권한다.') + '</p>'; box.setAttribute('aria-live', 'polite');
    }; });
    if (!noRec && el === overlayEl && lastResult) resultFold(el);
  }

  // 결과 창에는 됐는지, 기록, 단추 셋, 그리고 새 소식 하나만 보인다. 나머지는 '더 보기'에 접는다 (지우지 않는다).
  // 새 소식의 차례: 새 최고(기록 줄의 딱지) → 의뢰와 승부 → 맞수 → 새 열쇠. 아무것도 없는 판에는 취향을 한 번 묻는다
  // 처음 세 판은 더 가볍다: 의뢰, 맞수, 보내기도 접고 열쇠만 보인다. 친구와 겨루는 판은 보내기가 그 판의 다음 일이라 다섯까지는 접지 않는다
  const EARLY = 3;
  function resultFold(el) {
    const ex = el.querySelector('.stdg-extra'), foot = el.querySelector('.stdg-foot'), box = el.querySelector('.controls'), r = lastResult; if (foot.querySelector('.stdg-more')) return;
    const early = funStats().fin <= EARLY, rec = ex.querySelector('.stdg-rec'), m = document.createElement('details'), keyRow = foot.querySelector('.stdg-key') && foot.querySelector('.stdg-key').parentNode, next = foot.querySelector('.stdg-next');
    const news = early ? 'key' : r.best ? 'best' : r.jr ? 'jr' : r.rival && r.rival.fresh.length ? 'rv' : Date.now() - newKeyAt < 10000 ? 'key' : '';
    m.className = 'stdg-more'; m.innerHTML = '<summary>더 보기</summary>';
    const take = e => { if (e) m.append(e); };
    if (rec) {
      const r2 = document.createElement('div'); r2.className = 'stdg-rec';
      for (const [k, q] of [['ms', '.stdg-ms'], ['rv', '.stdg-rv'], ['jr', '.stdg-jr']]) { const e = rec.querySelector(q); if (e && k !== news) r2.append(e); }
      if (r2.childNodes.length) { const s = r2.querySelector('.stdg-ms span'); if (s) s.textContent = s.textContent.replace(/^ · /, ''); m.append(r2); }
      if (!rec.textContent.trim()) rec.remove();
    }
    take(ex.querySelector('.stdg-rank'));
    // 단추: 게임의 단추와 합쳐 셋까지. 친구와 겨루는 판과 오늘의 판은 다섯까지
    const vs = !!(cur && cur.kind !== 'free' && CH && (CH.room || CH.target !== null || cur.kind === 'challenge')), own = [...box.querySelectorAll('.btn:not(.stdg-share)')].length, ORDER = ['send', 'share', 'again', 'rep'];
    const showKey = keyRow && news === 'key', shares = [...box.querySelectorAll('.stdg-share')].sort((a, b) => ORDER.indexOf(a.dataset.k) - ORDER.indexOf(b.dataset.k));
    const left = Math.max(vs ? 1 : 0, vs ? 5 - own - (next ? 1 : 0) - (showKey ? 1 : 0) : early ? 0 : 3 - own), fold = shares.slice(left);
    const like = foot.querySelector('.stdg-like'); // 취향: 새 소식도 다음 판도 없는 판에 한 번
    if (like && !(!news && !next && !vs)) take(like); else if (like) { const d = get(); d.lkq = 1; save(d); }
    if (keyRow && !showKey) take(keyRow);
    take(foot.querySelector('.stdg-reco'));
    if (fold.length) { const c = document.createElement('div'); c.className = 'controls'; fold.forEach(b => c.append(b)); m.append(c); }
    const nr = foot.querySelector('.stdg-nextrow'); if (nr) { const bk = nr.querySelector('.stdg-back'); if (bk) nr.replaceWith(bk); }
    m.addEventListener('toggle', () => { if (stampEl && stampEl.classList.contains('show')) notePlace(); });
    if (m.childNodes.length > 1) foot.append(m);
  }

  // 결과 그림 (정사각 1080) : 게임 이름, 기록, 날짜, 도전 문구
  // 결과 그림에 얹을 그림들 (그림 파일이 없으면 빈 것): 마을 풍경과 이번에 넘은 맞수의 얼굴
  async function cardArt(r) {
    const A = window.STDG_ART; if (!A) return {}; const load1 = async svg => { const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await im.decode(); return im; };
    try { const j = jrGet(), sky = await load1(A.sky({ w: 540, h: 150, now: new Date(), dark: false, lit: j ? j.cards : [], id: 'card', air: false }).svg), n = r.rival ? Math.min(3, r.rival.n) : 0, face = n ? await load1(A.face(['', 'turtle', 'rabbit', 'fox'][n]).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" ')) : null; return { sky, face }; } catch (e) { return {}; }
  }
  function cardImage(r, nick, code, art) {
    art = art || {};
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
    lines.forEach((t, i) => g.fillText(t, 80, (art.sky ? 662 : 720) + i * (art.sky ? 58 : 80)));
    if (art.face) { g.beginPath(); g.arc(900, 420, 116, 0, 7); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill(); g.drawImage(art.face, 812, 332, 176, 176); }
    if (art.sky) g.drawImage(art.sky, 0, 805, 1080, 300);
    g.font = '500 34px ' + F; g.fillStyle = 'rgba(255,255,255,.85)'; if (art.sky) { g.textAlign = 'right'; g.fillText('airjaejin.github.io/stdgames-web', 1000, 136); g.textAlign = 'left'; } else g.fillText('airjaejin.github.io/stdgames-web', 80, 1010);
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
  // 소리·진동 단추 줄 (게임 '하는 법' 아래와 첫 화면 도장 창에 붙는다)
  function setRow(opt) {
    const box = document.createElement('div'); box.className = 'stdg-set';
    const mk = (k, on, off) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn';
      const draw = () => { const v = !!setGet()[k]; b.textContent = v ? on : off; b.setAttribute('aria-pressed', String(v)); };
      b.onclick = () => { setPut(k, setGet()[k] ? 0 : 1); draw(); if (k === 'sound' && setGet().sound) sfx('ok'); if (k === 'buzz' && setGet().buzz) buzz('stamp'); };
      draw(); window.addEventListener('stdg-settings', draw); return b; // 다른 곳(게임 자기 단추)에서 바꿔도 따라 바뀐다
    };
    box.append(mk('sound', '🔊 소리 켬', '🔇 소리 끔'));
    if (HAS_DOM && navigator.vibrate) box.append(mk('buzz', '📳 진동 켬', '📴 진동 끔'));
    if ((slug || pathSlug) && goalNow && goalNow.m && !NOGHOST.includes(slugNow())) box.append(mk('ghost', '👻 그림자 켬', '👻 그림자 끔'));
    if (opt && opt.rank) box.append(mk('rank', '🪁 랭크 보임', '🪁 랭크 숨김'));
    if (slug || pathSlug) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = '📊 내 기록'; b.onclick = () => myStats(); box.append(b); } // 게임 화면: 이 게임의 내 기록 창
    if ((slug || pathSlug) && ROOM_GAMES.some(g => g[0] === (slug || pathSlug))) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = '👥 친구 부르기'; b.onclick = () => invite(); box.append(b); } // 기록 겨루기 게임: 지금 판에 친구를 부른다
    return box;
  }
  // 이 게임의 내 기록: 숙련, 최고와 이번 주 최고, 내 기록 다섯, 판 수, 같은 게임을 한 친구의 기록 (도움말의 '📊 내 기록'이 연다)
  function myStats() {
    if (!HAS_DOM) return;
    const d = get(), u = d.unit || '', dir = d.fdir || d.dir || 'high', has = typeof d.fbest === 'number' && !(d.fbest === 0 && dir !== 'low'), ms = starOf(gxOf(d)), wk = weekOf();
    STDG.overlay('내 기록 · ' + gameName(), !d.finishes ? '아직 끝낸 판이 없다. 한 판 끝내면 여기에 쌓인다.' : has ? '최고 ' + fmt(d.fbest) + u + ' (' + (dir === 'low' ? '낮을수록' : '높을수록') + ' 좋다)' : '이 게임은 견줄 기록 없이 판 수와 이긴 판을 센다.', [{ label: '닫기', primary: true }], { keepResult: true });
    const ex = overlayEl.querySelector('.stdg-extra'), esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    let h = '<div class="stdg-my"><div class="msr"><b>숙련 <span aria-hidden="true">' + ms.text + '</span><span class="stdg-sr">다섯 가운데 ' + ms.n + '</span></b><span class="bar" aria-hidden="true"><i style="width:' + ms.pct + '%"></i></span><small>' + (ms.next ? '다음 칸까지 ' + ms.left + '점' : '다섯 칸을 다 채웠다') + '</small></div>';
    h += '<div class="grid"><div><b>' + fmt(d.finishes) + '</b><span>끝낸 판</span></div><div><b>' + fmt(d.wins) + '</b><span>이긴 판</span></div><div><b>' + (d.days || []).length + '</b><span>한 날</span></div><div><b>' + (has && Array.isArray(d.wb) && d.wb[0] === wk && d.wb[2] === dir ? fmt(d.wb[1]) + esc(u) : '–') + '</b><span>이번 주 최고</span></div></div>';
    if (goalNow) { const rv = Math.min(3, d.rv | 0), gu = goalNow.unit || u; h += '<p class="rvr">맞수 ' + RIVALS.map((R, i) => '<span' + (i < rv ? ' class="on"' : '') + '>' + R[0] + ' ' + R[1] + (goalNow.m ? ' ' + fmt(goalNow.m[i]) + esc(gu) : '') + (i < rv ? ' ✓' : '') + '</span>').join(' ') + '</p>'; }
    const tr = trend(logList({ slug: slugNow(), mode: mbKey() === '_' ? '' : mbKey(), limit: 20 }), { dir, unit: u, marks: goalNow && goalNow.m });
    if (tr) h += '<p class="hd">최근 ' + tr.n + '판' + (mbKey() === '_' ? '' : ' (지금 고르기)') + '</p>' + tr.html;
    const top = has && d.tdir === dir && Array.isArray(d.top) ? d.top.filter(x => Array.isArray(x) && typeof x[0] === 'number').slice(0, 5) : [];
    if (top.length) h += '<p class="hd">내 기록 다섯</p><ol>' + top.map(x => '<li><b>' + fmt(x[0]) + esc(u) + '</b><span>' + (x[1] ? mdTxt(x[1]) : '') + '</span></li>').join('') + '</ol>';
    // 같은 게임을 한 친구: 방 기록표에서 가장 좋은 기록 하나씩 (셋까지)
    const me = nickNow() || anonPeek(), fb = {}, all = rooms();
    for (const code of Object.keys(all)) { const rm = all[code]; if (!rm || rm.s !== slugNow() || !Array.isArray(rm.rows)) continue; const rd = rm.d === 'low' ? 'low' : 'high', mine = meIn(rm);
      for (const x of rm.rows) { const nm = cleanName(x[0]); if (!nm || nm === mine || nm === me || nm === '나') continue; if (!fb[nm] || better(x[1], fb[nm][0], rd)) fb[nm] = [x[1], rm.u || u]; } }
    const fl = Object.keys(fb).slice(0, 3);
    if (fl.length) h += '<p class="hd">같은 방에서 겨룬 친구</p><ol class="fr">' + fl.map(n => '<li><b>' + esc(n) + '</b><span>' + fmt(fb[n][0]) + esc(fb[n][1]) + '</span></li>').join('') + '</ol>';
    ex.innerHTML = h + '</div>'; trendOn(ex);
  }
  // 최근 판의 추이 (왼쪽이 오래된 판). 위로 갈수록 잘한 판이다 (작은 수가 좋은 게임은 뒤집는다). 맞수의 기록이 눈금 안에 들면 점선으로 함께 긋는다
  // 점을 누르거나 짚으면 아래 줄에 그 판의 날짜와 기록이 나온다. 돌려주는 것: { n, html }, 두 판이 안 되면 null
  function trend(list, o) {
    const P = list.filter(x => typeof x.v === 'number').slice(0, 20).reverse(), n = P.length; if (n < 2) return null;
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
    if (/\/games\/[^/]+\//.test(location.pathname)) document.querySelectorAll('details.help').forEach(h => { if (!h.querySelector('.stdg-set')) h.appendChild(setRow()); });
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
    const reading = t => t && t.closest && t.closest('.rule, .lead'); // 규칙 글을 누른 것은 판에 손댄 것이 아니다
    document.addEventListener('pointercancel', e => { if (begunBy === e.pointerId) { begun = false; begunBy = null; } }, true); // 화면을 밀어 올린 것이었다
    document.addEventListener('pointerup', () => { begunBy = null; }, true);
    const mark = e => { if (!outside(e.target) && !reading(e.target) && !begun) { begun = true; begunBy = e.pointerId; } if (!outside(e.target)) { boardAt = Date.now(); if (playing) { touched = true; if (!startAt) startAt = boardAt; } } };
    document.addEventListener('pointerdown', mark, true);
    document.addEventListener('pointerdown', () => { downAt = performance.now(); if (playing) wakeOn(); }, true);
    document.addEventListener('visibilitychange', () => { if (document.hidden) wakeOff(); else if (playing) wakeOn(); }); // 결과 창이 뜨기 전에 시작한 누름인지 가린다
    document.addEventListener('keydown', e => { if (e.key !== 'Tab' && e.key !== 'Escape' && !e.altKey && !e.ctrlKey && !e.metaKey && !(e.target && e.target.closest && (e.target.closest('.overlay') || ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.topbar, details')))))  { boardAt = Date.now(); begun = true; if (playing) { touched = true; if (!startAt) startAt = boardAt; } } }, true); // 판 글쇠는 맨 위 단추에 초점이 있어도 판을 움직인다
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

  // ── 초대 창 ── 링크 보내기 · QR · 방 코드 · 내 이름을 한 창에 둔다. 기록 겨루기, 턴 겨루기, 첫 화면이 함께 쓴다
  // o: { title, text, code, emo, name, make(name) → { url, qr, text }, more: [{ label, onClick(name) }], back, backLabel, sent, qrSay, game }
  function inviteSheet(o) {
    const back = o.back || (() => {});
    const btns = [{ label: '링크 보내기', primary: true, keep: true, onClick: () => send() }, { label: 'QR 보이기', keep: true, onClick: () => qrShow() }]
      .concat((o.more || []).map(b => ({ label: b.label, keep: true, onClick: () => b.onClick(nameNow()) })), [{ label: o.backLabel || '닫기', onClick: back }]);
    STDG.overlay(o.title, o.text, btns, { onEsc: back, keepResult: true });
    const el = overlayEl, ex = el.querySelector('.stdg-extra'), p = el.querySelector('p'); el.classList.add('stdg-inv');
    ex.innerHTML = '<div class="stdg-qrbox" hidden><p class="stdg-qrsay"></p></div>' + (o.code ? '<button type="button" class="stdg-code"></button>' : '') + '<input class="stdg-nick" maxlength="12" placeholder="내 이름 (별명)" aria-label="내 이름">';
    if (o.code) { const cb = ex.querySelector('.stdg-code'); cb.textContent = '방 코드 ' + o.code; cb.setAttribute('aria-label', '방 코드 ' + o.code + ' 복사'); cb.onclick = async () => STDG.toast(await copyText(o.code) ? '방 코드를 복사했다.' : '복사가 막혔다.'); }
    if (o.emo) { const pre = document.createElement('pre'); pre.className = 'stdg-emo'; pre.setAttribute('aria-label', '함께 보낼 결과: ' + o.emo.replace(/\n/g, ', ')); pre.textContent = o.emo; ex.prepend(pre); }
    const inp = ex.querySelector('input'), box = ex.querySelector('.stdg-qrbox'), qb = el.querySelectorAll('.controls .btn')[1];
    inp.value = o.name || nickNow() || anonName();
    const nameNow = () => { const n = cleanName(inp.value); try { if (n) localStorage.setItem(PREFIX + 'nick', n); } catch (e) { /* 막힘 */ } return n; };
    function qrShow(force) {
      const on = force !== undefined ? force : box.hidden;
      if (on) {
        const m = o.make(nameNow()), c = qrCanvas(m.qr || m.url, 184);
        box.querySelectorAll('canvas').forEach(x => x.remove());
        if (!c) { STDG.toast('링크가 길어 QR에 못 담는다. 링크로 보낸다.'); return; }
        c.setAttribute('aria-label', '초대 QR 코드'); box.prepend(c);
        box.querySelector('.stdg-qrsay').textContent = (typeof o.qrSay === 'function' ? o.qrSay() : o.qrSay) || '친구가 카메라로 찍으면 같은 판이 열린다.';
      }
      box.hidden = !on; p.hidden = on; const emo = ex.querySelector('.stdg-emo'); if (emo) emo.hidden = on; // QR 자리를 내려고 설명과 결과 미리 보기를 접는다
      qb.textContent = on ? 'QR 숨기기' : 'QR 보이기';
    }
    async function send() {
      const m = o.make(nameNow());
      if (navigator.share) { try { await navigator.share({ title: o.game || gameName() || 'STDGames', text: m.text, url: m.url }); if (o.sent) o.sent(); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      STDG.toast(await copyText(m.text + '\n' + m.url) ? '링크를 복사했다. 단톡방에 붙여 넣는다.' : '복사가 막혔다.');
      if (o.sent) o.sent();
    }
    inp.onchange = () => { if (!box.hidden) qrShow(true); };
    return { el, p, nameNow, refresh() { if (!box.hidden) qrShow(true); }, title(t) { el.querySelector('h2').textContent = t; }, button: k => el.querySelectorAll('.controls .btn')[k] };
  }
  const clockTxt = at => { const d = new Date(at * 1000); return d.getHours() + '시 ' + d.getMinutes() + '분' + (d.getSeconds() ? ' ' + d.getSeconds() + '초' : ''); };
  const linkOf = (sl, params) => { const u = new URL(PUBLIC + 'games/' + sl + '/index.html'); for (const [k, v] of Object.entries(params)) if (v !== null && v !== undefined && v !== '') u.searchParams.set(k, v); return u.toString(); };
  // 대결방 초대 창. x: { slug, game(이름), code, r(이 판의 결과, 없으면 null), emo, back, backLabel, enter(at36) → 내가 들어갈 주소, inRoom }
  function roomSheet(x) {
    const code = x.code, r = x.r, room0 = roomGet(code) || {};
    const u = r ? r.unit : room0.u || null, dir = r ? r.dir : room0.d || null;
    let at = 0, iv = null, sh = null; // at: 같이 시작할 시각 (초). 0이면 저마다 따로 한다
    const stop = () => { clearInterval(iv); iv = null; at = 0; };
    const back = () => { stop(); if (x.back) x.back(); };
    const make = n => {
      const room = roomGet(code) || {}, old = room.me, me = n || myName(room);
      let rows = (room.rows || []).map(y => y[0] === old && old !== me ? [me, y[1]] : y);
      if (r) rows = mergeRows(rows, [[me, r.score]], r.dir);
      const g0 = room.gh && typeof room.gh === 'object' ? Object.fromEntries(Object.entries(room.gh).map(([k, v]) => [k === old && old !== me ? me : k, v])) : {}, gh = r && r.gh ? ghRoom({ gh: g0 }, me, r.score, r.gh, r.dir) : g0;
      const sv = roomPut(code, Object.assign({ s: x.slug, me, rows, gh }, u ? { u } : {}, dir ? { d: dir } : {})), has = sv.rows.length > 0, atq = at ? at.toString(36) : null, mg = has && Array.isArray(gh[me]) ? me + '~' + gh[me][1] : null; // 그림자: 내가 이 판을 어떤 빠르기로 했는지
      return {
        url: linkOf(x.slug, { room: code, r: has ? rowsStr(sv.rows) : null, u: has ? u : null, d: has && dir === 'low' ? 'l' : null, at: atq, gh: mg, pf: pfOf(me) }),
        qr: PUBLIC + '?r=' + code.replace('-', '') + (atq ? '&at=' + atq : ''),
        text: '[' + x.game + ' 대결방 ' + code + ']\n' + (at ? '⏱ ' + clockTxt(at) + '에 같이 시작한다. 그 전에 들어온다.\n' : x.emo ? x.emo + '\n' : '')
          + (has ? tableText(sv, null, u || '', 3).replace(/ ← 나/g, '') + (sv.rows.length > 3 ? '\n외 ' + (sv.rows.length - 3) + '명' : '') + '\n' : '') + '같은 판으로 겨룬다. 링크를 누르거나 첫 화면에서 방 코드를 넣는다 👇',
      };
    };
    const enter = () => { const q = at ? at.toString(36) : null; make(sh.nameNow()); clearInterval(iv); location.href = x.enter(q); };
    // 같이 시작: 1분 뒤 (10초 단위로 올림) 같은 순간에 판이 열린다. 링크와 QR에 그 시각이 담긴다
    function together() {
      if (at) return enter();
      at = Math.ceil((Date.now() + 60e3) / 10e3) * 10;
      const say = () => {
        const left = Math.ceil(at - Date.now() / 1000);
        if (overlayEl !== sh.el || !sh.el.classList.contains('show') || !sh.el.classList.contains('stdg-inv')) { stop(); return; }
        if (left <= 3) return enter();
        sh.title('같이 시작 · ' + left + '초');
      };
      sh.p.textContent = '⏱ ' + clockTxt(at) + '에 같이 시작한다. 친구가 그 전에 이 링크나 QR로 들어오면 같은 순간에 같은 판이 열린다.';
      sh.button(2).textContent = '지금 들어가기';
      if (!r && !pathSlug) sh.button(3).hidden = true; // 첫 화면의 '방에 들어가기'는 이제 같은 일을 한다. 단추 하나만 둔다
      say(); iv = setInterval(say, 250); sh.refresh();
    }
    async function image(n) {
      const m = make(n), c = cardImage(r, n, code, await cardArt(r));
      const blob = await new Promise(res => c.toBlob(res, 'image/png'));
      const file = blob && new File([blob], 'stdgames-' + x.slug + '.png', { type: 'image/png' });
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: m.text + '\n' + m.url }); back(); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { /* 막힘 */ }
      STDG.toast((await copyText(m.text + '\n' + m.url)) ? '그림을 저장하고 링크를 복사했다.' : '그림을 저장했다.');
      back();
    }
    sh = inviteSheet({
      title: x.inRoom ? '기록표 보내기' : '친구 부르기', game: x.game, code, emo: x.emo, name: room0.me && room0.me !== '나' ? room0.me : '',
      text: '친구가 링크를 누르거나 QR을 찍거나 첫 화면에 방 코드를 넣으면 같은 판에서 겨룬다.' + (r ? ' 기록표가 링크에 실려 오가며 쌓인다.' : '') + ' 기록표에 적힐 내 이름을 적는다. 링크에는 이름, 기록, 랭크 점수만 담긴다.',
      make, back, backLabel: x.backLabel, sent: () => { if (!at && pathSlug) back(); }, // 첫 화면에서는 보낸 뒤에도 창을 둔다 (방에 들어가야 하니까)
      qrSay: () => at ? '⏱ ' + clockTxt(at) + '에 같이 시작한다. 친구가 카메라로 찍는다.' : '',
      more: [{ label: '⏱ 같이 시작', onClick: together }].concat(r ? [{ label: '그림으로 저장', onClick: image }] : !pathSlug ? [{ label: '방에 들어가기', onClick: enter }] : []),
    });
    return sh;
  }
  // 친구 부르기 / 기록표 보내기 (게임 화면): 지금 판의 방 코드와 기록표가 담긴 링크, QR, 같이 시작
  function invite() {
    if (!cur) { STDG.toast('판을 시작하면 친구를 부를 수 있다.'); return; }
    const r = lastResult && lastCur === cur && lastResult.score !== undefined && lastResult.score !== null ? lastResult : null;
    const code = roomCode(), saved = r ? resultSaved : null;
    const back = () => { if (saved) STDG.overlay(saved[0], saved[1], saved[2] || [{ label: '닫기', primary: true }], { result: true }); if (code) banner(); }; // 이름을 바꿔 보냈으면 게임 위 대결방 줄도 새 이름으로
    const emo = r ? emojiText(r) : '';
    if (code) return roomSheet({ slug: slugNow(), game: gameName(), code, r, emo, back, backLabel: saved ? '결과로 돌아가기' : '닫기', inRoom: cur.kind !== 'free', enter: q => link({ room: code, at: q }, true) });
    if (!r) { STDG.toast('이 판은 끝낸 뒤에 도전장으로 보낼 수 있다.'); return; }
    // 방 코드를 못 만드는 판 (예전 꼴 링크의 큰 판 번호 등): 같은 판 1:1 도전장
    inviteSheet({
      title: '친구 부르기', text: '친구가 같은 판으로 ' + fmt(r.score) + r.unit + '에 도전한다. 링크에 적힐 내 이름을 적는다.', emo, back, backLabel: saved ? '결과로 돌아가기' : '닫기', sent: back,
      make: n => ({
        url: link(Object.assign(cur.kind === 'day' ? { day: CH.day, target: r.score, by: n, mode: curMode, unit: r.unit } : { seed: cur.seed, target: r.score, by: n, mode: curMode, unit: r.unit }, { pf: pfOf(n) })),
        text: '[' + gameName() + ']\n' + (emo || fmt(r.score) + r.unit) + '\n' + (n ? n + '의 ' : '') + '도전장이다 (같은 판 그대로 대결)\n넘을 수 있으면 눌러 봐 👇',
      }),
    });
  }
  // ── 같이 시작 ── 주소의 at= (초, 36진수) 까지 함께 센 뒤 같은 순간에 판을 연다. 서버 없이 두 기기의 시계로 맞춘다
  let syncOn = false, syncPaid = false; // 이 쪽이 같이 시작으로 열렸다 (도장과 랭크 점수에 쓴다)
  function gate() {
    const raw = Q.get('at'), went = Q.get('go');
    const strip = () => { const u = new URL(location.href); u.searchParams.delete('at'); u.searchParams.delete('go'); return u; };
    if (went !== null && raw === null) { try { history.replaceState(null, '', strip().toString()); } catch (e) { /* 막힘 */ } if (went === '1') { syncOn = true; setTimeout(() => STDG.toast('시작! 친구와 같은 판이다.'), 300); } return; }
    if (raw === null || !pathSlug) return;
    const at = parseInt(raw, 36), left = at - Date.now() / 1000;
    if (!(left > 0 && left < 900)) {
      try { history.replaceState(null, '', strip().toString()); } catch (e) { /* 막힘 */ }
      if (left <= 0 && left > -600) setTimeout(() => STDG.toast('친구가 ' + timeTxt(Math.max(1, Math.round(-left))) + ' 먼저 시작했다. 바로 시작한다.'), 300);
      return;
    }
    const el = document.createElement('div'); el.className = 'stdg-gate'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'stdgGateT');
    el.innerHTML = '<div class="card"><h2 id="stdgGateT">같이 시작</h2><p class="n" aria-hidden="true"></p><p class="t"></p><p class="s">친구도 이 화면이면 같은 순간에 같은 판이 열린다.</p><button type="button" class="btn">기다리지 않고 시작</button></div>';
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
    try { btn.focus({ preventScroll: true }); } catch (e) { /* 옛 브라우저 */ }
  }
  if (HAS_DOM) { if (document.body) gate(); else document.addEventListener('DOMContentLoaded', gate); }

  // ── 한 수씩 보내기 (턴 겨루기) ──
  // 서버가 없으니 판 전체(둔 수를 차례대로)를 링크에 담아 주고받는다. 친구가 두고 보낸 답 링크를 누르면 이어진다.
  // 주소: ?m=<판 이름 5글자>~<고르기>~<수.수.수>~<다음에 둘 쪽 1|2, 끝났으면 0>&mn=<먼저 둔 사람>~<나중 사람>
  // 이 기기가 어느 쪽인지는 처음 연 때 정해 적어 둔다 (stdg-mail): 판을 만든 기기가 1, 그 링크를 처음 연 기기가 2
  const MAILKEY = 'stdg-mail';
  let mailNow = null;
  function mails() { try { const o = JSON.parse(localStorage.getItem(MAILKEY)); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function mailPut(key, o) {
    const all = mails(); all[key] = Object.assign({}, all[key] || {}, o, { t: Date.now() });
    const keys = Object.keys(all).sort((a, b) => (all[b].t || 0) - (all[a].t || 0)); for (const k of keys.slice(20)) delete all[k];
    try { localStorage.setItem(MAILKEY, JSON.stringify(all)); } catch (e) { /* 막힘 */ }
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
    mailPut(g.key, { me: g.me, mv: g.moves.join('.'), o: g.opts, turn: g.over ? 0 : g.turn, n: g.names.slice(0, 2), done: g.counted ? 1 : 0 });
    try { history.replaceState(null, '', link(mailQuery(g), true)); } catch (e) { /* 막힘 */ }
    mailBanner();
  }
  const mailView = () => mailNow ? { id: mailNow.id, opts: mailNow.opts, moves: mailNow.moves.slice(), me: mailNow.me, turn: mailNow.turn, over: mailNow.over, names: mailNow.names.slice(), isNew: mailNow.isNew, fresh: mailNow.fresh } : null;
  const mailOther = g => (g.me ? g.names[g.me === 1 ? 1 : 0] : '') || '친구';
  // 게임 위 한 줄: 누구와 두는지, 누구 차례인지
  function mailBanner() {
    if (!HAS_DOM) return;
    const g = mailNow, bar = document.querySelector('.topbar'); let r = document.querySelector('.stdg-vs');
    if (bar) bar.classList.toggle('stdg-hasvs', !!g);
    if (!g) { if (r) r.remove(); return; }
    if (!r) { r = document.createElement('p'); r.className = 'rule stdg-vs'; r.setAttribute('aria-live', 'polite'); const rule = document.querySelector('.rule:not(.stdg-vs)'); if (bar) bar.appendChild(r); else if (rule) rule.before(r); else return; }
    const s = '한 수씩 · ' + (g.over ? '끝난 판' : !g.me ? '구경' : g.turn === g.me ? '내 차례' : mailOther(g) + ' 차례');
    r.textContent = s; r.title = s; r.setAttribute('aria-label', s + (g.me ? '. ' + mailOther(g) + '와 링크로 한 수씩 둔다.' : ''));
  }
  function mailSheet(info) {
    const g = mailNow; if (!g) return;
    info = g.info = info || g.info || {};
    inviteSheet({
      title: g.over ? '결과 보내기' : '수 보내기', name: g.me ? g.names[g.me - 1] : '', qrSay: '친구가 카메라로 찍으면 이 판이 열린다.',
      text: (info.text ? info.text + '\n' : '') + (g.over ? '끝난 판을 친구에게 보낸다.' : '이 링크를 친구에게 보낸다. 친구가 두고 보낸 답 링크를 누르면 판이 이어진다.'),
      make: n => {
        if (n && g.me && g.names[g.me - 1] !== n) { g.names[g.me - 1] = n; mailSave(); }
        return { url: linkOf(slugNow(), Object.assign(mailQuery(g), g.me ? { pf: pfOf(n || g.names[g.me - 1]) } : {})), text: '[' + gameName() + ' · 한 수씩 두기]\n' + (info.text ? info.text + '\n' : '') + (g.over ? '판이 끝났다. 눌러서 결과를 본다 👇' : (n || '친구') + '의 수가 왔다. 눌러서 이어 둔다 👇') };
      },
      more: info.undo && !g.over ? [{ label: '수 바꾸기', onClick: () => { STDG.hideOverlay(); info.undo(); } }] : [],
    });
  }
  const mailApi = {
    // 주소에 판이 있으면 그 판, 없으면 null. 게임이 열릴 때 한 번 부른다
    // 돌려주는 것: { id, opts, moves[], me(1|2, 구경이면 0), turn(1|2), over, names[2], isNew(이 기기에서 처음 본 판), fresh(새 수가 온 링크) }
    load() {
      if (mailNow) return mailView();
      const g = mailParse(Q.get('m')); if (!g || !pathSlug) return null;
      if (REPLAY) { mailNow = { key: slugNow() + ':' + g.id, id: g.id, opts: g.opts, moves: g.moves, turn: 1, over: true, me: 0, names: ['', ''], isNew: false, fresh: false, counted: true }; return mailView(); }
      const key = slugNow() + ':' + g.id, old = mails()[key], nm = String(Q.get('mn') || '').split('~').map(cleanName);
      // 처음 여는 기기: 지금 둘 차례인 쪽이 나다 (끝난 판이면 구경). 아직 한 수도 없는 판이면 만든 쪽(1)이 따로 있으니 나는 2다
      let me = g.moves.length ? g.turn : 2, moves = g.moves, turn = g.turn, fresh = true;
      const names = [nm[0] || '', nm[1] || ''];
      if (old && typeof old === 'object') {
        me = old.me === 1 || old.me === 2 ? old.me : 0;
        const om = String(old.mv || '').split('.').map(mailTok).filter(Boolean);
        if (om.length >= moves.length) { moves = om; turn = old.turn === 1 || old.turn === 2 ? old.turn : 0; fresh = false; } // 이미 본 수이거나 내가 더 둔 판: 이 기기의 판을 쓴다
        (Array.isArray(old.n) ? old.n : []).slice(0, 2).forEach((x, i) => { if (!names[i]) names[i] = cleanName(x); });
      }
      if (me) names[me - 1] = nickNow() || names[me - 1] || '';
      mailNow = { key, id: g.id, opts: g.opts, moves, turn: turn || 1, over: turn === 0, me, names, isNew: !old, fresh, counted: !!(old && old.done) };
      { const other = me ? names[me === 1 ? 1 : 0] : '', known = other && friends()[other]; if (other && !(known && known.g === slugNow())) friendPut(other, o => { o.g = slugNow(); }); } // 이름이 있는 상대는 친구 칸에
      mailSave();
      return mailView();
    },
    // 새 판: 만든 기기가 먼저 둔다 (1). opts: 게임이 정한 고르기 글 (영문·숫자)
    create(opts) {
      let id = ''; for (let i = 0; i < 5; i++) id += ALPH[Math.floor(Math.random() * 32)];
      mailNow = { key: slugNow() + ':' + id, id, opts: String(opts || '').replace(/[^0-9A-Za-z_-]/g, '').slice(0, 24), moves: [], turn: 1, over: false, me: 1, names: [nickNow() || '', ''], isNew: true, fresh: false, counted: false };
      mailSave();
      return mailView();
    },
    // 수를 둔 뒤 (또는 물린 뒤): 둔 수 전체, 다음에 둘 쪽, 끝났는가. 차례가 넘어갔거나 끝났으면 '수 보내기' 창을 연다
    // info: { turn: 1|2, over, text: 한 줄 설명, undo: 수 바꾸기를 누르면 부를 함수, quiet: 창을 열지 않는다 }
    sent(moves, info) {
      const g = mailNow; if (!g) return;
      info = info || {};
      g.moves = (moves || []).map(mailTok).filter(Boolean); g.over = !!info.over; g.turn = info.turn === 2 ? 2 : 1; g.fresh = false; g.info = info; // 창을 나중에 다시 열 때도 이 수의 설명을 쓴다
      mailSave();
      if (!info.quiet && g.me && (g.over || g.turn !== g.me)) mailSheet(info);
    },
    open() { mailSheet(); },
    now: mailView,
    // 끝난 판을 이 기기의 기록에 한 번만 센다: 처음 부르면 true
    done() { const g = mailNow; if (!g || !g.me || g.counted) return false; g.counted = true; mailSave(); return true; }, // 구경한 기기는 세지 않는다
    // 한 수씩 두기를 그만두고 다른 방식(컴퓨터, 한 기기)으로 갈 때
    leave() {
      if (!mailNow) return; mailNow = null; mailBanner();
      try { const u = new URL(location.href); u.searchParams.delete('m'); u.searchParams.delete('mn'); u.searchParams.delete('vs'); history.replaceState(null, '', u.toString()); } catch (e) { /* 막힘 */ }
    },
    // 첫 화면용: 이 기기에서 두고 있는 판들 (최근 것부터)
    list() {
      const all = mails();
      return Object.keys(all).filter(k => all[k] && typeof all[k] === 'object' && k.includes(':')).map(k => {
        const o = all[k], sl = k.split(':')[0], id = k.split(':')[1], n = Array.isArray(o.n) ? o.n.map(cleanName) : ['', ''], me = o.me === 1 || o.me === 2 ? o.me : 0, turn = o.turn === 1 || o.turn === 2 ? o.turn : 0;
        const mv = String(o.mv || '').split('.').map(mailTok).filter(Boolean);
        return { slug: sl, id, me, turn, over: turn === 0, t: o.t || 0, count: mv.length, other: (me ? n[me === 1 ? 1 : 0] : '') || '친구', url: 'games/' + sl + '/index.html?m=' + encodeURIComponent(id + '~' + String(o.o || '').replace(/[^0-9A-Za-z_-]/g, '') + '~' + mv.join('.') + '~' + turn) + (n[0] || n[1] ? '&mn=' + encodeURIComponent((n[0] || '') + '~' + (n[1] || '')) : '') };
      }).filter(x => x.count > 0).sort((a, b) => b.t - a.t); // 아직 한 수도 안 둔 판은 빼고
    },
  };

  remade();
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
    // 손맛: 맞음·틀림·점수 떠오르기. el 은 튀기거나 흔들 칸이나 단추 (없어도 된다), text 는 떠오를 글 (+1, ×3 같은 것)
    fx: {
      // o: {at: 글을 띄울 요소나 {x, y}, buzz: false (떨림 빼기), small: true (작은 글)}
      good(el, text, o) { o = o || {}; sfx('ok'); if (o.buzz !== false) buzz('ok'); anim(el, 'stdg-bump'); if (text) floatText(o.at || el, text, { small: o.small }); },
      bad(el, text, o) { o = o || {}; sfx('bad'); if (o.buzz !== false) buzz('bad'); anim(el, 'stdg-shake'); if (text) floatText(o.at || el, text, { bad: true, small: o.small }); },
      pop(el, text, o) { o = o || {}; sfx('pop'); if (o.buzz !== false) buzz('pop'); anim(el, 'stdg-bump'); if (text) floatText(o.at || el, text, { small: o.small }); },
      tap() { sfx('tap'); },
      back() { sfx('back'); }, // 되돌리기: 두는 수보다 여린 소리
      unlock,
      flash(el) { anim(el, 'stdg-flash'); }, // 크기·자리를 바꾸지 않는 강조 (안내 줄 같은 넓은 요소에)
      // 연속 맞힘: n 이 클수록 음이 높아진다. 3 이상이면 '×n 연속' 이 떠오른다
      // o: {buzz: false, float: false (글 끄기), label: '연쇄' (기본 '연속'), at, small}
      combo(el, n, o) {
        o = o || {}; n = n || 1; anim(el, 'stdg-bump'); if (o.buzz !== false) buzz('ok');
        if (setGet().sound) { const k = Math.min(n, 12); NOTES['c' + k] = NOTES['c' + k] || [[523 * Math.pow(2, (k - 1) / 12 * 2), .09, 'triangle', .07], [523 * Math.pow(2, (k + 3) / 12 * 2), .12, 'sine', .05, .06]]; sfx('c' + k); }
        if (n >= 3 && o.float !== false) floatText(o.at || el, '×' + n + ' ' + (o.label || '연속'), { small: o.small });
      },
      party, sfx, buzz, anim, float: floatText,
    },
    settings: { get: setGet, set: setPut },
    // 랭크: info() → { icon, name, label, lv, tier, step, pct, left, to, p(모은 점수), wp(이번 주), lw(지난주), on(보이기) }, of(점수) → 단계, tiers
    rank: { info: rankInfo, of: levelOf, tiers: TIERS.map(x => ({ icon: x[0], name: x[1], from: x[2] })), medals: MEDALS.map(x => ({ icon: x[0], name: x[1], at: x[2] })) },
    // 게임별 숙련: mastery(slug) → { n(0~5), gx, left, pct, text '●●○○○' }. myStats() 는 게임 화면에서 이 게임의 내 기록 창을 연다
    mastery: sl => starOf(gxOf(load(sl || slugNow()))),
    // 맞수: goal(기록 셋 | null, {dir, unit, vs}), live(지금 값), progress(0~1). rivals.of(slug) 는 그 게임에서 넘은 수
    goal: goalSet, live: liveSet, progress: progSet,
    // 여정: 지금 장 읽기·쓰기 (장을 만들고 넘기는 것은 첫 화면이 한다), 남은 의뢰 수
    journey: { get: jrGet, put: jrPut, left: j => (j ? jrLeft(j) : 0) },
    // 놀이 일지: list({slug, who, mode, limit}) 새것부터, days() → { 날짜: [판 수, 초] }, url(판) 같은 판을 다시 여는 주소, trend(판들, {dir, unit, marks}) 추이 그림
    log: { list: logList, days: () => logGet().d, url: logUrl, trend, trendOn, start() { try { if (localStorage.getItem(LOGKEY) === null) logPut(logGet()); } catch (e) { /* 막힘 */ } } },
    replay: { url: repUrl, get: id => repGet()[id] || null, on: REPLAY },
    ghost: { of: k => ghosts()[k] || null, dec: ghDec, enc: ghEnc, now: () => (ghNow ? { who: ghNow.who, x: ghX, y: ghY, g: ghAt(ghNow.g, ghX) } : null) },
    // 오늘의 별: 그날 그 게임에서 얻은 별 (0~3). 별을 적기 전의 날은 끝낸 판이면 하나로 센다
    dayStars(s, day) { const v = load(s); return !v ? 0 : v.ds && v.ds[day] ? Math.min(3, v.ds[day] | 0) : (v.daily && v.daily[day] !== undefined) || (v.late && v.late[day] !== undefined) ? 1 : 0; },
    // 세 판 승부: make([방 코드 셋]) → 번호, view(번호), list(), link(번호, 이름) 보낼 주소, take(주소의 물음표 뒤) 받은 링크 적기
    series: { make: serMake, view: serView, list: () => Object.keys(sers()).map(serView).filter(Boolean).sort((a, b) => b.t - a.t), link: serLink, short: id => { const x = sers()[id]; return x ? PUBLIC + '?s3=' + x.c.map(c => c.replace('-', '')).join('.') : ''; }, take: serTake, of: serOf, settle: serSettle, drop(id) { const all = sers(); delete all[id]; try { localStorage.setItem(PREFIX + 'series', JSON.stringify(all)); } catch (e) { /* 막힘 */ } } },
    dress, sheet: inviteSheet, // sheet: 이름을 적고 링크·QR 로 보내는 창
    // 당번 정하기: start(slug, 이름들) 은 갈 주소를 돌려준다 (첫 화면 기준)
    pass: { get: passGet, stop: () => passPut(null), on: () => !!PASS,
      start(sl, names) { names = (names || []).map(x => String(x).trim().slice(0, 8)).filter(Boolean).slice(0, 6); if (names.length < 2 || !/^[a-z0-9-]+$/.test(String(sl))) return null; passPut({ slug: sl, names, rows: [], t: Date.now() }); return 'games/' + sl + '/index.html?pass=1'; } },
    rivals: { list: RIVALS.map(x => ({ icon: x[0], name: x[1], pts: x[2] })), of: sl => Math.min(3, (load(sl || slugNow()) || {}).rv | 0), now: () => goalNow ? { m: goalNow.m && goalNow.m.slice(), dir: goalNow.dir, unit: goalNow.unit, vs: goalNow.vs, live: liveNow, rv: Math.min(3, get().rv | 0) } : null },
    myStats,
    // 친구: list() → [{ name, p, rank, w, l, d, g, t }], remove(이름), me() → 링크에 싣는 내 이름
    friends: {
      list: friendList,
      remove(n) { const all = friends(); if (!all[n]) return; all[n].x = 1; try { localStorage.setItem(PREFIX + 'friends', JSON.stringify(all)); } catch (e) { /* 막힘 */ } },
      restore(n) { const all = friends(); if (!all[n]) return; delete all[n].x; try { localStorage.setItem(PREFIX + 'friends', JSON.stringify(all)); } catch (e) { /* 막힘 */ } },
      me: () => nickNow() || anonPeek() || '나',
    },
    // 추천: list(games, opt) → [{ g, why, k, href }] 권하는 차례, open(games, 오늘의 게임 slug들) → 열린 게임
    reco: { list: recommend, open: openSlugs, starters, shown: recoShown, resting: s => resting(s), next: recoNext, pick: recoPick },
    streak: () => streakInfo(), days: () => dailyCount(), // days: { 날짜: 그날 한 오늘의 게임 수 }
    funStats,
    // 도장 목록: [{id, icon, name, how, hidden, got(얻은 날 또는 '')}]
    stamps() { const g = stampGet().got; return STAMPS.map(x => ({ id: x[0], icon: x[1], name: x[2], how: x[3], hidden: !!x[4], got: g[x[0]] || '' })); },
    stampCheck: ev => stampCheck(ev),
    stampNote,
    setRow, // 소리·진동 켜고 끄는 단추 줄
    season, snow, scene, hello, welcome, note: topNote,
    keep: { ask: keepAsk, state: keepState }, // 기록 지키기 (navigator.storage.persist)
    // 열린 게임: picked(고른 것), keys(남은 열쇠), all(모두 열기)
    open: {
      get: openGet,
      pick(s) { const o = openGet(); if (o.keys < 1 || o.picked.includes(s)) return false; o.picked.push(s); o.keys--; openPut(o); return true; },
      gift: { day() { try { return localStorage.getItem(PREFIX + 'gift') || ''; } catch (e) { return ''; } }, // 마지막으로 선물을 연 날
        // 아직 안 연 선물의 날들 (오래된 것부터): 세 판을 다 한 날마다 하나. 자정이 지나도 남고, 셋까지 모인다
        left() { const last = STDG.open.gift.day(), m = dailyCount(), T = today(); return Object.keys(m).filter(d => m[d] >= 3 && d > last && d >= GIFT0 && d <= T).sort().slice(-3); },
        fresh() { const m = dailyCount(), L = STDG.open.gift.left(); return !!L.length && Object.keys(m).filter(d => m[d] >= 3 && d <= L[0]).length % 3 === 0; }, // 세 번에 한 번은 아직 안 열린 묶음에서
        take(s) { const L = STDG.open.gift.left(), o = openGet(); if (!L.length) return false; try { localStorage.setItem(PREFIX + 'gift', L[0]); } catch (e) { return false; } if (s && !o.picked.includes(s)) { o.picked.push(s); openPut(o); } return true; } },
      like(s, v) { const o = openGet(); if (v) o.like[s] = v > 0 ? 1 : -1; else delete o.like[s]; openPut(o); },
      wish(s, on) { const o = openGet(), i = o.wish.indexOf(s); if (on && i < 0) { if (o.wish.length >= 5) return false; o.wish.push(s); } else if (!on && i >= 0) o.wish.splice(i, 1); openPut(o); return true; }, /* 찜하기·풀기. 다섯이 찼으면 false */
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
      slug = s; if (HAS_DOM && !REPLAY) { setTimeout(needGames, 1200); setTimeout(jrNote, 1500); }
      if (HAS_DOM) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner(); } /* 판 씨앗을 안 쓰는 게임(정해진 단계)도 열자마자 내 최고와 숙련이 보이게 */
      if (REPLAY) return;
      const d = get();
      const t = today();
      if (!d.days.includes(t)) d.days.push(t);
      save(d);
    },
    start() { liveNow = null; livePassed = {}; liveHold = 0; ghReset(); if (HAS_DOM) { const pg = document.querySelector('.topbar .stdg-prog'); if (pg) pg.style.width = '0%'; }
      if (!PASS && !REPLAY) { const d = get(); d.starts++; save(d); } begun = false; begunBy = null; touched = Date.now() - boardAt < 400; startAt = touched ? boardAt : 0; playing = true; wakeOn(); }, // 판을 눌러 시작했으면 그 누름도 손댄 것. 걸린 시간은 처음 손댄 때부터 잰다
    finish(r) {
      if (REPLAY) return; /* 복기 화면 안의 판 */
      if (PASS) { passFinish(r); return; } /* 당번 정하기: 손님 판은 따로 적는다 */
      const ghFrom = ghPts.length;
      playing = false; touched = false; wakeOff();
      r = Object.assign({}, r || {});
      const ownSecs = typeof r.secs === 'number' && r.secs > 0; r.onDay = startAt ? dayKey(new Date(startAt)) : today(); /* 판에 처음 손댄 날: 자정을 넘겨 끝내도 시작한 날의 판이다 */ r.secs = ownSecs ? Math.round(r.secs) : startAt && Date.now() - startAt < 3 * 3600e3 ? Math.max(1, Math.round((Date.now() - startAt) / 1000)) : null; startAt = 0; // 걸린 시간: 게임이 자기 시계 값(secs)을 주면 그것, 아니면 판에 처음 손댄 때부터
      try { if (localStorage.getItem(PREFIX + 'rank') === null) rankPut(rankGet()); if (localStorage.getItem(LOGKEY) === null) logPut(logGet()); } catch (e) { /* 막힘 */ } // 랭크의 첫 점수는 이 판을 적기 전의 기록으로 셈해 둔다 (이 판을 두 번 세지 않게)
      const d = get(), gx0 = gxOf(d); d.finishes++; r.key = mbKey(); noteClear();
      if (r.win) d.wins++;
      // 랭크 점수: 같은 게임은 하루 세 판까지만 온 점수 (많이 하기보다 고루, 잘 하기)
      const T = today(), tf = Array.isArray(d.tf) && d.tf[0] === T ? d.tf[1] : 0, rk = [['판', tf < 3 ? 5 : 1]]; d.tf = [T, tf + 1];
      let dayFirst = false, award = null;
      if (d.finishes === 1) rk.push(['처음 끝낸 게임', 20]);
      if (r.win) rk.push(['이김', 5]);
      if (typeof r.score === 'number' && isFinite(r.score)) {
        r.dir = r.dir || d.dir || 'high'; r.unit = r.unit || d.unit || '점'; if (r.unit === '초' && !ownSecs && r.score > 0) r.secs = Math.max(1, Math.round(r.score)); // 기록이 초면 화면 시계와 같게 그 값을 쓴다
        const same = d.dir === r.dir && (!d.unit || d.unit === r.unit); // 지난 판들이 이 판과 같은 잣대(방향, 단위)인가. 잣대를 바꾼 게임의 옛 기록은 최고의 씨앗으로 쓰지 않는다
        d.dir = r.dir; d.unit = r.unit;
        // 결과 줄의 '최고'는 이 판 기록과 같은 잣대(fbest)로만 센다. 처음 재는 사람은 지난 기록 다섯에서 시작한다
        let fb = d.fdir === r.dir ? d.fbest : undefined;
        if (fb === undefined || fb === null) for (const x of (same ? d.recent || [] : [])) if (typeof x.s === 'number' && better(x.s, fb, r.dir)) fb = x.s;
        if (!(fb === undefined && r.score === 0 && r.dir !== 'low') && better(r.score, fb, r.dir)) { d.fbest = r.score; d.fdir = r.dir; recBestAt = Date.now(); r.best = fb !== undefined && fb !== null; r.hit = true; r.prev = r.best ? fb : null; }
        else if (fb !== undefined) { d.fbest = fb; d.fdir = r.dir; }
        if (r.best) { const tb = Array.isArray(d.tb) && d.tb[0] === T ? d.tb[1] : 0; d.tb = [T, tb + 1]; if (tb < 2) rk.push(['새 최고', 15]); }
        // 이번 주 최고: 전체 최고가 멀어도 주마다 넘을 것이 있다. 그 주의 첫 판은 조용히 적는다
        const wk = weekOf();
        if (!Array.isArray(d.wb) || d.wb[0] !== wk || d.wb[2] !== r.dir) d.wb = [wk, r.score, r.dir];
        else if (better(r.score, d.wb[1], r.dir)) { d.wb[1] = r.score; if (!r.hit) { r.wbest = true; rk.push(['이번 주 최고', 5]); } }
        // 내 기록 다섯 (좋은 차례): 이 판이 몇 위인가. 처음에는 지난 다섯 판과 지난 최고에서 시작한다
        if (!(r.score === 0 && r.dir !== 'low')) {
          let top = d.tdir === r.dir && Array.isArray(d.top) ? d.top.filter(x => Array.isArray(x) && typeof x[0] === 'number') : null;
          if (!top) { top = (d.recent || []).filter(x => typeof x.s === 'number').map(x => [x.s, x.t]); if (typeof fb === 'number' && !top.some(x => x[0] === fb)) top.push([fb, '']); }
          top.push([r.score, T]); top.sort((a, b) => r.dir === 'low' ? a[0] - b[0] : b[0] - a[0]);
          r.place = top.findIndex(x => x[0] === r.score) + 1; r.of = Math.min(5, top.length); d.top = top.slice(0, 5); d.tdir = r.dir;
        }
        d.recent = [{ t: today(), s: r.score }].concat(d.recent || []).slice(0, 5);
        // 오늘의 판은 daily (연속 기록에 든다. 자정 전에 시작한 판도), 지난 날의 판을 나중에 하면 late (연속 기록에 넣지 않는다). 앞날의 판은 적지 않는다
        if (cur && cur.kind === 'day' && CH.day <= today()) {
          const k = CH.day === today() || CH.day === r.onDay ? 'daily' : 'late'; d[k] = d[k] || {}; if (k === 'daily' && d[k][CH.day] === undefined) dayFirst = true;
          if (better(r.score, d[k][CH.day], r.dir)) { d[k][CH.day] = r.score; if (r.secs) { d.dtime = trimDays(d.dtime || {}); d.dtime[CH.day] = r.secs; } }
          if (k === 'late') trimDays(d.late);
        }
        const code = cur && cur.kind !== 'free' ? roomCode() : null;
        if (code) {
          const room = roomGet(code) || {}, me = myName(room), sv = roomPut(code, { s: slugNow(), me, u: r.unit, d: r.dir, rows: mergeRows(ownRows(room, me), [[me, r.score]], r.dir), gh: ghRoom(room, me, r.score, (r.gh = ghFrom ? ghSave(r) : ''), r.dir) });
          // 친구가 있는 방: 함께 한 점수와 1위 점수를 방마다 한 번씩
          if (sv.rows.length > 1) { const had = rankGet().rm[code] || 0, mine = sv.rows.find(x => x[0] === me), want = mine && mine[1] === sv.rows[0][1] ? 2 : 1; if (want > had) { if (!had) rk.push(['친구와 한 판', 10]); if (want === 2) rk.push(['방 1위', 10]); award = [code, want]; } }
        }
      } else r.score = null;
      if (mailNow && mailNow.me) { // 링크로 한 수씩 둔 판: 그 친구와의 승패를 적는다
        rk.push(['한 수씩 한 판', 10]);
        const other = mailNow.names[mailNow.me === 1 ? 1 : 0], key = mailNow.key, res = r.draw ? 'd' : r.win ? 'w' : 'l';
        if (other) friendPut(other, o => { o.m[key] = res; o.g = slugNow(); });
      }
      if (syncOn && !syncPaid) { syncPaid = true; rk.push(['같이 시작', 5]); }
      if (goalNow) { // 맞수: 이번 판에 넘은 수. 이 게임에서 처음 넘은 맞수마다 점수
        const n = goalNow.vs ? (r.win ? goalNow.vs : 0) : typeof r.score === 'number' && goalNow.dir === r.dir && !(r.dir === 'low' && r.win === false) ? rivalN(goalNow, r.score) : 0, was = Math.min(3, d.rv | 0);
        r.rival = { n, was, m: goalNow.m, dir: goalNow.dir, vs: goalNow.vs, u: goalNow.unit || '', fresh: [] };
        for (let i = was; i < n; i++) { rk.push(['맞수 ' + RIVALS[i][1], RIVALS[i][2]]); r.rival.fresh.push(i); }
        if (n > was) d.rv = n;
      }
      if (typeof r.score === 'number' && (r.dir === 'low' || r.dir === 'high') && !(r.dir === 'low' && r.win === false)) { /* 이름(단계·고르기)별 내 최고와 넘은 맞수 수: 판 위 줄의 '내 최고'와 '다음 맞수'가 다른 크기의 기록과 섞이지 않게 */
        const mk = mbKey(), mb = d.mb && typeof d.mb === 'object' ? d.mb : {}, o = Array.isArray(mb[mk]) && mb[mk][1] === r.dir ? mb[mk] : null, nn = r.rival && !r.rival.vs ? r.rival.n : 0;
        if (!o || better(r.score, o[0], r.dir) || nn > (o[2] | 0)) { if (!(mk in mb) && Object.keys(mb).length >= 40) delete mb[Object.keys(mb)[0]]; mb[mk] = [o && !better(r.score, o[0], r.dir) ? o[0] : r.score, r.dir, Math.max(nn, o ? o[2] | 0 : 0)]; d.mb = mb; }
      }
      if (r.gh === undefined) r.gh = ghFrom && typeof r.score === 'number' ? ghSave(r) : ''; /* 그림자: 이 판의 자국 */
      if (cur && cur.kind === 'day' && CH && CH.day <= today() && typeof r.score === 'number') { /* 오늘의 별: 끝내면 하나, 토끼를 넘으면 둘, 여우를 넘으면 셋. 가장 잘한 판의 것을 남긴다 */
        const n = r.stars = Math.max(1, r.rival && !r.rival.vs ? r.rival.n : r.win ? 2 : 1); d.ds = trimDays(d.ds && typeof d.ds === 'object' ? d.ds : {}); if (!(d.ds[CH.day] >= n)) d.ds[CH.day] = n; }
      journeyTick(r).forEach(x => rk.push(x)); /* 여정: 의뢰를 끝냈거나 장을 마쳤으면 점수 줄에 든다 */
      if (r.win && r.help === 0) { r.clean = true; d.cl = (d.cl | 0) + 1; } /* 힌트가 있는 게임이 help: 쓴 힌트 수 를 주면, 힌트 없이 이긴 판을 센다 */
      d.last = Date.now();
      const ok = d.finishes === 1 ? openGet() : null; // 저장 전에 읽어야 처음 상태(열쇠 수)를 이 판 빼고 센다
      save(d);
      if (ok && !ok.all) { if (ok.keys < 3) { ok.keys++; openPut(ok); newKeyAt = Date.now(); } else keyFullAt = Date.now(); }
      if (dayFirst) { // 오늘의 게임: 판마다 한 번, 세 판을 다 하면 한 번 더 (첫 화면이 적어 둔 오늘의 세 판으로 센다)
        rk.push(['오늘의 게임', 10]);
        try { const t = JSON.parse(localStorage.getItem('stdg-today')); if (t && t.day === CH.day && Array.isArray(t.g) && t.g.length > 1 && t.g.every(x => { const v = load(x[0]); return v && v.daily && v.daily[CH.day] !== undefined; })) rk.push(['오늘 세 판', 20]); } catch (e) { /* 막힘 */ }
      }
      questTick({ slug: slugNow(), win: !!r.win, best: !!r.best, daily: dayFirst }).forEach(x => rk.push(x)); // 주간 과제: 막 끝난 것이 있으면 점수 줄에 든다
      r.rank = rankAdd(rk, award);
      // 이 게임의 숙련: 이 게임에서 얻은 점수만 (과제와 '오늘 세 판'은 뺀다)
      d.gx = gx0 + rk.filter(x => x[1] > 0 && !/과제|세 판|의뢰|장 마침/.test(x[0])).reduce((a, x) => a + x[1], 0); save(d);
      r.star = { was: starOf(gx0).n, now: starOf(d.gx).n, s: starOf(d.gx) };
      if (HAS_DOM && r.rank && setGet().rank !== 0) { // 과제, 메달, 지난주 넘기는 위쪽 알림으로 (도장 알림 뒤에 차례로)
        const qd = rk.filter(x => x[2]).map(x => QUESTS[x[2]][1]), all = rk.some(x => x[0] === '과제 셋 모두'), rr = r.rank, notes = [];
        if (qd.length) notes.push(['📋', '주간 과제 ' + (all ? '셋을 모두 끝냈다' : '하나를 끝냈다'), qd.join(' · ') + ' · +' + (qd.length * 30 + (all ? 40 : 0)) + '점']);
        if (rr.medal >= 0) notes.push([MEDALS[rr.medal][0], '이번 주 ' + MEDALS[rr.medal][1], '이번 주에 ' + MEDALS[rr.medal][2] + '점을 넘었다']);
        else if (rr.beat) notes.push(['📈', '지난주의 나를 넘었다', '이번 주 ' + rr.wp + '점']);
        if (notes.length) setTimeout(() => notes.forEach(n => topNote(n[0], n[1], n[2], false, 3200)), 1500);
      }
      r.rep = repAdd(r); logAdd(r, dayFirst, r.rep);
      lastFinish = Date.now(); lastResult = r; lastCur = cur;
      if (HAS_DOM) celebrate(r);
      say('판이 끝났다.' + (r.score !== null && r.score !== undefined ? ' 기록 ' + fmt(r.score) + (r.unit || '') + '.' : '') + (r.hit ? (r.best ? ' 새 최고 기록.' : ' 첫 기록.') : '') + (r.rank && setGet().rank !== 0 ? ' 랭크 점수 ' + r.rank.n + '점.' + (r.rank.up ? ' 랭크가 올랐다. ' + r.rank.now.label + '.' : '') : ''));
      liveNow = null; liveHold = 0; banner(); // 대결방 줄도 이 판 기록으로 새로 쓴다;
      if (overlayEl && overlayEl.classList.contains('show') && !overlayEl.querySelector('.stdg-rec')) { const ov = overlayEl; resultSaved = [ov.querySelector('h2').textContent, ov.querySelector('p').textContent, null]; addRoundButtons(ov.querySelector('.controls')); resultFrame(ov); lastFinish = 0; }
    },
    best(value, dir, unit) {
      if (PASS || REPLAY) return false; /* 손님 판은 내 최고에 넣지 않는다 */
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
    // 친구 부르기 / 기록표 보내기: 방 코드와 기록표가 담긴 링크, QR, 같이 시작 (초대 창)
    sendChallenge() { invite(); },
    invite,
    // 턴 겨루기: 링크로 한 수씩 (STDG.mail.load / create / sent / done / leave / open / now / list)
    mail: mailApi,
    // 첫 화면의 겨루기 창이 고른 방식: 주소의 vs= 가 two 면 한 기기에서 둘이, mail 이면 링크로 한 수씩
    vsMode() { const v = Q.get('vs'); return v === 'two' || v === 'mail' ? v : null; },
    qr: qrCanvas, qrMake,
    // 첫 화면용: 방 코드 풀기, 이 기기의 대결방 목록, 방 주소
    room: {
      decode: decodeRoom,
      encode: encodeRoom,
      has: sl => !!sl && ROOM_GAMES.some(g => g[0] === sl),
      // 새 방 (첫 화면의 겨루기 창): 아무 판 하나를 골라 방 코드를 만든다
      make(sl) { const g = sl && ROOM_GAMES.find(x => x[0] === sl); return g ? encodeRoom(sl, g[2] || null, null, Math.floor(Math.random() * SEEDS)) : null; },
      // 첫 화면에서 초대 창을 띄운다 (기록 없이 방만). name: 게임 이름
      invite(code, name, back) {
        const rm = decodeRoom(code); if (!rm) return null;
        return roomSheet({ slug: rm.slug, game: name || rm.slug, code: rm.code, r: null, emo: '', back, backLabel: back ? '뒤로' : '닫기', enter: q => 'games/' + rm.slug + '/index.html?room=' + rm.code + (q ? '&at=' + q : '') });
      },
      dayMode: s => (ROOM_GAMES.find(g => g[0] === s) || [])[2] || null, // 오늘의 게임 방에 담을 기본 고르기
      list() { const all = rooms(); return Object.keys(all).map(k => Object.assign({ code: k }, all[k])).sort((a, b) => b.t - a.t); },
      url(code) { const rm = decodeRoom(code); if (!rm) return null; const room = roomGet(rm.code); return 'games/' + rm.slug + '/index.html?room=' + rm.code + (room && room.rows && room.rows.length ? '&r=' + encodeURIComponent(rowsStr(room.rows)) + (room.d === 'low' ? '&d=l' : '') + (room.u ? '&u=' + encodeURIComponent(room.u) : '') : ''); },
    },

    overlay(title, text, buttons, opt) {
      if (REPLAY) return;
      const el = ensureOverlay();
      el.querySelector('h2').textContent = title;
      el.querySelector('p').textContent = text || '';
      el.querySelector('.stdg-extra').innerHTML = '';
      el.querySelector('.stdg-foot').innerHTML = '';
      el.classList.remove('stdg-inv'); el.querySelector('p').hidden = false;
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
      if (isResult && lastResult && lastResult.guest) { passFrame(el); lastFinish = 0; } /* 당번 정하기: 차례표와 넘기는 단추 */
      else if (isResult) { addRoundButtons(box); resultFrame(el); countUp(el.querySelector('p')); lastFinish = 0; } // 판이 끝난 뒤 처음 뜨는 알림에만
      if (!el.classList.contains('show')) { lastFocus = document.activeElement; shownAt = performance.now(); }
      if (!isResult) noteClear(); // 창을 열면 떠 있던 인사와 부탁은 거둔다 (창의 제목을 덮지 않게)
      el.classList.add('show'); if (stampEl && stampEl.classList.contains('show')) notePlace();
      const first = box.querySelector('.btn.primary') || box.querySelector('.btn');
      if (first) try { first.focus({ preventScroll: true }); } catch (e) { /* 옛 브라우저 */ }
    },
    hideOverlay() {
      if (!overlayEl || !overlayEl.classList.contains('show')) return;
      overlayEl.classList.remove('show');
      if (lastFocus && lastFocus.focus && document.contains(lastFocus)) try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* 옛 브라우저 */ }
    },
    // 손대기 전인가. 시계가 있는 게임은 이것이 참인 동안 시간을 세지 않는다: 규칙을 읽는 사이에 지지 않게.
    // 친구와 겨루는 판(방, 도전장)과 당번 정하기는 미리 풀어 둘 수 없게 판이 보일 때부터 센다
    held() { return HAS_DOM && !begun && !PASS && !(cur && cur.kind !== 'free' && CH && (CH.room || CH.target !== null || cur.kind === 'challenge')); },
    async share(text) {
      const url = slug ? link(shareRec()) : location.href.split('#')[0], body = gameName() + ' · STDGames\n' + text;
      if (navigator.share) { try { await navigator.share({ title: gameName(), text: body, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      STDG.toast(await copyText(body + '\n' + url) ? '결과와 주소를 복사했다. 붙여 넣어 보낸다.' : '복사가 막혔다. 주소창의 주소를 보낸다.');
    },
    wipeAll() {
      try { Object.keys(localStorage).filter(k => k.startsWith('stdg')).forEach(k => localStorage.removeItem(k)); } catch (e) { /* 막힘 */ }
    },
    exportCode() {
      const o = {}; try { Object.keys(localStorage).filter(k => k.startsWith('stdg') && k !== PREFIX + 'ghost' && k !== PREFIX + 'rep').forEach(k => { o[k] = localStorage.getItem(k); }); /* 그림자와 복기 자국은 길어서 뺀다. 다시 하면 생긴다 */ } catch (e) { /* 막힘 */ }
      return 'STDG1:' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
    },
    importCode(code) {
      const m = String(code || '').trim().match(/^STDG1:([A-Za-z0-9+/=]+)$/); if (!m) return -1;
      let o; try { o = JSON.parse(decodeURIComponent(escape(atob(m[1])))); } catch (e) { return -1; }
      let n = 0; const games = new Set(), known = HAS_DOM && window.STDG_GAMES ? new Set(window.STDG_GAMES.map(g => g.slug)) : null;
      for (const [k, v] of Object.entries(o)) if (k.startsWith('stdg') && typeof v === 'string') { try { localStorage.setItem(k, v); n++; const g = k.split(':')[1]; if (k.split(':').length === 2 && g && (!known || known.has(g))) games.add(g); } catch (e) { /* 막힘 */ } }
      try { if (!(PREFIX + 'remade' in o)) localStorage.removeItem(PREFIX + 'remade'); } catch (e) { /* 막힘 */ } remade();
      STDG.importedGames = games.size; // 기록이 담긴 게임 수 (첫 화면 알림에 쓴다)
      return n;
    },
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
    emojiText: () => emojiText(lastResult), spark, timeTxt,
    hash: hashStr,
  };
})();
