
(function () {
  if (window.STDG_DEMO) return; var K = 'stdg-demo', raw = null, late = 0; try { raw = sessionStorage.getItem(K); } catch (e) {   } if (!raw) return;
  var own = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); }, keep = function () { late = 0; try { sessionStorage.setItem(K, JSON.stringify(Object.assign({}, box))); } catch (e) {   } }, soon = function () { if (!late) late = setTimeout(keep, 0); };
  var box = Object.create({ getItem: function (k) { return own(this, k) ? this[k] : null; }, setItem: function (k, v) { this[k] = String(v); soon(); }, removeItem: function (k) { delete this[k]; soon(); }, clear: function () { for (var k in this) if (own(this, k)) delete this[k]; soon(); }, key: function (i) { return Object.keys(this)[i] || null; }, get length() { return Object.keys(this).length; } });
  try { Object.assign(box, JSON.parse(raw)); Object.defineProperty(window, 'localStorage', { value: box, configurable: true }); } catch (e) { return; }
  if (window.localStorage !== box) return; addEventListener('pagehide', keep); window.STDG_DEMO = { keep: keep };

  if (own(box, 'demo-seed')) addEventListener('load', function () {
    if (typeof todayDuel !== 'function' || !window.STDG) return; delete box['demo-seed'];
    var day = function (o) { var d = new Date(); d.setDate(d.getDate() - o); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }, get = function (k, v) { return own(box, k) ? JSON.parse(box[k]) : v; }, put = function (k, v) { box[k] = JSON.stringify(v); };
    var log = { a: [], d: {} }, S = [[3, 0, 0], [3, 2, 2], [2, 3, 1], [3, 3, 0], [1, 2, 2], [2, 0, 1], [1, 1, 0]];
    for (var i = 6; i >= 0; i--) { var D = day(i), T = todayDuel(D); log.d[D] = [S[i].filter(Boolean).length, 420]; S[i].forEach(function (n, j) { if (!n || !T[j]) return; var k = 'stdg:' + T[j].slug, v = get(k, { starts: 0, finishes: 0, wins: 0, days: [], recent: [] }); v.starts++; v.finishes++; v.wins++; v.days.push(D); v.last = Date.now() - i * 864e5 - 18e5; v.daily = Object.assign({}, v.daily); v.daily[D] = 60; v.ds = Object.assign({}, v.ds); v.ds[D] = n; put(k, v); }); }
    put('stdg:log', log); box['stdg:nick'] = '하늘'; box['stdg:intro'] = day(0) + '+'; put('stdg:rank', { p: 268, wp: 0, w: STDG.week.of(), h: [], rm: {} });
    put('stdg-mail', { 'fading-omok:ABCDE': { me: 2, mv: '0707', o: '', turn: 2, n: ['지우', ''], to: '지우', done: 0, t: Date.now() - 36e5 } });
    var id = STDG.week.make(), w = get('stdg:week', { g: {}, f: {}, o: [] }), n = Math.floor(Date.now() / 6e4), W = {}, up = Math.min(6, (new Date().getDay() + 6) % 7), code = function (L) { return L.map(function (x, k) { return k <= up ? x : 0; }).join(''); };
    W.aa22 = ['지우', code([7, 8, 6, 8, 5, 7, 8]), '3.kids.5', n - 40]; W.bb33 = ['도윤', code([4, 6, 7, 3, 6, 4, 5]), '1.kids.2', n - 300]; W.cc44 = ['새봄', code([2, 5, 0, 4, 3, 5, 2]), '5.kids.1', n - 800]; if (w.g[id]) w.g[id].w[STDG.week.of()] = W; put('stdg:week', w); keep(); location.replace(location.href);
  });

  addEventListener('DOMContentLoaded', function () {
    var s = document.createElement('style'), up = /\/games\//.test(location.pathname) ? '../../' : ''; s.textContent = 'html::before{content:"";position:fixed;z-index:9999;top:0;left:0;right:0;height:4px;background:#e0457b;pointer-events:none}header h1,.topbar h1{cursor:pointer}'; document.head.appendChild(s);
    addEventListener('click', function (e) { if (e.target.closest && e.target.closest('header h1,.topbar h1')) { e.preventDefault(); e.stopImmediatePropagation(); keep(); location.href = up + 'demo.html'; } }, true);
  });
})();
