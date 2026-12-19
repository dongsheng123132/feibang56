import Link from 'next/link';
import { SEA_RATES_TEXT, AIR_TIERS_TEXT } from '@/config/seo';

export default function CasesPage() {
  const casesFaqs: [string, string][] = [
    ['为什么这一页没有客户案例和客户评价？', '这一页以前展示过案例文字，核对后无法对应到具体履约记录，已整体撤下。现在只放可以核对的信息：公司主体与统一社会信用代码、公开参考价口径、流程资料清单，以及脱敏履约记录的索取方式。需要参考记录时，可向销售索取脱敏版本（隐去客户名称与价格细节，保留线路、时效与节点信息）。'],
    ['怎么核实这家公司是不是正规主体？', '公司全称为深圳市菲邦国际物流有限公司，统一社会信用代码 91440300MA5GW00X50，2021-07-02 成立，注册地址深圳市宝安区福永街道怀德社区翠岗工业四区 26 栋 201，可在国家企业信用信息公示系统按名称或信用代码查询。报价环节建议要求对方出具加盖公章的书面报价单，并核对收款户名是否为公司全称。'],
    ['第一次合作怎么验收一票货？', '建议先走一票小批量普货，按入仓、装柜、开船、清关、签收五个节点核对。状态节点含义见货物跟踪说明页，费用构成见价格中心与报价单拆解文章。'],
    ['公开参考价在哪里看、准不准？', `价格中心页列有公开参考价：海运小件${SEA_RATES_TEXT}。空运${AIR_TIERS_TEXT}。页面同时注明：所有价格以当票书面报价为准，会随船期、舱位与货类调整。`],
  ];
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0b304e] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">合作说明</h1>
          <p className="text-2xl mb-4">首次合作，先核验主体和报价</p>
          <p className="text-sm opacity-80">真实履约记录可在约定范围内提供脱敏版本；下方为合作方式与核验路径。</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-3 text-gray-900">怎样核对履约情况</h2>
              <p className="text-gray-700 leading-relaxed">
                此前展示的案例未能与具体履约记录核对，已撤下。首次合作时，建议先核实签约主体，核对报价包含项，再按小批量试单的物流节点验收。
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-3 text-gray-900">能核对的公开信息</h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
                <li>主体：深圳市菲邦国际物流有限公司，统一社会信用代码 91440300MA5GW00X50，2021-07-02 成立，注册在深圳市宝安区福永街道怀德社区翠岗工业四区 26 栋 201。</li>
                <li>公开参考价：海运小件双清包税{SEA_RATES_TEXT}。空运{AIR_TIERS_TEXT}；所有价格以当票书面报价为准，详见<Link href="/pricing/" className="text-blue-600 underline">价格中心</Link>。</li>
                <li>可核验的流程说明：<Link href="/news/philippines-customs-documents-checklist/" className="text-blue-600 underline">菲律宾清关单证清单</Link>、<Link href="/news/philippines-ddp-quote-breakdown/" className="text-blue-600 underline">报价单拆 7 项</Link>、<Link href="/news/verify-philippines-freight-forwarder/" className="text-blue-600 underline">怎么核验一家双清包税货代</Link>。</li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-3 text-gray-900">想要真实履约记录</h2>
              <p className="text-gray-700 leading-relaxed">
                可向销售索取脱敏版本的履约记录与参考客户清单（隐去客户名称与价格细节，保留线路、时效与节点信息）。
                首次合作建议先走一票小批量普货，按入仓、装柜、开船、清关、签收五个节点验收。
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-3 text-gray-900">常见问题</h2>
              <div className="space-y-5">
                {casesFaqs.map(([q, a]) => (
                  <div key={q}>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{q}</h3>
                    <p className="text-gray-700 leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
              <h2 className="text-2xl font-bold mb-3 text-gray-900">联系方式</h2>
              <p className="text-gray-700 leading-relaxed">
                电话：<a href="tel:18665996202" className="underline">18665996202</a>，微信：SGLYwjm，邮箱：<a href="mailto:506282956@qq.com" className="underline">506282956@qq.com</a>
                <br />公司：深圳市菲邦国际物流有限公司（深圳市宝安区福永街道怀德社区翠岗工业四区 26 栋 201）
              </p>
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
            mainEntity: casesFaqs.map(([q, a]) => ({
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
