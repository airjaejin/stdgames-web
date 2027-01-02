














window.STDG_PLAYS = { solo: ['🧩', '풀기', '혼자 생각해서 푼다'], rec: ['⏱', '기록 겨루기', '같은 판을 각자 하고 기록을 겨룬다'], turn: ['♟️', '번갈아 두기', '한 판을 놓고 번갈아 둔다'] };
 
window.STDG_TAGS = [['brain', '두뇌 게임', '두뇌 머리', g => STDG_BRAIN.includes(g.area)], ['two', '둘이서', '둘이서 2인 두명 커플', g => g.vs === 'turn'], ['quick', '짧은 판', '짧은 1분', g => (g.min || 3) <= 2]];
window.STDG_FACE12 = ['spot-diff', 'slide-out', 'match3-rush', 'picture-cards', 'clue-rooms', 'trap-fox', 'memory-cards', 'reaction', 'budget-merge', 'block-count', 'pick-yut', 'firefly-watch'];
window.STDG_OPEN9 = ['memory-cards', 'spot-diff', 'reaction', 'budget-merge', 'picture-cards', 'clue-rooms', 'mix-pour', 'pick-yut', 'match3-rush'];
window.STDG_GROUPS = [["추리·규칙 찾기", "단서를 보고 숨은 규칙과 답을 맞힌다"], ["셈·숫자 칸 퍼즐", "셈을 맞춰 푼다. 숫자 칸도 있고 저울도 있다"], ["선·그림 논리 퍼즐", "숫자 단서를 읽고 선을 긋거나 칸을 칠한다"], ["지뢰 찾기", "숫자를 보고 지뢰를 찾는다. 찍을 일은 없다"], ["밀기·빠져나가기", "막힌 것을 밀고 옮겨 길을 낸다"], ["타일·카드 맞추기", "놓고 옮기고 짝을 지어 판을 비운다"], ["합치기", "같은 것끼리 합쳐 더 큰 것을 만든다"], ["기억·반응·암산", "외우고, 셈하고, 재빨리 누른다"], ["손 빠르기", "때맞춰 누르고 피하고 쏜다"], ["판 놀이와 묘수", "컴퓨터와 두거나, 혼자 묘수를 푼다"], ["오래된 놀이", "고누, 윷처럼 옛날부터 하던 놀이"]];
 
