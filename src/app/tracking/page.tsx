import Link from 'next/link';
import CopyWechat from '@/components/CopyWechat';
import { HOURS } from '@/config/seo';

// 跟踪说明（2026-12-14）：本站暂不提供运单号自助查询，也没有接入自动查询系统。
// 本页只说明如何联系客服核对状态、运输状态节点的含义与时效参考，
// 不展示任何示例运单（此前页面上的示例单号、时间线与签收人均为演示数据，已撤下）。

const trackingFaqs: [string, string][] = [
  ['网站上能输入运单号自助查询吗？', '目前网站不提供运单号自助查询，也没有接入自动查询系统。把运单号、发货日期和收货城市发给客服（电话 18665996202，微信 SGLYwjm；邮箱 506282956@qq.com），客服核对后会回复当前节点。'],
  ['查询时需要提供哪些信息？', `请提供运单号、发货日期、收货城市和货物类型。客服时间为${HOURS}，节假日请提前预约。`],
  ['运输过程中一般有哪些状态？', '常见节点依次为：已收货（深圳仓入仓）→ 已报关（中国出口报关完成）→ 运输中（海运在途或空运在途）→ 已到港（到达马尼拉港或机场）→ 清关中（菲律宾进口清关）→ 派送中（末端配送）→ 已签收。外岛还需加国内段转运与岛际运输节点。'],
  ['海运和空运到菲律宾要多久？', '海运约 14–16 天、空运约 3–5 天（含清关）。宿务、达沃、怡朗等外岛还需加国内段转运与派送时间，具体以当票报价单为准。'],
];

const statusNodes: [string, string][] = [
  ['已收货', '货物已送到深圳仓并入仓核对件数、复称量方。'],
  ['已报关', '中国出口报关手续已完成，等待装船或装机。'],
  ['运输中', '海运在途或空运在途。'],
  ['已到港', '货物已到达马尼拉港或机场。'],
  ['清关中', '正在办理菲律宾进口清关；双清包税口径下关税与增值税由我方代缴。'],
  ['派送中', '清关完成后安排末端派送，外岛另加转运。'],
  ['已签收', '货物已交付收货人并完成签收。'],
];

export default function TrackingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0b304e] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">货物跟踪说明</h1>
          <p className="text-xl mb-8">凭运单号联系客服，核对当前状态</p>
          <p className="text-sm opacity-80 max-w-2xl mx-auto">本站暂不提供运单号自助查询；本页说明查询方式、状态节点含义与时效参考。</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">如何查询你的货物</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-3">电话 / 微信</h3>
              <p className="text-gray-700 leading-relaxed">
                <a className="underline" href="tel:18665996202">18665996202</a> · 微信 SGLYwjm<br />
                请提供运单号、发货日期、收货城市和货物类型，客服核对后回复当前节点。
              </p>
              <div className="mt-4"><CopyWechat /></div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-3">邮箱</h3>
              <p className="text-gray-700 leading-relaxed">
                <a href="mailto:506282956@qq.com" className="underline">506282956@qq.com</a><br />
                客服时间为{HOURS}，节假日请提前预约。
              </p>
            </div>
          </div>
          <p className="text-gray-600 mt-8 leading-relaxed">
            时效参考：海运约 14–16 天、空运约 3–5 天（含清关）；宿务、达沃、怡朗等外岛还需加国内段转运与派送时间，具体以当票报价单为准。价格口径见<Link href="/pricing/" className="text-blue-600 underline mx-1">价格中心</Link>。
          </p>
        </div>
      </section>

      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">运输状态说明</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {statusNodes.map(([name, desc]) => (
              <div key={name} className="bg-white rounded-xl p-6 shadow-sm flex items-start">
                <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">{name}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">常见问题</h2>
          <div className="space-y-6">
            {trackingFaqs.map(([q, a]) => (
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
            mainEntity: trackingFaqs.map(([q, a]) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          }).replace(/</g, '\\u003c'),
        }}
      />
    </div>
  );
}
