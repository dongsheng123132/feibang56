import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { ArrowRight, ArrowUpRight, Calculator, Ship, Plane, Phone, Plus } from 'lucide-react'
import { baseOpenGraph, SITE_URL, WEBSITE_ID, alternateTypes, COMPANY, SEA_RATES, AIR_RATES, PROMO_DATE, HOURS, MINIMUM_TEXT, DDP_SCOPE } from '@/config/seo'
import SeaLane from '@/components/SeaLane'
import CopyWechat from '@/components/CopyWechat'

export const metadata: Metadata = {
  alternates: { canonical: '/', types: alternateTypes },
  openGraph: { ...baseOpenGraph, url: '/' },
}

const questions = [
  ['菲邦国际物流是做什么的？', `${COMPANY.legalName}成立于 2021 年，统一社会信用代码为 ${COMPANY.uscc}。我们提供从中国到菲律宾的海运与空运专线服务，在深圳宝安福永收货。`],
  ['海运和空运到马尼拉要多久？', '海运约 14–16 天，空运约 3–5 天，均含清关。宿务、达沃、怡朗等地需要另计菲律宾境内的转运与派送时间。'],
  ['双清包税到门包含哪些费用？', DDP_SCOPE],
  ['小件能寄吗？最低怎么计费？', MINIMUM_TEXT],
  ['发货后怎么查进度？', `请提供运单号、发货日期和收货城市，由客服核对运输节点。电话 ${COMPANY.telephoneDisplay}，微信 ${COMPANY.wechat}，服务时间为${HOURS}。网站暂不提供运单自助查询。`],
]
const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type':'WebPage', '@id': SITE_URL+'/#webpage', url:SITE_URL+'/', name:'深圳到菲律宾海运空运专线 · 菲邦国际物流',
      inLanguage:'zh-CN', isPartOf:{'@id':WEBSITE_ID},about:{'@id':SITE_URL+'/philippines-line/#service'}, dateModified:'2026-12-19' },
    { '@type':'FAQPage', mainEntity:questions.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}})) },
  ],
}
const guides = [
  ['菲律宾双清包税，报价单要看哪几项？','philippines-ddp-quote-breakdown'],
  ['发货前要准备哪些清关资料？','philippines-customs-documents-checklist'],
  ['到宿务、达沃和怡朗，怎样安排转运？','philippines-outer-island-delivery'],
]
export default function Home() {
  const [sea] = SEA_RATES
  const [air] = AIR_RATES
  return <div className="fb-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,'\\u003c')}}/>
    <section className="fb-hero">
      <div className="fb-container fb-crossing">
        <div className="fb-intro">
          <p className="fb-kicker">深圳 <ArrowRight size={24}/> 马尼拉</p>
          <h1>菲律宾专线<br/>海空运双清到门</h1>
          <p className="fb-lead">深圳福永仓收货，出口报关、菲律宾清关和末端派送由菲邦衔接。马尼拉以外的地址也可咨询转运。</p>
          <div className="fb-actions">
            <Link className="fb-action" href="/contact/#inquiry">获取书面报价 <ArrowUpRight size={19}/></Link>
            <Link className="fb-line" href="/tools/cbm-calculator/"><Calculator size={18}/> 估算运费</Link>
          </div>
        </div>
        <SeaLane/>
      </div>
    </section>
    <section className="fb-container fb-rates" aria-label="马尼拉普货参考运价">
      <div className="fb-rate-title">
        <h2>马尼拉普货参考价</h2>
        <Link href="/pricing/">全部运价及费用说明 <ArrowRight size={16}/></Link>
      </div>
      <Link className="fb-rate" href="/pricing/">
        <Ship size={34} strokeWidth={1.5}/>
        <div><strong>海运小件</strong><small>约 14–16 天</small></div>
        <div><b>¥{sea.price}</b> / 方<small>{sea.promo?'优惠至 '+PROMO_DATE:'常规参考价'}</small></div>
      </Link>
      <Link className="fb-rate" href="/pricing/">
        <Plane size={34} strokeWidth={1.5}/>
        <div><strong>空运普货</strong><small>约 3–5 天</small></div>
        <div><b>¥{air.price}</b> / 公斤<small>{air.kg} 公斤档参考价</small></div>
      </Link>
    </section>
    <section className="fb-container fb-section fb-pair">
      <div className="fb-photo">
        <Image src="/company-3.jpg" width="960" height="720" alt="菲邦深圳仓内的装货月台与待运货物"/>
        <span>深圳 · 福永收货仓</span>
      </div>
      <div>
        <p className="fb-kicker">发货流程</p>
        <h2>从深圳仓到收货地址</h2>
        <ol>{[
          ['核对货物和运价','提供品名、箱数、每箱长宽高、毛重和收货地址。带电、液体和食品请先确认能否承运。'],
          ['确认报价后送仓','核对报价包含的税费、派送区域及附加费，向客服取得入仓信息，送仓后按复尺复重确认。'],
          ['清关与派送','货物抵达菲律宾后办理清关，再按约定地址派送。需要查货时，请把运单号交给客服。'],
        ].map(([title,desc],i)=><li key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div></li>)}</ol>
        <Link className="fb-link" href="/tracking/">联系查货 <ArrowRight size={17}/></Link>
      </div>
    </section>
    <section className="fb-answers">
      <div className="fb-container fb-section fb-pair">
        <div><p className="fb-kicker">发货指南</p><h2>装箱前，先确认这些事</h2>
          {guides.map(([t,slug])=><Link key={slug} href={'/news/'+slug+'/'} className="fb-guide">{t}<ArrowUpRight size={17}/></Link>)}
        </div>
        <div>{questions.map(([q,a])=><details key={q}><summary>{q}<Plus size={20}/></summary><p>{a}</p></details>)}
          <Link className="fb-link" href="/faq/">更多常见问题 <ArrowRight size={17}/></Link>
        </div>
      </div>
    </section>
    <section className="fb-container fb-final">
      <div><h2>有货要发往菲律宾？</h2><p>告诉我们货物尺寸和收货城市，确认当票价格。</p></div>
      <div className="fb-actions">
        <a className="fb-action" href={'tel:'+COMPANY.telephone}><Phone size={17}/>{COMPANY.telephoneDisplay}</a>
        <CopyWechat/>
      </div>
    </section>
  </div>
}
