LEVELS.push(
  {
    id: 8, icon: "🏠", title: "Family & Home", sub: "Family members, home, age, married",
    words: [
      ["jiā", "家", "home, family", "Wǒ de jiā zài Yàměiníyà.", "我的家在亚美尼亚。", "My home is in Armenia."],
      ["bàba", "爸爸", "dad", "Wǒ bàba shì lǎoshī.", "我爸爸是老师。", "My dad is a teacher."],
      ["māma", "妈妈", "mom", "Wǒ māma hěn hǎo.", "我妈妈很好。", "My mom is well."],
      ["érzi", "儿子", "son", "Wǒ yǒu yí ge érzi.", "我有一个儿子。", "I have a son."],
      ["nǚ'ér", "女儿", "daughter", "Tā de nǚ'ér hěn máng.", "她的女儿很忙。", "Her daughter is busy."],
      ["háizi", "孩子", "child, children", "Nǐ yǒu háizi ma?", "你有孩子吗？", "Do you have children?"],
      ["tàitai", "太太", "wife, Mrs.", "Zhè shì wǒ tàitai.", "这是我太太。", "This is my wife."],
      ["zhàngfu", "丈夫", "husband", "Tā zhàngfu shì jīnglǐ.", "她丈夫是经理。", "Her husband is a manager."],
      ["gēge", "哥哥", "older brother", "Wǒ gēge zài Zhōngguó gōngzuò.", "我哥哥在中国工作。", "My older brother works in China."],
      ["jiějie", "姐姐", "older sister", "Wǒ jiějie yǒu liǎng ge háizi.", "我姐姐有两个孩子。", "My older sister has two children."],
      ["dìdi", "弟弟", "younger brother", "Wǒ dìdi hěn xǐhuan kāfēi.", "我弟弟很喜欢咖啡。", "My younger brother really likes coffee."],
      ["mèimei", "妹妹", "younger sister", "Nǐ mèimei jǐ suì?", "你妹妹几岁？", "How old is your younger sister?"],
      ["zhù", "住", "to live (somewhere), to stay", "Nǐ zhù zài nǎlǐ?", "你住在哪里？", "Where do you live?"],
      ["suì", "岁", "years old", "Wǒ érzi wǔ suì.", "我儿子五岁。", "My son is five."],
      ["duō dà", "多大", "how old (for adults)", "Nǐ háizi duō dà?", "你孩子多大？", "How old is your child?"],
      ["jiéhūn", "结婚", "to marry, married", "Nǐ jiéhūn le ma?", "你结婚了吗？", "Are you married?"],
      ["yìqǐ", "一起", "together", "Wǒmen yìqǐ chī fàn.", "我们一起吃饭。", "We eat together."],
      ["jiārén", "家人", "family members", "Wǒ de jiārén dōu hěn hǎo.", "我的家人都很好。", "My family are all well."],
      ["fángzi", "房子", "house", "Tā de fángzi hěn guì.", "他的房子很贵。", "His house is expensive."],
    ],
    grammar: [
      {
        title: "yě — “also / too”",
        pattern: "Person + yě + verb",
        explain: "Yě means “also / too”. It always goes right BEFORE the verb — never at the end of the sentence like English “too”.",
        examples: [
          ["Wǒ yě shì Yàměiníyà rén.", "我也是亚美尼亚人。", "I'm Armenian too."],
          ["Tā yě yǒu háizi.", "她也有孩子。", "She has children too."],
          ["Wǒ yě hěn máng.", "我也很忙。", "I'm busy too."],
        ],
        builds: [
          { en: "I'm busy too.", hz: "我也很忙。", tiles: ["Wǒ", "yě", "hěn", "máng"], extra: ["dōu"] },
        ],
      },
      {
        title: "dōu — “all / both”",
        pattern: "Group + dōu + verb",
        explain: "Dōu means “all” or “both”. Like yě, it goes right before the verb: “We all are busy” → Wǒmen dōu hěn máng. If you need both words, yě comes first: yě dōu.",
        examples: [
          ["Wǒmen dōu hěn máng.", "我们都很忙。", "We are all busy."],
          ["Wǒ de jiārén dōu zài Yàměiníyà.", "我的家人都在亚美尼亚。", "My family are all in Armenia."],
          ["Tāmen dōu shì wǒ de kèhù.", "他们都是我的客户。", "They are all my clients."],
        ],
        builds: [
          { en: "We are all busy.", hz: "我们都很忙。", tiles: ["Wǒmen", "dōu", "hěn", "máng"], extra: ["yě"] },
        ],
      },
      {
        title: "ne — “and you?”",
        pattern: "…, nǐ ne?",
        explain: "Put ne after a person or thing to ask “what about …?”. After you answer a question, bounce it back with nǐ ne? — just like “and you?”.",
        examples: [
          ["Wǒ hěn hǎo, nǐ ne?", "我很好，你呢？", "I'm fine, and you?"],
          ["Wǒ yǒu yí ge érzi, nǐ ne?", "我有一个儿子，你呢？", "I have a son, and you?"],
          ["Wǒ hē kāfēi, nǐ ne?", "我喝咖啡，你呢？", "I'm having coffee, what about you?"],
        ],
        builds: [
          { en: "I'm fine, and you?", hz: "我很好，你呢？", tiles: ["Wǒ", "hěn", "hǎo", "nǐ", "ne"], extra: ["ma"] },
        ],
      },
    ],
  },

  {
    id: 9, icon: "🛍️", title: "Shopping & Payments", sub: "Shops, clothes, cash, card, Alipay",
    words: [
      ["shāngdiàn", "商店", "shop, store", "Shāngdiàn zài nǎlǐ?", "商店在哪里？", "Where is the shop?"],
      ["dōngxi", "东西", "thing(s), stuff", "Wǒ xiǎng mǎi dōngxi.", "我想买东西。", "I'd like to do some shopping."],
      ["yīfu", "衣服", "clothes", "Zhè jiàn yīfu duōshao qián?", "这件衣服多少钱？", "How much is this piece of clothing?"],
      ["dà", "大", "big", "Zhè ge tài dà le.", "这个太大了。", "This one is too big."],
      ["xiǎo", "小", "small", "Yǒu xiǎo de ma?", "有小的吗？", "Do you have a small one?"],
      ["shì", "试", "to try (on)", "Wǒ kěyǐ shì yíxià ma?", "我可以试一下吗？", "Can I try it on?"],
      ["xiànjīn", "现金", "cash", "Wǒ méiyǒu xiànjīn.", "我没有现金。", "I don't have cash."],
      ["kǎ", "卡", "card", "Zhè shì wǒ de yínháng kǎ.", "这是我的银行卡。", "This is my bank card."],
      ["shuā kǎ", "刷卡", "to pay by card", "Kěyǐ shuā kǎ ma?", "可以刷卡吗？", "Can I pay by card?"],
      ["sǎo mǎ", "扫码", "to scan the QR code", "Qǐng sǎo mǎ.", "请扫码。", "Please scan the QR code."],
      ["Zhīfùbǎo", "支付宝", "Alipay (phone payment app)", "Nǐ yǒu Zhīfùbǎo ma?", "你有支付宝吗？", "Do you have Alipay?"],
      ["fāpiào", "发票", "receipt, invoice", "Qǐng gěi wǒ fāpiào.", "请给我发票。", "Please give me a receipt."],
      ["dàxiǎo", "大小", "size", "Dàxiǎo hěn hǎo.", "大小很好。", "The size is fine."],
      ["shū", "书", "book", "Wǒ mǎi yì běn shū.", "我买一本书。", "I'm buying a book."],
      ["kàn", "看", "to look, to watch, to read", "Wǒ kàn yíxià.", "我看一下。", "Let me have a look."],
      ["biéde", "别的", "other, something else", "Wǒ yào biéde.", "我要别的。", "I want a different one."],
      ["qiánbāo", "钱包", "wallet", "Wǒ de qiánbāo zài nǎlǐ?", "我的钱包在哪里？", "Where is my wallet?"],
      ["chāoshì", "超市", "supermarket", "Chāoshì hěn jìn.", "超市很近。", "The supermarket is close."],
      ["kùzi", "裤子", "trousers", "Zhè tiáo kùzi duōshao qián?", "这条裤子多少钱？", "How much are these trousers?"],
    ],
    grammar: [
      {
        title: "Counting words: jiàn, běn, zhāng, tiáo",
        pattern: "Number + jiàn / běn / zhāng / tiáo + thing",
        explain: "Besides ge, many things have their own counting word, chosen by type or shape: jiàn for clothes, běn for books, zhāng for flat things (tickets, cards, tables), tiáo for long thin things (trousers, roads). If you forget, ge is usually understood.",
        examples: [
          ["yí jiàn yīfu", "一件衣服", "a piece of clothing"],
          ["liǎng běn shū", "两本书", "two books"],
          ["yì zhāng míngpiàn", "一张名片", "a business card"],
        ],
        builds: [
          { en: "this pair of trousers", hz: "这条裤子", tiles: ["zhè", "tiáo", "kùzi"], extra: ["běn"] },
        ],
      },
      {
        title: "háishi — “A or B?”",
        pattern: "A + háishi + B?",
        explain: "To ask “A or B?”, put háishi between the two choices. It's already a question, so don't add ma.",
        examples: [
          ["Nǐ yào dà de háishi xiǎo de?", "你要大的还是小的？", "Do you want the big one or the small one?"],
          ["Nǐ hē chá háishi kāfēi?", "你喝茶还是咖啡？", "Tea or coffee?"],
          ["Xiànjīn háishi shuā kǎ?", "现金还是刷卡？", "Cash or card?"],
        ],
        builds: [
          { en: "Tea or coffee?", hz: "你喝茶还是咖啡？", tiles: ["Nǐ", "hē", "chá", "háishi", "kāfēi"], extra: ["ma"] },
        ],
      },
      {
        title: "verb + yíxià — “have a quick …”",
        pattern: "Action + yíxià",
        explain: "Adding yíxià after an action makes it short and casual: “have a quick look”, “give it a try”. It also makes requests sound softer and more polite.",
        examples: [
          ["Wǒ kàn yíxià.", "我看一下。", "Let me have a look."],
          ["Wǒ kěyǐ shì yíxià ma?", "我可以试一下吗？", "Can I try it on?"],
          ["Qǐng děng yíxià.", "请等一下。", "Please wait a moment."],
        ],
        builds: [
          { en: "Can I try it on?", hz: "我可以试一下吗？", tiles: ["Wǒ", "kěyǐ", "shì", "yíxià", "ma"], extra: ["kàn"] },
        ],
      },
    ],
  },

  {
    id: 10, icon: "📱", title: "Phone, Messages & Email", sub: "Calls, WeChat, email, replies",
    words: [
      ["shǒujī", "手机", "mobile phone", "Wǒ de shǒujī zài nǎlǐ?", "我的手机在哪里？", "Where is my phone?"],
      ["diànhuà", "电话", "telephone, phone call", "Nǐ de diànhuà hàomǎ shì duōshao?", "你的电话号码是多少？", "What's your phone number?"],
      ["dǎ diànhuà", "打电话", "to make a phone call", "Wǒ míngtiān gěi nǐ dǎ diànhuà.", "我明天给你打电话。", "I'll call you tomorrow."],
      ["hàomǎ", "号码", "number (phone, room…)", "Zhè shì wǒ de hàomǎ.", "这是我的号码。", "This is my number."],
      ["Wēixìn", "微信", "WeChat", "Nǐ yǒu Wēixìn ma?", "你有微信吗？", "Do you have WeChat?"],
      ["xiāoxi", "消息", "message, news", "Wǒ gěi nǐ fā xiāoxi.", "我给你发消息。", "I'll send you a message."],
      ["fā", "发", "to send", "Qǐng fā gěi wǒ.", "请发给我。", "Please send it to me."],
      ["yóujiàn", "邮件", "email", "Wǒ gěi nín fā yóujiàn.", "我给您发邮件。", "I'll email you."],
      ["shōudào", "收到", "to receive", "Nǐ shōudào le ma?", "你收到了吗？", "Did you receive it?"],
      ["huífù", "回复", "to reply", "Qǐng huífù wǒ.", "请回复我。", "Please reply to me."],
      ["děng", "等", "to wait", "Wǒ děng nǐ.", "我等你。", "I'll wait for you."],
      ["wéi", "喂", "hello? (answering the phone)", "Wéi, nín hǎo!", "喂，您好！", "Hello? (on the phone)"],
      ["zhǎo", "找", "to look for", "Wǒ zhǎo Wáng jīnglǐ.", "我找王经理。", "I'm looking for Manager Wang."],
      ["bú zài", "不在", "is not in, not here", "Jīnglǐ bú zài.", "经理不在。", "The manager isn't in."],
      ["shāo děng", "稍等", "just a moment", "Qǐng shāo děng.", "请稍等。", "Just a moment, please."],
      ["méi diàn", "没电", "out of battery", "Wǒ de shǒujī méi diàn le.", "我的手机没电了。", "My phone's battery is dead."],
      ["duǎnxìn", "短信", "text message (SMS)", "Qǐng kàn duǎnxìn.", "请看短信。", "Please check the text message."],
      ["dìzhǐ", "地址", "address", "Nǐ de yóujiàn dìzhǐ shì shénme?", "你的邮件地址是什么？", "What's your email address?"],
    ],
    grammar: [
      {
        title: "gěi + person + action",
        pattern: "Person + gěi + person + action",
        explain: "To do something to or for someone (call them, send them something), put gěi + the person BEFORE the action. Wǒ gěi nǐ dǎ diànhuà is literally “I to-you make a call”.",
        examples: [
          ["Wǒ gěi nǐ dǎ diànhuà.", "我给你打电话。", "I'll call you."],
          ["Qǐng gěi wǒ fā yóujiàn.", "请给我发邮件。", "Please send me an email."],
          ["Tā gěi kèhù fā xiāoxi.", "他给客户发消息。", "He's messaging the client."],
        ],
        builds: [
          { en: "I'll send you an email.", hz: "我给你发邮件。", tiles: ["Wǒ", "gěi", "nǐ", "fā", "yóujiàn"], extra: ["zài"] },
        ],
      },
      {
        title: "zhèngzài — “doing right now”",
        pattern: "Person + zhèngzài + action (+ ne)",
        explain: "Zhèngzài before an action means “right now, in the middle of” — like English “-ing”. You can add ne at the end for a natural feel.",
        examples: [
          ["Wǒ zhèngzài kāihuì.", "我正在开会。", "I'm in a meeting right now."],
          ["Tā zhèngzài dǎ diànhuà.", "他正在打电话。", "He's on the phone."],
          ["Jīnglǐ zhèngzài chī fàn ne.", "经理正在吃饭呢。", "The manager is eating right now."],
        ],
        builds: [
          { en: "I'm in a meeting right now.", hz: "我正在开会。", tiles: ["Wǒ", "zhèngzài", "kāihuì"], extra: ["le"] },
        ],
      },
      {
        title: "ba — “let's …”",
        pattern: "Sentence + ba",
        explain: "Add ba at the end to make a friendly suggestion — “let's …” or “…, OK?”. It also softens a request so it doesn't sound like an order.",
        examples: [
          ["Wǒmen hē kāfēi ba.", "我们喝咖啡吧。", "Let's have coffee."],
          ["Nǐ gěi wǒ fā Wēixìn ba.", "你给我发微信吧。", "Send me a WeChat message."],
          ["Wǒmen míngtiān kāihuì ba.", "我们明天开会吧。", "Let's meet tomorrow."],
        ],
        builds: [
          { en: "Let's have coffee.", hz: "我们喝咖啡吧。", tiles: ["Wǒmen", "hē", "kāfēi", "ba"], extra: ["ma"] },
        ],
      },
    ],
  },

  {
    id: 11, icon: "⏰", title: "Daily Routine", sub: "Get up, work, meals, sleep",
    words: [
      ["qǐchuáng", "起床", "to get up", "Wǒ qī diǎn qǐchuáng.", "我七点起床。", "I get up at seven."],
      ["shuìjiào", "睡觉", "to sleep, go to bed", "Wǒ shí yī diǎn shuìjiào.", "我十一点睡觉。", "I go to bed at eleven."],
      ["xǐzǎo", "洗澡", "to shower, take a bath", "Wǒ wǎnshang xǐzǎo.", "我晚上洗澡。", "I shower in the evening."],
      ["shàngbān", "上班", "to go to work", "Nǐ jǐ diǎn shàngbān?", "你几点上班？", "What time do you start work?"],
      ["xiàbān", "下班", "to finish work", "Wǒ liù diǎn xiàbān.", "我六点下班。", "I finish work at six."],
      ["zǎofàn", "早饭", "breakfast", "Nǐ chī zǎofàn le ma?", "你吃早饭了吗？", "Have you had breakfast?"],
      ["wǔfàn", "午饭", "lunch", "Wǒmen yìqǐ chī wǔfàn ba.", "我们一起吃午饭吧。", "Let's have lunch together."],
      ["wǎnfàn", "晚饭", "dinner", "Wǎnfàn jǐ diǎn?", "晚饭几点？", "What time is dinner?"],
      ["xiǎoshí", "小时", "hour", "Wǒ gōngzuò bā ge xiǎoshí.", "我工作八个小时。", "I work eight hours."],
      ["měitiān", "每天", "every day", "Wǒ měitiān hē kāfēi.", "我每天喝咖啡。", "I drink coffee every day."],
      ["zǎoshang", "早上", "early morning", "Zǎoshang hǎo!", "早上好！", "Good morning!"],
      ["zhōngwǔ", "中午", "noon, midday", "Zhōngwǔ wǒ chī wǔfàn.", "中午我吃午饭。", "At noon I have lunch."],
      ["zǎo", "早", "early", "Tài zǎo le!", "太早了！", "Too early!"],
      ["wǎn", "晚", "late", "Duìbuqǐ, wǒ lái wǎn le.", "对不起，我来晚了。", "Sorry, I'm late."],
      ["kāichē", "开车", "to drive", "Wǒ kāichē shàngbān.", "我开车上班。", "I drive to work."],
      ["yùndòng", "运动", "to exercise, sport", "Wǒ měitiān yùndòng.", "我每天运动。", "I exercise every day."],
      ["xiūxi", "休息", "to rest, take a break", "Wǒ xiǎng xiūxi yíxià.", "我想休息一下。", "I'd like to rest a bit."],
      ["jiābān", "加班", "to work overtime", "Jīntiān wǒ yào jiābān.", "今天我要加班。", "I have to work overtime today."],
      ["zhōumò", "周末", "weekend", "Zhōumò nǐ máng ma?", "周末你忙吗？", "Are you busy at the weekend?"],
    ],
    grammar: [
      {
        title: "xiān … zài … — “first … then …”",
        pattern: "xiān + action 1, zài + action 2",
        explain: "To say “first … then …”, put xiān before the first action and zài before the second one.",
        examples: [
          ["Wǒ xiān chī zǎofàn, zài shàngbān.", "我先吃早饭，再上班。", "First I have breakfast, then I go to work."],
          ["Wǒmen xiān kāihuì, zài chī fàn.", "我们先开会，再吃饭。", "Let's meet first, then eat."],
          ["Nǐ xiān xiūxi, zài gōngzuò.", "你先休息，再工作。", "Rest first, then work."],
        ],
        builds: [
          { en: "Let's meet first, then eat.", hz: "我们先开会，再吃饭。", tiles: ["Wǒmen", "xiān", "kāihuì", "zài", "chī fàn"], extra: ["yě"] },
        ],
      },
      {
        title: "měi — “every”",
        pattern: "měi + time (+ dōu) + action",
        explain: "Měi means “every”: měitiān (every day), měi ge xīngqī (every week), měi nián (every year). Chinese often adds dōu before the action: Wǒ měitiān dōu hē kāfēi.",
        examples: [
          ["Wǒ měitiān dōu hē kāfēi.", "我每天都喝咖啡。", "I drink coffee every day."],
          ["Tā měi ge xīngqī dōu jiābān.", "他每个星期都加班。", "He works overtime every week."],
          ["Wǒmen měi nián qù Zhōngguó.", "我们每年去中国。", "We go to China every year."],
        ],
        builds: [
          { en: "I drink coffee every day.", hz: "我每天都喝咖啡。", tiles: ["Wǒ", "měitiān", "dōu", "hē", "kāfēi"], extra: ["yě"] },
        ],
      },
      {
        title: "How long: after the action",
        pattern: "Action + length of time",
        explain: "HOW LONG you do something goes AFTER the action: gōngzuò bā ge xiǎoshí = “work eight hours”. (WHEN something happens still goes before the action.)",
        examples: [
          ["Wǒ gōngzuò bā ge xiǎoshí.", "我工作八个小时。", "I work eight hours."],
          ["Tā shuì liù ge xiǎoshí.", "他睡六个小时。", "He sleeps six hours."],
          ["Qǐng děng wǔ fēnzhōng.", "请等五分钟。", "Please wait five minutes."],
        ],
        builds: [
          { en: "I work eight hours.", hz: "我工作八个小时。", tiles: ["Wǒ", "gōngzuò", "bā", "ge", "xiǎoshí"], extra: ["diǎn"] },
        ],
      },
    ],
  },

  {
    id: 12, icon: "🗺️", title: "Directions & City", sub: "Left, right, nearby, how to get there",
    words: [
      ["zuǒ", "左", "left", "Wǎng zuǒ zǒu.", "往左走。", "Go left."],
      ["yòu", "右", "right", "Wǎng yòu guǎi.", "往右拐。", "Turn right."],
      ["qiánmiàn", "前面", "in front, ahead", "Yínháng zài qiánmiàn.", "银行在前面。", "The bank is up ahead."],
      ["hòumiàn", "后面", "behind, at the back", "Jiǔdiàn zài gōngsī hòumiàn.", "酒店在公司后面。", "The hotel is behind the company."],
      ["pángbiān", "旁边", "next to, beside", "Chāoshì zài yínháng pángbiān.", "超市在银行旁边。", "The supermarket is next to the bank."],
      ["duìmiàn", "对面", "opposite, across from", "Fànguǎn zài jiǔdiàn duìmiàn.", "饭馆在酒店对面。", "The restaurant is opposite the hotel."],
      ["jiē", "街", "street", "Zhè tiáo jiē jiào shénme?", "这条街叫什么？", "What's this street called?"],
      ["lù", "路", "road", "Zǒu zhè tiáo lù.", "走这条路。", "Take this road."],
      ["guǎi", "拐", "to turn", "Zài qiánmiàn wǎng zuǒ guǎi.", "在前面往左拐。", "Turn left up ahead."],
      ["yìzhí", "一直", "straight on; all the time", "Yìzhí zǒu.", "一直走。", "Go straight on."],
      ["wǎng", "往", "towards", "Wǎng qián zǒu.", "往前走。", "Walk forward."],
      ["dìtú", "地图", "map", "Nǐ yǒu dìtú ma?", "你有地图吗？", "Do you have a map?"],
      ["zhīdào", "知道", "to know (a fact)", "Wǒ bù zhīdào.", "我不知道。", "I don't know."],
      ["lùkǒu", "路口", "intersection, crossing", "Zài lùkǒu wǎng yòu guǎi.", "在路口往右拐。", "Turn right at the intersection."],
      ["hónglǜdēng", "红绿灯", "traffic lights", "Dào hónglǜdēng wǎng zuǒ guǎi.", "到红绿灯往左拐。", "Turn left at the traffic lights."],
      ["fùjìn", "附近", "nearby", "Fùjìn yǒu yínháng ma?", "附近有银行吗？", "Is there a bank nearby?"],
      ["zǒulù", "走路", "to walk, go on foot", "Wǒmen zǒulù qù ba.", "我们走路去吧。", "Let's walk there."],
      ["mǐ", "米", "meter", "Zǒu wǔ bǎi mǐ.", "走五百米。", "Walk 500 meters."],
      ["chéngshì", "城市", "city", "Zhè ge chéngshì hěn dà.", "这个城市很大。", "This city is very big."],
    ],
    grammar: [
      {
        title: "cóng … dào … — “from … to …”",
        pattern: "cóng + A + dào + B",
        explain: "Cóng = from, dào = to. Use them for places and for times: cóng jiǔdiàn dào jīchǎng (from the hotel to the airport), cóng jiǔ diǎn dào wǔ diǎn (from 9 to 5).",
        examples: [
          ["Cóng jiǔdiàn dào jīchǎng hěn yuǎn.", "从酒店到机场很远。", "It's far from the hotel to the airport."],
          ["Wǒ cóng jiǔ diǎn dào wǔ diǎn gōngzuò.", "我从九点到五点工作。", "I work from 9 to 5."],
          ["Cóng zhèlǐ dào gōngsī zǒu shí fēnzhōng.", "从这里到公司走十分钟。", "From here to the office is a ten-minute walk."],
        ],
        builds: [
          { en: "I work from 9 to 5.", hz: "我从九点到五点工作。", tiles: ["Wǒ", "cóng", "jiǔ diǎn", "dào", "wǔ diǎn", "gōngzuò"], extra: ["zài"] },
        ],
      },
      {
        title: "lí — distance between places",
        pattern: "A + lí + B + hěn jìn / hěn yuǎn",
        explain: "To say how far one place is from another, use lí: Jiǔdiàn lí jīchǎng hěn jìn = The hotel is close to the airport. Think of lí as “away from”.",
        examples: [
          ["Jiǔdiàn lí jīchǎng hěn jìn.", "酒店离机场很近。", "The hotel is close to the airport."],
          ["Gōngchǎng lí zhèlǐ hěn yuǎn.", "工厂离这里很远。", "The factory is far from here."],
          ["Nǐ jiā lí gōngsī yuǎn ma?", "你家离公司远吗？", "Is your home far from the office?"],
        ],
        builds: [
          { en: "The factory is far from here.", hz: "工厂离这里很远。", tiles: ["Gōngchǎng", "lí", "zhèlǐ", "hěn", "yuǎn"], extra: ["cóng"] },
        ],
      },
      {
        title: "zěnme — “how to …?”",
        pattern: "zěnme + action?",
        explain: "Zěnme before an action asks “how (do I) …?”. The most useful phrase in a city: … zěnme zǒu? = How do I get to …?",
        examples: [
          ["Qù jīchǎng zěnme zǒu?", "去机场怎么走？", "How do I get to the airport?"],
          ["Zhè ge zěnme mài?", "这个怎么卖？", "How much is this? (How is it sold?)"],
          ["Nǐ zěnme qù gōngsī?", "你怎么去公司？", "How do you get to the office?"],
        ],
        builds: [
          { en: "How do I get to the bank?", hz: "去银行怎么走？", tiles: ["Qù", "yínháng", "zěnme", "zǒu"], extra: ["nǎlǐ"] },
        ],
      },
    ],
  },

  {
    id: 13, icon: "☀️", title: "Weather & Seasons", sub: "Hot, cold, rain, snow, seasons",
    words: [
      ["tiānqì", "天气", "weather", "Jīntiān tiānqì hěn hǎo.", "今天天气很好。", "The weather is nice today."],
      ["rè", "热", "hot", "Jīntiān hěn rè.", "今天很热。", "It's hot today."],
      ["lěng", "冷", "cold", "Dōngtiān hěn lěng.", "冬天很冷。", "Winter is cold."],
      ["xià yǔ", "下雨", "to rain", "Xià yǔ le.", "下雨了。", "It's started raining."],
      ["xià xuě", "下雪", "to snow", "Zuótiān xià xuě le.", "昨天下雪了。", "It snowed yesterday."],
      ["fēng", "风", "wind", "Jīntiān fēng hěn dà.", "今天风很大。", "It's very windy today."],
      ["chūntiān", "春天", "spring", "Wǒ xǐhuan chūntiān.", "我喜欢春天。", "I like spring."],
      ["xiàtiān", "夏天", "summer", "Xiàtiān hěn rè.", "夏天很热。", "Summer is hot."],
      ["qiūtiān", "秋天", "autumn", "Qiūtiān bù lěng bú rè.", "秋天不冷不热。", "Autumn is neither cold nor hot."],
      ["dōngtiān", "冬天", "winter", "Wǒ bù xǐhuan dōngtiān.", "我不喜欢冬天。", "I don't like winter."],
      ["dù", "度", "degree (temperature)", "Jīntiān sān shí dù.", "今天三十度。", "It's 30 degrees today."],
      ["sǎn", "伞", "umbrella", "Nǐ yǒu sǎn ma?", "你有伞吗？", "Do you have an umbrella?"],
      ["qíngtiān", "晴天", "sunny day", "Jīntiān shì qíngtiān.", "今天是晴天。", "It's sunny today."],
      ["yīntiān", "阴天", "cloudy day", "Míngtiān shì yīntiān.", "明天是阴天。", "It will be cloudy tomorrow."],
      ["nuǎnhuo", "暖和", "warm", "Jīntiān hěn nuǎnhuo.", "今天很暖和。", "It's warm today."],
      ["liángkuai", "凉快", "cool (pleasantly)", "Wǎnshang hěn liángkuai.", "晚上很凉快。", "It's nice and cool in the evening."],
      ["qìwēn", "气温", "temperature", "Qìwēn shì èr shí dù.", "气温是二十度。", "The temperature is 20 degrees."],
      ["jìjié", "季节", "season", "Nǐ xǐhuan shénme jìjié?", "你喜欢什么季节？", "Which season do you like?"],
      ["tiānqì yùbào", "天气预报", "weather forecast", "Nǐ kàn tiānqì yùbào le ma?", "你看天气预报了吗？", "Did you check the weather forecast?"],
    ],
    grammar: [
      {
        title: "le — “now it's different”",
        pattern: "Situation + le",
        explain: "Le at the end can mean “things have changed”: Xià yǔ le = It's (started) raining now. Tiānqì lěng le = The weather has turned cold.",
        examples: [
          ["Xià yǔ le.", "下雨了。", "It's started to rain."],
          ["Tiānqì lěng le.", "天气冷了。", "The weather has turned cold."],
          ["Wǒ bù máng le.", "我不忙了。", "I'm not busy any more."],
        ],
        builds: [
          { en: "The weather has turned cold.", hz: "天气冷了。", tiles: ["Tiānqì", "lěng", "le"], extra: ["hěn"] },
        ],
      },
      {
        title: "yào … le — “about to …”",
        pattern: "yào + action / situation + le",
        explain: "Wrap something with yào … le to say it's about to happen: Yào xià yǔ le = It's about to rain.",
        examples: [
          ["Yào xià yǔ le.", "要下雨了。", "It's about to rain."],
          ["Fēijī yào dào le.", "飞机要到了。", "The plane is about to arrive."],
          ["Wǒ yào xiàbān le.", "我要下班了。", "I'm about to finish work."],
        ],
        builds: [
          { en: "It's about to rain.", hz: "要下雨了。", tiles: ["Yào", "xià yǔ", "le"], extra: ["zhèngzài"] },
        ],
      },
      {
        title: "zhēn / fēicháng — “really / extremely”",
        pattern: "zhēn / fēicháng + adjective",
        explain: "Instead of hěn (very), use zhēn for “really!” (excited, personal) or fēicháng for “extremely”. They sit in the same place as hěn.",
        examples: [
          ["Jīntiān zhēn rè!", "今天真热！", "It's really hot today!"],
          ["Zhè ge cài fēicháng hǎochī.", "这个菜非常好吃。", "This dish is extremely tasty."],
          ["Dōngtiān fēicháng lěng.", "冬天非常冷。", "Winter is extremely cold."],
        ],
        builds: [
          { en: "This dish is extremely tasty.", hz: "这个菜非常好吃。", tiles: ["Zhè", "ge", "cài", "fēicháng", "hǎochī"], extra: ["hěn"] },
        ],
      },
    ],
  },

  {
    id: 14, icon: "🏨", title: "Hotel & Booking", sub: "Book, check in, passport, WiFi",
    words: [
      ["yùdìng", "预订", "to book, to reserve", "Wǒ xiǎng yùdìng yí ge fángjiān.", "我想预订一个房间。", "I'd like to book a room."],
      ["rùzhù", "入住", "to check in", "Jǐ diǎn kěyǐ rùzhù?", "几点可以入住？", "What time can I check in?"],
      ["tuìfáng", "退房", "to check out", "Míngtiān shàngwǔ tuìfáng.", "明天上午退房。", "Check out tomorrow morning."],
      ["hùzhào", "护照", "passport", "Zhè shì wǒ de hùzhào.", "这是我的护照。", "This is my passport."],
      ["yàoshi", "钥匙", "key", "Zhè shì nín de yàoshi.", "这是您的钥匙。", "Here is your key."],
      ["fángkǎ", "房卡", "room key card", "Wǒ de fángkǎ zài nǎlǐ?", "我的房卡在哪里？", "Where's my room card?"],
      ["lóu", "楼", "floor (storey); building", "Nín de fángjiān zài wǔ lóu.", "您的房间在五楼。", "Your room is on the 5th floor."],
      ["diàntī", "电梯", "elevator, lift", "Diàntī zài nàlǐ.", "电梯在那里。", "The elevator is over there."],
      ["mìmǎ", "密码", "password", "WiFi mìmǎ shì shénme?", "WiFi密码是什么？", "What's the WiFi password?"],
      ["gānjìng", "干净", "clean", "Fángjiān hěn gānjìng.", "房间很干净。", "The room is very clean."],
      ["dǎsǎo", "打扫", "to clean (up)", "Qǐng dǎsǎo fángjiān.", "请打扫房间。", "Please clean the room."],
      ["qiántái", "前台", "front desk, reception", "Qiántái zài yī lóu.", "前台在一楼。", "Reception is on the 1st floor."],
      ["dānrénjiān", "单人间", "single room", "Wǒ yào yí ge dānrénjiān.", "我要一个单人间。", "I'd like a single room."],
      ["shuāngrénjiān", "双人间", "double room", "Yǒu shuāngrénjiān ma?", "有双人间吗？", "Do you have a double room?"],
      ["kōngtiáo", "空调", "air conditioning", "Kōngtiáo huài le.", "空调坏了。", "The air conditioning is broken."],
      ["rèshuǐ", "热水", "hot water", "Méiyǒu rèshuǐ.", "没有热水。", "There's no hot water."],
      ["tiān", "天", "day", "Wǒ zhù sān tiān.", "我住三天。", "I'm staying three days."],
      ["yājīn", "押金", "deposit", "Yājīn shì duōshao?", "押金是多少？", "How much is the deposit?"],
      ["huàn", "换", "to change, to exchange", "Wǒ xiǎng huàn fángjiān.", "我想换房间。", "I'd like to change rooms."],
      ["xíngli", "行李", "luggage", "Wǒ de xíngli zài nǎlǐ?", "我的行李在哪里？", "Where is my luggage?"],
    ],
    grammar: [
      {
        title: "Yes-or-no: verb + not + verb",
        pattern: "verb + bù / méi + verb?",
        explain: "Another way to ask a yes/no question: say the verb, then “not” + the same verb: shì bú shì (is it or not?), yǒu méiyǒu (is there or not?). Don't add ma.",
        examples: [
          ["Yǒu méiyǒu shuāngrénjiān?", "有没有双人间？", "Do you have a double room?"],
          ["Nǐ shì bú shì Mǎkè?", "你是不是马克？", "Are you Mark?"],
          ["Fángjiān gān bù gānjìng?", "房间干不干净？", "Is the room clean?"],
        ],
        builds: [
          { en: "Is there hot water?", hz: "有没有热水？", tiles: ["Yǒu", "méiyǒu", "rèshuǐ"], extra: ["ma"] },
        ],
      },
      {
        title: "néng — “can / be able to”",
        pattern: "Person + néng + action",
        explain: "Néng = can, is possible. Kěyǐ is more about permission; néng is about whether you're able to in the situation. “Can't” = bù néng.",
        examples: [
          ["Wǒ néng zǎo yìdiǎn rùzhù ma?", "我能早一点入住吗？", "Can I check in a bit early?"],
          ["Wǒ míngtiān bù néng lái.", "我明天不能来。", "I can't come tomorrow."],
          ["Nǐ néng dǎsǎo fángjiān ma?", "你能打扫房间吗？", "Can you clean the room?"],
        ],
        builds: [
          { en: "I can't come tomorrow.", hz: "我明天不能来。", tiles: ["Wǒ", "míngtiān", "bù", "néng", "lái"], extra: ["méi"] },
        ],
      },
      {
        title: "yǐjīng … le — “already”",
        pattern: "yǐjīng + action + le",
        explain: "Yǐjīng means “already”. It goes before the action, and le usually comes at the end of the sentence.",
        examples: [
          ["Wǒ yǐjīng yùdìng le.", "我已经预订了。", "I've already booked."],
          ["Tā yǐjīng tuìfáng le.", "他已经退房了。", "He has already checked out."],
          ["Fēijī yǐjīng dào le.", "飞机已经到了。", "The plane has already arrived."],
        ],
        builds: [
          { en: "I've already booked.", hz: "我已经预订了。", tiles: ["Wǒ", "yǐjīng", "yùdìng", "le"], extra: ["yào"] },
        ],
      },
    ],
  },

  {
    id: 15, icon: "🤝", title: "Small Talk with Partners", sub: "Meet, introduce, languages, first visit",
    words: [
      ["rènshi", "认识", "to know (a person), to meet", "Hěn gāoxìng rènshi nǐ.", "很高兴认识你。", "Nice to meet you."],
      ["gāoxìng", "高兴", "happy, glad", "Wǒ hěn gāoxìng.", "我很高兴。", "I'm very happy."],
      ["huānyíng", "欢迎", "welcome", "Huānyíng lái Yàměiníyà!", "欢迎来亚美尼亚！", "Welcome to Armenia!"],
      ["jièshào", "介绍", "to introduce", "Wǒ lái jièshào yíxià.", "我来介绍一下。", "Let me introduce (everyone)."],
      ["xīwàng", "希望", "to hope", "Xīwàng nǐ xǐhuan.", "希望你喜欢。", "I hope you like it."],
      ["dì yī cì", "第一次", "the first time", "Zhè shì wǒ dì yī cì lái Zhōngguó.", "这是我第一次来中国。", "This is my first time in China."],
      ["shuō", "说", "to speak, to say", "Nǐ shuō shénme?", "你说什么？", "What did you say?"],
      ["Zhōngwén", "中文", "Chinese (language)", "Nǐ de Zhōngwén hěn hǎo!", "你的中文很好！", "Your Chinese is very good!"],
      ["xué", "学", "to learn, to study", "Wǒ xiǎng xué Zhōngwén.", "我想学中文。", "I'd like to learn Chinese."],
      ["Yīngyǔ", "英语", "English (language)", "Nǐ huì shuō Yīngyǔ ma?", "你会说英语吗？", "Can you speak English?"],
      ["yǒu yìsi", "有意思", "interesting", "Zhōngwén hěn yǒu yìsi.", "中文很有意思。", "Chinese is very interesting."],
      ["cì", "次", "time(s) (how often)", "Wǒ qù guo Zhōngguó liǎng cì.", "我去过中国两次。", "I've been to China twice."],
      ["dǒng", "懂", "to understand", "Wǒ bù dǒng.", "我不懂。", "I don't understand."],
      ["lǚyóu", "旅游", "to travel (for fun), tourism", "Nǐ lái lǚyóu ma?", "你来旅游吗？", "Are you here as a tourist?"],
      ["chūchāi", "出差", "to go on a business trip", "Wǒ lái chūchāi.", "我来出差。", "I'm here on business."],
      ["dìfang", "地方", "place", "Zhè ge dìfang hěn yǒu yìsi.", "这个地方很有意思。", "This place is very interesting."],
      ["piàoliang", "漂亮", "beautiful, pretty", "Yàměiníyà hěn piàoliang.", "亚美尼亚很漂亮。", "Armenia is very beautiful."],
      ["guójiā", "国家", "country", "Nǐ xǐhuan nǎ ge guójiā?", "你喜欢哪个国家？", "Which country do you like?"],
      ["hézuò", "合作", "to cooperate, to work together", "Wǒmen hézuò ba!", "我们合作吧！", "Let's work together!"],
    ],
    grammar: [
      {
        title: "guo — “have ever done”",
        pattern: "Action + guo",
        explain: "Put guo right after an action to say you've done it at some point in your life — “have ever …”. Never done it = méi + action + guo.",
        examples: [
          ["Wǒ qù guo Zhōngguó.", "我去过中国。", "I've been to China."],
          ["Nǐ hē guo Yàměiníyà kāfēi ma?", "你喝过亚美尼亚咖啡吗？", "Have you ever had Armenian coffee?"],
          ["Wǒ méi chī guo zhè ge cài.", "我没吃过这个菜。", "I've never eaten this dish."],
        ],
        builds: [
          { en: "I've been to China.", hz: "我去过中国。", tiles: ["Wǒ", "qù", "guo", "Zhōngguó"], extra: ["le"] },
        ],
      },
      {
        title: "huì — “know how to”",
        pattern: "Person + huì + skill",
        explain: "Huì means “can” for things you've learned, like languages or driving. Néng = able in this situation; huì = you've learned the skill.",
        examples: [
          ["Wǒ huì shuō Yīngyǔ.", "我会说英语。", "I can speak English."],
          ["Wǒ huì shuō yìdiǎn Zhōngwén.", "我会说一点中文。", "I speak a little Chinese."],
          ["Nǐ huì kāichē ma?", "你会开车吗？", "Can you drive?"],
        ],
        builds: [
          { en: "I speak a little Chinese.", hz: "我会说一点中文。", tiles: ["Wǒ", "huì", "shuō", "yìdiǎn", "Zhōngwén"], extra: ["néng"] },
        ],
      },
      {
        title: "duō jiǔ — “how long?”",
        pattern: "Action + duō jiǔ?",
        explain: "Duō jiǔ means “how long?”. Like other lengths of time, it goes after the action. Answer with a time: sān tiān (three days), liǎng ge xīngqī (two weeks).",
        examples: [
          ["Nǐ xué Zhōngwén duō jiǔ le?", "你学中文多久了？", "How long have you been learning Chinese?"],
          ["Nǐ zài zhèlǐ zhù duō jiǔ?", "你在这里住多久？", "How long are you staying here?"],
          ["Cóng jiǔdiàn dào jīchǎng yào duō jiǔ?", "从酒店到机场要多久？", "How long does it take from the hotel to the airport?"],
        ],
        builds: [
          { en: "How long are you staying here?", hz: "你在这里住多久？", tiles: ["Nǐ", "zài", "zhèlǐ", "zhù", "duō jiǔ"], extra: ["jǐ"] },
        ],
      },
    ],
  }
);
