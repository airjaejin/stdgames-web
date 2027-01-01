







(function (root) {
  const P = 'stdg:', J = s => { try { return JSON.parse(s); } catch (e) { return null; } }, isO = o => !!o && typeof o === 'object' && !Array.isArray(o), O = o => isO(o) ? o : {}, N = x => Math.max(0, Math.floor(+x || 0));
  const FIX = new Set('log rep ghost rooms series friends open stamps rank journey gift week dev peers me nick anon remade v err pass shown wkseen sw probe'.split(' '));
  const better = (a, b, dir) => typeof b !== 'number' || (typeof a === 'number' && (dir === 'low' ? a < b : a > b)), nm = s => String(s || '').replace(/[<>~*]/g, '').trim().slice(0, 12);
  const uni = (a, b) => [...new Set([].concat(Array.isArray(a) ? a : [], Array.isArray(b) ? b : []))], keys = (...a) => [...new Set(a.flatMap(o => Object.keys(o)))];
  const isGame = (k, v) => /^stdg:[a-z0-9-]+$/.test(k) && !FIX.has(k.slice(5)) && isO(v) && typeof v.finishes === 'number';
  const gxOf = d => typeof d.gx === 'number' ? d.gx : (d.finishes || 0) * 5 + (d.wins || 0) * 5 + (d.finishes > 0 ? 20 : 0);
  const CNT = [d => N(d.starts), d => N(d.finishes), d => N(d.wins), gxOf, d => N(d.cl)], KEY = ['starts', 'finishes', 'wins', 'gx', 'cl'];



  function blend(a, b, f, at) {
    at = at || ''; if (a === undefined || a === null) { a = b; b = undefined; } if (a === undefined || a === null) return a;
    if (typeof a === 'number') return f(a, typeof b === 'number' ? b : undefined, at);
    if (Array.isArray(a)) { const c = Array.isArray(b) ? b : []; return Array.from({ length: Math.max(a.length, c.length) }, (_, i) => blend(a[i], c[i], f, at + '/' + i)); }
    if (isO(a)) { const c = O(b), o = {}; for (const k of keys(a, c)) o[k] = blend(a[k], c[k], f, at + '/' + k); return o; }
    return a;
  }
  const each = f => (a, b) => blend(a, b, (x, y) => y === undefined ? x : f(x, y)), lo = each((x, y) => x > 0 && y > 0 ? Math.min(x, y) : Math.max(x, y)), hi = each(Math.max), or = each((x, y) => x | y);
  const REC = /^(box-claim|cham-gonu|cross-block|fading-omok|first-capture|gonu|hex-sweeper|mini-checkers|mixed-chess|nine-boards|pick-yut|pop-four|seed-sow|shrink-omok|trap-fox):rec$/, TOP = /\/(best|top)$/;
  const later = (a, b) => b.date > a.date || (b.date === a.date && b.streak > a.streak) ? b : a, part = (...f) => (a, b) => { const o = Object.assign({}, a); for (const [k, g] of f) if (k in a || k in b) o[k] = g(a[k], b[k]); return o; };
  const OWN = [
    [/^((crumble-push|river-cross|switch-escape|matchsticks):progress|slide-out:solved|budget-merge:rec|slide-blocked:best|one-stroke:mixBest|(island-bridge|one-stroke|rect-split|sudoku|sum-cross):bestTime|lights-off:bestMoves|(cross-math|house-clues):best)$|^shuffled-nonogram:done:|^(color-link|crown-zones|clue-rooms|disc-move|hex-sweeper|hidden-ships|light-bend|mine-trap|mobile-balance|number-hunt|peg-jump|room-loop|rule-sudoku):best:/, lo],
    [/^(clump-pop:best|arrow-escape:prog|gap-flyer:far|hidden-rule:streak|pin-circle:unlocked|(lights-off|one-stroke):cleared|mine-rules:(stars|seen|tips)|mine-path:(rounds|steps)|cross-math:runBest|mobile-balance:solved|(janggi-mate|solo-capture):done|shuffled-nonogram:tips)$|^(n-back|rule-dice):best:|^n-back:prac$|^mine-rules:free:|^(clue-rooms|domino-zones):wins:/, hi],
    [/^omok-puzzle:(stars|daily)$/, or],
    [/^(bubble-pick|dot-chain|pipe-flip):progress$/, part(['done', uni], ['best', hi])],
    [/^mix-pour:prog:/, part(['stars', hi])], [/^fake-coin:save$/, part(['done', hi])], [/^(make-number|liar-baseball):save$/, part(['best', lo])],
    [/^picture-cards:data$/, part(['best', lo], ['album', (a, b) => { a = O(a); b = O(b); const o = Object.assign({}, b, a); for (const k of Object.keys(o)) if (isO(a[k]) && isO(b[k])) o[k] = Object.assign({}, a[k], { sizes: lo(O(a[k].sizes), O(b[k].sizes)) }); return o; }])],
    [/^think-ladder:save$/, (a, b) => (b.tier | 0) * 1000 + (b.guests | 0) > (a.tier | 0) * 1000 + (a.guests | 0) ? b : a],
    [/^mine-path:best$/, (a, b) => b.n > a.n || (b.n === a.n && b.t < a.t) ? b : a], [/^memory-cards:best:/, (a, b) => b.tries < a.tries || (b.tries === a.tries && b.time < a.time) ? b : a],
    [/^(mine-path|mine-rules|rule-sudoku):daily$/, later], [/^(cross-math|house-clues):daily$/, (a, b) => b > a ? b : a],
  ];
  const ownOf = s => { const x = OWN.find(o => o[0].test(s)); return x && x[1]; };

  const BEST = { 'crumble-push': 'high', 'lights-off': 'high', matchsticks: 'high', 'one-stroke': 'high', 'river-cross': 'high', 'slide-out': 'high', 'switch-escape': 'high', 'hidden-rule': 'low' };


  function totals(m) {
    const t = {}, put = (k, n) => { if (n > 0) t[k] = n; };
    for (const k of Object.keys(m)) {
      const v = J(m[k]), s = k.slice(5);
      if (isGame(k, v)) CNT.forEach((f, i) => put('g/' + s + '/' + i, f(v))); else if (k.startsWith(P) && REC.test(s) && v) blend(v, undefined, (x, y, at) => { if (!TOP.test(at)) put('r/' + s.split(':')[0] + at, N(x)); return x; });
    }
    const r = O(J(m[P + 'rank'])), st = O(J(m[P + 'stamps'])); put('p', N(r.p)); if (r.w) put('w/' + r.w, N(r.wp)); for (const x of Array.isArray(r.h) ? r.h : []) if (Array.isArray(x)) put('w/' + x[0], N(x[1]));
    put('b', N(st.bests)); put('c', N(typeof st.cb === 'number' ? st.cb : st.bests));
    const y = O(O(J(m[P + 'log'])).y); for (const yy of Object.keys(y)) for (const s of Object.keys(O(y[yy]))) put('y/' + yy + '/' + s, N(y[yy][s]));
    return t;
  }
  const zip = (a, b, f) => { const o = {}; for (const k of keys(a, b)) { const n = f(a[k] || 0, b[k] || 0); if (n > 0) o[k] = n; } return o; };
  const add = (a, b) => zip(a, b, (x, y) => x + y), sub = (a, b) => zip(a, b, (x, y) => x - y), max = (a, b) => zip(a, b, Math.max), min = (a, b) => zip(a, b, Math.min);
  function parts(m) { const q = O(J(m[P + 'peers'])), of = Object.assign({}, O(q.of)); let own = totals(m); for (const d of Object.keys(of)) own = sub(own, O(of[d])); return { of, base: O(q.base), os: Array.isArray(q.os) ? q.os : [], own }; }

  const byDay = (a, b, f) => { const o = Object.assign({}, a); for (const d of Object.keys(b)) o[d] = d in o ? f(o[d], b[d]) : b[d]; return o; };
  const lastDays = (o, n) => { const k = Object.keys(o).sort(); for (const x of k.slice(0, Math.max(0, k.length - n))) delete o[x]; return o; };

  const bag = (a, b, id) => { const c = {}, out = []; for (const L of [a, b]) { const n = {}; for (const x of L) { const k = id(x); n[k] = (n[k] || 0) + 1; if (n[k] > (c[k] || 0)) { c[k] = n[k]; out.push(x); } } } return out; };
  const list = x => Array.isArray(x) ? x : [], has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

  function game(a, b, slug) {
    const nw = (b.last || 0) > (a.last || 0) ? b : a, od = nw === a ? b : a, o = Object.assign({}, od, nw), dir = nw.fdir || od.fdir || nw.dir || 'high', same = !od.fdir || !nw.fdir || (od.fdir === nw.fdir && (od.unit || '') === (nw.unit || ''));
    const A = O(a.daily), B = O(b.daily), pick = (x, y) => better(y, x, dir) ? y : x;
    o.days = uni(a.days, b.days).sort(); o.daily = byDay(A, B, pick);
    if (a.late || b.late) { o.late = byDay(O(a.late), O(b.late), pick); for (const d of Object.keys(o.late)) if (d in o.daily) delete o.late[d]; }
    if (a.dtime || b.dtime) { o.dtime = {}; for (const d of keys(O(a.dtime), O(b.dtime))) { const v = d in o.daily ? o.daily[d] : O(o.late)[d], from = (A[d] === v || O(a.late)[d] === v) && O(a.dtime)[d] ? a : b, s = O(from.dtime)[d] || O(a.dtime)[d] || O(b.dtime)[d]; if (s) o.dtime[d] = s; } }
    if (a.ds || b.ds) o.ds = lastDays(byDay(O(a.ds), O(b.ds), Math.max), 60);
    if (a.dw || b.dw) { const D = O(a.dw), E = O(b.dw), at = (x, w, d) => d in w ? w[d] | 0 : (O(x.ds)[d] | 0) || (d in O(x.daily) || d in O(x.late) ? 1 : 0); o.dw = {}; for (const d of keys(D, E)) o.dw[d] = Math.max(at(a, D, d), at(b, E, d)); o.dw = lastDays(o.dw, 60); }
    if (typeof od.best === 'number' && better(od.best, nw.best, BEST[slug] || nw.dir || dir)) o.best = od.best;
    if (a.so || b.so) o.so = hi(O(a.so), O(b.so));
    if (same) {
      if (typeof od.fbest === 'number' && better(od.fbest, nw.fbest, dir)) { o.fbest = od.fbest; o.fdir = od.fdir; }
      const s1 = x => list(x).filter(y => Array.isArray(y) && typeof y[0] === 'number');
      if (a.top || b.top) o.top = bag(s1(a.top), s1(b.top), x => x[0] + '|' + x[1]).sort((x, y) => dir === 'low' ? x[0] - y[0] : y[0] - x[0]).slice(0, 5);
      if (Array.isArray(a.wb) && Array.isArray(b.wb)) o.wb = a.wb[0] === b.wb[0] ? (better(b.wb[1], a.wb[1], dir) ? b.wb : a.wb) : a.wb[0] > b.wb[0] ? a.wb : b.wb;
      if (a.mb || b.mb) o.mb = byDay(O(a.mb), O(b.mb), (x, y) => !Array.isArray(x) ? y : !Array.isArray(y) || x[1] !== y[1] ? x : [better(y[0], x[0], x[1]) ? y[0] : x[0], x[1], Math.max(x[2] | 0, y[2] | 0)]);
      if (a.rv || b.rv) o.rv = Math.max(a.rv | 0, b.rv | 0);
      o.recent = bag(list(a.recent), list(b.recent), x => x && x.t + '|' + x.s).filter(x => x && typeof x.t === 'string').sort((x, y) => x.t < y.t ? 1 : x.t > y.t ? -1 : 0).slice(0, 5);
    }
    for (const k of ['tf', 'tb']) if (Array.isArray(a[k]) && Array.isArray(b[k])) o[k] = a[k][0] === b[k][0] ? [a[k][0], Math.max(a[k][1], b[k][1])] : a[k][0] > b[k][0] ? a[k] : b[k];
    if (a.last || b.last) o.last = Math.max(a.last || 0, b.last || 0); return o;
  }

  function folk(a, b, mine) {
    const o = {}, ids = x => [].concat(x.id || []).filter(t => typeof t === 'string'), two = (p, q) => {
      const n = (q.t || 0) > (p.t || 0) ? q : p, l = n === p ? q : p, v = (q.pt || 0) > (p.pt || 0) ? q : p, r = Object.assign({}, l, n, { r: Object.assign({}, l.r, n.r), m: Object.assign({}, l.m, n.m) }), id = uni(ids(p), ids(q)), rn = Object.assign({}, l.rn, n.rn), tp = byDay(O(p.tp), O(q.tp), Math.max);
      for (const x of ['p', 'pt', 'wp', 'wk']) if (x in v) r[x] = v[x]; if (id.length) r.id = id; if (Object.keys(rn).length) r.rn = rn; if (Object.keys(tp).length) r.tp = tp; if (!n.x) delete r.x; return r;
    };
    for (const src of [a, b]) for (const k0 of Object.keys(src)) {
      let q = src[k0]; const k = nm(k0); if (!k || !isO(q)) continue; const all = ids(q), his = all.filter(t => !mine.includes(t)); if (all.length && !his.length) continue; if (all.length) q = Object.assign({}, q, { id: his }); o[k] = has(o, k) ? two(o[k], q) : q;
    }
    for (const t of new Set(Object.values(o).flatMap(ids))) {
      const ks = Object.keys(o).filter(k => ids(o[k]).includes(t)).sort((x, z) => (o[z].t || 0) - (o[x].t || 0)); if (ks.length < 2 || ks.some(k => ids(o[k]).length > 1)) continue; const to = ks[0];
      for (const k of ks.slice(1)) { const q = o[k], rn = Object.assign({}, q.rn); for (const c of Object.keys(O(q.r)).concat(Object.keys(O(q.m)))) if (!rn[c]) rn[c] = [t, k]; o[to] = two(o[to], Object.assign({}, q, { rn })); o[to].was = k; delete o[k]; }
    }
    for (const k of Object.keys(o).sort((x, z) => (o[z].t || 0) - (o[x].t || 0)).slice(30)) delete o[k]; return o;
  }

  function week(a, b, me, tags) {
    const G1 = O(a.g), G2 = O(b.g), g = {}, row = (p, q) => { if (!Array.isArray(p) || !Array.isArray(q)) return p || q; const k = x => x[0] + '~' + x[2], n = q[3] !== p[3] ? (q[3] > p[3] ? q : p) : k(q) > k(p) ? q : p; return [n[0], [...String(p[1])].map((c, i) => c > String(q[1])[i] ? c : String(q[1])[i]).join(''), n[2], n[3]]; };
    for (const id of keys(G1, G2)) { const p = O(G1[id]), q = O(G2[id]), n = (q.t || 0) > (p.t || 0) ? q : p, c = (q.c || '') > (p.c || '') ? q : p, h = ((q.h || [])[1] || 0) > ((p.h || [])[1] || 0) ? q.h : p.h, w = {}; for (const m of keys(O(p.w), O(q.w))) w[m] = p.c >= m && !(q.c >= m) ? O(p.w)[m] || {} : q.c >= m && !(p.c >= m) ? O(q.w)[m] || {} : byDay(O(O(p.w)[m]), O(O(q.w)[m]), row); g[id] = Object.assign({}, n, { w }, c.c ? { c: c.c, r: c.r } : {}, h ? { h } : {}); }
    for (const id of Object.keys(g).sort((x, z) => (g[z].t || 0) - (g[x].t || 0)).slice(3)) delete g[id];
    const o = Object.assign({}, b, a, { g, f: byDay(O(a.f), O(b.f), (x, y) => list(x)[2] ? x : y), o: uni(uni(a.o, b.o), tags).filter(t => t !== me) }); return o;
  }
  const newest = (a, b, n) => { const o = byDay(a, b, (p, q) => (q && q.t || 0) > (p && p.t || 0) ? q : p); for (const k of Object.keys(o).sort((x, z) => (O(o[z]).t || 0) - (O(o[x]).t || 0)).slice(n)) delete o[k]; return o; };
  const day = t => { const D = new Date(t); return D.getFullYear() + '-' + String(D.getMonth() + 1).padStart(2, '0') + '-' + String(D.getDate()).padStart(2, '0'); };

  function seedRank(m) { let p = 0; const c = {}; for (const k of Object.keys(m)) { const v = J(m[k]); if (isGame(k, v)) { p += N(v.finishes) * 5 + N(v.wins) * 5 + (v.finishes > 0 ? 20 : 0); for (const d of Object.keys(O(v.daily))) c[d] = (c[d] || 0) + 1; } } for (const d in c) p += c[d] * 10 + (c[d] >= 3 ? 20 : 0); return p + N(O(J(m[P + 'stamps'])).bests) * 15; }



  function merge(mine, code, opt) {
    const known = (opt || {}).known || null, me = mine[P + 'dev'] || 'here', him = code[P + 'dev'] || 'old', out = Object.assign({}, mine); if (him === me) return { same: true, out };
    if (!code[P + 'rank']) { const p = seedRank(code); if (p) code = Object.assign({}, code, { [P + 'rank']: JSON.stringify({ p }) }); }
    const g = k => J(mine[P + k]), h = k => J(code[P + k]), put = (k, v) => { out[P + k] = typeof v === 'string' ? v : JSON.stringify(v); };

    const A = parts(mine), B = parts(code), rows = k => list(O(k).a).filter(Array.isArray), la = rows(g('log')), lb = rows(h('log')), id = x => x.slice(0, 3).join('|'), ia = new Set(la.map(id)), ib = new Set(lb.map(id)), was = fin(totals(mine));

    let met = him in A.of || me in B.of; const seen = (L, s) => L.some(x => s.has(x));
    if ('old' in A.of && !('old' in B.of) && him !== 'old' && seen(A.os, ib)) { delete A.of.old; A.os = []; met = true; } if ('old' in B.of && !('old' in A.of) && seen(B.os, ia)) { delete B.of.old; B.os = []; met = true; }

    const third = Object.keys(A.of).some(d => d in B.of), twin = !met && !third && !A.base[him] && !B.base[me] && lb.some(x => !(x[4] & 256) && ia.has(id(x))), shared = B.base[me] || A.base[him] || (twin ? min(A.own, B.own) : null);
    const base = Object.assign({}, A.base); if (shared) base[him] = shared;
    const of = {}; for (const d of keys(A.of, B.of, { [him]: 1 })) if (d !== me) of[d] = max(O(A.of[d]), d === him ? (shared ? sub(B.own, shared) : B.own) : O(B.of[d]));
    let T = max(A.own, O(B.of[me])); for (const d of Object.keys(of)) T = add(T, of[d]);
    const os = him === 'old' ? lb.slice(-5).map(id) : A.os.length ? A.os : B.os; put('dev', me); put('peers', Object.assign({ of }, Object.keys(base).length ? { base } : {}, 'old' in of && os.length ? { os } : {}));

    for (const k of Object.keys(code)) {
      if (!k.startsWith(P)) continue; const v = J(code[k]), s = k.slice(5);
      if (isGame(k, v)) { const a = J(mine[k]); out[k] = JSON.stringify(isGame(k, a) ? game(a, v, s) : v); }
      else if (s.includes(':') && (!known || known.has(s.split(':')[0])) && !/:(hold$|thumb:)/.test(s)) {
        const a = J(mine[k]), f = ownOf(s); if (REC.test(s)) { if (a || v) out[k] = JSON.stringify(blend(a, v, (x, y, at) => at.endsWith('/top') ? Math.max(x, y || 0) : at.endsWith('/best') ? (y > 0 ? Math.min(x, y) : x) : T['r/' + s.split(':')[0] + at] || 0)); }
        else if (!(k in mine) || (f && a === null && v !== null)) out[k] = code[k]; else if (f && v !== null && typeof a === typeof v) out[k] = JSON.stringify(f(a, v));
      }
    }
    for (const k of Object.keys(out)) { const v = J(out[k]); if (isGame(k, v)) { const s = k.slice(5); KEY.forEach((f, i) => { const n = T['g/' + s + '/' + i] || 0; if (n || f in v) v[f] = n; }); out[k] = JSON.stringify(v); } }

    const L = O(g('log')), M = O(h('log')), a = bag(la, lb.map(x => /^r/.test(x[6] || '') ? x.slice(0, 6).concat(x[7] ? ['', x[7]] : []) : x), id).sort((x, y) => x[0] - y[0]);
    const cnt = {}, big = (p, q) => [Math.max(p[0], q[0]), Math.max(p[1], q[1])]; for (const x of a) { const c = cnt[day(x[0] * 1000)] = cnt[day(x[0] * 1000)] || [0, 0]; c[0]++; c[1] += Math.min(3600, x[3] | 0); }
    const y = {}; for (const k of Object.keys(T)) if (k.startsWith('y/')) { const [, yy, s] = k.split('/'); (y[yy] = y[yy] || {})[s] = T[k]; }
    if (a.length) put('log', Object.assign({ a: a.slice(-600), d: lastDays(byDay(byDay(O(L.d), O(M.d), big), cnt, big), 400) }, Object.keys(y).length ? { y } : {}));
    const R = O(g('rank')), S = O(h('rank')); if (T.p) {
      const w = [R.w, S.w].filter(Boolean).sort().pop(), wk = {}; for (const k of Object.keys(T)) if (k.startsWith('w/')) wk[k.slice(2)] = T[k];
      const r = Object.assign({}, S, R, { p: T.p, w, wp: wk[w] || 0, h: Object.keys(wk).filter(k => k !== w).sort().reverse().slice(0, 12).map(k => [k, wk[k]]), rm: Object.assign({}, O(S.rm), O(R.rm)) }); if (!w) delete r.w;
      if (w) { const D = new Date(w + 'T12:00:00'); D.setDate(D.getDate() - 7); r.lw = wk[day(D)] || 0; }
      const q = [R.q, S.q].filter(x => x && x.w === w); if (q.length === 2) { r.q = Object.assign({}, q[1], q[0], { c: hi(O(q[0].c), O(q[1].c)), done: Object.assign({}, q[1].done, q[0].done) }); if (q[0].all || q[1].all) r.q.all = 1; } else if (q.length) r.q = q[0]; else delete r.q;
      put('rank', r);
    }
    const s1 = O(g('stamps')), s2 = O(h('stamps')); if (g('stamps') || h('stamps')) put('stamps', Object.assign({}, s2, s1, { got: byDay(O(s1.got), O(s2.got), (m, n) => String(m) <= String(n) ? m : n), bests: T.b || 0, cb: T.c || 0, scene: list(s1.scene) }));
    const o1 = g('open'), o2 = h('open'); if (o1 || o2) { const u = f => uni(O(o1)[f], O(o2)[f]), picked = u('picked'); put('open', Object.assign({}, O(o2), O(o1), { picked, wish: u('wish').filter(x => !picked.includes(x)), keys: Math.max(O(o1).keys || 0, O(o2).keys || 0), all: !!(O(o1).all || O(o2).all), like: Object.assign({}, O(O(o2).like), O(O(o1).like)) })); }
    const j1 = g('journey'), j2 = h('journey'); if (j1 && j2) { const far = j => ((j.s2 || 0) * 2 + (j.d2 >= 0 ? j.done ? 2 : 1 : 0)) * 1e6   + (j.n || 0) * 100 + (j.done ? 50 : 0) + list(j.asks).filter(x => x && x.d).length, f = far(j2) > far(j1) ? j2 : j1; put('journey', Object.assign({}, f, { cards: uni(j1.cards, j2.cards) })); } else if (j2) put('journey', j2);
    const gm = [mine[P + 'gift'] || '', code[P + 'gift'] || ''].sort().pop(); if (gm) put('gift', gm);

    const r1 = O(g('rooms')), r2 = O(h('rooms')); if (keys(r1, r2).length) {
      const o = {}; for (const c of keys(r1, r2)) {
        const p = r1[c], q = r2[c]; if (!isO(p) || !isO(q)) { o[c] = p || q; continue; } const n = (q.t || 0) > (p.t || 0) ? q : p, dir = n.d === 'low' ? 'low' : 'high';
        const ak = Object.assign({}, q.nm, p.nm); if (p.me && q.me && p.me !== q.me) { delete ak[p.me]; for (const x of Object.keys(ak)) if (ak[x] === q.me) ak[x] = p.me; ak[q.me] = p.me; } const to = x => has(ak, x) ? ak[x] : x, m = new Map(), gh = {};
        for (const [x0, v] of list(p.rows).concat(list(q.rows))) { const x = to(x0); if (!m.has(x) || better(v, m.get(x), dir)) m.set(x, v); } for (const [x0, v] of Object.entries(O(q.gh)).concat(Object.entries(O(p.gh)))) { const x = to(x0); if (Array.isArray(v) && (!has(gh, x) || better(v[0], gh[x][0], dir))) gh[x] = v; }
        o[c] = Object.assign({}, p === n ? q : p, n, p.me ? { me: p.me } : {}, Object.keys(ak).length ? { nm: ak } : {}, Object.keys(gh).length ? { gh } : {}, { rows: [...m.entries()].sort((x, z) => dir === 'low' ? x[1] - z[1] : z[1] - x[1]) });
      }
      put('rooms', newest(o, {}, 40));
    }
    const e1 = O(g('series')), e2 = O(h('series')); if (keys(e1, e2).length) put('series', newest(e1, e2, 12));

    const tags = [mine[P + 'me'], code[P + 'me']].filter(Boolean), more = fin(B.own) > fin(A.own); if (tags.length) out[P + 'me'] = tags.length < 2 || !more ? tags[0] : tags[1];
    { const w1 = g('week'), w2 = h('week'); if (w1 || w2) put('week', week(O(w1), O(w2), out[P + 'me'], tags)); }
    const f1 = O(g('friends')), f2 = O(h('friends')); if (keys(f1, f2).length) put('friends', folk(f1, f2, tags));
    for (const k of ['nick', 'anon']) if (!mine[P + k] && code[P + k]) out[P + k] = nm(code[P + k]);
    { const a = O(J(mine['stdg-calm'])), b = O(J(code['stdg-calm'])), A = Array.isArray, o = Object.assign({}, a); for (const k of Object.keys(b)) { const x = b[k], y = a[k]; if (!A(x)) continue; if (!A(y)) { o[k] = x; continue; } const p = typeof x[1] === 'number' && (typeof y[1] !== 'number' || (y[2] === 'low' ? x[1] < y[1] : x[1] > y[1])) ? x : y; o[k] = [Math.max(x[0] | 0, y[0] | 0), p[1], p[2], p[3]]; } if (Object.keys(o).length) out['stdg-calm'] = JSON.stringify(o); }
    if (!mine['stdg-set'] && code['stdg-set']) out['stdg-set'] = code['stdg-set'];
    const m1 = O(J(mine['stdg-mail'])), m2 = O(J(code['stdg-mail'])), len = x => String(O(x).mv || '').split('.').filter(Boolean).length; if (keys(m1, m2).length) out['stdg-mail'] = JSON.stringify(newest(byDay(m1, m2, (p, q) => O(p).me === O(q).me && len(q) > len(p) ? Object.assign({}, q, { done: O(p).done || O(q).done ? 1 : 0 }) : p), {}, 20));
    return { out, twin, was, now: fin(T), p: T.p || 0 };
  }
  const fin = t => Object.keys(t).reduce((n, k) => n + (/^g\/.*\/1$/.test(k) ? t[k] : 0), 0);
  const api = { merge, totals, parts, ownOf, REC, BEST }; if (typeof module !== 'undefined') module.exports = api; else root.STDG_MERGE = api;
})(typeof window !== 'undefined' ? window : globalThis);
