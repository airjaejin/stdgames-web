
















window.STDG_STORY2 = {
  title: '아홉째 주머니',
   
  before: [['', '등은 둘이 놀아야 켜진다. 여덟 곳이 다 켜진 밤, 떠났던 별지기가 돌아왔다.'], ['', '온 마을이 뛰어나가 반겼다. 그런데 별지기가 두고 온 것이 하나 있다.']],
  chapters: [
    { id: 'hill2', title: '별 보는 언덕', host: 'squirrel', rival: 1, card: ['🌰', '신발 속 도토리'], play: ['sum-cross', 'light-bend', 'bubble-pick'],
      asks: { 'sum-cross': ['squirrel', '뭘 빌려드렸는지 선반을 세어 보면 알아요! 도토리부터 나눠 담아 주세요!'], 'light-bend': ['turtle', '빛이 별까지 안 가는군. 거울로 꺾어 주게. 돋보기는 누굴 줬더라.'], 'bubble-pick': ['fox', '높은 데 달린 열매는 새총이 최고지. 다람쥐가 줍는 거 구경하자.'] },
      open: [['', '언덕 아래 풀밭에 낡은 가방이 하나 있다. 주머니가 아홉 개나 달렸다.'], ['star', '돌아오던 날엔 등이 무거워서 두고 왔지요. 1년 동안 빌려 쓴 것들이에요.', 1],
        ['', '주머니마다 이름이 적혀 있다. 마을 사람 여덟. 아홉째에는 이름이 없다.'], ['squirrel', '제 이름도 있어요! 저는 빌려드린 게 없는데요?', 4]],
      pick: [['아홉째는 누구 거예요?', ['star', '제 양말이에요. 그냥 양말요.', 3]], ['열어 보면 되잖아요', ['star', '그게 안 열려요. 아홉째는 그냥 제 양말이고요.', 2]]], as: '9a',
      ask: [['', '딸랑. 바람도 없는데 뿔이 흔들려 등끼리 부딪쳤다.'], ['star', '이 매듭은 빌려준 사람이 스스로 말해야 풀려요. 놀다 보면 생각날걸요?', 1]],
      hint: {
        'sum-cross': [['squirrel', '이상해요! 적어 둔 것보다 도토리가 하나 모자라요!', 4]],
        'light-bend': [['', '빛이 별을 지나 별지기의 낡은 신발에 가 닿는다.'], ['star', '떠나던 날 밤에 신발 속에 뭐가 있어서, 걷는 내내 배겼어요.', 2]],
        'bubble-pick': [['fox', '다람쥐는 줍는 족족 아무 데나 묻어. 화분에도, 모자에도.', 3]],
      },
      duel: [['turtle', '다람쥐가 땅만 파고 있네. 생각날 때까지 나하고 한 판 하세.', 1]], miss: ['turtle', '내가 이겼네. 다람쥐는 아직도 파고 있구먼.', 3],
      lit: '다람쥐가 땅을 파다 말고 이쪽을 본다.',
      close: [['', '다람쥐가 제 이름이 적힌 주머니 앞에 앉는다. 매듭은 그대로다.'], ['squirrel', '도토리가 하나 모자라긴 해요. 근데 어디다 묻었는지는 잊어버렸어요!', 5],
        { pick: [['혹시 신발에 묻었어요?', ['squirrel', '…맞아요! 신발이 딱 좋은 구덩이 같았어요!', 4]], ['별지기 신발에 뭐가 있었대요', ['squirrel', '…신발! 맞아요! 거기가 딱 좋은 구덩이 같았어요!', 4]]], as: '9b' },
        ['', '말이 끝나자마자 매듭이 스르르 풀린다. 도토리가 하나 굴러 나온다.'], ['star', '돌인 줄 알고 버리려다가 이빨 자국을 봤지요. 누구 건지 알겠더라고요.', 3], ['star', '그래서 도로 넣고 걸었지요. 배기긴 해도, 같이 걷는 것 같아서요.', 3], ['CARD'],
        ['', '도토리를 건네는 별지기의 손에서 나뭇조각이 하나 떨어진다.'], ['PIECE']],
      post: { face: '🌰', mark: '신발 속 도토리', line: '주인은 잊어버렸는데, 제 발바닥은 하루도 못 잊었지요.', piece: '너' },
      tail: [['squirrel', '글자가 새겨져 있어요! 「너」! …저요?', 2], ['star', '그냥 나뭇조각이에요. 신경 쓰지 말아요.', 2], ['', '딸랑딸랑. 이번에는 등 여덟 개가 한꺼번에 울린다.']],
      was: '빌려준 사람이 스스로 말하자 매듭이 풀렸다. 도토리와 함께 「너」라고 새긴 나뭇조각이 떨어졌다.', next: '아홉째 주머니에는 이름이 없다. 누가 말해야 풀릴까. 내일은 시계탑이다.', eve: ['squirrel', '아홉째는 진짜 양말일까요? 저는 안 믿어요!'] },

    { id: 'clock2', title: '시계탑', host: 'cat', rival: 2, card: ['⌚', '늘 여섯 시인 시계'], play: ['pin-circle', 'reaction', 'solo-capture'],
      asks: { 'pin-circle': ['cat', '꽃시계가 비었어. 모종은 맞는 흙에 심어. 아무 데나 던지지 말고.'], 'reaction': ['rabbit', '반딧불이 켜지면 「밥 먹어!」야! 나보다 빨리 뛸 수 있겠어?'] },
      open: [['', '시계탑 바늘은 이제 잘 돈다. 고양이는 그 밑 볕 드는 자리에 누워 있다.'], ['cat', '돌려줄 거 없어. 난 빌려준 적 없으니까.', 2], ['star', '주머니에 이름이 있는걸요. 말만 해 주면 풀려요.', 1], ['cat', '그럼 평생 안 풀리겠네. 난 잘 거야.', 5]],
      pick: [['뭘 빌려줬는데요?', ['cat', '안 빌려줬다니까. 버린 걸 주워 간 거야.', 2]], ['옆에 누워도 돼요?', ['cat', '…거기까지만. 꼬리 밟지 마.', 1]]], as: '10a',
      ask: [['cat', '놀든가 말든가. 난 자는 중이야. …자는 중이라니까.', 2]],
      hint: {
        'pin-circle': [['cat', '여섯 시 자리가 제일 낫네. …밥때라서 하는 말이야.', 5]],
        'reaction': [['rabbit', '별지기는 이래도 안 뛰었어! 저녁상에 와서 아침 인사를 했다니까!', 4]],
        'solo-capture': [['cat', '꼭 별지기네. 다들 밥 먹으러 갔는데 혼자 등만 붙들고.', 5]],
      },
      duel: [['rabbit', '고양이 깨기 전에 나랑 한 판! 쟤 아까부터 한쪽 눈 뜨고 있어!', 3]], miss: ['rabbit', '이겼다! …고양이가 먼저 일어났다고? 그럼 나 2등이야?', 4],
      lit: '고양이가 일어나 앉는다. 더는 자는 척을 못 하겠나 보다.',
      close: [['', '고양이가 주머니를 흘끔 본다. 매듭은 아직 그대로다.'],
        { pick: [['밥을 챙겨 줬어요?', ['cat', '밥은 갖다줘도 다 식도록 놔두잖아. …그래서 시계를 줬지.', 5]], ['시계를 줬어요?', ['cat', '…눈치는 빠르네. 그래. 시계야.', 5]]], as: '10b' },
        ['', '매듭이 툭 풀리고 손목시계가 나온다. 바늘이 여섯 시에 멈춰 있다.'], ['rabbit', '그거 고장 난 거잖아!', 4], ['cat', '고장 아니야. 내가 세워 놨어. 안 그러면 안 먹으니까.', 5],
        ['star', '볼 때마다 저녁 여섯 시라서, 볼 때마다 밥을 먹었지요. 하루에 다섯 끼요.', 3], ['cat', '…왜 다들 봐. 보지 마.', 4], ['CARD'],
        ['', '시계를 건네는 별지기의 소매에서 나뭇조각이 또 하나 떨어진다.'], ['PIECE']],
      post: { face: '⌚', mark: '늘 여섯 시인 시계', line: '시계를 볼 때마다 「밥은?」 하는 고양이 목소리가 들렸지요.', piece: '도' },
      tail: [['rabbit', '어제는 「너」, 오늘은 「도」. 「너도」! …나도 뭐?', 2], ['star', '바다에서 딸려 왔나 봐요.', 2], ['', '고양이가 얼른 크게 하품한다. 딸랑 소리가 묻혔다.'], ['cat', '…그렇다고 치자. 근데 여덟 개는 끈이 낡았는데, 아홉째만 새 끈이네.', 2]],
      was: '고양이는 별지기가 밥을 거를까 봐 시계를 세워 뒀다. 나뭇조각은 「너도」가 됐다.', next: '양말을 새 끈으로 묶는 사람이 있을까. 내일은 책방이다.', eve: ['cat', '여섯 시야. 밥 먹어. …너한테도 하는 말이야.'] },

    { id: 'books2', title: '오래된 책방', host: 'owl', rival: 3, card: ['📓', '다 못 읽은 책'], play: ['shuffled-nonogram', 'n-back', 'liar-baseball'],
      asks: { 'shuffled-nonogram': ['owl', '장부가 바래서 책 이름이 안 보이오. 숫자대로 칠하면 드러날 것이오.'], 'n-back': ['owl', '누가 몇 칸 전에 빌려 갔는지 짚어야 하오. 같은 칸이면 말해 주시오.'], 'liar-baseball': ['fox', '내가 수를 하나 숨겼어. 대답 하나는 거짓말이야. 그래도 맞혀 볼래?'] },
      open: [['owl', '사람만 돌아오면 된다고 했소만… 책은 어디 있소?', 1], ['star', '아직 다 못 읽었어요.', 2], ['owl', '1년을 읽고도? 대체 얼마나 두꺼운 책이었소?', 4], ['owl', '빌려준 것은 책이오. 자, 말했소. …왜 안 풀리오?', 4]],
      pick: [['무슨 책인데요?', ['owl', '그게, 제목이 생각나지 않소. 나답지 않게.', 2]], ['책이 아닌가 봐요', ['owl', '편지 쓴 공책은 돌아왔소. 그러니 남은 것은 책이오.', 2]]], as: '11a',
      ask: [['owl', '책방은 조용해야 하는 곳이오. …오늘만이오. 놀면서 생각해 보겠소.', 5]],
      hint: {
        'shuffled-nonogram': [['owl', '드러나기는 했는데… 책 이름 자리가 아예 비어 있소.', 4]],
        'n-back': [['owl', '옆 칸의 빈 공책을 세어 보았소. 편지 쓴 그 공책 말고도 한 권이 모자라오.', 2]],
        'liar-baseball': [['fox', '별지기가 빌린 걸 싹 다 돌려준다며? 그거 어디 갈 때나 하는 일인데.', 2]],
      },
      duel: [['fox', '책 얘기 길어지기 전에 한 판 하자. 얼른 앉아.', 3]], miss: ['fox', '내가 이겼어! …다들 책장만 보고 있네. 이래서 책이 싫다니까.', 4],
      lit: '부엉이가 책장을 다시 센다. 그러다 안경을 벗는다.',
      close: [['', '책장에 빈자리가 하나도 없다. 책은 한 권도 안 나갔다.'],
        { pick: [['그럼 뭘 빌려준 거예요?', ['owl', '…빈 공책이오. 책인 줄 알고, 빈 공책을 빌려주었소.', 5]], ['공책이 한 권 모자란다면서요', ['owl', '…그렇소. 책인 줄 알고, 빈 공책을 빌려주었소.', 5]]], as: '11b' },
        ['', '매듭이 풀린다. 첫 쪽부터 끝까지 하얀 공책이 나온다.'], ['star', '덕분에 밤마다 다른 이야기를 읽었지요. 어느 날은 여우가 이겼어요.', 3], ['fox', '어느 날은? 그럼 다른 날은?', 4],
        ['owl', '첫 줄은 내가 쓰겠소. 쓸 만한 날이 오면 말이오.', 5], ['CARD'], ['', '공책을 덮는데 나뭇조각이 하나 툭 떨어진다.'], ['PIECE']],
      post: { face: '📓', mark: '다 못 읽은 책', line: '지어 읽다 잠들면, 이튿날은 또 첫 쪽이었지요.', piece: '우' },
      tail: [['owl', '킁. 나무 냄새가 나는구려. …내 책장은 아니오.', 2], ['bear', '「너도우」? 「도우」는 반죽이잖아! 너, 빵 배우고 싶었어?', 3], ['star', '…네. 맞아요. 반죽이에요.', 2], ['', '딸랑딸랑딸랑. 지나가던 토끼가 놀라서 뛰어 들어온다.'],
        ['rabbit', '온 김에 따질래! 별지기네만 문패가 없어! 배달하다 맨날 지나친단 말이야!', 4], ['fox', '…원래 없었어, 아니면 뗀 거야?', 2]],
      was: '부엉이가 빌려준 책은 빈 공책이었다. 나뭇조각은 「너도우」까지 모였다.', next: '빌린 것을 다 돌려주고, 문패도 없다. 별지기는 어디 가려는 걸까. 내일은 나루터다.', eve: ['owl', '공책의 첫 줄을 무엇으로 쓸지 벌써 고민이오.'] },

    { id: 'ferry2', title: '나루터', host: 'duck', rival: 2, card: ['🧭', '물만 찾는 나침반'], play: ['slide-out', 'one-stroke', 'hidden-ships'],
      asks: { 'slide-out': ['duck', '밤새 통나무가 떠내려와서 배가 못 나가요. 밀어서 길 좀 터 줘요.'], 'one-stroke': ['rabbit', '1년 내내 같은 길만 뛰었더니 질렸어! 한 번에 도는 길 좀 찾아 줘.'], 'hidden-ships': ['duck', '안개 때문에 배가 안 보여요. 나침반도 없으니까 숫자 보고 찾아 줘요.'] },
      open: [['duck', '제 건 안 돌려주셔도 되는데요. 빌려드리고도 창피했거든요.', 5], ['star', '무슨 소리예요. 그게 없었으면… 하암.', 2], ['', '별지기의 눈 밑이 거뭇하다.'], ['duck', '새벽까지 오락실 창에 뿔 그림자가 있던데요. 강에서는 다 보여요.', 2]],
      pick: [['밤에 뭐 했어요?', ['star', '아무것도요. 불은 켜 놨지만요.', 2]], ['뭐가 창피해요?', ['duck', '그건 좀… 놀다가 말할게요. 그런데 별지기는 왜 안 잤대요?', 2]]], as: '12a',
      ask: [['star', '저 아주 푹 잤어요.', 3], ['', '딸랑. 별지기가 얼른 뿔을 붙잡는다. 오리가 목소리를 낮춘다.'], ['duck', '봤죠? 둘러대면 꼭 저래요. 모른 척하고 놀아요.', 5]],
      hint: {
        'slide-out': [['', '통나무 틈에 나무 부스러기가 잔뜩 끼어 있다.'], ['duck', '밤마다 사각사각 소리가 나요. 별지기가 떠나던 밤에도 그랬거든요.', 2]],
        'one-stroke': [['rabbit', '내가 온 마을을 한 바퀴 도는 동안 계속 딸랑거렸어! 뭘 저렇게 숨기지?', 4]],
        'hidden-ships': [['duck', '찾았네요. 제 나침반은 있어도 못 찾았어요. 물 있는 쪽만 가리켰거든요.', 5]],
      },
      duel: [['rabbit', '나랑 해! 가만히 있으면 자꾸 이상한 생각이 나!', 5]], miss: ['rabbit', '이겼는데도 이상한 생각이 안 없어져…', 5],
      lit: '오리가 노를 내려놓고 별지기 앞으로 간다.',
      close: [['', '별지기는 선 채로 꾸벅꾸벅 존다. 오리가 넷째 주머니 앞에 섰다.'],
        { pick: [['나침반 빌려줬죠?', ['duck', '…네. 고장 난 거요. 북쪽을 못 찾아요. 물만 찾고요.', 5]], ['고장 난 걸 줬어요?', ['duck', '…네. 나침반요. 북쪽을 못 찾아요. 물만 찾고요.', 5]]], as: '12b' },
        ['', '말하자마자 매듭이 풀린다. 별지기가 화들짝 깬다.'], ['star', '가는 데마다 물가였지요. 끝까지 따라가니 바다였고요.', 3], ['duck', '…그럼 고장이 아니네요. 오리한테는 물 있는 쪽이 중요하거든요.', 3], ['CARD'],
        ['duck', '저기요. 그럼 이제… 또 배 태워 달라고 하실 거예요?', 5], ['', '별지기가 돌아보는데 나뭇조각이 퐁당, 물에 빠진다.'], ['duck', '건졌어요. …아, 대답을 못 들었네요.', 4], ['PIECE']],
      post: { face: '🧭', mark: '물만 찾는 나침반', line: '길은 자주 잃었는데 목은 한 번도 안 말랐지요.', piece: '리' },
      tail: [['duck', '「너도우」에 「리」… 오리! 아니네요. 우리네요. 좋다 말았어요.', 3], ['rabbit', '「너도 우리」? 우리가 뭐 어쨌는데?', 2], ['', '별지기는 벌써 저만치 간다. 가방을 메고 있다.']],
      was: '오리가 또 떠나느냐고 물었지만 대답은 못 들었다. 별지기는 밤마다 무언가를 깎는다.', next: '나뭇조각은 「너도 우리」까지 왔다. 내일은 장터다.', eve: ['duck', '오늘 밤에도 오락실 창이 환하네요. 물어볼걸 그랬어요.'] },

    { id: 'market2', title: '장터', host: 'fox', rival: 3, card: ['🃏', '귀퉁이가 닳은 카드'], play: ['match3-rush', 'firefly-watch', 'trick-quiz'],
      asks: { 'match3-rush': ['bear', '장날이라 손님이 문밖까지 섰어. 시킨 빵으로 셋씩만 맞춰 줄래?'], 'firefly-watch': ['fox', '눈 떼지 마. 한눈팔면 없어지는 게 있거든. …반딧불이 말이야.'], 'trick-quiz': ['fox', '문제 하나 낼까? 다들 끝까지 안 읽고 틀리더라.'] },
      open: [['fox', '내 주머니도 있다고? 난 공짜로 빌려준 적 없는데. 이자는?', 3], ['star', '이건 저도 모르고 가져간 건데요.', 4], ['', '여우가 웃다 만다. 그러고는 별지기의 가방을 한참 본다.']],
      pick: [['이자가 얼마예요?', ['fox', '하루에 농담 하나. 삼백예순다섯 개. …하나로 퉁치자.', 2]], ['모르고 그랬대요', ['fox', '모르고 가져간 게 제일 비싸. 장터 법이야.', 2]]], as: '13a',
      ask: [['fox', '오늘은 장날이야. 일단 좀 거들어. 생각할 게 있어서 그래.', 5]],
      hint: {
        'match3-rush': [['bear', '별지기가 아침에 튼튼한 끈이 있냐더라. 꽈배기를 줬더니 아니래.', 2]],
        'firefly-watch': [['fox', '눈 아프지? 나는 작년에 놓쳤어. 아침에 보니 없더라. 사람이.', 5]],
        'trick-quiz': [['fox', '장터 문제야. 멀리 떠나는 사람은 뭘 살까? …끈. 누가 아침에 그걸 찾더라고.', 5]],
      },
      duel: [['fox', '일단 한 판 해. 손이라도 바빠야지.', 5]], miss: ['fox', '내가 이겼네. 둘 다 딴 데만 보고 있었는데.', 5],
      lit: '여우가 카드를 센다. 1년째 한 장이 모자란다.',
      close: [['fox', '이 놀이, 말은 찾았는데 카드가 한 장 없어. 1년 내내 토끼를 의심했는데.', 2], ['rabbit', '나 아니라니까! 마지막으로 어디 뒀는데?', 4],
        { pick: [['혹시 판 엎던 날이에요?', ['fox', '…그래. 지는 줄 알고, 소매에 하나 숨겼어. 됐냐.', 5]], ['어디 숨겼던 거 아니에요?', ['fox', '…소매. 판 엎던 날, 지는 줄 알고 하나 숨겼어. 됐냐.', 5]]], as: '13b' },
        ['', '매듭이 풀린다. 귀퉁이가 하얗게 닳은 카드가 한 장 나온다.'], ['star', '판이 엎어질 때 날아와서 제 목도리에 끼었나 봐요.', 3], ['rabbit', '소매에 숨겼다고?! …그래도 네 입으로 말했으니까 봐준다!', 3], ['CARD'],
        ['fox', '야. 하나만 묻자. 다 돌려주고 나면, 넌 뭐 할 건데.', 5], ['', '별지기가 입을 열다 만다. 그러고는 두 손으로 뿔을 꼭 붙잡는다.'], ['', '등은 안 울렸다. 별지기는 뿔을 붙든 채 가 버린다. 나뭇조각만 남았다.'], ['PIECE']],
      post: { face: '🃏', mark: '귀퉁이가 닳은 카드', line: '바닷가에 흘렸더니 소라게가 지붕으로 쓰길래, 조개껍데기랑 바꿨지요.', piece: '마' },
      tail: [['rabbit', '「너도 우리 마」? 마… 마늘? 너도 우리 마늘빵?', 2], ['fox', '「마지막」.', 5], ['', '토끼가 제 귀를 꼭 붙잡는다.']],
      was: '다 돌려주면 뭘 할 거냐고 여우가 물었다. 별지기는 뿔만 꼭 붙잡았다.', next: '별지기가 또 떠나려나 보다. 아무도 대놓고 묻지 못했다. 내일은 곰네 빵집이다.', eve: ['rabbit', '별지기네 불 켜져 있지? 나 안 자고 지켜볼 거야.'] },

    { id: 'lamp2', title: '등불 거리', host: 'bear', rival: 1, card: ['🍞', '돌이 된 빵'], play: ['lights-off', 'clump-pop', 'trap-fox'],
      asks: { 'lights-off': ['turtle', '날이 밝았는데 등이 그대로군. 마음이 딴 데 가 있으니 원. 꺼 주게.'], 'clump-pop': ['bear', '반죽이 덩어리졌어. 딴생각하면서 치댔거든. 좀 터뜨려 줄래?'], 'trap-fox': ['bear', '여우가 묻겠다더니 자꾸 내빼. 빵으로 꾀어서 가둬 줄래?'] },
      open: [['', '아침부터 빵집에 다들 모여 있다. 여우는 해도 뜨기 전에 왔다고 한다.'], ['bear', '어서 와. 누가 물어볼지 정하는 중이야. 다들 빵만 먹고 있어.', 5], ['', '문이 열린다. 별지기다. 가방을 메고 있다. 다들 입을 꾹 다문다.'], ['star', '다들 왜 그래요? 빵이 뜨거워요?', 2], ['', '별지기가 창가에 앉자, 다들 소곤거린다.']],
      pick: [['왜 아무도 안 물어요?', ['fox', '물으면 대답을 하잖아. 그게 무서운 거지.', 5]], ['제가 물어볼까요?', ['bear', '잠깐만! 먹고! 먹고 나서!', 4]]], as: '14a',
      ask: [['bear', '빵 더 구울게. 한 판 더 먹을 동안은 아무도 안 가겠지. 좀 거들어 줄래?', 5]],
      hint: {
        'lights-off': [['turtle', '1년 전에도 「또 오게」 한마디를 못 했네. 이번에는 해야 할 텐데.', 5]],
        'clump-pop': [['bear', '1년 전에도 내가 빵만 굽는 동안 가 버렸거든. 또 그러면 어떡해.', 5]],
        'trap-fox': [['fox', '그만 쫓아와. 물어볼게. …한 판만 하고.', 5]],
      },
      duel: [['turtle', '다들 빵만 스무 개째일세. 우리가 이러는 동안 누가 묻겠지. 한 판 하세.', 2]], miss: ['turtle', '이겼는데 하나도 안 기쁘네. 얼른 물어보고 오게.', 5],
      lit: '빵이 동났다. 이제 미룰 핑계가 없다.',
      close: [['', '빵 접시가 비었다. 다들 서로 얼굴만 본다.'],
        { pick: [['별지기, 또 가요?', ['star', '네? 저 어디 안 가요.', 4]], ['안 갔으면 좋겠어요', ['star', '네? 저 어디 안 가요.', 4]]], as: '14b' },
        ['', '여덟이 한꺼번에 뿔을 본다. 조용하다. 등이 하나도 안 울린다.'], ['bear', '…안 울렸어. 안 울렸어! 빵! 내가 준 빵! 태운 거! 이제 말할래!', 3],
        ['', '여섯째 주머니가 풀리고 빵이 떨어진다. 쿵. 집이 흔들렸다.'], ['star', '아주 맛있어서 반은 남겼지요.', 3], ['', '딸랑. 곰이 알겠다는 듯 고개를 끄덕인다.'], ['star', '바람 센 날엔 이걸로 천막을 눌렀어요. 제일 든든했지요.', 3], ['CARD'],
        ['rabbit', '그럼 뿔이 또 빠지면? 그때는 또 바닷가로 갈 거잖아!', 5], ['star', '그때는 여기서 기를래요. …얼굴도 안 보고 가서 겁을 줬네요. 미안해요.', 5], ['', '아까 쿵 할 때 헐거워진 문패가 탁, 떨어진다. 곰이 집어 들다가 멈춘다.'], ['bear', '뒤에 뭐가 있어. …「너도 우리 마을 사람」.', 4], ['bear', '이거, 내가 여기 처음 온 날 별지기가 걸어 준 건데.', 5], ['star', '…그걸 이제 봤어요? 한 번쯤 뒤집어 볼 줄 알았지요.', 3],
        ['', '다들 제 집으로 뛰어간다. 집집마다 문패 뒤집는 소리가 난다.'], ['', '길손은 뒤집을 문패가 없다. 별지기가 섰던 자리에 나뭇조각만 있다.'], ['PIECE']],
      post: { face: '🍞', mark: '돌이 된 빵', line: '베개로도 써 봤어요. 하룻밤 만에 제가 졌지요.', piece: '을' },
      tail: [['fox', '「마지막」이 아니라 「마을」이네. 끝까지 안 읽고 틀린 건 나였어.', 5], ['owl', '여덟 집에 다 있소. 그럼 별지기가 새로 깎는 것은 누구 문패요?', 2], ['squirrel', '별지기네요! 거기만 없잖아요!', 4], ['bear', '그럼 우리가 먼저 만들어 주자. 쉿, 아직 몰라.', 3]],
      was: '별지기는 떠나지 않는다. 집집마다 문패 뒤에 같은 말이 새겨져 있었다.', next: '별지기의 문패를 몰래 만들기로 했다. 내일은 우체국 골목이다.', eve: ['bear', '문패 뒤를 또 봤어. 벌써 네 번째야.'] },

    { id: 'post2', title: '우체국 골목', host: 'rabbit', rival: 2, card: ['✉️', '아무것도 안 적힌 봉투'], play: ['house-clues', 'crumble-push', 'gap-flyer'],
      asks: { 'house-clues': ['rabbit', '다 되면 문패를 어느 집에 걸지 알아야지! 누가 어디 사는지 맞혀 줘!'], 'crumble-push': ['squirrel', '좋은 나무판이 상자 뒤에 있어요! 바닥이 삭았으니 조심히 밀어요!'], 'gap-flyer': ['rabbit', '별지기한테 안 들키게 쪽지를 날려 줘! 골짜기에 부딪치면 안 돼!'] },
      open: [['', '우체국 문에 종이가 붙어 있다. 「비밀 모임 아님」.'], ['rabbit', '왔다! 암호 대! …아직 안 정했구나. 그럼 통과!', 3], ['', '자투리 나무에 돌아가며 새겨 본다. 돌아가며 고개를 젓는다.'], ['owl', '토끼 것은 글씨보다 발자국에 가깝소.', 2]],
      pick: [['제가 해 볼까요?', ['cat', '…네 건 그나마 글자 같네. 무슨 글자인지는 모르겠고.', 2]], ['붓으로 쓰면 안 돼요?', ['bear', '비 오면 번지잖아. 비 오는 날에 제일 집에 가고 싶은데.', 5]]], as: '15a',
      ask: [['rabbit', '별지기 온다! 다들 노는 척해! 아니, 진짜로 놀아!', 4]],
      hint: {
        'house-clues': [['rabbit', '다 맞다! 근데 네 집만 없어. …이상하다. 네 편지는 어디로 배달해?', 2]],
        'crumble-push': [['squirrel', '나무판이 두 장 있었는데 한 장이 없어요! 누가 벌써 가져갔어요!', 4]],
        'gap-flyer': [['bear', '다 되면 오락실까지는 누가 가져가지?', 2], ['rabbit', '…나? 나 또 잃어버리면 어떡해.', 5], ['cat', '같이 찾으면 되지.', 5]],
      },
      duel: [['rabbit', '별지기 또 온다! 나랑 시합하는 거야! 진짜로!', 4]], miss: ['rabbit', '이겼다! …잠깐, 이거 노는 척이었어, 진짜였어?', 4],
      lit: '문이 벌컥 열린다. 별지기가 가방을 메고 서 있다.',
      close: [['star', '다들 모여서 뭐 해요?', 2], ['rabbit', '아무것도 안 해! 문패 안 만들어!', 4], ['', '「문패」 소리에 별지기가 더 놀란다. 가방까지 떨어뜨린다.'],
        { pick: [['주머니 풀러 왔지요?', ['rabbit', '맞다, 주머니! 나 봉투 빌려줬어! 온 마을에 한 장씩 돌렸지!', 3]], ['토끼는 뭘 빌려줬어요?', ['rabbit', '봉투! 온 마을에 한 장씩 돌렸어! 편지 좀 쓰라고!', 3]]], as: '15b' },
        ['', '말이 어찌나 빠른지 매듭이 펑, 하고 풀린다. 빈 봉투가 나온다.'], ['star', '쓸 말이 봉투보다 많았어요. 그래서 바람한테 한 줄씩 부쳤지요.', 5], ['CARD'],
        ['', '토끼가 봉투에 뭘 적는다. 그러고는 별지기에게 두 손으로 내민다.'], ['letter', '내일 저녁, 오락실 문 앞! 네 집이지만 꼭 와! 왜인지는 비밀!'], ['rabbit', '배달 왔습니다! 잃어버리기 전에 얼른 받아!', 3], ['star', '…여기 살면서 편지를 받아 보는 건 처음이에요.', 4],
        ['', '별지기가 봉투를 안고 돌아간다. 섰던 자리에 나뭇조각이 떨어져 있다.'], ['PIECE']],
      post: { face: '✉️', mark: '아무것도 안 적힌 봉투', line: '뭐부터 쓸지 못 골라서, 꺼냈다 넣었다만 1년을 했지요.', piece: '사' },
      tail: [['turtle', '글씨가 문제일세. 내일 저녁까지 누가 새긴단 말인가.', 5], ['cat', '「너도 우리 마을 사」… 자기 문패에 「너도」라고 쓰나, 보통?', 2]],
      was: '토끼가 별지기에게 편지를 배달했다. 이번에는 잃어버리지 않았다.', next: '별지기의 문패에 글씨를 새길 사람이 없다. 내일은 마을 어귀다.', eve: ['rabbit', '별지기가 내 편지를 읽고 또 읽더라! 안 들키고 봤어!'] },

    { id: 'gate2', title: '마을 어귀', host: 'turtle', rival: 1, card: ['🔍', '거북의 돋보기'], play: ['room-loop', 'make-number', 'omok-puzzle'],
      asks: { 'room-loop': ['duck', '별지기를 데리고 멀리 돌아갈 길이 필요해요. 방마다 한 번씩만 들르게요.'], 'make-number': ['bear', '못 개수랑 끈 길이가 딱 맞아야 해. 숫자 넷으로 맞춰 줄래?'], 'omok-puzzle': ['cat', '별지기한테 풀라고 줄 문제야. 네가 먼저 풀어 봐. 쉬우면 안 돼.'] },
      open: [['', '어귀에 볕이 좋다. 거북이 빈 나무판을 앞에 놓고 한숨을 쉰다.'], ['turtle', '칼은 있는데 잔글씨가 안 보이네. 돋보기를 누굴 줬더라.', 2], ['', '별지기가 온다. 거북이 얼른 나무판을 깔고 앉는다.'], ['star', '거북 어르신, 어르신 주머니가 아직 안 풀렸는데요.', 1]],
      pick: [['말하면 풀려요', ['turtle', '…그렇지. 별지기 자네한테 줬구먼. 잔글씨 볼 때 쓰라고.', 4]], ['별지기한테 준 거 아니에요?', ['turtle', '…그렇지. 별지기 자네한테 줬구먼. 잔글씨 볼 때 쓰라고.', 4]]], as: '16a',
      ask: [['', '말하자마자 매듭이 풀린다. 손때 묻은 돋보기다.'], ['CARD'], ['', '별지기가 서둘러 간다. 거북 발치에 마지막 나뭇조각이 남았다.'], ['PIECE'], ['', '거북이 나무판을 도로 꺼낸다. 돋보기에 볕이 모여 연기가 오른다.'], ['turtle', '…어라. 이거면 새기겠구먼. 해가 있는 동안 다들 시간을 벌어 주게.', 4]],
      hint: {
        'room-loop': [['duck', '별지기랑 강을 세 바퀴 돌았어요. 나침반이 자꾸 그리로 가라네요.', 3]],
        'make-number': [['bear', '문 옆에 못 박아 뒀어. 망치가 없어서 빵으로 박았어. 쑥 들어가던데.', 3]],
        'omok-puzzle': [['cat', '별지기가 그 문제를 아직 붙들고 있어. 시계는 내가 다섯 시에 세워 놨고.', 2], ['cat', '밥때가 안 와야 집에 안 가지.', 5]],
      },
      duel: [['turtle', '다 됐네. 해 지기 전에 한 판 어떤가. 자네가 처음 온 날처럼.', 1]], miss: ['turtle', '그날이나 오늘이나, 자네랑 두면 해가 금방 지네.', 3],
      lit: ['나무판에 「별」이 새겨졌다.', '「별지」까지 새겨졌다. 해가 산에 걸렸다.', '「별지기」. 해가 지기 전에 다 새겼다.', '해가 딱 넘어갔다.'],
      close: [['BG', 'sc_door'], ['', '골목 끝 오락실 앞. 토끼가 보자기를 안고 온다. 매듭을 두 번 묶었다.'], ['rabbit', '배달 왔습니다! 한 번도 안 내려놨어!', 3], ['', '별지기가 보자기를 푼다. 나무판에 그을린 글씨가 비뚤비뚤하다. 「별지기」.'], ['', '뒤집어 본다. 남한테만 여덟 번 새겨 준 말이 거기 있다.'],
        ['star', '…문패는 제가 만드는 거라서, 제 건 없어도 되는 줄 알았지요.', 5], ['fox', '그러면서 아홉째 주머니에 몰래 하나 깎아 뒀잖아. 다 알아.', 3], ['star', '아니에요. 이건 제 게 아니에요.', 3], ['', '뿔은 흔들리지 않았다.']],
      post: { face: '🔍', mark: '거북의 돋보기', line: '아침마다 뿔에 대 봤지요. 조금 더 자란 것처럼 보여서요.', piece: '람' }, tail: [],
      last: [['', '아홉째 주머니. 이름도 없고, 아직 아무도 말을 안 했다. 매듭이 그대로다.'], ['star', '이건 손님이 말해야 풀려요. 저한테 뭘 빌려줬지요?', 1],
        { pick: [['한 판 놀았을 뿐인데요', { if: ['first', 0], then: [['turtle', '첫날에도 똑같이 말했네, 이 친구.', 3]], else: [] }], ['빌려준 게 없는데요', [['star', '다람쥐도 고양이도 그랬지요. 첫날 저녁에, 거북 어르신이랑 뭐 했어요?', 3], { pick: [['한 판 놀았어요', []]] }]]], as: '16b' },
        ['star', '그거예요. 그날 저녁을 빌려줬지요. 제 뿔의 등이 1년 만에 켜졌고요.', 5], ['star', '저녁은 돌려줄 수가 없어서, 대신 이걸 깎았어요.', 3],
        ['', '끈이 풀린다. 양말은 없다. 칸이 여덟 개 파인 나무판이다.'], ['star', '밤에 한 글자씩 깎고, 낮에 하나씩 흘렸지요. 여기 맞춰 줄래요?', 3], ['READ', '너도 우리 마을 사람'], ['star', '이제 뒤집어 봐요. 말 안 하면 몇 년씩 걸리더라고요.', 1], ['PLATE'],
        ['rabbit', '여기 적힌 이름은… 「{이름}」? 너잖아!', 4], ['star', '등이 켜지는 걸 보고 알았지요. 문패를 하나 더 깎아야겠네, 하고요.', 5], ['cat', '난 어제 말했어. 아무도 안 듣더라.', 3],
        ['turtle', '나도 처음엔 길손이었네. 사흘 걸려 들어왔지.', 5], ['duck', '저는 떠내려왔는데요, 뭐.', 5], ['fox', '…난 하룻밤만 자고 가려고 했어.', 5],
        ['', '튼튼한 끈으로 문패를 둘 걸었다. 기우뚱한 쪽은 여우가 카드로 받쳤다.'], ['squirrel', '도토리는 여기 심을래요! 이번에는 안 잊어버릴 거예요!', 3], ['owl', '공책의 첫 줄을 쓰겠소. 「오늘, 마을 사람이 둘 늘었다.」', 3],
        ['star', '저, 잘 숨겼지요? 뿔까지 꼭 붙잡고 있었는데.', 2], ['', '여덟이 한꺼번에 웃는다. 별지기도 웃느라 등이 딸랑딸랑 울린다.'], ['star', '문은 열려 있어요. 이제는 똑똑 안 하고 들어와도 돼요.', 1]],
      was: '오락실 문 옆에 문패가 둘 걸렸다. 하나는 별지기, 하나는 {이름}의 것이다.', next: '내일도 오락실 문은 열려 있다.', eve: ['star', '문 안 잠갔어요. {이름}네 집이잖아요.'] },
  ],
   
  plate: { empty: '이름은 직접 듣고 싶어서 비워 뒀지요. 뭐라고 새길까요?', put: '새기기', skip: '나중에', later: '그럼 비워 둘게요. 생각나면 언제든 새겨요.', blank: '이름 자리가 비었네? 이거… 네 자리잖아!', front: '이름을 새겨 주세요', was: '오락실 문 옆에 문패가 둘 걸렸다. 하나는 별지기, 하나는 아직 이름 칸이 비어 있다.' },
   
  hello: {
    turtle: ['문패에 볕이 잘 드는구먼. {이름}, 자네 것이 제일 반듯하네.'], rabbit: ['{이름}! 이제 네 앞으로 편지가 오면 어디로 뛸지 알아!'],
    fox: ['네 문패가 안 기우는 건 내 카드 덕이야. 세는 안 받을게.'], bear: ['못 박은 빵은 선반에 도로 올려놨어. 또 쓸 데가 있을 거야.'],
    squirrel: ['@14 문 옆에 싹이 났어요! 제가 묻은 거예요! 안 잊어버렸어요!'], duck: ['별지기가 이제 밤에 자요. 물고기들도 푹 잔대요.'],
    owl: ['책을 처음부터 다시 읽고 있소. {이름}, 그대 얘기가 제일 많소.'], cat: ['시계 다시 여섯 시에 세워 놨어. 별지기가 또 밥을 안 먹어서.'],
    star: ['오늘은 뭐 하고 놀까요? {이름}, 먼저 골라요.'],
  },
};



