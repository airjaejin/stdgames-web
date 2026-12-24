/* STDGames 그림: 마을 사람 얼굴 여덟과, 날짜·시각·철에 따라 바뀌는 '별빛 마을' 풍경. 모두 여기서 그린 SVG 이고 바깥 그림을 쓰지 않는다.
 * 첫 화면은 바로 읽고, 게임 화면은 판이 열린 뒤 한가할 때 stdg.js 가 가져온다 (없어도 게임은 그대로 된다. 그림 글자로 보인다).
 *   STDG_ART.face('turtle')            마을 사람 얼굴 (svg 글). dress(요소) 는 그 안의 🐢🐇🦊🐻🐿️🦆🦉🐱 를 얼굴 그림으로 바꾼다 (글은 화면 읽기용으로 남는다)
 *   STDG_ART.sky({ w, h, now, dark, lit, week, id })  풍경. 돌려주는 것 { svg, ink, top, label, chip }
 *       lit: 불을 켤 집들 (여정에서 마친 장의 id 들), week: 월~일 등불 일곱 (true 면 켜진다: 오늘의 게임을 한 날)
 *   STDG_ART.fest(날짜)                그날의 이름 { id, icon, name, say } 또는 null
 *   STDG_ART.stars({ w, h, days })     한 달의 별자리 그림. days: { '날짜': 별 수 }
 * 날: 설날·대보름·단오·칠석·추석은 음력이라 해마다 다르다. LUNAR 에 2030년까지 적었다 (브라우저의 한국 음력(dangi) 달력으로 셈해 맞춰 보았다). 그 뒤 해는 줄을 더한다 */
