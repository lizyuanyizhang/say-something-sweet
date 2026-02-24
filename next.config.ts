import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 明确项目根目录，避免 Vercel/多 lockfile 场景下构建根路径推断错误
  // Explicit project root so Tailwind/PostCSS resolve paths consistently in production
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
