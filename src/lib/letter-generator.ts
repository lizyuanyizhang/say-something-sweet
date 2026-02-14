/**
 * 给自己的情书生成器 - 核心逻辑
 * Letter to Myself Generator - Core Logic
 *
 * 采用「模板 + 变量填充」的方式，避免依赖外部 API，开箱即用
 * Uses template-based generation with variable slots - no API key needed
 */

// 情书风格/主题类型
export type LetterMood = "gentle" | "encourage" | "celebrate" | "healing" | "romantic";

// 每个模板中的占位符会被用户输入替换
// {name} = 对自己的称呼, {keywords} = 用户填写的关键词会随机插入
const LETTER_TEMPLATES: Record<LetterMood, string[]> = {
  gentle: [
    "亲爱的 {name}，\n\n今天的你，或许有些疲惫。但我想告诉你——你已经做得很好了。\n\n那些你以为是缺点的，恰恰是你独特的地方。{keyword} 这件事，你一直在默默坚持，这本身就值得被看见。\n\n请允许自己慢下来，像对待最好的朋友一样对待自己。你值得被温柔以待，尤其是被你自己。\n\n—— 永远站在你这边的你",
    "亲爱的 {name}，\n\n这个世界有时会很吵，但你的内心可以很安静。\n\n记得 {keyword} 时的你吗？那种专注、那种自在，才是你本来的样子。\n\n无论外界如何，请记得：你不需要完美，你只需要成为你自己。这已经足够珍贵了。\n\n—— 深爱着你的你",
  ],
  encourage: [
    "亲爱的 {name}，\n\n我知道，有时候你会怀疑自己。但我想提醒你——\n\n{keyword}，你做到了。那些你以为过不去的坎，你都过来了。\n\n你比想象中更坚韧、更有力量。接下来无论遇到什么，请相信：你能行。\n\n你不是一个人在面对这个世界，你还有你自己——那个永远为你加油的自己。\n\n—— 永远相信你的你",
    "亲爱的 {name}，\n\n今天，我想给你写一封信，关于勇气。\n\n关于 {keyword}，你或许还没有做到最好，但你已经迈出了最重要的一步：你在尝试。\n\n这比任何结果都重要。请继续向前，我会一直在这里，为你鼓掌。\n\n—— 为你骄傲的你",
  ],
  celebrate: [
    "亲爱的 {name}，\n\n今天是个好日子——因为你的存在。\n\n{keyword}，这是你一路走来的印记。每一个小小的成就，都值得被庆祝。\n\n你不是因为有价值才值得被爱，你的存在本身就是礼物。为自己干杯吧！\n\n—— 和你一起欢呼的你",
    "亲爱的 {name}，\n\n恭喜你，又度过了一段时光。\n\n在这段时间里，{keyword} —— 这些点点滴滴，组成了独一无二的你。\n\n请为自己鼓掌。你值得所有的赞美，尤其是来自你自己的。\n\n—— 为你喝彩的你",
  ],
  healing: [
    "亲爱的 {name}，\n\n如果你正在经历艰难的时刻，请先抱抱自己。\n\n{keyword} —— 这件事提醒着你，你心里还装着美好的事物。\n\n伤口会愈合，阴霾会散去。而你，会在这个过程中变得更完整。\n\n请给自己时间，也给自己信任。\n\n—— 陪你疗愈的你",
    "亲爱的 {name}，\n\n有些日子会很难熬，这很正常。\n\n但请记住：{keyword} 时的你，是真实的、可爱的、值得被爱的。\n\n你不是在变坏，你只是在经历。而经历，会让你的灵魂更有深度。\n\n—— 与你同在的你",
  ],
  romantic: [
    "亲爱的 {name}，\n\n这是一封写给自己的情书。\n\n我爱的，是你 {keyword} 时的样子。是你笑起来的样子，是你认真时的样子，甚至是你不完美时的样子。\n\n世界上有这么多人，但只有一个你。而我，恰好是那个最懂你、最爱你的人——因为我是你。\n\n—— 永远爱你的你",
    "亲爱的 {name}，\n\n情人节，不只是和别人过的日子。今天，我想和你——和未来的自己——说说话。\n\n{keyword}，这些特质让你闪闪发光。请继续做这样的人，请继续爱这样的自己。\n\n你是我写过的最好的情书。\n\n—— 你的头号粉丝",
  ],
};

const MOOD_LABELS: Record<LetterMood, { zh: string; emoji: string }> = {
  gentle: { zh: "温柔提醒", emoji: "🌸" },
  encourage: { zh: "加油鼓劲", emoji: "💪" },
  celebrate: { zh: "庆祝自己", emoji: "🎉" },
  healing: { zh: "疗愈陪伴", emoji: "🫂" },
  romantic: { zh: "浪漫告白", emoji: "💌" },
};

/**
 * 根据用户输入生成情书
 * @param name - 对自己的称呼（如"小张"、"我"）
 * @param keyword - 关键词/描述（会插入到信中的 {keyword} 位置）
 * @param mood - 情书风格
 */
export function generateLetter(
  name: string,
  keyword: string,
  mood: LetterMood
): string {
  const safeName = name.trim() || "亲爱的我";
  const safeKeyword = keyword.trim() || "努力生活的每一刻";

  const templates = LETTER_TEMPLATES[mood];
  const template = templates[Math.floor(Math.random() * templates.length)];

  return template
    .replace(/{name}/g, safeName)
    .replace(/{keyword}/g, safeKeyword);
}

export { MOOD_LABELS };
