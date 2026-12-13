// CHINACI levels 16–23 (same format as data.js)
LEVELS.push(
  {
    id: 16, icon: "💬", title: "Negotiating", sub: "Discuss, agree, make a deal",
    words: [
      ["tǎolùn", "讨论", "to discuss", "Wǒmen tǎolùn yíxià jiàgé.", "我们讨论一下价格。", "Let's discuss the price."],
      ["tóngyì", "同意", "to agree", "Wǒ tóngyì nǐ de jiàgé.", "我同意你的价格。", "I agree to your price."],
      ["jiēshòu", "接受", "to accept", "Zhè ge jiàgé wǒmen bù néng jiēshòu.", "这个价格我们不能接受。", "We can't accept this price."],
      ["bàojià", "报价", "quote, price offer", "Qǐng gěi wǒ yí ge bàojià.", "请给我一个报价。", "Please give me a quote."],
      ["jiàng", "降", "to lower, to drop", "Jiàgé kěyǐ jiàng yìdiǎn ma?", "价格可以降一点吗？", "Can the price come down a bit?"],
      ["zhǎng", "涨", "to rise (prices)", "Jiàgé zhǎng le.", "价格涨了。", "Prices have gone up."],
      ["zuì", "最", "most, -est", "Zhè shì zuì hǎo de jiàgé.", "这是最好的价格。", "This is the best price."],
      ["zuìhòu", "最后", "final, last", "Zhè shì zuìhòu de jiàgé.", "这是最后的价格。", "This is the final price."],
      ["chéngjiāo", "成交", "deal! / to close a deal", "Hǎo, chéngjiāo!", "好，成交！", "OK, deal!"],
      ["kǎolǜ", "考虑", "to consider, think over", "Wǒ kǎolǜ yíxià.", "我考虑一下。", "Let me think about it."],
      ["wèntí", "问题", "problem, question", "Méi wèntí!", "没问题！", "No problem!"],
      ["tiáojiàn", "条件", "condition, terms", "Nǐmen de tiáojiàn shì shénme?", "你们的条件是什么？", "What are your terms?"],
      ["rúguǒ", "如果", "if", "Rúguǒ nǐ mǎi yì qiān ge, jiù piányi yìdiǎn.", "如果你买一千个，就便宜一点。", "If you buy 1,000, it's a bit cheaper."],
      ["bǐ", "比", "than (for comparing)", "Zhè ge bǐ nà ge guì.", "这个比那个贵。", "This one is more expensive than that one."],
      ["jiù", "就", "then (in that case)", "Rúguǒ nǐ tóngyì, wǒmen jiù fāhuò.", "如果你同意，我们就发货。", "If you agree, then we'll ship."],
      ["gōngdao", "公道", "fair (price)", "Zhè ge jiàgé hěn gōngdao.", "这个价格很公道。", "This price is fair."],
      ["ràngbù", "让步", "to make a concession", "Wǒmen yǐjīng ràngbù le.", "我们已经让步了。", "We've already made a concession."],
      ["shāngliang", "商量", "to talk over, consult", "Wǒ gēn jīnglǐ shāngliang yíxià.", "我跟经理商量一下。", "I'll talk it over with the manager."],
    ],
    grammar: [
      {
        title: "bǐ — comparing two things",
        pattern: "A + bǐ + B + adjective",
        explain: "To say A is more ___ than B, put bǐ between them, then the describing word. Don't add hěn: Zhè ge bǐ nà ge guì — never “bǐ nà ge hěn guì”.",
        examples: [
          ["Zhè ge bǐ nà ge guì.", "这个比那个贵。", "This one is more expensive than that one."],
          ["Nǐmen de jiàgé bǐ tāmen de piányi.", "你们的价格比他们的便宜。", "Your price is cheaper than theirs."],
          ["Fēijī bǐ dìtiě kuài.", "飞机比地铁快。", "Planes are faster than the metro."],
        ],
        builds: [
          { en: "This one is cheaper than that one.", hz: "这个比那个便宜。", tiles: ["Zhè ge", "bǐ", "nà ge", "piányi"], extra: ["hěn"] },
        ],
      },
      {
        title: "rúguǒ … jiù … — if … then …",
        pattern: "rúguǒ + condition, (person) + jiù + result",
        explain: "Rúguǒ = if. In the second half put jiù right before the action, like “then”. The person comes before jiù, not after.",
        examples: [
          ["Rúguǒ nǐ mǎi yì qiān ge, wǒmen jiù gěi nǐ zhékòu.", "如果你买一千个，我们就给你折扣。", "If you buy 1,000, we'll give you a discount."],
          ["Rúguǒ jiàgé hǎo, wǒ jiù mǎi.", "如果价格好，我就买。", "If the price is good, I'll buy."],
          ["Rúguǒ nǐ máng, wǒmen jiù míngtiān tǎolùn.", "如果你忙，我们就明天讨论。", "If you're busy, we'll discuss it tomorrow."],
        ],
        builds: [
          { en: "If the price is good, I'll buy.", hz: "如果价格好，我就买。", tiles: ["Rúguǒ", "jiàgé", "hǎo", "wǒ", "jiù", "mǎi"], extra: ["bǐ"] },
        ],
      },
      {
        title: "zuì — the most",
        pattern: "zuì + adjective",
        explain: "Put zuì before a describing word to make “the most / the -est”: zuì hǎo = the best, zuì piányi = the cheapest.",
        examples: [
          ["Zhè shì zuì hǎo de jiàgé.", "这是最好的价格。", "This is the best price."],
          ["Nǎ ge zuì piányi?", "哪个最便宜？", "Which one is the cheapest?"],
          ["Tā de chǎnpǐn zuì guì.", "他的产品最贵。", "His products are the most expensive."],
        ],
        builds: [
          { en: "Which one is the cheapest?", hz: "哪个最便宜？", tiles: ["Nǎ ge", "zuì", "piányi"], extra: ["bǐ"] },
        ],
      },
    ],
  },

  {
    id: 17, icon: "🔍", title: "Quality & Specifications", sub: "Quality, size, weight, packaging",
    words: [
      ["zhìliàng", "质量", "quality", "Zhìliàng hěn hǎo.", "质量很好。", "The quality is very good."],
      ["biāozhǔn", "标准", "standard", "Nǐmen de biāozhǔn shì shénme?", "你们的标准是什么？", "What is your standard?"],
      ["chǐcùn", "尺寸", "dimensions, measurements", "Qǐng gěi wǒ chǐcùn.", "请给我尺寸。", "Please give me the dimensions."],
      ["zhòngliàng", "重量", "weight", "Zhòngliàng shì duōshao?", "重量是多少？", "What's the weight?"],
      ["gōngjīn", "公斤", "kilogram", "Zhè ge shí gōngjīn.", "这个十公斤。", "This one is 10 kg."],
      ["dūn", "吨", "ton", "Wǒmen yào èr shí dūn.", "我们要二十吨。", "We want 20 tons."],
      ["cáiliào", "材料", "material", "Zhè shì shénme cáiliào?", "这是什么材料？", "What material is this?"],
      ["yánsè", "颜色", "color", "Nǐ xǐhuan shénme yánsè?", "你喜欢什么颜色？", "What color do you like?"],
      ["bāozhuāng", "包装", "packaging", "Bāozhuāng tài dà le.", "包装太大了。", "The packaging is too big."],
      ["xínghào", "型号", "model, type", "Nǐ yào nǎ ge xínghào?", "你要哪个型号？", "Which model do you want?"],
      ["jiǎnchá", "检查", "to check, inspect", "Wǒmen jiǎnchá yíxià.", "我们检查一下。", "We'll check it."],
      ["zhèngshū", "证书", "certificate", "Nǐmen yǒu zhèngshū ma?", "你们有证书吗？", "Do you have certificates?"],
      ["zhòng", "重", "heavy", "Zhè ge hěn zhòng.", "这个很重。", "This is heavy."],
      ["qīng", "轻", "light (not heavy)", "Zhè ge bāozhuāng hěn qīng.", "这个包装很轻。", "This packaging is light."],
      ["hégé", "合格", "up to standard, passes inspection", "Zhè ge chǎnpǐn bù hégé.", "这个产品不合格。", "This product doesn't meet the standard."],
      ["jiēshi", "结实", "sturdy, strong", "Bāozhuāng hěn jiēshi.", "包装很结实。", "The packaging is sturdy."],
      ["huài", "坏", "broken, bad", "Yǒu sān ge huài le.", "有三个坏了。", "Three of them are broken."],
    ],
    grammar: [
      {
        title: "adjective + de + noun",
        pattern: "describing word + de + thing",
        explain: "To put a describing word in front of a thing, link them with de: hǎo de chǎnpǐn = good products. Very short common pairs can skip de, like hǎo rén.",
        examples: [
          ["hǎo de chǎnpǐn", "好的产品", "good products"],
          ["hěn zhòng de bāozhuāng", "很重的包装", "very heavy packaging"],
          ["Wǒ yào piányi de xínghào.", "我要便宜的型号。", "I want the cheap model."],
        ],
        builds: [
          { en: "I want the cheap model.", hz: "我要便宜的型号。", tiles: ["Wǒ", "yào", "piányi", "de", "xínghào"], extra: ["hěn"] },
        ],
      },
      {
        title: "yòu … yòu … — both … and …",
        pattern: "yòu + adjective + yòu + adjective",
        explain: "To say something is two things at once, put yòu before each describing word: yòu hǎo yòu piányi = good AND cheap.",
        examples: [
          ["Zhè ge chǎnpǐn yòu hǎo yòu piányi.", "这个产品又好又便宜。", "This product is good and cheap."],
          ["Bāozhuāng yòu qīng yòu jiēshi.", "包装又轻又结实。", "The packaging is light and sturdy."],
          ["Zhè ge cài yòu là yòu hǎochī.", "这个菜又辣又好吃。", "This dish is spicy and tasty."],
        ],
        builds: [
          { en: "The packaging is light and sturdy.", hz: "包装又轻又结实。", tiles: ["Bāozhuāng", "yòu qīng", "yòu jiēshi"], extra: ["hěn"] },
        ],
      },
      {
        title: "bú tài — not very",
        pattern: "bú tài + adjective",
        explain: "Bú tài softens a negative: bú tài hǎo = not very good. It's more polite than a plain bù hǎo — handy for feedback to suppliers. (Bù becomes bú because tài is 4th tone.)",
        examples: [
          ["Zhìliàng bú tài hǎo.", "质量不太好。", "The quality isn't very good."],
          ["Zhè ge yánsè bú tài hǎo.", "这个颜色不太好。", "This color isn't great."],
          ["Jiàgé bú tài guì.", "价格不太贵。", "The price isn't too expensive."],
        ],
        builds: [
          { en: "The quality isn't very good.", hz: "质量不太好。", tiles: ["Zhìliàng", "bú", "tài", "hǎo"], extra: ["hěn"] },
        ],
      },
    ],
  },

  {
    id: 18, icon: "🚢", title: "Logistics & Shipping", sub: "Ports, containers, delivery",
    words: [
      ["chuán", "船", "ship, boat", "Huò zài chuán shang.", "货在船上。", "The goods are on the ship."],
      ["gǎngkǒu", "港口", "port", "Gǎngkǒu hěn máng.", "港口很忙。", "The port is busy."],
      ["jízhuāngxiāng", "集装箱", "container (shipping)", "Yí ge jízhuāngxiāng duōshao qián?", "一个集装箱多少钱？", "How much is one container?"],
      ["kǎchē", "卡车", "truck", "Kǎchē zài cāngkù.", "卡车在仓库。", "The truck is at the warehouse."],
      ["cāngkù", "仓库", "warehouse", "Huò zài cāngkù li.", "货在仓库里。", "The goods are in the warehouse."],
      ["sònghuò", "送货", "to deliver (goods)", "Nǐmen míngtiān sònghuò ma?", "你们明天送货吗？", "Do you deliver tomorrow?"],
      ["dàodá", "到达", "to arrive (formal)", "Huò shénme shíhou dàodá?", "货什么时候到达？", "When will the goods arrive?"],
      ["yùnshū", "运输", "transport, shipping", "Yùnshū hěn guì.", "运输很贵。", "Transport is expensive."],
      ["gēnzōng", "跟踪", "to track", "Wǒ kěyǐ gēnzōng huò ma?", "我可以跟踪货吗？", "Can I track the goods?"],
      ["kuài", "快", "fast, quick", "Fēijī hěn kuài.", "飞机很快。", "Planes are fast."],
      ["màn", "慢", "slow", "Chuán hěn màn.", "船很慢。", "Ships are slow."],
      ["dàgài", "大概", "about, probably", "Dàgài shí tiān.", "大概十天。", "About ten days."],
      ["kuàidì", "快递", "express delivery, courier", "Kuàidì dào le.", "快递到了。", "The parcel has arrived."],
      ["hái", "还", "still, yet", "Huò hái zài gǎngkǒu.", "货还在港口。", "The goods are still at the port."],
      ["zhuāng", "装", "to load, pack", "Wǒmen jīntiān zhuāng huò.", "我们今天装货。", "We're loading the goods today."],
      ["xiè", "卸", "to unload", "Zài gǎngkǒu xiè huò.", "在港口卸货。", "Unload the goods at the port."],
      ["hǎiyùn", "海运", "sea freight", "Hǎiyùn bǐ kōngyùn piányi.", "海运比空运便宜。", "Sea freight is cheaper than air freight."],
      ["kōngyùn", "空运", "air freight", "Kōngyùn hěn kuài.", "空运很快。", "Air freight is fast."],
    ],
    grammar: [
      {
        title: "hái méi … ne — not yet",
        pattern: "hái méi + action + (ne)",
        explain: "To say something hasn't happened yet, put hái méi before the action and ne at the end. It suggests it will happen later. Don't add le here.",
        examples: [
          ["Huò hái méi dào ne.", "货还没到呢。", "The goods haven't arrived yet."],
          ["Wǒmen hái méi fāhuò ne.", "我们还没发货呢。", "We haven't shipped yet."],
          ["Tā hái méi fùkuǎn ne.", "他还没付款呢。", "He hasn't paid yet."],
        ],
        builds: [
          { en: "The goods haven't arrived yet.", hz: "货还没到呢。", tiles: ["Huò", "hái", "méi", "dào", "ne"], extra: ["le"] },
        ],
      },
      {
        title: "shénme shíhou — when?",
        pattern: "Person + shénme shíhou + action?",
        explain: "Shénme shíhou = “what time / when”. Like other time words it goes BEFORE the action. To answer, just swap in the time: Wǒmen xīngqī sān fāhuò.",
        examples: [
          ["Nǐmen shénme shíhou fāhuò?", "你们什么时候发货？", "When will you ship?"],
          ["Chuán shénme shíhou dàodá?", "船什么时候到达？", "When does the ship arrive?"],
          ["Wǒmen xīngqī sān fāhuò.", "我们星期三发货。", "We ship on Wednesday."],
        ],
        builds: [
          { en: "When does the ship arrive?", hz: "船什么时候到达？", tiles: ["Chuán", "shénme", "shíhou", "dàodá"], extra: ["nǎlǐ"] },
        ],
      },
      {
        title: "zài + place + action",
        pattern: "Person + zài + place + action",
        explain: "The place where something happens goes BEFORE the action, not at the end like in English — literally “We at the port unload goods”: Wǒmen zài gǎngkǒu xiè huò.",
        examples: [
          ["Wǒmen zài gǎngkǒu xiè huò.", "我们在港口卸货。", "We unload the goods at the port."],
          ["Tā zài cāngkù gōngzuò.", "他在仓库工作。", "He works in the warehouse."],
          ["Wǒ zài gōngsī chī fàn.", "我在公司吃饭。", "I eat at the office."],
        ],
        builds: [
          { en: "He works in the warehouse.", hz: "他在仓库工作。", tiles: ["Tā", "zài", "cāngkù", "gōngzuò"], extra: ["qù"] },
        ],
      },
    ],
  },

  {
    id: 19, icon: "📄", title: "Customs & Documents", sub: "Customs, invoices, taxes, signing",
    words: [
      ["hǎiguān", "海关", "customs", "Huò zài hǎiguān.", "货在海关。", "The goods are at customs."],
      ["wénjiàn", "文件", "document, file", "Wénjiàn zài nǎlǐ?", "文件在哪里？", "Where are the documents?"],
      ["qiānzhèng", "签证", "visa", "Wǒ xūyào qiānzhèng ma?", "我需要签证吗？", "Do I need a visa?"],
      ["shuì", "税", "tax", "Yǒu shuì ma?", "有税吗？", "Is there tax?"],
      ["shēnbào", "申报", "to declare (at customs)", "Huò xūyào shēnbào.", "货需要申报。", "The goods must be declared."],
      ["jìnkǒu", "进口", "to import", "Wǒmen jìnkǒu kāfēi.", "我们进口咖啡。", "We import coffee."],
      ["chūkǒu", "出口", "to export", "Wǒmen chūkǒu dào Zhōngguó.", "我们出口到中国。", "We export to China."],
      ["qiānzì", "签字", "to sign (your name)", "Qǐng zài zhèlǐ qiānzì.", "请在这里签字。", "Please sign here."],
      ["gàizhāng", "盖章", "to stamp (with the company seal)", "Hétong xūyào gàizhāng.", "合同需要盖章。", "The contract needs a stamp."],
      ["fùyìn", "复印", "to photocopy", "Qǐng fùyìn zhè ge wénjiàn.", "请复印这个文件。", "Please copy this document."],
      ["tián", "填", "to fill in (a form)", "Qǐng tián zhè zhāng biǎo.", "请填这张表。", "Please fill in this form."],
      ["biǎo", "表", "form (to fill in)", "Biǎo zài nàlǐ.", "表在那里。", "The form is over there."],
      ["xūyào", "需要", "to need", "Nǐ xūyào shénme?", "你需要什么？", "What do you need?"],
      ["bìxū", "必须", "must", "Nǐ bìxū qiānzì.", "你必须签字。", "You must sign."],
      ["děi", "得", "to have to", "Wǒ děi qù hǎiguān.", "我得去海关。", "I have to go to customs."],
      ["bié", "别", "don't", "Bié zǒu!", "别走！", "Don't go!"],
      ["shǒuxù", "手续", "procedures, paperwork", "Shǒuxù hěn duō.", "手续很多。", "There's a lot of paperwork."],
      ["guānshuì", "关税", "customs duty", "Guānshuì hěn gāo.", "关税很高。", "Customs duties are high."],
    ],
    grammar: [
      {
        title: "xūyào — need (to)",
        pattern: "Person + xūyào + thing / action",
        explain: "Xūyào works like “need” in English: before a thing (xūyào qiānzhèng = need a visa) or before an action (xūyào qiānzì = need to sign).",
        examples: [
          ["Wǒ xūyào qiānzhèng.", "我需要签证。", "I need a visa."],
          ["Huò xūyào shēnbào.", "货需要申报。", "The goods need to be declared."],
          ["Nǐ xūyào shénme wénjiàn?", "你需要什么文件？", "Which documents do you need?"],
        ],
        builds: [
          { en: "I need a visa.", hz: "我需要签证。", tiles: ["Wǒ", "xūyào", "qiānzhèng"], extra: ["shì"] },
        ],
      },
      {
        title: "děi / bìxū — must, have to",
        pattern: "Person + děi / bìxū + action",
        explain: "Both mean “have to”. Děi is relaxed and spoken; bìxū is stronger and more formal — like “must” in rules and contracts.",
        examples: [
          ["Wǒ děi qù hǎiguān.", "我得去海关。", "I have to go to customs."],
          ["Nǐ bìxū qiānzì.", "你必须签字。", "You must sign."],
          ["Hétong bìxū gàizhāng.", "合同必须盖章。", "The contract must be stamped."],
        ],
        builds: [
          { en: "You must sign.", hz: "你必须签字。", tiles: ["Nǐ", "bìxū", "qiānzì"], extra: ["bié"] },
        ],
      },
      {
        title: "bié — don't",
        pattern: "bié + action",
        explain: "Bié tells someone NOT to do something: Bié zǒu! = Don't go! Add qǐng to make it polite: Qǐng bié… = Please don't…",
        examples: [
          ["Bié zǒu!", "别走！", "Don't go!"],
          ["Bié fùkuǎn.", "别付款。", "Don't pay."],
          ["Qǐng bié gàizhāng.", "请别盖章。", "Please don't stamp it."],
        ],
        builds: [
          { en: "Please don't go.", hz: "请别走。", tiles: ["Qǐng", "bié", "zǒu"], extra: ["bù"] },
        ],
      },
    ],
  },

  {
    id: 20, icon: "💳", title: "Money & Banking", sub: "Accounts, transfers, currencies",
    words: [
      ["zhànghù", "账户", "bank account", "Qǐng gěi wǒ nǐ de zhànghù.", "请给我你的账户。", "Please give me your account details."],
      ["zhuǎnzhàng", "转账", "to transfer money", "Wǒ jīntiān zhuǎnzhàng.", "我今天转账。", "I'll transfer the money today."],
      ["měiyuán", "美元", "US dollar", "Wǔ qiān měiyuán.", "五千美元。", "5,000 US dollars."],
      ["rénmínbì", "人民币", "RMB, Chinese yuan", "Wǒ yǒu rénmínbì.", "我有人民币。", "I have RMB."],
      ["ōuyuán", "欧元", "euro", "Sān bǎi ōuyuán.", "三百欧元。", "300 euros."],
      ["cún", "存", "to deposit, save", "Wǒ qù yínháng cún qián.", "我去银行存钱。", "I'm going to the bank to deposit money."],
      ["qǔ", "取", "to withdraw, take out", "Wǒ yào qǔ qián.", "我要取钱。", "I need to withdraw money."],
      ["huā", "花", "to spend", "Wǒ huā le hěn duō qián.", "我花了很多钱。", "I spent a lot of money."],
      ["yígòng", "一共", "in total, altogether", "Yígòng duōshao qián?", "一共多少钱？", "How much in total?"],
      ["huìlǜ", "汇率", "exchange rate", "Jīntiān de huìlǜ shì duōshao?", "今天的汇率是多少？", "What's today's exchange rate?"],
      ["shǒuxùfèi", "手续费", "fee, service charge", "Yǒu shǒuxùfèi ma?", "有手续费吗？", "Is there a fee?"],
      ["língqián", "零钱", "small change (coins)", "Nǐ yǒu língqián ma?", "你有零钱吗？", "Do you have small change?"],
      ["zhǐ", "只", "only", "Wǒ zhǐ yǒu měiyuán.", "我只有美元。", "I only have US dollars."],
      ["huòzhě", "或者", "or (in statements)", "Měiyuán huòzhě ōuyuán dōu kěyǐ.", "美元或者欧元都可以。", "US dollars or euros are both fine."],
      ["shōu", "收", "to receive, accept", "Nǐmen shōu měiyuán ma?", "你们收美元吗？", "Do you accept US dollars?"],
      ["dìngjīn", "定金", "deposit (down payment)", "Wǒmen yǐjīng fù le dìngjīn.", "我们已经付了定金。", "We've already paid the deposit."],
      ["wěikuǎn", "尾款", "balance payment (the rest)", "Wěikuǎn míngtiān fù.", "尾款明天付。", "The balance will be paid tomorrow."],
      ["jiè", "借", "to borrow, lend", "Kěyǐ jiè wǒ yìdiǎn qián ma?", "可以借我一点钱吗？", "Can you lend me some money?"],
    ],
    grammar: [
      {
        title: "zhǐ — only",
        pattern: "Person + zhǐ + action",
        explain: "Zhǐ goes before the action, not before the thing: Wǒ zhǐ yǒu měiyuán = I only have US dollars (literally “I only have dollars”).",
        examples: [
          ["Wǒ zhǐ yǒu měiyuán.", "我只有美元。", "I only have US dollars."],
          ["Wǒmen zhǐ shōu rénmínbì.", "我们只收人民币。", "We only accept RMB."],
          ["Tā zhǐ hē chá.", "他只喝茶。", "He only drinks tea."],
        ],
        builds: [
          { en: "We only accept RMB.", hz: "我们只收人民币。", tiles: ["Wǒmen", "zhǐ", "shōu", "rénmínbì"], extra: ["dōu"] },
        ],
      },
      {
        title: "yígòng — in total",
        pattern: "yígòng + amount / action",
        explain: "Yígòng means “altogether”. Put it before the number or the action: Yígòng wǔ bǎi kuài = 500 yuan in total.",
        examples: [
          ["Yígòng duōshao qián?", "一共多少钱？", "How much is it in total?"],
          ["Yígòng wǔ bǎi kuài.", "一共五百块。", "500 yuan in total."],
          ["Wǒmen yígòng yǒu sān ge zhànghù.", "我们一共有三个账户。", "We have three accounts in total."],
        ],
        builds: [
          { en: "How much is it in total?", hz: "一共多少钱？", tiles: ["Yígòng", "duōshao", "qián"], extra: ["jǐ"] },
        ],
      },
      {
        title: "huòzhě — or (in statements)",
        pattern: "A + huòzhě + B",
        explain: "Use huòzhě for “or” when you're stating options, not asking: Měiyuán huòzhě ōuyuán dōu kěyǐ. (In questions Chinese uses háishi instead.)",
        examples: [
          ["Měiyuán huòzhě ōuyuán dōu kěyǐ.", "美元或者欧元都可以。", "US dollars or euros are both fine."],
          ["Wǒ xīngqī yī huòzhě xīngqī èr zhuǎnzhàng.", "我星期一或者星期二转账。", "I'll transfer on Monday or Tuesday."],
          ["Wǒmen zuò fēijī huòzhě zuò chuán.", "我们坐飞机或者坐船。", "We'll go by plane or by ship."],
        ],
        builds: [
          { en: "I'll transfer on Monday or Tuesday.", hz: "我星期一或者星期二转账。", tiles: ["Wǒ", "xīngqī yī", "huòzhě", "xīngqī èr", "zhuǎnzhàng"], extra: ["háishi"] },
        ],
      },
    ],
  },

  {
    id: 21, icon: "🖇️", title: "Office & Tools", sub: "Computer, printing, reports",
    words: [
      ["bàngōngshì", "办公室", "office (room)", "Jīnglǐ zài bàngōngshì.", "经理在办公室。", "The manager is in the office."],
      ["diànnǎo", "电脑", "computer", "Wǒ de diànnǎo huài le.", "我的电脑坏了。", "My computer is broken."],
      ["dǎyìnjī", "打印机", "printer", "Dǎyìnjī zài nàlǐ.", "打印机在那里。", "The printer is over there."],
      ["dǎyìn", "打印", "to print", "Qǐng dǎyìn hétong.", "请打印合同。", "Please print the contract."],
      ["zīliào", "资料", "materials, information", "Zīliào zhǔnbèi hǎo le.", "资料准备好了。", "The materials are ready."],
      ["zhuōzi", "桌子", "desk, table", "Wénjiàn zài zhuōzi shang.", "文件在桌子上。", "The documents are on the desk."],
      ["bǐ", "笔", "pen", "Yǒu bǐ ma?", "有笔吗？", "Do you have a pen?"],
      ["huìyìshì", "会议室", "meeting room", "Wǒmen zài huìyìshì kāihuì.", "我们在会议室开会。", "We meet in the meeting room."],
      ["wán", "完", "to finish", "Wǒ chī wán le.", "我吃完了。", "I've finished eating."],
      ["zhǔnbèi", "准备", "to prepare, get ready", "Wǒmen zhǔnbèi kāihuì.", "我们准备开会。", "We're getting ready for the meeting."],
      ["jìhuà", "计划", "plan", "Nǐ de jìhuà shì shénme?", "你的计划是什么？", "What's your plan?"],
      ["bàogào", "报告", "report", "Bàogào zài wǒ de diànnǎo li.", "报告在我的电脑里。", "The report is on my computer."],
      ["bǎ", "把", "(puts the thing before the action)", "Qǐng bǎ bàogào gěi wǒ.", "请把报告给我。", "Please give me the report."],
      ["bǐjìběn", "笔记本", "notebook; laptop", "Wǒ de bǐjìběn zài bàngōngshì.", "我的笔记本在办公室。", "My laptop is in the office."],
      ["wánchéng", "完成", "to complete", "Gōngzuò wánchéng le.", "工作完成了。", "The work is done."],
      ["ànshí", "按时", "on time", "Tā ànshí lái le.", "他按时来了。", "He came on time."],
      ["mìshū", "秘书", "secretary", "Tā shì wǒ de mìshū.", "她是我的秘书。", "She is my secretary."],
      ["kāi", "开", "to turn on, open", "Qǐng kāi diànnǎo.", "请开电脑。", "Please turn on the computer."],
    ],
    grammar: [
      {
        title: "bǎ — doing something to a thing",
        pattern: "Person + bǎ + thing + action",
        explain: "Bǎ lets you put the thing BEFORE the action, to focus on what happens to it. Very common in requests: Qǐng bǎ bàogào gěi wǒ = Please give me the report.",
        examples: [
          ["Qǐng bǎ bàogào gěi wǒ.", "请把报告给我。", "Please give me the report."],
          ["Wǒ bǎ hétong dǎyìn le.", "我把合同打印了。", "I printed the contract."],
          ["Tā bǎ kāfēi hē le.", "他把咖啡喝了。", "He drank the coffee."],
        ],
        builds: [
          { en: "Please give me the report.", hz: "请把报告给我。", tiles: ["Qǐng", "bǎ", "bàogào", "gěi", "wǒ"], extra: ["zài"] },
        ],
      },
      {
        title: "action + wán — finish doing",
        pattern: "action + wán (+ le)",
        explain: "Add wán right after an action to say it's finished: chī wán = finish eating, dǎyìn wán = finish printing. Add le when it's already done.",
        examples: [
          ["Wǒ chī wán le.", "我吃完了。", "I've finished eating."],
          ["Bàogào dǎyìn wán le.", "报告打印完了。", "The report has finished printing."],
          ["Nǐ hē wán le ma?", "你喝完了吗？", "Have you finished your drink?"],
        ],
        builds: [
          { en: "I've finished eating.", hz: "我吃完了。", tiles: ["Wǒ", "chī", "wán", "le"], extra: ["hǎo"] },
        ],
      },
      {
        title: "action + hǎo — done and ready",
        pattern: "action + hǎo (+ le)",
        explain: "Hǎo after an action means it's done properly and ready: zhǔnbèi hǎo le = all prepared. Compare: wán = finished; hǎo = finished AND ready to use.",
        examples: [
          ["Zīliào zhǔnbèi hǎo le.", "资料准备好了。", "The materials are ready."],
          ["Hétong dǎyìn hǎo le.", "合同打印好了。", "The contract is printed and ready."],
          ["Nǐ zhǔnbèi hǎo le ma?", "你准备好了吗？", "Are you ready?"],
        ],
        builds: [
          { en: "Are you ready?", hz: "你准备好了吗？", tiles: ["Nǐ", "zhǔnbèi", "hǎo", "le", "ma"], extra: ["wán"] },
        ],
      },
    ],
  },

  {
    id: 22, icon: "🩺", title: "Health & Body", sub: "Feeling sick, doctor, medicine",
    words: [
      ["bìng", "病", "illness; to be sick", "Tā bìng le.", "他病了。", "He's sick."],
      ["yīshēng", "医生", "doctor", "Wǒ yào kàn yīshēng.", "我要看医生。", "I need to see a doctor."],
      ["yīyuàn", "医院", "hospital", "Yīyuàn zài nǎlǐ?", "医院在哪里？", "Where is the hospital?"],
      ["yào", "药", "medicine", "Nǐ chī yào le ma?", "你吃药了吗？", "Have you taken your medicine?"],
      ["tóu", "头", "head", "Wǒ tóu téng.", "我头疼。", "I have a headache."],
      ["dùzi", "肚子", "stomach, belly", "Wǒ dùzi téng.", "我肚子疼。", "I have a stomachache."],
      ["téng", "疼", "to hurt, ache", "Nǎlǐ téng?", "哪里疼？", "Where does it hurt?"],
      ["lèi", "累", "tired", "Wǒ jīntiān hěn lèi.", "我今天很累。", "I'm tired today."],
      ["gǎnmào", "感冒", "a cold; to catch a cold", "Wǒ gǎnmào le.", "我感冒了。", "I've caught a cold."],
      ["fāshāo", "发烧", "to have a fever", "Nǐ fāshāo ma?", "你发烧吗？", "Do you have a fever?"],
      ["jiànkāng", "健康", "healthy, health", "Tā hěn jiànkāng.", "他很健康。", "He is very healthy."],
      ["shūfu", "舒服", "comfortable, feeling well", "Wǒ bù shūfu.", "我不舒服。", "I don't feel well."],
      ["yīnggāi", "应该", "should", "Nǐ yīnggāi qù yīyuàn.", "你应该去医院。", "You should go to the hospital."],
      ["yīnwèi", "因为", "because", "Yīnwèi wǒ gǎnmào le, suǒyǐ bú qù gōngsī.", "因为我感冒了，所以不去公司。", "I have a cold, so I'm not going to the office."],
      ["suǒyǐ", "所以", "so, therefore", "Tā hěn lèi, suǒyǐ xiūxi le.", "他很累，所以休息了。", "He was tired, so he rested."],
      ["yǎnjing", "眼睛", "eye(s)", "Wǒ de yǎnjing hěn lèi.", "我的眼睛很累。", "My eyes are tired."],
      ["shēntǐ", "身体", "body, health", "Nǐ shēntǐ hǎo ma?", "你身体好吗？", "How's your health?"],
      ["yǒu diǎnr", "有点儿", "a bit (for negative things)", "Wǒ yǒu diǎnr lèi.", "我有点儿累。", "I'm a bit tired."],
    ],
    grammar: [
      {
        title: "yǒu diǎnr + adjective — a bit (too)",
        pattern: "yǒu diǎnr + adjective",
        explain: "Yǒu diǎnr before a describing word means “a bit”, usually for something unpleasant: Wǒ yǒu diǎnr lèi = I'm a bit tired. Don't mix it up with yìdiǎn, which comes AFTER the word.",
        examples: [
          ["Wǒ yǒu diǎnr lèi.", "我有点儿累。", "I'm a bit tired."],
          ["Jiàgé yǒu diǎnr guì.", "价格有点儿贵。", "The price is a bit high."],
          ["Zhè ge cài yǒu diǎnr là.", "这个菜有点儿辣。", "This dish is a bit spicy."],
        ],
        builds: [
          { en: "The price is a bit high.", hz: "价格有点儿贵。", tiles: ["Jiàgé", "yǒu diǎnr", "guì"], extra: ["yìdiǎn"] },
        ],
      },
      {
        title: "yīnwèi … suǒyǐ … — because … so …",
        pattern: "yīnwèi + reason, suǒyǐ + result",
        explain: "English uses “because” OR “so”, but Chinese happily uses both together: Yīnwèi wǒ bìng le, suǒyǐ bù lái. You can also drop either one.",
        examples: [
          ["Yīnwèi wǒ bìng le, suǒyǐ bù lái.", "因为我病了，所以不来。", "I'm sick, so I'm not coming."],
          ["Yīnwèi tài guì, suǒyǐ wǒ bù mǎi.", "因为太贵，所以我不买。", "It's too expensive, so I won't buy it."],
          ["Tā hěn lèi, suǒyǐ xiūxi le.", "他很累，所以休息了。", "He was tired, so he rested."],
        ],
        builds: [
          { en: "It's too expensive, so I won't buy it.", hz: "因为太贵，所以我不买。", tiles: ["Yīnwèi", "tài", "guì", "suǒyǐ", "wǒ", "bù", "mǎi"], extra: ["rúguǒ"] },
        ],
      },
      {
        title: "yīnggāi — should",
        pattern: "Person + yīnggāi + action",
        explain: "Yīnggāi = should. Put it before the action. “Shouldn't” is bù yīnggāi.",
        examples: [
          ["Nǐ yīnggāi xiūxi.", "你应该休息。", "You should rest."],
          ["Nǐ yīnggāi qù yīyuàn.", "你应该去医院。", "You should go to the hospital."],
          ["Nǐ bù yīnggāi hē píjiǔ.", "你不应该喝啤酒。", "You shouldn't drink beer."],
        ],
        builds: [
          { en: "You should see a doctor.", hz: "你应该看医生。", tiles: ["Nǐ", "yīnggāi", "kàn", "yīshēng"], extra: ["bié"] },
        ],
      },
    ],
  },

  {
    id: 23, icon: "🎾", title: "Hobbies & Free Time", sub: "Sports, music, films, weekends",
    words: [
      ["pǎobù", "跑步", "to run, jog", "Wǒ měi tiān pǎobù.", "我每天跑步。", "I run every day."],
      ["yóuyǒng", "游泳", "to swim", "Nǐ huì yóuyǒng ma?", "你会游泳吗？", "Can you swim?"],
      ["yīnyuè", "音乐", "music", "Nǐ xǐhuan shénme yīnyuè?", "你喜欢什么音乐？", "What music do you like?"],
      ["tīng", "听", "to listen", "Wǒ zài tīng yīnyuè.", "我在听音乐。", "I'm listening to music."],
      ["diànyǐng", "电影", "film, movie", "Wǒmen qù kàn diànyǐng ba.", "我们去看电影吧。", "Let's go see a movie."],
      ["kàn shū", "看书", "to read (books)", "Wǎnshang wǒ kàn shū.", "晚上我看书。", "I read in the evening."],
      ["wánr", "玩儿", "to play, have fun", "Zhōumò wǒmen qù wánr.", "周末我们去玩儿。", "We're going out to have fun at the weekend."],
      ["tī zúqiú", "踢足球", "to play football", "Tā xǐhuan tī zúqiú.", "他喜欢踢足球。", "He likes playing football."],
      ["zuò fàn", "做饭", "to cook", "Wǒ huì zuò fàn.", "我会做饭。", "I can cook."],
      ["chàng gē", "唱歌", "to sing", "Wǒmen qù chàng gē ba!", "我们去唱歌吧！", "Let's go sing karaoke!"],
      ["tiàowǔ", "跳舞", "to dance", "Nǐ xǐhuan tiàowǔ ma?", "你喜欢跳舞吗？", "Do you like dancing?"],
      ["àihào", "爱好", "hobby", "Nǐ de àihào shì shénme?", "你的爱好是什么？", "What are your hobbies?"],
      ["yǒu shíhou", "有时候", "sometimes", "Yǒu shíhou wǒ qù yóuyǒng.", "有时候我去游泳。", "Sometimes I go swimming."],
      ["pá shān", "爬山", "to go hiking, climb mountains", "Zhōumò wǒ qù pá shān.", "周末我去爬山。", "I go hiking at the weekend."],
      ["yóuxì", "游戏", "game", "Wǒ xǐhuan wánr yóuxì.", "我喜欢玩儿游戏。", "I like playing games."],
      ["pāizhào", "拍照", "to take photos", "Zhèlǐ kěyǐ pāizhào ma?", "这里可以拍照吗？", "Can I take photos here?"],
      ["gōngyuán", "公园", "park", "Wǒmen qù gōngyuán ba.", "我们去公园吧。", "Let's go to the park."],
      ["dǎ qiú", "打球", "to play ball (basketball, tennis…)", "Xīngqī liù wǒ qù dǎ qiú.", "星期六我去打球。", "I play ball on Saturday."],
    ],
    grammar: [
      {
        title: "xǐhuan + action — like doing",
        pattern: "Person + xǐhuan + action",
        explain: "Put the activity straight after xǐhuan — no “-ing” needed: Wǒ xǐhuan yóuyǒng = I like swimming.",
        examples: [
          ["Wǒ xǐhuan yóuyǒng.", "我喜欢游泳。", "I like swimming."],
          ["Tā xǐhuan tī zúqiú.", "他喜欢踢足球。", "He likes playing football."],
          ["Nǐ xǐhuan kàn diànyǐng ma?", "你喜欢看电影吗？", "Do you like watching films?"],
        ],
        builds: [
          { en: "Do you like watching films?", hz: "你喜欢看电影吗？", tiles: ["Nǐ", "xǐhuan", "kàn", "diànyǐng", "ma"], extra: ["de"] },
        ],
      },
      {
        title: "action + de + description — how well",
        pattern: "Person + action + de + (hěn) + adjective",
        explain: "To say HOW someone does something, add de after the action, then the description: Tā pǎo de hěn kuài = He runs fast. If the action has an object, say the action twice: Tā chàng gē chàng de hěn hǎo. (This de is written 得 — a different character from the “'s” de, same sound.)",
        examples: [
          ["Tā pǎo de hěn kuài.", "他跑得很快。", "He runs fast."],
          ["Nǐ shuō de hěn hǎo.", "你说得很好。", "You speak very well."],
          ["Tā chàng gē chàng de hěn hǎo.", "她唱歌唱得很好。", "She sings very well."],
        ],
        builds: [
          { en: "He runs fast.", hz: "他跑得很快。", tiles: ["Tā", "pǎo", "de", "hěn", "kuài"], extra: ["màn"] },
        ],
      },
      {
        title: "yǒu shíhou — sometimes",
        pattern: "yǒu shíhou + (person) + action",
        explain: "Yǒu shíhou = sometimes. Put it at the start of the sentence or right after the person — always before the action.",
        examples: [
          ["Yǒu shíhou wǒ qù yóuyǒng.", "有时候我去游泳。", "Sometimes I go swimming."],
          ["Wǒ yǒu shíhou jiābān.", "我有时候加班。", "I sometimes work overtime."],
          ["Zhōumò wǒ yǒu shíhou qù pá shān.", "周末我有时候去爬山。", "At weekends I sometimes go hiking."],
        ],
        builds: [
          { en: "Sometimes I go swimming.", hz: "有时候我去游泳。", tiles: ["Yǒu shíhou", "wǒ", "qù", "yóuyǒng"], extra: ["zài"] },
        ],
      },
    ],
  }
);
