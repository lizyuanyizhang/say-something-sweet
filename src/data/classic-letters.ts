/**
 * 经典情书数据库 - 哲学与文学精选
 * Classic Love Letters - Philosophy & Literature Curation
 *
 * 双语版本，便于品味原文与译文的双重美
 * Bilingual for appreciating both original and translation
 */

export interface ClassicLetter {
  id: string;
  author: string;
  authorEn: string;
  recipient?: string;
  recipientEn?: string;
  era: string;
  eraEn: string;
  /** 风格标签：philosophy | literature | existential | romantic | poetic | humanity */
  tags: string[];
  contentZh: string;
  contentEn: string;
  source: string; // 出处
  sourceEn: string;
}

export const CLASSIC_LETTERS: ClassicLetter[] = [
  {
    id: "beethoven-immortal",
    author: "路德维希·范·贝多芬",
    authorEn: "Ludwig van Beethoven",
    recipient: "永恒的爱人",
    recipientEn: "Immortal Beloved",
    era: "1812年",
    eraEn: "1812",
    tags: ["philosophy", "romantic", "poetic"],
    source: "《致永恒的爱人》",
    sourceEn: "Letter to the Immortal Beloved",
    contentZh: `我的天使，我的一切，我的我——

我们注定要分离吗？难道我们结合的日子不能再延长一天吗？

无论我在哪里，你都在我身边。我要和你一起生活，否则我根本无法活下去。

除了你，没有人能占有我的心。绝不！绝不！

上帝啊，为什么人必须与他所爱的人分离？而我在维也纳的生活此刻是如此悲惨。

你的爱使我成为最幸福也最不幸的人。在我这样的年纪，我需要一种稳定而平静的生活——我们能做到吗？

永远是你的，
永远是我的，
永远是我们的。`,
    contentEn: `My angel, my everything, my very self—

Are we destined to part? Can the days of our union not be prolonged by even one day?

Wherever I am, you are with me. I will live with you or not live at all.

No one else can ever possess my heart. Never! Never!

O God, why must one be separated from what one loves? And my life in Vienna is now so wretched.

Your love has made me both the happiest and the unhappiest of men. At my age I need a steady, calm life—can we have that?

Ever yours,
Ever mine,
Ever ours.`,
  },
  {
    id: "keats-fanny",
    author: "约翰·济慈",
    authorEn: "John Keats",
    recipient: "范妮·布朗",
    recipientEn: "Fanny Brawne",
    era: "1819年",
    eraEn: "1819",
    tags: ["literature", "romantic", "poetic"],
    source: "《济慈书信集》",
    sourceEn: "Letters of John Keats",
    contentZh: `我的爱人——

我几乎不敢奢望你能像我爱你那样爱我……但我能感受到你的爱，每时每刻都能。

我无法存在于没有你的日子里。我忘了自己曾如何独处——仿佛我的存在只有在与你同在时才完整。

我愿我们能像两只啼鸣的燕子般共度夏日，而非在孤独中凋零。

你永远的
J·K`,
    contentEn: `My sweet Girl—

I can scarcely afford to hope that you could love me as I love you… But I feel your love at every moment.

I cannot exist without you. I have forgot myself. I have forgot what it was to live alone—as if my existence was only complete when I was with you.

I would that we could be as two swallows in the air, sharing the summer, rather than fading in solitude.

Yours ever,
J·K`,
  },
  {
    id: "kafka-milena",
    author: "弗朗茨·卡夫卡",
    authorEn: "Franz Kafka",
    recipient: "米莱娜·耶森斯卡",
    recipientEn: "Milena Jesenská",
    era: "1920年",
    eraEn: "1920",
    tags: ["philosophy", "existential", "literature"],
    source: "《致米莱娜的信》",
    sourceEn: "Letters to Milena",
    contentZh: `亲爱的米莱娜——

有时我相信，理解一个人的最好方式，就是爱他。

我不是说爱能让人理解对方——不，爱就是理解本身。它是唯一能抵达另一颗心的方式。

我常常想，我们写信究竟是为了什么。也许是为了不被孤独吞噬。每一个字都是一根绳索，从我的黑暗伸向你的光。

你的 F`,
    contentEn: `Dear Milena—

Sometimes I believe that the best way to understand a person is to love them.

I don't mean that love makes one understand the other—no, love is understanding itself. It is the only way to reach another heart.

I often wonder what we write letters for. Perhaps so as not to be devoured by solitude. Every word is a rope, stretching from my darkness toward your light.

Your F`,
  },
  {
    id: "wilde-de-profundis",
    author: "奥斯卡·王尔德",
    authorEn: "Oscar Wilde",
    recipient: "阿尔弗雷德·道格拉斯",
    recipientEn: "Lord Alfred Douglas",
    era: "1897年",
    eraEn: "1897",
    tags: ["philosophy", "literature", "poetic"],
    source: "《自深深处》",
    sourceEn: "De Profundis",
    contentZh: `……爱与恨不同。恨在黑暗中滋生，而爱在阳光下生长。

如果我们能学会以灵魂去看事物，而非以感官，那么世上的一切都会改变。

痛苦是漫长的，欢乐是短暂的。但正是痛苦，让我理解了爱的深度——不是占有，而是成全。

你永远的
奥斯卡`,
    contentEn: `…Love is different from hatred. Hatred grows in the dark, while love grows in the light.

If we could learn to see things with the soul rather than the senses, everything in the world would change.

Suffering is long, joy is brief. Yet it is suffering that taught me the depth of love—not possession, but fulfillment.

Ever yours,
Oscar`,
  },
  {
    id: "gibran-love",
    author: "纪伯伦",
    authorEn: "Kahlil Gibran",
    recipient: "—",
    recipientEn: "—",
    era: "1923年",
    eraEn: "1923",
    tags: ["philosophy", "poetic"],
    source: "《先知》",
    sourceEn: "The Prophet",
    contentZh: `当爱向你们招手，就跟从他吧，

即使他的道路崎岖陡峭。

当爱的翅膀将你们环绕，就顺从于他吧，

即使翼羽间的刀刃会伤及你们。

当爱对你们说话，就相信他吧，

即使他的声音会击碎你们的梦，如北风撼动花园。

爱既给予你们盔甲，也给予你们赤裸。

爱既耕耘你们，也将采收你们。

爱既登上你们的顶峰，也抚慰你们最柔软的枝条。`,
    contentEn: `When love beckons to you, follow him,

Though his ways are hard and steep.

And when his wings enfold you, yield to him,

Though the sword hidden among his pinions may wound you.

And when he speaks to you, believe in him,

Though his voice may shatter your dreams as the north wind lays waste the garden.

For even as love crowns you so shall he crucify you.

Even as he is for your growth so is he for your pruning.

Even as he ascends to your height and caresses your tenderest branches.`,
  },
  {
    id: "neruda-sonnet",
    author: "巴勃罗·聂鲁达",
    authorEn: "Pablo Neruda",
    recipient: "—",
    recipientEn: "—",
    era: "1959年",
    eraEn: "1959",
    tags: ["literature", "poetic", "romantic"],
    source: "《十四行诗·十七》",
    sourceEn: "Sonnet XVII",
    contentZh: `我不知道如何爱你，何时爱起，从哪里开始。

我爱你，直接地、单纯地、不带骄傲与复杂地爱着你。

我爱你，因为除此之外我不知道别的方式。

以至于「我」不复存在，「你」亦如是。

如此贴近，你放在我胸口的手便是我的手。

如此贴近，当我闭上眼，你便入眠。`,
    contentEn: `I love you without knowing how, or when, or from where.

I love you straightforwardly, without complexities or pride;

So I love you because I know no other way than this:

Where I does not exist, nor you,
So close that your hand on my chest is my hand,
So close that your eyes close as I fall asleep.`,
  },
  {
    id: "yeats-when-old",
    author: "威廉·巴特勒·叶芝",
    authorEn: "W. B. Yeats",
    recipient: "—",
    recipientEn: "—",
    era: "1893年",
    eraEn: "1893",
    tags: ["literature", "poetic", "romantic"],
    source: "《当你老了》",
    sourceEn: "When You Are Old",
    contentZh: `当你老了，头发花白，睡意沉沉，

在炉火边打盹，取下这本书，
慢慢读，梦见你昔日温柔的眼神，
以及它们曾经深邃的影。

多少人爱你青春欢畅的时辰，
爱慕你的美丽，假意或真心，
只有一个人爱你那朝圣者的灵魂，
爱你衰老了的脸上痛苦的皱纹。`,
    contentEn: `When you are old and grey and full of sleep,

And nodding by the fire, take down this book,
And slowly read, and dream of the soft look
Your eyes had once, and of their shadows deep;

How many loved your moments of glad grace,
And loved your beauty with love false or true,
But one man loved the pilgrim soul in you,
And loved the sorrows of your changing face;`,
  },
  {
    id: "rilke-young-poet",
    author: "赖内·马利亚·里尔克",
    authorEn: "Rainer Maria Rilke",
    recipient: "年轻的诗人",
    recipientEn: "A Young Poet",
    era: "1903年",
    eraEn: "1903",
    tags: ["philosophy", "literature"],
    source: "《给青年诗人的信》",
    sourceEn: "Letters to a Young Poet",
    contentZh: `……爱是艰难的。对一个人付出自己的全部，或许比任何事都难。

但这也是我们被派到世上来的理由之一：去学习爱。

爱不是彼此凝视，而是共同望向同一个方向。

两个孤独者相互保护、相互触碰、相互问候。`,
    contentEn: `…For one human being to love another: that is perhaps the most difficult of all our tasks.

Yet it is perhaps that for which we have been placed on this earth: to learn to love.

Love does not consist in gazing at each other, but in looking outward together in the same direction.

Two solitudes protect each other, touch each other, greet each other.`,
  },
  {
    id: "plato-symposium",
    author: "柏拉图",
    authorEn: "Plato",
    recipient: "—",
    recipientEn: "—",
    era: "约公元前385年",
    eraEn: "c. 385 BC",
    tags: ["philosophy"],
    source: "《会饮篇》",
    sourceEn: "Symposium",
    contentZh: `爱欲（Eros）处于无知与智慧之间。

真正的爱不是对美的占有，而是对永恒与善的追寻。

当我们爱一个人，我们实际上是在爱他们身上反射出的美——那种让我们触及更高的、不朽的事物的美。

爱是贫乏与丰裕之子，它永远在途中，永远在渴望。`,
    contentEn: `Eros lies between ignorance and wisdom.

True love is not the possession of beauty, but the pursuit of the eternal and the good.

When we love someone, we love the beauty reflected in them—the beauty that lets us touch something higher, something immortal.

Love is the child of Poverty and Resource; it is always on the way, always desiring.`,
  },
  {
    id: "wangxiaobo",
    author: "王小波",
    authorEn: "Wang Xiaobo",
    recipient: "李银河",
    recipientEn: "Li Yinhe",
    era: "1977年",
    eraEn: "1977",
    tags: ["literature", "romantic", "poetic"],
    source: "《爱你就像爱生命》",
    sourceEn: "Loving You Is Like Loving Life",
    contentZh: `你好哇，李银河。

我会不爱你吗？不爱你？不会。爱你就像爱生命。

我把我的整个灵魂都给你，连同它的怪癖，耍小脾气，忽明忽暗，一千八百种坏毛病。它真讨厌，只有一点好，爱你。

你让我想起光辉、希望、醉人的美好。`,
    contentEn: `Hello, Li Yinhe.

Would I ever not love you? No. Loving you is like loving life.

I give you my entire soul, with all its quirks, petty moods, flickering light, and eighteen hundred flaws. It's awful, except for one thing: it loves you.

You make me think of radiance, hope, and intoxicating beauty.`,
  },
  {
    id: "shencongwen",
    author: "沈从文",
    authorEn: "Shen Congwen",
    recipient: "张兆和",
    recipientEn: "Zhang Zhaohe",
    era: "1931年",
    eraEn: "1931",
    tags: ["literature", "romantic"],
    source: "《从文家书》",
    sourceEn: "Shen Congwen's Family Letters",
    contentZh: `三三：

我行过许多地方的桥，看过许多次数的云，喝过许多种类的酒，却只爱过一个正当最好年龄的人。

我应当为自己庆幸……

一个白日带走了一点青春，日子虽不能毁坏我印象里你所给我的光明，却慢慢的使我不同了。`,
    contentEn: `Sansan:

I have crossed many bridges, watched clouds many times, drunk many kinds of wine, yet loved only one person in the prime of her youth.

I ought to count myself fortunate…

Each day takes a little of my youth; though the days cannot mar the light you've given me, they slowly change me.`,
  },
  {
    id: "sartre-beauvoir",
    author: "让-保罗·萨特",
    authorEn: "Jean-Paul Sartre",
    recipient: "西蒙·波伏娃",
    recipientEn: "Simone de Beauvoir",
    era: "1929年",
    eraEn: "1929",
    tags: ["philosophy", "existential"],
    source: "《萨特与波伏娃书信集》",
    sourceEn: "Letters of Sartre and Beauvoir",
    contentZh: `亲爱的海狸——

我生命中最确定的事，就是你。

这不是一种占有式的爱，而是一种存在式的同盟。我们各自自由，却选择并肩。

爱不是消除孤独，而是两个孤独者自愿分享彼此的孤独。

你的 萨特`,
    contentEn: `Dear Castor—

The most certain thing in my life is you.

This is not possessive love, but existential alliance. We are each free, yet choose to stand together.

Love does not eliminate solitude; it is two solitudes willingly sharing their solitude.

Your Sartre`,
  },
  // ========== 以深切之爱关怀世人者 ==========
  {
    id: "camus-summer",
    author: "阿尔贝·加缪",
    authorEn: "Albert Camus",
    recipient: "世人",
    recipientEn: "Humanity",
    era: "1952年",
    eraEn: "1952",
    tags: ["philosophy", "existential", "humanity", "poetic"],
    source: "《夏天集》/《反与正》",
    sourceEn: "L'Été / L'Envers et l'Endroit",
    contentZh: `在隆冬，我终于知道，我身上有一个不可战胜的夏天。

在仇恨的中心，我发现有一种不可战胜的爱。

在人身上，值得赞美的比值得蔑视的要多。

这世界荒谬，但不要与它断绝关系。要在荒谬中活下去，同时不放弃对光明的渴望。

我们应当向着一种更高尚的正义前进——不是为了否定我们，而是为了更忠实地服务于我们共同承受的苦难与希望。`,
    contentEn: `In the midst of winter, I found there was, within me, an invincible summer.

In the midst of hate, I found there was, within me, an invincible love.

There are more things to admire in men than to despise.

The world is absurd, but do not break with it. Live in the absurd while not abandoning the longing for light.

We should advance toward a higher form of justice—not to deny ourselves, but to serve more faithfully the suffering and hope we share.`,
  },
  {
    id: "heidegger-shepherd",
    author: "马丁·海德格尔",
    authorEn: "Martin Heidegger",
    recipient: "—",
    recipientEn: "—",
    era: "1946年",
    eraEn: "1946",
    tags: ["philosophy", "existential", "humanity"],
    source: "《关于人道主义的书信》",
    sourceEn: "Letter on Humanism",
    contentZh: `人不是存在者的主宰。人是存在者的牧者。

这种守护不是统治，而是让存在者如其所是地显现。

只有当人居住在语言的家中时，他才能够存在。那些思考的人和那些创作诗歌的人，是这家宅的守护者。

思的关注，就是对人之本质的关爱。`,
    contentEn: `The human being is not the lord of beings. The human being is the shepherd of Being.

This guardianship does not mean dominance; it means letting beings be as they are.

Only when man dwells in the house of language can he exist. Those who think and those who create with words are the guardians of this dwelling.

The care of thinking is the care for the essence of the human.`,
  },
  {
    id: "weil-attention",
    author: "西蒙娜·韦伊",
    authorEn: "Simone Weil",
    recipient: "—",
    recipientEn: "—",
    era: "1942年",
    eraEn: "1942",
    tags: ["philosophy", "humanity"],
    source: "《期待上帝》",
    sourceEn: "Waiting for God",
    contentZh: `关注是灵魂所能付出的最稀有的、最纯净的礼物。

关注一个人，就意味着向他说：你存在，你对我重要。

这不是施舍，而是承认。每一个受苦的人，都应当被这样看见。

爱不是要改变对方，而是要经历对方的存在，如同经历一种真实的在场。`,
    contentEn: `Attention is the rarest and purest form of generosity the soul can offer.

To attend to someone is to say to them: You exist, you matter to me.

This is not charity, but recognition. Every suffering being deserves to be seen thus.

Love does not seek to change the other, but to undergo their existence as one undergoes a real presence.`,
  },
  {
    id: "levinas-face",
    author: "伊曼努尔·列维纳斯",
    authorEn: "Emmanuel Levinas",
    recipient: "—",
    recipientEn: "—",
    era: "1961年",
    eraEn: "1961",
    tags: ["philosophy", "existential", "humanity"],
    source: "《整体与无限》",
    sourceEn: "Totality and Infinity",
    contentZh: `他人的面容向我显现，不是作为一个可被认识的客体，而是作为一种不可还原的在场。

面容说：「不要杀我。」它在我面前要求回应。伦理先于存在论。

对他人的责任是无限的。我无法「完成」它；我只能不断回应。

爱邻人，不是情感，而是对一种召唤的应答——那个在我面前的人，在呼唤我。`,
    contentEn: `The face of the Other appears to me not as an object to be known, but as an irreducible presence.

The face says: "Do not kill me." It demands a response from me. Ethics precedes ontology.

Responsibility for the Other is infinite. I cannot "complete" it; I can only keep responding.

To love one's neighbor is not sentiment; it is the response to a summons—the one before me is calling to me.`,
  },
  {
    id: "arendt-amor-mundi",
    author: "汉娜·阿伦特",
    authorEn: "Hannah Arendt",
    recipient: "—",
    recipientEn: "—",
    era: "1963年",
    eraEn: "1963",
    tags: ["philosophy", "humanity"],
    source: "《人的境况》",
    sourceEn: "The Human Condition",
    contentZh: `出生（natality）意味着每一个新来到世上的人，都可能开启某种新的东西。

我们爱这个世界，不是因为它完美，而是因为它是我们共同居住的地方。这种「对世界的爱」是政治生活的基础。

人的复数性——不是一个人，而是众人——使我们彼此需要。没有他人，我们无法成为完整的自己。

行动与言说，是我们向彼此显现的方式。`,
    contentEn: `Natality means that each person born into the world may inaugurate something new.

We love this world not because it is perfect, but because it is the place we inhabit together. This "amor mundi" is the foundation of political life.

Human plurality—not one, but many—means we need each other. Without others, we cannot become fully ourselves.

Action and speech are the ways we appear to one another.`,
  },
  {
    id: "buber-i-thou",
    author: "马丁·布伯",
    authorEn: "Martin Buber",
    recipient: "—",
    recipientEn: "—",
    era: "1923年",
    eraEn: "1923",
    tags: ["philosophy", "humanity", "poetic"],
    source: "《我与你》",
    sourceEn: "I and Thou",
    contentZh: `我与你的关系，不是主体与客体的关系。在相遇中，你不再是被我使用的「它」，而是与我对话的「你」。

真正的相遇发生在「之间」——不是在你之中，也不是在我之中，而是在我们之间的那个空间。

所有真实的生活都是相遇。

爱不是依附于「我」之上的情感，而是「我」与「你」之间活生生的在场。`,
    contentEn: `The I-Thou relation is not subject and object. In encounter, you are no longer an "It" I use, but a "Thou" who addresses me.

Genuine encounter happens "between"—not in you, not in me, but in the space between us.

All real living is meeting.

Love is not a feeling that attaches to the "I"; it is the living presence between "I" and "Thou."`,
  },
  // ========== 海涅 · 黑塞 · 博尔赫斯 · 聂鲁达 · 塞尔努达 ==========
  {
    id: "heine-blume",
    author: "海因里希·海涅",
    authorEn: "Heinrich Heine",
    recipient: "—",
    recipientEn: "—",
    era: "1827年",
    eraEn: "1827",
    tags: ["literature", "romantic", "poetic"],
    source: "《你像一朵花》",
    sourceEn: "Du bist wie eine Blume",
    contentZh: `你像一朵花，

那样纯洁，那样美，那样端庄；

我凝望着你，一种忧伤

便悄悄袭上我的心头。

我仿佛该把双手放在你头上，

祈愿上帝永远保佑你，

保持你那样纯洁，那样美，那样端庄。`,
    contentEn: `You are like a flower,

So pure and fair and bright;

I look at you, and sadness

Steals into my heart.

I feel I should lay my hands on your head,

Praying that God may keep you

So pure and fair and bright.`,
  },
  {
    id: "hesse-siddhartha",
    author: "赫尔曼·黑塞",
    authorEn: "Hermann Hesse",
    recipient: "—",
    recipientEn: "—",
    era: "1922年",
    eraEn: "1922",
    tags: ["philosophy", "literature", "poetic"],
    source: "《悉达多》",
    sourceEn: "Siddhartha",
    contentZh: `对伟大的思想家而言，审视这个世界也许是重要的。

但我以为，唯一重要的是去爱这个世界，而不是去蔑视它。

我们不应彼此敌视，而应以爱、赞美与尊敬来面对世界，面对我们自身，面对一切生命。

我唯一可做的，是热爱这个世界，不轻视它，不憎恶它和我自己，能够怀着爱、惊叹与敬畏去注视它，以及我自身和一切生灵。`,
    contentEn: `It may be important to great thinkers to examine the world.

But I think it is only important to love the world, not to despise it.

We should not hate each other, but face the world, ourselves, and all beings with love, admiration, and respect.

The only thing I can do is love the world, not despise it, not hate it or myself, and be able to regard it and myself and all beings with love, admiration, and reverence.`,
  },
  {
    id: "borges-everness",
    author: "豪尔赫·路易斯·博尔赫斯",
    authorEn: "Jorge Luis Borges",
    recipient: "—",
    recipientEn: "—",
    era: "1969年",
    eraEn: "1969",
    tags: ["literature", "philosophy", "poetic"],
    source: "《永存》",
    sourceEn: "Everness",
    contentZh: `有一件事不存在：遗忘。

上帝使钢铁般的记忆保存了你我的过往。

倘若其间有片刻的遗忘，便会有另一样东西存在。

世上惟有延续，惟有记忆。

那个梦见你的人，本身就是你梦见的事物。`,
    contentEn: `One thing does not exist: oblivion.

God saves the metal, God saves the dross,

And nails in his prophetic memory

The dates of oblivion and of glory.

If there is something to forget,

There will be something else that exists.

There is only continuity, only memory.

The one who dreams you is the thing you dream.`,
  },
  {
    id: "neruda-still",
    author: "巴勃罗·聂鲁达",
    authorEn: "Pablo Neruda",
    recipient: "—",
    recipientEn: "—",
    era: "1924年",
    eraEn: "1924",
    tags: ["literature", "poetic", "romantic"],
    source: "《二十首情诗和一支绝望的歌》",
    sourceEn: "Twenty Love Poems and a Song of Despair",
    contentZh: `我喜欢你是寂静的，仿佛你消失了一样。

你从远处聆听我，我的声音却无法触及你。

似乎你的双眼已经飞离远去，

似乎一个吻封住了你的唇。

如同所有的事物充满了我的灵魂，

你从所有的事物中浮现，充满了我的灵魂。

你像我的灵魂，一只梦的蝴蝶，

你如同忧郁这个词。`,
    contentEn: `I like for you to be still: it is as though you were absent,

And you hear me from far away and my voice does not touch you.

It seems as though your eyes had flown away

And it seems that a kiss had sealed your mouth.

As all things are filled with my soul

You emerge from the things, filled with my soul.

You are like my soul, a butterfly of dream,

And you are like the word Melancholy.`,
  },
  {
    id: "cernuda-decirlo",
    author: "路易斯·塞尔努达",
    authorEn: "Luis Cernuda",
    recipient: "—",
    recipientEn: "—",
    era: "1936年",
    eraEn: "1936",
    tags: ["literature", "poetic", "existential"],
    source: "《倘若人能说出》",
    sourceEn: "Si el hombre pudiera decir",
    contentZh: `倘若人能说出心中所爱，

倘若人能把他的爱举向天空，

像云里一座孤星……

在动物的眼里，在人的声音里，

在所有无法言说的事物中，

存在着爱，

也许，那等候着我们的

是一片寂静与空无。`,
    contentEn: `If man could say what he loves,

If man could lift his love to the sky

Like a lone star in the clouds…

In the eyes of animals, in the voice of man,

In all that cannot be spoken,

There dwells love.

Perhaps, what awaits us

Is silence and emptiness.`,
  },
];

/** 按标签筛选 */
export function filterByTag(tag: string): ClassicLetter[] {
  return CLASSIC_LETTERS.filter((l) => l.tags.includes(tag));
}

/** 随机获取一封 */
export function getRandomLetter(): ClassicLetter {
  const index = Math.floor(Math.random() * CLASSIC_LETTERS.length);
  return CLASSIC_LETTERS[index];
}

/** 按 id 获取 */
export function getLetterById(id: string): ClassicLetter | undefined {
  return CLASSIC_LETTERS.find((l) => l.id === id);
}
