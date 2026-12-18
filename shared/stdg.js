/* STDGames 공통 도구. 게임마다 <script src="../../shared/stdg.js"></script>
 *
 * 세는 장치 (어떤 게임을 다시 하는지 보는 근거): 사람을 알아볼 값은 받지 않고 이 브라우저의 localStorage에만 적는다.
 *   STDG.init('slug')            페이지를 열 때 한 번. 연 날을 적는다.
 *   STDG.start()                 한 판을 시작할 때 (새 판, 다시 하기 모두)
 *   STDG.finish({win, score})    한 판이 끝날 때 (이김/짐 모두). score는 선택
 *   STDG.best(value, 'high'|'low')  최고 기록 갱신 시도, 새 기록이면 true
 *   STDG.stats()                 {starts, finishes, wins, days:[], best}
 *
 * 화면 도구:
 *   STDG.overlay(title, text, buttons)  buttons: [{label, primary, onClick}]
 *                                판이 끝난 직후(finish 뒤 5초 안)의 알림에는 '결과 공유' 단추가 저절로 붙는다
 *   STDG.share(text)             결과 글 + 이 게임 주소를 공유하거나 복사한다
 *   STDG.wipeAll()               이 기기의 모든 게임 기록(stdg 로 시작하는 저장값)을 지운다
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

  let overlayEl = null, toastEl = null, toastTimer = null, lastFinish = 0, lastFocus = null;
  function ensureOverlay() {
    if (overlayEl) return overlayEl;
    overlayEl = document.createElement('div');
    overlayEl.className = 'overlay';
    overlayEl.setAttribute('role', 'dialog'); overlayEl.setAttribute('aria-modal', 'true'); overlayEl.setAttribute('aria-labelledby', 'stdgOvT');
    overlayEl.innerHTML = '<div class="card"><h2 id="stdgOvT"></h2><p></p><div class="controls" style="margin:0"></div></div>';
    document.body.appendChild(overlayEl);
    return overlayEl;
  }
  function gameName() { const h = document.querySelector('.topbar h1'); return (h && h.textContent.trim()) || document.title.split(' · ')[0]; }
  function shareBtn(box) {
    if (!box || box.querySelector('.stdg-share')) return;
    const el = overlayEl, btn = document.createElement('button');
    btn.className = 'btn stdg-share'; btn.textContent = '결과 공유';
    btn.onclick = () => STDG.share(el.querySelector('h2').textContent + (el.querySelector('p').textContent ? '\n' + el.querySelector('p').textContent : ''));
    box.appendChild(btn);
  }
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) { /* 복사 막힘 */ }
    try { const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e) { return false; }
  }
  // 이름표가 없는 판 그림(canvas)에 게임 이름을 붙여 화면 낭독기가 읽게 한다
  function labelCanvases() {
    document.querySelectorAll('canvas').forEach(c => {
      if (c.width < 100 && c.clientWidth < 100) return;
      if (!c.getAttribute('aria-label')) { c.setAttribute('role', 'img'); c.setAttribute('aria-label', gameName() + ' 판. 규칙은 위에, 하는 법은 아래 도움말에 있다.'); }
    });
  }
  if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', labelCanvases); else setTimeout(labelCanvases, 0); }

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
      lastFinish = Date.now();
      if (overlayEl && overlayEl.classList.contains('show')) { shareBtn(overlayEl.querySelector('.controls')); lastFinish = 0; }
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
      if (Date.now() - lastFinish < 5000) { shareBtn(box); lastFinish = 0; } // 판이 끝난 뒤 처음 뜨는 알림에만
      if (!el.classList.contains('show')) lastFocus = document.activeElement;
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
      const url = location.href.split('#')[0], body = gameName() + ' · STDGames\n' + text;
      if (navigator.share) { try { await navigator.share({ title: gameName(), text: body, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      STDG.toast(await copyText(body + '\n' + url) ? '결과와 주소를 복사했다. 붙여 넣어 보낸다.' : '복사가 막혔다. 주소창의 주소를 보낸다.');
    },
    wipeAll() {
      try { Object.keys(localStorage).filter(k => k.startsWith('stdg')).forEach(k => localStorage.removeItem(k)); } catch (e) { /* 막힘 */ }
    },
    toast(text) {
      if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite'); document.body.appendChild(toastEl); }
      toastEl.textContent = text;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1600);
    },
    rng,
    todaySeed: today,
  };
})();
