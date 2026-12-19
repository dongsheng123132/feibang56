import { Phone, Mail, MapPin, Clock, MessageCircle, User, Package } from 'lucide-react'
import Image from 'next/image'
import type { Metadata } from 'next'
import { OSS_IMAGES } from '@/config/oss'
import { baseOpenGraph, alternateTypes, HOURS } from '@/config/seo'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import CopyWechat from '@/components/CopyWechat'
import InquiryForm from '@/components/InquiryAttributionScript'

export const metadata: Metadata = {
  title: '联系我们',
  description: '菲邦国际物流联系方式：电话18665996202、微信SGLYwjm、邮箱506282956@qq.com，深圳宝安福永仓库地址与营业时间见本页；也可整理询价内容后通过微信或邮件发送。',
  alternates: {
    canonical: '/contact/',
    types: alternateTypes,
  },
  openGraph: {
    ...baseOpenGraph,
    url: '/contact/',
  },
}

const contactFaqs: [string, string][] = [
  ['询价时需要提供哪些信息？', '请提供：货物类型（普货/敏感货/特殊货）、重量与体积、菲律宾收货城市与地址、时效要求。先报品名和城市，客服会按货物和具体地址核算。'],
  ['客服什么时候回复？', `客服时间为${HOURS}，节假日请提前预约。如需加急，工作时间内请拨打 18665996202。`],
  ['如何发送询价内容？', '填写后可复制到微信发给 SGLYwjm，或打开邮件草稿并发送至 506282956@qq.com。网站不会保存或代发询价信息。'],
  ['怎么查我的货物状态？', '网站暂不提供运单号自助查询。请凭运单号、发货日期和收货城市联系客服（电话 18665996202、微信 SGLYwjm，邮箱 506282956@qq.com）核对当前节点。'],
];

