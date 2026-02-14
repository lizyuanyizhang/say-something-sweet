"use client";

/**
 * 给自己的情书 - 主页面
 * Letter to Myself - Main Page
 *
 * 设计参考 Apple Human Interface Guidelines：
 * 极简、留白、清晰层次、无表情符号
 */

import { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  generateLetter,
  MOOD_LABELS,
  type LetterMood,
} from "@/lib/letter-generator";
import {
  getRandomLetter,
  filterByTag,
  type ClassicLetter,
} from "@/data/classic-letters";

type PageMode = "create" | "classic";

const TAG_LABELS: Record<string, string> = {
  philosophy: "哲学",
  literature: "文学",
  existential: "存在",
  romantic: "浪漫",
  poetic: "诗意",
  humanity: "爱世人",
};

export default function Home() {
  const [mode, setMode] = useState<PageMode>("create");
  const [name, setName] = useState("");
  const [keyword, setKeyword] = useState("");
  const [mood, setMood] = useState<LetterMood>("romantic");

  const [letter, setLetter] = useState<string | null>(null);
  const [classicLetter, setClassicLetter] = useState<ClassicLetter | null>(null);
  const [dedication, setDedication] = useState(""); // 经典情书：致某某某
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [langView, setLangView] = useState<"zh" | "en" | "both">("both");
  const [fontFamily, setFontFamily] = useState<"sans" | "mono">("sans");
  const cardRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    setLetter(null);
    setClassicLetter(null);
    setTimeout(() => {
      setLetter(generateLetter(name, keyword, mood));
      setIsGenerating(false);
    }, 400);
  };

  const handleRandomClassic = (tag?: string) => {
    setIsGenerating(true);
    setLetter(null);
    const filtered = tag ? filterByTag(tag) : null;
    const chosen =
      filtered && filtered.length > 0
        ? filtered[Math.floor(Math.random() * filtered.length)]
        : getRandomLetter();
    setClassicLetter(chosen);
    setIsGenerating(false);
  };

  const classicBaseContent = classicLetter
    ? langView === "zh"
      ? classicLetter.contentZh
      : langView === "en"
        ? classicLetter.contentEn
        : `${classicLetter.contentZh}\n\n---\n\n${classicLetter.contentEn}`
    : null;

  const dedicationIntro =
    "原谅我的词不达意，借用以下的句子传递我同样真挚的感受给你，";

  const currentContent = letter ??
    (classicBaseContent
      ? dedication.trim()
        ? `${dedicationIntro}${dedication.trim()}\n\n${classicBaseContent}`
        : classicBaseContent
      : null);

  const handleCopy = async () => {
    if (!currentContent) return;
    try {
      await navigator.clipboard.writeText(currentContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("复制失败，请手动选择复制");
    }
  };

  const handleDownload = async () => {
    if (!currentContent || !cardRef.current) return;
    const title = classicLetter
      ? `${classicLetter.author}_${classicLetter.source}`
      : "说点甜的";
    const date = new Date().toLocaleDateString("zh-CN");
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `${title}_${date}.png`;
      a.click();
    } catch {
      alert("导出图片失败，请重试");
    }
  };

  const tabBase =
    "px-5 py-2.5 text-sm font-medium transition-colors rounded-full";
  const tabActive = "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900";
  const tabInactive =
    "text-[var(--secondary)] hover:text-[var(--foreground)] hover:bg-neutral-100 dark:hover:bg-neutral-800 dark:hover:text-[var(--foreground)]";

  const btnPrimary =
    "w-full py-3.5 px-5 text-sm font-medium text-white bg-neutral-900 rounded-full transition-colors hover:bg-neutral-800 disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200";
  const btnSecondary =
    "px-4 py-2 text-sm font-medium rounded-lg text-[var(--foreground)] bg-neutral-100 hover:bg-neutral-200 transition-colors dark:bg-neutral-800 dark:hover:bg-neutral-700";
  const chipBase =
    "px-4 py-2 text-sm font-medium rounded-full transition-colors";
  const chipActive = "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900";
  const chipInactive =
    "bg-neutral-100 text-[var(--foreground)] hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700";

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="mx-auto max-w-[680px] px-6 py-8 sm:py-10">
        <header className="mb-6 text-center">
          <h1 className="text-xl font-medium tracking-tight text-[var(--foreground)] sm:text-2xl">
            说点甜的
          </h1>
          <p className="mt-0.5 border-b border-[var(--border)] pb-0.5 inline-block text-xl font-medium text-[var(--secondary)] sm:text-2xl">
            say something sweet
          </p>

          <div className="mt-3 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMode("create");
                setLetter(null);
                setClassicLetter(null);
              }}
              className={`${tabBase} ${mode === "create" ? tabActive : tabInactive}`}
            >
              写给自己
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("classic");
                setLetter(null);
                setClassicLetter(null);
              }}
              className={`${tabBase} ${mode === "classic" ? tabActive : tabInactive}`}
            >
              经典情书
            </button>
          </div>
        </header>

        {mode === "create" ? (
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-[var(--foreground)]"
                >
                  你想怎么称呼自己？
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="例如：亲爱的我、此刻读信的人"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3.5 text-[var(--foreground)] placeholder:text-[var(--tertiary)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                />
              </div>
              <div>
                <label
                  htmlFor="keyword"
                  className="mb-2 block text-sm font-medium text-[var(--foreground)]"
                >
                  关于你自己，想写进信里的一句话或一个词
                </label>
                <input
                  id="keyword"
                  type="text"
                  placeholder="例如：坚持跑步、努力工作的样子"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3.5 text-[var(--foreground)] placeholder:text-[var(--tertiary)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                />
              </div>
              <div>
                <label className="mb-3 block text-sm font-medium text-[var(--foreground)]">
                  情书风格
                </label>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(MOOD_LABELS) as LetterMood[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMood(m)}
                      className={`${chipBase} ${mood === m ? chipActive : chipInactive}`}
                    >
                      {MOOD_LABELS[m].zh}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className={btnPrimary}
              >
                {isGenerating ? "书写中…" : "生成我的情书"}
              </button>
            </div>
          </section>
        ) : (
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="dedication"
                  className="mb-2 block text-sm font-medium text-[var(--foreground)]"
                >
                  原谅我的词不达意，借用以下的句子传递我同样真挚的感受给你，
                </label>
                <input
                  id="dedication"
                  type="text"
                  placeholder="名字"
                  value={dedication}
                  onChange={(e) => setDedication(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3.5 text-[var(--foreground)] placeholder:text-[var(--tertiary)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                />
              </div>
              <p className="text-[15px] leading-relaxed text-[var(--secondary)]">
                收录哲学与经典文学中的情书精选，中英双语。随机邂逅一封，或按风格筛选。
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleRandomClassic()}
                  disabled={isGenerating}
                  className={`${chipBase} ${chipActive}`}
                >
                  {isGenerating ? "翻开中…" : "随机一封"}
                </button>
                {(Object.keys(TAG_LABELS) as string[]).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleRandomClassic(tag)}
                    disabled={isGenerating}
                    className={`${chipBase} ${chipInactive} disabled:opacity-50`}
                  >
                    {TAG_LABELS[tag]}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {currentContent && (
          <section className="mt-6 transition-opacity duration-300">
            {/* 工具栏：置于卡片上方，不入画 */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="flex rounded-full bg-neutral-100 p-0.5 dark:bg-neutral-800">
                  {(["sans", "mono"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFontFamily(f)}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                        fontFamily === f
                          ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                          : "text-[var(--secondary)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      {f === "sans" ? "默认" : "等宽"}
                    </button>
                  ))}
                </div>
                {classicLetter ? (
                  (["zh", "en", "both"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLangView(lang)}
                      className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                        langView === lang
                          ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                          : "text-[var(--secondary)] hover:bg-neutral-100 hover:text-[var(--foreground)] dark:hover:bg-neutral-800"
                      }`}
                    >
                      {lang === "zh" ? "中文" : lang === "en" ? "English" : "双语"}
                    </button>
                  ))
                ) : null}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`${btnSecondary} text-[13px]`}
                >
                  {copied ? "已复制" : "复制"}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className={`${btnSecondary} text-[13px]`}
                >
                  下载图片
                </button>
              </div>
            </div>

            {/* 卡片：纯内容，导出时只截取此区域 */}
            <article
              ref={cardRef}
              className={`rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 ${fontFamily === "mono" ? "font-mono" : ""}`}
            >
              {classicLetter && (
                <div className="mb-5 border-b border-[var(--border)] pb-4">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-[var(--secondary)]">
                    <span className="font-medium text-[var(--foreground)]">
                      {classicLetter.author}
                    </span>
                    <span>{classicLetter.authorEn}</span>
                    <span>·</span>
                    <span>{classicLetter.source}</span>
                    <span>({classicLetter.era})</span>
                  </div>
                </div>
              )}
              <div className="whitespace-pre-wrap text-[17px] leading-[1.38] tracking-[0.01em] text-[var(--foreground)]">
                {currentContent}
              </div>
              <p className="mt-5 text-sm text-[var(--tertiary)]">
                Say Something Sweet · {new Date().toLocaleDateString("zh-CN")}
              </p>
            </article>
          </section>
        )}

        <p className="mt-16 text-center text-sm text-[var(--tertiary)]">
          情人节快乐 · 愿你永远爱自己
        </p>
      </div>
    </div>
  );
}
