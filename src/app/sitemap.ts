import type { MetadataRoute } from 'next'
import { newsArticles } from '@/content/news'

export const dynamic = 'force-static'

const baseUrl = 'https://www.phibong.com'

// 按页面实质修改记录日期，避免重新部署时全站滚动变更。
const UPDATED_DEC19 = new Date('2026-12-19T00:00:00+08:00')

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: UPDATED_DEC19, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${baseUrl}/philippines-line/`, lastModified: UPDATED_DEC19, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/en/china-to-philippines-sea-freight/`, lastModified: UPDATED_DEC19, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/pricing/`, lastModified: UPDATED_DEC19, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/tools/cbm-calculator/`, lastModified: UPDATED_DEC19, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/news/`, lastModified: UPDATED_DEC19, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/faq/`, lastModified: UPDATED_DEC19, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/cases/`, lastModified: UPDATED_DEC19, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/about/`, lastModified: UPDATED_DEC19, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact/`, lastModified: UPDATED_DEC19, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/tracking/`, lastModified: UPDATED_DEC19, changeFrequency: 'monthly', priority: 0.6 },
  ]

  const articlePages: MetadataRoute.Sitemap = newsArticles.map((article) => ({
    url: `${baseUrl}/news/${article.slug}/`,
    lastModified: new Date(`${article.updated ?? article.date}T00:00:00+08:00`),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [...corePages, ...articlePages]
}
