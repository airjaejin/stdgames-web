







(function () {
  const PIC = () => window.STDG_PICS, NAMES = ['turtle', 'rabbit', 'fox', 'bear', 'squirrel', 'duck', 'owl', 'cat'];
  const EM = { '🐢': 'turtle', '🐇': 'rabbit', '🦊': 'fox', '🐻': 'bear', '🐿': 'squirrel', '🦆': 'duck', '🦉': 'owl', '🐱': 'cat' }, bare = s => s.replace(/\uFE0F/g, '');
  let ER = null;
  function table() { if (ER || !PIC()) return ER; const E = PIC().EM; for (const k in E) EM[bare(k)] = E[k]; ER = new RegExp('(?:' + Object.keys(EM).sort((a, b) => b.length - a.length).join('|') + ')\\uFE0F?', 'gu'); return ER; }
  const face = (n, mood) => PIC() ? PIC().face(n, mood) : '', draw = e => { const k = EM[bare(e)]; return NAMES.includes(k) ? face(k) : PIC().mark(k); };

  const moodFace = face;

  const SAY = {
    turtle: { hi: ['왔는가. 천천히 두세.', '앉게. 급할 것 없네.', '사다리는 이따 타도 되네. 한 판 두세.'], ow: ['어이쿠, 잘 봤네.', '거기가 비었군.', '허허, 당했네.'], hah: ['이건 내가 챙기겠네.', '느려도 갈 데는 가네.', '미안하네. 내가 가져가지.'], hot: ['음, 이제 좀 보이는군.', '슬슬 끝이 보이는군.'], cold: ['이거 곤란하군.', '잠깐, 생각 좀 하세.'],
      lost: ['졌네. 손이 맵군.', '잘 뒀네. 또 오게.', '허허, 한 수 배웠네.'], won: ['오늘은 내가 이겼네.', '서두르더군. 한 판 더 하겠나.', '괜찮네. 나도 숱하게 졌네.'], draw: ['비겼군. 차나 한잔하세.', '둘 다 잘 뒀네.'], tip: ['다음 판은 혼자 해 보게.', '길은 봤으니 이제 자네가 걸어 보게.'] },
    rabbit: { hi: ['빨리 두자, 빨리!', '배달 가기 전에 딱 한 판!', '난 준비 끝!'], ow: ['앗!', '어, 그걸 못 봤네!', '잠깐, 뭐야?'], hah: ['내 거!', '하나 잡았다!', '봤지?'], hot: ['나 지금 잘되는데?', '거의 다 왔어!'], cold: ['어, 어, 어!', '숨 좀 돌리자!'],
      lost: ['졌다! 한 판 더!', '빠르네. 인정.', '다음엔 안 져!'], won: ['이겼다!', '내가 조금 빨랐지?', '또 두자, 또!'], draw: ['비겼네! 그럼 다시!', '그렇게 뛰었는데 비겼어!'], tip: ['이번 건 연습이야! 다시!', '힌트 없이 붙어!'] },
    fox: { hi: ['내기 한 판 어때?', '나 여우야. 조심해.', '오늘은 뭘 걸까?'], ow: ['흠, 제법인데.', '그건 장부에 없었는데.', '못 본 걸로 하면 안 될까?'], hah: ['잘 받을게.', '고마워. 사양은 안 해.', '그 수 기다렸어.'], hot: ['내기는 끝난 것 같은데?', '웃음을 못 참겠네.'], cold: ['덥네. 창문 좀 열까?', '이건 계산에 없었는데.'],
      lost: ['졌어. 장부에 달아 둬.', '제법이네. 또 봐.', '이런, 내가 속았네.'], won: ['내기는 내가 이겼지?', '아직 멀었어. 또 와.', '장부에 한 줄 더 적을게.'], draw: ['비겼네. 내기 값은 반씩.', '이번엔 봐준 거야.'], tip: ['귀띔받은 판은 장부에 안 적어.', '혼자 이겨 보든가.'] },
  };

  const LATER = {
    turtle: [[1, 7, { hi: ['앉게. 둘이 두면 저 등이 켜진다네.', '왔는가. 혼자 두니 영 심심하더군.'], hot: ['이 판 끝나면 등이 또 켜지겠군.'], lost: ['졌네. 그래도 등은 켜졌으니 됐네.'], won: ['내가 이겼네. 1년을 쉬었더니 손이 근질거렸거든.'], draw: ['비겼군. 등은 누가 이겼는지 안 물어보네.'] }], [2, 8, { hi: ['왔는가, 우리 마을 사람.'], lost: ['우리 마을 사람한테 졌으니 괜찮네.'] }]],
    rabbit: [[1, 7, { hi: ['배달 끝! 한 통도 안 잃어버렸어!'], cold: ['어, 어! 그래도 안 도망가!'], lost: ['졌다! 이번엔 안 숨겨! 나 졌어!'], won: ['이겼다! 이건 바로 말해도 되지?'] }], [2, 8, { hi: ['네 집 앞이라 금방 왔어! 두자!'] }]],
    fox: [[1, 4, { hi: ['오늘은 끝까지 둘게. 진짜로.'], cold: ['안 엎어. 봐, 두 손 다 무릎에 있잖아.'], lost: ['졌어. 판은 그대로 둘게. 잘 뒀으니까.'], won: ['끝까지 두니까 이기기도 하네.'] }], [2, 5, { hi: ['소매 볼래? 아무것도 없어.'], lost: ['졌어. 소매까지 탈탈 털었는데.'] }]],
  };

  const read = () => { let j = null; try { j = JSON.parse(localStorage.getItem('stdg:journey')); } catch (e) {   } if (!j) return [0, 0]; const e = j.done && j.cl ? 1 : 0; return [Math.min(8, (j.n | 0) + e), j.s2 > 7 ? 8 : (j.s2 | 0) + (j.d2 >= 0 ? e : 0)]; };
  let said = '';

  const FOE = ['', 'turtle', 'rabbit', 'fox'], MOODS = { hi: 'joy', ow: 'oops', hah: 'joy', hot: 'joy', cold: 'sad', lost: 'oops', won: 'joy', draw: 'think', think: 'think', tip: 'think' };
  const foe = (n, kind, i) => { const a = FOE[n]; if (!a) return null; const R = read(), L = LATER[a].filter(x => R[x[0] - 1] >= x[1]).reverse().flatMap(x => x[2][kind] || []).concat(SAY[a][kind] || []), K = 'stdg-said'; if (!L.length) return { face: moodFace(a, MOODS[kind]), text: '' }; try { said = sessionStorage.getItem(K) || said; } catch (e) {   } let t = L[(i | 0) % L.length]; if (t === said && L.length > 1) t = L[((i | 0) + 1) % L.length]; said = t; try { sessionStorage.setItem(K, t); } catch (e) {   } return { face: moodFace(a, MOODS[kind]), text: t }; };

  function dress(root) {
    if (!root || !root.ownerDocument || !table()) return; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), hit = [];
    for (let n = w.nextNode(); n; n = w.nextNode()) { ER.lastIndex = 0; if (ER.test(n.nodeValue) && !n.parentNode.closest('.stdg-em, option, textarea, title, pre')) hit.push(n); }
    for (const n of hit) {
      const f = document.createDocumentFragment(), t = n.nodeValue; let i = 0; ER.lastIndex = 0;
      for (let m = ER.exec(t); m; m = ER.exec(t)) { if (m.index > i) f.append(t.slice(i, m.index)); const s = document.createElement('stdg-em'); s.className = 'stdg-em'; s.innerHTML = draw(m[0]) + '<stdg-t></stdg-t>'; s.lastChild.textContent = m[0]; f.append(s); i = m.index + m[0].length; }
      if (i < t.length) f.append(t.slice(i)); n.replaceWith(f);
    }
  }


  const pad = n => String(n).padStart(2, '0'), key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const LUNAR = {
    2027: ['02-07', '02-21', '06-09', '08-08', '09-15'], 2028: ['01-27', '02-10', '05-28', '08-26', '10-03'], 2029: ['02-13', '02-27', '06-16', '08-16', '09-22'], 2030: ['02-03', '02-17', '06-05', '08-05', '09-12'],
  };
  const FEST = {
    ny: ['🌄', '새해 첫날', '새해 첫날. 마을 뒤로 해가 떠오른다.'], seol: ['🪁', '설날', '설날이라 방패연이 떴다.'], bo: ['🌕', '대보름', '대보름. 올해 첫 보름달이 떴다.'],
    kid: ['🎈', '어린이날', '어린이날이라 온 마을에 풍선을 띄웠다.'], dano: ['🎏', '단오', '단오. 큰 나무에 그네를 맸다.'], chil: ['🌌', '칠석', '칠석. 은하수에 다리가 놓이는 밤이다.'],
    chu: ['🌕', '추석', '추석이라 달이 크다. 감도 다 익었다.'], han: ['🔤', '한글날', '한글날이라 글자 풍선을 띄웠다.'], dong: ['🥣', '동지', '동지. 밤이 가장 길어서 팥죽을 쑨다.'], xmas: ['🎄', '성탄', '성탄. 마을 어귀 큰 나무에 장식을 달았다.'], eve: ['🔔', '한 해 마지막 날', '한 해의 마지막 날. 다들 종을 치러 모인다.'],
  };
  function fest(d) {
    d = d || new Date(); const y = d.getFullYear(), md = pad(d.getMonth() + 1) + '-' + pad(d.getDate()), L = LUNAR[y] || [], near = (x, a, b) => { if (!x) return false; const t = new Date(y + '-' + x + 'T12:00:00'), n = Math.round((new Date(key(d) + 'T12:00:00') - t) / 864e5); return n >= a && n <= b; };
    const id = md === '01-01' ? 'ny' : near(L[0], -1, 1) ? 'seol' : near(L[1], 0, 0) ? 'bo' : md === '05-05' ? 'kid' : near(L[2], 0, 0) ? 'dano' : near(L[3], 0, 0) ? 'chil' : near(L[4], -1, 1) ? 'chu' : md === '10-09' ? 'han' : md === (y % 4 === 0 ? '12-21' : '12-22') ? 'dong' : md === '12-24' || md === '12-25' ? 'xmas' : md === '12-31' ? 'eve' : '';
    return id ? { id, icon: FEST[id][0], name: FEST[id][1], say: FEST[id][2] } : null;
  }
  const seasonOf = d => { const m = d.getMonth() + 1; return m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'fall' : 'winter'; };

  function todOf(d) { const h = d.getHours() + d.getMinutes() / 60, m = d.getMonth(), k = Math.cos((m - 5.7) / 12 * 2 * Math.PI), up = 6.5 - k * 1.25, down = 18.5 + k * 1.25; return h < up - .7 || h >= down + .8 ? 'night' : h < up + 1.3 ? 'dawn' : h >= down - 1.2 ? 'dusk' : 'day'; }
  const SKY = {
    light: { dawn: ['#cfdff4', '#ffe1cc', '#1c2430', 0], day: ['#b9dcfa', '#edf7ff', '#16222e', 0], dusk: ['#e6c3dc', '#ffd9b0', '#2c1f33', .1], night: ['#15223f', '#3a5689', '#ffffff', .46] },
    dark: { dawn: ['#2b3653', '#6d5564', '#ffffff', .44], day: ['#1d3a56', '#3f6883', '#ffffff', .4], dusk: ['#33294c', '#7c4e58', '#ffffff', .46], night: ['#0a1122', '#203358', '#ffffff', .58] },
  };
  const LAND = { spring: ['#b9d8a8', '#93c184', '#7fae70'], summer: ['#9ccf97', '#6cb173', '#559a5e'], fall: ['#e3bd83', '#cf9350', '#b57a3f'], winter: ['#dbe6ef', '#eef4f8', '#ffffff'] };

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

    if (tod === 'night' || o.dark) for (let i = 0; i < w / 14; i++) { const q = r(); s += '<circle class="' + (i % 4 === 0 ? 'tw' : '') + '" cx="' + n1(r() * w) + '" cy="' + n1(r() * h * .6) + '" r="' + n1(.5 + q * .9) + '" fill="#fff" fill-opacity="' + n1(.35 + q * .5) + '"/>'; }
    const ow = o.w || 375, mx = ow < 260 ? ow * .8 : ow < 345 ? w * .7 : w * .5, my = ow < 260 ? h * .42 : Math.min(30, h * .27), big = F1 === 'bo' || F1 === 'chu';
    if (F1 === 'chil') { for (let i = 0; i < 46; i++) { const t = i / 45, q = r(); s += '<circle cx="' + n1(w * t) + '" cy="' + n1(h * (.12 + t * .34) + (q - .5) * 15) + '" r="' + n1(.6 + r() * 1.2) + '" fill="#fff" fill-opacity=".8"/>'; } s += star5(w * .42, h * .16, 4.5, '#ffe9a8') + star5(w * .6, h * .5, 4.5, '#ffe9a8') + '<path d="M' + n1(w * .44) + ' ' + n1(h * .2) + 'Q' + n1(w * .54) + ' ' + n1(h * .2) + ' ' + n1(w * .59) + ' ' + n1(h * .45) + '" fill="none" stroke="#ffe9a8" stroke-width="1.6" stroke-dasharray="1.5 4" stroke-linecap="round"/>'; }
    else if (F1 === 'ny') s += '<circle cx="' + mx + '" cy="' + n1(b - 26) + '" r="25" fill="#ff8f5a"/><circle cx="' + mx + '" cy="' + n1(b - 26) + '" r="32" fill="#ffb27a" fill-opacity=".35"/>';
    else if (big) s += '<circle cx="' + mx + '" cy="' + (my + 6) + '" r="23" fill="#ffe9a8" fill-opacity=".25"/><circle cx="' + mx + '" cy="' + (my + 6) + '" r="17" fill="#ffe9a8"/><circle cx="' + (mx - 5) + '" cy="' + (my + 2) + '" r="3" fill="#f1d27c"/><circle cx="' + (mx + 5) + '" cy="' + (my + 9) + '" r="2.2" fill="#f1d27c"/>';
    else if (nightly) s += moon(mx, my, 10, moonAge(d), '#fdf0c4');
    else { const c = tod === 'day' ? '#ffd35a' : '#ffa45c', y = tod === 'day' ? my : h * .5; s += '<circle cx="' + mx + '" cy="' + n1(y) + '" r="15" fill="' + c + '" fill-opacity=".28"/><circle cx="' + mx + '" cy="' + n1(y) + '" r="10" fill="' + c + '"/>'; }
    if (!nightly && F1 !== 'ny') s += '<g class="cl" fill="#fff" fill-opacity=".75"><path d="M' + n1(w * .3) + ' ' + n1(h * .5) + 'h30a6 6 0 0 0-5-9 9 9 0 0 0-17-2 7 7 0 0 0-8 11z"/><path d="M' + n1(w * .74) + ' ' + n1(h * .56) + 'h24a5 5 0 0 0-4-7 7 7 0 0 0-13-2 6 6 0 0 0-7 9z"/></g>';
    const sun = F1 === 'ny' ? [mx, b - 26, 25] : big ? [mx, my + 6, 17] : [mx, nightly || tod === 'day' ? my : h * .5, 10]; if (o.bare) s = s.slice(0, s.indexOf('</defs>') + 7);

    let g = hill(w, b - 17, 8, 46, r() * 6, L[0], h) + hill(w, b - 7, 5, 30, r() * 6, L[1], h), wins = ''; const step = w / 8;
    const trees = F1 === 'xmas' ? [] : [step * 2, step * 4, step * 6.98]; for (const x of [step * 1.02, step * 3.02, step * 5.02].concat(trees)) g += tree(x, b + 1, .5 + r() * .16, se);
    ORDER.forEach((n, i) => { const [body, wn] = HOUSE[n](n1(step * (i + .5)), b, d); g += body; const on = lit.includes(n); for (const [x, y, ww, hh, rr] of wn) { if (on) wins += '<circle cx="' + n1(x) + '" cy="' + n1(y - hh / 2) + '" r="' + (nightly ? 12 : 8) + '" fill="url(#' + id + 'L)"/>'; wins += '<rect x="' + n1(x - ww / 2) + '" y="' + n1(y - hh) + '" width="' + ww + '" height="' + hh + '" rx="' + (rr || .8) + '" fill="' + (on ? '#ffd763' : nightly ? '#1c2434' : '#6a7482') + '"' + (on ? ' stroke="#a8761a" stroke-width=".7"' : '') + '/>'; } });

    if (F1 === 'seol') s += '<g class="kite"><path d="M' + n1(w * .47) + ' 12h16v20h-16z" fill="#fff7e8" stroke="#5a4632" stroke-width=".8"/><path d="M' + n1(w * .47) + ' 12h16v5h-16z" fill="#d0392b"/><circle cx="' + n1(w * .47 + 8) + '" cy="23" r="3.6" fill="none" stroke="#2f6fde" stroke-width="2"/><path d="M' + n1(w * .47 + 8) + ' 32q-8 18 6 30" fill="none" stroke="#7a6a58" stroke-width=".8"/></g>';
    if (F1 === 'bo') g += '<path d="M' + n1(step * 4 - 8) + ' ' + (b + 2) + 'l8-20 8 20z" fill="#8a5a3a"/>', wins += '<path class="fl" d="M' + n1(step * 4) + ' ' + (b - 30) + 'q9 10 5 18-5 5-10 0-3-9 5-18z" fill="#ff9d3b"/>';
    if (F1 === 'kid') [['#e5484d', .4], ['#f2b600', .5], ['#1f9d55', .58]].forEach(([c, t], i) => { const x = n1(w * t), y = 18 + i % 2 * 14; s += '<g class="kite"><path d="M' + x + ' ' + (y + 10) + 'q-4 14 2 26" fill="none" stroke="#6b7280" stroke-width=".8"/><ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="10" fill="' + c + '"/><ellipse cx="' + (x - 2.6) + '" cy="' + (y - 3.4) + '" rx="1.8" ry="2.8" fill="#fff" fill-opacity=".6"/></g>'; });
    if (F1 === 'dano') g += '<path d="M' + n1(step * 4 - 12) + ' ' + (b + 2) + 'l3-34h18l3 34M' + n1(step * 4 - 4) + ' ' + (b - 32) + 'l-3 22h14l-3-22" fill="none" stroke="#7a4b2f" stroke-width="1.8"/><rect x="' + n1(step * 4 - 8) + '" y="' + (b - 11) + '" width="16" height="2.6" fill="#d0392b"/>';
    if (F1 === 'chu') { g += box(step * 4, b, 3, 16, '#6d4a33') + '<path d="M' + n1(step * 4) + ' ' + (b - 12) + 'l-11-10M' + n1(step * 4) + ' ' + (b - 14) + 'l10-11M' + n1(step * 4) + ' ' + (b - 10) + 'v-20" stroke="#6d4a33" stroke-width="1.8" fill="none"/>'; for (const [x, y] of [[-11, -23], [10, -26], [0, -31], [-6, -17], [6, -19]]) g += '<circle cx="' + n1(step * 4 + x) + '" cy="' + (b + y) + '" r="3.2" fill="#f0762b"/>'; }
    if (F1 === 'han') ['ㄱ', 'ㅏ', 'ㄴ', 'ㅗ', 'ㄷ'].forEach((t, i) => { const x = n1(w * (.36 + i * .065)), y = 20 + (i % 2) * 13; s += '<g class="kite"><circle cx="' + x + '" cy="' + y + '" r="9" fill="' + ['#2f6fde', '#fff6ea', '#d9613f', '#fff6ea', '#1f8a4c'][i] + '" stroke="#5a4632" stroke-width=".6"/><text x="' + x + '" y="' + (y + 4.6) + '" text-anchor="middle" font-size="13" font-weight="800" fill="' + (i % 2 ? '#1f2328' : '#fff') + '">' + t + '</text></g>'; });
    if (F1 === 'dong') { g += '<path d="M' + n1(step * 4 - 11) + ' ' + (b - 9) + 'h22q0 11-6 11h-10q-6 0-6-11z" fill="#3d3a40"/><ellipse cx="' + n1(step * 4) + '" cy="' + (b - 9) + '" rx="11" ry="3" fill="#8c3b3b"/><circle cx="' + n1(step * 4 - 4) + '" cy="' + (b - 9.4) + '" r="1.6" fill="#fff"/><circle cx="' + n1(step * 4 + 3) + '" cy="' + (b - 8.6) + '" r="1.6" fill="#fff"/>'; wins += '<path class="fl" d="M' + n1(step * 4 - 4) + ' ' + (b - 14) + 'q-4-6 0-10t0-10M' + n1(step * 4 + 4) + ' ' + (b - 14) + 'q4-6 0-10t0-10" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/>'; }
    if (F1 === 'xmas') { const x = n1(step * 4); g += '<path d="M' + x + ' ' + (b - 44) + 'l9 14h-5l8 12h-6l9 15h-30l9-15h-6l8-12h-5z" fill="#2f7a4d"/>' + box(x, b + 1, 5, 5, '#6d4a33'); wins += star5(x, b - 45, 5.5, '#ffd763'); [[-3, -30, '#ff6b5e'], [4, -24, '#ffd763'], [-6, -17, '#7cc4ff'], [3, -13, '#ff6b5e'], [-9, -7, '#ffd763'], [9, -7, '#7cc4ff'], [0, -6, '#ffd763']].forEach(([a, c, k], i) => { wins += '<circle class="' + (i % 2 ? 'tw' : '') + '" cx="' + n1(x + a) + '" cy="' + (b + c) + '" r="1.9" fill="' + k + '"/>'; }); }

    for (let i = 0, k = Math.min(3, o.flags | 0); i < k; i++) { const x = n1(step * 4 + (F1 ? 15 : 0) + 9 * i), t = b - 42 + i * 9, pole = nightly ? '#f1dfc3' : '#7b6a52'; wins += '<g class="flg"><path d="M' + x + ' ' + (b + 2) + 'V' + t + '" stroke="' + pole + '" stroke-width="1.8" stroke-linecap="round"/><circle cx="' + x + '" cy="' + t + '" r="1.9" fill="#ffc93f"/><path d="M' + n1(x + 1) + ' ' + (t + 2) + 'h17l-4 5.5 4 5.5h-17z" fill="#e5484d" stroke="#8f231d" stroke-width=".5"/>' + star5(n1(x + 7.5), t + 7.5, 3.4, '#ffe27a') + '</g>'; }
    if (F1 === 'eve') g += '<path d="M' + n1(step * 4 - 12) + ' ' + (b + 2) + 'v-32h24v32" fill="none" stroke="#7a4b2f" stroke-width="2.6"/>' + roof(step * 4, b - 29, 36, 9, '#4a5563') + '<path d="M' + n1(step * 4 - 6.5) + ' ' + (b - 6) + 'q0-20 6.5-20t6.5 20z" fill="#a9873f"/><path d="M' + n1(step * 4 - 6) + ' ' + (b - 11) + 'h12" stroke="#7c6128" stroke-width="1.4"/>';
    s += g + '<rect y="' + n1(b + 1) + '" width="' + w + '" height="' + (h - b) + '" fill="' + L[2] + '"/>';
    if (S[3]) s += '<path d="M0 ' + n1(h * .46) + 'H' + w + 'V' + h + 'H0z" fill="' + S[0] + '" fill-opacity="' + S[3] + '" style="mask:linear-gradient(transparent,#000 45%);-webkit-mask:linear-gradient(transparent,#000 45%)"/>';
    s += wins;

    if (week.length === 7) {
      const y0 = h * .47, x0 = w * .04, x1 = w * .96, sag = 9, at = t => [n1(x0 + (x1 - x0) * t), n1(y0 + Math.sin(t * Math.PI) * sag)], wire = o.dark || tod === 'night' ? '#c9d2e6' : '#6b5a4a';
      s += '<path d="M' + x0 + ' ' + n1(y0) + 'Q' + n1(w / 2) + ' ' + n1(y0 + sag * 2) + ' ' + x1 + ' ' + n1(y0) + '" fill="none" stroke="' + wire + '" stroke-opacity=".7" stroke-width=".9"/>';
      week.forEach((on, i) => { const [x, y] = at((i + .5) / 7); if (on) s += '<circle cx="' + x + '" cy="' + (y + 8) + '" r="13" fill="url(#' + id + 'L)"/>'; s += '<path d="M' + x + ' ' + (y - 1) + 'v3" stroke="' + wire + '"/><rect x="' + (x - 4) + '" y="' + (y + 2) + '" width="8" height="10" rx="3.4" fill="' + (on ? '#ffc93f' : S[0]) + '" fill-opacity="' + (on ? 1 : .55) + '" stroke="' + (on ? '#a8641a' : wire) + '" stroke-width="' + (on ? 1 : 1.1) + '"/>' + (on ? '<path d="M' + (x - 3) + ' ' + (y + 5) + 'h6M' + (x - 3) + ' ' + (y + 9) + 'h6" stroke="#d98a1e" stroke-width=".9"/>' : ''); });
    }

    if (o.air !== false) for (let i = 0; i < 9; i++) { const x = n1(r() * w), y = n1(r() * h * .7), dl = n1(-r() * 9); s += se === 'winter' ? '<circle class="air" style="animation-delay:' + dl + 's" cx="' + x + '" cy="' + y + '" r="' + n1(1 + r() * 1.2) + '" fill="#fff"/>' : se === 'summer' ? (nightly ? '<circle class="tw" style="animation-delay:' + dl + 's" cx="' + x + '" cy="' + n1(h * .55 + r() * h * .35) + '" r="1.4" fill="#e9ff8a"/>' : '') : '<ellipse class="air" style="animation-delay:' + dl + 's" cx="' + x + '" cy="' + y + '" rx="2.6" ry="1.5" fill="' + (se === 'spring' ? '#f7a8bf' : '#d9762f') + '"/>'; }
    const n = lit.filter(x => ORDER.includes(x)).length, wn = week.filter(Boolean).length;
    return { svg: '<svg class="stdg-sky" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + s + '</svg>', ink: S[2], top: S[0], sun, tod, season: se, fest: ft,
      label: '별빛 마을, ' + ({ spring: '봄', summer: '여름', fall: '가을', winter: '겨울' })[se] + ' ' + ({ dawn: '아침', day: '낮', dusk: '저녁', night: '밤' })[tod] + '.' + (ft ? ' ' + ft.say : '') + ' 여덟 집 중 ' + n + '집에 불이 켜졌다. 이번 주 등불 ' + wn + '개.' + (o.flags ? ' 깃발 ' + o.flags + '개.' : '') };
  }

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
  const tone = (d, dark) => SKY[dark ? 'dark' : 'light'][todOf(d || new Date())][0];
  window.STDG_ART = { face, foe, moods: MOODS, moodFace, tone, dress, sky, fest, stars, names: NAMES, order: ORDER };
})();
