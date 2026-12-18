/* STDGames 웹 시연판 공통 도구. 게임마다 <script src="../../shared/stdg.js"></script>
 *
 * 세는 장치 (게임성 판단 6-3용): 사람을 알아볼 값은 받지 않고 이 브라우저의 localStorage에만 적는다.
 *   STDG.init('slug')            페이지를 열 때 한 번. 연 날을 적는다.
 *   STDG.start()                 한 판을 시작할 때 (새 판, 다시 하기 모두)
 *   STDG.finish({win, score})    한 판이 끝날 때 (이김/짐 모두). score는 선택
 *   STDG.best(value, 'high'|'low')  최고 기록 갱신 시도, 새 기록이면 true
 *   STDG.stats()                 {starts, finishes, wins, days:[], best}
 *
 * 화면 도구:
 *   STDG.overlay(title, text, buttons)  buttons: [{label, primary, onClick}]
 *   STDG.hideOverlay()
 *   STDG.toast(text)
 *   STDG.rng(seed)               씨앗 고정 난수 (0~1). seed는 수 또는 문자열
 *   STDG.todaySeed()             오늘 날짜 'YYYY-MM-DD' (매일 한 판용)
 */
(function () {
  const PREFIX = 'stdg:';
  let slug = null;

  function today() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function load(s) {
    try { return JSON.parse(localStorage.getItem(PREFIX + s)) || null; } catch (e) { return null; }
  }
  function blank() { return { starts: 0, finishes: 0, wins: 0, days: [], best: null }; }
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

  let overlayEl = null, toastEl = null, toastTimer = null;
  function ensureOverlay() {
    if (overlayEl) return overlayEl;
    overlayEl = document.createElement('div');
    overlayEl.className = 'overlay';
    overlayEl.innerHTML = '<div class="card"><h2></h2><p></p><div class="controls" style="margin:0"></div></div>';
    document.body.appendChild(overlayEl);
    return overlayEl;
  }

  window.STDG = {
    init(s) {
      slug = s;
      const d = get();
      const t = today();
      if (!d.days.includes(t)) d.days.push(t);
      save(d);
    },
    start() { const d = get(); d.starts++; save(d); },
    finish(r) {
      const d = get(); d.finishes++;
      if (r && r.win) d.wins++;
      save(d);
    },
    best(value, dir) {
      const d = get();
      const better = d.best === null || (dir === 'low' ? value < d.best : value > d.best);
      if (better) { d.best = value; save(d); }
      return better;
    },
    stats() { return get(); },
    statsFor(s) { return Object.assign(blank(), load(s) || {}); },
    overlay(title, text, buttons) {
      const el = ensureOverlay();
      el.querySelector('h2').textContent = title;
      el.querySelector('p').textContent = text || '';
      const box = el.querySelector('.controls');
      box.innerHTML = '';
      (buttons && buttons.length ? buttons : [{ label: '닫기', primary: true }]).forEach(b => {
        const btn = document.createElement('button');
        btn.className = 'btn' + (b.primary ? ' primary' : '');
        btn.textContent = b.label;
        btn.onclick = () => { STDG.hideOverlay(); if (b.onClick) b.onClick(); };
        box.appendChild(btn);
      });
      el.classList.add('show');
    },
    hideOverlay() { if (overlayEl) overlayEl.classList.remove('show'); },
    toast(text) {
      if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl); }
      toastEl.textContent = text;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1600);
    },
    rng,
    todaySeed: today,
  };
})();
