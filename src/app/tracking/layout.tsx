import type { Metadata } from 'next'
import { baseOpenGraph, alternateTypes } from '@/config/seo'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

export const metadata: Metadata = {
  title: '货物跟踪',
  description: '菲邦货物跟踪说明：网站暂不提供运单号自助查询，凭运单号联系客服核对（电话18665996202、微信SGLYwjm、邮箱506282956@qq.com），海运约14–16天、空运约3–5天。',
  alternates: {
    canonical: '/tracking/',
    types: alternateTypes,
  },
  openGraph: {
    ...baseOpenGraph,
    url: '/tracking/',
  },
}

export default function TrackingLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: '货物跟踪', path: '/tracking/' }]} />
      {children}
    </>
  )
}
