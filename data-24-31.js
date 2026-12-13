// CHINACI lesson content — levels 24–31.
// Word format: [pinyin, characters, English, example pinyin, example characters, example English]
// Add new words only at the END of a level's list so saved progress stays matched.

LEVELS.push(
  {
    id: 24, icon: "😊", title: "Feelings & Opinions", sub: "Happy, worried, I think…",
    words: [
      ["dānxīn", "担心", "to worry", "Bié dānxīn, méi wèntí.", "别担心，没问题。", "Don't worry, no problem."],
      ["shēngqì", "生气", "angry", "Kèhù hěn shēngqì.", "客户很生气。", "The client is angry."],
      ["mǎnyì", "满意", "satisfied", "Nǐ mǎnyì ma?", "你满意吗？", "Are you satisfied?"],
      ["juéde", "觉得", "to think, to feel", "Wǒ juéde hěn hǎo.", "我觉得很好。", "I think it's good."],
      ["xiāngxìn", "相信", "to believe, to trust", "Wǒ xiāngxìn nǐ.", "我相信你。", "I believe you."],
      ["zhòngyào", "重要", "important", "Zhè ge kèhù hěn zhòngyào.", "这个客户很重要。", "This client is very important."],
      ["xiǎngfǎ", "想法", "idea, opinion", "Nǐ de xiǎngfǎ shì shénme?", "你的想法是什么？", "What's your idea?"],
      ["wúliáo", "无聊", "boring", "Kāihuì hěn wúliáo.", "开会很无聊。", "Meetings are boring."],
      ["quèdìng", "确定", "sure, certain", "Nǐ quèdìng ma?", "你确定吗？", "Are you sure?"],
      ["chījīng", "吃惊", "surprised", "Wǒ hěn chījīng.", "我很吃惊。", "I'm surprised."],
      ["kāixīn", "开心", "happy, cheerful", "Jīntiān wǒ hěn kāixīn.", "今天我很开心。", "I'm very happy today."],
      ["nánguò", "难过", "sad", "Bié nánguò.", "别难过。", "Don't be sad."],
      ["rènwéi", "认为", "to believe, to be of the opinion", "Wǒ rènwéi jiàgé tài guì le.", "我认为价格太贵了。", "I believe the price is too high."],
      ["kěnéng", "可能", "maybe, possible", "Kěnéng míngtiān fāhuò.", "可能明天发货。", "Maybe we'll ship tomorrow."],
      ["dāngrán", "当然", "of course", "Dāngrán kěyǐ!", "当然可以！", "Of course!"],
    ],
    grammar: [
      {
        title: "juéde — “I think / I feel”",
        pattern: "Person + juéde + opinion",
        explain: "Juéde is how you give your opinion, like “I think…” or “I feel…”. Just put it after the person and say what you think.",
        examples: [
          ["Wǒ juéde hěn hǎo.", "我觉得很好。", "I think it's good."],
          ["Nǐ juéde zěnmeyàng?", "你觉得怎么样？", "What do you think?"],
          ["Wǒ juéde jiàgé tài guì le.", "我觉得价格太贵了。", "I think the price is too high."],
        ],
        builds: [
          { en: "I think it's very interesting.", hz: "我觉得很有意思。", tiles: ["Wǒ", "juéde", "hěn", "yǒu yìsi"], extra: ["shì"] },
        ],
      },
      {
        title: "suīrán … dànshì … — “although … but …”",
        pattern: "Suīrán + A, dànshì + B",
        explain: "In English you say either “although” or “but”, never both. In Chinese you use both together: suīrán starts the first part, dànshì starts the second.",
        examples: [
          ["Suīrán hěn guì, dànshì hěn hǎo.", "虽然很贵，但是很好。", "Although it's expensive, it's good."],
          ["Suīrán wǒ hěn lèi, dànshì wǒ hěn kāixīn.", "虽然我很累，但是我很开心。", "Although I'm tired, I'm happy."],
          ["Suīrán jiàgé hěn piányi, dànshì shùliàng tài shǎo.", "虽然价格很便宜，但是数量太少。", "Although the price is low, the quantity is too small."],
        ],
        builds: [
          { en: "Although it's expensive, I like it.", hz: "虽然很贵，但是我喜欢。", tiles: ["Suīrán", "hěn", "guì", "dànshì", "wǒ", "xǐhuan"], extra: ["yīnwèi"] },
        ],
      },
      {
        title: "duì + person + adjective",
        pattern: "A + duì + B + hěn + adjective",
        explain: "Duì means “to / towards”. Tā duì wǒ hěn hǎo = He is good to me. Zhè duì wǒmen hěn zhòngyào = This is important to us.",
        examples: [
          ["Tā duì wǒ hěn hǎo.", "他对我很好。", "He is very good to me."],
          ["Zhè ge duì wǒmen hěn zhòngyào.", "这个对我们很重要。", "This is very important to us."],
          ["Tāmen duì wǒmen hěn mǎnyì.", "他们对我们很满意。", "They are very satisfied with us."],
        ],
        builds: [
          { en: "This client is very important to us.", hz: "这个客户对我们很重要。", tiles: ["Zhè ge", "kèhù", "duì", "wǒmen", "hěn", "zhòngyào"], extra: ["gěi"] },
        ],
      },
    ],
  },

  {
    id: 25, icon: "📏", title: "Describing Things", sub: "Size, weight, new / old, same / different",
    words: [
      ["cháng", "长", "long", "Hétong hěn cháng.", "合同很长。", "The contract is long."],
      ["duǎn", "短", "short (length)", "Zhè ge yàngpǐn tài duǎn le.", "这个样品太短了。", "This sample is too short."],
      ["xīn", "新", "new", "Zhè shì wǒmen de xīn chǎnpǐn.", "这是我们的新产品。", "This is our new product."],
      ["jiù", "旧", "old (things)", "Zhè ge fángjiān hěn jiù.", "这个房间很旧。", "This room is old."],
      ["lǎo", "老", "old (people); long-standing", "Tā shì wǒ de lǎo kèhù.", "他是我的老客户。", "He's my long-standing client."],
      ["yíyàng", "一样", "the same", "Jiàgé yíyàng.", "价格一样。", "The price is the same."],
      ["bùtóng", "不同", "different", "Wǒmen yǒu bùtóng de chǎnpǐn.", "我们有不同的产品。", "We have different products."],
      ["jiǎndān", "简单", "simple", "Zhè ge hěn jiǎndān.", "这个很简单。", "This is simple."],
      ["fāngbiàn", "方便", "convenient", "Zuò dìtiě hěn fāngbiàn.", "坐地铁很方便。", "Taking the metro is convenient."],
      ["nán", "难", "difficult", "Zhōngwén bù nán!", "中文不难！", "Chinese isn't difficult!"],
      ["róngyì", "容易", "easy", "Zhè ge hěn róngyì.", "这个很容易。", "This is easy."],
      ["gāo", "高", "tall, high", "Jiàgé tài gāo le.", "价格太高了。", "The price is too high."],
      ["dī", "低", "low", "Zhè ge jiàgé hěn dī.", "这个价格很低。", "This price is low."],
      ["yàngzi", "样子", "look, appearance", "Wǒ xǐhuan zhè ge yàngzi.", "我喜欢这个样子。", "I like how it looks."],
      ["yǒumíng", "有名", "famous", "Zhè ge gōngsī hěn yǒumíng.", "这个公司很有名。", "This company is very famous."],
      ["ānjìng", "安静", "quiet", "Fángjiān hěn ānjìng.", "房间很安静。", "The room is very quiet."],
      ["rènao", "热闹", "lively, busy (place)", "Zhè ge fànguǎn hěn rènao.", "这个饭馆很热闹。", "This restaurant is very lively."],
      ["hǎokàn", "好看", "good-looking, nice", "Zhè ge yánsè hěn hǎokàn.", "这个颜色很好看。", "This colour looks nice."],
    ],
    grammar: [
      {
        title: "A gēn B yíyàng — “the same as”",
        pattern: "A + gēn + B + yíyàng",
        explain: "Gēn means “and / with”, yíyàng means “the same”. So A gēn B yíyàng = A is the same as B. Add bù before yíyàng for “not the same”.",
        examples: [
          ["Zhè ge gēn nà ge yíyàng.", "这个跟那个一样。", "This one is the same as that one."],
          ["Wǒ de xiǎngfǎ gēn nǐ yíyàng.", "我的想法跟你一样。", "My idea is the same as yours."],
          ["Zhè ge gēn nà ge bù yíyàng.", "这个跟那个不一样。", "This one is different from that one."],
        ],
        builds: [
          { en: "This sample is the same as that one.", hz: "这个样品跟那个一样。", tiles: ["Zhè ge", "yàngpǐn", "gēn", "nà ge", "yíyàng"], extra: ["bǐ"] },
        ],
      },
      {
        title: "duō + adjective? — “how big / how heavy?”",
        pattern: "Thing + duō + adjective?",
        explain: "Put duō in front of a describing word to ask “how …?”: duō dà = how big, duō zhòng = how heavy, duō cháng = how long. Nǐ duō dà? also means “How old are you?”.",
        examples: [
          ["Fángjiān duō dà?", "房间多大？", "How big is the room?"],
          ["Huò duō zhòng?", "货多重？", "How heavy are the goods?"],
          ["Nǐ duō dà?", "你多大？", "How old are you?"],
        ],
        builds: [
          { en: "How heavy is this?", hz: "这个多重？", tiles: ["Zhè ge", "duō", "zhòng"], extra: ["ma"] },
        ],
      },
      {
        title: "adjective + de — “the … one”",
        pattern: "adjective + de",
        explain: "Add de after a describing word and it becomes “the … one”: dà de = the big one, xīn de = the new one. Very handy when pointing at things in a shop.",
        examples: [
          ["Wǒ yào dà de.", "我要大的。", "I want the big one."],
          ["Xīn de duōshao qián?", "新的多少钱？", "How much is the new one?"],
          ["Yǒu piányi de ma?", "有便宜的吗？", "Is there a cheaper one?"],
        ],
        builds: [
          { en: "I want the small one.", hz: "我要小的。", tiles: ["Wǒ", "yào", "xiǎo", "de"], extra: ["ge"] },
        ],
      },
    ],
  },

  {
    id: 26, icon: "🥢", title: "Eating Out", sub: "Menu, dishes, tastes",
    words: [
      ["càidān", "菜单", "menu", "Qǐng gěi wǒ càidān.", "请给我菜单。", "The menu, please."],
      ["diǎn cài", "点菜", "to order (food)", "Kěyǐ diǎn cài ma?", "可以点菜吗？", "Can we order?"],
      ["jiǎozi", "饺子", "dumplings", "Wǒ xiǎng chī jiǎozi.", "我想吃饺子。", "I'd like to eat dumplings."],
      ["miàntiáo", "面条", "noodles", "Zhè ge miàntiáo hěn hǎochī.", "这个面条很好吃。", "These noodles are tasty."],
      ["ròu", "肉", "meat", "Wǒ bù chī ròu.", "我不吃肉。", "I don't eat meat."],
      ["yú", "鱼", "fish", "Wǒmen yào yì tiáo yú.", "我们要一条鱼。", "We'd like a fish."],
      ["shūcài", "蔬菜", "vegetables", "Wǒ xǐhuan shūcài.", "我喜欢蔬菜。", "I like vegetables."],
      ["tián", "甜", "sweet", "Zhè ge cài tài tián le.", "这个菜太甜了。", "This dish is too sweet."],
      ["suān", "酸", "sour", "Zhè ge hěn suān.", "这个很酸。", "This is very sour."],
      ["xián", "咸", "salty", "Tài xián le!", "太咸了！", "Too salty!"],
      ["kuàizi", "筷子", "chopsticks", "Nǐ huì yòng kuàizi ma?", "你会用筷子吗？", "Can you use chopsticks?"],
      ["wàimài", "外卖", "takeaway, food delivery", "Wǒmen jiào wàimài ba.", "我们叫外卖吧。", "Let's order takeaway."],
      ["bǎo", "饱", "full (after eating)", "Wǒ chī bǎo le.", "我吃饱了。", "I'm full."],
      ["è", "饿", "hungry", "Wǒ hěn è.", "我很饿。", "I'm very hungry."],
      ["jīròu", "鸡肉", "chicken (meat)", "Wǒ yào jīròu mǐfàn.", "我要鸡肉米饭。", "I'd like chicken with rice."],
      ["niúròu", "牛肉", "beef", "Zhè ge niúròu hěn là.", "这个牛肉很辣。", "This beef is very spicy."],
      ["tāng", "汤", "soup", "Wǒ xiǎng hē tāng.", "我想喝汤。", "I'd like some soup."],
      ["guǒzhī", "果汁", "juice", "Liǎng bēi guǒzhī.", "两杯果汁。", "Two glasses of juice."],
      ["wèidào", "味道", "taste, flavour", "Wèidào hěn hǎo.", "味道很好。", "It tastes very good."],
    ],
    grammar: [
      {
        title: "zài — “again / one more”",
        pattern: "zài + action",
        explain: "Zài (再) before an action means “again” or “one more”: Zài lái yì bēi! = One more glass! It sounds the same as zài (在, “at”) but is a different word.",
        examples: [
          ["Zài lái yì bēi!", "再来一杯！", "One more glass!"],
          ["Qǐng zài shuō yí biàn.", "请再说一遍。", "Please say it again."],
          ["Míngtiān zài lái.", "明天再来。", "Come again tomorrow."],
        ],
        builds: [
          { en: "Another glass of beer!", hz: "再来一杯啤酒！", tiles: ["Zài", "lái", "yì", "bēi", "píjiǔ"], extra: ["hái"] },
        ],
      },
      {
        title: "hái — “also / still”",
        pattern: "Person + hái + action",
        explain: "Hái has two common meanings: “also / in addition” (Wǒ hái yào… = I'd also like…) and “still” (Tā hái zài gōngsī = He's still at the office).",
        examples: [
          ["Wǒ hái yào yí ge tāng.", "我还要一个汤。", "I'd also like a soup."],
          ["Nǐ hái yào shénme?", "你还要什么？", "What else would you like?"],
          ["Tā hái zài gōngsī.", "他还在公司。", "He's still at the office."],
        ],
        builds: [
          { en: "What else would you like?", hz: "你还要什么？", tiles: ["Nǐ", "hái", "yào", "shénme"], extra: ["zài"] },
        ],
      },
      {
        title: "yìdiǎnr yě bù — “not … at all”",
        pattern: "yìdiǎnr yě bù + adjective",
        explain: "Put yìdiǎnr yě bù before a describing word to say “not at all”. Remember: bù becomes bú before a 4th-tone word, e.g. yìdiǎnr yě bú là.",
        examples: [
          ["Yìdiǎnr yě bú là.", "一点儿也不辣。", "It's not spicy at all."],
          ["Wǒ yìdiǎnr yě bú è.", "我一点儿也不饿。", "I'm not hungry at all."],
          ["Zhè ge yìdiǎnr yě bú guì.", "这个一点儿也不贵。", "This isn't expensive at all."],
        ],
        builds: [
          { en: "It's not salty at all.", hz: "一点儿也不咸。", tiles: ["Yìdiǎnr", "yě", "bù", "xián"], extra: ["hěn"] },
        ],
      },
    ],
  },

  {
    id: 27, icon: "🥂", title: "Business Dinner & Toasts", sub: "Toasts, guests, polite phrases",
    words: [
      ["gānbēi", "干杯", "cheers!", "Wèi hézuò gānbēi!", "为合作干杯！", "To our cooperation, cheers!"],
      ["jìngjiǔ", "敬酒", "to propose a toast", "Wǒ gěi nín jìngjiǔ.", "我给您敬酒。", "Let me propose a toast to you."],
      ["kèrén", "客人", "guest", "Kèrén dào le.", "客人到了。", "The guests have arrived."],
      ["zhǔrén", "主人", "host", "Zhǔrén qǐng kèrén chī fàn.", "主人请客人吃饭。", "The host treats the guests to dinner."],
      ["yāoqǐng", "邀请", "to invite; invitation", "Xièxie nín de yāoqǐng.", "谢谢您的邀请。", "Thank you for your invitation."],
      ["kèqi", "客气", "polite; to stand on ceremony", "Nín tài kèqi le.", "您太客气了。", "You're too kind."],
      ["gǎnxiè", "感谢", "to thank (formal)", "Gǎnxiè dàjiā!", "感谢大家！", "Thank you, everyone!"],
      ["bāngzhù", "帮助", "help; to help", "Xièxie nǐ de bāngzhù.", "谢谢你的帮助。", "Thank you for your help."],
      ["dàjiā", "大家", "everyone", "Dàjiā hǎo!", "大家好！", "Hello, everyone!"],
      ["róngxìng", "荣幸", "honoured", "Hěn róngxìng rènshi nín.", "很荣幸认识您。", "It's an honour to meet you."],
      ["chénggōng", "成功", "success; successful", "Zhù nǐmen chénggōng!", "祝你们成功！", "Wishing you success!"],
      ["zhù", "祝", "to wish", "Zhù nǐ hǎo yùn!", "祝你好运！", "Good luck!"],
      ["yúkuài", "愉快", "pleasant, happy", "Zhōumò yúkuài!", "周末愉快！", "Have a nice weekend!"],
      ["suíyì", "随意", "as you like (drink at your own pace)", "Wǒ gānbēi, nín suíyì.", "我干杯，您随意。", "I'll empty my glass — you drink as you like."],
      ["lǐwù", "礼物", "gift", "Zhè shì gěi nín de lǐwù.", "这是给您的礼物。", "This is a gift for you."],
      ["jǔbēi", "举杯", "to raise a glass", "Qǐng dàjiā jǔbēi!", "请大家举杯！", "Everyone, please raise your glass!"],
      ["hēzuì", "喝醉", "to get drunk", "Tā hēzuì le.", "他喝醉了。", "He's drunk."],
    ],
    grammar: [
      {
        title: "wèi … gānbēi — “to … , cheers!”",
        pattern: "Wèi + something + gānbēi!",
        explain: "Wèi means “for”. At dinners, wèi + something + gānbēi is how you make a toast: “To our cooperation — cheers!”.",
        examples: [
          ["Wèi hézuò gānbēi!", "为合作干杯！", "To cooperation, cheers!"],
          ["Wèi wǒmen de yǒuyì gānbēi!", "为我们的友谊干杯！", "To our friendship, cheers!"],
          ["Wèi jiànkāng gānbēi!", "为健康干杯！", "To good health, cheers!"],
        ],
        builds: [
          { en: "To our cooperation, cheers!", hz: "为我们的合作干杯！", tiles: ["Wèi", "wǒmen", "de", "hézuò", "gānbēi"], extra: ["zhù"] },
        ],
      },
      {
        title: "ràng — “let / have someone do”",
        pattern: "A + ràng + B + action",
        explain: "Ràng means “let” or “have (someone) do something”. Ràng wǒ… = Let me… Jīnglǐ ràng wǒ qù = The manager is sending me.",
        examples: [
          ["Ràng wǒ jièshào yíxià.", "让我介绍一下。", "Let me introduce (everyone)."],
          ["Jīnglǐ ràng wǒ qù Zhōngguó.", "经理让我去中国。", "The manager is sending me to China."],
          ["Ràng nín jiǔ děng le.", "让您久等了。", "Sorry to keep you waiting."],
        ],
        builds: [
          { en: "Let me pay the bill.", hz: "让我买单。", tiles: ["Ràng", "wǒ", "mǎidān"], extra: ["gěi"] },
        ],
      },
      {
        title: "zhù — “I wish you …”",
        pattern: "Zhù + person + wish",
        explain: "Zhù starts a good wish, like “Wishing you…”. Zhù nǐ chénggōng = Wishing you success. Perfect for the end of a dinner or an email.",
        examples: [
          ["Zhù nǐ chénggōng!", "祝你成功！", "Wishing you success!"],
          ["Zhù nín shēntǐ jiànkāng!", "祝您身体健康！", "Wishing you good health!"],
          ["Zhù nǐ yí lù shùnfēng!", "祝你一路顺风！", "Have a safe trip!"],
        ],
        builds: [
          { en: "Wishing you success!", hz: "祝你成功！", tiles: ["Zhù", "nǐ", "chénggōng"], extra: ["wèi"] },
        ],
      },
    ],
  },

  {
    id: 28, icon: "🏛️", title: "Trade Fair & Exhibitions", sub: "Booths, brands, suppliers",
    words: [
      ["zhǎnlǎnhuì", "展览会", "exhibition, trade fair", "Wǒmen qù zhǎnlǎnhuì.", "我们去展览会。", "We're going to the trade fair."],
      ["zhǎnwèi", "展位", "booth, stand", "Nǐmen de zhǎnwèi zài nǎlǐ?", "你们的展位在哪里？", "Where is your booth?"],
      ["mùlù", "目录", "catalogue", "Zhè shì wǒmen de chǎnpǐn mùlù.", "这是我们的产品目录。", "This is our product catalogue."],
      ["gōngyìngshāng", "供应商", "supplier", "Tāmen shì wǒmen de gōngyìngshāng.", "他们是我们的供应商。", "They are our supplier."],
      ["mǎijiā", "买家", "buyer", "Zhǎnlǎnhuì yǒu hěn duō mǎijiā.", "展览会有很多买家。", "There are many buyers at the fair."],
      ["pǐnpái", "品牌", "brand", "Zhè shì shénme pǐnpái?", "这是什么品牌？", "What brand is this?"],
      ["xīnpǐn", "新品", "new product", "Zhè shì wǒmen de xīnpǐn.", "这是我们的新品。", "This is our new product."],
      ["zhǎnshì", "展示", "to show, to display", "Wǒ gěi nín zhǎnshì yíxià.", "我给您展示一下。", "Let me show you."],
      ["liánxì", "联系", "to contact", "Qǐng liánxì wǒ.", "请联系我。", "Please contact me."],
      ["gǎn xìngqù", "感兴趣", "to be interested", "Wǒ duì zhè ge chǎnpǐn gǎn xìngqù.", "我对这个产品感兴趣。", "I'm interested in this product."],
      ["cānguān", "参观", "to visit (a place)", "Huānyíng cānguān wǒmen de gōngchǎng.", "欢迎参观我们的工厂。", "You're welcome to visit our factory."],
      ["jiàgébiǎo", "价格表", "price list", "Qǐng gěi wǒ jiàgébiǎo.", "请给我价格表。", "Please give me the price list."],
      ["dàibiǎo", "代表", "representative", "Tā shì gōngsī de dàibiǎo.", "他是公司的代表。", "He is the company's representative."],
      ["tèdiǎn", "特点", "feature, characteristic", "Zhè ge chǎnpǐn de tèdiǎn shì shénme?", "这个产品的特点是什么？", "What are this product's features?"],
      ["dìngzhì", "定制", "to customise", "Kěyǐ dìngzhì ma?", "可以定制吗？", "Can it be customised?"],
      ["qǐdìngliàng", "起订量", "minimum order quantity (MOQ)", "Qǐdìngliàng shì duōshao?", "起订量是多少？", "What's the minimum order quantity?"],
      ["dàilǐ", "代理", "agent, distributor", "Nǐmen zài Yàměiníyà yǒu dàilǐ ma?", "你们在亚美尼亚有代理吗？", "Do you have a distributor in Armenia?"],
      ["huǒbàn", "伙伴", "partner", "Wǒmen shì hǎo huǒbàn.", "我们是好伙伴。", "We are good partners."],
    ],
    grammar: [
      {
        title: "gēn … yìqǐ — “together with”",
        pattern: "A + gēn + B + yìqǐ + action",
        explain: "Gēn = with, yìqǐ = together. Wǒ gēn jīnglǐ yìqǐ qù = I'm going (together) with the manager. Note the action comes at the end, not in the middle like English.",
        examples: [
          ["Wǒ gēn jīnglǐ yìqǐ qù.", "我跟经理一起去。", "I'm going with the manager."],
          ["Nǐ gēn wǒ yìqǐ chī fàn ba.", "你跟我一起吃饭吧。", "Let's have a meal together."],
          ["Wǒmen yìqǐ qù zhǎnlǎnhuì.", "我们一起去展览会。", "We go to the trade fair together."],
        ],
        builds: [
          { en: "I'm going to the trade fair with my colleague.", hz: "我跟同事一起去展览会。", tiles: ["Wǒ", "gēn", "tóngshì", "yìqǐ", "qù", "zhǎnlǎnhuì"], extra: ["duì"] },
        ],
      },
      {
        title: "duì … gǎn xìngqù — “interested in”",
        pattern: "Person + duì + thing + gǎn xìngqù",
        explain: "In English the thing comes last (“interested in coffee”). In Chinese it goes in the middle: duì + thing + gǎn xìngqù. Add hěn for “very interested”.",
        examples: [
          ["Wǒ duì zhè ge chǎnpǐn gǎn xìngqù.", "我对这个产品感兴趣。", "I'm interested in this product."],
          ["Nǐ duì shénme gǎn xìngqù?", "你对什么感兴趣？", "What are you interested in?"],
          ["Tāmen duì wǒmen de pǐnpái hěn gǎn xìngqù.", "他们对我们的品牌很感兴趣。", "They're very interested in our brand."],
        ],
        builds: [
          { en: "I'm interested in your products.", hz: "我对你们的产品感兴趣。", tiles: ["Wǒ", "duì", "nǐmen", "de", "chǎnpǐn", "gǎn xìngqù"], extra: ["gēn"] },
        ],
      },
      {
        title: "chúle … yǐwài — “besides / except”",
        pattern: "Chúle + A + yǐwài, … hái / dōu …",
        explain: "Chúle … yǐwài wraps around a thing. With hái it means “besides / in addition to”; with dōu it means “except”.",
        examples: [
          ["Chúle kāfēi yǐwài, wǒmen hái mài chá.", "除了咖啡以外，我们还卖茶。", "Besides coffee, we also sell tea."],
          ["Chúle wǒ yǐwài, dōu shì Zhōngguó rén.", "除了我以外，都是中国人。", "Except for me, everyone is Chinese."],
          ["Chúle jiàgé yǐwài, hái yǒu shénme wèntí?", "除了价格以外，还有什么问题？", "Besides the price, are there any other issues?"],
        ],
        builds: [
          { en: "Besides tea, we also sell coffee.", hz: "除了茶以外，我们还卖咖啡。", tiles: ["Chúle", "chá", "yǐwài", "wǒmen", "hái", "mài", "kāfēi"], extra: ["mǎi"] },
        ],
      },
    ],
  },

  {
    id: 29, icon: "✍️", title: "Contracts & Agreements", sub: "Terms, deadlines, deposits",
    words: [
      ["tiáokuǎn", "条款", "terms, clause", "Wǒmen kàn yíxià tiáokuǎn.", "我们看一下条款。", "Let's look at the terms."],
      ["qīxiàn", "期限", "deadline, time limit", "Fùkuǎn qīxiàn shì sān shí tiān.", "付款期限是三十天。", "The payment term is 30 days."],
      ["yǒuxiào", "有效", "valid", "Zhè ge jiàgé yí ge yuè yǒuxiào.", "这个价格一个月有效。", "This price is valid for one month."],
      ["qǔxiāo", "取消", "to cancel", "Wǒmen yào qǔxiāo dìngdān.", "我们要取消订单。", "We want to cancel the order."],
      ["xiūgǎi", "修改", "to change, to revise", "Qǐng xiūgǎi hétong.", "请修改合同。", "Please revise the contract."],
      ["quèrèn", "确认", "to confirm", "Qǐng quèrèn dìngdān.", "请确认订单。", "Please confirm the order."],
      ["fùzé", "负责", "to be responsible (for)", "Shéi fùzé zhè ge dìngdān?", "谁负责这个订单？", "Who is in charge of this order?"],
      ["bǎozhèng", "保证", "to guarantee", "Wǒmen bǎozhèng zhìliàng.", "我们保证质量。", "We guarantee the quality."],
      ["lǜshī", "律师", "lawyer", "Wǒ de lǜshī kàn le hétong.", "我的律师看了合同。", "My lawyer has read the contract."],
      ["yǒuxiàoqī", "有效期", "period of validity", "Hétong de yǒuxiàoqī shì yì nián.", "合同的有效期是一年。", "The contract is valid for one year."],
      ["xiéyì", "协议", "agreement", "Zhè shì wǒmen de xiéyì.", "这是我们的协议。", "This is our agreement."],
      ["shuāngfāng", "双方", "both parties", "Shuāngfāng dōu tóngyì.", "双方都同意。", "Both parties agree."],
      ["wéiyuē", "违约", "to break a contract", "Wéiyuē yào péi qián.", "违约要赔钱。", "Breaking the contract means paying compensation."],
      ["tíqián", "提前", "in advance, ahead of time", "Qǐng tíqián fùkuǎn.", "请提前付款。", "Please pay in advance."],
      ["yánqī", "延期", "to delay, to extend", "Fāhuò yánqī le.", "发货延期了。", "The shipment has been delayed."],
    ],
    grammar: [
      {
        title: "… yǐqián / … yǐhòu — “before / after”",
        pattern: "Event + yǐqián / yǐhòu, …",
        explain: "In English “before” and “after” come first (“before the meeting”). In Chinese they come AFTER the event: kāihuì yǐhòu = after the meeting.",
        examples: [
          ["Fùkuǎn yǐqián, qǐng quèrèn dìngdān.", "付款以前，请确认订单。", "Before paying, please confirm the order."],
          ["Kāihuì yǐhòu wǒmen qù chī fàn.", "开会以后我们去吃饭。", "After the meeting we'll go and eat."],
          ["wǔ diǎn yǐqián", "五点以前", "before 5 o'clock"],
        ],
        builds: [
          { en: "After signing, we'll pay.", hz: "签字以后我们付款。", tiles: ["Qiānzì", "yǐhòu", "wǒmen", "fùkuǎn"], extra: ["yǐqián"] },
        ],
      },
      {
        title: "… de shíhou — “when …”",
        pattern: "Event + de shíhou, …",
        explain: "To say “when (something happens)”, put de shíhou AFTER the event: chī fàn de shíhou = when eating. Again, the opposite order to English.",
        examples: [
          ["Qiānzì de shíhou, lǜshī yě zài.", "签字的时候，律师也在。", "When we sign, the lawyer will be there too."],
          ["Wǒ zài Zhōngguó de shíhou hěn máng.", "我在中国的时候很忙。", "When I'm in China, I'm very busy."],
          ["Chī fàn de shíhou bié tán gōngzuò.", "吃饭的时候别谈工作。", "Don't talk about work while eating."],
        ],
        builds: [
          { en: "When I'm in China, I'm very busy.", hz: "我在中国的时候很忙。", tiles: ["Wǒ", "zài", "Zhōngguó", "de shíhou", "hěn", "máng"], extra: ["yǐhòu"] },
        ],
      },
      {
        title: "yídìng — “definitely / be sure to”",
        pattern: "Person + yídìng + action",
        explain: "Yídìng makes a promise or a strong request: Wǒmen yídìng ànshí fāhuò = We will definitely ship on time. Nǐ yídìng yào… = You must…",
        examples: [
          ["Wǒmen yídìng ànshí fāhuò.", "我们一定按时发货。", "We'll definitely ship on time."],
          ["Nǐ yídìng yào quèrèn.", "你一定要确认。", "You must confirm."],
          ["Yídìng!", "一定！", "Definitely!"],
        ],
        builds: [
          { en: "Please be sure to sign.", hz: "请一定签字。", tiles: ["Qǐng", "yídìng", "qiānzì"], extra: ["bié"] },
        ],
      },
    ],
  },

  {
    id: 30, icon: "⚠️", title: "Problems & Complaints", sub: "Mistakes, damage, refunds",
    words: [
      ["cuò", "错", "wrong", "Dìngdān cuò le.", "订单错了。", "The order is wrong."],
      ["cuòwù", "错误", "mistake, error", "Zhè shì wǒmen de cuòwù.", "这是我们的错误。", "This is our mistake."],
      ["chídào", "迟到", "to be late", "Duìbuqǐ, wǒ chídào le.", "对不起，我迟到了。", "Sorry, I'm late."],
      ["diū", "丢", "to lose", "Wǒ de hùzhào diū le.", "我的护照丢了。", "I've lost my passport."],
      ["tóusù", "投诉", "complaint; to complain", "Kèhù yào tóusù.", "客户要投诉。", "The client wants to complain."],
      ["tuìhuò", "退货", "to return goods", "Wǒmen yào tuìhuò.", "我们要退货。", "We want to return the goods."],
      ["tuìkuǎn", "退款", "refund", "Kěyǐ tuìkuǎn ma?", "可以退款吗？", "Can I get a refund?"],
      ["sǔnhuài", "损坏", "damaged; to damage", "Huò sǔnhuài le.", "货损坏了。", "The goods are damaged."],
      ["jiějué", "解决", "to solve", "Zhè ge wèntí hěn nán jiějué.", "这个问题很难解决。", "This problem is hard to solve."],
      ["dàoqiàn", "道歉", "to apologise", "Wǒ xiàng nín dàoqiàn.", "我向您道歉。", "I apologise to you."],
      ["bàoqiàn", "抱歉", "sorry (formal)", "Hěn bàoqiàn.", "很抱歉。", "I'm very sorry."],
      ["mǎshàng", "马上", "right away", "Wǒ mǎshàng lái.", "我马上来。", "I'm coming right away."],
      ["nòng", "弄", "to do, to handle (casual verb)", "Shéi nòng huài de?", "谁弄坏的？", "Who broke it?"],
      ["fāxiàn", "发现", "to discover, to notice", "Wǒmen fāxiàn yí ge wèntí.", "我们发现一个问题。", "We've found a problem."],
      ["zěnme bàn", "怎么办", "what to do?", "Huò méi dào, zěnme bàn?", "货没到，怎么办？", "The goods haven't arrived — what should we do?"],
      ["péicháng", "赔偿", "compensation; to compensate", "Nǐmen yào péicháng.", "你们要赔偿。", "You have to pay compensation."],
    ],
    grammar: [
      {
        title: "bèi — “was / got (done)”",
        pattern: "Thing + bèi + (someone) + action + le",
        explain: "Bèi works like English “was / got + -ed”: Dìngdān bèi qǔxiāo le = The order was cancelled. It's mostly used for bad news.",
        examples: [
          ["Huò bèi nòng huài le.", "货被弄坏了。", "The goods got damaged."],
          ["Wǒ de qiánbāo bèi tōu le.", "我的钱包被偷了。", "My wallet was stolen."],
          ["Dìngdān bèi qǔxiāo le.", "订单被取消了。", "The order was cancelled."],
        ],
        builds: [
          { en: "The order was cancelled.", hz: "订单被取消了。", tiles: ["Dìngdān", "bèi", "qǔxiāo", "le"], extra: ["bǎ"] },
        ],
      },
      {
        title: "méi vs bù — “didn't” vs “don't”",
        pattern: "méi + action (past) · bù + action (now / future)",
        explain: "Use méi for things that did NOT happen (“I didn't go”). Use bù for habits, wishes and the future (“I don't / won't go”).",
        examples: [
          ["Wǒ zuótiān méi qù.", "我昨天没去。", "I didn't go yesterday."],
          ["Wǒ míngtiān bú qù.", "我明天不去。", "I won't go tomorrow."],
          ["Huò hái méi dào.", "货还没到。", "The goods haven't arrived yet."],
        ],
        builds: [
          { en: "I didn't receive the goods.", hz: "我没收到货。", tiles: ["Wǒ", "méi", "shōudào", "huò"], extra: ["bù"] },
        ],
      },
      {
        title: "zěnme le? — “what happened?”",
        pattern: "Person / thing + zěnme le?",
        explain: "Zěnme le? asks “what's wrong / what happened?”. Nǐ zěnme le? = What's wrong with you? Huò zěnme le? = What happened to the goods?",
        examples: [
          ["Nǐ zěnme le?", "你怎么了？", "What's wrong?"],
          ["Huò zěnme le?", "货怎么了？", "What happened to the goods?"],
          ["Zěnme le? Yǒu wèntí ma?", "怎么了？有问题吗？", "What happened? Is there a problem?"],
        ],
        builds: [
          { en: "What happened to the order?", hz: "订单怎么了？", tiles: ["Dìngdān", "zěnme", "le"], extra: ["shénme"] },
        ],
      },
    ],
  },

  {
    id: 31, icon: "📅", title: "Planning & Schedules", sub: "Plans, appointments, next week",
    words: [
      ["dǎsuàn", "打算", "to plan to, to intend", "Wǒ dǎsuàn qù Zhōngguó.", "我打算去中国。", "I'm planning to go to China."],
      ["rìchéng", "日程", "schedule, itinerary", "Zhè shì míngtiān de rìchéng.", "这是明天的日程。", "This is tomorrow's schedule."],
      ["ānpái", "安排", "to arrange", "Wǒ lái ānpái.", "我来安排。", "I'll arrange it."],
      ["xià ge xīngqī", "下个星期", "next week", "Xià ge xīngqī wǒ qù Shànghǎi.", "下个星期我去上海。", "Next week I'm going to Shanghai."],
      ["xià ge yuè", "下个月", "next month", "Xià ge yuè fāhuò.", "下个月发货。", "We'll ship next month."],
      ["shàng ge xīngqī", "上个星期", "last week", "Shàng ge xīngqī wǒ hěn máng.", "上个星期我很忙。", "I was very busy last week."],
      ["tuīchí", "推迟", "to postpone", "Wǒmen tuīchí yí ge xīngqī.", "我们推迟一个星期。", "Let's postpone by a week."],
      ["yuē", "约", "to arrange (a time to meet)", "Wǒmen yuē ge shíjiān ba.", "我们约个时间吧。", "Let's set a time."],
      ["yùyuē", "预约", "appointment; to book", "Wǒ yùyuē le xiàwǔ sān diǎn.", "我预约了下午三点。", "I booked 3 pm."],
      ["kòng", "空", "free time", "Nǐ míngtiān yǒu kòng ma?", "你明天有空吗？", "Are you free tomorrow?"],
      ["shíjiān", "时间", "time", "Nǐ yǒu shíjiān ma?", "你有时间吗？", "Do you have time?"],
      ["jīnnián", "今年", "this year", "Jīnnián wǒmen hěn máng.", "今年我们很忙。", "We're very busy this year."],
      ["míngnián", "明年", "next year", "Míngnián wǒ qù Zhōngguó.", "明年我去中国。", "Next year I'm going to China."],
      ["qùnián", "去年", "last year", "Qùnián wǒ qù le Zhōngguó.", "去年我去了中国。", "Last year I went to China."],
      ["kāishǐ", "开始", "to start", "Jǐ diǎn kāishǐ?", "几点开始？", "What time does it start?"],
      ["jiéshù", "结束", "to end, to finish", "Kāihuì sì diǎn jiéshù.", "开会四点结束。", "The meeting ends at 4."],
    ],
    grammar: [
      {
        title: "dǎsuàn — “plan to”",
        pattern: "Person + dǎsuàn + action",
        explain: "Dǎsuàn = to plan to / to intend to. Wǒ dǎsuàn qù Zhōngguó = I plan to go to China. Time words can go before it: Wǒ míngnián dǎsuàn…",
        examples: [
          ["Wǒ dǎsuàn míngnián qù Zhōngguó.", "我打算明年去中国。", "I plan to go to China next year."],
          ["Nǐ dǎsuàn zěnme bàn?", "你打算怎么办？", "What do you plan to do?"],
          ["Wǒmen dǎsuàn xià ge yuè fāhuò.", "我们打算下个月发货。", "We plan to ship next month."],
        ],
        builds: [
          { en: "I plan to go to China next month.", hz: "我打算下个月去中国。", tiles: ["Wǒ", "dǎsuàn", "xià ge yuè", "qù", "Zhōngguó"], extra: ["huì"] },
        ],
      },
      {
        title: "huì — “will” (predicting)",
        pattern: "Person / thing + huì + action",
        explain: "Huì before an action can mean “will” when you predict the future: Míngtiān huì xià yǔ = It will rain tomorrow. (Earlier you met huì as “know how to” — same word.)",
        examples: [
          ["Míngtiān huì xià yǔ.", "明天会下雨。", "It will rain tomorrow."],
          ["Tā huì lái ma?", "他会来吗？", "Will he come?"],
          ["Huò xià ge xīngqī huì dào.", "货下个星期会到。", "The goods will arrive next week."],
        ],
        builds: [
          { en: "He will come tomorrow.", hz: "他明天会来。", tiles: ["Tā", "míngtiān", "huì", "lái"], extra: ["dǎsuàn"] },
        ],
      },
      {
        title: "xiān … ránhòu … zuìhòu … — “first … then … finally”",
        pattern: "Xiān A, ránhòu B, zuìhòu C",
        explain: "Use these to list steps in order: xiān = first, ránhòu = then, zuìhòu = finally. Great for describing a plan or an itinerary.",
        examples: [
          ["Xiān kāihuì, ránhòu chī fàn.", "先开会，然后吃饭。", "First the meeting, then dinner."],
          ["Xiān fù dìngjīn, ránhòu fāhuò.", "先付定金，然后发货。", "First pay the deposit, then we ship."],
          ["Xiān qù gōngchǎng, ránhòu qù jiǔdiàn, zuìhòu qù jīchǎng.", "先去工厂，然后去酒店，最后去机场。", "First the factory, then the hotel, finally the airport."],
        ],
        builds: [
          { en: "First the meeting, then dinner.", hz: "先开会，然后吃饭。", tiles: ["Xiān", "kāihuì", "ránhòu", "chī fàn"], extra: ["zuìhòu"] },
        ],
      },
    ],
  },
);
