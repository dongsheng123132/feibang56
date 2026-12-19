import type { Metadata } from 'next'
import { baseOpenGraph, alternateTypes } from '@/config/seo'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

const description = '核对深圳市菲邦国际物流有限公司的登记主体、统一社会信用代码和深圳福永收货仓地址。查看仓库实景，了解发往马尼拉、宿务、达沃和怡朗的海空运服务。'

export const metadata: Metadata = {
  title: '关于菲邦国际物流｜公司资料与深圳福永仓',
  description,
  alternates: {
    canonical: '/about/',
    types: alternateTypes,
  },
  openGraph: {
    ...baseOpenGraph,
    description,
    url: '/about/',
  },
}

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: '关于我们', path: '/about/' }]} />
      {children}
    </>
  )
}
