import type { NextConfig } from "next";

// 모든 데이터를 브라우저에서 읽는 앱이라 cacheComponents 는 쓰지 않는다.
// 켜면 화면 상태가 유지돼 '새 글 쓰기'에 이전 입력이 남는다.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
