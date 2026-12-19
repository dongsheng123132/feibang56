import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { Calculator, Ship, Plane, Truck, Package, Clock, Shield, CheckCircle, Phone, Mail, MessageCircle } from 'lucide-react'
import { OSS_IMAGES } from '@/config/oss'
import { baseOpenGraph, alternateTypes, isPromoActive, effectivePrice } from '@/config/seo'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

export const metadata: Metadata = {
  title: '价格中心：菲律宾专线运费参考',
  description: '菲邦国际物流菲律宾专线运费参考：马尼拉海运小件按立方米计价、空运按公斤阶梯报价，双清包税到门，费用含出口报关、进口清关与关税增值税。公开参考价，实际总价以当票书面报价单为准。',
  alternates: {
    canonical: '/pricing/',
    types: alternateTypes,
  },
  openGraph: {
    ...baseOpenGraph,
    url: '/pricing/',
  },
}

// 价格数字均取自本页已显示的报价（空运按 kg 计，海运按立方米计）
// 促销价由 src/config/seo.ts 的 PROMO_UNTIL 控制：到期后自动回落到原价口径（本页在构建时求值）
const pricingTiers: { name: string; price: number; unitText: string }[] = [
  { name: '马尼拉空运 普通货物 50公斤起（月促销）', price: 24, unitText: 'kg' },
  { name: '马尼拉空运 普通货物 100公斤起（月促销）', price: 23, unitText: 'kg' },
  { name: '马尼拉空运 普通货物 300公斤起（月促销）', price: 22.5, unitText: 'kg' },
  { name: '马尼拉空运 敏感货物 100公斤起', price: 31, unitText: 'kg' },
  { name: isPromoActive() ? '马尼拉海运小件 普通货物（促销，原价700）' : '马尼拉海运小件 普通货物', price: effectivePrice(650, 700), unitText: '立方米' },
  { name: isPromoActive() ? '马尼拉海运小件 敏感货物（促销，原价800）' : '马尼拉海运小件 敏感货物', price: effectivePrice(750, 800), unitText: '立方米' },
  { name: isPromoActive() ? '马尼拉海运小件 特殊货物（促销，原价900）' : '马尼拉海运小件 特殊货物', price: effectivePrice(850, 900), unitText: '立方米' },
]

// 价格类常见问题（与页面显示的报价保持一致；促销口径随 PROMO_UNTIL 变化）
const pricingFaqs: [string, string][] = [
  ['海运到马尼拉多少钱一方？', isPromoActive()
    ? '海运小件双清包税到门：普货限时促销价 650 元/立方米（原价 700），敏感货 750 元/立方米（原价 800），特货 850 元/立方米（原价 900）。具体以当票书面报价为准。'
    : '海运小件双清包税到门现行价：普货 700 元/立方米，敏感货 800 元/立方米，特货 900 元/立方米。具体以当票书面报价为准。'],
  ['空运到马尼拉多少钱一公斤？', '马尼拉包派阶梯参考运价：普货 50 公斤起 24 元/公斤、100 公斤起 23 元/公斤、300 公斤起 22.5 元/公斤；敏感货 100 公斤起 31 元/公斤。以当票书面报价为准。'],
  ['报价里包含哪些费用？', '包含中国段提货与出口报关、干线海运或空运费、菲律宾进口清关与关税增值税、以及末端派送。不含特殊包装、超重超尺寸、偏远地区附加等，报价单会逐项列出。'],
  ['最低起运量是多少？', '海运拼箱最低 1 立方米起收，空运最低 45 公斤起收（50 公斤起可享阶梯价），快递小包最低 0.5 公斤起收。'],
  ['价格和时效的有效期怎么算？', '所有价格与时效以报价当日为准；船期与汇率波动时可能调整。促销价有明确的截止日期，到期后页面会自动回到现行价。'],
];

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: '菲律宾专线物流',
  provider: { '@id': 'https://www.phibong.com/#org' },
  areaServed: { '@type': 'Country', name: '菲律宾' },
  offers: pricingTiers.map((tier) => ({
    '@type': 'Offer',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      name: tier.name,
      price: tier.price,
      priceCurrency: 'CNY',
      unitText: tier.unitText,
    },
  })),
}

