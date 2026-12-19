import type { Metadata } from 'next'
import { baseOpenGraph, alternateTypes } from '@/config/seo'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

export const metadata: Metadata = {
  title: '合作说明：主体与价格口径核对',
  description: '本页说明菲邦国际物流的合作与核验方式：公司主体与统一社会信用代码、公开参考价口径、可核对的流程资料，以及脱敏履约记录的索取方式。',
  alternates: {
    canonical: '/cases/',
    types: alternateTypes,
  },
  openGraph: {
    ...baseOpenGraph,
    url: '/cases/',
  },
}

export default function CasesLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: '合作说明', path: '/cases/' }]} />
      {children}
    </>
  )
}
