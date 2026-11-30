import { createClient } from '@sanity/client'
import type { PortableTextBlock } from '@portabletext/types'
import { apiVersion, dataset, projectId } from '../sanity/env'

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
})

export type ArticleBodyImage = {
  _type: 'image'
  _key: string
  caption?: string
  alt?: string
  assetUrl?: string
  dimensions?: {
    width?: number
    height?: number
    aspectRatio?: number
  }
}

export type Article = {
  _id: string
  category: string
  title: string
  slug?: {
    current?: string
  }
  description?: string
  body?: (PortableTextBlock | ArticleBodyImage)[]
  imageUrl?: string
  videoUrl?: string
  colorStyle?: string
  publishedAt?: string
  featured?: boolean
  canonicalUrl?: string
  status: 'published' | 'draft'
  _createdAt: string
  _updatedAt?: string
}

const PUBLISHED_ARTICLE_FIELDS = `
  _id,
  _createdAt,
  _updatedAt,
  category,
  title,
  slug,
  description,
  body[] {
    ...,
    _type == "image" => {
      "assetUrl": asset->url,
      "dimensions": asset->metadata.dimensions
    }
  },
  imageUrl,
  videoUrl,
  colorStyle,
  publishedAt,
  featured,
  canonicalUrl,
  status
`

const VISIBLE_PUBLISHED_ARTICLE_FILTER = `
  _type == "article" &&
  status == "published" &&
  (!defined(publishedAt) || dateTime(publishedAt) <= dateTime(now()))
`

export async function getAllArticles(): Promise<Article[]> {
  return sanityClient.fetch(
    `*[${VISIBLE_PUBLISHED_ARTICLE_FILTER}] | order(coalesce(publishedAt, _createdAt) desc, _createdAt desc) { ${PUBLISHED_ARTICLE_FIELDS} }`
  )
}

export async function getArticlesByCategory(category: string): Promise<Article[]> {
  return sanityClient.fetch(
    `*[${VISIBLE_PUBLISHED_ARTICLE_FILTER} && category == $category] | order(coalesce(publishedAt, _createdAt) desc, _createdAt desc) { ${PUBLISHED_ARTICLE_FIELDS} }`,
    { category }
  )
}

export async function getArticleBySlugOrId(key: string): Promise<Article | null> {
  return sanityClient.fetch(
    `*[${VISIBLE_PUBLISHED_ARTICLE_FILTER} && (slug.current == $key || _id == $key)][0] { ${PUBLISHED_ARTICLE_FIELDS} }`,
    { key }
  )
}

/** 延伸閱讀：同分類、本站自己的文章優先（正本在 reading.com.tw 的不挑，連結才幫得到本站收錄），不足再用其他分類補 */
export async function getRelatedArticles(category: string, excludeId: string, limit = 3): Promise<Article[]> {
  const fields = `_id, _createdAt, category, title, slug, description, imageUrl, publishedAt, status,
    "body": body[_type == "image"][0...1] { _type, "assetUrl": asset->url }`
  const order = `order(coalesce(publishedAt, _createdAt) desc)`
  const base = `${VISIBLE_PUBLISHED_ARTICLE_FILTER} && _id != $excludeId && !defined(canonicalUrl)`
  const same: Article[] = await sanityClient.fetch(
    `*[${base} && category == $category] | ${order} [0...$limit] { ${fields} }`,
    { category, excludeId, limit }
  )
  if (same.length >= limit) return same
  const others: Article[] = await sanityClient.fetch(
    `*[${base} && category != $category] | ${order} [0...$limit] { ${fields} }`,
    { category, excludeId, limit }
  )
  return [...same, ...others].slice(0, limit)
}
