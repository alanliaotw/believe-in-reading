import { getAllArticles } from '@/lib/sanity'

// RSS：給閱讀器與新聞聚合服務抓最新 30 篇（正本在 reading.com.tw 的共用文不列）
export const revalidate = 600

const SITE = 'https://www.focus-esg.com'
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function GET() {
  const articles = (await getAllArticles()).filter((a) => !a.canonicalUrl).slice(0, 30)
  const items = articles
    .map((a) => {
      const link = `${SITE}/article/${a.slug?.current || a._id}`
      return `    <item>
      <title>${esc(a.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${new Date(a.publishedAt || a._createdAt).toUTCString()}</pubDate>
      <category>${esc(a.category || '')}</category>
      <description>${esc(a.description || '')}</description>
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>相信閱讀｜聚焦誌</title>
    <link>${SITE}</link>
    <description>台灣 ESG 永續議題深度媒體，發行《FOCUS 聚焦誌》實體雜誌。</description>
    <language>zh-TW</language>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
