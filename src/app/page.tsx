"use client";

/**
 * 给自己的情书生成器 - 主页面
 * Letter to Myself Generator - Main Page
 *
 * 使用 "use client" 因为需要：表单输入、按钮点击、状态管理
 * "use client" is needed for: form inputs, button clicks, state management
 */

import { useState } from "react";
import {
  generateLetter,
  MOOD_LABELS,
  type LetterMood,
} from "@/lib/letter-generator";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export default function Home() {
  // 表单状态 - Form state
  const [name, setName] = useState("");
  const [keyword, setKeyword] = useState("");
  const [mood, setMood] = useState<LetterMood>("romantic");

  // 生成结果 - Generated result
  const [letter, setLetter] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setLetter(null);

    // 模拟短暂延迟，让点击有反馈感（实际生成是同步的）
    setTimeout(() => {
      const result = generateLetter(name, keyword, mood);
      setLetter(result);
      setIsGenerating(false);
    }, 400);
  };

  const handleCopy = async () => {
    if (!letter) return;
    try {
      await navigator.clipboard.writeText(letter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("复制失败，请手动选择复制");
    }
  };

  const handleDownload = () => {
    if (!letter) return;
    const blob = new Blob([letter], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `给自己的情书_${new Date().toLocaleDateString("zh-CN")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 dark:from-rose-950/30 dark:via-pink-950/20 dark:to-amber-950/20">
      <div className="mx-auto max-w-2xl px-4 py-12 sm:py-20">
        {/* 标题区 - Header */}
        <header className="mb-12 text-center">
          <h1
            className={`text-4xl font-bold tracking-tight text-rose-900 dark:text-rose-100 sm:text-5xl ${playfair.className}`}
          >
            给自己的情书
          </h1>
          <p className="mt-3 text-lg text-rose-700/80 dark:text-rose-300/80">
            Letter to Myself · 情人节，写一封信给最值得被爱的人
          </p>
        </header>

        {/* 表单卡片 - Form Card */}
        <div className="rounded-2xl border border-rose-200/60 bg-white/80 p-6 shadow-xl shadow-rose-200/20 backdrop-blur dark:border-rose-800/40 dark:bg-rose-950/30 dark:shadow-rose-900/10 sm:p-8">
          <div className="space-y-5">
            {/* 称呼输入 */}
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-medium text-rose-800 dark:text-rose-200"
              >
                你想怎么称呼自己？
              </label>
              <input
                id="name"
                type="text"
                placeholder='例如：小张、亲爱的我、xx'
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-rose-200 bg-white px-4 py-3 text-rose-900 placeholder:text-rose-400 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-100 dark:placeholder:text-rose-500"
              />
            </div>

            {/* 关键词输入 */}
            <div>
              <label
                htmlFor="keyword"
                className="mb-1.5 block text-sm font-medium text-rose-800 dark:text-rose-200"
              >
                关于你自己，想写进信里的一句话或一个词
              </label>
              <input
                id="keyword"
                type="text"
                placeholder='例如：坚持跑步、努力工作的样子、对朋友温柔'
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full rounded-lg border border-rose-200 bg-white px-4 py-3 text-rose-900 placeholder:text-rose-400 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-100 dark:placeholder:text-rose-500"
              />
            </div>

            {/* 风格选择 */}
            <div>
              <label className="mb-2 block text-sm font-medium text-rose-800 dark:text-rose-200">
                情书风格
              </label>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(MOOD_LABELS) as LetterMood[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMood(m)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                      mood === m
                        ? "bg-rose-500 text-white shadow-md"
                        : "bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-900/50 dark:text-rose-300 dark:hover:bg-rose-800/50"
                    }`}
                  >
                    {MOOD_LABELS[m].emoji} {MOOD_LABELS[m].zh}
                  </button>
                ))}
              </div>
            </div>

            {/* 生成按钮 */}
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 py-4 font-semibold text-white shadow-lg shadow-rose-300/50 transition hover:from-rose-600 hover:to-pink-600 disabled:opacity-70 dark:shadow-rose-900/30"
            >
              {isGenerating ? "书写中..." : "✨ 生成我的情书"}
            </button>
          </div>
        </div>

        {/* 情书展示区 - Letter Display */}
        {letter && (
          <div className="mt-8 transition-all duration-500">
            <div
              className={`rounded-2xl border border-rose-200/60 bg-white/90 p-8 shadow-xl shadow-rose-200/20 dark:border-rose-800/40 dark:bg-rose-950/40 dark:shadow-rose-900/10 ${playfair.className}`}
            >
              <div className="whitespace-pre-wrap text-lg leading-relaxed text-rose-900 dark:text-rose-100">
                {letter}
              </div>

              {/* 操作按钮 */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="rounded-lg bg-rose-100 px-4 py-2 text-sm font-medium text-rose-800 transition hover:bg-rose-200 dark:bg-rose-800/50 dark:text-rose-200 dark:hover:bg-rose-700/50"
                >
                  {copied ? "✓ 已复制" : "📋 复制"}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="rounded-lg bg-rose-100 px-4 py-2 text-sm font-medium text-rose-800 transition hover:bg-rose-200 dark:bg-rose-800/50 dark:text-rose-200 dark:hover:bg-rose-700/50"
                >
                  📥 下载 .txt
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 底部祝福 */}
        <p className="mt-12 text-center text-sm text-rose-600/70 dark:text-rose-400/60">
          情人节快乐 · 愿你永远爱自己 💕
        </p>
      </div>
    </div>
  );
}