(function () {
  const F = { // 32×32
    turtle: '<path d="M4 21a12 11 0 0 1 24 0z" fill="#3f8f5b"/><path d="M10 20l3-6h6l3 6zM13 14l3-4 3 4M6 17l4 3M26 17l-4 3" fill="none" stroke="#2c6b43" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="16" cy="22" rx="8.6" ry="7.4" fill="#9ed08a"/><circle cx="12.8" cy="20.6" r="1.7" fill="#1d2b22"/><circle cx="19.2" cy="20.6" r="1.7" fill="#1d2b22"/><path d="M13 24.6q3 2.6 6 0" fill="none" stroke="#1d2b22" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="23.6" r="1.3" fill="#f2a58f"/><circle cx="22" cy="23.6" r="1.3" fill="#f2a58f"/>',
    rabbit: '<path d="M10.6 14C7.5 8 8.2 1.6 11 1.4c2.6-.1 4 6 3.8 11.6zM21.4 14c3.1-6 2.4-12.4-.4-12.6-2.6-.1-4 6-3.8 11.6z" fill="#efe6da" stroke="#b8a893" stroke-width=".9"/><path d="M11.4 11.6C10 8 10.3 4.4 11.2 4.2c1 0 1.7 3.6 1.7 7zM20.6 11.6c1.4-3.6 1.1-7.2.2-7.4-1 0-1.7 3.6-1.7 7z" fill="#eea6a6"/><ellipse cx="16" cy="20.6" rx="10" ry="9" fill="#efe6da" stroke="#b8a893" stroke-width=".9"/><circle cx="12" cy="19.4" r="1.8" fill="#3a2a2a"/><circle cx="20" cy="19.4" r="1.8" fill="#3a2a2a"/><path d="M14.8 22.3h2.4L16 23.7z" fill="#d9706f"/><path d="M16 23.7v1.2M13.6 25.4q1.4 1 2.4-.5 1 1.5 2.4.5" fill="none" stroke="#6d5a50" stroke-width="1.1" stroke-linecap="round"/><circle cx="9.3" cy="23" r="1.4" fill="#f3c0b6"/><circle cx="22.7" cy="23" r="1.4" fill="#f3c0b6"/>',
    fox: '<path d="M4.6 3.4l8 6.4-7.4 6zM27.4 3.4l-8 6.4 7.4 6z" fill="#d9682b"/><path d="M6.6 6.8l4 3.4-3.6 3zM25.4 6.8l-4 3.4 3.6 3z" fill="#5a2c18"/><path d="M16 29.4C9 26.6 4 20.4 4.4 13.6 7.6 9 12 8 16 8s8.4 1 11.6 5.6C28 20.4 23 26.6 16 29.4z" fill="#ef7f35"/><path d="M16 29.4C9 26.6 5 21.6 4.5 16.4c4 .3 8 2.6 9.6 7.4L16 26l1.9-2.2c1.6-4.8 5.6-7.1 9.6-7.4C27 21.6 23 26.6 16 29.4z" fill="#fff3e6"/><path d="M9.6 17.2q1.8-2 3.6 0M18.8 17.2q1.8-2 3.6 0" fill="none" stroke="#3a2015" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="16" cy="26.6" rx="1.9" ry="1.5" fill="#3a2015"/>',
    bear: '<circle cx="7.4" cy="8.6" r="4.2" fill="#8b5a3a"/><circle cx="24.6" cy="8.6" r="4.2" fill="#8b5a3a"/><circle cx="7.4" cy="8.8" r="2" fill="#d9a77f"/><circle cx="24.6" cy="8.8" r="2" fill="#d9a77f"/><ellipse cx="16" cy="17.6" rx="11.6" ry="11" fill="#9c6843"/><ellipse cx="16" cy="22" rx="5.6" ry="4.6" fill="#e9c7a4"/><circle cx="11.4" cy="16" r="1.7" fill="#2a1a12"/><circle cx="20.6" cy="16" r="1.7" fill="#2a1a12"/><ellipse cx="16" cy="20.2" rx="2" ry="1.5" fill="#2a1a12"/><path d="M13.6 23.2q2.4 2 4.8 0" fill="none" stroke="#2a1a12" stroke-width="1.3" stroke-linecap="round"/>',
    squirrel: '<path d="M21 29c8 1 10-7 7.6-12.4C26.6 12 22.4 13 23 17c.4 2.6 2.6 3 2 6-.4 2-2 3.4-4 3.4z" fill="#a4552a"/><path d="M6.6 5.4l5 4.6-4.4 4zM20.4 5.4l-5 4.6 4.4 4z" fill="#a4552a"/><ellipse cx="13.5" cy="18" rx="9.6" ry="10" fill="#bf6d3a"/><ellipse cx="13.5" cy="22.4" rx="6" ry="5.2" fill="#f4dcc0"/><circle cx="9.8" cy="16.6" r="1.8" fill="#2a1a12"/><circle cx="17.2" cy="16.6" r="1.8" fill="#2a1a12"/><ellipse cx="13.5" cy="19.8" rx="1.6" ry="1.2" fill="#2a1a12"/><path d="M12.4 22.4h2.2v2.6h-2.2z" fill="#fff" stroke="#b09a82" stroke-width=".6"/>',
    duck: '<path d="M8 29c0-5 2-7 3-9h10c1 2 3 4 3 9z" fill="#e8eef0"/><circle cx="16" cy="12.6" r="9.4" fill="#2f7d5b"/><path d="M9.6 19.4q6.4 3.4 12.8 0l.6 2.2q-7 3.6-14 0z" fill="#fff"/><path d="M9.4 14.6q6.6-3.4 13.2 0 1 3-6.6 3.6-7.6-.6-6.6-3.6z" fill="#f2b632"/><path d="M10.4 15.6q5.6 1.6 11.2 0" fill="none" stroke="#a87412" stroke-width="1"/><circle cx="12.4" cy="10" r="1.7" fill="#101c17"/><circle cx="19.6" cy="10" r="1.7" fill="#101c17"/><circle cx="12.9" cy="9.5" r=".5" fill="#fff"/><circle cx="20.1" cy="9.5" r=".5" fill="#fff"/>',
    owl: '<path d="M5.4 4.4l6 4.4-5 5zM26.6 4.4l-6 4.4 5 5z" fill="#6b4a33"/><ellipse cx="16" cy="18" rx="11.6" ry="11.4" fill="#87603f"/><path d="M9 26q7 5 14 0-1-6-7-6t-7 6z" fill="#e2c49c"/><circle cx="11" cy="15" r="5.4" fill="#fbf0da"/><circle cx="21" cy="15" r="5.4" fill="#fbf0da"/><circle cx="11.4" cy="15.2" r="2.7" fill="#2b1d12"/><circle cx="20.6" cy="15.2" r="2.7" fill="#2b1d12"/><circle cx="12.3" cy="14.3" r=".9" fill="#fff"/><circle cx="21.5" cy="14.3" r=".9" fill="#fff"/><path d="M14.4 18.4h3.2L16 21.6z" fill="#eaa22f"/>',
    cat: '<path d="M5 4l8 5.6-7.4 6zM27 4l-8 5.6 7.4 6z" fill="#6f7681"/><path d="M7 7l4 3-3.6 3zM25 7l-4 3 3.6 3z" fill="#e6a9a9"/><ellipse cx="16" cy="18" rx="11.6" ry="10.4" fill="#8a929e"/><path d="M16 7.8v4.4M12.6 8.4l.8 3.4M19.4 8.4l-.8 3.4" stroke="#5b626c" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="16" cy="22.6" rx="5.4" ry="4" fill="#eef0f2"/><ellipse cx="11.2" cy="17.4" rx="2" ry="2.4" fill="#f4dc6a"/><ellipse cx="20.8" cy="17.4" rx="2" ry="2.4" fill="#f4dc6a"/><ellipse cx="11.2" cy="17.4" rx=".8" ry="2.2" fill="#1d2127"/><ellipse cx="20.8" cy="17.4" rx=".8" ry="2.2" fill="#1d2127"/><path d="M14.8 20.6h2.4L16 22z" fill="#d9706f"/><path d="M13.6 23.4q1.4 1 2.4-.5 1 1.5 2.4.5M3.6 20l5 .8M3.8 24l4.8-1M28.4 20l-5 .8M28.2 24l-4.8-1" fill="none" stroke="#3a4048" stroke-width="1" stroke-linecap="round"/>',
  };
  const EM = { '🐢': 'turtle', '🐇': 'rabbit', '🦊': 'fox', '🐻': 'bear', '🐿️': 'squirrel', '🐿': 'squirrel', '🦆': 'duck', '🦉': 'owl', '🐱': 'cat' }, ER = /🐢|🐇|🦊|🐻|🐿️?|🦆|🦉|🐱/gu;
  const face = n => F[n] ? '<svg class="stdg-face" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' + F[n] + '</svg>' : '';
  // 그림 글자를 얼굴 그림으로. 글자는 화면에서만 숨긴다 (복사·읽기·시험은 그대로)
  function dress(root) {
    if (!root || !root.ownerDocument) return; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), hit = [];
    for (let n = w.nextNode(); n; n = w.nextNode()) { ER.lastIndex = 0; if (ER.test(n.nodeValue) && !n.parentNode.closest('.stdg-em, option, textarea, title, pre')) hit.push(n); }
    for (const n of hit) {
      const f = document.createDocumentFragment(), t = n.nodeValue; let i = 0; ER.lastIndex = 0;
      for (let m = ER.exec(t); m; m = ER.exec(t)) { if (m.index > i) f.append(t.slice(i, m.index)); const s = document.createElement('span'); s.className = 'stdg-em'; s.innerHTML = face(EM[m[0]]) + '<span></span>'; s.lastChild.textContent = m[0]; f.append(s); i = m.index + m[0].length; }
      if (i < t.length) f.append(t.slice(i)); n.replaceWith(f);
    }
  }

  // ── 날 ──
  const pad = n => String(n).padStart(2, '0'), key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const LUNAR = { // 해마다: 설날, 대보름, 단오, 칠석, 추석
    2027: ['02-07', '02-21', '06-09', '08-08', '09-15'], 2028: ['01-27', '02-10', '05-28', '08-26', '10-03'], 2029: ['02-13', '02-27', '06-16', '08-16', '09-22'], 2030: ['02-03', '02-17', '06-05', '08-05', '09-12'],
  };
  const FEST = {
    ny: ['🌄', '새해 첫날', '새해 첫날이다. 해가 마을 뒤에서 떠오른다.'], seol: ['🪁', '설날', '설날이다. 마을 하늘에 방패연이 떴다.'], bo: ['🌕', '대보름', '대보름이다. 한 해의 첫 보름달이 떴다.'],
    kid: ['🎈', '어린이날', '어린이날이다. 마을에 풍선을 띄웠다.'], dano: ['🎏', '단오', '단오다. 큰 나무에 그네를 맸다.'], chil: ['🌌', '칠석', '칠석이다. 은하수에 다리가 놓이는 밤이다.'],
    chu: ['🌕', '추석', '추석이다. 달이 크고 감이 익었다.'], han: ['🔤', '한글날', '한글날이다. 글자 풍선을 띄웠다.'], dong: ['🥣', '동지', '동지다. 밤이 가장 긴 날이라 팥죽을 끓인다.'], xmas: ['🎄', '성탄', '성탄이다. 마을 어귀에 큰 나무를 꾸몄다.'], eve: ['🔔', '한 해 마지막 날', '한 해의 마지막 날이다. 종을 치러 모인다.'],
  };
  function fest(d) {
    d = d || new Date(); const y = d.getFullYear(), md = pad(d.getMonth() + 1) + '-' + pad(d.getDate()), L = LUNAR[y] || [], near = (x, a, b) => { if (!x) return false; const t = new Date(y + '-' + x + 'T12:00:00'), n = Math.round((new Date(key(d) + 'T12:00:00') - t) / 864e5); return n >= a && n <= b; };
    const id = md === '01-01' ? 'ny' : near(L[0], -1, 1) ? 'seol' : near(L[1], 0, 0) ? 'bo' : md === '05-05' ? 'kid' : near(L[2], 0, 0) ? 'dano' : near(L[3], 0, 0) ? 'chil' : near(L[4], -1, 1) ? 'chu' : md === '10-09' ? 'han' : md === (y % 4 === 0 ? '12-21' : '12-22') ? 'dong' : md === '12-24' || md === '12-25' ? 'xmas' : md === '12-31' ? 'eve' : '';
    return id ? { id, icon: FEST[id][0], name: FEST[id][1], say: FEST[id][2] } : null;
  }
  const seasonOf = d => { const m = d.getMonth() + 1; return m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'fall' : 'winter'; };
  // 시각: 철마다 해 뜨고 지는 때가 다르다 (어림)
  function todOf(d) { const h = d.getHours() + d.getMinutes() / 60, m = d.getMonth(), k = Math.cos((m - 5.7) / 12 * 2 * Math.PI), up = 6.5 - k * 1.25, down = 18.5 + k * 1.25; return h < up - .7 || h >= down + .8 ? 'night' : h < up + 1.3 ? 'dawn' : h >= down - 1.2 ? 'dusk' : 'day'; }
  const SKY = { // [위, 아래, 글씨, 그늘]
    light: { dawn: ['#cfdff4', '#ffe1cc', '#1c2430', 0], day: ['#b9dcfa', '#edf7ff', '#16222e', 0], dusk: ['#e6c3dc', '#ffd9b0', '#2c1f33', .1], night: ['#15223f', '#3a5689', '#ffffff', .46] },
    dark: { dawn: ['#2b3653', '#6d5564', '#ffffff', .44], day: ['#1d3a56', '#3f6883', '#ffffff', .4], dusk: ['#33294c', '#7c4e58', '#ffffff', .46], night: ['#0a1122', '#203358', '#ffffff', .58] },
  };
  const LAND = { spring: ['#b9d8a8', '#93c184', '#7fae70'], summer: ['#9ccf97', '#6cb173', '#559a5e'], fall: ['#e3bd83', '#cf9350', '#b57a3f'], winter: ['#dbe6ef', '#eef4f8', '#ffffff'] };
  // 달 모양: 삭망월로 어림한 나이 (0 그믐, .5 보름)
  const moonAge = d => { const x = ((d.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588; return (x < 0 ? x + 29.530588 : x) / 29.530588; };
  function moon(cx, cy, r, age, c) {
    const k = Math.cos(age * 2 * Math.PI), wax = age < .5, rx = Math.abs(k) * r, s1 = wax ? 1 : 0, s2 = (k > 0) === wax ? 0 : 1;
    if (age > .47 && age < .53) return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c + '"/>';
    if (age < .03 || age > .97) return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-opacity=".5"/>';
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c + '" fill-opacity=".14"/><path d="M' + cx + ' ' + (cy - r) + 'A' + r + ' ' + r + ' 0 0 ' + s1 + ' ' + cx + ' ' + (cy + r) + 'A' + rx.toFixed(2) + ' ' + r + ' 0 0 ' + s2 + ' ' + cx + ' ' + (cy - r) + 'z" fill="' + c + '"/>';
  }
  const rnd = s => { let a = 2166136261; for (const c of String(s)) { a ^= c.charCodeAt(0); a = Math.imul(a, 16777619); } return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const n1 = x => Math.round(x * 10) / 10;
  function hill(w, y, amp, len, ph, c, h) { let p = 'M0 ' + h + 'V' + n1(y + Math.sin(ph) * amp); for (let x = 0; x <= w; x += 20) p += 'L' + x + ' ' + n1(y + Math.sin(x / len + ph) * amp); return '<path d="' + p + 'L' + w + ' ' + n1(y + Math.sin(w / len + ph) * amp) + 'V' + h + 'z" fill="' + c + '"/>'; }
  // 집 여덟: x 가운데, b 바닥. 몸통(그늘을 받는다)과 창(불이 켜지면 빛난다)을 따로 돌려준다
  const roof = (x, y, w, h, c) => '<path d="M' + (x - w / 2) + ' ' + y + 'Q' + (x - w / 3) + ' ' + (y - 1) + ' ' + (x - w / 5) + ' ' + (y - h) + 'H' + (x + w / 5) + 'Q' + (x + w / 3) + ' ' + (y - 1) + ' ' + (x + w / 2) + ' ' + y + 'z" fill="' + c + '"/>';
  const box = (x, y, w, h, c, r) => '<rect x="' + n1(x - w / 2) + '" y="' + n1(y - h) + '" width="' + w + '" height="' + h + '"' + (r ? ' rx="' + r + '"' : '') + ' fill="' + c + '"/>';
  const HOUSE = {
    gate: (x, b) => [box(x - 9, b, 3.4, 20, '#8a4b32') + box(x + 9, b, 3.4, 20, '#8a4b32') + box(x, b - 15, 22, 3, '#a55b3b') + roof(x, b - 18, 34, 9, '#4a5563'), [[x, b - 10, 5, 7, 2.5]]],
    post: (x, b) => [box(x, b, 24, 17, '#e8d3b8') + roof(x, b - 16, 32, 9, '#b8533f') + box(x + 16.5, b, 5, 9, '#d0392b', 2) + '<path d="M' + (x - 4) + ' ' + (b - 15) + 'h8v5h-8zl4 3 4-3" fill="#fff" stroke="#a44" stroke-width=".7"/>', [[x - 6, b - 4, 5, 6], [x + 5, b - 4, 5, 6]]],
    lamp: (x, b) => [box(x - 4, b, 17, 26, '#cfd9d2') + roof(x - 4, b - 25, 24, 8, '#5d7c86') + box(x + 13, b, 2, 22, '#3f4753') + '<path d="M' + (x + 9) + ' ' + (b - 22) + 'h8l-1.6-3h-4.8z" fill="#3f4753"/>', [[x + 13, b - 16, 5, 6, 1.5], [x - 7.5, b - 14, 4, 5], [x - .5, b - 14, 4, 5], [x - 7.5, b - 4, 4, 5], [x - .5, b - 4, 4, 5]]],
    market: (x, b) => { let s = ''; for (let i = 0; i < 5; i++) s += '<path d="M' + x + ' ' + (b - 27) + 'L' + n1(x - 16 + i * 6.4) + ' ' + (b - 13) + 'h6.4z" fill="' + (i % 2 ? '#fff6ea' : '#d9613f') + '"/>'; return [box(x, b, 26, 13, '#e9c98f') + s + '<path d="M' + x + ' ' + (b - 27) + 'v-6l6 2-6 2" fill="#d9613f" stroke="#7a3b22" stroke-width=".8"/>', [[x, b, 9, 9, 3]]]; },
    ferry: (x, b) => ['<path d="M' + (x - 19) + ' ' + (b + 3) + 'v-4q5-3 9.5 0t9.5 0 9.5 0 9.5 0v4z" fill="#6fa8c9"/><path d="M' + (x - 14) + ' ' + (b - 8) + 'h28l-5 8h-18z" fill="#8a5a3a"/>' + box(x, b - 8, 1.8, 20, '#5b3d28') + '<path d="M' + (x + 2) + ' ' + (b - 27) + 'l11 14h-11z" fill="#fff3dc"/><path d="M' + (x - 2) + ' ' + (b - 24) + 'l-8 11h8z" fill="#f2d3a0"/>', [[x - 9, b - 8, 4, 5, 2]]],
    books: (x, b) => ['<path d="M' + (x - 20) + ' ' + (b + 2) + 'q20-12 40 0z" fill="#8fae7a"/>' + box(x, b - 4, 20, 22, '#d9c3a5') + roof(x, b - 25, 28, 9, '#6d4c7d') + '<path d="M' + (x - 6) + ' ' + (b - 24) + 'q3-2 6 0 3-2 6 0v5q-3-2-6 0-3-2-6 0z" fill="#fff" stroke="#6d4c7d" stroke-width=".8"/>', [[x, b - 9, 8, 8, 4]]],
    clock: (x, b, d) => { const h = d.getHours() % 12 + d.getMinutes() / 60, a = h / 12 * 2 * Math.PI, m = d.getMinutes() / 60 * 2 * Math.PI, y = b - 31; return [box(x, b, 15, 40, '#c9b6a2') + roof(x, b - 39, 21, 11, '#3f6b86') + '<circle cx="' + x + '" cy="' + y + '" r="5.6" fill="#fffdf5" stroke="#6b5844" stroke-width="1"/><path d="M' + x + ' ' + y + 'L' + n1(x + Math.sin(a) * 2.8) + ' ' + n1(y - Math.cos(a) * 2.8) + 'M' + x + ' ' + y + 'L' + n1(x + Math.sin(m) * 4.2) + ' ' + n1(y - Math.cos(m) * 4.2) + '" stroke="#2b2b2b" stroke-width="1.1" stroke-linecap="round"/>', [[x, b - 13, 5, 7, 2.5], [x, b, 5, 8, 2.5]]]; },
    hill: (x, b) => ['<path d="M' + (x - 24) + ' ' + (b + 3) + 'q22-30 48 0z" fill="#7fa06c"/>' + box(x - 1, b - 11, 2, 9, '#4b4f5c') + '<path d="M' + (x - 7) + ' ' + (b - 17) + 'l13-8 2.4 4-13 8z" fill="#4b5c8a"/>', [[x + 9, b - 5, 4, 5, 2]]],
  };
  const ORDER = ['gate', 'post', 'lamp', 'market', 'ferry', 'books', 'clock', 'hill'];
  function tree(x, b, s, se, r) {
    if (se === 'winter') return '<path d="M' + x + ' ' + (b - 24 * s) + 'l' + 8 * s + ' ' + 12 * s + 'h-' + 4 * s + 'l' + 6 * s + ' ' + 9 * s + 'h-' + 20 * s + 'l' + 6 * s + '-' + 9 * s + 'h-' + 4 * s + 'z" fill="#5f8a79"/><path d="M' + x + ' ' + (b - 24 * s) + 'l' + 4 * s + ' ' + 6 * s + 'q-' + 4 * s + ' ' + 3 * s + '-' + 8 * s + ' 0z" fill="#fff"/>' + box(x, b, 3 * s, 4 * s, '#6d4a33');
    const c = se === 'spring' ? ['#f4b6c8', '#f9d3dd'] : se === 'summer' ? ['#4f9a5b', '#6bb274'] : ['#d9762f', '#eda24a'];
    return box(x, b, 3 * s, 11 * s, '#7a5236') + '<circle cx="' + n1(x - 5 * s) + '" cy="' + n1(b - 14 * s) + '" r="' + n1(6.5 * s) + '" fill="' + c[0] + '"/><circle cx="' + n1(x + 5 * s) + '" cy="' + n1(b - 14 * s) + '" r="' + n1(6.5 * s) + '" fill="' + c[0] + '"/><circle cx="' + n1(x) + '" cy="' + n1(b - 19 * s) + '" r="' + n1(7.5 * s) + '" fill="' + c[1] + '"/>';
  }
  const star5 = (x, y, r, c) => { let p = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; p += (i ? 'L' : 'M') + n1(x + Math.cos(a) * q) + ' ' + n1(y + Math.sin(a) * q); } return '<path d="' + p + 'z" fill="' + c + '"/>'; };
  function sky(o) {
    o = o || {}; const w = Math.max(240, Math.round(o.w || 375)), h = Math.max(80, Math.round(o.h || 112)), d = o.now || new Date(), se = seasonOf(d), tod = todOf(d), ft = fest(d), S = SKY[o.dark ? 'dark' : 'light'][tod], L = LAND[se], b = h - 9, id = o.id || 'sky', nightly = tod === 'night' || (o.dark && tod !== 'day');
    const r = rnd('village:' + key(d)), lit = o.lit || [], week = o.week || [], F1 = ft ? ft.id : '';
    let s = '<defs><linearGradient id="' + id + 'G" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + S[0] + '"/><stop offset="1" stop-color="' + S[1] + '"/></linearGradient><radialGradient id="' + id + 'L"><stop offset="0" stop-color="#ffdf80" stop-opacity=".75"/><stop offset="1" stop-color="#ffdf80" stop-opacity="0"/></radialGradient></defs><rect width="' + w + '" height="' + h + '" fill="url(#' + id + 'G)"/>';
    // 하늘: 별, 해나 달
    if (tod === 'night' || o.dark) for (let i = 0; i < w / 14; i++) { const q = r(); s += '<circle class="' + (i % 4 === 0 ? 'tw' : '') + '" cx="' + n1(r() * w) + '" cy="' + n1(r() * h * .6) + '" r="' + n1(.5 + q * .9) + '" fill="#fff" fill-opacity="' + n1(.35 + q * .5) + '"/>'; }
    const ow = o.w || 375, mx = ow < 260 ? ow * .8 : ow < 345 ? w * .7 : w * .5, my = ow < 260 ? h * .42 : Math.min(30, h * .27), big = F1 === 'bo' || F1 === 'chu';
    if (F1 === 'chil') { for (let i = 0; i < 46; i++) { const t = i / 45, q = r(); s += '<circle cx="' + n1(w * t) + '" cy="' + n1(h * (.12 + t * .34) + (q - .5) * 15) + '" r="' + n1(.6 + r() * 1.2) + '" fill="#fff" fill-opacity=".8"/>'; } s += star5(w * .42, h * .16, 4.5, '#ffe9a8') + star5(w * .6, h * .5, 4.5, '#ffe9a8') + '<path d="M' + n1(w * .44) + ' ' + n1(h * .2) + 'Q' + n1(w * .54) + ' ' + n1(h * .2) + ' ' + n1(w * .59) + ' ' + n1(h * .45) + '" fill="none" stroke="#ffe9a8" stroke-width="1.6" stroke-dasharray="1.5 4" stroke-linecap="round"/>'; }
    else if (F1 === 'ny') s += '<circle cx="' + mx + '" cy="' + n1(b - 26) + '" r="25" fill="#ff8f5a"/><circle cx="' + mx + '" cy="' + n1(b - 26) + '" r="32" fill="#ffb27a" fill-opacity=".35"/>';
    else if (big) s += '<circle cx="' + mx + '" cy="' + (my + 6) + '" r="23" fill="#ffe9a8" fill-opacity=".25"/><circle cx="' + mx + '" cy="' + (my + 6) + '" r="17" fill="#ffe9a8"/><circle cx="' + (mx - 5) + '" cy="' + (my + 2) + '" r="3" fill="#f1d27c"/><circle cx="' + (mx + 5) + '" cy="' + (my + 9) + '" r="2.2" fill="#f1d27c"/>';
    else if (nightly) s += moon(mx, my, 10, moonAge(d), '#fdf0c4');
    else { const c = tod === 'day' ? '#ffd35a' : '#ffa45c', y = tod === 'day' ? my : h * .5; s += '<circle cx="' + mx + '" cy="' + n1(y) + '" r="15" fill="' + c + '" fill-opacity=".28"/><circle cx="' + mx + '" cy="' + n1(y) + '" r="10" fill="' + c + '"/>'; }
    if (!nightly && F1 !== 'ny') s += '<g class="cl" fill="#fff" fill-opacity=".75"><path d="M' + n1(w * .3) + ' ' + n1(h * .5) + 'h30a6 6 0 0 0-5-9 9 9 0 0 0-17-2 7 7 0 0 0-8 11z"/><path d="M' + n1(w * .74) + ' ' + n1(h * .56) + 'h24a5 5 0 0 0-4-7 7 7 0 0 0-13-2 6 6 0 0 0-7 9z"/></g>';
    // 땅, 집, 나무 (밤이면 그늘을 덮고, 그 위에 불빛을 켠다)
    let g = hill(w, b - 17, 8, 46, r() * 6, L[0], h) + hill(w, b - 7, 5, 30, r() * 6, L[1], h), wins = ''; const step = w / 8;
    const trees = F1 === 'xmas' ? [] : [step * 2, step * 4, step * 6.98]; for (const x of [step * 1.02, step * 3.02, step * 5.02].concat(trees)) g += tree(x, b + 1, .5 + r() * .16, se);
    ORDER.forEach((n, i) => { const [body, wn] = HOUSE[n](n1(step * (i + .5)), b, d); g += body; const on = lit.includes(n); for (const [x, y, ww, hh, rr] of wn) { if (on) wins += '<circle cx="' + n1(x) + '" cy="' + n1(y - hh / 2) + '" r="' + (nightly ? 12 : 8) + '" fill="url(#' + id + 'L)"/>'; wins += '<rect x="' + n1(x - ww / 2) + '" y="' + n1(y - hh) + '" width="' + ww + '" height="' + hh + '" rx="' + (rr || .8) + '" fill="' + (on ? '#ffd763' : nightly ? '#1c2434' : '#6a7482') + '"' + (on ? ' stroke="#a8761a" stroke-width=".7"' : '') + '/>'; } });
    // 그날의 것
    if (F1 === 'seol') s += '<g class="kite"><path d="M' + n1(w * .47) + ' 12h16v20h-16z" fill="#fff7e8" stroke="#5a4632" stroke-width=".8"/><path d="M' + n1(w * .47) + ' 12h16v5h-16z" fill="#d0392b"/><circle cx="' + n1(w * .47 + 8) + '" cy="23" r="3.6" fill="none" stroke="#2f6fde" stroke-width="2"/><path d="M' + n1(w * .47 + 8) + ' 32q-8 18 6 30" fill="none" stroke="#7a6a58" stroke-width=".8"/></g>';
    if (F1 === 'bo') g += '<path d="M' + n1(step * 4 - 8) + ' ' + (b + 2) + 'l8-20 8 20z" fill="#8a5a3a"/>', wins += '<path class="fl" d="M' + n1(step * 4) + ' ' + (b - 30) + 'q9 10 5 18-5 5-10 0-3-9 5-18z" fill="#ff9d3b"/>';
    if (F1 === 'kid') [['#e5484d', .4], ['#f2b600', .5], ['#1f9d55', .58]].forEach(([c, t], i) => { const x = n1(w * t), y = 18 + i % 2 * 14; s += '<g class="kite"><path d="M' + x + ' ' + (y + 10) + 'q-4 14 2 26" fill="none" stroke="#6b7280" stroke-width=".8"/><ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="10" fill="' + c + '"/><ellipse cx="' + (x - 2.6) + '" cy="' + (y - 3.4) + '" rx="1.8" ry="2.8" fill="#fff" fill-opacity=".6"/></g>'; });
    if (F1 === 'dano') g += '<path d="M' + n1(step * 4 - 12) + ' ' + (b + 2) + 'l3-34h18l3 34M' + n1(step * 4 - 4) + ' ' + (b - 32) + 'l-3 22h14l-3-22" fill="none" stroke="#7a4b2f" stroke-width="1.8"/><rect x="' + n1(step * 4 - 8) + '" y="' + (b - 11) + '" width="16" height="2.6" fill="#d0392b"/>';
    if (F1 === 'chu') { g += box(step * 4, b, 3, 16, '#6d4a33') + '<path d="M' + n1(step * 4) + ' ' + (b - 12) + 'l-11-10M' + n1(step * 4) + ' ' + (b - 14) + 'l10-11M' + n1(step * 4) + ' ' + (b - 10) + 'v-20" stroke="#6d4a33" stroke-width="1.8" fill="none"/>'; for (const [x, y] of [[-11, -23], [10, -26], [0, -31], [-6, -17], [6, -19]]) g += '<circle cx="' + n1(step * 4 + x) + '" cy="' + (b + y) + '" r="3.2" fill="#f0762b"/>'; }
    if (F1 === 'han') ['ㄱ', 'ㅏ', 'ㄴ', 'ㅗ', 'ㄷ'].forEach((t, i) => { const x = n1(w * (.36 + i * .065)), y = 20 + (i % 2) * 13; s += '<g class="kite"><circle cx="' + x + '" cy="' + y + '" r="9" fill="' + ['#2f6fde', '#fff6ea', '#d9613f', '#fff6ea', '#1f8a4c'][i] + '" stroke="#5a4632" stroke-width=".6"/><text x="' + x + '" y="' + (y + 4.6) + '" text-anchor="middle" font-size="13" font-weight="800" fill="' + (i % 2 ? '#1f2328' : '#fff') + '">' + t + '</text></g>'; });
    if (F1 === 'dong') { g += '<path d="M' + n1(step * 4 - 11) + ' ' + (b - 9) + 'h22q0 11-6 11h-10q-6 0-6-11z" fill="#3d3a40"/><ellipse cx="' + n1(step * 4) + '" cy="' + (b - 9) + '" rx="11" ry="3" fill="#8c3b3b"/><circle cx="' + n1(step * 4 - 4) + '" cy="' + (b - 9.4) + '" r="1.6" fill="#fff"/><circle cx="' + n1(step * 4 + 3) + '" cy="' + (b - 8.6) + '" r="1.6" fill="#fff"/>'; wins += '<path class="fl" d="M' + n1(step * 4 - 4) + ' ' + (b - 14) + 'q-4-6 0-10t0-10M' + n1(step * 4 + 4) + ' ' + (b - 14) + 'q4-6 0-10t0-10" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/>'; }
    if (F1 === 'xmas') { const x = n1(step * 4); g += '<path d="M' + x + ' ' + (b - 44) + 'l9 14h-5l8 12h-6l9 15h-30l9-15h-6l8-12h-5z" fill="#2f7a4d"/>' + box(x, b + 1, 5, 5, '#6d4a33'); wins += star5(x, b - 45, 5.5, '#ffd763'); [[-3, -30, '#ff6b5e'], [4, -24, '#ffd763'], [-6, -17, '#7cc4ff'], [3, -13, '#ff6b5e'], [-9, -7, '#ffd763'], [9, -7, '#7cc4ff'], [0, -6, '#ffd763']].forEach(([a, c, k], i) => { wins += '<circle class="' + (i % 2 ? 'tw' : '') + '" cx="' + n1(x + a) + '" cy="' + (b + c) + '" r="1.9" fill="' + k + '"/>'; }); }
    if (F1 === 'eve') g += '<path d="M' + n1(step * 4 - 12) + ' ' + (b + 2) + 'v-32h24v32" fill="none" stroke="#7a4b2f" stroke-width="2.6"/>' + roof(step * 4, b - 29, 36, 9, '#4a5563') + '<path d="M' + n1(step * 4 - 6.5) + ' ' + (b - 6) + 'q0-20 6.5-20t6.5 20z" fill="#a9873f"/><path d="M' + n1(step * 4 - 6) + ' ' + (b - 11) + 'h12" stroke="#7c6128" stroke-width="1.4"/>';
    s += g + '<rect y="' + n1(b + 1) + '" width="' + w + '" height="' + (h - b) + '" fill="' + L[2] + '"/>';
    if (S[3]) s += '<path d="M0 ' + n1(h * .46) + 'H' + w + 'V' + h + 'H0z" fill="' + S[0] + '" fill-opacity="' + S[3] + '" style="mask:linear-gradient(transparent,#000 45%);-webkit-mask:linear-gradient(transparent,#000 45%)"/>';
    s += wins;
    // 이번 주 등불 줄: 월~일. 켜진 등은 노랗고 속이 차 있다. 꺼진 등은 빈 테두리
    if (week.length === 7) {
      const y0 = h * .47, x0 = w * .04, x1 = w * .96, sag = 9, at = t => [n1(x0 + (x1 - x0) * t), n1(y0 + Math.sin(t * Math.PI) * sag)], wire = o.dark || tod === 'night' ? '#c9d2e6' : '#6b5a4a';
      s += '<path d="M' + x0 + ' ' + n1(y0) + 'Q' + n1(w / 2) + ' ' + n1(y0 + sag * 2) + ' ' + x1 + ' ' + n1(y0) + '" fill="none" stroke="' + wire + '" stroke-opacity=".7" stroke-width=".9"/>';
      week.forEach((on, i) => { const [x, y] = at((i + .5) / 7); if (on) s += '<circle cx="' + x + '" cy="' + (y + 8) + '" r="13" fill="url(#' + id + 'L)"/>'; s += '<path d="M' + x + ' ' + (y - 1) + 'v3" stroke="' + wire + '"/><rect x="' + (x - 4) + '" y="' + (y + 2) + '" width="8" height="10" rx="3.4" fill="' + (on ? '#ffc93f' : S[0]) + '" fill-opacity="' + (on ? 1 : .55) + '" stroke="' + (on ? '#a8641a' : wire) + '" stroke-width="' + (on ? 1 : 1.1) + '"/>' + (on ? '<path d="M' + (x - 3) + ' ' + (y + 5) + 'h6M' + (x - 3) + ' ' + (y + 9) + 'h6" stroke="#d98a1e" stroke-width=".9"/>' : ''); });
    }
    // 철의 것: 꽃잎, 반딧불, 낙엽, 눈 (움직임은 css, 동작 줄이기면 멈춘다)
    if (o.air !== false) for (let i = 0; i < 9; i++) { const x = n1(r() * w), y = n1(r() * h * .7), dl = n1(-r() * 9); s += se === 'winter' ? '<circle class="air" style="animation-delay:' + dl + 's" cx="' + x + '" cy="' + y + '" r="' + n1(1 + r() * 1.2) + '" fill="#fff"/>' : se === 'summer' ? (nightly ? '<circle class="tw" style="animation-delay:' + dl + 's" cx="' + x + '" cy="' + n1(h * .55 + r() * h * .35) + '" r="1.4" fill="#e9ff8a"/>' : '') : '<ellipse class="air" style="animation-delay:' + dl + 's" cx="' + x + '" cy="' + y + '" rx="2.6" ry="1.5" fill="' + (se === 'spring' ? '#f7a8bf' : '#d9762f') + '"/>'; }
    const n = lit.filter(x => ORDER.includes(x)).length, wn = week.filter(Boolean).length;
    return { svg: '<svg class="stdg-sky" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + s + '</svg>', ink: S[2], top: S[0], tod, season: se, fest: ft,
      label: '별빛 마을, ' + ({ spring: '봄', summer: '여름', fall: '가을', winter: '겨울' })[se] + ' ' + ({ dawn: '아침', day: '낮', dusk: '저녁', night: '밤' })[tod] + '.' + (ft ? ' ' + ft.say : '') + ' 여덟 집 가운데 ' + n + '집에 불이 켜졌다. 이번 주 등불 ' + wn + '개.' };
  }
  // ── 한 달의 별자리 ── 날마다 자리가 정해져 있고 (해와 달로 고른다), 그날 모은 별이 많을수록 크다. 안 한 날은 작은 점. 한 날끼리 선으로 잇는다
  function stars(o) {
    const w = o.w || 300, h = o.h || 96, days = o.days || {}, ks = Object.keys(days).sort(); if (!ks.length) return '';
    const mon = ks[0].slice(0, 7), r = rnd('stars:' + mon), last = new Date(+mon.slice(0, 4), +mon.slice(5), 0).getDate(), P = [];
    for (let i = 1; i <= last; i++) P.push([n1(12 + (w - 24) * ((i - 1) / (last - 1)) + (r() - .5) * 7), n1(14 + r() * (h - 28))]);
    let s = '<rect width="' + w + '" height="' + h + '" rx="10" fill="#101a33"/>', line = '';
    for (let i = 1; i <= last; i++) { const n = days[mon + '-' + pad(i)] || 0, [x, y] = P[i - 1]; if (n) line += (line ? 'L' : 'M') + x + ' ' + y; }
    s += '<path d="' + (line || 'M0 0') + '" fill="none" stroke="#9fb6ea" stroke-opacity=".55" stroke-width="1.2" stroke-linejoin="round"/>';
    for (let i = 1; i <= last; i++) { const n = days[mon + '-' + pad(i)] || 0, [x, y] = P[i - 1]; s += n ? star5(x, y, 3.2 + Math.min(9, n) * .62, '#ffe28a') : '<circle cx="' + x + '" cy="' + y + '" r="1.1" fill="#6f7fa8"/>'; }
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + s + '</svg>';
  }
  const tone = (d, dark) => SKY[dark ? 'dark' : 'light'][todOf(d || new Date())][0]; // 지금 하늘의 색 (게임 화면 맨 위의 옅은 물)
  window.STDG_ART = { face, tone, dress, sky, fest, stars, names: Object.keys(F), order: ORDER };
})();
