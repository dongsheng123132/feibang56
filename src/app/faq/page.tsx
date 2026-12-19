'use client';

import CopyWechat from '@/components/CopyWechat';
import { MINIMUM_TEXT, DDP_SCOPE, HOURS } from '@/config/seo';
import { Ship, ReceiptText, ClipboardCheck, Package, MapPin, Files, Phone, MessageCircle, Mail } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import { OSS_IMAGES } from '@/config/oss';

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('shipping');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const categories = [
    { id: 'shipping', name: '运输服务', icon: Ship },
    { id: 'pricing', name: '价格费用', icon: ReceiptText },
    { id: 'customs', name: '清关报关', icon: ClipboardCheck },
    { id: 'packaging', name: '包装要求', icon: Package },
    { id: 'tracking', name: '货物跟踪', icon: MapPin },
    { id: 'documents', name: '单证资料', icon: Files }
  ];

  const faqs = {
    shipping: [
      {
        id: 1,
        question: '你们提供哪些运输方式到菲律宾？',
        answer: '我们提供海运和空运两种方式：\n• 海运：适合大批量货物，时效14-16天，成本较低\n• 空运：适合紧急货物，时效3-5天，速度快\n• 海运拼箱：适合小批量货物，经济实惠\n• 空运包板：适合大批量紧急货物'
      },
      {
        id: 2,
        question: '从中国到马尼拉需要多长时间？',
        answer: '具体时效取决于运输方式：\n• 海运：14-16天（含清关时间）\n• 空运：3-5天（含清关时间）\n• 快递：5-7天\n我们会根据您的货物特性和时效要求推荐最适合的运输方案。'
      },
      {
        id: 3,
        question: '你们的服务覆盖菲律宾哪些城市？',
        answer: '我们的服务覆盖菲律宾全境：\n• 主要城市：马尼拉、宿务、达沃、怡朗等\n• 偏远地区：可安排陆运配送\n• 岛屿地区：可安排岛际运输\n• 门到门服务：从中国工厂直接配送到菲律宾收货地址'
      },
      {
        id: 4,
        question: '什么货物不能运输到菲律宾？',
        answer: '以下货物禁止或限制运输：\n• 危险品：易燃易爆、有毒有害物质\n• 违禁品：武器、毒品、色情物品\n• 活体动植物：需要特殊许可证\n• 液体化妆品：需要特殊包装和申报\n• 电池产品：需要符合航空运输标准\n具体可咨询我们的客服确认。'
      }
    ],
    pricing: [
      {
        id: 5,
        question: '运费是如何计算的？',
        answer: '海运拼箱按立方米计费，重货按约定折算。按 1:500 时，比较实测体积和毛重（公斤）÷ 500，取较大值。空运按实际重量和体积重的较大值计费，体积重为厘米尺寸的长 × 宽 × 高 ÷ 6000 或 ÷ 5000，具体以渠道为准。'
      },
      {
        id: 6,
        question: '有最低收费标准吗？',
        answer: MINIMUM_TEXT
      },
      {
        id: 7,
        question: '价格包含哪些费用？',
        answer: DDP_SCOPE
      },
      {
        id: 8,
        question: '如何获得准确报价？',
        answer: '请发送品名、件数、包装尺寸、重量、起运地、菲律宾收货城市和时效要求。若涉及带电、液体、品牌货、木架、保险或上楼派送，请一并说明，客服会在工作时间内核价。'
      }
    ],
    customs: [
      {
        id: 9,
        question: '什么是双清包税服务？',
        answer: DDP_SCOPE
      },
      {
        id: 10,
        question: '清关需要提供哪些资料？',
        answer: '清关所需资料：\n• 装箱单（Packing List）\n• 发票（Commercial Invoice）\n• 收货人信息（公司或个人）\n• 货物照片（必要时）\n• 特殊货物需要：许可证、检验证书等\n我们会协助您准备所有清关资料。'
      },
      {
        id: 11,
        question: '菲律宾的关税税率是多少？',
        answer: '需要结合商品的 HS 编码、原产地、申报资料和进口方式核验。请提供品名、材质和用途，先确认适用税率及书面报价包含的税费。'
      }
    ],
    packaging: [
      {
        id: 12,
        question: '货物包装有什么要求？',
        answer: '包装要求：\n• 海运：防潮、防震、牢固包装\n• 空运：符合航空运输标准\n• 易碎品：需要特殊保护包装\n• 液体：需要防漏包装\n• 电池：需要符合危险品包装标准\n我们可提供专业包装服务。'
      },
      {
        id: 13,
        question: '你们提供包装服务吗？',
        answer: '我们提供专业包装服务：\n• 纸箱包装：适合一般货物\n• 木箱包装：适合贵重或易碎货物\n• 托盘包装：适合重货或机械设备\n• 防潮包装：适合电子产品\n• 定制包装：根据货物特性定制\n包装费用根据货物和包装要求计算。'
      }
    ],
    tracking: [
      {
        id: 14,
        question: '如何跟踪货物运输状态？',
        answer: `网站暂不提供运单号自助查询。请凭运单号、发货日期和收货城市联系客服核对。电话 18665996202，微信 SGLYwjm，邮箱 506282956@qq.com。客服时间为${HOURS}。`
      },
      {
        id: 15,
        question: '货物运输过程中会有哪些状态更新？',
        answer: '运输状态更新：\n• 已收货：货物已从发货地提取\n• 已报关：货物已完成出口报关\n• 运输中：货物正在运输途中\n• 已到港：货物已到达目的港\n• 清关中：货物正在进行进口清关\n• 派送中：货物正在配送\n• 已签收：货物已成功交付'
      }
    ],
    documents: [
      {
        id: 16,
        question: '发货需要准备哪些单证？',
        answer: '发货所需单证：\n• 装箱单：详细列明货物信息\n• 商业发票：货物价值证明\n• 收货人信息：详细的收货地址和联系方式\n• 货物照片：便于清关查验\n• 特殊单证：如需要许可证、检验证书等\n我们会协助您准备所有必要单证。'
      },
      {
        id: 17,
        question: '发票金额如何填写？',
        answer: '请按实际成交情况填写，核对品名、数量、单价、币种及总额与订单、付款记录的一致性。样品、退换货等没有常规成交价的情况，请发货前向清关服务方确认所需资料。'
      }
    ]
  };

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: Object.values(faqs)
      .flat()
      .map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Hero Section */}
      <section className="bg-[#0b304e] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">常见问题解答</h1>
          <p className="text-xl mb-8">按发货环节查找运费、清关和包装说明。</p>
          <div className="bg-white/10 rounded-lg p-6 max-w-2xl mx-auto">
            <p className="text-lg">
              客服热线 <a className="font-bold underline" href="tel:18665996202">18665996202</a>
            </p>
            <p className="text-lg mt-2">
              微信咨询 <span className="font-bold">SGLYwjm</span>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-8 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                aria-pressed={activeCategory === category.id}
                onClick={() => { setActiveCategory(category.id); setOpenFAQ(null); }}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <category.icon size={18} aria-hidden className="mr-2 inline-block" />
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {categories.map((category) => (
            <div
              key={category.id}
              className={activeCategory === category.id ? 'space-y-4' : 'hidden'}
            >
              {faqs[category.id as keyof typeof faqs].map((faq) => (
                <div key={faq.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <button
                    aria-expanded={openFAQ === faq.id}
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                    <span className={`transform transition-transform ${
                      openFAQ === faq.id ? 'rotate-180' : ''
                    }`}>
                      ▼
                    </span>
                  </button>
                  <div className={openFAQ === faq.id ? 'px-6 pb-4' : 'hidden'}>
                    <div className="border-t pt-4">
                      <div className="text-gray-700 whitespace-pre-line">{faq.answer}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">还有其他问题？</h2>
          <p className="text-xl text-gray-600 mb-8">请提供品名、重量、尺寸和收货城市。</p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <Phone className="mx-auto mb-4 text-blue-600" aria-hidden size={30}/>
              <h3 className="text-xl font-bold mb-2">电话咨询</h3>
              <p className="text-gray-600 mb-4">{HOURS}</p>
              <a href="tel:18665996202" className="text-blue-600 font-bold text-lg">
              18665996202
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <MessageCircle className="mx-auto mb-4 text-blue-600" aria-hidden size={30}/>
              <h3 className="text-xl font-bold mb-2">微信咨询</h3>
              <p className="text-gray-600 mb-4">{HOURS}</p>
              <div className="mb-4 flex justify-center">
                <Image
                  src={OSS_IMAGES.wechatQR}
                  alt="微信二维码"
                  width={80}
                  height={80}
                  className="bg-white p-2 rounded-lg shadow-sm"
                />
              </div>
              <p className="text-blue-600 font-bold text-lg">微信号：SGLYwjm</p>
              <CopyWechat />
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <Mail className="mx-auto mb-4 text-blue-600" aria-hidden size={30}/>
              <h3 className="text-xl font-bold mb-2">邮件咨询</h3>
              <p className="text-gray-600 mb-4">工作时间内回复咨询与报价需求</p>
              <a href="mailto:506282956@qq.com" className="text-blue-600 font-bold text-lg">
                506282956@qq.com
              </a>
            </div>
          </div>

          <div className="mt-12">
            <a
              href="/contact/"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors inline-block"
            >
              立即咨询报价
            </a>
          </div>
        </div>
      </section>

      {/* Search Tips */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">使用小贴士</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="font-bold mb-2">快速查找</h3>
              <p className="text-gray-600 text-sm">使用分类标签快速找到相关问题</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💡</span>
              </div>
              <h3 className="font-bold mb-2">详细解答</h3>
              <p className="text-gray-600 text-sm">每个问题都有详细的专业解答</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="font-bold mb-2">随时咨询</h3>
              <p className="text-gray-600 text-sm">找不到答案可随时联系客服</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-bold mb-2">快速响应</h3>
              <p className="text-gray-600 text-sm">专业客服团队快速响应您的问题</p>
            </div>
          </div>
        </div>
      </section>

      {/* 完整问答（静态可见，供搜索引擎与 AI 抓取；与上方折叠内容一致） */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">全部问答（完整文本版）</h2>
          <p className="text-center text-gray-600 mb-12">
            以下是本站全部常见问题的完整解答，可直接阅读或复制；内容与上方折叠项一致。
          </p>
          <div className="max-w-4xl mx-auto space-y-10">
            {categories.map((category) => (
              <div key={category.id}>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{category.name}</h3>
                <div className="space-y-6">
                  {faqs[category.id as keyof typeof faqs].map((faq) => (
                    <div key={faq.id} className="bg-white rounded-lg p-6 shadow-sm">
                      <h4 className="font-bold text-lg mb-2 text-gray-900">{faq.question}</h4>
                      <p className="text-gray-700 whitespace-pre-line leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
