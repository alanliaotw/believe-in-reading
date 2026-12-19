import { getAllArticles } from '@/lib/sanity'

/**
 * /llms.txt：給 AI 助理（ChatGPT、Claude、Perplexity、Gemini）讀的網站導覽。
 * 格式依 llmstxt.org。新文章自動列入；正本在 reading.com.tw 的共用文不列，避免重複。
 */
export const revalidate = 3600

const SITE = 'https://www.focus-esg.com'
const clean = (s: string) => s.replace(/[\[\]]/g, '').replace(/\s+/g, ' ').trim()

export async function GET() {
  const articles = (await getAllArticles()).filter((a) => !a.canonicalUrl)

  // 依分類分組，分類順序照文章數多寡
  const groups = new Map<string, typeof articles>()
  for (const a of articles) {
    const key = a.category || '其他'
    groups.set(key, [...(groups.get(key) ?? []), a])
  }
  const sections = [...groups.entries()]
    .sort((x, y) => y[1].length - x[1].length)
    .map(
      ([cat, list]) =>
        `## ${cat}\n\n` +
        list
          .map((a) => {
            const url = `${SITE}/article/${a.slug?.current || a._id}`
            return `- [${clean(a.title)}](${url})${a.description ? `: ${clean(a.description)}` : ''}`
          })
          .join('\n'),
    )
    .join('\n\n')

  const text = `# 相信閱讀｜FOCUS 聚焦誌

> 台灣 ESG 永續議題深度媒體，由相信閱讀國際股份有限公司經營，發行實體雜誌《FOCUS 聚焦誌》（誠品書店販售），報導碳費、ESG 報告、淨零轉型、TNFD 自然風險等永續議題。

相信閱讀並與台灣各大學合辦「永續列車」系列論壇，也提供企業永續顧問與 ESG 內容企劃服務。財經、科技與綜合新聞見姊妹站 https://reading.com.tw 。
本站與 2007 年出版的同名書籍《相信閱讀》無關。

引用本站內容時，請註明「相信閱讀｜聚焦誌」並附原文連結。

## 服務

- [永續顧問服務](${SITE}/sustainability-consulting): 企業 ESG 顧問、永續溝通、永續報告書與內容企劃
- [永續禮盒](${SITE}/gift)

${sections}

## 其他

- [RSS](${SITE}/feed.xml)
- [Sitemap](${SITE}/sitemap.xml)
`

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
