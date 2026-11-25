import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import PartnershipInquiry from '@/components/PartnershipInquiry'

const pageUrl = 'https://www.focus-esg.com/sustainability-consulting'
const pageTitle = '永續顧問｜企業 ESG 永續溝通顧問服務'
const pageDescription =
  '永續顧問服務：相信閱讀以《FOCUS 聚焦誌》的採訪編輯經驗，協助企業、基金會與學校做 ESG 內容企劃、永續報告書溝通、永續活動紀錄與專題報導，把永續行動說成利害關係人讀得懂的故事。'

export const metadata: Metadata = {
  title: `${pageTitle}｜相信閱讀`,
  description: pageDescription,
  keywords: '永續顧問, ESG顧問, 永續顧問公司, 永續溝通, ESG內容企劃, 永續報告書, 永續活動紀錄, 相信閱讀, 聚焦誌',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: '相信閱讀 Read & Believe',
    images: [{ url: 'https://www.focus-esg.com/focus-share-v2.jpg', width: 1200, height: 630 }],
    locale: 'zh_TW',
    type: 'website',
  },
}

const services = [
  {
    title: 'ESG 內容企劃',
    description:
      '從議題設定、採訪撰稿到專題呈現，把公司的永續行動整理成官網、社群與刊物都能用的內容，不再只有一本年度報告書。',
  },
  {
    title: '永續報告書溝通',
    description:
      '報告書寫完之後，協助把重點轉成經營者的話、員工看得懂的說明、客戶與投資人關心的摘要，讓揭露的資訊真的被讀到。',
  },
  {
    title: '永續活動紀錄',
    description:
      '論壇、淨灘、志工日、供應商大會，提供文字紀錄、人物訪談與成果報導，一場活動留下可以長期使用的內容資產。',
  },
  {
    title: '聚焦誌專題報導',
    description:
      '以《FOCUS 聚焦誌》的編輯標準做深度專題與人物專訪，刊登於實體雜誌與網站，讓永續成果有第三方媒體的呈現。',
  },
]

const steps = [
  { title: '需求訪談', description: '先了解公司的永續進度、要溝通的對象，以及手上已有的資料與成果。' },
  { title: '議題與內容規劃', description: '挑出最值得說的議題，排定內容形式、發布管道與時程。' },
  { title: '採訪與製作', description: '由編輯團隊採訪、撰稿、攝影與設計，內容發布前交由貴單位確認。' },
  { title: '發布與延伸', description: '協助刊登與社群延伸，並把素材整理成後續可重複使用的內容庫。' },
]

const faqs = [
  {
    question: '永續顧問是做什麼的？',
    answer:
      '永續顧問協助企業把永續（ESG）從法規要求變成做得到的工作。常見的服務範圍包括碳盤查與減碳規劃、永續報告書、ESG 評比回應，以及對內對外的永續溝通。每家顧問的專長不同，找顧問前要先弄清楚自己缺的是哪一塊。',
  },
  {
    question: '相信閱讀的永續顧問服務，和一般 ESG 顧問有什麼不同？',
    answer:
      '相信閱讀是媒體出身，發行實體雜誌《FOCUS 聚焦誌》，專長在永續溝通：議題設定、採訪撰稿、專題報導與活動紀錄。我們做的是把已經在做的永續行動，說成員工、客戶、投資人與社會大眾讀得懂、願意分享的內容。',
  },
  {
    question: '什麼樣的單位需要永續顧問？',
    answer:
      '需要對外揭露永續資訊的上市櫃公司、被客戶要求說明減碳進度的供應鏈廠商，以及想把永續成果說清楚的基金會、學校與品牌團隊，都是常見的合作對象。有成果卻說不清楚、活動辦完沒留下紀錄，是最常見的兩個起點。',
  },
  {
    question: '永續顧問怎麼收費？',
    answer:
      '費用依服務範圍、內容數量與期程而定，單場活動紀錄和整年度的內容企劃差別很大。相信閱讀會先了解需求，再提供對應的規劃與報價，歡迎直接填寫下方表單洽詢。',
  },
  {
    question: '還沒有永續報告書，也可以找永續顧問嗎？',
    answer:
      '可以。永續溝通不必等報告書完成才開始。先把正在做的事整理成清楚的故事，例如節能改善、員工照顧、社區參與，日後編製報告書時也會有現成的素材可用。',
  },
]

