import type { Metadata } from 'next';
import Link from 'next/link';
import Calculator from './Calculator';

export const metadata: Metadata = {
  title: '海运/空运计费重与 CBM 计算器 | 菲邦国际物流',
  description: '免费计算海运体积（CBM）、空运体积重与计费重：多箱型、厘米/英寸、空运除 6000/5000、最低计费量。中国到菲律宾专线报价前自测。',
  alternates: { canonical: '/tools/cbm-calculator/' },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-blue-700 text-white py-12">
        <div className="container mx-auto px-4">
          <p className="text-sm text-blue-100 mb-2"><Link href="/" className="hover:underline">首页</Link> / 工具 / 计费重计算器</p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">海运 / 空运 计费重与 CBM 计算器</h1>
          <p className="text-blue-100 max-w-3xl">填箱型尺寸、件数和毛重，算这票货多少方、空运计费重多少、按单价大概多少钱。中国到菲律宾专线报价前先自测，比价时不容易被“单价低但计费重高”绕进去。</p>
        </div>
      </section>
      <section className="container mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8 max-w-4xl mx-auto">
          <Calculator />
        </div>
        <div className="max-w-4xl mx-auto mt-8 text-sm text-gray-600 space-y-3">
          <p><strong>公式：</strong>体积(CBM) = 长×宽×高(cm) ÷ 1,000,000 × 件数；体积重(kg) = 体积(cm³) ÷ 6000（部分渠道 ÷5000）；计费重 = max(实际重量, 体积重)。</p>
          <p><strong>示例：</strong>60×40×30 cm、1 件、毛重 12 kg → 0.072 CBM，体积重 12 kg，计费重 12 kg。</p>
          <p>算法开源在 GitHub（MIT 许可，可自取或改）：<a href="https://github.com/dongsheng123132/freight-chargeable-weight-calculator" rel="noopener" className="text-blue-600 hover:underline" target="_blank">freight-chargeable-weight-calculator</a>。</p>
          <p>需要按你的货型和地址报价，看 <Link href="/philippines-line/" className="text-blue-600 hover:underline">菲律宾专线</Link> 或 <Link href="/pricing/" className="text-blue-600 hover:underline">报价中心</Link>；报关和清关资料清单见 <Link href="/faq/" className="text-blue-600 hover:underline">常见问题</Link>。</p>
        </div>
      </section>
    </div>
  );
}
