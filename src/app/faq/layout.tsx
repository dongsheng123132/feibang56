import type { Metadata } from 'next'
import { baseOpenGraph, alternateTypes } from '@/config/seo'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

export const metadata: Metadata = {
  title: '常见问题：菲律宾物流 FAQ',
  description: '中国到菲律宾专线常见问题，了解马尼拉海运空运时效、双清包税到门费用、体积重算法、包装及报关单证要求和人工查货方式。',
  alternates: {
    canonical: '/faq/',
    types: alternateTypes,
  },
  openGraph: {
    ...baseOpenGraph,
    url: '/faq/',
  },
}

export default function FaqLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: '常见问题', path: '/faq/' }]} />
      {children}
    </>
  )
}