window.STDG_AREAS = [   ['기억력', '본 것을 외웠다가 떠올린다', 'memory'], ['집중력', '눈을 떼지 않고 찾는다', 'focus'], ['순발력', '보자마자 고르고 누른다', 'quick'], ['셈', '세고 더하고 무게를 맞춘다', 'count'], ['공간', '돌리고 접고 이어 본다', 'space'], ['추리', '단서로 답을 좁힌다', 'logic'], ['수읽기', '몇 수 앞을 그려 본다', 'reading'], ['둘이 두기', '컴퓨터나 친구와 번갈아 둔다', 'two'], ['쉬어 가기', '손과 운으로 가볍게 한다', 'rest']];
window.STDG_BRAIN = window.STDG_AREAS.slice(0, 7).map(a => a[0]);
window.STDG_GAMES = [
  { slug: 'think-ladder', title: '생각 사다리',      kind: 'think', group: '추리·규칙 찾기', area: '추리', min: 5, rule: '씨앗에서 숲까지, 다섯 문제 승급 시험에서 넷을 맞히면 한 단계 오른다. 답마다 풀이를 보여 준다.', alias: '문제 풀기 퀴즈', first: 4, mix: '도형·수·논리·공간 문제 묶음 + 승급 시험', daily: 1 },
  { slug: 'pattern-iq',   title: '도형 규칙 찾기',   kind: 'think', group: '추리·규칙 찾기', area: '추리', min: 3, rule: '3×3 도형 표의 규칙을 찾아 빈칸에 맞는 도형을 고른다.', duel: 1, alias: '도형 패턴 추리', vs: 'rec', first2: 6 },
  { slug: 'hidden-rule',  title: '숨은 규칙',        kind: 'think', group: '추리·규칙 찾기', area: '추리', min: 3, rule: '숫자 셋을 넣어 보며 숨은 규칙을 알아맞힌다. 시험은 적을수록 좋다.', alias: '규칙 찾기 추리' },
  { slug: 'block-count',  title: '쌓기나무 세기',    kind: 'think', group: '추리·규칙 찾기', area: '공간', min: 3, rule: '쌓아 놓은 나무토막을 보고 개수를 맞힌다. 가려진 토막도 센다.', alias: '쌓기나무 나무토막 블록 세기 공간', first2: 4, duel2: 1, vs: 'rec' },
  { slug: 'paper-holes',  title: '접은 종이 구멍',   kind: 'think', group: '추리·규칙 찾기', area: '공간', min: 3, rule: '종이를 접어 구멍을 뚫었다. 펼쳤을 때 구멍이 날 자리를 모두 누른다.', alias: '종이접기 색종이 구멍 펼치기 공간', duel2: 1, vs: 'rec' },
  { slug: 'house-clues',  title: '이웃집 추리',      kind: 'think', group: '추리·규칙 찾기', area: '추리', min: 5, rule: '단서를 읽고 어느 집에 누가 사는지, 지붕은 무슨 색인지 맞힌다.', first: 5, mix: '논리 격자 + 이유를 알려 주는 힌트', daily: 1, alias: '논리 추리 퍼즐 아인슈타인', seek: ['이웃집 추리 · 논리 추리 퍼즐'] },
  { slug: 'clue-rooms',   title: '숨바꼭질 방 찾기', kind: 'think', group: '추리·규칙 찾기', area: '추리', min: 5, rule: '단서로 아이들이 숨은 칸을 찾는다. 아무도 없는 방에 보물이 있다.', alias: '추리 단서 숨바꼭질' },
  { slug: 'liar-baseball',title: '거짓말 숫자야구',  kind: 'think', group: '추리·규칙 찾기', area: '추리', min: 5, rule: '숨은 세 자리 수를 맞힌다. 대답 중 하나는 거짓말이다.', mix: '숫자야구 + 거짓말 하나', daily: 1, duel: 1, alias: '숫자야구 야구', vs: 'rec', seek: ['거짓말 숫자야구 · 숫자야구', '숫자야구다. 모두 참말인 원래 규칙으로도 한다.'] },
  { slug: 'fake-coin',    title: '가짜 동전 찾기',   kind: 'think', group: '추리·규칙 찾기', area: '추리', min: 3, rule: '무게가 다른 동전 하나를 정해진 횟수만 저울에 달아 찾는다.', alias: '저울 동전', mix: '저울 문제 + 운이 안 통하는 상대', daily: 1 },
  { slug: 'trick-quiz',   title: '함정 퀴즈',        kind: 'think', group: '추리·규칙 찾기', area: '추리', min: 3, rule: '문제를 잘 읽어야 풀리는 함정 문제를 푼다.', alias: '넌센스 상식 문제' },
  { slug: 'make-number',  title: '목표 수 만들기',   kind: 'think', group: '셈·숫자 칸 퍼즐', area: '셈', min: 3, rule: '숫자 네 개를 한 번씩 모두 써서 더하고 빼고 곱하고 나눠 목표 수를 만든다.', mix: '24 만들기 + 바뀌는 목표', daily: 1, alias: '사칙연산 수학 계산' },
  { slug: 'mobile-balance', title: '모빌 달기',      kind: 'think', group: '셈·숫자 칸 퍼즐', area: '셈', min: 3, rule: '추를 모두 걸어 모든 막대를 수평으로 만든다. 받침점에서 멀리 걸수록 무겁게 기운다.', alias: '저울 균형', duel: 2, vs: 'rec' },
  { slug: 'matchsticks',  title: '성냥개비 셈',      kind: 'think', group: '셈·숫자 칸 퍼즐', area: '셈', min: 3, rule: '성냥개비 하나를 옮겨 틀린 식을 맞게 고친다.', alias: '성냥 개비 수식', seek: ['성냥개비 셈 · 성냥개비 퍼즐', '성냥개비 퍼즐이다.'] },
  { slug: 'cross-math',   title: '식 가로세로',      kind: 'think', group: '셈·숫자 칸 퍼즐', area: '셈', min: 5, rule: '남은 숫자를 빈칸에 놓아 가로 식과 세로 식을 모두 맞춘다.', mix: '십자말풀이 × 셈', daily: 1, alias: '수학 계산' },
  { slug: 'sum-cross',    title: '합 가로세로',      kind: 'think', group: '셈·숫자 칸 퍼즐', area: '셈', min: 5, rule: '칸에 1~9를 넣어 줄마다 주어진 합을 맞춘다. 한 줄에 같은 수는 없다.', alias: '숫자 합 퍼즐' },
  { slug: 'sudoku',       title: '숫자 채우기 9×9',  kind: 'think', group: '셈·숫자 칸 퍼즐', area: '추리', min: 10, rule: '가로줄, 세로줄, 3×3 칸마다 1~9를 한 번씩 쓴다.', alias: '스도쿠 sudoku 수도쿠 넘버 플레이스', seek: ['숫자 채우기 9×9 · 스도쿠', '스도쿠다. 쉬움, 보통, 어려움을 고른다.'] },
  { slug: 'rule-sudoku',  title: '규칙 더한 숫자 채우기', kind: 'think', group: '셈·숫자 칸 퍼즐', area: '추리', min: 5, rule: '가로줄, 세로줄, 2×3 칸마다 1~6을 한 번씩 쓴다. 판마다 합 묶음, 부등호, 온도계 같은 규칙이 더해진다.', mix: '숫자 채우기 + 판마다 다른 규칙', daily: 1, alias: '스도쿠 sudoku 변형' },
  { slug: 'domino-zones', title: '골패 가로세로', kind: 'think', group: '셈·숫자 칸 퍼즐', area: '셈', min: 5, rule: '골패를 모두 놓아 가로줄과 세로줄 끝에 적힌 합을 맞춘다.', mix: '골패 + 줄 합', daily: 1, alias: '도미노 골패 합' },
  { slug: 'crown-zones',  title: '구역 등불', kind: 'think', group: '셈·숫자 칸 퍼즐', area: '추리', min: 5, rule: '가로줄, 세로줄, 구역마다 등불을 하나씩 켠다. 등불끼리 닿지 않는다.', alias: '등불 배치 논리' },
  { slug: 'shuffled-nonogram', title: '순서 없는 노노그램', kind: 'think', group: '선·그림 논리 퍼즐', area: '추리', min: 5, rule: '줄 끝의 수만큼 이어 칠해 그림을 찾는다. 다만 수의 순서는 알려 주지 않는다.', mix: '노노그램 + 섞인 힌트', alias: '노노그램 nonogram 네모 그림 로직', seek: ['순서 없는 노노그램 · 노노그램 퍼즐', '노노그램이다. 원래 규칙과, 수의 순서를 알려 주지 않는 새 규칙을 고른다.'] },
  { slug: 'room-loop',    title: '방 고리',          kind: 'think', group: '선·그림 논리 퍼즐', area: '추리', min: 5, rule: '방마다 한 번씩 들르는 고리 하나를 그린다. 숫자는 그 방에서 지나는 칸 수.', alias: '고리 잇기' },
  { slug: 'rect-split',   title: '네모 나누기',      kind: 'think', group: '선·그림 논리 퍼즐', area: '공간', min: 5, rule: '판을 네모로 나눈다. 네모마다 숫자 하나, 넓이는 그 숫자.', alias: '사각형 나누기 넓이' },
  { slug: 'island-bridge',title: '섬 다리 잇기',     kind: 'think', group: '선·그림 논리 퍼즐', area: '추리', min: 5, rule: '섬의 숫자만큼 다리를 놓아 모든 섬을 잇는다. 다리는 겹치지 않는다.', alias: '다리 놓기 섬' },
  { slug: 'color-link',   title: '색줄 잇기',        kind: 'think', group: '선·그림 논리 퍼즐', area: '공간', min: 3, rule: '같은 색 실감개끼리 실로 이어 판을 다 채운다. 실은 겹치지 않는다.', alias: '선 잇기 점 잇기' },
  { slug: 'one-stroke',   title: '한붓그리기',       kind: 'think', group: '선·그림 논리 퍼즐', area: '수읽기', min: 3, rule: '모든 선을 한 번씩만 지나도록 손을 떼지 않고 그린다.', alias: '한 줄 그리기', first: 6, duel: 1, vs: 'rec', seek: ['한붓그리기 퍼즐'] },
  { slug: 'lights-off',   title: '불 끄기',          kind: 'think', group: '선·그림 논리 퍼즐', area: '수읽기', min: 3, rule: '칸을 누르면 그 칸과 이웃이 뒤집힌다. 불을 모두 끈다.', alias: '불 끄기 전등 스위치' },
  { slug: 'pipe-flip',    title: '관 잇기 색 뒤집기',kind: 'think', group: '선·그림 논리 퍼즐', area: '공간', min: 3, rule: '물이 지나간 관은 주황과 파랑이 뒤바뀐다. 관을 돌려 모두 파랑으로 만든다.', alias: '파이프 수도관' },
  { slug: 'light-bend',   title: '빛 꺾기',          kind: 'think', group: '선·그림 논리 퍼즐', area: '공간', min: 3, rule: '빈칸에 거울을 놓아 빛이 별을 번호 순서대로 지나게 한다.', alias: '거울 레이저 빛', duel: 2, vs: 'rec' },
  { slug: 'hidden-ships', title: '숨은 배 찾기',     kind: 'think', group: '선·그림 논리 퍼즐', area: '추리', min: 3, rule: '줄 끝의 수는 그 줄에 있는 배 칸의 수다. 배끼리는 닿지 않는다. 숨은 배를 모두 찾는다.', daily: 1, alias: '배 찾기 해전 논리', duel: 2, vs: 'rec' },
  { slug: 'mine-rules',   title: '규칙 바뀌는 지뢰찾기', kind: 'think', group: '지뢰 찾기', area: '추리', min: 5, rule: '판마다 숫자의 뜻이나 지뢰 놓는 법이 하나씩 다르다. 찍지 않고 풀린다.', mix: '지뢰찾기 + 판마다 다른 규칙', daily: 1, alias: '지뢰찾기 지뢰 찾기', seek: ['규칙 바뀌는 지뢰찾기 · 지뢰찾기', '지뢰찾기다. 기본 규칙부터 하고, 판마다 규칙이 하나씩 바뀐다.'] },
  { slug: 'mine-path',    title: '지뢰밭 건너기',    kind: 'think', group: '지뢰 찾기', area: '추리', min: 5, rule: '숫자를 보고 지뢰를 피해 출구까지 간다. 지나온 칸은 무너져 돌아갈 수 없다.', mix: '지뢰찾기 × 한붓그리기', daily: 1, alias: '지뢰찾기 지뢰 찾기' },
  { slug: 'mine-trap',    title: '지뢰 가두기',      kind: 'think', group: '지뢰 찾기', area: '추리', min: 3, rule: '지뢰 둘레 칸을 모두 열면 지뢰가 갇혀 사라진다.', alias: '지뢰찾기 지뢰 찾기' },
  { slug: 'hex-sweeper',  title: '육각 지뢰찾기',    kind: 'think', group: '지뢰 찾기', area: '추리', min: 5, rule: '육각 칸 지뢰찾기. 숫자는 둘레 여섯 칸의 지뢰 수.', alias: '지뢰찾기 지뢰 찾기' },
  { slug: 'slide-out',    title: '나룻배 물길 내기', kind: 'think', group: '밀기·빠져나가기', area: '수읽기', min: 3, rule: '통나무를 밀어 나룻배가 위로 나갈 물길을 연다.', first: 3, alias: '블록 밀기 나룻배' },
  { slug: 'crumble-push', title: '무너지는 창고',    kind: 'think', group: '밀기·빠져나가기', area: '수읽기', min: 3, rule: '상자를 밀어 자리에 놓는다. 지나간 바닥은 무너진다.', alias: '창고지기 상자 밀기' },
  { slug: 'switch-escape',title: '스위치 벽 탈출',   kind: 'think', group: '밀기·빠져나가기', area: '수읽기', min: 3, rule: '스위치를 밟으면 같은 색 벽이 열리고 닫힌다. 출구로 나간다.', alias: '미로 탈출' },
  { slug: 'arrow-escape', title: '새 떼 날리기', kind: 'think', group: '밀기·빠져나가기', area: '수읽기', min: 3, rule: '누른 새는 보는 쪽으로 날아가고, 그 옆의 새는 고개를 돌린다. 모두 날려 보낸다.', alias: '새 날리기 차례 퍼즐' },
  { slug: 'river-cross',  title: '강 건너기',        kind: 'think', group: '밀기·빠져나가기', area: '수읽기', min: 3, rule: '배에 태울 수 있는 만큼 태워, 탈 없이 모두 강을 건넌다.', alias: '강 건너기 늑대 양 염소 배추 논리' },
  { slug: 'trap-fox',     title: '여우 가두기', kind: 'think', group: '밀기·빠져나가기', area: '수읽기', min: 3, rule: '칸을 하나씩 막아 달아나는 여우를 가둔다. 빵을 놓으면 여우가 그쪽으로 샌다.', alias: '여우 막기 울타리' },
  { slug: 'slide-blocked',title: '막힌 칸 숫자 밀기',kind: 'think', group: '밀기·빠져나가기', area: '공간', min: 3, rule: '고정된 벽이 있는 판에서 숫자 조각을 밀어 차례대로 놓는다.', alias: '15퍼즐 숫자 밀기 숫자퍼즐 슬라이딩 퍼즐', seek: ['막힌 칸 숫자 밀기 · 15퍼즐', '15퍼즐이다. 벽 없는 4×4 판으로 원래 규칙도 하고, 벽을 세운 판도 한다.'] },
  { slug: 'picture-cards',title: '조각 그림 카드',   kind: 'think', group: '타일·카드 맞추기', area: '공간', min: 3, rule: '카드 자리를 맞바꿔 그림을 맞춘다. 맞게 붙은 카드는 한 덩어리로 움직인다.', alias: '그림 맞추기 퍼즐 조각', mix: '직소 × 카드 바꾸기', daily: 1 },
  { slug: 'mix-pour',     title: '섞이는 물감 따르기',kind: 'think', group: '타일·카드 맞추기', area: '수읽기', min: 3, rule: '물감을 부어 통마다 한 색으로 채운다. 빨강, 노랑, 파랑이 만나면 섞여 새 색이 된다.', alias: '물 따르기 색 물', first: 1, mix: '물 따르기 + 색 섞기', duel: 1, vs: 'rec', first2: 2 },
  { slug: 'five-lines',   title: '꽃밭 다섯 줄', kind: 'think', group: '타일·카드 맞추기', area: '수읽기', min: 3, rule: '꽃을 옮겨 같은 꽃 다섯을 한 줄로 모은다. 옮길 때마다 씨앗이 꽃으로 핀다.', alias: '다섯 줄 맞추기 꽃' },
  { slug: 'clump-pop',    title: '덩어리 터뜨리기',  kind: 'think', group: '타일·카드 맞추기', area: '쉬어 가기', min: 3, rule: '붙어 있는 같은 색 덩어리를 눌러 터뜨린다. 클수록 점수가 크다.', alias: '같은 색 터뜨리기', daily: 1 },
  { slug: 'dot-chain',    title: '번갈아 잇기', kind: 'think', group: '타일·카드 맞추기', area: '수읽기', min: 3, rule: '조각 두 가지를 번갈아 이어 지운다. 정해진 수 안에 목표를 채운다.', alias: '잇기 지우기' },
  { slug: 'match3-rush',  title: '손님 빵 맞추기', kind: 'hand',  group: '타일·카드 맞추기', area: '쉬어 가기', min: 2, rule: '이웃한 빵을 바꿔 셋을 맞춘다. 손님이 시킨 빵을 채워 주면 점수가 크다. 90초.', quick: 1, duel: 1, alias: '빵집 셋 맞추기 3매치 쓰리매치', vs: 'rec' },
  { slug: 'planet-merge', title: '행성 합치기', kind: 'hand',  group: '합치기', area: '쉬어 가기', min: 3, rule: '가운데로 끌려가는 천체를 던진다. 같은 것이 닿으면 한 단계 커진다. 둥근 테를 넘치면 끝.', duel: 1, alias: '합치기 머지 merge', vs: 'rec' },
  { slug: 'budget-merge', title: '바위 사이 합치기', kind: 'think', group: '합치기', area: '셈', min: 3, rule: '바위 사이로 등불을 밀어 같은 수끼리 합친다. 정해진 횟수 안에 목표 수를 만든다.', daily: 1, duel: 1, alias: '합치기 머지 merge 숫자', vs: 'rec' },
  { slug: 'number-match', title: '숫자 짝 + 낙하',   kind: 'think', group: '합치기', area: '셈', min: 3, rule: '같거나 합이 10인 두 수를 지운다. 지우면 위의 수가 떨어진다.', alias: '숫자 짝 맞추기' },
  { slug: 'memory-cards', title: '짝 맞추기',        kind: 'think', group: '기억·반응·암산', area: '기억력', min: 3, rule: '카드를 두 장씩 뒤집어 같은 그림을 찾는다. 적게 뒤집을수록 좋다.', duel: 1, alias: '기억력 메모리 짝맞추기 카드 뒤집기', vs: 'rec', seek: ['짝 맞추기 · 같은 그림 찾기'], first2: 1 },
  { slug: 'spot-diff',    title: '다른 그림 찾기',  kind: 'think', group: '기억·반응·암산', area: '집중력', min: 3, rule: '두 그림에서 다른 곳 다섯을 찾아 누른다. 빨리 찾을수록 좋다.', duel: 3, alias: '틀린 그림 찾기 틀린그림찾기 다른그림찾기 눈썰미', vs: 'rec', seek: ['다른 그림 찾기 · 틀린그림찾기', '틀린그림찾기다.'], first2: 3 },
  { slug: 'n-back',       title: 'N칸 전 기억',      kind: 'think', group: '기억·반응·암산', area: '기억력', min: 3, rule: '지금 칸이 N번 전 칸과 같으면 누른다.', alias: '기억력 엔백 n-back', seek: ['N칸 전 기억 · 엔백 연습', '엔백(N-back)이다. 1칸 전부터 3칸 전까지 고른다.'], duel2: 1, vs: 'rec' },
  { slug: 'light-order',  title: '등불 차례',        kind: 'think', group: '기억·반응·암산', area: '기억력', min: 3, rule: '등불이 켜진 차례를 외워 그대로 누른다. 달이 뜨면 거꾸로 누른다.', duel: 1, alias: '순서 기억 기억력 차례 외우기', vs: 'rec', short: 1 },
  { slug: 'firefly-watch', title: '반딧불이 지켜보기', kind: 'think', group: '기억·반응·암산', area: '집중력', min: 3, rule: '표시된 반딧불이를 눈으로 따라간다. 모두 멈추면 그 반딧불이를 찾아 누른다.', duel: 1, alias: '집중 눈으로 따라가기 관찰', vs: 'rec', short: 1 },
  { slug: 'rule-switch',  title: '바뀌는 규칙',      kind: 'hand',  group: '기억·반응·암산', area: '순발력', min: 1, rule: '위에 적힌 규칙대로 아래 셋에서 하나를 고른다. 규칙은 도중에 바뀐다. 60초.', quick: 1, duel: 1, alias: '색 모양 개수 고르기 순발력', vs: 'rec' },
  { slug: 'number-hunt',  title: '숫자 차례 찾기',   kind: 'hand',  group: '기억·반응·암산', area: '집중력', min: 1, rule: '흩어진 숫자를 1부터 차례대로 빨리 누른다.', alias: '숫자 빨리 누르기', quick: 1, duel: 1, vs: 'rec' },
  { slug: 'reaction',     title: '반응 속도',        kind: 'hand',  group: '기억·반응·암산', area: '순발력', min: 1, rule: '밤 들판에 반딧불이 켜지는 순간 누른다. 다섯 번의 평균을 잰다.', quick: 1, duel: 1, alias: '반응속도 반사신경', vs: 'rec', seek: ['반응 속도 · 반응속도 테스트'] },
  { slug: 'quick-math',   title: '암산 1분',         kind: 'hand',  group: '기억·반응·암산', area: '셈', min: 1, rule: '1분 동안 나오는 셈을 빨리 푼다. 맞힐수록 어려워진다.', quick: 1, duel: 1, alias: '암산 계산 수학', vs: 'rec', seek: ['암산 1분 · 암산 게임'], first2: 5 },
  { slug: 'tower-stack',  title: '돌탑 쌓기', kind: 'hand',  group: '손 빠르기', area: '쉬어 가기', min: 3, rule: '오가는 돌을 눌러 올린다. 무게가 한쪽으로 쏠리면 탑이 무너진다.', first: 2, duel: 1, alias: '탑쌓기 쌓기 돌탑', vs: 'rec' },
  { slug: 'gap-flyer',    title: '골짜기 날기', kind: 'hand',  group: '손 빠르기', area: '쉬어 가기', min: 3, rule: '누르고 있으면 떠오르고, 떼면 내려간다. 벽에 닿지 않고 별을 지나간다.', duel: 1, alias: '날기 피하기 종이비행기', vs: 'rec' },
  { slug: 'pin-circle',   title: '도는 꽃밭', kind: 'hand',  group: '손 빠르기', area: '쉬어 가기', min: 3, rule: '가운데서 모종을 던져 도는 밭에 심는다. 흙이 맞아야 자라고, 심은 것은 점점 넓어진다.', alias: '모종 심기' },
  { slug: 'bubble-pick',  title: '가지 열매 떨구기', kind: 'hand',  group: '손 빠르기', area: '쉬어 가기', min: 3, rule: '쏠 열매를 직접 골라 가지에 달린 같은 열매 셋을 맞춰 떨군다. 정해진 수 안에 가지를 비운다.', alias: '열매 쏘기 구슬' },
  { slug: 'ball-bricks',  title: '불씨로 등 켜기', kind: 'hand',  group: '손 빠르기', area: '쉬어 가기', min: 3, rule: '불씨를 튕겨 등을 모두 켠다. 불씨가 떨어지면 끝.', duel: 1, alias: '튕기기 등불 벽돌깨기', vs: 'rec' },
  { slug: 'spin-breaker', title: '판 돌리는 벽돌깨기',kind: 'hand', group: '손 빠르기', area: '쉬어 가기', min: 3, rule: '받침 대신 판 전체를 돌려 공을 받아 벽돌을 깬다.', alias: '벽돌깨기' },
  { slug: 'tail-throw',   title: '꼬리 던지는 뱀',   kind: 'hand',  group: '손 빠르기', area: '쉬어 가기', min: 3, rule: '먹이를 먹어 길어지고, 꼬리를 떼어 던져 장애물을 부순다.', alias: '뱀 스네이크 snake' },
  { slug: 'twin-snakes',  title: '거울 뱀 둘',       kind: 'hand',  group: '손 빠르기', area: '쉬어 가기', min: 3, rule: '두 뱀이 거울처럼 함께 움직인다. 둘 다 살아남게 먹이를 먹는다.', alias: '뱀 스네이크 snake' },
  { slug: 'omok-puzzle',  title: '오목 묘수',        kind: 'think', group: '판 놀이와 묘수', area: '수읽기', min: 3, rule: '흑을 두어 정해진 수 안에 다섯 줄을 만든다. 백은 가장 오래 버티는 수로 막는다.', mix: '오목 + 정해진 수 안에 이기기', daily: 1, alias: '오목 gomoku 렌주 바둑돌', seek: ['오목 묘수 · 오목 문제', '오목 문제다.'] },
  { slug: 'janggi-mate',  title: '장기 외통 묘수',  kind: 'think', group: '판 놀이와 묘수', area: '수읽기', min: 3, rule: '장군을 이어 불러 정해진 수 안에 궁이 달아날 곳을 없앤다.', mix: '장기 + 정해진 수 안에 외통', daily: 1, alias: '장기 janggi 박보 묘수풀이 외통 장군', seek: ['장기 외통 묘수 · 장기 묘수풀이', '장기 묘수풀이 120문제다. 한 수부터 일곱 수까지 있고, 날마다 새 문제가 하나 나온다.'] },
  { slug: 'solo-capture', title: '혼자 잡기 장기', kind: 'think', group: '판 놀이와 묘수', area: '수읽기', min: 3, rule: '움직일 때마다 다른 말을 잡아야 한다. 등불을 든 말만 남기면 성공.', mix: '장기 말 움직임 × 혼자 하는 퍼즐', daily: 1, alias: '장기 말 janggi 체스' },
  { slug: 'mixed-chess',  title: '섞인 군대 체스',   kind: 'board', group: '판 놀이와 묘수', area: '둘이 두기', min: 10, rule: '체스와 같지만, 왕 말고 어떤 말을 받을지는 판마다 다르다. 상대 왕을 꼼짝 못 하게 하면 이긴다.', mix: '체스 + 섞인 말', alias: '체스 chess', vs: 'turn' },
  { slug: 'pop-four',     title: '빼는 사목',        kind: 'board', group: '판 놀이와 묘수', area: '둘이 두기', min: 5, rule: '돌을 떨어뜨려 넷을 잇는다. 맨 아래 내 돌을 빼서 줄을 내릴 수도 있다.', alias: '사목', mix: '사목 + 빼기', vs: 'turn', vsFirst: 1 },
  { slug: 'nine-boards',  title: '아홉 판 삼목',     kind: 'board', group: '판 놀이와 묘수', area: '둘이 두기', min: 5, rule: '내가 둔 칸의 자리가 상대가 둘 판을 정한다. 작은 판 셋을 한 줄로 이기면 승리.', mix: '삼목 안의 삼목', alias: '틱택토 tic tac toe 삼목', vs: 'turn' },
  { slug: 'shrink-omok',  title: '좁아지는 오목',    kind: 'board', group: '판 놀이와 묘수', area: '둘이 두기', min: 5, rule: '다섯 줄을 먼저 만든다. 몇 수마다 판 가장자리가 닫힌다.', alias: '오목 gomoku', vs: 'turn', vsFirst: 1, seek: ['좁아지는 오목 · 컴퓨터 오목과 2인용 오목', '오목이다. 판이 닫히지 않는 원래 규칙으로도 한다. 컴퓨터나 옆 사람과 두고, 링크로 한 수씩 주고받기도 한다.'] },
  { slug: 'line-flip',    title: '줄 지우기 뒤집기', kind: 'board', group: '판 놀이와 묘수', area: '둘이 두기', min: 5, rule: '6×6에서 끼워 뒤집는다. 한 줄이 한 색이 되면 그 줄이 사라지고 점수.', alias: '리버시', vs: 'turn' },
  { slug: 'bomb-flip',    title: '폭탄 뒤집기',      kind: 'board', group: '판 놀이와 묘수', area: '둘이 두기', min: 5, rule: '끼워 뒤집는 놀이. 다섯 번 뒤집힌 돌은 폭탄이 되고, 터진 자리는 벽이 된다.', alias: '지뢰 카드 뒤집기', vs: 'turn' },
  { slug: 'fading-omok',  title: '사라지는 돌 오목', kind: 'board', group: '판 놀이와 묘수', area: '둘이 두기', min: 5, rule: '각자 돌은 일곱 개까지(6·8 선택). 넘치게 두면 가장 오래된 돌이 사라진다.', alias: '오목 gomoku', vs: 'turn' },
  { slug: 'rule-dice',    title: '규칙 카드 주사위', kind: 'luck',  group: '판 놀이와 묘수', area: '쉬어 가기', min: 5, rule: '주사위 다섯 개로 족보를 만들어 밤마다 달을 띄운다. 넘길 때마다 규칙을 바꾸는 카드를 하나씩 얻는다.', mix: '주사위 족보 + 규칙 카드', daily: 1, alias: '주사위 dice' },
  { slug: 'pick-yut',     title: '골라 두는 윷',     kind: 'board', group: '오래된 놀이', area: '둘이 두기', min: 5, rule: '둘이 같은 윷패를 받아 하나씩 골라 쓴다. 말을 모두 먼저 내보내면 이긴다.', mix: '윷놀이 + 같은 패 골라 쓰기', alias: '윷놀이 윷 전래 놀이 명절 설날 던지는 윷', vs: 'turn', seek: ['골라 두는 윷 · 윷놀이', '윷놀이다. 윷을 던지는 원래 규칙과, 같은 윷패를 골라 쓰는 새 규칙이 있다. 컴퓨터나 옆 사람과 둔다.'] },
  { slug: 'gonu',         title: '고누',             kind: 'board', group: '오래된 놀이', area: '둘이 두기', min: 3, rule: '말을 한 칸씩 옮겨 상대의 길을 막는다. 움직일 곳이 없는 쪽이 진다.', mix: '우물고누 · 호박고누', alias: '고누 우물고누 호박고누 전래 놀이', vs: 'turn', seek: ['고누 · 우물고누와 호박고누', '옛 놀이 고누다. 우물고누와 호박고누를 컴퓨터나 옆 사람과 둔다.'] },
  { slug: 'cham-gonu',    title: '참고누',           kind: 'board', group: '오래된 놀이', area: '둘이 두기', min: 5, rule: '말 셋을 한 줄로 세우면 상대 말 하나를 뗀다. 말이 둘만 남거나 움직일 곳이 없으면 진다.', mix: '참고누 + 작은 판', alias: '참고누 곤질고누 꼰', vs: 'turn' },
  { slug: 'seed-sow',     title: '씨앗 옮기기',      kind: 'board', group: '오래된 놀이', area: '둘이 두기', min: 5, rule: '구멍 하나의 씨앗을 집어 한 알씩 뿌린다. 내 곳간에 더 많이 모으면 이긴다.', mix: '씨 뿌리기 놀이 + 작은 판', alias: '씨앗 놀이 씨뿌리기 만칼라', vs: 'turn' },
  { slug: 'first-capture',title: '먼저 따내기',      kind: 'board', group: '오래된 놀이', area: '둘이 두기', min: 3, rule: '돌을 번갈아 놓는다. 상대 돌을 둘러싸 먼저 따내는 쪽이 이긴다.', mix: '바둑의 따냄 + 6×6', alias: '바둑 따내기 돌 따먹기', vs: 'turn' },
  { slug: 'box-claim',    title: '상자 차지하기',    kind: 'board', group: '오래된 놀이', area: '둘이 두기', min: 3, rule: '점과 점 사이에 선을 하나씩 긋는다. 상자의 넷째 변을 그은 쪽이 그 상자를 갖고 한 번 더 긋는다.', mix: '점과 상자 + 상자마다 다른 점수', alias: '점 잇기 상자 땅따먹기 점과 선', vs: 'turn' },
  { slug: 'cross-block',  title: '가로세로 막기',    kind: 'board', group: '오래된 놀이', area: '둘이 두기', min: 3, rule: '한쪽은 가로로, 한쪽은 세로로 두 칸짜리 막대를 놓는다. 놓을 곳이 없는 쪽이 진다.', alias: '도미노 놓기', mix: '막대 놓기 + 막힌 칸', vs: 'turn' },
  { slug: 'mini-checkers',title: '작은 체커',        kind: 'board', group: '오래된 놀이', area: '둘이 두기', min: 5, rule: '말을 비스듬히 옮기고, 상대 말을 뛰어넘어 잡는다. 끝줄에 먼저 닿으면 이긴다.', mix: '체커 + 6×6, 끝줄 닿기', alias: '체커 checkers', vs: 'turn' },
  { slug: 'peg-jump',     title: '말 뛰어넘기',      kind: 'think', group: '오래된 놀이', area: '수읽기', min: 3, rule: '말로 옆 말을 뛰어넘어 없앤다. 말을 하나만 남긴다.', alias: '구슬 뛰어넘기', mix: '뛰어넘기 혼자 놀이 + 판마다 다른 모양', daily: 1, duel: 2, vs: 'rec' },
  { slug: 'disc-move',    title: '원판 옮기기',      kind: 'think', group: '오래된 놀이', area: '수읽기', min: 3, rule: '원판을 한 번에 하나씩 옮겨 목표 모양을 만든다. 큰 원판은 작은 원판 위에 놓을 수 없다.', mix: '원판 탑 + 판마다 다른 시작', daily: 1, alias: '하노이 탑 원판 하노이의 탑 하노이탑', duel: 2, vs: 'rec', seek: ['원판 옮기기 · 하노이의 탑', '하노이의 탑이다. 원판 3개부터 7개까지 탑을 통째로 옮긴다. 판마다 목표 모양이 다른 새 규칙도 있다.'] },
];
 
 
window.STDG_BRAIN0 = '2026-12-30';
 
