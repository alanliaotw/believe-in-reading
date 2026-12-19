import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SiteAnalytics from "@/components/SiteAnalytics";

const inter = Inter({ subsets: ["latin"] });

// 🚀 就在這裡！把這段 SEO 代碼貼進去
export const metadata: Metadata = {
  metadataBase: new URL('https://www.focus-esg.com'),
  other: {
    'facebook-domain-verification': 'zdsbn5k7rit65s9fz1edntyi99rjvx',
  },
  title: '聚焦誌 Focus Journal｜相信閱讀官方網站',
  description: '《FOCUS 聚焦誌》官方網站，由相信閱讀國際股份有限公司發行，專注於永續發展、ESG 趨勢、環境工程與社會責任報導。',
  keywords: '聚焦誌, FOCUS聚焦誌, 聚焦誌官方, 相信閱讀, ESG報導, 永續發展, 環境工程',
  alternates: {
    canonical: './',
    types: { 'application/rss+xml': '/feed.xml' },
  },
  // 允許 Google 用大圖、完整摘要顯示（Discover 推薦欄要大圖才會推）；/studio 由 next-sanity 自己設 noindex
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    title: '聚焦誌 Focus Journal｜相信閱讀官方網站',
    description: '引領永續思維的深度媒體',
    url: 'https://www.focus-esg.com',
    siteName: '聚焦誌 Focus Journal',
    images: [
      {
        url: '/brand-logo.png', 
        width: 800,
        height: 600,
      },
    ],
    locale: 'zh_TW',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body className={inter.className}>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