export default function Contact() {
  return (
    <div className="min-h-screen">
      <BreadcrumbJsonLd items={[{ name: '联系我们', path: '/contact/' }]} />
      {/* Hero Section */}
      <section className="bg-[#0b304e] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              联系我们
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              深圳至菲律宾专线，询价请准备品名、重量、体积及收货城市。
            </p>
            <a href="#inquiry" className="inline-flex min-h-11 items-center rounded-lg bg-[#ff922e] px-5 font-bold text-[#071f36] hover:bg-[#ffa654]">填写询价信息</a>
          </div>
        </div>
      </section>

      {/* 联系方式 */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              多种联系方式
            </h2>
            <p className="text-xl text-gray-600">
              客服时间：{HOURS}（北京时间）
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {/* 电话联系 */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 text-center hover:shadow-xl transition-shadow h-full flex flex-col">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">电话咨询</h3>
              <p className="text-gray-600 mb-6 flex-grow">专业客服在线解答您的疑问</p>
              <div className="mt-auto">
                <a 
                  href="tel:18665996202" 
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-block"
                >
                  18665996202
                </a>
              </div>
            </div>

            {/* 微信联系 */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 text-center hover:shadow-xl transition-shadow h-full flex flex-col">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">微信咨询</h3>
              <p className="text-gray-600 mb-4">扫码或复制微信号添加客服</p>
              <div className="mb-4 flex-grow flex flex-col justify-center">
                <Image
                  src={OSS_IMAGES.wechatQR}
                  alt="微信二维码"
                  width={96}
                  height={96}
                  className="mx-auto bg-white p-2 rounded-lg shadow-sm"
                />
                <p className="text-sm text-gray-600 mt-3">微信号：SGLYwjm</p>
              </div>
              <div className="mt-auto">
                <CopyWechat />
              </div>
            </div>

            {/* 邮箱联系 */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 text-center hover:shadow-xl transition-shadow h-full flex flex-col">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">邮箱联系</h3>
              <p className="text-gray-600 mb-6 flex-grow">发送邮件获取详细方案</p>
              <div className="mt-auto">
                <a 
                  href="mailto:506282956@qq.com" 
                  className="bg-purple-600 text-white break-all px-3 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors inline-block"
                >
                  506282956@qq.com
                </a>
              </div>
            </div>

            {/* 地址信息 */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 text-center hover:shadow-xl transition-shadow h-full flex flex-col">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">公司地址</h3>
              <p className="text-gray-600 mb-4">欢迎到访我们的办公室</p>
              <div className="text-gray-700 space-y-2 flex-grow flex flex-col justify-center">
                <p className="font-semibold text-base">深圳市宝安区福永街道怀德社区翠岗工业四区26栋201</p>
                <p className="text-sm text-gray-600 mt-1">（26 栋整栋自用：1 楼大件仓库收发货，2 楼办公）</p>
                <p className="text-sm text-gray-600">菲律宾专线机场仓</p>
                <p className="text-sm text-gray-600">营业时间：{HOURS}</p>
                <p className="text-sm text-gray-600">节假日请提前预约</p>
              </div>
              <div className="mt-auto">
                <a 
                  href="https://j.map.baidu.com/61/gaCk" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors inline-block"
                >
                  查看百度地图
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 本地询价草稿 */}
      <section id="inquiry" className="scroll-mt-20 py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              整理询价内容
            </h2>
            <p className="text-xl text-gray-600">
              可复制到微信，或用邮件应用发送至 506282956@qq.com。
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-5 sm:p-8">
            <InquiryForm>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    姓名 *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      id="name"
                      name="name" autoComplete="name"
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="请输入您的姓名"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    联系电话 *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone" autoComplete="tel"
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="请输入您的联系电话"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  邮箱地址
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    name="email" autoComplete="email"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="请输入您的邮箱地址"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-2">
                    菲律宾收货城市
                  </label>
                  <input
                    type="text" id="destination" name="destination" maxLength={100}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="例如马尼拉、宿务，未定可留空"
                  />
                </div>
                <div>
                  <label htmlFor="cargo-details" className="block text-sm font-medium text-gray-700 mb-2">
                    品名、件数与单箱尺寸（厘米）
                  </label>
                  <input
                    type="text" id="cargo-details" name="cargo-details" maxLength={200}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="例如衣服，4 箱，60 × 40 × 30"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cargo-type" className="block text-sm font-medium text-gray-700 mb-2">
                  货物类型
                </label>
                <div className="relative">
                  <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <select
                    id="cargo-type"
                    name="cargo-type"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">请选择货物类型</option>
                    <option value="普通货物">普通货物</option>
                    <option value="敏感货物">敏感货物（带电、化妆品等）</option>
                    <option value="特殊货物">特殊货物（液体、粉末等）</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
                    货物重量（kg）
                  </label>
                  <input
                    type="number" min="0" step="any" inputMode="decimal"
                    id="weight"
                    name="weight"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="请输入货物重量"
                  />
                </div>

                <div>
                  <label htmlFor="volume" className="block text-sm font-medium text-gray-700 mb-2">
                    货物体积（立方米）
                  </label>
                  <input
                    type="number"
                    step="any" min="0" inputMode="decimal"
                    id="volume"
                    name="volume"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="请输入货物体积"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="found-via" className="block text-sm font-medium text-gray-700 mb-2">
                  您是怎么找到我们的？
                </label>
                <select
                  id="found-via"
                  name="foundVia"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">请选择（选填）</option>
                  <option value="AI对话（ChatGPT/DeepSeek/豆包/千问等）">AI 对话（ChatGPT / DeepSeek / 豆包 / 千问等）</option>
                  <option value="搜索引擎（百度/Google等）">搜索引擎（百度 / Google 等）</option>
                  <option value="1688/平台店铺">1688 / 平台店铺</option>
                  <option value="朋友或同行介绍">朋友或同行介绍</option>
                  <option value="行业名录/地图">行业名录 / 地图</option>
                  <option value="其他">其他</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  详细需求
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="可补充起运地、时效要求、派送地址或其他箱型"
                ></textarea>
              </div>

            </InquiryForm>
          </div>
        </div>
      </section>

      {/* 营业时间和服务承诺 */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* 营业时间 */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">营业时间</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-700 font-medium">周一至周五</span>
                  <span className="text-blue-600 font-semibold">9:00 - 18:00</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-700 font-medium">周六</span>
                  <span className="text-blue-600 font-semibold">9:00 - 17:00</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-700 font-medium">周日</span>
                  <span className="text-gray-500">休息</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>紧急联系：</strong>如有紧急货物需求，可通过微信或电话联系，我们将尽快为您处理。
                </p>
              </div>
            </div>

            {/* 服务承诺 */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">服务承诺</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-green-600 font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">快速响应</h4>
                    <p className="text-gray-600 text-sm">工作时间内回复您的咨询与报价需求</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-green-600 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">透明报价</h4>
                    <p className="text-gray-600 text-sm">报价单逐项列明包含与不含的费用，实际总价以当票书面报价为准</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-green-600 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">专业服务</h4>
                    <p className="text-gray-600 text-sm">专业的物流团队，丰富的菲律宾专线经验，确保服务质量</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-green-600 font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">状态核对</h4>
                    <p className="text-gray-600 text-sm">凭运单号联系客服核对当前节点；网站暂不提供自助查询，节点含义见货物跟踪说明页</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">常见问题</h2>
          <div className="space-y-6">
            {contactFaqs.map(([q, a]) => (
              <div key={q}>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{q}</h3>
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
            mainEntity: contactFaqs.map(([q, a]) => ({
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