window.STDG_WIDE0 = '2027-01-01';
const WIDE = 'fake-coin think-ladder house-clues rule-sudoku mine-rules mine-path picture-cards make-number cross-math domino-zones omok-puzzle'.split(' '), REST3 = ['tower-stack', 'gap-flyer', 'ball-bricks'];
window.STDG_DAYS = [['집중력', '눈을 떼지 않는다'], ['기억력', '외웠다가 떠올린다'], ['셈', '세고 더하고 맞춘다'], ['순발력', '보자마자 누른다'], ['공간', '돌리고 접어 본다'], ['수읽기', '몇 수 앞을 그린다'], ['추리', '단서로 좁혀 간다']].map(d => ({ name: d[0] + '의 날', say: d[1], area: d[0] }));
 
window.STDG_TWISTS = { one: ['tw1', '🎯', '한 번에', '되돌리기와 힌트 없이 오늘의 마지막 판을 끝낸다'], sun: ['tw2', '🌅', '지는 해', '해가 지기 전에 오늘의 마지막 판을 끝낸다'], lamp: ['tw3', '🏮', '등불 하나', '등불 하나로 오늘의 마지막 판을 끝낸다'], big: ['tw4', '⛰️', '큰 판', '일요일의 큰 판을 끝낸다'] };
const TWIST_ON = { 2: ['one', 'mobile-balance light-bend hidden-ships mix-pour peg-jump disc-move'], 4: ['sun', 'mobile-balance one-stroke light-bend hidden-ships spot-diff peg-jump'], 6: ['lamp', 'spot-diff memory-cards'], 0: ['big', 'memory-cards light-bend mobile-balance peg-jump hidden-ships disc-move budget-merge n-back'] };
window.STDG_TWIST = (day, g) => { const w = TWIST_ON[new Date(day + 'T12:00:00').getDay()]; return w && (!g || w[1].split(' ').includes(g.slug)) ? w[0] : ''; };
window.STDG_TWSTAMPS = stamps => () => { let g = {}; try { g = JSON.parse(localStorage.getItem('stdg:stamps')).got || g; } catch (e) {   } return stamps().concat(Object.values(STDG_TWISTS).map(x => ({ id: x[0], icon: x[1], name: x[2], how: x[3], hidden: false, got: g[x[0]] || '' }))); };
window.STDG_SMALL = slug => (STDG_WEEK[slug] || [])[1];
 
