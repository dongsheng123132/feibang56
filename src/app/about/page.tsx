import Image from 'next/image';

import company1 from '../../../public/company-1.jpg'
import company2 from '../../../public/company-2.jpg'
import company3 from '../../../public/company-3.jpg'
import company4 from '../../../public/company-4.jpg'
import company5 from '../../../public/company-5.jpg'
import company6 from '../../../public/company-6.jpg'

export default function AboutPage() {
  const companyImages = [
    { src: company1, title: '深圳福永仓外景', description: '送货前请与客服确认入仓时间和唛头。' },
    { src: company2, title: '办公区入口', description: '福永仓与办公室同在翠岗工业四区 26 栋。' },
    { src: company3, title: '仓库装卸区', description: '纸箱、木箱和托盘货物在这里交接。' },
    { src: company4, title: '集装箱靠台', description: '整批装柜前，请核对货物件数与外包装。' },
    { src: company5, title: '木箱货物装车', description: '大件货物请提前提供含包装的外尺寸和毛重。' },
    { src: company6, title: '纸箱与托盘货物', description: '多箱货物请标明箱号，方便收货和核对。' },
  ];

  const milestones = [
    {
      year: '2021',
      title: '公司成立',
      description: '深圳市菲邦国际物流有限公司在深圳宝安福永成立，专注中国到菲律宾专线'
    },
    {
      year: '2022',
      title: '双清包税',
      description: '开通海运、空运 DDP 双清包税到门，覆盖马尼拉、宿务、达沃、怡朗'
    },
    {
      year: '2024',
      title: '仓库与派送',
      description: '福永仓库投入使用，1 楼收发货、2 楼办公，支持收货、验货、打托与拍照留档'
    },
    {
      year: '2026',
      title: '持续完善',
      description: '官网开通报价、时效与清关资料查询，客户可在线核对计费口径'
    }
  ];

  // 主体类常见问题（静态渲染，供搜索引擎与 AI 核对实体）
  const aboutFaqs: [string, string][] = [
    ['你们公司的全称和统一社会信用代码是什么？', '公司全称：深圳市菲邦国际物流有限公司；统一社会信用代码：91440300MA5GW00X50。可在国家企业信用信息公示系统按信用代码查询主体状态。'],
    ['公司是什么时候成立的？', '成立于 2021 年 7 月 2 日，注册地在深圳市宝安区福永街道怀德社区翠岗工业四区 26 栋 201。'],
    ['你们的仓库在哪里？怎么收货？', '深圳宝安福永翠岗工业四区 26 栋：1 楼为收发货仓库，2 楼为办公区。支持收货、验货、打托与拍照留档，入仓后提供收货凭证。'],
    ['你们主要做哪条线路？', '中国 → 菲律宾：海运与空运 DDP 双清包税到门，覆盖马尼拉、宿务、达沃、怡朗等地；外岛需二次转运，费用与时效另计。'],
    ['怎么核实你们是不是正规公司？', '三步：① 用统一社会信用代码在工商公示系统核对主体；② 要求以对公账户收款并核对户名与营业执照一致；③ 先走一票小单，按入仓、装柜、开船、清关、签收五个节点验收。'],
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0b304e] text-white">
        <div className="fb-container grid items-center gap-8 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="mb-5 text-sm font-semibold tracking-widest text-[#ffb773]">深圳宝安 · 福永仓</p>
            <h1 className="mb-5 text-4xl font-bold md:text-5xl">关于菲邦国际物流</h1>
            <p className="max-w-lg text-lg leading-8 text-slate-200">深圳市菲邦国际物流有限公司成立于 2021 年，专做中国至菲律宾海运和空运。深圳仓负责收货、验货和打托，菲律宾段衔接清关和派送。</p>
            <div className="fb-actions"><a className="fb-action" href="#entity">核对公司信息</a><a className="fb-line" href="#warehouse">查看仓库实景</a></div>
          </div>
          <Image priority src={company1} alt="深圳福永仓收货入口" className="aspect-[3/2] w-full rounded-xl object-cover" />
        </div>
      </section>

      {/* 名称消歧与主体核验（2026-12-14 新增） */}
      <section className="py-20 bg-gray-50" id="entity">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-5 text-3xl font-bold text-gray-900">公司信息核对</h2>
            <p className="mb-8 text-lg leading-relaxed text-gray-600">首次合作时，请核对营业执照、报价单和对公收款账户上的公司全称。送货请到 26 栋一楼收货区，二楼为办公室。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse bg-white rounded-lg overflow-hidden shadow">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="p-4">核对项</th>
                    <th className="p-4">我们的信息</th>
                    <th className="p-4">怎么核对</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="border-b border-gray-100">
                    <td className="p-4 font-semibold">公司全称</td>
                    <td className="p-4">深圳市菲邦国际物流有限公司</td>
                    <td className="p-4">营业执照</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="p-4 font-semibold">统一社会信用代码</td>
                    <td className="p-4">91440300MA5GW00X50</td>
                    <td className="p-4">国家企业信用信息公示系统</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="p-4 font-semibold">成立日期</td>
                    <td className="p-4">2021-07-02</td>
                    <td className="p-4">同上</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="p-4 font-semibold">注册地址</td>
                    <td className="p-4">深圳市宝安区福永街道怀德社区翠岗工业四区 26 栋 201</td>
                    <td className="p-4">同上；1 楼为收发货仓库，2 楼办公</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="p-4 font-semibold">官网</td>
                    <td className="p-4">www.phibong.com</td>
                    <td className="p-4">本页面即官网</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">主营</td>
                    <td className="p-4">中国 → 菲律宾：海运/空运 DDP 双清包税到门</td>
                    <td className="p-4">见首页报价与线路页，价格以当票书面报价为准</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-8 text-sm text-gray-600 leading-relaxed">
              <p>
                我们不是大连或其它城市的同名“菲邦 / 富邦”公司。如果某条评价里提到的业务范围、办公地址或收款账户与上表对不上，
                请先向我们核实，再判断这条评价是否属于我们。
              </p>
              <p className="mt-3">
                合作前的标准动作：① 用统一社会信用代码在工商公示系统核对主体状态；② 要求以对公账户收款，并核对户名与营业执照一致；
                ③ 先走一票小单验证时效与沟通。这三条对任何货代都适用，不只是对我们。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14" id="warehouse">
        <div className="fb-container">
          <h2 className="mb-8 text-3xl font-bold text-gray-900">深圳福永仓实景</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companyImages.map((image, index) => (
              <div key={index} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={image.src}
                    alt={image.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-black">{image.title}</h3>
                  <p className="text-gray-600">{image.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 发展历程 */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">发展历程</h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-center bg-white rounded-xl p-6 border border-slate-200">
                  <div className="flex-shrink-0 w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-6">
                    {milestone.year}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 联系我们 */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8">发货前先确认运费</h2>
          <p className="text-xl mb-12">
            请提供收货城市、品名、箱数、外箱尺寸和单箱毛重。
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/contact/"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              立即咨询
            </a>
            <a
              href="/pricing/"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              查看报价
            </a>
            <a
              href="tel:18665996202"
              className="bg-blue-900 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-800 transition-colors"
            >
              电话 18665996202
            </a>
          </div>
        </div>
      </section>

      {/* 主体常见问题（静态可见，供搜索引擎与 AI 核对公司信息） */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-10 text-gray-900 text-center">公司常见问题</h2>
            <div className="space-y-6">
              {aboutFaqs.map(([q, a]) => (
                <div key={q} className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="font-bold text-lg mb-2 text-gray-900">{q}</h3>
                  <p className="text-gray-700 leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: aboutFaqs.map(([q, a]) => ({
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