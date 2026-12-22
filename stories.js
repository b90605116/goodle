/*
 * 好人卡研究所：網友經典故事資料庫
 * -------------------------------------------------
 * 新增故事只要在下面陣列裡多加一個物件，存檔後重新整理頁面即可。
 *
 * 欄位說明：
 *   id      唯一代號（英數與連字號），之後別改，網址 #story-<id> 會用到
 *   title   標題（像 PTT 文章標題那樣寫就對了）
 *   author  作者 ID
 *   board   看板名稱，例如 Boy-Girl、joke、marvel
 *   date    日期字串，格式 YYYY-MM-DD
 *   card    卡別，請用中文卡名：好人卡、朋友卡、哥哥卡、值得更好卡、
 *           不想談感情卡、是我不好卡（也可以自創，會自動多一顆篩選鈕；
 *           自創卡別在英文、日文版會直接顯示中文名稱）
 *   push    推文數（數字）
 *   boo     噓文數（數字）
 *   quote   對方說的那句經典台詞
 *   body    故事內容，可用 \n 換段
 *   comments  精選推文，陣列，每則
 *             { type: '推' | '噓' | '→', id: '網友ID', text: '中文', en: '英文（選填）', ja: '日文（選填）' }
 *   url     原文連結（選填，沒有就留空字串）
 *   en      英文版（選填）：{ title, quote, body }
 *   ja      日文版（選填）：{ title, quote, body }
 *           翻譯沒填時：英文版頁面顯示中文原文並標「Chinese only」；
 *           日文版頁面先找英文，再退回中文，並標「英語のみ」或「中国語のみ」
 *   sample  true 代表是示意故事；換成真實網友故事時請刪掉這行
 *
 * 內容會以純文字顯示，不必擔心 < > 之類的符號。
 */