{
  const S = (d, w) => '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  window.STDG_PIC2 = {
    hill2: S('<path d="M13 27c0-9 8-15 19-15s19 6 19 15c0 3-2 4-5 4H18c-3 0-5-1-5-4z"/><path d="M19 31c0 12 6 20 13 25 7-5 13-13 13-25"/><path d="M32 12c0-4 2-6 5-7"/><path d="M21 19l4 6M30 16l3 8M41 18l-3 6" stroke-width="2"/><path d="M26 37c0 5 2 9 4 12" stroke-width="2"/>'),
    clock2: S('<circle cx="32" cy="32" r="16"/><path d="M24 17l2-11h12l2 11M24 47l2 11h12l2-11"/><path d="M32 21v11"/><path d="M32 32v8" stroke-width="4"/><path d="M21 32h1M42 32h1M32 44v.5" stroke-width="2"/><path d="M48 30v4"/>'),
    books2: S('<path d="M14 9h33a4 4 0 0 1 4 4v38a4 4 0 0 1-4 4H14z"/><path d="M21 9v46"/><path d="M14 17h3M14 27h3M14 37h3M14 47h3" stroke-width="2"/><path d="M38 9v13l4-3 4 3V9" stroke-width="2"/>'),
    ferry2: S('<circle cx="32" cy="28" r="20"/><path d="M41 15l-5 16-13 10 5-16z"/><path d="M32 28h.1" stroke-width="5"/><path d="M12 57c4-4 7-4 10 0s7 4 10 0 7-4 10 0 7 4 10 0" stroke-width="2.5"/>'),
    market2: S('<path d="M19 7h26a4 4 0 0 1 4 4v37c-3 1-2 5-6 9H19a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4z"/><path d="M23 22l5 5h8l5-5v11c0 6-5 9-9 12-4-3-9-6-9-12z"/><path d="M28 32h.1M36 32h.1M32 39h.1" stroke-width="3.5"/><path d="M20 13h3M44 51h-3" stroke-width="2"/>'),
    lamp2: S('<path d="M12 29C8 17 19 11 32 11s24 6 20 18c-1 3-3 4-4 5v17H16V34c-1-1-3-2-4-5z"/><path d="M29 19l5 7-5 6 6 8-3 5" stroke-width="2.5"/><path d="M8 57h48" stroke-width="2"/>'),
    post2: S('<path d="M9 17h46v31H9z"/><path d="M9 18l23 17 23-17"/><path d="M9 47l16-15M55 47L39 32" stroke-width="2"/>'),
    gate2: S('<circle cx="27" cy="26" r="17"/><path d="M40 39l15 15" stroke-width="6"/><path d="M17 24c1-5 5-8 9-8" stroke-width="2.5"/>'),
    pocket: S('<path d="M10 16h44v30c0 6-4 10-10 10H20c-6 0-10-4-10-10z"/><path d="M10 28h44" stroke-width="2"/><path d="M32 28c-7-7-12-3-9 1s9-1 9-1 6 5 9 1-2-8-9-1z"/><path d="M30 30l-4 9M34 30l4 9" stroke-width="2.5"/>'),
    pocketOpen: S('<path d="M10 22h44v24c0 6-4 10-10 10H20c-6 0-10-4-10-10z"/><path d="M10 22c2-8 10-12 22-12s20 4 22 12" stroke-width="2"/><path d="M18 34h28" stroke-width="2" stroke-dasharray="1 5"/>'),
  };
  window.STDG_PIC2.pocketNew = window.STDG_PIC2.pocket;
}

 
window.STDG_LATE = {
   
  again: { open: '{곳}에서 또 사람을 찾는다. 이번 부탁은 지난번보다 까다롭다.', close: '{곳}에 다시 불이 들어왔다. 이제 길손의 얼굴을 모르는 집이 없다.' },
  hello: {
    turtle: ['사다리는 치웠네. 이제 자네랑 한 판 두는 게 빠르니까.'],
    rabbit: ['나 요즘 가방끈을 두 번 묶어. 왜인지는 알지?', '우체통 열 때마다 두근거려. 이제는 좋은 쪽으로!'],
    fox: ['판은 이제 안 엎어. 대신 지면 한 판 더.', '별지기가 카드를 새로 그려 줬어. 여우가 제일 잘생겼더라.'],
    bear: ['요즘은 열 개씩 구워. 이제 남는 게 하나도 없네.', '탄 빵은 내가 먹어. 요즘은 하나밖에 안 타.'],
    squirrel: ['치우는 것보다 꺼내는 게 훨씬 재미있어요!', '장난감은 놀아 줘야 안 늙는대요. 별지기가 그랬어요!'],
    duck: ['손님이 급하다길래 덜 천천히 갔어요.', '하고 싶은 말은 그날 하기로 했어요. 그래서 말인데, 심심해요.', '안개 낀 날엔 등을 하나 더 걸어요. 누가 올지 모르니까요.'],
    owl: ['내 말이 늘 옳지는 않소. 이 말은 옳소.', '늦은 책은 아직이오. 사람이 왔으니 되었소. …정말 되었소.'],
    cat: ['시계를 1분 빠르게 해 놨어. 기다리는 거 싫어서.', '종소리 좋지? 내가 고쳤어. 그냥 그렇다고.'],
    star: ['~어제는 누가 이겼어요? 저는 여우한테 두 번 졌지요.', '등 여덟 개를 다 달면 고개가 안 돌아가요. 이쪽으로 와 줄래요?', '새 장난감을 깎고 있어요. 규칙은 아직 없어요. 같이 정할까요?', '문을 지날 때는 옆으로 가요. 뿔에 등이 여덟 개라서요.', '밤에 숨바꼭질을 하면 늘 제가 먼저 잡혀요. 뿔이 환해서요.'],
  },
   
  seat: { star: ['이건 제가 처음 깎은 놀이예요. 모서리가 좀 삐뚤지요.', '막히면 처음부터 봐요. 저도 그러지요.', '오늘은 옆에서 볼게요. 보는 것도 재미있지요.'] },
  side: { star: [['좋은 판이었어요. 등이 다 웃네요.', '방금 그 수, 벽에 적어 둘게요.'], ['저런, 제가 너무 어렵게 깎았지요?', '저도 그 판은 자주 졌어요. 제가 만들었는데도요.']] },
  done: '1년 늦은 책이 돌아왔소. 사람도 같이 왔으니 벌금은 없소.',
};




