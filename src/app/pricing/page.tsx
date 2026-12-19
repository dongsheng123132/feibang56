import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Calculator, Ship, Plane, Phone } from 'lucide-react';
import { OSS_IMAGES } from '@/config/oss';
import {
  baseOpenGraph, alternateTypes, AIR_RATES, SEA_RATES, PRICE_NOTE, PROMO_DATE, COMPANY,
  AIR_TIERS_TEXT, SEA_RATES_TEXT, DDP_SCOPE, MINIMUM_TEXT, serviceJsonLd,
} from '@/config/seo';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';
import CopyWechat from '@/components/CopyWechat';

export const metadata: Metadata = {
  title: '价格中心：菲律宾专线运费参考',
  description: '菲邦国际物流菲律宾专线运费参考：马尼拉海运小件按立方米计价、空运按公斤阶梯报价，双清包税到门，费用含出口报关、进口清关与关税增值税。实际总价以当票书面报价单为准。',
  alternates: { canonical: '/pricing/', types: alternateTypes },
  openGraph: { ...baseOpenGraph, url: '/pricing/' },
};

const pricingFaqs: [string, string][] = [
  ['海运到马尼拉多少钱一方？', '马尼拉海运小件双清包税到门：' + SEA_RATES_TEXT + '。请按货物和地址确认总价。'],
  ['空运到马尼拉多少钱一公斤？', '马尼拉包派阶梯参考价：' + AIR_TIERS_TEXT + '。以当票书面报价为准。'],
  ['报价里包含哪些费用？', DDP_SCOPE],
  ['最低起运量是多少？', MINIMUM_TEXT],
  ['价格和时效的有效期怎么算？', PRICE_NOTE + '时效为参考区间，请确认截货日期和清关安排。'],
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: pricingFaqs.map(([name, text]) => ({
    '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
  })),
};

export default function Pricing() {
  return (
    <div className="bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <BreadcrumbJsonLd items={[{ name: '价格中心', path: '/pricing/' }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [serviceJsonLd, faqSchema] }).replace(/</g, '\\u003c'),
      }} />
      <section className="bg-[#0b304e] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="mb-4 text-sm font-semibold tracking-widest text-[#ffb773]">深圳出发 · 马尼拉到门</p>
          <h1 className="text-3xl font-bold sm:text-5xl">菲律宾专线报价中心</h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-200">{PRICE_NOTE}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact/#inquiry" className="inline-flex min-h-12 items-center rounded-lg bg-[#ff922e] px-5 font-bold text-[#071f36] hover:bg-[#ffa654]">按货物询价</Link>
            <Link href="/tools/cbm-calculator/" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-slate-400 px-5 font-semibold hover:bg-white/10"><Calculator size={18} />试算运费</Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-5 py-12 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 p-5 sm:p-7 dark:border-slate-700">
            <h2 className="flex items-center gap-3 text-2xl font-bold"><Ship aria-hidden />马尼拉海运小件</h2>
            <p className="mt-3 text-sm">约 14–16 天，含清关。按计费体积报价。</p>
            <ul className="mt-5 divide-y divide-slate-200 dark:divide-slate-700">
              {SEA_RATES.map(item => (
                <li key={item.name} className="flex flex-wrap items-center justify-between gap-2 py-4">
                  <span className="font-medium">{item.cargo}</span>
                  <div className="text-right">
                    <strong className="text-2xl tabular-nums">{item.price}</strong> 元/立方米
                    {item.promo && <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">常规参考 {item.originalPrice} 元/立方米</p>}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-6">{SEA_RATES[0].promo && <>优惠参考价至 {PROMO_DATE}（北京时间）。</>}重货请确认是否按 1:500 折算。</p>
          </section>
          <section className="rounded-2xl border border-slate-200 p-5 sm:p-7 dark:border-slate-700">
            <h2 className="flex items-center gap-3 text-2xl font-bold"><Plane aria-hidden />马尼拉空运</h2>
            <p className="mt-3 text-sm">约 3–5 天，含清关。按计费重量匹配阶梯。</p>
            <ul className="mt-5 divide-y divide-slate-200 dark:divide-slate-700">
              {AIR_RATES.map(item => (
                <li key={item.name} className="flex flex-wrap items-center justify-between gap-2 py-4">
                  <span className="font-medium">{item.cargo} · {item.kg} 公斤起</span>
                  <div><strong className="text-2xl tabular-nums">{item.price}</strong> 元/公斤</div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-6">实际重量与体积重取大值，体积重除数以渠道规则为准。带电产品、化妆品等需先确认可承运性。</p>
          </section>
        </div>
        <section className="rounded-xl bg-slate-50 p-6 dark:bg-slate-900">
          <h2 className="text-xl font-bold">核价前请确认</h2>
          <p className="mt-3 leading-7">{MINIMUM_TEXT}</p>
          <p className="mt-3 leading-7">{DDP_SCOPE}</p>
          <Link href="/news/philippines-ddp-quote-breakdown/" className="mt-4 inline-block font-semibold underline underline-offset-4">查看报价单费用拆解</Link>
        </section>
        <section className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#0b304e] p-6 text-white sm:p-8">
          <div>
            <h2 className="text-2xl font-bold">按实际货物核价</h2>
            <p className="my-4 text-slate-200">请发品名、件数、箱规、重量和收货城市。</p>
            <div className="flex flex-wrap gap-4">
              <a href={'tel:' + COMPANY.telephone} className="inline-flex min-h-11 items-center gap-2 font-semibold"><Phone size={17} aria-hidden />{COMPANY.telephoneDisplay}</a>
              <Link href="/contact/#inquiry" className="inline-flex min-h-11 items-center underline underline-offset-4">整理询价内容</Link>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Image src={OSS_IMAGES.wechatQR} alt="菲邦客服微信二维码" width={112} height={112} className="rounded-lg bg-white p-1" />
            <div><p className="mb-2">微信号：{COMPANY.wechat}</p><CopyWechat /></div>
          </div>
        </section>
        <section>
          <h2 className="mb-5 text-2xl font-bold">价格常见问题</h2>
          {pricingFaqs.map(([q, a]) => (
            <details key={q} className="border-t border-slate-200 py-4 dark:border-slate-700">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-3 leading-7">{a}</p>
            </details>
          ))}
        </section>
      </div>
    </div>
  );
}