window.GOODGUY_STORIES = [
  {
    id: 'practice-3-hours',
    title: '[心情] 告白稿練了三小時，她只用了五個字',
    author: 'goodguy5566',
    board: 'Boy-Girl',
    date: '2008-02-14',
    card: '好人卡',
    push: 87,
    boo: 2,
    quote: '你是個好人。',
    body: '情人節前一晚對著鏡子練到室友都會背了。\n結果我才講到第二句，她就很溫柔地說了那五個字。\n我那一百多字的稿子到現在還存在手機裡。',
    comments: [
      { type: '推', id: 'cardcollector', text: '五個字 KO 一百字，效率很高', en: 'five characters KO’d a hundred, very efficient', ja: 'ひと言で百文字をKO 効率いいね' },
      { type: '推', id: 'tool_man_88', text: '歡迎加入，這裡有茶', en: 'welcome to the club, tea’s over here', ja: 'ようこそ、お茶はこちらです' },
      { type: '→', id: 'nobody1314', text: '稿子可以分享嗎 下次我拿去用', en: 'can you share the script? I’ll use it next time', ja: '原稿シェアして 次に使うから' }
    ],
    url: '',
    en: {
      title: '[Feels] I rehearsed my confession for three hours; she needed one sentence',
      quote: 'You’re a really nice guy.',
      body: 'The night before Valentine’s Day I practiced in front of the mirror until my roommate knew it by heart.\nI had barely reached my second sentence when she gently said those words.\nMy hundred-word script is still saved on my phone.'
    },
    ja: {
      title: '[気持ち] 告白の練習を三時間したのに、彼女はひと言で終わらせた',
      quote: 'あなたはいい人だね。',
      body: 'バレンタインの前夜、ルームメイトが暗記するほど鏡の前で練習した。\nなのに二文目に入ったところで、彼女はやさしくあのひと言を口にした。\n百文字以上の原稿は、今もスマホに保存してある。'
    },
    sample: true
  },
  {
    id: 'collect-ten',
    title: '[問卦] 好人卡集滿十張可以換什麼？',
    author: 'diamondcard',
    board: 'Gossiping',
    date: '2011-06-30',
    card: '好人卡',
    push: 99,
    boo: 7,
    quote: '你人真的很好，一定會遇到更適合的人。',
    body: '大學四年下來，剛好十張，品相都不錯。\n想問有沒有地方可以兌換，便利商店店員說不行。\n請問八卦板有沒有內行的。',
    comments: [
      { type: '推', id: 'dragonball7', text: '七張就能召喚神龍了你多三張', en: 'seven summons the dragon, you have three spare', ja: '七枚で神龍呼べるのに三枚余ってる' },
      { type: '噓', id: 'realist', text: '十張還在問 先檢討自己', en: 'ten cards and still asking? look in the mirror first', ja: '十枚で質問してる場合か まず自分を見直せ' },
      { type: '推', id: 'goodguy5566', text: '前輩收下我的膝蓋', en: 'senpai, I bow to you', ja: '先輩、ひれ伏します' }
    ],
    url: '',
    en: {
      title: '[Ask] What can I redeem ten good guy cards for?',
      quote: 'You’re really nice. You’ll definitely meet someone who’s a better fit.',
      body: 'Four years of college, exactly ten cards, all in mint condition.\nI asked whether I could redeem them somewhere. The convenience store clerk said no.\nAny experts on the Gossiping board?'
    },
    ja: {
      title: '[質問] いい人カードを十枚集めたら何と交換できる？',
      quote: 'あなたは本当にいい人。きっともっと合う人に出会えるよ。',
      body: '大学四年間でちょうど十枚、どれも状態は良好。\nどこかで交換できないか聞いたら、コンビニの店員にダメと言われた。\nゴシップ板に詳しい人いる？'
    },
    sample: true
  },
  {
    id: 'brother-and-wedding',
    title: '[心情] 她說我像哥哥，然後真的請我當伴郎',
    author: 'bigbro_tw',
    board: 'Boy-Girl',
    date: '2014-10-03',
    card: '哥哥卡',
    push: 64,
    boo: 0,
    quote: '我一直都把你當哥哥看。',
    body: '當年被發哥哥卡的時候我還不懂這張卡的威力。\n三年後收到喜帖，附一張小紙條：「哥，伴郎就拜託你了」。\n我去了，致詞還被誇講得很好。',
    comments: [
      { type: '推', id: 'cardcollector', text: '這張是限定版哥哥卡 含金量很高', en: 'limited-edition big brother card, very high value', ja: '限定版お兄ちゃんカード 価値高い' },
      { type: '推', id: 'sadpanda', text: '伴郎致詞那段好痛', en: 'the speech part hurts so much', ja: 'スピーチのところがつらすぎる' }
    ],
    url: '',
    en: {
      title: '[Feels] She said I was like a brother, then actually made me a groomsman',
      quote: 'I’ve always seen you as a big brother.',
      body: 'When I got the big brother card, I didn’t understand its power.\nThree years later a wedding invitation arrived with a note: “Bro, counting on you to be a groomsman.”\nI went. People even said my speech was great.'
    },
    ja: {
      title: '[気持ち] お兄ちゃんみたいと言われ、本当に結婚式の付添人を頼まれた',
      quote: 'ずっとお兄ちゃんみたいに思ってた。',
      body: 'お兄ちゃんカードをもらった当時は、その威力が分かっていなかった。\n三年後に届いた招待状には「お兄ちゃん、付添人お願いね」というメモが。\n行ったよ。スピーチまで褒められた。'
    },
    sample: true
  },
  {
    id: 'friend-forever',
    title: '[分享] 朋友卡持有十年，目前還是朋友',
    author: 'friendzone10',
    board: 'Boy-Girl',
    date: '2019-08-21',
    card: '朋友卡',
    push: 42,
    boo: 1,
    quote: '我們還是當朋友比較好。',
    body: '十年前她這樣說，我也答應了。\n十年後我們真的還是朋友，每年生日都會互傳訊息。\n有時候卡片收久了，也會變成一種珍貴的東西。',
    comments: [
      { type: '推', id: 'oldsoul', text: '這篇意外的溫暖', en: 'unexpectedly wholesome', ja: '意外とあったかい話' },
      { type: '→', id: 'tool_man_88', text: '我的朋友卡第二年就失效了', en: 'my friend card expired in year two', ja: '俺のお友だちカードは二年目で失効した' }
    ],
    url: '',
    en: {
      title: '[Share] Ten years holding a friend card, and we’re still friends',
      quote: 'I think we’re better off as friends.',
      body: 'Ten years ago she said it, and I agreed.\nTen years later we really are still friends, and we text each other every birthday.\nHold on to a card long enough and sometimes it becomes something precious.'
    },
    ja: {
      title: '[共有] お友だちカードを十年持ち続け、今も友だちです',
      quote: 'やっぱり友だちのままがいいと思う。',
      body: '十年前に彼女がそう言い、僕もうなずいた。\n十年後、僕らは本当に今も友だちで、毎年誕生日にはメッセージを送り合っている。\nカードも長く持っていると、大切なものになることがある。'
    },
    sample: true
  },
  {
    id: 'not-ready',
    title: '[心情] 她說現在不想談感情，下週就放閃了',
    author: 'speedrun_ok',
    board: 'Boy-Girl',
    date: '2023-04-11',
    card: '不想談感情卡',
    push: 76,
    boo: 3,
    quote: '我現在只想專心在工作上。',
    body: '我理解，工作很重要。\n下週打開 IG，她和新男友在墾丁看夕陽。\n原來「現在」的定義只有七天。',
    comments: [
      { type: '推', id: 'cardcollector', text: '不想談感情卡 效期通常很短', en: 'not-ready cards usually expire fast', ja: '恋愛したくないカードは有効期限が短いのが普通' },
      { type: '推', id: 'dragonball7', text: '七天 剛好一個副本 CD', en: 'seven days, exactly one raid reset', ja: '七日間 ちょうどレイドのリセット周期' }
    ],
    url: '',
    en: {
      title: '[Feels] She wasn’t ready for a relationship; a week later she was posting couple pics',
      quote: 'I just want to focus on work right now.',
      body: 'I get it, work matters.\nThe next week I opened Instagram: her and her new boyfriend watching the sunset in Kenting.\nTurns out “right now” lasted seven days.'
    },
    ja: {
      title: '[気持ち] 今は恋愛したくないと言った彼女、翌週にはのろけ投稿',
      quote: '今は仕事に集中したいの。',
      body: 'わかるよ、仕事は大事だ。\n翌週インスタを開くと、彼女と新しい彼氏が墾丁で夕日を見ていた。\n「今」の定義は七日間だったらしい。'
    },
    sample: true
  }
];
