




window.STDG_SEEN = {
  name: '장난감이 본 것', head: '예전에 이 장난감이 본 것',
  tales: [
    { id: 'late', t: '5분 느린 시계', bits: {
      'match3-rush': [['bear', '종소리에 맞춰 꺼냈는데 또 탔어. 화덕이 이상한가?'], ['cat', '…글쎄. 난 시계만 봐서 몰라.']],
      'number-hunt': [['rabbit', '배달 끝! 어? 아직도 여섯 시야? 나, 시간보다 빠른가 봐!'], ['cat', '…그런가 보지.']],
      'quick-math': [['owl', '예순을 세면 1분이오. 그런데 저녁 종은 예순을 다섯 번 더 세야 치오.'], ['bear', '빨리 센 거 아니야?']],
      'pin-circle': [['squirrel', '고양이는 해만 지면 시계탑에 올라가요! 뭐 해요?'], ['cat', '꽃에 물 줘. …시계탑에도 꽃 있어.']] },
      end: [['', '해 질 녘, 고양이가 시계탑 바늘을 5분 뒤로 민다.'], ['rabbit', '봤다! 그럼 나, 시간보다 빠른 게 아니었어?'], ['cat', '아홉 시 되면 다들 집에 가잖아. …5분쯤은 괜찮잖아.'], ['', '그날 밤 아홉 시는 유난히 늦게 왔다.']] },
    { id: 'stone', t: '모자란 돌', bits: {
      'omok-puzzle': [['turtle', '검은 돌이 하나 모자라네. 도토리로 치세.'], ['squirrel', '끝나면 꼭 돌려주셔야 해요! 지난번 것도요!']],
      'first-capture': [['cat', '따낸 돌은 뚜껑에 둬. 끝나고 세면 꼭 모자라.'], ['turtle', '나는 아닐세. 주머니도 없는 몸이네.']],
      'shrink-omok': [['turtle', '돌이 모자라서 큰 판은 못 채우겠군. 판을 좀 줄이세.'], ['rabbit', '좋아! 좁으면 빨리 끝나!']],
      'fading-omok': [['turtle', '이제 일곱 개씩밖에 없네. 먼저 둔 돌을 집어다 쓰세.'], ['cat', '…그거 은근히 재밌네.']] },
      end: [['rabbit', '할아버지, 등에서 달그락 소리 나!'], ['', '거북을 뒤집었더니 등껍질에서 돌이 우르르 쏟아졌다.'], ['turtle', '어쩐지 여름 내내 어깨가 결리더군.']] },
    { id: 'ledger', t: '여우의 장부', bits: {
      'hidden-rule': [['owl', '숫자 셋으로 잠근 금고라니. 무엇이 들었소?'], ['fox', '장부 한 권. 우리 집에서 제일 비싼 거야.']],
      'mini-checkers': [['bear', '방금 진 것도 장부에 적어?'], ['fox', '진 건 안 적어. 이긴 것도 안 적고.']],
      'line-flip': [['squirrel', '장부 한 줄이 통째로 지워졌어요!'], ['fox', '한 줄이 다 똑같은 날은 지워. 재미없었다는 뜻이거든.']],
      'liar-baseball': [['fox', '장부에 거짓말이 딱 한 줄 있어. 어디게?'], ['owl', '…첫 쪽부터 다시 읽겠소.']] },
      end: [['', '바람에 장부가 펼쳐졌다. 날마다 이름과 숫자가 적혀 있다.'], ['owl', '토끼 아홉, 곰 열둘… 이것은 웃은 횟수 아니오?'], ['bear', '여우 칸에는 「한 번도 안 웃음」이래.'], ['fox', '…그 줄이 거짓말이야.']] },
    { id: 'rules', t: '규칙 책 맨 뒷장', bits: {
      'rule-sudoku': [['owl', '다툴 때마다 규칙을 하나씩 더했소. 이제 아흔아홉이오.'], ['fox', '그 책, 베고 자면 딱 좋겠네.']],
      'cham-gonu': [['owl', '규칙 마흔하나. 상대 말을 떼면 그 말에게 사과할 것.'], ['bear', '그건 내가 넣어 달라고 했어. 미안해서.']],
      'rule-switch': [['rabbit', '규칙이 이렇게 많은데 언제 다 해 봐! 막 바꿔 가면서 하자!'], ['owl', '그, 그것도 적어야 하오? 규칙 쉰일곱…']],
      'rule-dice': [['bear', '내 카드는 「배고프면 쉰다」야. 좋지?'], ['owl', '규칙 여든. …나쁘지 않소.']] },
      end: [['owl', '맨 뒷장에 내가 안 쓴 규칙이 하나 있소.'], ['owl', '「규칙 백. 내일도 다시 모일 것.」 글씨가 여덟 가지요.'], ['rabbit', '한 글자씩 돌아가면서 썼지! 부엉이 차 끓이러 갔을 때!'], ['owl', '…백 가지 가운데 제일 좋은 규칙이오.']] },
    { id: 'bread', t: '밤마다 없어지는 빵', bits: {
      'make-number': [['bear', '아홉 개 구웠는데 아침에 세면 여덟이야. 더해도 빼도 여덟이야.'], ['rabbit', '여우다!']],
      'trap-fox': [['bear', '여우를 가둬 놨는데, 그날 밤에도 빵이 없어졌어.'], ['fox', '그러니까 나 아니랬잖아. 사과는 빵으로 받을게.']],
      'fake-coin': [['bear', '빵이 있던 자리에 동전이 하나 있더라. 금박 초콜릿이지만.'], ['squirrel', '도둑이 돈을 내요? 착한 도둑이에요!']],
      'firefly-watch': [['fox', '밤새 지켜봤어. 반딧불이 사이로 크고 둥근 게 지나가더라.'], ['bear', '무서워라. 누구지?']] },
      end: [['duck', '곰이 자면서 걸어 다녀요. 빵도 먹고, 값도 내고요.'], ['fox', '봤어? 그걸 왜 여태 말을 안 했어!'], ['duck', '아무도 안 물어봐서요.'], ['bear', '…어쩐지 아침마다 배가 안 고프더라.']] },
    { id: 'duck', t: '오리가 하고 싶은 것', bits: {
      'hidden-ships': [['rabbit', '오리야! 안개 껴서 하나도 안 보여! 배 어디 있어?'], ['duck', '저 말고 배요? …저쪽이에요.']],
      'river-cross': [['owl', '짐부터 태우시오. 그다음이 나, 그다음이 책이오.'], ['duck', '저는 노를 저을게요. 물어보신 건 아니지만요.']],
      'slide-out': [['turtle', '배가 사흘째 안 오는군. 차가 다 식었네.'], ['duck', '통나무에 막혔었어요. 배는 멀쩡해요. …저도요.']],
      'island-bridge': [['rabbit', '다리를 다 놓으면 배 안 타도 되겠다! 신난다!'], ['duck', '…네. 신나네요.']] },
      end: [['bear', '오리야, 너는 뭐 하고 싶어?'], ['duck', '…한 번만 더 물어봐 주세요. 아무도 안 물어봐서 생각을 안 해 놨어요.'], ['', '곰이 한 번 더 물었다.'], ['duck', '저도 손님 자리에 한번 앉아 보고 싶어요.'], ['', '그날은 곰이 노를 저었다. 배는 한자리에서 빙글빙글 돌았다.']] },
    { id: 'fire', t: '들판의 깜짝 폭죽', bits: {
      'mine-rules': [['squirrel', '누가 들판에 폭죽을 묻었어요! 숫자 팻말까지 꽂아 놓고요!'], ['owl', '아주 꼼꼼한 자의 짓이오.']],
      'mine-trap': [['turtle', '폭죽 둘레마다 발자국이 있네. 아주 작은 발일세.'], ['squirrel', '어머, 제 발이랑 똑같아요! 신기해요!']],
      'hex-sweeper': [['bear', '팻말 뒤에 「잔치 때 꼭 파낼 것」이라고 적혀 있어.'], ['squirrel', '글씨가 참 예쁘네요!']],
      'mine-path': [['rabbit', '폭죽밭 한가운데에 편지가 있었어! 받는 사람이 다람쥐야!'], ['squirrel', '저요? 누가 보냈을까요?']] },
      end: [['squirrel', '읽을게요! 「잔치에 쓸 폭죽 묻어 둠. 잊지 말 것. 다람쥐가」.'], ['squirrel', '…저였네요!'], ['', '그해 잔치는 땅을 파는 데만 사흘이 걸렸다.'], ['fox', '그래도 제일 밝았잖아. 내년에도 묻자.']] },
    { id: 'acorn', t: '이름 적힌 선반', bits: {
      'block-count': [['squirrel', '앞에서 세면 스물인데 옆에서 세면 서른이에요!'], ['owl', '뒤에 숨은 것도 세어야 하오. 숨긴 이는 그대요.']],
      'sum-cross': [['squirrel', '선반마다 합을 맞췄어요! 이 선반은 토끼, 이 선반은 곰이에요!'], ['fox', '선반에 왜 우리 이름이 있어?'], ['squirrel', '…그러게요?']],
      'number-match': [['squirrel', '어제 비운 선반이 또 꽉 찼어요! 도깨비예요!'], ['cat', '네가 채웠어. 밤새.']],
      'crumble-push': [['squirrel', '바닥이 또 꺼졌어요! 제가 갉은 거 아니에요!'], ['bear', '도토리가 너무 많아서 그래. 다 어디에 쓰려고?']] },
      end: [['squirrel', '생각났어요! 눈이 많이 오는 날 한 선반씩 나눠 드리려고요!'], ['bear', '우리 걸 다 모아 둔 거야? 그럼 네 선반은?'], ['squirrel', '…아! 제 것을 까먹었어요!'], ['bear', '그럼 내 선반에서 같이 먹자.']] },
    { id: 'pic', t: '여섯째로 다른 곳', bits: {
      'spot-diff': [['turtle', '두 그림은 다섯 군데가 다르군. 다 찾았네.'], ['star', '여섯 군데예요. 천천히 찾아봐요.']],
      'picture-cards': [['owl', '그림을 다 맞췄소. 방석이 여덟 개구려. 그런데 조각이 하나 남소.'], ['cat', '남는 조각이 어디 있어. 다시 맞춰.']],
      'shuffled-nonogram': [['owl', '칠해 보니 문 앞에 신발이 아홉 켤레요.'], ['squirrel', '우리는 여덟인데요? 누가 두 켤레 신었어요?']],
      'paper-holes': [['owl', '종이를 세 번 접어 방석 본을 오렸소. 한 번에 여덟 장이오.'], ['star', '저는 따로 한 장 오릴게요. 괜찮아요, 금방 해요.']] },
      end: [['turtle', '찾았네! 이쪽 그림에는 방석이 아홉 개일세.'], ['cat', '그린 사람이 자기 자리를 빼먹었네. …그래서 한 장 더 그린 거야?'], ['star', '처음 건 깜빡했고요. 두 번째 건… 그냥 그려 보고 싶었어요.'], ['', '이튿날 저녁부터 방석은 아홉 개가 놓였다.']] },
    { id: 'dark', t: '여우네 집 앞 등', bits: {
      'light-order': [['turtle', '등 켜는 데도 차례가 있네. 여우네 앞이 늘 첫째일세.'], ['rabbit', '왜? 우리 집이 더 가까운데!']],
      'lights-off': [['turtle', '날이 밝았으니 끄세. 여우네 앞은 맨 나중에.'], ['fox', '천천히 꺼. 난 상관없는데, 그냥 천천히.']],
      'crown-zones': [['cat', '골목마다 등은 하나씩이야. 근데 여우네 골목은 왜 둘이야?'], ['fox', '잘못 셌겠지.']],
      'ball-bricks': [['fox', '불씨 좀 얻으러 왔어. 집이 추워서.'], ['bear', '지금 한여름인데?']] },
      end: [['rabbit', '여우야, 너 깜깜한 거 무서워해?'], ['fox', '…장사꾼은 물건을 잘 봐야 해. 그것뿐이야.'], ['star', '그렇지요. 그럼 내일도 여우네 앞부터 켤게요.']] },
    { id: 'mail', t: '두 통씩 쓴 편지', bits: {
      'memory-cards': [['bear', '똑같은 편지가 두 통씩이네. 하나는 누구 거야?'], ['rabbit', '비밀! 빨리 뒤집기나 해!']],
      'house-clues': [['owl', '비에 주소가 번졌는데 용케 다 맞히는구려.'], ['rabbit', '누가 썼는지 아니까! …아, 아니야! 찍었어!']],
      'one-stroke': [['rabbit', '한 집도 빼먹으면 안 돼! 빼먹은 집은 하루 종일 창밖만 본다고!'], ['turtle', '그걸 다 보고 다니는가.']],
      'gap-flyer': [['rabbit', '골짜기 집은 멀어서 날려 보내! 매주 한 통씩!'], ['duck', '거기 사는 분, 편지 올 데가 없다던데요.']] },
      end: [['owl', '편지 글씨가 다 똑같소. 글씨라기보다 발자국이오.'], ['rabbit', '편지 안 오는 집은 문도 안 열어 본단 말이야! 그래서 내가 썼어!'], ['bear', '두 통씩 쓴 건?'], ['rabbit', '…나도 받아 보고 싶어서.']] },
    { id: 'count', t: '안 맞는 장부', bits: {
      'cross-math': [['fox', '곰, 이 장부는 가로도 세로도 안 맞아.'], ['bear', '밀가루를 쏟아서 그래. …방금 쏟았어.']],
      'domino-zones': [['fox', '쟁반에 빵이 한 칸씩 비잖아. 어디 갔어?'], ['bear', '하나 사면 하나 더 줬어. 손이 두 개잖아.']],
      'clump-pop': [['squirrel', '반죽 한 조각만 달라고 했는데 한 덩어리를 주셨어요!'], ['bear', '붙어 있는 걸 떼면 섭섭하잖아.']],
      'five-lines': [['bear', '꽃 다섯 송이를 주면 빵을 주고, 빵을 사면 꽃을 줬어.'], ['fox', '…그럼 남는 게 뭐야?']] },
      end: [['fox', '장부가 딱 맞은 날이 하루 있네. 이날은 뭐 했어?'], ['bear', '손님이 한 명도 안 온 날이야. 그날이 제일 싫었어.'], ['', '여우는 장부를 덮고 빵을 하나 샀다. 두 개를 받았다.']] },
    { id: 'hide', t: '아직 숨어 있는 고양이', bits: {
      'clue-rooms': [['squirrel', '다 찾았어요! 하나, 둘… 어? 고양이는요?'], ['rabbit', '집에 갔겠지! 저녁 먹자!']],
      'switch-escape': [['cat', '문이 잠겼네. …뭐, 안 들키고 좋지.'], ['', '시계탑 꼭대기. 고양이는 아직 숨어 있다.']],
      'slide-blocked': [['cat', '숫자판 다 맞췄다. 열두 번째야.'], ['', '또 하루가 지났다. 고양이는 아직 숨어 있다.']],
      'spin-breaker': [['cat', '벽을 깨고 나갈까. …아니야. 그럼 들킨 거잖아.'], ['', '또 밤이 왔다. 고양이는 아직 숨어 있다.']] },
      end: [['', '사흘째 밤, 시계탑 계단에 등이 하나씩 켜졌다.'], ['star', '찾았다고는 안 할게요. 저녁 먹어요.'], ['cat', '…배고파서 내려가는 거야. 진 거 아니야.']] },
    { id: 'carve', t: '상자에 없던 장기 말', bits: {
      'mixed-chess': [['fox', '말 다섯 벌을 한 상자에 쏟아 버렸어. 이제 다 한편이야.'], ['owl', '…규칙 책에 없는 군대요.']],
      'janggi-mate': [['fox', '이상하다. 말이 하나 남아. 귀가 길어.'], ['rabbit', '나처럼 빠르게 생겼네! 그걸로 장군!']],
      'solo-capture': [['cat', '등불 든 말은 잡지 마.'], ['squirrel', '왜요? 그건 상자에 원래 없던 말이에요!']],
      'peg-jump': [['squirrel', '마지막에 남는 말이 늘 이거예요! 꼬리가 통통해요!'], ['bear', '귀여워서 아무도 못 잡겠어.']] },
      end: [['owl', '상자에 없던 말을 늘어놓아 보았소. 모두 아홉이오.'], ['bear', '귀가 긴 거, 등이 둥근 거, 꼬리가 통통한 거… 이거 우리잖아!'], ['fox', '하나는 등불을 들었네.'], ['', '누가 밤마다 조금씩 깎아서 상자에 섞어 두었다.']] },
    { id: 'slow', t: '끝나지 않는 판', bits: {
      'gonu': [['rabbit', '빨리 둬! 나 벌써 마을을 마흔 바퀴 돌고 왔어!'], ['turtle', '지금 생각하는 중일세.']],
      'disc-move': [['turtle', '이 탑은 다 옮기려면 백 년쯤 걸리네. 차 한잔하겠나.'], ['cat', '…두 잔 줘.']],
      'dot-chain': [['turtle', '낮 다음은 밤, 밤 다음은 낮. 이 판도 사흘째군.'], ['duck', '저는 집에 세 번 갔다 왔는데요.']],
      'room-loop': [['turtle', '한 바퀴 돌아 처음 자리로 왔네. 한 바퀴 더 돌겠네.'], ['rabbit', '그럼 끝난 거잖아!']] },
      end: [['rabbit', '할아버지, 솔직히 말해. 생각하는 척하는 거지?'], ['turtle', '…들켰군. 판이 끝나면 다들 집에 가잖는가.'], ['rabbit', '그럼 「한 판 더」라고 하면 되지!'], ['', '거북이 「한 판 더」라고 말하는 데에도 한참이 걸렸다.']] },
    { id: 'green', t: '초록색 굴뚝', bits: {
      'mix-pour': [['bear', '우리 집 굴뚝이 하룻밤 새 초록색이 됐어!'], ['owl', '노랑에 파랑이 섞이면 초록이오. 누가 둘을 섞었구려.']],
      'color-link': [['turtle', '초록 실 한 가닥이 곰네 지붕에서 길을 따라 이어지는군.'], ['fox', '…그 실은 내가 치울게. 다들 바쁘잖아.']],
      'pipe-flip': [['duck', '오늘 아침에는 물이 초록색으로 나왔어요.'], ['squirrel', '누가 밤에 붓을 빨았나 봐요!']],
      'bubble-pick': [['fox', '곰 주려고 딴 건데, 떨어지면서 다 깨졌네.'], ['duck', '내일이 곰 생일이죠? 다른 걸 찾아야겠네요.']] },
      end: [['fox', '…노란색으로 칠해 주려고 했어. 생일이라.'], ['bear', '그럼 파랑은?'], ['fox', '깜깜해서 통을 잘못 집었어.'], ['bear', '난 초록이 더 좋아. 멀리서도 우리 집인 줄 알겠다.']] },
    { id: 'dish', t: '1등은 설거지', bits: {
      'pick-yut': [['bear', '잔치 설거지는 1등이 하자. 힘이 남았을 테니까.'], ['rabbit', '…나 갑자기 다리 아파.']],
      'seed-sow': [['squirrel', '제 곳간이 자꾸 차요! 큰일이에요!'], ['fox', '내 곳간에 몰래 넣지 마. 다 봤어.']],
      'pop-four': [['owl', '여우, 넷을 다 이었소. 이긴 것 아니오?'], ['fox', '어이쿠, 돌이 빠졌네. 못 이겼네.']],
      'nine-boards': [['cat', '아홉 판을 다 비겼어.'], ['duck', '일부러요? 그게 더 어려운 거 아니에요?']],
      'bomb-flip': [['fox', '이길 것 같으면 터뜨리면 돼.'], ['squirrel', '그릇 옆에서는 안 돼요!']] },
      end: [['', '날이 샐 때까지 아무도 이기지 않았다.'], ['bear', '그냥 다 같이 닦자. 하나씩만 닦으면 금방이야.'], ['rabbit', '다 닦았다! 내가 1등!'], ['', '토끼는 다음 잔치 설거지도 맡았다.']] },
    { id: 'sky', t: '하나 많은 별', bits: {
      'sudoku': [['owl', '하늘을 아홉 칸씩 아홉 줄로 나누었소. 이러면 별을 다 셀 수 있소.'], ['fox', '여든한 칸을? 오늘 밤에?']],
      'planet-merge': [['owl', '별 둘이 붙어 보이오. 하나로 세야 하오, 둘로 세야 하오?'], ['rabbit', '그냥 많다고 해!']],
      'n-back': [['owl', '천구백아흔셋, 천구백아흔넷… 방금 몇까지 세었소?'], ['turtle', '「방금 몇」까지 세었네.']],
      'light-bend': [['turtle', '거울로 등불을 비추면 하늘에 별이 하나 느네. 부엉이한테는 비밀일세.'], ['rabbit', '히히! 금방 들킬걸!']] },
      end: [['owl', '별이 하나 많소. 사흘째요. 하늘이 틀렸거나 내가 틀렸소.'], ['turtle', '…거울을 치우겠네. 장난이었네.'], ['owl', '그냥 두시오. 그 별이 제일 밝소.']] },
    { id: 'exam', t: '시험 보는 날', bits: {
      'think-ladder': [['owl', '시험을 본다고 했더니 다들 배가 아프다고 하오.'], ['bear', '상으로 빵을 걸자. 그럼 나을 거야.']],
      'pattern-iq': [['squirrel', '무늬 책에 빈칸이 있어요! 잃어버리셨어요?'], ['owl', '…일부러 비웠소. 채워 주러 오는 이가 있을까 하고.']],
      'trick-quiz': [['fox', '문제. 시험 날을 제일 기다리는 사람은? 부엉이만 틀렸어.'], ['owl', '빵을 제일 좋아하는 자라고 썼소. 아니오?']] },
      end: [['fox', '답은 부엉이야. 시험 보는 날만 책방이 북적거리잖아.'], ['', '부엉이는 안경만 한참 닦았다.'], ['owl', '…다음 시험은 내일이오. 빵은 두 배요.']] },
    { id: 'plot', t: '가운데 한 칸', bits: {
      'rect-split': [['squirrel', '텃밭을 나눴는데 가운데 한 칸이 남았어요!'], ['fox', '그럼 그건 내가… 농담이야. 안 가져.']],
      'box-claim': [['rabbit', '남은 칸은 마지막 선을 긋는 사람 거! …왜 아무도 안 그어?'], ['bear', '너 가지라고.']],
      'cross-block': [['bear', '나는 가로로 울타리를 놓을게. 가운데 칸만 빼고.'], ['cat', '…나는 세로로. 거기만 빼고.']] },
      end: [['squirrel', '가운데 칸에 꽃이 피었어요! 임자도 없는데 누가 물을 줬을까요?'], ['', '다들 딴 데를 보았다. 집집마다 물뿌리개가 젖어 있었다.'], ['fox', '…비가 왔나 보지.']] },
    { id: 'wish', t: '돌탑에 올린 소원', bits: {
      'tower-stack': [['squirrel', '돌 하나에 소원 하나예요! 누가 한꺼번에 여덟 개를 올렸어요!'], ['turtle', '그래서 탑이 이쪽으로 기울었구먼.']],
      'matchsticks': [['turtle', '소원 하나에 성냥 한 개비일세. 어, 여덟 개비나 썼군.'], ['fox', '누군지 몰라도 욕심쟁이네.']],
      'mobile-balance': [['squirrel', '소원 쪽지를 매달았더니 한쪽이 푹 내려가요!'], ['bear', '미안해. …아니, 아무것도 아니야.']],
      'arrow-escape': [['rabbit', '새들아, 쪽지 물고 한 마리씩 날아! 근데 여덟 장은 왜 빵 냄새가 나?']] },
      end: [['fox', '곰, 소원을 여덟 개나 빌었어?'], ['bear', '내 건 못 골랐어. 그래서 남의 걸 하나씩 빌었지.'], ['fox', '…내 건 뭐라고 빌었는데.'], ['bear', '깜깜한 날에는 달이 뜨게 해 달라고.']] },
    { id: 'river', t: '강에 사는 긴 것', bits: {
      'tail-throw': [['duck', '밤마다 강가로 긴 뱀이 지나가요. 꼬리가 한 마디씩 떨어져 나가요.'], ['rabbit', '거, 거짓말!']],
      'twin-snakes': [['duck', '두 마리예요. 하나는 물 밖, 하나는 물속. 꼭 똑같이 움직여요.'], ['squirrel', '쌍둥이 뱀이에요!']],
      'reaction': [['rabbit', '뱀 눈이 번쩍해서 바로 뛰었어! 무서워서 뛴 거 아니야!'], ['turtle', '그런데 왜 우리 집에 들어와 있나.']],
      'budget-merge': [['squirrel', '눈이 아주 많아요! 바위 뒤로 가더니 하나로 합쳐졌어요!'], ['owl', '그런 뱀은 책에 없소.']] },
      end: [['duck', '오늘은 배를 대고 가까이 가 봤어요. 뱀이 아니었어요.'], ['duck', '등불 들고 집에 가는 줄이었어요. 한 줄로요.'], ['bear', '너도 여기 서. 꼬리 비었어.'], ['', '그날부터 뱀이 한 마디 길어졌다. 물속의 뱀도.']] },
  ],
  all: [['', '선반이 다 찼다. 장난감 여든일곱 개가 나란히 앉아 있다.'], ['owl', '다들 하나씩 숨기고 있었구려. 나쁜 것은 하나도 없었소.'], ['turtle', '진작 말할 걸 그랬네.'], ['fox', '말하면 재미없지. 들키는 게 재밌는 거야.'], ['star', '저는 다 봤어요. 등을 들고 있으면 잘 보이거든요.']],
};