(() => {
  'use strict';
  const S = window.STDG_STORY2, C = S.chapters, P = window.STDG_PIC2, WORD = C.map(c => c.post.piece), D = document, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mk = (t, c, h) => { const e = D.createElement(t); if (c) e.className = c; if (h !== undefined) e.textContent = h; if (t === 'button') e.type = 'button'; return e; }, pic = (c, h) => { const e = mk('span', c); e.innerHTML = h; return e; };
  const nick = () => { try { return localStorage.getItem('stdg:nick') || ''; } catch (e) { return ''; } }, did = j => (j.s2 | 0) + (j.d2 >= 0 && j.done ? 1 : 0), over = j => !!j && (j.s2 > 7 || j.d2 > 6 && !!j.cl), ch = j => j && C[j.d2] || null;
  const T = { day: '둘째 이야기 ', th: '일째', card: '나무 카드', flip: '뒷면을 읽는다', take: '나무 카드를 챙긴다', turn: '나무 카드 뒤집기', bit: '나뭇조각', put: '모아 둔다', blank: '빈칸', order: '모은 차례대로 누른다', over: '뒤집는다', face: '문패의 앞면', read: '이름을 읽는다', see: '문패를 본다', night: '오늘 이야기는 여기까지', fin: '둘째 이야기 끝', go: '마을로 돌아가기', bag: '주머니 열어 보기', door: '오락실 문 앞으로 가기', bout: '승부 하러 가기', again: '이날 이야기 다시 읽기', by: '별지기', me: '친구에게 이렇게 보인다', lost: '이야기를 받지 못했다. 인터넷이 되면 다시 볼 수 있다.' };
  D.head.append(mk('style', '', `
.t2-w { background: linear-gradient(97deg, #0000 0 18%, #b9843f2e 19% 21%, #0000 22% 47%, #b9843f26 48% 51%, #0000 52% 78%, #b9843f2e 79% 80%, #0000 81%), linear-gradient(100deg, #e6bd84, #cf9f60 55%, #dcae73); color: #4a2810; }
.tale .t2-w { box-shadow: inset 0 0 0 2px #8a5a2b66, inset 0 2px 0 #fff3, 0 6px 0 #8a5a2b, 0 14px 26px #0007; }
.t2-bag { display: flex; justify-content: center; gap: 4px; margin: 0 0 12px; color: #ffe9b8; } .t2-bag i { width: 10%; max-width: 38px; } .t2-bag svg { display: block; width: 100%; } .t2-bag .o { opacity: .5; } .t2-bag .n { color: #ffc94d; }
.t2-ring { animation: t2Ring .5s ease-in-out 2; transform-origin: 50% 80%; } @keyframes t2Ring { 25% { transform: rotate(-3.5deg); } 75% { transform: rotate(3.5deg); } } .t2-tug { animation: t2Tug .45s ease-in-out 2; } @keyframes t2Tug { 30% { transform: translateX(-4px) rotate(-3deg); } 70% { transform: translateX(4px) rotate(3deg); } }
.tale .t2-i { width: min(100%, 300px, 46vh); margin: 0 auto 24px; border: 0; padding: 0; background: none; perspective: 1200px; } .t2-in { position: relative; display: block; transform-style: preserve-3d; transition: transform .7s cubic-bezier(.3, .8, .3, 1); } .t2-i .t2-in { aspect-ratio: 4 / 5; } .t2-b .t2-in { transform: rotateY(180deg); } .t2-in > span { position: absolute; inset: 0; display: grid; place-items: center; align-content: center; gap: 10px; padding: 34px 18px 18px; border-radius: 20px; backface-visibility: hidden; -webkit-backface-visibility: hidden; text-align: center; font-size: 18px; line-height: 1.55; font-weight: 800; } .t2-in > span + span { transform: rotateY(180deg); } .t2-in svg { width: 58%; margin: 0 auto; } .t2-in small { font-size: 15px; } .t2-i .t2-in > span::before { content: ""; position: absolute; top: 12px; left: calc(50% - 8px); width: 16px; height: 16px; border-radius: 50%; background: #2a1a10; }
.t2-t { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; width: min(100%, 316px, 48vh); margin: 0 auto 18px; } .t2-t :is(i, button) { box-sizing: border-box; aspect-ratio: 1; min-width: 44px; min-height: 44px; display: grid; place-items: center; padding: 0; border: 0; border-radius: 12px; font-style: normal; font-size: 34px; line-height: 1; font-weight: 900; } .tale .t2-t button { font-size: 34px; line-height: 1; font-weight: 900; } .t2-t .e { border: 2.5px dashed #ffe9b866; } .t2-t .n { animation: t2Drop .6s cubic-bezier(.2, .9, .3, 1.3); } @keyframes t2Drop { from { transform: translateY(-120px) rotate(-40deg); opacity: 0; } 60% { opacity: 1; } to { transform: none; } } .t2-t button:disabled { visibility: hidden; } .tale .t2-t.p { margin-bottom: 8px; }
.t2-f { box-sizing: border-box; width: min(100%, 344px, 52vh); margin: 0 auto 12px; padding: 14px; border-radius: 20px; } .t2-f .t2-t { width: 100%; margin: 0; } .t2-f .t2-t .e { border: 0; background: #8a5a2b55; box-shadow: inset 0 3px 5px #4a281088; } .t2-f .t2-t i { background: #f0cd9b; } .tale .t2-f.d { box-shadow: inset 0 0 0 2px #8a5a2b66, 0 6px 0 #8a5a2b, 0 0 40px #ffc94daa; }
.t2-p { width: min(100%, 350px, 60vh); margin: 0 auto 22px; perspective: 1400px; } .t2-p .t2-in { aspect-ratio: 5 / 3; transition-duration: 1s; } .t2-p .t2-in > span { padding: 10px; font-size: 34px; line-height: 1.25; font-weight: 900; overflow-wrap: anywhere; } .t2-p .t2-in .q { font-size: 22px; } .t2-p:has(+ .card .stdg-nf) { width: min(66%, 34vh); } .t2-p:has(+ .card .stdg-nf) .t2-in > span { font-size: 22px; }
.tale .stdg-nf { margin-top: 12px; } .tale .stdg-nick { min-height: 50px; border: 2px solid #d9c39b; background: #fff; color: #3a2a1f; font-size: 18px; user-select: text; -webkit-user-select: text; } .tale .stdg-nf .btn { width: auto; min-height: 50px; margin: 0; padding: 0 18px; border: 0; border-radius: 12px; background: #ffc94d; color: #3a2a1f; font-weight: 800; } .tale .stdg-nf .stdg-nt { color: #6b5746; } .tale .stdg-nf .stdg-nt.on { color: #a02c1c; } .tale h2[tabindex]:focus { outline: none; }
@media (max-height: 620px) { .tale .t2-i { margin-bottom: 16px; } .t2-in > span { font-size: 15px; gap: 6px; } .t2-i .t2-in > span { padding: 32px 12px 12px; } .t2-t i, .tale .t2-t button { font-size: 22px; } .t2-t { gap: 6px; margin-bottom: 14px; } .t2-f { padding: 10px; } .t2-p { width: min(80%, 44vh); margin-bottom: 16px; } .t2-p .t2-in > span { font-size: 22px; } .t2-p:has(+ .card .stdg-nf) { width: min(56%, 28vh); } .t2-p:has(+ .card .stdg-nf) .t2-in > span { font-size: 18px; } .t2-bag { margin-bottom: 8px; } }
@media (orientation: landscape) and (max-height: 520px) { .tale .v:has(> :is(.t2-i, .t2-p, .t2-t, .t2-f, .t2-bag)) { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 20px; align-content: center; align-items: center; padding-top: 56px; } .tale .v:has(> :is(.t2-i, .t2-p, .t2-t, .t2-f, .t2-bag)) > * { margin: 0 auto !important; } .tale .t2-i { width: 200px; } .t2-p, .t2-p:has(+ .card .stdg-nf) { width: min(100%, 300px); } .t2-t, .t2-f { width: min(100%, 250px); } .tale .v > .tp { grid-column: 2; grid-row: 2; } .tale .v > .big { grid-column: 2; } .tale .v > .t2-f + .tp + .big { grid-row: 1; } }
.overlay .jw .t2-k button { display: grid; place-items: center; min-height: 44px; } .overlay .jw .t2-k button.on { border-color: #8a5a2b; } .t2-k svg { width: 80%; } .t2-n { display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 12px; } .overlay .jw .jcn .t2-n svg { float: none; flex: none; width: 64px; height: 64px; margin: 0; box-shadow: none; } .t2-n b { display: block; font-size: 15px; } .t2-n span { font-size: 15px; line-height: 1.45; }
.t2-np { flex: 1 1 0; min-width: 0; width: 100%; min-height: 52px; padding: 4px 12px; border: 0; border-radius: 12px; box-shadow: inset 0 0 0 2px #8a5a2b66; font: inherit; font-size: 18px; line-height: 1.3; font-weight: 900; text-align: center; cursor: pointer; } .t2-np small { display: block; font-size: 13px; font-weight: 600; } .jw .t2-np { margin-top: 8px; } .t2-np:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .t2-ring, .t2-tug { animation: none !important; } }`));


  const dress = x => {
    if (x.if) return { if: x.if, then: x.then.map(dress), else: (x.else || []).map(dress) }; if (x.pick) return { pick: x.pick.map(([a, l]) => [a, dress(l)]), as: x.as }; if (typeof x[0] !== 'string') return x.map(dress); if (x[0] === 'BG') return x; let t = x[1]; const n = nick(), w = x[0];
    if (t.includes('{이름}')) t = !n && w === 'rabbit' ? S.plate.blank : t.split('{이름}').join(n || '길손'); const b = (t.match(/딸랑/g) || []).length;
    return !w && (b || t.includes('뿔')) ? [w, t, b ? 2 : 5, 'star', b ? im => { im.className = 't2-ring'; bell(b); } : null] : [w, t, x[2]];
  };
  let K = null; const bell = n => { if (K.snd()) for (let i = 0; i < n * 2; i++) K.note([2093, 2637][i % 2], K.now() + .05 + i * .11, .12, .05); }, ding = i => { if (K.snd()) K.note(K.HZ(['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5'][i]), K.now() + .05, .5, .16); };
  function play(L, i, end) { const k = L.findIndex(x => /^[A-Z]{3,}$/.test(x[0])); if (k < 0) return K.scene(L.map(dress), end); K.scene(L.slice(0, k).map(dress), () => STEP[L[k][0]](i, () => play(L.slice(k + 1), i, end))); }
  const big = (t, f) => { const b = mk('button', 'big', t); b.onclick = f; return b; };
  const tiles = (n, fresh) => { const e = mk('div', 't2-t'); e.setAttribute('role', 'img'); e.setAttribute('aria-label', T.bit + ': ' + WORD.map((w, i) => i < n ? w : T.blank).join(' ')); WORD.forEach((w, i) => e.append(mk('i', i < n ? 't2-w' + (fresh && i === n - 1 ? ' n' : '') : 'e', i < n ? w : ''))); return e; };
  const board = (front, back, c) => { const e = mk('div', 't2-p' + (c ? ' t2-b' : '')), n = mk('span', 't2-in'), f = mk('span', 't2-w', front), r = mk('span', 't2-w', back); n.append(f, r); e.append(n); e.setAttribute('aria-hidden', 'true'); return e; }, OURS = '너도 우리 마을 사람';
  const STEP = {
    CARD(i, end) {
      const c = C[i], e = mk('button', 't2-i'), n = mk('span', 't2-in'), f = pic('t2-w', P[c.id]), r = mk('span', 't2-w', c.post.line), live = mk('span', 'stdg-sr'); f.append(mk('span', '', c.post.mark)); r.append(mk('small', '', T.by)); r.setAttribute('aria-hidden', 'true'); n.append(f, r); e.append(n); e.setAttribute('aria-label', T.turn + ': ' + c.post.mark); live.setAttribute('aria-live', 'polite'); let seen = false;
      const b = big(T.flip, () => seen ? end() : flip()), flip = () => { const o = e.classList.toggle('t2-b'); live.textContent = o ? c.post.line : c.post.mark; if (!seen) { seen = true; b.textContent = T.take; ding(3); } }; e.onclick = flip; K.show(e, b, live); b.focus({ preventScroll: true });
    },
    PIECE(i, end) { const w = WORD[i], c = K.card(T.bit + ' ' + (i + 1) + ' / 8', '「' + w + '」' + ((w.charCodeAt(0) - 44032) % 28 ? '이' : '') + '라고 새겨져 있다', [], T.put, end); K.show(tiles(i + 1, true), c); ding(i); },

    READ(x, end) {
      const box = mk('div', 't2-f t2-w'), to = tiles(0), tip = mk('p', 'tp', T.order), pool = mk('div', 't2-t p'), go = big(T.over, end); let n = 0, tm = 0; box.append(to); tip.setAttribute('aria-live', 'polite'); go.hidden = true;
      const wait = () => { clearTimeout(tm); tm = setTimeout(() => { if (pool.isConnected && n < 8) tip.textContent = T.by + ': 다음은 「' + WORD[n] + '」 같은데요.'; }, 7000); };
      [4, 1, 6, 3, 0, 7, 2, 5].forEach(i => { const b = mk('button', 't2-w', WORD[i]); b.dataset.i = i; b.onclick = () => {
        if (i !== n) { b.classList.remove('t2-tug'); void b.offsetWidth; b.classList.add('t2-tug'); return; } to.children[n].className = ''; to.children[n].textContent = WORD[n]; b.disabled = true; ding(n); n++; tip.textContent = ''; to.setAttribute('aria-label', WORD.slice(0, n).join('')); wait();
        if (n < 8) { const q = pool.querySelector('button:not(:disabled)'); if (q) q.focus({ preventScroll: true }); return; } clearTimeout(tm); setTimeout(() => { if (!box.isConnected) return; box.classList.add('d'); to.setAttribute('aria-label', OURS); pool.remove(); go.hidden = false; go.focus({ preventScroll: true }); K.tune(8); }, calm ? 60 : 600);
      }; pool.append(b); }); K.show(box, tip, pool, go); pool.firstChild.focus({ preventScroll: true }); wait();
    },

    PLATE(x, end) {
      const e = board(OURS, nick()), name = e.querySelector('.t2-in').lastChild, put = c => { const o = e.nextSibling; if (o) o.replaceWith(c); const b = c.querySelector('.big'); if (b) b.focus({ preventScroll: true }); };
      const named = () => { name.textContent = nick(); return K.card(T.face, '「' + nick() + '」', [], T.read, end); }; let c = null;
      if (nick()) c = named(); else {
        c = K.card(T.by, S.plate.empty, [], S.plate.skip, () => put(K.card(T.by, S.plate.later, [], T.see, end))); const f = window.STDG.friends.form(() => { ding(7); put(named()); }), h = c.querySelector('h2'); f.querySelector('.btn').textContent = S.plate.put; c.querySelector('.big').classList.add('w'); h.after(f); h.tabIndex = -1;
      }
      K.show(e, c); if (!nick()) c.querySelector('h2').focus({ preventScroll: true }); setTimeout(() => e.classList.add('t2-b'), calm ? 0 : 500);
    },
  };
  const bag = n => { const e = mk('div', 't2-bag'); e.setAttribute('role', 'img'); e.setAttribute('aria-label', '주머니 아홉 개 가운데 ' + n + '개를 돌려줬다'); for (let i = 0; i < 9; i++) e.append(Object.assign(mk('i', i < n ? 'o' : i > 7 ? 'n' : ''), { innerHTML: i < n ? P.pocketOpen : P.pocket })); return e; };
  const nth = i => T.day + (i + 1) + T.th, place = c => 'card_' + c.id.replace('2', ''), opening = (i, b) => [...(b ? S.before : []), ...C[i].open, { pick: C[i].pick, as: C[i].as }, ...C[i].ask];
  function closing(i, end) {
    const c = C[i], night = () => { if (i < 7) return K.show(bag(i + 1), K.book(K.card(nth(i) + ' · ' + c.title, T.night, [c.next], T.go, end), i + 8)); const e = board(OURS, nick() || S.plate.front, 1); if (!nick()) e.querySelector('.t2-in').lastChild.classList.add('q'); K.show(e, K.book(K.card(T.fin, S.title, [c.next], T.go, end), 15)); K.tune(8); };
    K.bg(place(c), 'soft'); play(c.close, i, () => play(c.last || c.tail, i, night));
  }

  const url = s => 'data:image/svg+xml,' + encodeURIComponent(s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/currentColor/g, matchMedia('(prefers-color-scheme: dark)').matches ? '#ffdf9e' : '#8a5a2b'));
  const plank = k => '<svg viewBox="0 0 64 64"><rect x="3" y="16" width="58" height="32" rx="6" fill="#dcae73" stroke="#8a5a2b" stroke-width="2.500"/>' + [14, 27, 40].slice(0, k).map(x => '<path d="M' + x + ' 26h9M' + (x + 4.5) + ' 26v12M' + x + ' 38h9" stroke="#4a2810" stroke-width="3" stroke-linecap="round"/>').join('') + '</svg>';

  window.STDG_TWO = {
    ch, did, over,
    next(j) { const i = did(j), c = C[i]; return c ? Object.assign({}, c, { d: i, id: c.id.replace('2', ''), card: [...c.card, T.card] }) : null; },
    peek: j => C[did(j)] || null,
    say: (j, J) => { const c = ch(j); return c ? j.done ? c.next : j.d2 ? C[j.d2 - 1].was : J.chapters[7].next : j.w2 && !j.done ? nick() ? C[7].was.replace('{이름}', nick()) : S.plate.was : j.n > 7 ? window.STDG_LATE.again[j.done ? 'close' : 'open'].replace('{곳}', j.t) : ''; },
    eve: j => { const c = ch(j); return c && c.eve ? [c.eve[0], c.eve[1].split('{이름}').join(nick() || '길손')] : null; },
    go: j => j.d2 > 6 ? T.door : T.bag,
    open: (k, j, w) => { K = k; K.bg(place(C[j.d2]), 'soft'); play(opening(j.d2, !j.d2 && j.b2), j.d2, () => w.off(false)); },
    close: (k, j, w) => { K = k; closing(j.d2, () => w.off(false)); },
    read: (k, i, w) => { K = k; K.bg(place(C[i]), 'soft'); play([...opening(i), ...C[i].play.flatMap(s => C[i].hint[s] || []), ...C[i].duel], i, () => closing(i, () => w.off(false))); },

    res(x, j, H) {
      const c = C[j.d2], n = x.k === 'done' ? 4 : x.n, t = Array.isArray(c.lit) ? c.lit[n - 1] : n > 3 ? c.lit : '', lit = t && ['', t + (x.key ? ' · 🔑 열쇠 하나' : ''), 0, url(j.d2 > 6 ? plank(Math.min(3, n)) : P.pocket), 't2-tug'];
      return x.k === 'done' ? [x.how === 'grit' ? [c.miss, lit] : [lit], [this.go(j), '../../index.html#card']] : [[...(lit ? [lit] : []), ...H.K2([...H.hint(c, j, x.s), ...(x.fin ? c.duel : [])]).map(q => dress(q).slice(0, 3))], x.fin ? [T.bout, '../../index.html#bout'] : null];
    },

    shelf(box, j, tale) {
      const n = did(j); if (!n && !(j.d2 >= 0)) return; const g = mk('div', 'jcards t2-k'), note = mk('p', 'jcn'); note.setAttribute('aria-live', 'polite');
      C.forEach((c, i) => { const has = i < n, b = mk('button', has ? 'on t2-w' : i === j.d2 ? 'now' : '', has ? undefined : i === j.d2 ? '·' : '?'); b.setAttribute('aria-label', (i + 1) + T.th + ' ' + (has ? T.card + ' ' + c.post.mark : i === j.d2 ? c.title + ' (지금)' : '아직 못 받은 카드')); if (!has) b.disabled = true; else { b.innerHTML = P[c.id]; b.onclick = () => {
        const e = pic('t2-n t2-w', P[c.id]), t = mk('span', '', c.post.line), r = mk('button', 'btn jrd', T.again); t.prepend(mk('b', '', c.post.mark)); e.append(t); note.replaceChildren(e, r); r.onclick = () => tale().then(() => window.STDG_TALE.two(i)).catch(() => window.STDG.toast(T.lost)); setTimeout(() => note.isConnected && note.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' }), 80); }; } g.append(b); });
      const at = box.querySelectorAll('.jcn')[0]; at.after(mk('h3', '', T.card + ' ' + n + ' / 8'), g, note); if (over(j)) note.after(this.plate());
      const k = 't' + n; try { if (j.w2 && !j.done) localStorage.setItem('stdg-jcard', j.n);   if (j.d2 >= 0 && j.done && localStorage.getItem('stdg-jcard') !== k) { localStorage.setItem('stdg-jcard', k); g.children[n - 1].click(); } } catch (e) {   }
    },

    plate(small) {
      const n = nick(), b = mk('button', 't2-np t2-w', n || S.plate.front); let o = false; if (small) b.append(mk('small', '', T.me)); b.onclick = () => { if (!n) { if (window.place) window.place('me'); return; } o = !o; b.textContent = o ? OURS : n; if (small && !o) b.append(mk('small', '', T.me)); }; return b;
    },
    mine: j => over(j) && !!nick(),
    hello(H, j, day) {
      const o = {}, n = nick(), end = over(j), M = window.STDG_LATE, e = new Date(((end && (j.e2 || j.cl)) || day) + 'T12:00:00'); e.setDate(e.getDate() + 14); const on14 = end && new Date(day + 'T12:00:00') >= e;
      for (const w of Object.keys(M.hello)) o[w] = (H[w] || []).concat(M.hello[w].map(t => end && t.startsWith('늦은 책은 아직') ? M.done : t), end ? S.hello[w].map(t => t.startsWith('@14') && !on14 || t.includes('{이름}') && !n ? '' : t.replace(/^@\d+ /, '').replace('{이름}', n)) : []); return o;
    },
  };
})();
