import Link from 'next/link'
import type { Metadata } from 'next'
import { Ship, Plane, Calculator, CheckCircle2, AlertTriangle, Phone, Mail, MapPin, FileText } from 'lucide-react'
import { baseOpenGraph, COMPANY, SITE_URL, ORGANIZATION_ID, WEBSITE_ID, alternateTypes, AIR_RATES, SEA_RATES, PROMO_DATE } from '@/config/seo'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

const PAGE_PATH = '/en/china-to-philippines-sea-freight/'
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`

export const metadata: Metadata = {
  title: 'China to Philippines Sea Freight LCL & DDP (Manila) | Fibong',
  description:
    'China to Philippines door-to-door LCL sea freight from Shenzhen (14-16 days, LCL rates) & air DDP to Manila, Cebu & Davao, with 4.82 CBM example.',
  alternates: {
    canonical: PAGE_PATH,
    languages: {
      'en': PAGE_PATH,
      'zh-CN': '/philippines-line/',
      'x-default': '/philippines-line/',
    },
    types: alternateTypes,
  },
  openGraph: {
    ...baseOpenGraph,
    locale: 'en_US',
    url: PAGE_PATH,
    title: 'China to Philippines Sea Freight LCL & DDP (Manila) | Fibong',
    description:
      'Transparent China-to-Manila DDP sea & air freight reference rates, 1:500 chargeable weight rule, and an itemized 4.82 CBM furniture calculation example.',
  },
}

const faqs = [
  {
    question: 'What is included in China-to-Manila DDP door-to-door sea freight?',
    answer:
      'Standard DDP LCL covers China export customs clearance, ocean LCL freight, Philippine import customs clearance, standard import duties/VAT under consolidated clearance, and ground-floor truck delivery in Metro Manila. China domestic pickup, protective plywood crating, upstairs carrying, mall night-unloading, or inter-island delivery to Cebu/Davao/Iloilo are quoted separately based on the packing list.',
  },
  {
    question: 'How is chargeable CBM calculated for heavy items like marble furniture?',
    answer:
      'If the carrier applies a 1:500 rule, compare packed volume with gross weight in kg divided by 500 and use the larger figure. A 680 kg marble table packed in 1.01 CBM counts as 1.36 CBM. For mixed loads, confirm whether the carrier compares each package type separately or applies the rule to the entire shipment.',
  },
  {
    question: 'How long does shipping from Shenzhen to Manila take by sea vs air?',
    answer:
      'Reference transit time from our Shenzhen Baoan warehouse to Metro Manila is approximately 14 to 16 days for DDP sea freight (including customs clearance) and approximately 3 to 5 days for DDP air freight. Outer-island cities such as Cebu, Davao, and Iloilo require additional domestic transit time.',
  },
  {
    question: 'Do I need a Philippine import license or BIR tax receipt for commercial store cargo?',
    answer:
      'Under consolidated DDP clearance, receivers generally do not need their own Philippine importer accreditation for standard personal or small commercial shipments. However, if your Metro Manila business requires formal customs entry documents, official duty/VAT receipts, or your own company listed as Importer of Record, please state this before booking so we quote the appropriate formal clearance path.',
  },
] as const

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': PAGE_URL,
      url: PAGE_URL,
      name: 'China to Philippines Sea Freight LCL & DDP Rates (Manila)',
      inLanguage: 'en',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': `${PAGE_URL}#service` },
      dateModified: '2026-12-19',
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'China to Philippines Door-to-Door LCL Sea & Air DDP Freight',
      serviceType: 'International Freight Forwarding (China to Philippines DDP)',
      provider: { '@id': ORGANIZATION_ID },
      areaServed: [
        { '@type': 'Country', name: 'Philippines' },
        { '@type': 'City', name: 'Metro Manila' },
        { '@type': 'City', name: 'Cebu' },
        { '@type': 'City', name: 'Davao' },
      ],
      url: PAGE_URL,
      description:
        'Door-to-door LCL sea freight (est. 14-16 days) and air freight (est. 3-5 days) from Shenzhen, China to Metro Manila and major Philippine cities with export/import clearance.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
}