window.STDG_PICK3 = (day, seen, r) => {
  const lead = STDG_DAYS[new Date(day + 'T12:00:00').getDay()].area, wide = day >= STDG_WIDE0, ar = new Map(STDG_GAMES.map(g => [g, wide && REST3.includes(g.slug) ? '순발력' : g.area])), pool = STDG_GAMES.filter(g => (g.duel || g.duel2 || (wide && WIDE.includes(g.slug))) && STDG_BRAIN.includes(ar.get(g))), cost = new Map(pool.map(g => [g, r()])); let best = null, low = 1e9; let last; const tw = STDG_TWIST(day), fit = g => STDG_TWIST(day, g), fits = new Set(pool.filter(fit)), wk = [7, 14].map(n => seen(n)[2]), line = t => t.sort((a, b) => a.min - b.min || (b.short || 0) - (a.short || 0) || !!fit(a) - !!fit(b));  
  for (let n = 1; n <= 28; n++) for (const g of seen(n)) if (cost.has(g)) cost.set(g, cost.get(g) + (n < 4 ? 400 - n * 100 : 0) + (n < 8 ? 6 : 2));
  for (const a of pool) if (ar.get(a) === lead) for (const b of pool) if (ar.get(b) !== lead) for (const c of pool) {
    if (ar.get(c) === lead || ar.get(c) === ar.get(b) || c.slug < b.slug) continue; const t = [a, b, c], z = t.reduce((m, g) => Math.max(m, g.min), 0), q = t.filter(g => g.min < 3).length || (t.some(g => g.short) ? 1 : 0), v = cost.get(a) + cost.get(b) + cost.get(c) + (q ? (q - 1) * 30 : 1000) + (t.filter(g => g.min > 3).length > 1 ? 500 : 0) + (wide && a.min + b.min + c.min > 9 ? 2000 : 0) + (!tw ? 0 : (last = [c, b, a].find(g => g.min === z && fits.has(g))) ? (wk.includes(last) ? 60 : 0) : 900);
    if (v < low) { low = v; best = t; }
  }
  return line(best);
};
 

