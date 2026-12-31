

(function (root) {
  'use strict';

  const KEY = 'stdg:rate', SD = 150, Z = { 85: 1.036, 70: 0.524, 55: 0.126 }, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function toV(m, low, x) {
    const [a, b, c] = m, log = Math.min(a, b, c) > 0; if (log) x = Math.max(x, Math.min(a, b, c) / 8);
    const f = log ? Math.log : y => y, up = low ? x > b : x < b, p = up ? a : b, q = up ? b : c, base = up ? 750 : 1000;
    return p === q ? base : clamp(base + 250 * (f(x) - f(p)) / (f(q) - f(p)), 500, 1600);
  }
  function fromV(m, low, v) { const [a, b, c] = m, up = v < 1000, p = up ? a : b, q = up ? b : c, t = (v - (up ? 750 : 1000)) / 250; return Math.min(a, b, c) > 0 ? p * Math.pow(q / p, t) : Math.max(0, p + (q - p) * t); }
  const read = k => { try { return JSON.parse(root.localStorage.getItem(k)); } catch (e) { return null; } };

  const luck = n => SD * Math.min(1.9, .63 * Math.log(Math.max(1, n)));

  function seed() {
    let sum = 850 * 2, n = 2; try { for (let i = 0; i < root.localStorage.length; i++) { const k = root.localStorage.key(i), d = /^stdg:[a-z0-9-]+$/.test(k) && read(k); if (!d || !(d.finishes > 0) || typeof d.rv !== 'number') continue; sum += clamp([680, 875, 1125, 1320][clamp(d.rv | 0, 0, 3)] - luck(d.finishes), 600, 1320); n++; } } catch (e) {   }
    return sum / n;
  }
  let S = null;
  function load() { if (!S) { S = read(KEY); if (!S || typeof S.g !== 'number' || !S.a || !S.n || !S.best) S = { g: seed(), vg: 9e4, a: {}, n: {}, best: {}, mode: 70 }; } return S; }
  function save() { try { root.localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {   } }
  const area = ar => S.a[ar] || (S.a[ar] = [0, 1e4, 0]), game = s => S.n[s] || (S.n[s] = [0, 6400]);
  const step = ar => clamp(Math.floor((S.g + area(ar)[0] - 600) / 75), 0, 14), name = i => i < 10 ? 10 - i + '급' : i - 9 + '단';

  function rival(slug, ar, m, low, mode) { load(); const v = clamp(S.g + area(ar)[0] + game(slug)[0] - Z[mode || S.mode] * SD, 600, 1500); return { v, rec: fromV(m, low, v), who: v < 875 ? 0 : v < 1125 ? 1 : 2 }; }
  function learn(slug, ar, e0, sd) {
    const A = area(ar), N = game(slug), R = S.g + A[0] + N[0], e = clamp(e0, R - 400, R + 400) - R, V = S.vg + A[1] + N[1] + sd * sd, kg = S.vg / V, ka = A[1] / V, kn = N[1] / V;
    S.g += kg * e; A[0] += ka * e; N[0] += kn * e; S.vg = Math.max(900, S.vg * (1 - kg)); A[1] = Math.max(900, A[1] * (1 - ka)); N[1] = Math.max(625, N[1] * (1 - kn));
  }

  function past(slug, ar, m, low, best, n) { load(); if (S.n[slug] || typeof best !== 'number') return; learn(slug, ar, toV(m, low, best) - luck(n), SD * 1.3); save(); }

  const done = (slug, ar, m, low, rec) => doneV(slug, ar, toV(m, low, rec), SD);

  const duel = (slug, ar, lv, s) => doneV(slug, ar, 500 + lv * 250 + (s - .5) * 400, 250);
  function doneV(slug, ar, x, sd) {
    load(); learn(slug, ar, x, sd); const A = area(ar), was = S.best[ar]; let up = false; A[2]++;
    if (A[2] >= 3) { const now = step(ar); if (was === undefined || now > was) { S.best[ar] = now; up = was !== undefined; } }
    save(); return { shown: S.best[ar] === undefined ? null : name(S.best[ar]), left: Math.max(0, 3 - A[2]), first: was === undefined && S.best[ar] !== undefined, up };
  }

  function near(slug, ar) { load(); const b = S.best[ar]; if (b === undefined || b > 13) return null; const at = 637 + b * 75; return S.g + area(ar)[0] < at ? null : { name: name(b + 1), v: clamp(at + 38 + game(slug)[0], 600, 1500) }; }
  const rate = { near, toV, fromV, rival, done, duel, past, seed, name, get: load, mode: m => { load(); S.mode = m; save(); }, reset() { S = null; try { root.localStorage.removeItem(KEY); } catch (e) {   } } };
  if (typeof module !== 'undefined' && module.exports) { module.exports = rate; return; }


  const D = document, H = D.documentElement, G = H.dataset.g, ROOT = D.currentScript.src.replace(/[^/]*$/, ''), N = 20, WHO = ['turtle', 'rabbit', 'fox'];

  const AR = { 'number-hunt': ['집중력'], sudoku: ['추리'], 'cross-math': ['셈'], 'hidden-ships': ['추리'], 'memory-cards': ['기억력', 1.7], 'color-link': ['공간'], 'slide-out': ['수읽기'], 'tower-stack': ['쉬어 가기'],
    'house-clues': ['추리'], 'clue-rooms': ['추리'], 'sum-cross': ['셈'], 'rule-sudoku': ['추리'], 'domino-zones': ['셈'], 'crown-zones': ['추리'], 'room-loop': ['추리'], 'rect-split': ['공간'], 'island-bridge': ['추리'], 'light-bend': ['공간'],
    'mobile-balance': ['셈'], 'make-number': ['셈'], 'shuffled-nonogram': ['추리'], 'mine-trap': ['추리'], 'hex-sweeper': ['추리'], 'number-match': ['셈'], 'spot-diff': ['집중력'], 'peg-jump': ['수읽기'], 'one-stroke': ['수읽기'],
    'lights-off': ['수읽기'], 'disc-move': ['수읽기'], 'crumble-push': ['수읽기'], 'river-cross': ['수읽기'], 'slide-blocked': ['공간'], 'picture-cards': ['공간'], 'mix-pour': ['수읽기'],
    'liar-baseball': ['추리', 1, 'solo'], matchsticks: ['셈', 1, 'solo'], 'hidden-rule': ['추리', 1, 'solo'], 'switch-escape': ['수읽기', 1, 'solo'], 'trap-fox': ['수읽기', 1, 'solo'], 'budget-merge': ['셈', 1, 'solo'],
    'block-count': ['공간'], 'paper-holes': ['공간'], 'pattern-iq': ['추리'], 'trick-quiz': ['추리'], 'five-lines': ['수읽기'], 'clump-pop': ['쉬어 가기'], 'match3-rush': ['쉬어 가기'], 'planet-merge': ['쉬어 가기'], 'n-back': ['기억력', 1, 'end'], reaction: ['순발력', 1, 'end'], 'light-order': ['기억력'],
    'firefly-watch': ['집중력'], 'rule-switch': ['순발력'], 'quick-math': ['셈'], 'gap-flyer': ['쉬어 가기'], 'ball-bricks': ['쉬어 가기'], 'spin-breaker': ['쉬어 가기'], 'tail-throw': ['쉬어 가기'], 'twin-snakes': ['쉬어 가기'], 'rule-dice': ['쉬어 가기'] }[G] || ('mixed-chess pop-four nine-boards shrink-omok line-flip bomb-flip fading-omok pick-yut gonu cham-gonu seed-sow first-capture box-claim cross-block mini-checkers'.split(' ').includes(G) ? ['둘이 두기'] : null);

  const T = { who: ['거북', '토끼', '여우'], i: ['거북이', '토끼가', '여우가'], o: ['거북을', '토끼를', '여우를'], me: '나', pass: '앞질렀다!', late: '먼저 가네?', left: ' 남음', in: ' 도착', to: '까지 ', win: ' 이겼다!', lose: ' 먼저 닿았다', fast: ' 더 빨랐다', ahead: ' 앞섰다', first: '급이 나왔다: ', rose: '급이 올랐다: ', big: '크게 이겼다. 다음은 ', easy: '다음은 ', keep: '그대로', dare: ' 맞수에게 도전', ask: '다음 맞수는', modes: [[85, '편하게'], [70, '딱 맞게'], [55, '아슬아슬']], slow: '10초를 넘긴 수 ', noRate: '번. 급에는 넣지 않았다', gap: ' 차이', same: '나도 ', tie: ' 똑같다!', wa: ['거북과', '토끼와', '여우와'], sayTie: ' 따라잡았다.', even: '따라잡았다!', sayPass: ' 앞질렀다.', sayLate: ' 앞서간다.', sayIn: ' 먼저 닿았다. 판은 끝까지 할 수 있다.', short: ' 모자랐다' };
  if (!AR || !root.STDG) { root.STDG_PACE = { rate, modes: T.modes, ask: T.ask }; return; } const X = root.STDG, still = () => matchMedia('(prefers-reduced-motion: reduce)').matches, set = () => X.settings.get(), num = v => (Math.round(v * 10) / 10).toLocaleString('ko-KR'),
    val = (v, u) => u !== '초' || v < 60 ? num(v) + u : Math.floor(v / 60) + ':' + String(Math.round(v) % 60).padStart(2, '0'), long = (v, u) => u !== '초' || v < 60 ? num(v) + u : Math.floor(v / 60) + '분' + (Math.round(v) % 60 ? ' ' + Math.round(v) % 60 + '초' : '');
  let lamp = 0, R = null, el = null, mine = 0, lead = 0, turnAt = 0, inAt = false, over = false, first = true, sayT = 0, inT = 0, seen = 0, ac = null, out = null, face0 = '';
  const kind = () => (X.roundInfo() || {}).kind || 'free', now = () => X.rivals.now();
  const usable = g => !!(g && g.m && !g.tip && !set().calm && !X.pass.on() && kind() !== 'challenge' && (G !== 'one-stroke' || g.unit === '초'));
  const whole = (g, x) => g.unit === '초' ? Math.max(1, Math.round(x)) : g.dir === 'low' ? Math.max(g.m[2], Math.round(x)) : Math.max(1, Math.round(x));
  const keyOf = g => g.m.join() + g.dir;
  function pick(g, back) {
    clearTimeout(inT); const low = g.dir === 'low', st = rate.get(), d = X.stats(), old = st.n[G] && st.n[G][2]; if (!st.n[G]) { const mb = d.mb && Object.values(d.mb).length === 1 ? Object.values(d.mb)[0] : null; if (mb && mb[1] === g.dir) rate.past(G, AR[0], g.m, low, mb[0], d.finishes); }
    if (back && old && old[0] === keyOf(g) && !g.bout) R = { key: old[0], rec: old[1], who: old[2], v: old[3] }; else { const r = rate.rival(G, AR[0], g.m, low); if (g.bout && !dare) { r.who = g.bout - 1; r.rec = g.m[r.who]; r.v = toV(g.m, low, r.rec); }   if (dare) { r.v = dare; r.rec = fromV(g.m, low, dare); r.who = dare < 875 ? 0 : dare < 1125 ? 1 : 2; } R = { key: keyOf(g), rec: whole(g, r.rec), who: r.who, v: r.v }; }
    const w = Array.from({ length: N }, () => .6 + Math.random() * .8), all = w.reduce((a, b) => a + b); let q = 0; R.at = [0].concat(w.map(x => (q += x) / all));
    R.low = low; R.sec = g.unit === '초'; R.u = g.unit || ''; R.top = 0; lead = 0; inAt = over = false; el && el.classList.toggle('pc-solo', low && !!AR[2]); seen = -1; first = true; mine = back ? mine : 0; face('hi'); if (el) el.classList.remove('pc-hot', 'pc-end'); say(''); tell();
  }
  const keep = () => { if (!R) return; const st = rate.get(), n = st.n[G] || (st.n[G] = [0, 6400]); n[2] = [R.key, R.rec, R.who, R.v]; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {   } };

  const walk = t => { t = clamp(t, 0, 1); let i = 0; while (i < N && R.at[i + 1] < t) i++; const a = R.at[i], b = R.at[Math.min(N, i + 1)], p = (i + (b > a ? (t - a) / (b - a) : 0)) / N; return Math.pow(Math.min(1, p), AR[1] || 1); };
  function make() {
    el = D.createElement('div'); el.className = 'pcr'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<span class="pc-t"><i class="pc-l">' + '<u></u>'.repeat(8) + '</i><i class="pc-r pc-foe"><b></b></i><i class="pc-r pc-me"><b></b></i></span><span class="pc-s"></span>'; el.querySelector('.pc-me b').textContent = T.me;
  }
  const put = (q, p, ms) => { const e = el.querySelector(q); if (still()) { p = Math.floor(p * N + 1e-6) / N; ms = 0; } e.style.transitionDuration = ms + 'ms'; e.style.transform = 'translateX(' + (clamp(p, 0, 1) * 100).toFixed(2) + '%)'; if (q === '.pc-me') lit(R.low ? p : p * 1.12); };

  const lit = p => { const n = AR[2] === 'solo' ? out && out.win ? 8 : 0 : Math.floor(clamp(p, 0, 1) * 8 + 1e-6); if (n !== lamp) { lamp = n; el.querySelectorAll('.pc-l u').forEach((e, i) => e.classList.toggle('on', i < n)); } };
  function face(m) { if (!R) return; const k = 'f_' + WHO[R.who] + '_' + m; if (!el || k === face0) return; face0 = k; el.querySelector('.pc-foe b').style.backgroundImage = 'url(' + ROOT + 'cast/' + k + '.webp), var(--stdg-f' + (R.who + 1) + ')'; }
  const text = t => { const s = el.querySelector('.pc-s'); if (s.textContent !== t) s.textContent = t; };
  let flash = ''; function say(t, m) { clearTimeout(sayT); flash = t; if (el) el.classList.toggle('pc-say', !!t); if (!t) return; if (m) face(m); sayT = setTimeout(() => { flash = ''; el.classList.remove('pc-say'); face('calm'); draw(); }, 1300); }
  const ctx = () => { ac = ac || new (root.AudioContext || root.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  const beep = (h, d, v, type) => { if (!set().sound) return; try { ctx(); const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime; o.type = type || 'sine'; o.frequency.value = h; a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a).connect(ac.destination); o.start(t); o.stop(t + d + .02); } catch (e) {   } }, buzz = x => { if (set().buzz && navigator.vibrate) try { navigator.vibrate(x); } catch (e) {   } };

  function next(v, g) { let n = R.who; while (R.rec <= v && n < 9) { n++; const w = g.m.findIndex(x => x > v); if (w < 0) { R.top = 1; return; } R.who = w; R.rec = g.m[w]; } tell(); }
  const tell = () => { try { dispatchEvent(new Event('stdg-pace')); } catch (e) {   } };
  function tick(v, g) {
    if (!R || over || v === null) return;
    if (AR[2] === 'end') { draw(); return; }
    if (!R.low) { if (v >= R.rec && !R.top) { if (!R.first) R.first = [R.rec, R.who]; const tie = Math.abs(v - R.rec) < .05; X.say(T.o[R.who] + (tie ? T.sayTie : T.sayPass)); say(tie ? T.even : T.pass, 'oops'); beep(880, .14, .07, 'triangle'); buzz(20); next(v, g); setTimeout(() => { if (!over) face('calm'); }, 1300); } draw(); return; }
    const foe = walk(v / R.rec), hot = v < R.rec && v / R.rec >= .8 && R.rec >= 5; el.classList.toggle('pc-hot', hot); if (hot && v !== seen) { if (!(set().sound && root.STDG_FEEL && STDG_FEEL('beat', ctx()))) { beep(70, .12, .22); setTimeout(() => { if (!over) beep(58, .12, .16); }, 170); } buzz(12); } seen = v;
    if (v < R.rec) { clearTimeout(inT); if (inAt && !R.sec) { inAt = false; el.classList.remove('pc-end'); } }
    else if (!inAt) { inAt = true; const go = () => { if (over || !inAt) return; el.classList.add('pc-end'); face('joy'); X.say(T.i[R.who] + T.sayIn); beep(230, .3, .08, 'triangle'); buzz(30); lead = -1; draw(); }; inT = setTimeout(go, R.sec ? 0 : 450); }
    turn(foe); draw();
  }
  function turn(foe) {
    if (AR[2]) return; const d = mine - foe, l = d > .02 ? 1 : d < -.02 ? -1 : 0; if (inAt || !l || l === lead || mine + foe < .1 || Date.now() - turnAt < 1500) return; if (lead) { turnAt = Date.now(); if (l > 0) { X.say(T.o[R.who] + T.sayPass); say(T.pass, 'oops'); beep(880, .12, .07, 'triangle'); } else { X.say(T.i[R.who] + T.sayLate); say(T.late, 'joy'); beep(300, .12, .07, 'triangle'); } buzz(20); } lead = l;
  }
  function draw() {
    if (!R || !el) return; const g = now(), v = g && g.live !== null ? g.live : 0, on = g && g.live !== null;
    if (over) { if (R.low) put('.pc-me', mine, 220); text(T.who[R.who] + ' ' + val(R.rec, R.u)); return; }
    if (R.low && AR[2] === 'end') { put('.pc-foe', mine, 220); text(T.who[R.who] + ' ' + val(R.rec, R.u)); return; }
    if (R.low) { put('.pc-foe', inAt ? 1 : on ? walk((R.sec ? v + 1 : v) / R.rec) : 0, R.sec ? 1000 : 300); put('.pc-me', mine, 220); }
    else { const top = Math.max(R.rec, v) * 1.12; put('.pc-foe', R.rec / top, 300); put('.pc-me', v / top, 300); }
    text(flash || (R.low ? inAt && el.classList.contains('pc-end') ? T.who[R.who] + T.in : el.classList.contains('pc-hot') ? val(R.rec - v, R.u) + T.left : T.who[R.who] + ' ' + val(R.rec, R.u) : R.top ? T.o[2] + T.sayPass.replace('.', '') : T.who[R.who] + T.to + num(R.rec - v) + R.u));
  }

  function row(box, g) {
    const on = usable(g); H.classList.toggle('pc-on', on); if (!on) { R = null; return; } if (!el) make(); if (el.parentNode !== box) box.append(el);
    if (!R || R.key !== keyOf(g)) { pick(g, g.live > 2); if (g.live > 0) { const p = D.querySelector('.topbar .stdg-prog'); if (p && !mine) mine = parseFloat(p.style.width) / 100 || 0; tick(g.live, g); } }
    draw();
  }
  function me(x) { mine = clamp(+x || 0, 0, 1); if (!R || over) return; const g = now(); if (R.low && g && g.live !== null) turn(walk(g.live / R.rec)); draw(); }

  const o = { start: X.start, goal: X.goal, live: X.live, progress: X.progress, finish: X.finish };
  X.start = function () { const x = o.start.apply(X, arguments), g = now(); mine = 0; out = null; if (usable(g)) { pick(g, false); draw(); } return x; };
  X.goal = function () { R = null; mine = 0; return o.goal.apply(X, arguments); };
  X.live = function (v) { o.live.call(X, v); const g = now(); if (R && g && usable(g)) { if (first && !over && typeof v === 'number') { first = false; dare = 0; const s = (rate.get().n[G] || [])[2]; if (R.low && v > 2 && s && s[0] === R.key && !g.bout) { R.rec = s[1]; R.who = s[2]; face('calm'); } else keep(); }   tick(typeof v === 'number' ? v : null, g); } };
  X.progress = function (x) { o.progress.call(X, x); if (typeof x === 'number') me(x); };
  X.finish = function (r) {
    grow = dare = 0; rated = null; const g0 = now(); if (g0 && g0.vs && !g0.m && r) duelEnd(g0, r);
    const g = g0, ok = R && usable(g) && r && typeof r.score === 'number' && !(r.help > 0) && !(g.dir === 'low' && r.win === false), free = kind() === 'free', f = !R ? null : R.low || !R.first ? [R.rec, R.who] : R.first; out = null;
    if (ok) { const win = R.low ? r.score <= R.rec && !(R.sec && inAt) : r.score >= f[0]; out = { win, who: f[1], rec: f[0], d: Math.abs(r.score - f[0]), low: R.low, u: R.u, m: g.m }; over = true; clearTimeout(inT); clearTimeout(sayT); flash = ''; el.classList.remove('pc-hot', 'pc-say'); face(win ? 'oops' : 'joy'); if (win && R.low) mine = 1; if (free) { rated = out.rate = rate.done(G, AR[0], g.m, g.dir === 'low', r.score); if (r.win) streak(win && toV(g.m, g.dir === 'low', r.score) - R.v > 200 ? 1 : 0); } draw(); if (win) { beep(660, .14, .08, 'triangle'); setTimeout(() => beep(880, .22, .08, 'triangle'), 130); } }
    return o.finish.apply(X, arguments);
  };


  let dare = 0, grow = 0, rated = null, slow = 0, step1 = null;
  const level = up => { for (const q of ['#lvSeg, #lvSel, #vsSel, #diffSeg, #tabs', '#sizeSeg, #nSeg, #seg']) for (const g of D.querySelectorAll(q)) {
    const sel = g.matches('select'), L = (sel ? [...g.options] : [...g.querySelectorAll('button')]).map((e, i) => ({ to: (sel ? e.textContent.split(' · ')[0] : (e.querySelector('b') || e.firstChild || e).textContent).trim(), on: sel ? i === g.selectedIndex : /true/.test(e.getAttribute('aria-pressed') + e.getAttribute('aria-checked')) || e.matches('.on, .active'), go() { if (sel) { g.selectedIndex = i; g.dispatchEvent(new Event('change', { bubbles: true })); } else e.click(); } })).filter(x => x.to && !/^(오늘|끝없이|둘이서|링크|새 문제|무작위|컴퓨터와|내가|탑$)/.test(x.to));
    if (L.length < 2) continue; const at = L.findIndex(x => x.on); return at < 0 ? null : L[at + up] || null; } return null; };
  function streak(x) {
    const st = rate.get(), b = st.b || (st.b = {}), was = b[G] | 0; b[G] = x && was * x >= 0 ? was + x : x; step1 = null;
    if (Math.abs(b[G]) >= 2 && !(st.k && st.k[G])) { step1 = level(b[G] > 0 ? 1 : -1); grow = b[G]; b[G] = 0; if (step1) try { const d = JSON.parse(localStorage.getItem('stdg:' + G)); if (d && Array.isArray(d.sk)) { d.sk = [d.sk[0], 0, 0]; localStorage.setItem('stdg:' + G, JSON.stringify(d)); } } catch (e) {   } }
    put2();
  }
  const put2 = () => { try { localStorage.setItem(KEY, JSON.stringify(rate.get())); } catch (e) {   } };
  function duelEnd(g, r) {
    if (g.off || g.tip || r.help > 0 || set().calm || X.pass.on() || kind() !== 'free' || (r.win === undefined && !r.draw)) return; const n = slow; slow = 0;
    if (n > 2 && r.win) { rated = { slow: n }; return; } rated = rate.duel(G, AR[0], g.vs, r.draw ? .5 : r.win ? 1 : 0); streak(r.draw ? 0 : r.win ? 1 : -1);
  }

  if (AR[0] === '둘이 두기') { let at = 0, was = null, el2 = null; setInterval(() => {
    const g = now(), s = D.querySelector('.side.on'), on = g && g.vs && !g.off && rate.get().mode === 55 && !set().calm && !X.pass.on() && !X.held() && !D.hidden && !D.querySelector('.overlay.show') && s && s.dataset.face !== 'foe'; if (!on) { if (el2) el2.remove(); el2 = was = null; return; }
    if (was !== s) { was = s; at = Date.now(); } const t = 10 - Math.floor((Date.now() - at) / 1000); if (t < 0) return; if (!el2) { el2 = D.createElement('b'); el2.className = 'pc-ten'; el2.setAttribute('aria-hidden', 'true'); } if (el2.parentNode !== s) s.append(el2); if (el2.textContent === String(t)) return;
    el2.textContent = t; el2.classList.toggle('hot', t < 4); if (t === 5) X.say('5초 남았다'); if (t < 4 && t) beep(70, .12, .2); if (!t) { slow++; beep(230, .25, .07, 'triangle'); } }, 200); }

  function more(card, r) {
    const old = card.querySelector('.pc-more'); if (old) old.remove(); if (r.calm) return; const st = rate.get(), e = D.createElement('div'), after = card.querySelector('.pc-res') || card.querySelector('.stdg-top') || card.querySelector('h2'), btn = (t, f, on) => { const b = D.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = t; if (on !== undefined) b.setAttribute('aria-pressed', String(on)); b.onclick = f; e.append(b); return b; }; e.className = 'pc-more';
    if (rated && rated.slow) e.textContent = T.slow + rated.slow + T.noRate;
    else if (rated && (rated.first || rated.up) && set().rank && AR[0] !== '쉬어 가기') { e.dataset.up = 1; e.textContent = '🎩 ' + AR[0] + ' ' + (rated.first ? T.first : T.rose) + rated.shown; beep(660, .14, .08, 'triangle'); setTimeout(() => beep(990, .24, .08, 'triangle'), 140); }
    else if (grow && step1) {
      const s = step1, p = [...card.querySelectorAll('.btn.primary')].pop(), t = D.createElement('span'); let go = true; t.textContent = (grow > 0 && AR[0] !== '둘이 두기' ? T.big : T.easy) + s.to; e.append(t); btn(T.keep, () => { go = false; st.k = st.k || {}; st.k[G] = 1; put2(); e.remove(); if (p) p.focus(); }); if (!p) return; p.addEventListener('click', () => { if (go) { go = false; setTimeout(s.go, 0); } });
    } else if (!st.q && !r.named && Object.values(st.a).reduce((a, x) => a + x[2], 0) >= 3) { const t = D.createElement('span'); t.textContent = T.ask; e.append(t); T.modes.forEach(([m, n]) => btn(n, ev => { rate.mode(m); st.q = 1; put2(); e.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === ev.currentTarget))); }, st.mode === m)); e.dataset.ask = 1; }
    else if (out && out.win && rated && set().rank && AR[0] !== '쉬어 가기' && rate.near(G, AR[0])) { const n = rate.near(G, AR[0]), p = [...card.querySelectorAll('.btn.primary')].pop(); if (!p) return; btn(n.name + T.dare, () => { dare = n.v; p.click(); }); e.dataset.dare = 1; }
    else return;
    after.after(e); if (e.dataset.ask || e.dataset.dare) requestAnimationFrame(() => requestAnimationFrame(() => { if (card.scrollHeight > card.clientHeight + 1) e.remove(); else if (e.dataset.ask) { st.q = 1; put2(); } }));
  }

  function res(card, r) { const y = res0(card, r); more(card, r); return y; }
  function res0(card, r) {
    const x = out, was = card.querySelector('.pc-res'); if (was) was.remove(); if (!x || r.calm || r.help > 0) return false; const tie = x.d < .05  , h = card.querySelector('h2'), p = D.createElement('div'), f = D.createElement('i'), t = D.createElement('span');
    h.textContent = tie ? T.wa[x.who] + T.tie : x.win ? T.o[x.who] + T.win : x.low ? T.i[x.who] + (AR[2] === 'end' ? T.fast : T.lose) : T.who[x.who] + T.to + num(x.d) + x.u; p.className = 'pc-res'; p.dataset.win = x.win ? 1 : 0; f.style.backgroundImage = 'url(' + ROOT + 'cast/f_' + WHO[x.who] + '_' + (x.win ? 'oops' : 'joy') + '.webp), var(--stdg-f' + (x.who + 1) + ')';
    t.textContent = T.who[x.who] + ' ' + long(x.rec, x.u) + ' · ' + (tie ? T.same + long(x.rec, x.u) : long(x.d, x.u) + (x.win ? T.ahead : x.low ? T.gap : T.short)); p.append(f, t); (card.querySelector('.stdg-top') || h).after(p); card.querySelectorAll('.stdg-opp:not(:has(small))').forEach(e => { e.hidden = true; }); return true;
  }
  root.STDG_PACE = { row, me, res, rate, won: () => !!(out && out.win), get now() { return R && { rec: R.rec, who: R.who, v: R.v, at: R.at.slice(), in: inAt, lead, mine, out }; } };
})(typeof window !== 'undefined' ? window : globalThis);
