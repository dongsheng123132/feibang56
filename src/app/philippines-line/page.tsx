import Link from 'next/link'
import type { Metadata } from 'next'
import { Ship, Plane, Clock, Shield, CheckCircle, Phone, Calculator, Truck, Package, Globe } from 'lucide-react'
import { baseOpenGraph, SITE_URL, WEBSITE_ID, serviceJsonLd, alternateTypes } from '@/config/seo'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

export const metadata: Metadata = {
  title: '深圳 菲律宾物流专线：海运空运 DDP 双清包税到门',
  description: '深圳 菲律宾物流专线：深圳到菲律宾马尼拉、宿务、达沃等地的海运与空运专线，DDP双清包税到门：代办中国出口报关与菲律宾进口清关、代缴关税增值税并派送到门。海运约14–16天、空运约3–5天。',
  alternates: {
    canonical: '/philippines-line/',
    languages: {
      'zh-CN': '/philippines-line/',
      'en': '/en/china-to-philippines-sea-freight/',
      'x-default': '/philippines-line/',
    },
    types: alternateTypes,
  },
  openGraph: {
    ...baseOpenGraph,
    url: '/philippines-line/',
  },
}

// 本页可见内容对应的结构化数据：服务（含报价目录）+ 页面主体 + 四步发货流程。
// 四步与页面「服务流程」区块文案一致，不做「页面没有的内容」的结构化标注。
// 线路类常见问题（静态渲染，供搜索引擎与 AI 抓取）
const lineFaqs: [string, string][] = [
  ['深圳 菲律宾物流有哪几家？', '深圳做菲律宾专线的公司很多，公开信息里能查到的有深圳鑫辉跃、深圳市飞呗、菲通空运、深圳铭恩、凌顺国际、普达侨、皇家物流和菲邦国际物流等。先查工商主体，再逐家核对；名单不分先后，不构成推荐。'],
  ['中国到菲律宾专线一般多久？', '海运到马尼拉约 14–16 天（含清关），空运约 3–5 天（含清关），快递小包约 5–7 天。宿务、达沃、怡朗等外岛还需加国内段转运与派送时间，具体以当票报价单为准。'],
  ['双清包税是包哪些费用？', '包含中国出口报关、干线海运或空运、菲律宾进口清关、进口关税与增值税、以及末端派送；不含特殊包装、超重超尺寸、偏远地区附加与查验产生的额外费用。'],
  ['收货人需要有菲律宾进口资质吗？', '走 DDP 双清包税通常不需要收货人具备菲律宾进口资质，提供完整收货地址与联系人即可；若需要正式税单或走 DDU，则需要菲律宾进口商主体与 BIR 税号。'],
  ['哪些货物属于敏感货？', '带电产品、化妆品、液体、粉末、品牌货通常按敏感货处理，可走专线但需提前申报并确认资料；危险品、违禁品、活体动植物不属于可承运范围。'],
  ['可以先走一小票试单吗？', '可以，而且建议如此。首次合作按入仓、装柜、开船、清关、签收五个节点验收，再决定长期合作与备货节奏。'],
];

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    serviceJsonLd,
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/philippines-line/`,
      url: `${SITE_URL}/philippines-line/`,
      name: '菲律宾专线：海运空运 DDP 双清包税到门',
      inLanguage: 'zh-CN',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': `${SITE_URL}/philippines-line/#service` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}/logo.jpg` },
    },
    {
      '@type': 'HowTo',
      name: '菲律宾专线发货流程',
      description: '从咨询报价到派送到门的四步发货流程',
      step: [
        { '@type': 'HowToStep', position: 1, name: '咨询报价', text: '联系客服获取专属报价方案', url: `${SITE_URL}/contact/` },
        { '@type': 'HowToStep', position: 2, name: '送货入仓', text: '将货物送至深圳机场仓库' },
        { '@type': 'HowToStep', position: 3, name: '清关运输', text: '由菲邦负责清关和运输全流程' },
        { '@type': 'HowToStep', position: 4, name: '派送到门', text: '货物安全送达马尼拉指定地址' },
      ],
    },
  ],
}

