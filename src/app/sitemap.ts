import type { MetadataRoute } from 'next'
import { newsArticles } from '@/content/news'

export const dynamic = 'force-static'

const baseUrl = 'https://www.phibong.com'

/** 基础页面最后一次实质改动的日期。别再写 new Date() —— 那会让每页 lastmod 天天变，搜索引擎会判定为噪声。
 * 2026-12-14 批次改动了首页/价格/联系/关于/FAQ/案例/跟踪/计算器页（描述补长、FAQ、跟踪页换诚实版等），
 * 这些页面用 UPDATED_DEC14；未动过的页面保留 12-05 基准。后续单页改动时同步 bump 对应行日期。 */
const SITE_CONTENT_UPDATED = new Date('2026-12-05T00:00:00+08:00')
const UPDATED_DEC14 = new Date('2026-12-14T00:00:00+08:00')
const UPDATED_DEC22 = new Date('2026-12-22T00:00:00+08:00')

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: UPDATED_DEC14, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${baseUrl}/philippines-line/`, lastModified: UPDATED_DEC22, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/en/china-to-philippines-sea-freight/`, lastModified: SITE_CONTENT_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/pricing/`, lastModified: UPDATED_DEC14, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/tools/cbm-calculator/`, lastModified: UPDATED_DEC14, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/news/`, lastModified: UPDATED_DEC22, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/faq/`, lastModified: UPDATED_DEC14, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/cases/`, lastModified: UPDATED_DEC14, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/about/`, lastModified: UPDATED_DEC14, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact/`, lastModified: UPDATED_DEC14, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/tracking/`, lastModified: UPDATED_DEC14, changeFrequency: 'monthly', priority: 0.6 },
  ]

  const articlePages: MetadataRoute.Sitemap = newsArticles.map((article) => ({
    url: `${baseUrl}/news/${article.slug}/`,
    lastModified: new Date(`${article.updated ?? article.date}T00:00:00+08:00`),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [...corePages, ...articlePages]
}