const relatedArticles = [
  { href: '/article/small-business-sustainability-first-steps', label: '中小企業做永續，先做對這 5 件小事' },
  { href: '/article/esg-report-repurpose-year-content', label: 'ESG 報告書做完之後，怎麼拆成一整年的內容' },
  { href: '/article/sustainability-event-to-content-assets', label: '永續活動辦完，怎麼變成一整季的內容資產' },
  { href: '/article/esg-greenwashing-check', label: '三步驟辨識「漂綠」' },
  { href: '/article/esg-report-verification-2026', label: 'ESG 報告書驗證在看什麼' },
  { href: '/article/carbon-inventory-explained', label: '碳盤查是什麼' },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: '永續顧問服務',
      alternateName: ['ESG 顧問', '永續溝通顧問'],
      serviceType: '永續顧問',
      description: pageDescription,
      url: pageUrl,
      areaServed: { '@type': 'Country', name: '台灣' },
      provider: {
        '@type': 'Organization',
        '@id': 'https://www.focus-esg.com/#organization',
        name: '相信閱讀國際股份有限公司',
        url: 'https://www.focus-esg.com',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: '永續顧問服務項目',
        itemListElement: services.map((service) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: service.title, description: service.description },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首頁', item: 'https://www.focus-esg.com/' },
        { '@type': 'ListItem', position: 2, name: '永續顧問', item: pageUrl },
      ],
    },
  ],
}

export default function SustainabilityConsultingPage() {
  return (
    <main className="relative min-h-screen bg-black text-white font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="fixed inset-0 z-0 opacity-20">
        <video autoPlay muted loop playsInline className="h-full w-full object-cover">
          <source src="/bg-video.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-12">
        <Link href="/" className="inline-flex items-center gap-2 text-emerald-400 text-sm mb-10 hover:underline">
          ← 回首頁
        </Link>

        <header>
          <p className="text-sm font-bold tracking-[0.28em] text-emerald-300">永續顧問</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight md:text-5xl md:leading-tight">
            永續顧問：把 ESG 行動，說成利害關係人讀得懂的故事
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-9 text-zinc-300">
            相信閱讀的永續顧問服務，專長在永續溝通。我們以發行《FOCUS 聚焦誌》的採訪編輯經驗，協助企業、基金會與學校做
            ESG 內容企劃、永續報告書溝通、活動紀錄與專題報導，讓做過的事被看見、被理解、被留下。
          </p>
          <a
            href="#cooperate"
            className="mt-8 inline-block rounded-full bg-emerald-500 px-8 py-3 font-bold text-black transition-colors hover:bg-emerald-400"
          >
            洽詢永續顧問服務
          </a>
        </header>

        <section className="mt-20">
          <h2 className="text-2xl font-black md:text-3xl">永續顧問服務項目</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {services.map((service) => (
              <div key={service.title} className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                <h3 className="text-lg font-bold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-300">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-black md:text-3xl">為什麼找媒體出身的永續顧問？</h2>
          <div className="mt-6 max-w-3xl space-y-5 text-base leading-8 text-zinc-300">
            <p>
              多數企業的永續工作卡在同一個地方：事情做了，卻說不清楚。報告書厚厚一本沒有人讀，活動辦完只剩幾張合照，
              減碳成果寫成一串沒有脈絡的數字。
            </p>
            <p>
              相信閱讀每天在做的，就是把碳費、ESG 報告書、自然風險這類複雜議題寫成讀者讀得懂的報導。
              我們把同一套編輯方法用在企業身上：先問讀者是誰、他們想知道什麼，再決定要說哪些事、怎麼說。
            </p>
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-black md:text-3xl">合作流程</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
                <span className="text-sm font-bold text-emerald-300">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-base font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-gray-400">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-black md:text-3xl">永續顧問常見問題</h2>
          <div className="mt-8 max-w-3xl divide-y divide-white/10 border-y border-white/10">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-6">
                <h3 className="text-lg font-bold text-white">{faq.question}</h3>
                <p className="mt-3 text-base leading-8 text-zinc-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-black md:text-3xl">延伸閱讀：做永續溝通之前</h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {relatedArticles.map((article) => (
              <li key={article.href}>
                <Link
                  href={article.href}
                  className="block rounded-lg border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-semibold text-zinc-200 transition-colors hover:border-emerald-500/50 hover:text-white"
                >
                  {article.label} →
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-7 text-gray-400">
            想先了解永續顧問有哪幾種、怎麼挑選，可以讀相信閱讀的
            <a
              href="https://reading.com.tw/sustainability-consulting"
              className="text-emerald-300 underline-offset-4 hover:underline"
            >
              永續顧問怎麼選
            </a>
            。
          </p>
        </section>
      </div>

      <PartnershipInquiry defaultService="永續顧問諮詢" />

      <Footer />
    </main>
  )
}