(() => {
  'use strict';
  const S = window.STDG_SEEN, D = document, X = window.STDG, ROOT = D.currentScript.src.split('?')[0].replace(/shared\/[^/]*$/, ''), mk = (t, c, h) => { const e = D.createElement(t); if (c) e.className = c; if (h !== undefined) e.textContent = h; return e; };
  const WHO = { turtle: '거북', rabbit: '토끼', fox: '여우', bear: '곰', squirrel: '다람쥐', duck: '오리', owl: '부엉이', cat: '고양이', star: '별지기' }, T = { more: '다음 토막은 「', at: '」에 있다', shut: '. 열쇠로 여는 게임이다', full: '이야기를 다 모았다. 장난감 선반에서 다시 읽는다', fin: ' 끝', none: '아직 모은 이야기가 없다. 게임을 하나 끝내면 그 장난감이 본 것을 들려준다.', some: '장난감이 오기 전에 본 것이다. 같은 이야기의 토막을 다 모으면 끝이 나온다.', rest: '아직 못 들은 이야기 ', un: '가지' };
  const has = s => X.statsFor(s).finishes > 0, back = () => { const j = X.journey.get(); return !!j && (j.n > 7 || j.n === 7 && !!j.cl); },
    who = w => w === 'star' && !back() ? '누군가' : WHO[w] || '', pic = (w, s) => { const i = new Image(); i.alt = ''; i.onerror = () => { i.style.visibility = 'hidden'; }; i.src = ROOT + (w && (w !== 'star' || back()) ? 'shared/cast/f_' + w + '_hi.webp' : 'shared/toy/' + s + '.webp'); return i; };
  const title = s => { const g = (window.STDG_GAMES || []).find(x => x.slug === s); return g ? g.title : ''; }, open = () => window.STDG_GAMES ? X.reco.open(window.STDG_GAMES, []) : new Set(), href = s => ROOT + 'games/' + s + '/index.html';
  const look = t => { const K = Object.keys(t.bits), got = K.filter(has), O = open(); return { K, got, left: K.filter(k => !has(k)), next: K.find(k => !has(k) && O.has(k)) || K.find(k => !has(k)) || '', O }; };
  const tip = v => T.more + title(v.next) + T.at + (v.O.has(v.next) ? '' : T.shut), to = v => v.O.has(v.next) ? href(v.next) : ROOT + 'index.html#all';
  D.head.append(mk('style', '', `
.sn-b { position: relative; display: flex; align-items: center; gap: 10px; box-sizing: border-box; width: 100%; min-height: 64px; margin: 0; padding: 6px 26px 6px 8px; border: 1px solid var(--line, #ead9bd); border-radius: 12px; background: none; color: inherit; font: inherit; font-size: 15px; line-height: 1.4; text-align: left; text-decoration: none; cursor: pointer; word-break: keep-all; } .sn-b img { flex: none; width: 48px; height: 48px; object-fit: contain; } .sn-b span { flex: 1; min-width: 0; } .sn-b b { display: block; font-size: 13px; } .sn-b i { position: absolute; right: 9px; bottom: 9px; border: 6px solid transparent; border-top: 8px solid currentColor; border-bottom: 0; } .sn-b.go i { bottom: calc(50% - 6px); border: 6px solid transparent; border-left: 8px solid currentColor; border-right: 0; }
.sn-d { margin: 0 0 8px; border: 1px solid var(--line, #ead9bd); border-radius: 12px; text-align: left; } .sn-d summary { display: flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 12px; font-weight: 700; cursor: pointer; list-style: none; } .sn-d summary::-webkit-details-marker { display: none; } .sn-d summary small { margin-left: auto; font-size: 13px; font-weight: 400; } .sn-d .bt { margin: 0 12px; padding: 8px 0; border-top: 1px dashed var(--line, #ead9bd); } .sn-d .ln { display: flex; align-items: flex-start; gap: 8px; margin: 0 0 6px; font-size: 15px; line-height: 1.45; word-break: keep-all; } .sn-d .ln img { flex: none; width: 32px; height: 32px; object-fit: contain; } .sn-d .ln b { font-size: 13px; } .sn-d .ln span { flex: 1; min-width: 0; padding-top: 4px; } .sn-d a { display: flex; align-items: center; min-height: 44px; color: inherit; font-size: 15px; }`));
  S.strip = s => {
    const t = S.tales.find(x => x.bits[s]); if (!t) return null; const v = look(t), all = !v.left.length, nm = (h, w) => [h, who(w)].filter(Boolean).join(' · '), L = t.bits[s].map((x, i) => [x[0], nm(i ? '' : S.head, x[0]), x[1]]); if (all) t.end.forEach((x, i) => L.push([x[0], nm(i ? '' : '「' + t.t + '」' + T.fin, x[0]), x[1]])); if (all && back() && S.tales.every(x => Object.keys(x.bits).every(has))) S.all.forEach((x, i) => L.push([x[0], nm(i ? '' : S.name, x[0]), x[1]]));
    L.push(['', '「' + t.t + '」 ' + v.got.length + '/' + v.K.length, all ? T.full : tip(v)]);
    const b = mk('a', 'sn-b fl-toy'), x = mk('span'); let k = -1, at = 0; b.href = all ? ROOT + 'index.html#shelf' : to(v); b.setAttribute('role', 'button'); b.setAttribute('aria-live', 'polite');
    const put = i => { const [w, h, l] = L[i], e = i === L.length - 1; x.replaceChildren(...(h ? [mk('b', '', h)] : []), l); b.replaceChildren(pic(w, s), x, mk('i')); b.classList.toggle('go', e); };
    b.onclick = e => { if (k < L.length - 1) { e.preventDefault(); put(++k); at = Date.now(); } else if (Date.now() - at < 700) e.preventDefault(); };
    b.fit = () => { let h = 0; L.forEach((q, i) => { put(i); h = Math.max(h, b.offsetHeight); }); b.style.minHeight = h + 'px'; put(k = 0); }; put(k = 0); return b;
  };
  S.book = box => {
    const A = S.tales.map(t => [t, look(t)]).filter(x => x[1].got.length).sort((a, b) => (!a[1].left.length) - (!b[1].left.length) || b[1].got.length / b[1].K.length - a[1].got.length / a[1].K.length), n = S.tales.length - A.length; box.replaceChildren(mk('p', 'lb', A.length ? T.some : T.none));
    const say = (e, s) => ([w, l]) => { const p = mk('p', 'ln'), q = mk('span'); if (w) q.append(mk('b', '', who(w)), ' '); q.append(l); p.append(pic(w, s), q); e.append(p); };
    A.forEach(([t, v], i) => { const d = mk('details', 'sn-d'), h = mk('summary', '', t.t); h.append(mk('small', '', v.left.length ? v.got.length + '/' + v.K.length : T.fin.trim())); d.open = !i; d.append(h); v.got.forEach(k => { const e = mk('div', 'bt'); t.bits[k].forEach(say(e, k)); d.append(e); }); const e = mk('div', 'bt'); d.append(e); if (!v.left.length) t.end.forEach(say(e, v.K[0])); else { const a = mk('a', '', tip(v) + ' ›'); a.href = to(v); e.append(a); } box.append(d); });
    if (!n) { const e = mk('div', 'sn-d'), q = mk('div', 'bt'); S.all.forEach(say(q, 'ui-toys')); e.append(q); if (back() && S.tales.every(x => Object.keys(x.bits).every(has))) box.append(e);   } else if (A.length) box.append(mk('p', 'lb', T.rest + n + T.un));
  };
})();
