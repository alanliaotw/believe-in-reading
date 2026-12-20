import type { NextConfig } from "next";

// 2026-12-20 老闆定案：這 10 篇是 reading.com.tw 同網址文章的舊副本，
// 相信閱讀 11/16 已依法規重寫查證改寫，聚焦誌這邊的舊版內容過時。
// 聚焦誌這 10 篇改成草稿，舊網址（slug 與 _id 兩種路徑）永久轉到相信閱讀的新版。
const RETIRED_COPIES: { slug: string; id?: string }[] = [
  { slug: 'circular-economy-repair', id: '81b81e75-91a3-45f1-bbf6-f509fb47da58' },
  { slug: 'train-1-net-zero-journey' },
  { slug: 'train-2-supply-chain' },
  { slug: 'carbon-fee-key-numbers', id: 'b5f055d2-202c-481e-bdb2-ebde7d3357e1' },
  { slug: 'esg-sme-guide', id: '436fcc35-a3ae-4eb1-b40f-d3725401ed47' },
  { slug: 'esg-report-2026', id: 'daily-0703-esg-report-season' },
  { slug: 'esg-report-verification-2026' },
  { slug: 'tcfd-guide', id: '97d35ed9-98e8-41ce-afe2-d79bae57f012' },
  { slug: 'renewable-2030-guide', id: '438e0227-fc35-4173-a656-0492df06c147' },
  { slug: 'esg-emission-scopes', id: 'article-esg-emission-scopes-20260714' },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  async redirects() {
    return RETIRED_COPIES.flatMap(({ slug, id }) =>
      [slug, id].filter((key): key is string => Boolean(key)).map((key) => ({
        source: `/article/${key}`,
        destination: `https://reading.com.tw/article/${slug}`,
        permanent: true,
      })),
    );
  },
};

export default nextConfig;