export default function ChinaToPhilippinesSeaFreightEn() {
  return (
    <div lang="en" className="min-h-screen bg-gray-50">
      <BreadcrumbJsonLd
        items={[
          { name: 'Philippines Line', path: '/philippines-line/' },
          { name: 'English Guide & DDP Rates', path: PAGE_PATH },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-800 to-slate-900 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 text-sm text-blue-200">
            <span>SHENZHEN, CHINA → METRO MANILA / CEBU / DAVAO</span>
            <div className="flex items-center gap-4">
              <Link href="/philippines-line/" className="underline hover:text-white">
                中文专线页
              </Link>
              <Link href="/news/manila-furniture-ddp-quote-example/" className="underline hover:text-white">
                中文 4.82 方算例
              </Link>
            </div>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-5">
            China to Philippines Sea Freight LCL &amp; DDP Door-to-Door Rates
          </h1>
          <p className="text-lg md:text-xl text-blue-100 leading-relaxed max-w-3xl mb-8">
            Operated by <strong>Shenzhen Fibong International Logistics Co., Ltd.</strong> (USCC{' '}
            <code>{COMPANY.uscc}</code>, Shenzhen Bao&apos;an Fuyong warehouse). Direct LCL sea freight and air
            freight from China to Metro Manila with published reference rates, a worked 1:500 example,
            and written per-shipment quotations.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/tools/cbm-calculator/"
              className="bg-yellow-400 text-blue-950 px-6 py-3.5 rounded-lg font-semibold hover:bg-yellow-300 transition-colors inline-flex items-center"
            >
              <Calculator className="mr-2 h-5 w-5" />
              Open Free CBM &amp; Weight Calculator
            </Link>
            <a
              href="mailto:506282956@qq.com?subject=China%20to%20Philippines%20DDP%20LCL%20Quote%20Request"
              className="border-2 border-white text-white px-6 py-3.5 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors inline-flex items-center"
            >
              <Mail className="mr-2 h-5 w-5" />
              Request Written Quote
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Direct Summary / BLUF */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Quick Reference Summary</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            For retail stores, e-commerce sellers, and furniture buyers shipping <strong>1 to 15+ CBM</strong> from
            Shenzhen, Foshan, Guangzhou, or Yiwu to Metro Manila: our public reference LCL sea freight DDP rate for
            general cargo is {SEA_RATES[0].promo && <strong>CNY {SEA_RATES[0].price}/CBM (offer through {PROMO_DATE}) / </strong>}
            <strong>CNY {SEA_RATES[0].originalPrice}/CBM (standard reference)</strong> with an estimated door-to-door transit time of{' '}
            <strong>14–16 days</strong> including export and import clearance. Air freight DDP reference starts from{' '}
            <strong>CNY {AIR_RATES[0].price}/kg (50 kg+ general cargo, est. 3–5 days)</strong>.
          </p>
          <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3.5">
            <strong>Rate disclosure:</strong> All figures below are public reference rates published as of December
            2026 to help importers evaluate quotation structure. Final pricing depends on cargo category, actual
            packed dimensions/weight, pickup location, and Philippine delivery address, confirmed in writing per
            packing list.
          </p>
        </section>

        {/* Public Reference Rate Table */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4">
            <Ship className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">
              Published Reference Rates (Shenzhen Warehouse → Metro Manila DDP)
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm md:text-base">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-200 text-gray-800">
                  <th className="py-3 px-4 font-semibold">Service Tier</th>
                  <th className="py-3 px-4 font-semibold">Offer {SEA_RATES[0].promo && <>to {PROMO_DATE}</>}</th>
                  <th className="py-3 px-4 font-semibold">Standard Ref.</th>
                  <th className="py-3 px-4 font-semibold">Est. Transit</th>
                  <th className="py-3 px-4 font-semibold">Notes &amp; Minimums</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                <tr>
                  <td className="py-3 px-4 font-medium">Sea LCL DDP — General Cargo</td>
                  <td className="py-3 px-4 font-semibold text-blue-700">{SEA_RATES[0].promo ? `CNY ${SEA_RATES[0].price} / CBM` : '—'}</td>
                  <td className="py-3 px-4">CNY {SEA_RATES[0].originalPrice} / CBM</td>
                  <td className="py-3 px-4">14–16 days</td>
                  <td className="py-3 px-4">Typical 1 CBM minimum. Confirm whether the 1:500 rule applies.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Sea LCL DDP — Sensitive Cargo</td>
                  <td className="py-3 px-4 font-semibold text-blue-700">{SEA_RATES[1].promo ? `CNY ${SEA_RATES[1].price} / CBM` : '—'}</td>
                  <td className="py-3 px-4">CNY {SEA_RATES[1].originalPrice} / CBM</td>
                  <td className="py-3 px-4">14–16 days</td>
                  <td className="py-3 px-4">Cosmetics, liquids, powders — pre-declaration required</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Sea LCL DDP — Special Cargo</td>
                  <td className="py-3 px-4 font-semibold text-blue-700">{SEA_RATES[2].promo ? `CNY ${SEA_RATES[2].price} / CBM` : '—'}</td>
                  <td className="py-3 px-4">CNY {SEA_RATES[2].originalPrice} / CBM</td>
                  <td className="py-3 px-4">14–16 days</td>
                  <td className="py-3 px-4">Special declaration/handling; confirm HS/specs first</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Air DDP — General (50 kg+)</td>
                  <td className="py-3 px-4">—</td>
                  <td className="py-3 px-4 font-semibold text-blue-700">CNY {AIR_RATES[0].price} / kg</td>
                  <td className="py-3 px-4">3–5 days</td>
                  <td className="py-3 px-4">100 kg+: CNY {AIR_RATES[1].price}/kg; 300 kg+: CNY {AIR_RATES[2].price}/kg (vol. L×W×H÷6000)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Air DDP — Sensitive (100 kg+)</td>
                  <td className="py-3 px-4">—</td>
                  <td className="py-3 px-4 font-semibold text-blue-700">CNY {AIR_RATES[3].price} / kg</td>
                  <td className="py-3 px-4">3–5 days</td>
                  <td className="py-3 px-4">Confirm item list &amp; battery/MSDS docs before pickup</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3 flex items-center gap-1.5">
            <Plane className="h-4 w-4 text-gray-400" />
            Outer-island destinations (Cebu, Davao, Iloilo, and other provinces) are supported via Manila hub +
            domestic trucking/inter-island forwarding; quoted separately.
          </p>
        </section>

        {/* Itemized 4.82 CBM Furniture Calculation Example */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-3">
            <FileText className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">
              Itemized Calculation Example: 4.82 CBM Commercial Furniture (China → Metro Manila)
            </h2>
          </div>
          <p className="text-gray-600 mb-5 text-sm md:text-base">
            This example applies the <strong>1:500 weight-to-volume rule</strong> to each type of package.
            It rounds each row to two decimal places before adding the figures. Confirm the calculation and rounding
            rules on your written quote.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-blue-50 border-b border-blue-100 text-gray-900">
                  <th className="py-2.5 px-3 font-semibold">Item (Packed in Crates/Cartons)</th>
                  <th className="py-2.5 px-3 font-semibold">Pieces</th>
                  <th className="py-2.5 px-3 font-semibold">Actual CBM</th>
                  <th className="py-2.5 px-3 font-semibold">Gross Weight</th>
                  <th className="py-2.5 px-3 font-semibold">Weight CBM (÷500)</th>
                  <th className="py-2.5 px-3 font-semibold">Chargeable CBM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                <tr>
                  <td className="py-2.5 px-3">Solid wood dining table + 6 chairs (160 × 90 × 35 cm per box, average)</td>
                  <td className="py-2.5 px-3">4</td>
                  <td className="py-2.5 px-3">2.02 CBM</td>
                  <td className="py-2.5 px-3">260 kg</td>
                  <td className="py-2.5 px-3">0.52 CBM</td>
                  <td className="py-2.5 px-3 font-semibold">2.02 CBM (by volume)</td>
                </tr>
                <tr className="bg-amber-50/40">
                  <td className="py-2.5 px-3">Marble coffee table (140 × 80 × 45 cm per crate)</td>
                  <td className="py-2.5 px-3">2</td>
                  <td className="py-2.5 px-3">1.01 CBM</td>
                  <td className="py-2.5 px-3">680 kg</td>
                  <td className="py-2.5 px-3 font-semibold text-amber-800">1.36 CBM</td>
                  <td className="py-2.5 px-3 font-semibold text-amber-900">1.36 CBM (by 1:500 weight)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3">3-seater fabric sofa (210 × 95 × 72 cm)</td>
                  <td className="py-2.5 px-3">1</td>
                  <td className="py-2.5 px-3">1.44 CBM</td>
                  <td className="py-2.5 px-3">95 kg</td>
                  <td className="py-2.5 px-3">0.19 CBM</td>
                  <td className="py-2.5 px-3 font-semibold">1.44 CBM (by volume)</td>
                </tr>
                <tr className="bg-gray-100 font-semibold text-gray-900">
                  <td className="py-3 px-3">Total (Illustrative Example)</td>
                  <td className="py-3 px-3">7</td>
                  <td className="py-3 px-3">4.47 CBM</td>
                  <td className="py-3 px-3">1,035 kg</td>
                  <td className="py-3 px-3">—</td>
                  <td className="py-3 px-3 text-blue-800">4.82 CBM</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mb-6 text-sm leading-6 text-gray-700">
            The calculator uses unrounded figures. With these dimensions it totals 4.4604 CBM measured and
            4.8124 CBM chargeable, or CNY 3,128.06 at CNY 650 per CBM. The example below uses the rounded
            total of 4.82 CBM.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <h3 className="font-bold text-green-900 mb-2 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-700" />
                Included in DDP Sea Freight Line
              </h3>
              <ul className="text-sm text-green-950 space-y-1.5 list-disc pl-5">
                <li>
                  <strong>4.82 CBM × CNY 650 = CNY 3,133</strong> (December 2026 example) or{' '}
                  <strong>4.82 CBM × CNY 700 = CNY 3,374</strong> (standard ref.)
                </li>
                <li>China export customs declaration &amp; Shenzhen consolidation handling</li>
                <li>Ocean LCL freight to Manila port</li>
                <li>Philippine consolidated customs clearance &amp; standard duty/VAT</li>
                <li>Metro Manila standard ground-floor / curbside delivery</li>
              </ul>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <h3 className="font-bold text-amber-900 mb-2 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-700" />
                Verify Separately Before Dispatch
              </h3>
              <ul className="text-sm text-amber-950 space-y-1.5 list-disc pl-5">
                <li>China supplier pickup to Shenzhen Bao&apos;an warehouse (if not delivered by supplier)</li>
                <li>Non-fumigation plywood crating (adds ~15–25% volume; avoid raw bark timber)</li>
                <li>Upstairs carrying, no-elevator labor, or mall night-delivery access fees</li>
                <li>Single-piece oversize/overweight handling or powered/battery furniture surcharges</li>
                <li>Optional cargo insurance &amp; formal BIR tax receipt requirements (confirm upfront)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Quote Request Checklist */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            6 Details to Include for a Firm Written Quotation
          </h2>
          <p className="text-gray-600 mb-4 text-sm md:text-base">
            Send these details by email or WeChat for an itemized quote showing included services and any additional charges.
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-gray-700 text-sm md:text-base">
            <li>Cargo description &amp; material (e.g., solid wood, marble, fabric, batteries, or branded items).</li>
            <li>Number of packages, packed dimensions (L × W × H in cm), and gross weight per piece.</li>
            <li>China supplier city/district (or whether your supplier ships directly to our Shenzhen Fuyong warehouse).</li>
            <li>Exact Philippine delivery city/barangay (Metro Manila vs Cebu/Davao/Iloilo) and truck/mall access limits.</li>
            <li>Whether you need protective non-fumigation plywood crating or optional cargo insurance.</li>
            <li>Whether consolidated DDP clearance fits your needs or if your store requires formal Importer-of-Record receipts.</li>
          </ol>
        </section>

        {/* FAQ (1-to-1 with FAQPage JSON-LD) */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group border border-gray-200 rounded-lg p-4 open:bg-blue-50/40"
              >
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  <span>{item.question}</span>
                  <span className="text-blue-600 text-sm ml-4 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-gray-700 text-sm md:text-base mt-3 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Company Identity & Contact */}
        <section className="bg-slate-900 text-white rounded-xl p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-4">Official Company Details &amp; Shenzhen Receiving Warehouse</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-200">
            <div className="space-y-2">
              <p>
                <strong>Legal Entity:</strong> Shenzhen Fibong International Logistics Co., Ltd. ({COMPANY.legalName})
              </p>
              <p>
                <strong>China USCC:</strong> <code>{COMPANY.uscc}</code> · <strong>Founded:</strong>{' '}
                {COMPANY.foundingDate}
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
                <span>
                  Building 26, Unit 201, Cuigang Industrial Zone 4, Huaide Community, Fuyong Street, Bao&apos;an
                  District, Shenzhen, Guangdong, China (1F Warehouse / 2F Office)
                </span>
              </p>
            </div>
            <div className="space-y-2">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <span>Phone: {COMPANY.telephone} (Manager Wu Jianming)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <span>
                  Email:{' '}
                  <a href={`mailto:${COMPANY.email}`} className="underline text-blue-300">
                    {COMPANY.email}
                  </a>
                </span>
              </p>
              <p>
                <strong>WeChat:</strong> {COMPANY.wechat} · <strong>Website:</strong>{' '}
                <Link href="/" className="underline text-blue-300">
                  www.phibong.com
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
