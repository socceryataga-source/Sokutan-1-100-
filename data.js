const WORD_DATA = [
  {
    "serial": 1,
    "wordNo": "1",
    "word": "history",
    "answer": "歴史",
    "options": [
      "歴史",
      "役割",
      "文化",
      "地位"
    ],
    "example": "She loves reading about world history.",
    "translation": "彼女は世界の歴史について読むのが好きだ。"
  },
  {
    "serial": 2,
    "wordNo": "3",
    "word": "unite",
    "answer": "結束させる",
    "options": [
      "〜次第である",
      "結束させる",
      "引き起こす",
      "重要である"
    ],
    "example": "The captain united the team before the final match.",
    "translation": "主将は決勝戦の前にチームを結束させた。"
  },
  {
    "serial": 3,
    "wordNo": "4",
    "word": "culture",
    "answer": "文化",
    "options": [
      "地位",
      "文化",
      "役割",
      "歴史"
    ],
    "example": "Traveling abroad helps you learn about different cultures.",
    "translation": "海外へ行くと、さまざまな文化を学ぶことができる。"
  },
  {
    "serial": 4,
    "wordNo": "5",
    "word": "plant",
    "answer": "工場",
    "options": [
      "地域",
      "工場",
      "眺め",
      "歴史"
    ],
    "example": "My uncle works at a car plant near Osaka.",
    "translation": "私のおじは大阪の近くにある自動車工場で働いている。"
  },
  {
    "serial": 5,
    "wordNo": "6",
    "word": "unique",
    "answer": "特有の",
    "options": [
      "効果的な",
      "特有の",
      "普通の",
      "特定の"
    ],
    "example": "This bird is unique to the island.",
    "translation": "この鳥はその島に特有だ。"
  },
  {
    "serial": 6,
    "wordNo": "8",
    "word": "matter",
    "answer": "重要である",
    "options": [
      "重要である",
      "主張する",
      "意味する",
      "説明する"
    ],
    "example": "It doesn't matter which train we take.",
    "translation": "どの電車に乗るかは重要ではない。"
  },
  {
    "serial": 7,
    "wordNo": "9",
    "word": "taste",
    "answer": "好み",
    "options": [
      "事実",
      "歴史",
      "好み",
      "工場"
    ],
    "example": "We have very different tastes in music.",
    "translation": "私たちは音楽の好みがかなり違う。"
  },
  {
    "serial": 8,
    "wordNo": "11",
    "word": "cause",
    "answer": "引き起こす",
    "options": [
      "影響を与える",
      "引き起こす",
      "証明する",
      "修理する"
    ],
    "example": "Lack of sleep can cause mistakes at work.",
    "translation": "睡眠不足は仕事でのミスを引き起こすことがある。"
  },
  {
    "serial": 9,
    "wordNo": "12",
    "word": "account",
    "answer": "説明する",
    "options": [
      "意味する",
      "主張する",
      "説明する",
      "要求する"
    ],
    "example": "Can you account for the missing money?",
    "translation": "なくなったお金について説明できますか。"
  },
  {
    "serial": 10,
    "wordNo": "13",
    "word": "fact",
    "answer": "事実",
    "options": [
      "事実",
      "理由",
      "実例",
      "調査"
    ],
    "example": "It is a fact that exercise improves your health.",
    "translation": "運動が健康を良くするのは事実だ。"
  },
  {
    "serial": 11,
    "wordNo": "14",
    "word": "treat",
    "answer": "治療する",
    "options": [
      "生み出す",
      "治療する",
      "苦しむ",
      "説明する"
    ],
    "example": "The doctor treated her injured hand.",
    "translation": "医者は彼女のけがをした手を治療した。"
  },
  {
    "serial": 12,
    "wordNo": "15",
    "word": "raise",
    "answer": "上げる",
    "options": [
      "異なる",
      "修理する",
      "上げる",
      "生み出す"
    ],
    "example": "The restaurant raised its prices this spring.",
    "translation": "そのレストランはこの春に値段を上げた。"
  },
  {
    "serial": 13,
    "wordNo": "16",
    "word": "female",
    "answer": "女性の",
    "options": [
      "プロの",
      "女性の",
      "特有の",
      "健康な"
    ],
    "example": "We need more female leaders in science.",
    "translation": "科学の分野では、もっと多くの女性の指導者が必要だ。"
  },
  {
    "serial": 14,
    "wordNo": "18",
    "word": "generate",
    "answer": "生み出す",
    "options": [
      "制御する",
      "生産する",
      "生み出す",
      "供給する"
    ],
    "example": "The new ad generated a lot of interest online.",
    "translation": "その新しい広告はネット上で大きな関心を生み出した。"
  },
  {
    "serial": 15,
    "wordNo": "19",
    "word": "while",
    "answer": "〜する間に",
    "options": [
      "〜でない限り",
      "その代わりに",
      "〜にもかかわらず",
      "〜する間に"
    ],
    "example": "I listened to music while I was cooking dinner.",
    "translation": "夕食を作っている間、私は音楽を聴いていた。"
  },
  {
    "serial": 16,
    "wordNo": "21",
    "word": "leave",
    "answer": "〜のままにしておく",
    "options": [
      "〜のように思われる",
      "〜のままにしておく",
      "制御する",
      "〜する傾向がある"
    ],
    "example": "Please don't leave the door unlocked at night.",
    "translation": "夜にドアを鍵をかけないままにしておかないでください。"
  },
  {
    "serial": 17,
    "wordNo": "22",
    "word": "hunt",
    "answer": "狩る",
    "options": [
      "引く",
      "狩る",
      "催す",
      "渡す"
    ],
    "example": "Wolves usually hunt in groups.",
    "translation": "オオカミはふつう群れで狩りをする。"
  },
  {
    "serial": 18,
    "wordNo": "23",
    "word": "instead",
    "answer": "その代わりに",
    "options": [
      "〜にもかかわらず",
      "その代わりに",
      "むしろ",
      "かなり"
    ],
    "example": "We skipped dessert and had fruit instead.",
    "translation": "私たちはデザートをやめて、その代わりに果物を食べた。"
  },
  {
    "serial": 19,
    "wordNo": "27",
    "word": "role",
    "answer": "役割",
    "options": [
      "文化",
      "歴史",
      "地位",
      "役割"
    ],
    "example": "Parents play an important role in a child's life.",
    "translation": "親は子どもの人生で大切な役割を果たす。"
  },
  {
    "serial": 20,
    "wordNo": "28",
    "word": "healthy",
    "answer": "健康な",
    "options": [
      "特有の",
      "健康な",
      "女性の",
      "特定の"
    ],
    "example": "She stays healthy by walking every day.",
    "translation": "彼女は毎日歩くことで健康を保っている。"
  },
  {
    "serial": 21,
    "wordNo": "31",
    "word": "produce",
    "answer": "生産する",
    "options": [
      "供給する",
      "生産する",
      "制御する",
      "生み出す"
    ],
    "example": "This factory produces parts for bicycles.",
    "translation": "この工場は自転車の部品を生産している。"
  },
  {
    "serial": 22,
    "wordNo": "34",
    "word": "never",
    "answer": "一度も〜ない",
    "options": [
      "かなり",
      "完全に",
      "一度も〜ない",
      "さらに"
    ],
    "example": "I have never tried skiing before.",
    "translation": "私はこれまで一度もスキーをしたことがない。"
  },
  {
    "serial": 23,
    "wordNo": "38",
    "word": "suffer",
    "answer": "苦しむ",
    "options": [
      "治療する",
      "上げる",
      "苦しむ",
      "起こる"
    ],
    "example": "Many people suffer from back pain.",
    "translation": "多くの人が腰痛に苦しんでいる。"
  },
  {
    "serial": 24,
    "wordNo": "39",
    "word": "struggle",
    "answer": "苦闘する",
    "options": [
      "治療する",
      "苦闘する",
      "説明する",
      "生み出す"
    ],
    "example": "She struggled to carry the heavy box upstairs.",
    "translation": "彼女は重い箱を2階へ運ぶのに苦闘した。"
  },
  {
    "serial": 25,
    "wordNo": "43",
    "word": "lack",
    "answer": "不足",
    "options": [
      "範囲",
      "大多数",
      "不足",
      "量"
    ],
    "example": "A lack of time kept us from finishing the project.",
    "translation": "時間不足のため、私たちはその計画を終えられなかった。"
  },
  {
    "serial": 26,
    "wordNo": "48",
    "word": "human",
    "answer": "人間",
    "options": [
      "人間",
      "歴史",
      "措置",
      "ふるまい"
    ],
    "example": "Humans cannot live without water.",
    "translation": "人間は水なしでは生きられない。"
  },
  {
    "serial": 27,
    "wordNo": "51",
    "word": "happen",
    "answer": "起こる",
    "options": [
      "引き起こす",
      "起こる",
      "影響を与える",
      "催す"
    ],
    "example": "Accidents can happen at any time.",
    "translation": "事故はいつでも起こりうる。"
  },
  {
    "serial": 28,
    "wordNo": "52",
    "word": "area",
    "answer": "地域",
    "options": [
      "地域",
      "工場",
      "眺め",
      "歴史"
    ],
    "example": "This area is famous for its beautiful lakes.",
    "translation": "この地域は美しい湖で有名だ。"
  },
  {
    "serial": 29,
    "wordNo": "54",
    "word": "reason",
    "answer": "理由",
    "options": [
      "理由",
      "事実",
      "実例",
      "調査"
    ],
    "example": "There is no reason to be afraid.",
    "translation": "怖がる理由はない。"
  },
  {
    "serial": 30,
    "wordNo": "56",
    "word": "western",
    "answer": "西洋の",
    "options": [
      "西洋の",
      "女性の",
      "広い",
      "特有の"
    ],
    "example": "He is studying Western art at college.",
    "translation": "彼は大学で西洋美術を学んでいる。"
  },
  {
    "serial": 31,
    "wordNo": "60",
    "word": "majority",
    "answer": "大多数",
    "options": [
      "範囲",
      "大多数",
      "不足",
      "量"
    ],
    "example": "The majority of students came by bus.",
    "translation": "生徒の大多数はバスで来た。"
  },
  {
    "serial": 32,
    "wordNo": "61",
    "word": "though",
    "answer": "〜にもかかわらず",
    "options": [
      "その代わりに",
      "〜する間に",
      "〜にもかかわらず",
      "〜でない限り"
    ],
    "example": "Though it was raining, they kept playing.",
    "translation": "雨が降っていたにもかかわらず、彼らはプレーを続けた。"
  },
  {
    "serial": 33,
    "wordNo": "63",
    "word": "past",
    "answer": "過去",
    "options": [
      "歴史",
      "工場",
      "過去",
      "10年間"
    ],
    "example": "We should learn from the mistakes of the past.",
    "translation": "私たちは過去の失敗から学ぶべきだ。"
  },
  {
    "serial": 34,
    "wordNo": "65",
    "word": "quite",
    "answer": "かなり",
    "options": [
      "一度も〜ない",
      "完全に",
      "かなり",
      "さらに"
    ],
    "example": "The test was quite hard for me.",
    "translation": "そのテストは私にとってかなり難しかった。"
  },
  {
    "serial": 35,
    "wordNo": "66",
    "word": "expensive",
    "answer": "高価な",
    "options": [
      "高価な",
      "普通の",
      "特有の",
      "特定の"
    ],
    "example": "This camera is too expensive for me.",
    "translation": "このカメラは私には高価すぎる。"
  },
  {
    "serial": 36,
    "wordNo": "71",
    "word": "mean",
    "answer": "意味する",
    "options": [
      "要求する",
      "主張する",
      "意味する",
      "説明する"
    ],
    "example": "What does this sign mean?",
    "translation": "この標識は何を意味しますか。"
  },
  {
    "serial": 37,
    "wordNo": "72",
    "word": "even",
    "answer": "さらに",
    "options": [
      "むしろ",
      "完全に",
      "かなり",
      "さらに"
    ],
    "example": "The second question was even harder than the first.",
    "translation": "2問目は1問目よりさらに難しかった。"
  },
  {
    "serial": 38,
    "wordNo": "73",
    "word": "amount",
    "answer": "量",
    "options": [
      "不足",
      "量",
      "大多数",
      "範囲"
    ],
    "example": "We drank a huge amount of water after the game.",
    "translation": "試合のあと、私たちは大量の水を飲んだ。"
  },
  {
    "serial": 39,
    "wordNo": "74",
    "word": "mind",
    "answer": "嫌がる",
    "options": [
      "苦しむ",
      "起こる",
      "上げる",
      "嫌がる"
    ],
    "example": "Would you mind closing the window?",
    "translation": "窓を閉めてもらってもかまいませんか。"
  },
  {
    "serial": 40,
    "wordNo": "78",
    "word": "clearly",
    "answer": "はっきりと",
    "options": [
      "かなり",
      "はっきりと",
      "完全に",
      "さらに"
    ],
    "example": "Please speak clearly so everyone can hear you.",
    "translation": "みんなに聞こえるようにはっきり話してください。"
  },
  {
    "serial": 41,
    "wordNo": "79",
    "word": "separate",
    "answer": "別々の",
    "options": [
      "女性の",
      "別々の",
      "特有の",
      "似ている"
    ],
    "example": "The twins study in separate classes.",
    "translation": "その双子は別々のクラスで学んでいる。"
  },
  {
    "serial": 42,
    "wordNo": "82",
    "word": "alone",
    "answer": "一人で",
    "options": [
      "普通の",
      "〜のような",
      "広い",
      "一人で"
    ],
    "example": "He lives alone in a small apartment.",
    "translation": "彼は小さなアパートで一人で暮らしている。"
  },
  {
    "serial": 43,
    "wordNo": "85",
    "word": "control",
    "answer": "制御する",
    "options": [
      "修理する",
      "異なる",
      "上げる",
      "制御する"
    ],
    "example": "You must control the speed of the car on this road.",
    "translation": "この道では車の速度を制御しなければならない。"
  },
  {
    "serial": 44,
    "wordNo": "88",
    "word": "instance",
    "answer": "実例",
    "options": [
      "理由",
      "事実",
      "調査",
      "実例"
    ],
    "example": "Some winter sports, for instance skiing, are popular here.",
    "translation": "スキーのような冬のスポーツは、ここでは人気がある。"
  },
  {
    "serial": 45,
    "wordNo": "89",
    "word": "depend",
    "answer": "〜次第である",
    "options": [
      "影響を与える",
      "重要である",
      "結束させる",
      "〜次第である"
    ],
    "example": "Success depends on how hard you practice.",
    "translation": "成功はどれだけ熱心に練習するか次第だ。"
  },
  {
    "serial": 46,
    "wordNo": "91",
    "word": "effective",
    "answer": "効果的な",
    "options": [
      "普通の",
      "特定の",
      "特有の",
      "効果的な"
    ],
    "example": "Regular exercise is an effective way to reduce stress.",
    "translation": "定期的な運動はストレスを減らす効果的な方法だ。"
  },
  {
    "serial": 47,
    "wordNo": "94",
    "word": "claim",
    "answer": "主張する",
    "options": [
      "主張する",
      "要求する",
      "意味する",
      "説明する"
    ],
    "example": "He claims that he saw the accident.",
    "translation": "彼はその事故を見たと主張している。"
  },
  {
    "serial": 48,
    "wordNo": "95",
    "word": "demand",
    "answer": "要求する",
    "options": [
      "主張する",
      "要求する",
      "意味する",
      "説明する"
    ],
    "example": "The customer demanded a full refund.",
    "translation": "その客は全額返金を要求した。"
  },
  {
    "serial": 49,
    "wordNo": "96",
    "word": "supply",
    "answer": "供給する",
    "options": [
      "制御する",
      "供給する",
      "生み出す",
      "生産する"
    ],
    "example": "This company supplies schools with tablets.",
    "translation": "この会社は学校にタブレットを供給している。"
  },
  {
    "serial": 50,
    "wordNo": "102",
    "word": "pull",
    "answer": "引く",
    "options": [
      "狩る",
      "引く",
      "渡す",
      "催す"
    ],
    "example": "Pull the handle to open the drawer.",
    "translation": "引き出しを開けるには取っ手を引いてください。"
  },
  {
    "serial": 51,
    "wordNo": "106",
    "word": "prove",
    "answer": "証明する",
    "options": [
      "証明する",
      "主張する",
      "意味する",
      "説明する"
    ],
    "example": "She proved that the answer was correct.",
    "translation": "彼女はその答えが正しいことを証明した。"
  },
  {
    "serial": 52,
    "wordNo": "107",
    "word": "gene",
    "answer": "遺伝子",
    "options": [
      "実験",
      "研究者",
      "細胞",
      "遺伝子"
    ],
    "example": "Scientists are studying genes that affect growth.",
    "translation": "科学者たちは成長に影響する遺伝子を研究している。"
  },
  {
    "serial": 53,
    "wordNo": "108",
    "word": "basic",
    "answer": "基礎の",
    "options": [
      "基礎の",
      "特有の",
      "特定の",
      "普通の"
    ],
    "example": "First, let's review some basic grammar.",
    "translation": "まず、基本的な文法を復習しましょう。"
  },
  {
    "serial": 54,
    "wordNo": "109",
    "word": "cell",
    "answer": "細胞",
    "options": [
      "実験",
      "細胞",
      "研究",
      "構造"
    ],
    "example": "These cells help the body fight disease.",
    "translation": "これらの細胞は体が病気と戦うのを助ける。"
  },
  {
    "serial": 55,
    "wordNo": "110",
    "word": "pass",
    "answer": "渡す",
    "options": [
      "上げる",
      "渡す",
      "引く",
      "供給する"
    ],
    "example": "Could you pass the salt, please?",
    "translation": "塩を取って渡してくれますか。"
  },
  {
    "serial": 56,
    "wordNo": "111",
    "word": "behavior",
    "answer": "ふるまい",
    "options": [
      "人間",
      "専門家",
      "措置",
      "ふるまい"
    ],
    "example": "Teachers should understand children's behavior.",
    "translation": "教師は子どもの行動を理解すべきだ。"
  },
  {
    "serial": 57,
    "wordNo": "112",
    "word": "experiment",
    "answer": "実験",
    "options": [
      "研究",
      "実験",
      "調査",
      "遺伝子"
    ],
    "example": "The students did a simple experiment in class.",
    "translation": "生徒たちは授業で簡単な実験をした。"
  },
  {
    "serial": 58,
    "wordNo": "113",
    "word": "end",
    "answer": "目的",
    "options": [
      "文化",
      "歴史",
      "役割",
      "目的"
    ],
    "example": "Money is a tool, not an end in itself.",
    "translation": "お金は道具であって、それ自体が目的ではない。"
  },
  {
    "serial": 59,
    "wordNo": "114",
    "word": "basis",
    "answer": "基準",
    "options": [
      "基準",
      "不足",
      "過去",
      "目的"
    ],
    "example": "We meet on a weekly basis during the season.",
    "translation": "私たちはシーズン中、毎週のペースで会っている。"
  },
  {
    "serial": 60,
    "wordNo": "116",
    "word": "action",
    "answer": "措置",
    "options": [
      "役割",
      "ふるまい",
      "地位",
      "措置"
    ],
    "example": "The government must take action soon.",
    "translation": "政府はすぐに行動を起こさなければならない。"
  },
  {
    "serial": 61,
    "wordNo": "117",
    "word": "like",
    "answer": "〜のような",
    "options": [
      "〜によれば",
      "特有の",
      "似ている",
      "〜のような"
    ],
    "example": "She looks like her mother.",
    "translation": "彼女は母親に似ている。"
  },
  {
    "serial": 62,
    "wordNo": "119",
    "word": "researcher",
    "answer": "研究者",
    "options": [
      "遺伝子",
      "実験",
      "細胞",
      "研究者"
    ],
    "example": "He works as a cancer researcher.",
    "translation": "彼はがん研究者として働いている。"
  },
  {
    "serial": 63,
    "wordNo": "120",
    "word": "research",
    "answer": "研究",
    "options": [
      "構造",
      "実験",
      "細胞",
      "研究"
    ],
    "example": "She is doing research on climate change.",
    "translation": "彼女は気候変動について研究している。"
  },
  {
    "serial": 64,
    "wordNo": "121",
    "word": "survey",
    "answer": "調査",
    "options": [
      "調査",
      "理由",
      "事実",
      "実例"
    ],
    "example": "We answered a survey about school lunches.",
    "translation": "私たちは学校給食についての調査に答えた。"
  },
  {
    "serial": 65,
    "wordNo": "123",
    "word": "vary",
    "answer": "異なる",
    "options": [
      "修理する",
      "上げる",
      "生み出す",
      "異なる"
    ],
    "example": "Prices vary from store to store.",
    "translation": "値段は店によって異なる。"
  },
  {
    "serial": 66,
    "wordNo": "125",
    "word": "particular",
    "answer": "特定の",
    "options": [
      "特有の",
      "特定の",
      "普通の",
      "効果的な"
    ],
    "example": "Do you have any particular reason for leaving?",
    "translation": "帰ることに何か特別な理由がありますか。"
  },
  {
    "serial": 67,
    "wordNo": "128",
    "word": "suggest",
    "answer": "提案する",
    "options": [
      "意味する",
      "主張する",
      "説明する",
      "提案する"
    ],
    "example": "She suggested going by train.",
    "translation": "彼女は電車で行くことを提案した。"
  },
  {
    "serial": 68,
    "wordNo": "129",
    "word": "explain",
    "answer": "説明する",
    "options": [
      "要求する",
      "主張する",
      "意味する",
      "説明する"
    ],
    "example": "Can you explain this rule to me again?",
    "translation": "この規則をもう一度私に説明してくれますか。"
  },
  {
    "serial": 69,
    "wordNo": "131",
    "word": "influence",
    "answer": "影響を与える",
    "options": [
      "証明する",
      "引き起こす",
      "影響を与える",
      "修理する"
    ],
    "example": "Weather can influence our plans.",
    "translation": "天気は私たちの予定に影響を与えることがある。"
  },
  {
    "serial": 70,
    "wordNo": "143",
    "word": "fix",
    "answer": "修理する",
    "options": [
      "上げる",
      "修理する",
      "異なる",
      "生み出す"
    ],
    "example": "I need to fix my bike before school.",
    "translation": "学校の前に自転車を修理する必要がある。"
  },
  {
    "serial": 71,
    "wordNo": "145",
    "word": "view",
    "answer": "眺め",
    "options": [
      "地域",
      "工場",
      "歴史",
      "眺め"
    ],
    "example": "The hotel room has a beautiful view of the sea.",
    "translation": "そのホテルの部屋からは海の美しい眺めが見える。"
  },
  {
    "serial": 72,
    "wordNo": "146",
    "word": "tend",
    "answer": "〜する傾向がある",
    "options": [
      "〜のように思われる",
      "〜次第である",
      "〜できる",
      "〜する傾向がある"
    ],
    "example": "Young children tend to ask many questions.",
    "translation": "幼い子どもはたくさん質問する傾向がある。"
  },
  {
    "serial": 73,
    "wordNo": "148",
    "word": "professional",
    "answer": "プロの",
    "options": [
      "特有の",
      "女性の",
      "プロの",
      "健康な"
    ],
    "example": "She wants to become a professional dancer.",
    "translation": "彼女はプロのダンサーになりたがっている。"
  },
  {
    "serial": 74,
    "wordNo": "151",
    "word": "similar",
    "answer": "似ている",
    "options": [
      "似ている",
      "別々の",
      "広い",
      "特有の"
    ],
    "example": "My new bag is similar to yours.",
    "translation": "私の新しいかばんはあなたのものに似ている。"
  },
  {
    "serial": 75,
    "wordNo": "154",
    "word": "decade",
    "answer": "10年間",
    "options": [
      "10年間",
      "過去",
      "大多数",
      "ふるまい"
    ],
    "example": "The town has changed a lot in the last decade.",
    "translation": "この町はこの10年で大きく変わった。"
  },
  {
    "serial": 76,
    "wordNo": "156",
    "word": "recognize",
    "answer": "気づく",
    "options": [
      "説明する",
      "気づく",
      "意味する",
      "主張する"
    ],
    "example": "I didn't recognize him with short hair.",
    "translation": "髪が短かったので私は彼だと気づかなかった。"
  },
  {
    "serial": 77,
    "wordNo": "158",
    "word": "invite",
    "answer": "招待する",
    "options": [
      "招待する",
      "治療する",
      "説明する",
      "生み出す"
    ],
    "example": "We invited our neighbors to dinner.",
    "translation": "私たちは近所の人たちを夕食に招待した。"
  },
  {
    "serial": 78,
    "wordNo": "160",
    "word": "challenge",
    "answer": "課題",
    "options": [
      "状態",
      "歴史",
      "課題",
      "工場"
    ],
    "example": "Learning a new language is a fun challenge.",
    "translation": "新しい言語を学ぶことは楽しい課題だ。"
  },
  {
    "serial": 79,
    "wordNo": "162",
    "word": "hold",
    "answer": "催す",
    "options": [
      "狩る",
      "催す",
      "起こる",
      "引き起こす"
    ],
    "example": "The school will hold a sports festival in May.",
    "translation": "学校は5月に体育祭を催す。"
  },
  {
    "serial": 80,
    "wordNo": "167",
    "word": "rather",
    "answer": "むしろ",
    "options": [
      "その代わりに",
      "むしろ",
      "さらに",
      "かなり"
    ],
    "example": "I'd rather stay home tonight.",
    "translation": "今夜はむしろ家にいたい。"
  },
  {
    "serial": 81,
    "wordNo": "174",
    "word": "seem",
    "answer": "〜のように思われる",
    "options": [
      "〜できる",
      "〜のように思われる",
      "似ている",
      "〜次第である"
    ],
    "example": "The plan seems simple at first.",
    "translation": "その計画は最初は簡単そうに思われる。"
  },
  {
    "serial": 82,
    "wordNo": "179",
    "word": "event",
    "answer": "行事",
    "options": [
      "文化",
      "歴史",
      "行事",
      "役割"
    ],
    "example": "Our town has a music event every summer.",
    "translation": "私たちの町では毎年夏に音楽イベントがある。"
  },
  {
    "serial": 83,
    "wordNo": "180",
    "word": "impact",
    "answer": "影響",
    "options": [
      "事実",
      "調査",
      "理由",
      "影響"
    ],
    "example": "The new law had a big impact on small businesses.",
    "translation": "その新しい法律は小さな企業に大きな影響を与えた。"
  },
  {
    "serial": 84,
    "wordNo": "181",
    "word": "difficult",
    "answer": "難しい",
    "options": [
      "基礎の",
      "特定の",
      "難しい",
      "特有の"
    ],
    "example": "Math is difficult for some students.",
    "translation": "数学は一部の生徒にとって難しい。"
  },
  {
    "serial": 85,
    "wordNo": "184",
    "word": "unless",
    "answer": "〜でない限り",
    "options": [
      "〜によれば",
      "〜する間に",
      "〜でない限り",
      "〜にもかかわらず"
    ],
    "example": "I won't go out unless the rain stops.",
    "translation": "雨がやまない限り、私は出かけない。"
  },
  {
    "serial": 86,
    "wordNo": "186",
    "word": "position",
    "answer": "地位",
    "options": [
      "歴史",
      "地位",
      "役割",
      "文化"
    ],
    "example": "She got a new position at the company.",
    "translation": "彼女は会社で新しい地位を得た。"
  },
  {
    "serial": 87,
    "wordNo": "188",
    "word": "condition",
    "answer": "状態",
    "options": [
      "歴史",
      "専門家",
      "課題",
      "状態"
    ],
    "example": "The old bridge is in poor condition.",
    "translation": "その古い橋は状態が悪い。"
  },
  {
    "serial": 88,
    "wordNo": "190",
    "word": "form",
    "answer": "用紙",
    "options": [
      "理由",
      "事実",
      "調査",
      "用紙"
    ],
    "example": "Please fill out this form before the interview.",
    "translation": "面接の前にこの用紙に記入してください。"
  },
  {
    "serial": 89,
    "wordNo": "192",
    "word": "structure",
    "answer": "構造",
    "options": [
      "細胞",
      "研究",
      "構造",
      "実験"
    ],
    "example": "The structure of this building is very strong.",
    "translation": "この建物の構造はとても頑丈だ。"
  },
  {
    "serial": 90,
    "wordNo": "193",
    "word": "completely",
    "answer": "完全に",
    "options": [
      "一人で",
      "さらに",
      "かなり",
      "完全に"
    ],
    "example": "My life is completely different now.",
    "translation": "私の生活は今では完全に違っている。"
  },
  {
    "serial": 91,
    "wordNo": "202",
    "word": "society",
    "answer": "社会",
    "options": [
      "役割",
      "文化",
      "歴史",
      "社会"
    ],
    "example": "Schools prepare young people for life in society.",
    "translation": "学校は若者を社会で生きる準備へと導く。"
  },
  {
    "serial": 92,
    "wordNo": "203",
    "word": "wide",
    "answer": "広い",
    "options": [
      "特有の",
      "西洋の",
      "特定の",
      "広い"
    ],
    "example": "The river is very wide here.",
    "translation": "このあたりではその川はとても幅が広い。"
  },
  {
    "serial": 93,
    "wordNo": "204",
    "word": "range",
    "answer": "範囲",
    "options": [
      "範囲",
      "不足",
      "量",
      "大多数"
    ],
    "example": "The prices range from 500 to 2,000 yen.",
    "translation": "値段の範囲は500円から2000円だ。"
  },
  {
    "serial": 94,
    "wordNo": "205",
    "word": "able",
    "answer": "〜できる",
    "options": [
      "〜できる",
      "効果的な",
      "できるようにする",
      "特定の"
    ],
    "example": "She was able to finish the report on time.",
    "translation": "彼女は時間どおりにその報告書を仕上げることができた。"
  },
  {
    "serial": 95,
    "wordNo": "206",
    "word": "enable",
    "answer": "できるようにする",
    "options": [
      "できるようにする",
      "〜できる",
      "供給する",
      "上げる"
    ],
    "example": "This app enables users to study anywhere.",
    "translation": "このアプリのおかげで利用者はどこでも勉強できる。"
  },
  {
    "serial": 96,
    "wordNo": "217",
    "word": "include",
    "answer": "含む",
    "options": [
      "引く",
      "含む",
      "狩る",
      "証明する"
    ],
    "example": "The price includes breakfast and dinner.",
    "translation": "その料金には朝食と夕食が含まれている。"
  },
  {
    "serial": 97,
    "wordNo": "220",
    "word": "according to",
    "answer": "〜によれば",
    "options": [
      "〜する間に",
      "〜によれば",
      "〜のような",
      "〜でない限り"
    ],
    "example": "According to the news, the train will be late.",
    "translation": "ニュースによれば、その電車は遅れるそうだ。"
  },
  {
    "serial": 98,
    "wordNo": "221",
    "word": "medical",
    "answer": "医学の",
    "options": [
      "特有の",
      "女性の",
      "医学の",
      "健康な"
    ],
    "example": "She wants to enter medical school.",
    "translation": "彼女は医学部に進学したいと思っている。"
  },
  {
    "serial": 99,
    "wordNo": "222",
    "word": "expert",
    "answer": "専門家",
    "options": [
      "歴史",
      "文化",
      "役割",
      "専門家"
    ],
    "example": "Ask an expert if you need advice.",
    "translation": "助言が必要なら専門家にたずねなさい。"
  },
  {
    "serial": 100,
    "wordNo": "224",
    "word": "normal",
    "answer": "普通の",
    "options": [
      "特定の",
      "特有の",
      "普通の",
      "効果的な"
    ],
    "example": "It was a normal morning until the phone rang.",
    "translation": "電話が鳴るまでは普通の朝だった。"
  }
];