export default function Pricing() {
  return (
    <div className="min-h-screen">
      <BreadcrumbJsonLd items={[{ name: '价格中心', path: '/pricing/' }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, '\\u003c') }}
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              菲律宾专线报价中心
            </h1>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              透明价格，优质服务，马尼拉双清包税到门专线，海运空运双渠道满足您的不同需求
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact" 
                className="bg-yellow-400 text-green-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-colors inline-flex items-center justify-center"
              >
                <Phone className="mr-2 h-5 w-5" />
                立即咨询报价
              </Link>
              <Link 
                href="/philippines-line" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-green-900 transition-colors inline-flex items-center justify-center"
              >
                了解服务详情
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 促销价格横幅 */}
      <section className="bg-red-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-lg font-semibold">
              {isPromoActive()
                ? '🎉 海运小件限时特惠：普货650元/方起（原价700）| 空运近期参考：马尼拉包派 50 公斤起 24 元/kg（以当票书面报价为准）'
                : '海运小件现行价：普货700元/方起 | 空运近期参考：马尼拉包派 50 公斤起 24 元/kg（以当票书面报价为准）'}
            </p>
          </div>
        </div>
      </section>

      {/* 空运价格表 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <Plane className="h-6 w-6 text-blue-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                马尼拉空运价格表
              </h2>
            </div>
            <p className="text-xl text-gray-600">
              时效3-5天，马尼拉包派，50 公斤起运；近期公开阶梯参考运价如下（以当票书面报价为准）
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 普通货物价格 */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-200">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-blue-900 mb-2">普通货物</h3>
                <p className="text-blue-700">一般贸易货物，正常清关</p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-yellow-400">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">50公斤起</span>
                    <span className="text-2xl font-bold text-red-600">24元/kg</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">近期公开参考价</p>
                </div>
                
                <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-green-400">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">100公斤起</span>
                    <span className="text-2xl font-bold text-red-600">23元/kg</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">批量优惠价格</p>
                </div>
                
                <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-purple-400">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">300公斤起</span>
                    <span className="text-2xl font-bold text-red-600">22.5元/kg</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">大批量最优价格</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-blue-200">
                <div className="flex items-center text-sm text-blue-700">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>时效：3-5 天到达马尼拉（含清关）</span>
                </div>
                <div className="flex items-center text-sm text-blue-700 mt-2">
                  <Truck className="h-4 w-4 mr-2" />
                  <span>服务：包派送到门</span>
                </div>
              </div>
            </div>

            {/* 敏感货物价格 */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 border-2 border-orange-200">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-orange-900 mb-2">敏感货物</h3>
                <p className="text-orange-700">带电、化妆品、食品等敏感类货物</p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-orange-400">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">100公斤起</span>
                    <span className="text-2xl font-bold text-orange-600">31元/kg</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">敏感货物专线价格</p>
                </div>
                
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">敏感货物包括：</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 带电产品（手机、平板、充电宝等）</li>
                    <li>• 化妆品、护肤品</li>
                    <li>• 食品、保健品</li>
                    <li>• 其他需要特殊处理的货物</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-orange-200">
                <div className="flex items-center text-sm text-orange-700">
                  <Shield className="h-4 w-4 mr-2" />
                  <span>专业敏感货物处理渠道</span>
                </div>
                <div className="flex items-center text-sm text-orange-700 mt-2">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  <span>清关成功率高</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 海运价格表 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <Ship className="h-6 w-6 text-green-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                马尼拉海运价格表
              </h2>
            </div>
            <p className="text-xl text-gray-600">
              双清包税到门，按立方计费；{isPromoActive()
                ? '下表为限时促销价（原价 700/800/900 元/立方米），以客服确认为准'
                : '下表为现行价（元/立方米），以客服确认为准'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 普通货物 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-blue-500">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">普通货物</h3>
                <div className="text-3xl font-bold text-blue-600 mb-1">{effectivePrice(650, 700)}元</div>
                <div className="text-gray-600">{isPromoActive() ? '每立方米 · 限时促销（原价 700 元）' : '每立方米 · 现行价'}</div>
              </div>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>一般贸易货物</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>双清包税服务</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>门到门配送</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>15天稳定时效</span>
                </li>
              </ul>
              
              <Link 
                href="/contact" 
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center block"
              >
                立即咨询
              </Link>
            </div>

            {/* 敏感货物 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-orange-500 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  推荐
                </span>
              </div>
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">敏感货物</h3>
                <div className="text-3xl font-bold text-orange-600 mb-1">{effectivePrice(750, 800)}元</div>
                <div className="text-gray-600">{isPromoActive() ? '每立方米 · 限时促销（原价 800 元）' : '每立方米 · 现行价'}</div>
              </div>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>带电、化妆品等</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>专业敏感货渠道</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>清关成功率高</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>安全可靠</span>
                </li>
              </ul>
              
              <Link 
                href="/contact" 
                className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors text-center block"
              >
                立即咨询
              </Link>
            </div>

            {/* 特殊货物 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-purple-500">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">特殊货物</h3>
                <div className="text-3xl font-bold text-purple-600 mb-1">{effectivePrice(850, 900)}元</div>
                <div className="text-gray-600">{isPromoActive() ? '每立方米 · 限时促销（原价 900 元）' : '每立方米 · 现行价'}</div>
              </div>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>液体、粉末等</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>特殊处理渠道</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>专业操作团队</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>定制化服务</span>
                </li>
              </ul>
              
              <Link 
                href="/contact" 
                className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors text-center block"
              >
                立即咨询
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 价格说明 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">价格说明</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">包含服务</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    <span>出口清关费用</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    <span>进口清关费用</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    <span>关税和增值税</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    <span>马尼拉市内派送</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    <span>全程货物跟踪</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">注意事项</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• 价格仅供参考，具体以实际报价为准</li>
                  <li>• 海运按立方计费，空运按重量计费</li>
                  <li>• 敏感货物需提前确认可运输性</li>
                  <li>• 超大超重货物需单独报价</li>
                  <li>• 价格有效期为报价当日</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 联系方式 */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              获取专属报价方案
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              专业客服团队为您提供一对一服务，根据您的货物特性制定最优物流方案
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">电话咨询</h3>
              <p className="text-blue-100 mb-4">专业客服在线解答</p>
              <a 
                href="tel:18665996202" 
                className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors inline-block"
              >
                18665996202
              </a>
            </div>

            <div className="text-center">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">微信咨询</h3>
              <p className="text-blue-100 mb-2">添加微信获取报价</p>
              <div className="mb-2">
                <Image
                  src={OSS_IMAGES.wechatQR}
                  alt="微信二维码"
                  width={80}
                  height={80}
                  className="mx-auto bg-white p-1 rounded-lg"
                />
              </div>
              <p className="text-blue-100 text-sm mb-4">微信号：SGLYwjm</p>
              <button className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">
                扫码添加微信
              </button>
            </div>

            <div className="text-center">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">在线留言</h3>
              <p className="text-blue-100 mb-4">留下联系方式，我们主动联系您</p>
              <Link 
                href="/contact" 
                className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
              >
                在线留言
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 价格常见问题（静态可见，供搜索引擎与 AI 抓取） */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">价格常见问题</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {pricingFaqs.map(([q, a]) => (
              <div key={q} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="font-bold text-lg mb-2 text-gray-900">{q}</h3>
                <p className="text-gray-700 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: pricingFaqs.map(([q, a]) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          }).replace(/</g, '\\u003c'),
        }}
      />
    </div>
  )
}