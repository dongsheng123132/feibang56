'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { COMPANY, HOURS } from '@/config/seo'

const links = [
  ['/philippines-line/','菲律宾专线','Philippines Line'], ['/en/china-to-philippines-sea-freight/','English · DDP Rates','DDP Rates'],
  ['/pricing/','运价说明','Pricing'],['/tools/cbm-calculator/','运费计算','Calculator'],
  ['/tracking/','货物跟踪','Tracking'],['/cases/','发货场景','Shipping examples'],
  ['/faq/','常见问题','FAQ'],['/news/','发货指南','Guides'],['/about/','关于我们','About'],['/contact/','联系我们','Contact'],
]
export default function Footer(){
  const en = usePathname()?.startsWith('/en/')
  return <footer className="fb-footer">
    <div className="fb-container">
      <div className="fb-columns">
        <div><strong>{en?'Fibong International Logistics':COMPANY.brandName}</strong>
          <a href={'tel:'+COMPANY.telephone}>{COMPANY.telephoneDisplay}</a>
          <a href={'mailto:'+COMPANY.email}>{COMPANY.email}</a>
          <p>{en?'WeChat':'微信'} · {COMPANY.wechat}</p>
        </div>
        <nav aria-label={en?'Resources':'服务与指南'}>
          {links.map(([href,zh,english])=><Link key={href} href={href}>{en?english:zh}</Link>)}
        </nav>
        <div><strong>{en?'Shenzhen warehouse':'深圳收货仓'}</strong>
          <p>{en?'Receiving on 1/F, Building 26, Cuigang Industrial Zone 4, Huaide, Fuyong, Bao’an, Shenzhen':COMPANY.receiving}</p>
          <p>{en?'Service hours · Mon–Fri 9:00–18:00, Sat 9:00–17:00':'客服时间 · '+HOURS}</p>
        </div>
      </div>
      <div className="fb-legal"><span>© {new Date().getFullYear()} {COMPANY.legalName}</span><span>{en?'USCC':'统一社会信用代码'} {COMPANY.uscc}</span></div>
    </div>
  </footer>
}