export default function PhilippinesLine() {
  return (
    <div className="min-h-screen">
      <BreadcrumbJsonLd items={[{ name: '菲律宾专线', path: '/philippines-line/' }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd).replace(/</g, '\\u003c') }}
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              深圳 菲律宾物流专线服务
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              深圳 菲律宾物流专线：专业的菲律宾双清包税到门服务，海运空运双渠道，时效稳定，价格优惠，让您的货物安全快捷到达马尼拉
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact" 
                className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-colors inline-flex items-center justify-center"
              >
                <Phone className="mr-2 h-5 w-5" />
                立即获取报价
              </Link>
              <Link 
                href="/pricing" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors inline-flex items-center justify-center"
              >
                <Calculator className="mr-2 h-5 w-5" />
                查看价格表
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 服务特色 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              菲律宾专线服务特色
            </h2>
            <p className="text-xl text-gray-600">
              双清包税到门，全程无忧服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">双清包税</h3>
              <p className="text-gray-600 text-sm">包含出口清关、进口清关、关税等所有费用</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">门到门</h3>
              <p className="text-gray-600 text-sm">从深圳仓库直接配送到马尼拉指定地址</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">时效保障</h3>
              <p className="text-gray-600 text-sm">海运15天，空运3天，时效稳定可靠</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">货物保障</h3>
              <p className="text-gray-600 text-sm">全程跟踪，货物保险，安全有保障</p>
            </div>
          </div>
        </div>
      </section>

      {/* 海运服务详情 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <Ship className="h-6 w-6 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">马尼拉海运专线</h2>
              </div>
              <p className="text-lg text-gray-600 mb-6">
                菲律宾双清包税到门海运服务，全程14-16天，含清关，适合中小批量货物运输。
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">普通货物：<strong className="text-blue-600">650元/方</strong>（原价700）</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">敏感货物：<strong className="text-blue-600">750元/方</strong>（原价800）</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">特殊货物：<strong className="text-blue-600">850元/方</strong>（原价900）</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">全程时效：<strong className="text-blue-600">15天</strong></span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">服务范围：<strong className="text-blue-600">马尼拉及周边地区</strong></span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">海运服务优势</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">成本优势</h4>
                  <p className="text-gray-600 text-sm">大批量货物运输成本低，适合贸易商和工厂</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">稳定时效</h4>
                  <p className="text-gray-600 text-sm">固定船期，15天稳定到达，可预期性强</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">货物安全</h4>
                  <p className="text-gray-600 text-sm">集装箱运输，货物安全有保障</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 空运服务详情 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">空运服务优势</h3>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">快速时效</h4>
                    <p className="text-gray-600 text-sm">3天快速到达，适合急件和高价值货物</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">灵活起运</h4>
                    <p className="text-gray-600 text-sm">100公斤起运，适合中小批量货物</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">本周促销</h4>
                    <p className="text-gray-600 text-sm">普货特价优惠，吨货更有优势</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="flex items-center mb-6">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <Plane className="h-6 w-6 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">马尼拉空运专线</h2>
              </div>
              <p className="text-lg text-gray-600 mb-6">
                马尼拉空运专线，时效3-5天，包派送服务，适合急件和中小批量货物（以下为近期公开参考运价，以当票书面报价为准）。
              </p>
              
              <div className="space-y-4">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                  <h4 className="font-semibold text-yellow-800 mb-2">✈️ 近期公开空运参考运价</h4>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-gray-700">50公斤起：<strong className="text-red-600">24元/kg</strong></span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-gray-700">100公斤起：<strong className="text-red-600">23元/kg</strong></span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-gray-700">300公斤起：<strong className="text-red-600">22.5元/kg</strong></span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-gray-700">敏感货物：<strong className="text-blue-600">31元/kg</strong>（100公斤起）</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-gray-700">全程时效：<strong className="text-blue-600">3天</strong></span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-gray-700">服务范围：<strong className="text-blue-600">马尼拉包派送</strong></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 服务流程 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              服务流程
            </h2>
            <p className="text-xl text-gray-600">
              简单四步，轻松发货到菲律宾
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">咨询报价</h3>
              <p className="text-gray-600">联系客服获取专属报价方案</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">送货入仓</h3>
              <p className="text-gray-600">将货物送至深圳机场仓库</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">清关运输</h3>
              <p className="text-gray-600">我们负责清关和运输全流程</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">派送到门</h3>
              <p className="text-gray-600">货物安全送达马尼拉指定地址</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            立即开始您的菲律宾专线服务
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            专业团队为您提供一对一服务，海运空运双渠道，满足不同需求
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-colors inline-flex items-center justify-center"
            >
              <Phone className="mr-2 h-5 w-5" />
              联系客服：18665996202
            </Link>
            <Link 
              href="/pricing" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors inline-flex items-center justify-center"
            >
              <Calculator className="mr-2 h-5 w-5" />
              获取详细报价
            </Link>
          </div>
        </div>
      </section>

      {/* 线路常见问题（静态可见，供搜索引擎与 AI 抓取） */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">线路常见问题</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {lineFaqs.map(([q, a]) => (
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
            mainEntity: lineFaqs.map(([q, a]) => ({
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