const STDG_WEEK = { 'number-hunt': ['4', '5', '6'], 'memory-cards': ['4x4', '4x5', '6x6'], 'light-bend': ['5', '6', '6'], 'mobile-balance': ['1', '2', '3'], 'peg-jump': ['s', 'm', 'l'], 'hidden-ships': ['6', '6', '7'], 'disc-move': ['3', '4', '5'], 'budget-merge': ['5', '6', '7'], 'n-back': ['1', '2', '3'] };
window.STDG_MODE3 = (g, t, day) => (day && STDG_WEEK[g.slug] ? STDG_WEEK[g.slug][[2, 0, 0, 1, 1, 2, 2][new Date(day + 'T12:00:00').getDay()]] : g.slug === 'quick-math' ? 's' : g.short && t[0] === g && !t.some(x => x.min < 3) ? '60' : undefined);
window.STDG_THEMES = [
  { name: '골고루 하는 날', say: '종류가 다 다른 세 판', list: [] },
  { name: '가볍게 시작하는 날', say: '짧은 판으로 손부터 푼다', list: ['memory-cards', 'mix-pour', 'one-stroke', 'tower-stack', 'planet-merge', 'light-bend', 'spot-diff'] },
  { name: '숫자의 날', say: '세고 더하고 맞힌다', list: ['number-hunt', 'quick-math', 'budget-merge', 'mobile-balance', 'liar-baseball', 'planet-merge'] },
  { name: '손 빠르기의 날', say: '눌러야 할 때를 놓치지 않는다', list: ['reaction', 'rule-switch', 'match3-rush', 'tower-stack', 'gap-flyer', 'ball-bricks', 'planet-merge'] },
  { name: '눈썰미 보는 날', say: '보고 기억하고 찾는다', list: ['number-hunt', 'match3-rush', 'memory-cards', 'light-order', 'firefly-watch', 'pattern-iq', 'hidden-ships', 'light-bend', 'spot-diff'] },
  { name: '순서를 따지는 날', say: '뭐부터 할지 정하면 풀린다', list: ['mix-pour', 'one-stroke', 'peg-jump', 'disc-move', 'budget-merge'] },
  { name: '오래 생각하는 날', say: '한 판쯤은 천천히', list: ['liar-baseball', 'pattern-iq', 'hidden-ships', 'mobile-balance', 'peg-jump', 'disc-move'] },
];
