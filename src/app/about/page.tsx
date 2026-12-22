'use client';

import Image from 'next/image';
import { CheckCircle, Users, Award, Globe, Truck, Ship } from 'lucide-react';

import company1 from '../../../public/company-1.jpg'
import company2 from '../../../public/company-2.jpg'
import company3 from '../../../public/company-3.jpg'
import company4 from '../../../public/company-4.jpg'
import company5 from '../../../public/company-5.jpg'
import company6 from '../../../public/company-6.jpg'

export default function AboutPage() {
  const companyImages = [
    {
      src: company1,
      title: '现代化仓储设施',
      description: '配备先进的仓储管理系统，确保货物安全存储'
    },
    {
      src: company2,
      title: '专业操作团队',
      description: '经验丰富的物流专家，提供专业的货物处理服务'
    },
    {
      src: company3,
      title: '完善的包装设备',
      description: '专业的包装流水线，确保货物运输安全'
    },
    {
      src: company4,
      title: '货物装卸现场',
      description: '标准化的装卸作业流程，高效安全'
    },
    {
      src: company5,
      title: '物流运输车队',
      description: '自有运输车队，提供门到门配送服务'
    },
    {
      src: company6,
      title: '海运集装箱操作',
      description: '专业的集装箱装卸和海运操作经验'
    }
  ];

  const advantages = [
    {
      icon: '🏢',
      title: '直营模式',
      description: '直接与船公司、航空公司合作，无中间环节，价格更优惠'
    },
    {
      icon: '🌏',
      title: '专业专线',
      description: '公司成立于 2021 年、专注菲律宾物流，深度了解当地市场和政策'
    },
    {
      icon: '📦',
      title: '双清包税',
      description: '提供一站式双清包税服务，客户无需操心清关事宜'
    },
    {
      icon: '⚡',
      title: '时效保障',
      description: '海运 14–16 天、空运 3–5 天（含清关），以报价单约定为准'
    },
    {
      icon: '💰',
      title: '价格透明',
      description: '报价单列明计费口径与包含项，无隐藏费用'
    },
    {
      icon: '🔒',
      title: '安全可靠',
      description: '全程保险，专业包装，货物安全有保障'
    }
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
    ['公司的经营范围有哪些？有没有无船承运业务？', '工商登记经营范围：一般项目含装卸搬运、信息系统集成服务、供应链管理服务、信息咨询服务、互联网销售；许可项目含国际货物运输代理、技术进出口、货物进出口。2026-12-19 经营范围变更后新增「无船承运业务」。可在国家企业信用信息公示系统按统一社会信用代码 91440300MA5GW00X50 查询。'],
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">关于菲邦物流</h1>
          <p className="text-2xl mb-8">中菲物流专家 · 公司成立于 2021 年、专注菲律宾专线</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 rounded-lg p-6">
              <div className="text-3xl font-bold">2021</div>
              <div className="text-sm opacity-90">公司成立</div>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <div className="text-3xl font-bold">4 地</div>
              <div className="text-sm opacity-90">菲律宾覆盖</div>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <div className="text-3xl font-bold">14–16 天</div>
              <div className="text-sm opacity-90">海运时效</div>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <div className="text-3xl font-bold">3–5 天</div>
              <div className="text-sm opacity-90">空运时效</div>
            </div>
          </div>
        </div>
      </section>

      {/* 名称消歧与主体核验（2026-12-14 新增） */}
      <section className="py-20 bg-gray-50" id="entity">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-gray-900 text-center">关于“菲邦”这个名字：先说清我们是谁</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              海外平台上还有其它译名同为“菲邦 / Fubon / Fibong”的物流公司，部分评价可能张冠李戴。
              为避免混淆，我们把可以逐项核对的信息集中在这里——你可以拿去和营业执照、工商公示、付款账户逐条比对。
            </p>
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

      {/* 公司介绍 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8 text-gray-900">专业的中菲物流服务商</h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              深圳市菲邦国际物流有限公司成立于 2021 年，专注中国到菲律宾专线物流：海运与空运 DDP 双清包税到门，
              覆盖马尼拉、宿务、达沃、怡朗及菲律宾全境。我们与船公司、航空公司订舱合作，
              并为客户办理出口报关、菲律宾进口清关和末端派送。价格与时效以正式报价单为准。
            </p>
            <div className="bg-blue-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-blue-900">我们的使命</h3>
              <p className="text-lg text-blue-800">
                让中菲贸易更简单，为客户创造更大价值，成为中菲物流领域最值得信赖的合作伙伴。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 公司实力展示 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">公司实力展示</h2>
          <p className="text-xl text-center text-gray-600 mb-16">
            真实的公司环境和专业设备，展现我们的实力和专业水准
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companyImages.map((image, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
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

      {/* 核心优势 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">核心优势</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="text-center p-8 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors">
                <div className="text-5xl mb-4">{advantage.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{advantage.title}</h3>
                <p className="text-gray-600 leading-relaxed">{advantage.description}</p>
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
                <div key={index} className="flex items-center bg-white rounded-xl p-6 shadow-lg">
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

      {/* 服务承诺 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8 text-gray-900">服务承诺</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-xl">
                <h3 className="text-2xl font-bold mb-4">价格口径</h3>
                <p className="text-lg">
                  公开参考价在价格中心页公示：海运小件双清包税到门按立方米、空运按公斤阶梯报价。最终运价以当票书面报价单为准，不做无法核对的价格承诺。
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-xl">
                <h3 className="text-2xl font-bold mb-4">服务承诺</h3>
                <p className="text-lg">
                  客服电话/微信 18665996202，工作时间周一至周五 9:00–18:00、周六 9:00–17:00；货物状态凭运单号联系客服核对，延误处理按合同约定执行。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 联系我们 */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8">选择菲邦，选择专业</h2>
          <p className="text-xl mb-12">
            公司成立于 2021 年，专注菲律宾专线，直营对接，为您提供中菲物流服务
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
              className="bg-green-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors"
            >
              📞 18665996202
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