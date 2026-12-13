// CHINACI lesson content.
// Word format: [pinyin, characters, English, example pinyin, example characters, example English]
// Add new words only at the END of a level's list so saved progress stays matched.

const LEVELS = [
  {
    id: 1, icon: "👋", title: "Hello & Basics", sub: "Greetings, I / you, yes / no",
    words: [
      ["nǐ", "你", "you", "Nǐ shì Mǎkè ma?", "你是马克吗？", "Are you Mark?"],
      ["wǒ", "我", "I, me", "Wǒ shì Mǎkè.", "我是马克。", "I am Mark."],
      ["tā", "他/她", "he, she", "Tā shì lǎoshī.", "他是老师。", "He is a teacher."],
      ["nǐ hǎo", "你好", "hello", "Nǐ hǎo, wǒ jiào Mǎkè.", "你好，我叫马克。", "Hello, I'm Mark."],
      ["nín", "您", "you (polite)", "Nín hǎo!", "您好！", "Hello! (polite)"],
      ["xièxie", "谢谢", "thank you", "Xièxie nǐ!", "谢谢你！", "Thank you!"],
      ["bú kèqi", "不客气", "you're welcome", "Xièxie! — Bú kèqi.", "谢谢！——不客气。", "Thanks! — You're welcome."],
      ["duìbuqǐ", "对不起", "sorry", "Duìbuqǐ, wǒ hěn máng.", "对不起，我很忙。", "Sorry, I'm busy."],
      ["méi guānxi", "没关系", "it's OK, no problem", "Duìbuqǐ! — Méi guānxi.", "对不起！——没关系。", "Sorry! — No problem."],
      ["zàijiàn", "再见", "goodbye", "Zàijiàn, Wáng xiānsheng!", "再见，王先生！", "Goodbye, Mr. Wang!"],
      ["shì", "是", "to be (am / is / are)", "Wǒ shì Yàměiníyà rén.", "我是亚美尼亚人。", "I am Armenian."],
      ["bù", "不", "not, no", "Wǒ bù máng.", "我不忙。", "I'm not busy."],
      ["hǎo", "好", "good, well", "Hěn hǎo!", "很好！", "Very good!"],
      ["hěn", "很", "very", "Wǒ hěn hǎo.", "我很好。", "I'm well."],
      ["ma", "吗", "(turns a sentence into a yes/no question)", "Nǐ hǎo ma?", "你好吗？", "How are you?"],
      ["jiào", "叫", "to be called", "Nǐ jiào shénme míngzi?", "你叫什么名字？", "What's your name?"],
      ["míngzi", "名字", "name", "Wǒ de míngzi shì Mǎkè.", "我的名字是马克。", "My name is Mark."],
      ["shénme", "什么", "what", "Zhè shì shénme?", "这是什么？", "What is this?"],
      ["wǒmen", "我们", "we, us", "Wǒmen hěn hǎo.", "我们很好。", "We are well."],
      ["nǐmen", "你们", "you (plural)", "Nǐmen hǎo!", "你们好！", "Hello everyone!"],
    ],
    grammar: [
      {
        title: "A shì B — “A is B”",
        pattern: "A + shì + B",
        explain: "Shì links two things, like “is / am / are” in English. Use it with nouns: “I am Mark”, “He is a teacher”. The verb never changes: wǒ shì, nǐ shì, tā shì.",
        examples: [
          ["Wǒ shì Mǎkè.", "我是马克。", "I am Mark."],
          ["Tā shì lǎoshī.", "他是老师。", "He is a teacher."],
          ["Nǐ shì Zhōngguó rén.", "你是中国人。", "You are Chinese."],
        ],
        builds: [
          { en: "I am Mark.", hz: "我是马克。", tiles: ["Wǒ", "shì", "Mǎkè"], extra: ["nǐ"] },
        ],
      },
      {
        title: "Questions with ma",
        pattern: "Sentence + ma?",
        explain: "To make a yes/no question, take a normal sentence and add ma at the end. No word order change at all.",
        examples: [
          ["Nǐ shì Mǎkè ma?", "你是马克吗？", "Are you Mark?"],
          ["Nǐ hǎo ma?", "你好吗？", "How are you?"],
          ["Tā shì lǎoshī ma?", "他是老师吗？", "Is he a teacher?"],
        ],
        builds: [
          { en: "Are you Mark?", hz: "你是马克吗？", tiles: ["Nǐ", "shì", "Mǎkè", "ma"], extra: ["wǒ"] },
        ],
      },
      {
        title: "hěn + adjective",
        pattern: "Person + hěn + adjective",
        explain: "To say “I am good” you do NOT use shì. You say Wǒ hěn hǎo. Hěn literally means “very”, but here it is mostly just the glue between a person and a describing word.",
        examples: [
          ["Wǒ hěn hǎo.", "我很好。", "I'm well."],
          ["Tā hěn máng.", "他很忙。", "He is busy."],
          ["Wǒmen hěn hǎo.", "我们很好。", "We are well."],
        ],
        builds: [
          { en: "I am well.", hz: "我很好。", tiles: ["Wǒ", "hěn", "hǎo"], extra: ["shì"] },
        ],
      },
      {
        title: "bù — “not”",
        pattern: "Person + bù + verb / adjective",
        explain: "Put bù right before the word you want to make negative. Tip: before a 4th-tone word (like shì), bù changes to bú — so “I am not” is Wǒ bú shì.",
        examples: [
          ["Wǒ bù máng.", "我不忙。", "I'm not busy."],
          ["Wǒ bú shì lǎoshī.", "我不是老师。", "I'm not a teacher."],
          ["Tā bú shì Zhōngguó rén.", "他不是中国人。", "He isn't Chinese."],
        ],
        builds: [
          { en: "I am not a teacher.", hz: "我不是老师。", tiles: ["Wǒ", "bú", "shì", "lǎoshī"], extra: ["ma"] },
        ],
      },
    ],
  },

  {
    id: 2, icon: "🔢", title: "Numbers & Money", sub: "Count, prices, how much?",
    words: [
      ["yī", "一", "one", "Yī, èr, sān!", "一、二、三！", "One, two, three!"],
      ["èr", "二", "two (when counting)", "Jīntiān èr hào.", "今天二号。", "Today is the 2nd."],
      ["sān", "三", "three", "Sān kuài qián.", "三块钱。", "Three yuan."],
      ["sì", "四", "four", "Sì ge rén.", "四个人。", "Four people."],
      ["wǔ", "五", "five", "Wǔ kuài.", "五块。", "Five yuan."],
      ["liù", "六", "six", "Liù diǎn.", "六点。", "Six o'clock."],
      ["qī", "七", "seven", "Qī tiān.", "七天。", "Seven days."],
      ["bā", "八", "eight", "Bā bǎi kuài.", "八百块。", "800 yuan."],
      ["jiǔ", "九", "nine", "Jiǔ qiān kuài.", "九千块。", "9,000 yuan."],
      ["shí", "十", "ten", "Shí kuài qián.", "十块钱。", "Ten yuan."],
      ["bǎi", "百", "hundred", "Sān bǎi kuài.", "三百块。", "300 yuan."],
      ["qiān", "千", "thousand", "Wǔ qiān kuài.", "五千块。", "5,000 yuan."],
      ["wàn", "万", "ten thousand", "Liǎng wàn kuài.", "两万块。", "20,000 yuan."],
      ["liǎng", "两", "two (of something)", "Liǎng ge rén.", "两个人。", "Two people."],
      ["ge", "个", "(general counting word for people & things)", "Wǒ yào liǎng ge.", "我要两个。", "I want two."],
      ["qián", "钱", "money", "Duōshao qián?", "多少钱？", "How much (money)?"],
      ["kuài", "块", "yuan (spoken money unit)", "Shí kuài qián.", "十块钱。", "Ten yuan."],
      ["duōshao", "多少", "how much, how many", "Zhè ge duōshao qián?", "这个多少钱？", "How much is this?"],
      ["jǐ", "几", "how many (small numbers)", "Nǐ yào jǐ ge?", "你要几个？", "How many do you want?"],
      ["zhè", "这", "this", "Zhè shì shénme?", "这是什么？", "What is this?"],
      ["nà", "那", "that", "Nà shì wǒ de.", "那是我的。", "That is mine."],
    ],
    grammar: [
      {
        title: "Building big numbers",
        pattern: "11 = shí yī · 20 = èr shí · 35 = sān shí wǔ",
        explain: "Chinese numbers are pure logic. 11 is “ten-one”, 20 is “two-ten”, 35 is “three-ten-five”. Then: 100 = yì bǎi, 1,000 = yì qiān, 10,000 = yí wàn (Chinese counts big amounts in ten-thousands).",
        examples: [
          ["shí èr", "十二", "12"],
          ["sì shí", "四十", "40"],
          ["jiǔ shí jiǔ", "九十九", "99"],
        ],
        builds: [
          { en: "25", hz: "二十五", tiles: ["èr", "shí", "wǔ"], extra: ["bǎi"] },
        ],
      },
      {
        title: "Counting words (ge)",
        pattern: "Number + ge + thing",
        explain: "In Chinese you can't say “two people” directly. You need a small counting word in between: liǎng ge rén. Ge is the all-purpose one. Also: when counting things, “two” is liǎng, not èr.",
        examples: [
          ["liǎng ge rén", "两个人", "two people"],
          ["sān ge kèhù", "三个客户", "three clients"],
          ["Nǐ yào jǐ ge?", "你要几个？", "How many do you want?"],
        ],
        builds: [
          { en: "two people", hz: "两个人", tiles: ["liǎng", "ge", "rén"], extra: ["èr"] },
        ],
      },
      {
        title: "Asking the price",
        pattern: "Thing + duōshao qián?",
        explain: "Point at something and say Zhè ge duōshao qián? — “This one, how much money?”. The answer is a number + kuài: Shí kuài = 10 yuan.",
        examples: [
          ["Zhè ge duōshao qián?", "这个多少钱？", "How much is this?"],
          ["Nà ge duōshao qián?", "那个多少钱？", "How much is that?"],
          ["Wǔ shí kuài.", "五十块。", "50 yuan."],
        ],
        builds: [
          { en: "How much is this?", hz: "这个多少钱？", tiles: ["Zhè", "ge", "duōshao", "qián"], extra: ["jǐ"] },
        ],
      },
    ],
  },

  {
    id: 3, icon: "💼", title: "People & Work", sub: "Company, clients, where are you?",
    words: [
      ["rén", "人", "person", "Tā shì hǎo rén.", "他是好人。", "He is a good person."],
      ["péngyou", "朋友", "friend", "Tā shì wǒ de péngyou.", "她是我的朋友。", "She is my friend."],
      ["lǎoshī", "老师", "teacher", "Wáng lǎoshī hǎo!", "王老师好！", "Hello, teacher Wang!"],
      ["xiānsheng", "先生", "Mr., sir", "Lǐ xiānsheng, nín hǎo!", "李先生，您好！", "Hello, Mr. Li!"],
      ["nǚshì", "女士", "Ms., madam", "Zhāng nǚshì shì jīnglǐ.", "张女士是经理。", "Ms. Zhang is the manager."],
      ["gōngsī", "公司", "company", "Nǐ de gōngsī hěn hǎo.", "你的公司很好。", "Your company is very good."],
      ["gōngzuò", "工作", "work, to work", "Nǐ zài nǎlǐ gōngzuò?", "你在哪里工作？", "Where do you work?"],
      ["jīnglǐ", "经理", "manager", "Tā shì wǒmen de jīnglǐ.", "他是我们的经理。", "He is our manager."],
      ["kèhù", "客户", "client, customer", "Tā shì wǒ de kèhù.", "他是我的客户。", "He is my client."],
      ["tóngshì", "同事", "colleague", "Zhè shì wǒ de tóngshì.", "这是我的同事。", "This is my colleague."],
      ["Zhōngguó", "中国", "China", "Tā shì Zhōngguó rén.", "他是中国人。", "He is Chinese."],
      ["Yàměiníyà", "亚美尼亚", "Armenia", "Wǒ de gōngsī zài Yàměiníyà.", "我的公司在亚美尼亚。", "My company is in Armenia."],
      ["de", "的", "'s (shows who owns something)", "Wǒ de míngzi shì Mǎkè.", "我的名字是马克。", "My name is Mark."],
      ["zài", "在", "to be at / in (a place)", "Jīnglǐ zài gōngsī.", "经理在公司。", "The manager is at the company."],
      ["nǎlǐ", "哪里", "where", "Nǐ zài nǎlǐ?", "你在哪里？", "Where are you?"],
      ["lái", "来", "to come", "Tā lái wǒ de gōngsī.", "他来我的公司。", "He comes to my company."],
      ["yǒu", "有", "to have", "Nǐ yǒu míngpiàn ma?", "你有名片吗？", "Do you have a business card?"],
      ["méiyǒu", "没有", "to not have", "Wǒ méiyǒu qián.", "我没有钱。", "I have no money."],
      ["míngpiàn", "名片", "business card", "Zhè shì wǒ de míngpiàn.", "这是我的名片。", "This is my business card."],
    ],
    grammar: [
      {
        title: "de — “'s” (owning)",
        pattern: "Owner + de + thing",
        explain: "De works like “'s” in English: Mǎkè de gōngsī = Mark's company. With pronouns it makes “my / your / his”: wǒ de = my, nǐ de = your.",
        examples: [
          ["wǒ de gōngsī", "我的公司", "my company"],
          ["Mǎkè de kèhù", "马克的客户", "Mark's client"],
          ["Tā shì wǒ de tóngshì.", "他是我的同事。", "He is my colleague."],
        ],
        builds: [
          { en: "Mark's company", hz: "马克的公司", tiles: ["Mǎkè", "de", "gōngsī"], extra: ["shì"] },
        ],
      },
      {
        title: "zài — being at a place",
        pattern: "Person + zài + place",
        explain: "Zài means “is at / is in”. To ask “where?”, just put nǎlǐ where the place would be — Chinese question words stay in the answer's spot, no flipping like in English.",
        examples: [
          ["Wǒ zài gōngsī.", "我在公司。", "I'm at the company."],
          ["Nǐ zài nǎlǐ?", "你在哪里？", "Where are you?"],
          ["Jīnglǐ zài Zhōngguó.", "经理在中国。", "The manager is in China."],
        ],
        builds: [
          { en: "Where is the manager?", hz: "经理在哪里？", tiles: ["Jīnglǐ", "zài", "nǎlǐ"], extra: ["shì"] },
        ],
      },
      {
        title: "yǒu / méiyǒu — have / don't have",
        pattern: "Person + yǒu / méiyǒu + thing",
        explain: "Yǒu = have. The “not have” form is always méiyǒu — never bù yǒu. This is one of the few exceptions to the bù rule.",
        examples: [
          ["Wǒ yǒu míngpiàn.", "我有名片。", "I have a business card."],
          ["Wǒ méiyǒu míngpiàn.", "我没有名片。", "I don't have a business card."],
          ["Nǐ yǒu kèhù ma?", "你有客户吗？", "Do you have clients?"],
        ],
        builds: [
          { en: "I don't have a business card.", hz: "我没有名片。", tiles: ["Wǒ", "méiyǒu", "míngpiàn"], extra: ["bù"] },
        ],
      },
    ],
  },

  {
    id: 4, icon: "🕒", title: "Time & Dates", sub: "Today, tomorrow, meetings",
    words: [
      ["jīntiān", "今天", "today", "Jīntiān wǒ hěn máng.", "今天我很忙。", "I'm busy today."],
      ["míngtiān", "明天", "tomorrow", "Míngtiān jiàn!", "明天见！", "See you tomorrow!"],
      ["zuótiān", "昨天", "yesterday", "Zuótiān shì xīngqī yī.", "昨天是星期一。", "Yesterday was Monday."],
      ["xiànzài", "现在", "now", "Xiànzài jǐ diǎn?", "现在几点？", "What time is it now?"],
      ["diǎn", "点", "o'clock", "Xiàwǔ sān diǎn kāihuì.", "下午三点开会。", "Meeting at 3 pm."],
      ["fēnzhōng", "分钟", "minute(s)", "Kāihuì sān shí fēnzhōng.", "开会三十分钟。", "The meeting is 30 minutes."],
      ["bàn", "半", "half", "Xiànzài liǎng diǎn bàn.", "现在两点半。", "It's 2:30 now."],
      ["xīngqī", "星期", "week", "Xīngqī wǔ wǒ hěn máng.", "星期五我很忙。", "On Friday I'm busy."],
      ["yuè", "月", "month", "Xiànzài shì shí'èr yuè.", "现在是十二月。", "It's December now."],
      ["hào", "号", "day of the month (date)", "Jīntiān shí wǔ hào.", "今天十五号。", "Today is the 15th."],
      ["nián", "年", "year", "Yì nián yǒu shí'èr ge yuè.", "一年有十二个月。", "A year has 12 months."],
      ["shàngwǔ", "上午", "morning", "Shàngwǔ jiǔ diǎn kāihuì.", "上午九点开会。", "Meeting at 9 am."],
      ["xiàwǔ", "下午", "afternoon", "Xiàwǔ nǐ máng ma?", "下午你忙吗？", "Are you busy this afternoon?"],
      ["wǎnshang", "晚上", "evening", "Wǎnshang hǎo!", "晚上好！", "Good evening!"],
      ["shíhou", "时候", "time (when)", "Nǐ shénme shíhou lái?", "你什么时候来？", "When are you coming?"],
      ["kāihuì", "开会", "to have a meeting", "Wǒmen míngtiān kāihuì.", "我们明天开会。", "We have a meeting tomorrow."],
      ["máng", "忙", "busy", "Nǐ máng ma?", "你忙吗？", "Are you busy?"],
    ],
    grammar: [
      {
        title: "Time comes first",
        pattern: "Person + time + action  (or time + person + action)",
        explain: "In English time goes at the end (“I have a meeting tomorrow”). In Chinese it goes BEFORE the action: Wǒ míngtiān kāihuì. Never put it at the end.",
        examples: [
          ["Wǒ míngtiān kāihuì.", "我明天开会。", "I have a meeting tomorrow."],
          ["Jīntiān wǒ hěn máng.", "今天我很忙。", "I'm busy today."],
          ["Tā xiàwǔ lái.", "他下午来。", "He comes in the afternoon."],
        ],
        builds: [
          { en: "I'm busy today.", hz: "我今天很忙。", tiles: ["Wǒ", "jīntiān", "hěn", "máng"], extra: ["shì"] },
        ],
      },
      {
        title: "Telling the time",
        pattern: "Number + diǎn (+ bàn)",
        explain: "3:00 = sān diǎn. 3:30 = sān diǎn bàn (bàn = half). Careful: 2 o'clock is liǎng diǎn, not èr diǎn. Morning / afternoon go first: xiàwǔ sān diǎn = 3 pm.",
        examples: [
          ["sān diǎn", "三点", "3:00"],
          ["liǎng diǎn bàn", "两点半", "2:30"],
          ["Xiànzài jǐ diǎn?", "现在几点？", "What time is it?"],
        ],
        builds: [
          { en: "It's 9:30 now.", hz: "现在九点半。", tiles: ["Xiànzài", "jiǔ", "diǎn", "bàn"], extra: ["hào"] },
        ],
      },
      {
        title: "Days and dates",
        pattern: "xīngqī + 1…6 · Month + yuè + day + hào",
        explain: "Weekdays are numbered: xīngqī yī = Monday … xīngqī liù = Saturday, Sunday = xīngqī tiān. Dates go big → small: month first, then day. December 15 = shí'èr yuè shí wǔ hào.",
        examples: [
          ["xīngqī yī", "星期一", "Monday"],
          ["xīngqī wǔ", "星期五", "Friday"],
          ["shí'èr yuè shí wǔ hào", "十二月十五号", "December 15"],
        ],
        builds: [
          { en: "December 15", hz: "十二月十五号", tiles: ["shí'èr", "yuè", "shí wǔ", "hào"], extra: ["nián"] },
        ],
      },
    ],
  },

  {
    id: 5, icon: "🍜", title: "Food & Drink", sub: "Restaurants, ordering, the bill",
    words: [
      ["chī", "吃", "to eat", "Nǐ chī shénme?", "你吃什么？", "What will you eat?"],
      ["hē", "喝", "to drink", "Nǐ hē shénme?", "你喝什么？", "What will you drink?"],
      ["shuǐ", "水", "water", "Wǒ yào yì bēi shuǐ.", "我要一杯水。", "I'd like a glass of water."],
      ["chá", "茶", "tea", "Wǒ xiǎng hē chá.", "我想喝茶。", "I'd like to drink tea."],
      ["kāfēi", "咖啡", "coffee", "Nǐ yào kāfēi ma?", "你要咖啡吗？", "Do you want coffee?"],
      ["fàn", "饭", "meal, food", "Wǒ qǐng nǐ chī fàn.", "我请你吃饭。", "Let me treat you to a meal."],
      ["cài", "菜", "dish (of food)", "Zhè ge cài hěn hǎochī.", "这个菜很好吃。", "This dish is tasty."],
      ["mǐfàn", "米饭", "rice", "Wǒ yào mǐfàn.", "我要米饭。", "I'd like rice."],
      ["píjiǔ", "啤酒", "beer", "Liǎng bēi píjiǔ!", "两杯啤酒！", "Two beers!"],
      ["fànguǎn", "饭馆", "restaurant", "Zhè ge fànguǎn hěn hǎo.", "这个饭馆很好。", "This restaurant is good."],
      ["yào", "要", "to want, would like", "Wǒ yào zhè ge.", "我要这个。", "I'd like this one."],
      ["xiǎng", "想", "would like to", "Wǒ xiǎng chī Zhōngguó cài.", "我想吃中国菜。", "I'd like to eat Chinese food."],
      ["hǎochī", "好吃", "tasty", "Hěn hǎochī!", "很好吃！", "Very tasty!"],
      ["mǎidān", "买单", "the bill, please", "Fúwùyuán, mǎidān!", "服务员，买单！", "Waiter, the bill please!"],
      ["fúwùyuán", "服务员", "waiter, staff", "Fúwùyuán, wǒ yào shuǐ.", "服务员，我要水。", "Waiter, I'd like water."],
      ["qǐng", "请", "please; to treat (pay for someone)", "Qǐng hē chá.", "请喝茶。", "Please have some tea."],
      ["bēi", "杯", "cup, glass (counting word)", "Yì bēi kāfēi.", "一杯咖啡。", "One cup of coffee."],
      ["là", "辣", "spicy", "Zhè ge cài là ma?", "这个菜辣吗？", "Is this dish spicy?"],
      ["xǐhuan", "喜欢", "to like", "Wǒ xǐhuan kāfēi.", "我喜欢咖啡。", "I like coffee."],
    ],
    grammar: [
      {
        title: "yào / xiǎng — want / would like",
        pattern: "Person + yào + thing · Person + xiǎng + action",
        explain: "Yào = want (direct, fine in shops and restaurants). Xiǎng = would like to (softer, more polite). Wǒ yào kāfēi = I want coffee. Wǒ xiǎng hē chá = I'd like to drink tea.",
        examples: [
          ["Wǒ yào kāfēi.", "我要咖啡。", "I want coffee."],
          ["Wǒ xiǎng hē chá.", "我想喝茶。", "I'd like to drink tea."],
          ["Nǐ xiǎng chī shénme?", "你想吃什么？", "What would you like to eat?"],
        ],
        builds: [
          { en: "I'd like to drink coffee.", hz: "我想喝咖啡。", tiles: ["Wǒ", "xiǎng", "hē", "kāfēi"], extra: ["chī"] },
        ],
      },
      {
        title: "Ordering drinks with bēi",
        pattern: "Number + bēi + drink",
        explain: "Bēi is the counting word for cups and glasses — it replaces ge. Two coffees = liǎng bēi kāfēi.",
        examples: [
          ["yì bēi shuǐ", "一杯水", "a glass of water"],
          ["liǎng bēi kāfēi", "两杯咖啡", "two coffees"],
          ["sān bēi píjiǔ", "三杯啤酒", "three beers"],
        ],
        builds: [
          { en: "three cups of tea", hz: "三杯茶", tiles: ["sān", "bēi", "chá"], extra: ["ge"] },
        ],
      },
      {
        title: "Question words stay in place",
        pattern: "Nǐ hē shénme? → Wǒ hē chá.",
        explain: "To ask a question, put the question word (shénme, nǎlǐ, jǐ…) exactly where the answer will go. “You drink what?” → “I drink tea.” No word flipping.",
        examples: [
          ["Nǐ hē shénme?", "你喝什么？", "What do you drink?"],
          ["Wǒ hē chá.", "我喝茶。", "I drink tea."],
          ["Nǐ yào jǐ bēi?", "你要几杯？", "How many cups do you want?"],
        ],
        builds: [
          { en: "What would you like to eat?", hz: "你想吃什么？", tiles: ["Nǐ", "xiǎng", "chī", "shénme"], extra: ["ma"] },
        ],
      },
    ],
  },

  {
    id: 6, icon: "📦", title: "Trade Basics", sub: "Prices, orders, samples, shipping",
    words: [
      ["mǎi", "买", "to buy", "Wǒmen xiǎng mǎi zhè ge chǎnpǐn.", "我们想买这个产品。", "We'd like to buy this product."],
      ["mài", "卖", "to sell", "Nǐmen mài kāfēi ma?", "你们卖咖啡吗？", "Do you sell coffee?"],
      ["dìngdān", "订单", "order (purchase order)", "Zhè shì wǒmen de dìngdān.", "这是我们的订单。", "This is our order."],
      ["jiàgé", "价格", "price", "Jiàgé tài guì le.", "价格太贵了。", "The price is too high."],
      ["chǎnpǐn", "产品", "product", "Nǐmen de chǎnpǐn hěn hǎo.", "你们的产品很好。", "Your products are very good."],
      ["yàngpǐn", "样品", "sample", "Kěyǐ gěi wǒ yàngpǐn ma?", "可以给我样品吗？", "Can you give me a sample?"],
      ["shùliàng", "数量", "quantity", "Shùliàng shì duōshao?", "数量是多少？", "What's the quantity?"],
      ["fāhuò", "发货", "to ship goods", "Nǐmen shénme shíhou fāhuò?", "你们什么时候发货？", "When will you ship?"],
      ["hétong", "合同", "contract", "Hétong zài nǎlǐ?", "合同在哪里？", "Where is the contract?"],
      ["fùkuǎn", "付款", "to pay, payment", "Wǒmen míngtiān fùkuǎn.", "我们明天付款。", "We'll pay tomorrow."],
      ["guì", "贵", "expensive", "Zhè ge hěn guì.", "这个很贵。", "This is expensive."],
      ["piányi", "便宜", "cheap", "Kěyǐ piányi yìdiǎn ma?", "可以便宜一点吗？", "Can it be a bit cheaper?"],
      ["zhékòu", "折扣", "discount", "Yǒu zhékòu ma?", "有折扣吗？", "Is there a discount?"],
      ["gōngchǎng", "工厂", "factory", "Nǐmen de gōngchǎng zài nǎlǐ?", "你们的工厂在哪里？", "Where is your factory?"],
      ["huò", "货", "goods", "Huò zài gōngchǎng.", "货在工厂。", "The goods are at the factory."],
      ["kěyǐ", "可以", "can, may", "Jīntiān kěyǐ fāhuò ma?", "今天可以发货吗？", "Can you ship today?"],
      ["tài", "太", "too (much)", "Tài guì le!", "太贵了！", "Too expensive!"],
      ["yìdiǎn", "一点", "a little, a bit", "Piányi yìdiǎn, hǎo ma?", "便宜一点，好吗？", "A bit cheaper, OK?"],
      ["gěi", "给", "to give", "Qǐng gěi wǒ hétong.", "请给我合同。", "Please give me the contract."],
    ],
    grammar: [
      {
        title: "tài … le — “too …”",
        pattern: "tài + adjective + le",
        explain: "Wrap a describing word with tài … le to say “too much”: Tài guì le! = Too expensive! Your most useful bargaining phrase.",
        examples: [
          ["Tài guì le!", "太贵了！", "Too expensive!"],
          ["Tài hǎo le!", "太好了！", "Great! (too good!)"],
          ["Jiàgé tài guì le.", "价格太贵了。", "The price is too high."],
        ],
        builds: [
          { en: "Too expensive!", hz: "太贵了！", tiles: ["Tài", "guì", "le"], extra: ["hěn"] },
        ],
      },
      {
        title: "kěyǐ — “can / may”",
        pattern: "(Person) + kěyǐ + action + ma?",
        explain: "Kěyǐ asks for permission or possibility. Put it before the action, add ma for a polite request: Kěyǐ gěi wǒ yàngpǐn ma? = Could you give me a sample?",
        examples: [
          ["Kěyǐ gěi wǒ yàngpǐn ma?", "可以给我样品吗？", "Could you give me a sample?"],
          ["Jīntiān kěyǐ fāhuò ma?", "今天可以发货吗？", "Can you ship today?"],
          ["Kěyǐ!", "可以！", "Yes, you can!"],
        ],
        builds: [
          { en: "Could you give me a sample?", hz: "可以给我样品吗？", tiles: ["Kěyǐ", "gěi", "wǒ", "yàngpǐn", "ma"], extra: ["yǒu"] },
        ],
      },
      {
        title: "adjective + yìdiǎn — “a bit more …”",
        pattern: "adjective + yìdiǎn",
        explain: "Put yìdiǎn after a describing word to mean “a bit more”: piányi yìdiǎn = a bit cheaper. Add hǎo ma? (“OK?”) to make it a friendly ask.",
        examples: [
          ["piányi yìdiǎn", "便宜一点", "a bit cheaper"],
          ["Piányi yìdiǎn, hǎo ma?", "便宜一点，好吗？", "A bit cheaper, OK?"],
          ["Kuài yìdiǎn!", "快一点！", "A bit faster!"],
        ],
        builds: [
          { en: "A bit cheaper, OK?", hz: "便宜一点，好吗？", tiles: ["Piányi", "yìdiǎn", "hǎo", "ma"], extra: ["tài"] },
        ],
      },
    ],
  },

  {
    id: 7, icon: "✈️", title: "Travel", sub: "Airport, taxi, hotel, directions",
    words: [
      ["qù", "去", "to go", "Wǒ qù jīchǎng.", "我去机场。", "I'm going to the airport."],
      ["fēijī", "飞机", "airplane", "Wǒ zuò fēijī qù Zhōngguó.", "我坐飞机去中国。", "I'm flying to China."],
      ["jīchǎng", "机场", "airport", "Jīchǎng yuǎn ma?", "机场远吗？", "Is the airport far?"],
      ["chūzūchē", "出租车", "taxi", "Wǒ zuò chūzūchē qù jiǔdiàn.", "我坐出租车去酒店。", "I take a taxi to the hotel."],
      ["jiǔdiàn", "酒店", "hotel", "Zhè ge jiǔdiàn hěn hǎo.", "这个酒店很好。", "This hotel is very good."],
      ["fángjiān", "房间", "room", "Fángjiān duōshao qián?", "房间多少钱？", "How much is the room?"],
      ["zuò", "坐", "to sit; to ride (transport)", "Qǐng zuò!", "请坐！", "Please sit down!"],
      ["zhèlǐ", "这里", "here", "Wǒ zài zhèlǐ.", "我在这里。", "I'm here."],
      ["nàlǐ", "那里", "there", "Xǐshǒujiān zài nàlǐ.", "洗手间在那里。", "The restroom is over there."],
      ["yuǎn", "远", "far", "Gōngchǎng hěn yuǎn.", "工厂很远。", "The factory is far."],
      ["jìn", "近", "near, close", "Jiǔdiàn hěn jìn.", "酒店很近。", "The hotel is close."],
      ["dìtiě", "地铁", "subway, metro", "Wǒ zuò dìtiě qù gōngsī.", "我坐地铁去公司。", "I take the metro to the office."],
      ["zǒu", "走", "to walk; to leave", "Wǒ zǒu le, zàijiàn!", "我走了，再见！", "I'm off, bye!"],
      ["huí", "回", "to return, go back", "Wǒ míngtiān huí Yàměiníyà.", "我明天回亚美尼亚。", "Tomorrow I go back to Armenia."],
      ["zhàn", "站", "station, stop", "Dìtiě zhàn hěn jìn.", "地铁站很近。", "The metro station is close."],
      ["yínháng", "银行", "bank", "Wǒ qù yínháng fùkuǎn.", "我去银行付款。", "I'm going to the bank to pay."],
      ["xǐshǒujiān", "洗手间", "restroom, toilet", "Xǐshǒujiān zài nǎlǐ?", "洗手间在哪里？", "Where is the restroom?"],
      ["dào", "到", "to arrive", "Wǒmen dào le.", "我们到了。", "We've arrived."],
    ],
    grammar: [
      {
        title: "qù + place — “go to …”",
        pattern: "Person + qù + place",
        explain: "Qù already means “go to”, so you don't need a separate word for “to”. Wǒ qù jīchǎng = I go to the airport.",
        examples: [
          ["Wǒ qù jīchǎng.", "我去机场。", "I'm going to the airport."],
          ["Nǐ qù nǎlǐ?", "你去哪里？", "Where are you going?"],
          ["Wǒmen qù fànguǎn.", "我们去饭馆。", "We're going to a restaurant."],
        ],
        builds: [
          { en: "I'm going to the hotel.", hz: "我去酒店。", tiles: ["Wǒ", "qù", "jiǔdiàn"], extra: ["zài"] },
        ],
      },
      {
        title: "zuò + transport + qù + place",
        pattern: "Person + zuò + vehicle + qù + place",
        explain: "First say HOW you travel, then WHERE: “I ride taxi go airport”. Wǒ zuò chūzūchē qù jīchǎng.",
        examples: [
          ["Wǒ zuò chūzūchē qù jīchǎng.", "我坐出租车去机场。", "I take a taxi to the airport."],
          ["Wǒ zuò fēijī qù Zhōngguó.", "我坐飞机去中国。", "I fly to China."],
          ["Tā zuò dìtiě qù gōngsī.", "他坐地铁去公司。", "He takes the metro to work."],
        ],
        builds: [
          { en: "I take a taxi to the airport.", hz: "我坐出租车去机场。", tiles: ["Wǒ", "zuò", "chūzūchē", "qù", "jīchǎng"], extra: ["zài"] },
        ],
      },
      {
        title: "le — something has happened",
        pattern: "Sentence + le",
        explain: "Put le at the end to show something has happened or changed: Wǒmen dào le = We've arrived. Wǒ zǒu le = I'm off (now).",
        examples: [
          ["Wǒmen dào le.", "我们到了。", "We've arrived."],
          ["Wǒ zǒu le.", "我走了。", "I'm leaving now."],
          ["Huò dào le.", "货到了。", "The goods have arrived."],
        ],
        builds: [
          { en: "We've arrived.", hz: "我们到了。", tiles: ["Wǒmen", "dào", "le"], extra: ["ma"] },
        ],
      },
    ],
  },
];
