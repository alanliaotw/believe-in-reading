'use client'

import { useState } from 'react'

/** 文末分享列：LINE、Facebook、複製連結。連結加 utm 方便在流量報表分辨來源 */
export default function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const tag = (src: string) => `${url}?utm_source=${src}&utm_medium=share`
  const line = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(tag('line'))}`
  const fb = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(tag('facebook'))}`
  const btn =
    'px-5 py-2 rounded-full border border-white/20 text-sm text-white/90 hover:border-emerald-400 hover:text-emerald-300 transition-colors'

  async function copy() {
    try {
      await navigator.clipboard.writeText(tag('copy'))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('複製這個連結：', tag('copy'))
    }
  }

  return (
    <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3" aria-label={`分享：${title}`}>
      <span className="text-sm text-white/50 mr-1">分享這篇</span>
      <a href={line} target="_blank" rel="noopener noreferrer" className={btn}>LINE</a>
      <a href={fb} target="_blank" rel="noopener noreferrer" className={btn}>Facebook</a>
      <button type="button" onClick={copy} className={btn}>{copied ? '已複製' : '複製連結'}</button>
    </div>
  )
}
