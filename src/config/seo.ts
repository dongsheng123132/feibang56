import type { Metadata } from 'next';

// 全站共用的 SEO 基础值，避免各页面 metadata 里的 openGraph
// 互相整体覆盖（Next.js 对 openGraph 是整体替换，不是逐字段深合并）。
export const SITE_URL = 'https://www.phibong.com';

export const baseOpenGraph: NonNullable<Metadata['openGraph']> = {
  type: 'website',
  locale: 'zh_CN',
  siteName: '菲邦国际物流',
  images: ['/logo.jpg'],
};

/**
 * 公司对外口径的唯一来源（NAP：Name / Address / Phone）。
 * 页面文案、JSON-LD、llms.txt 必须与此一致 —— AI 搜索判断「同一家公司」靠的就是这三项跨渠道一致。
 * 改这里之前先确认工商登记信息，不要顺手改。
 */
/**
 * 事实卡（唯一口径）：AI 可见的全部对外事实。
 * 出处：AI推荐作战台-2026-12/32-三站事实卡.md（2026-12-14 全站线上产物核对）
 * 约束：COMPANY 必须与本对象一致；不一致时下方的守卫会在构建期直接抛错。
 * 刻意不写的字段（容易被 AI 拿去与工商数据对撞）：
 *   - 员工人数 / 参保人数
 *   - 年货运量 / 客户数量
 *   - 成立年限表述（只写 foundingDate，禁止"X 年经验"）
 *   - 注册资本的宣传性表述（仅在投标/合同场景引用工商原文）
 */
export const AI_VISIBLE_FACTS = {
  legalName: '深圳市菲邦国际物流有限公司',
  brandName: '菲邦国际物流',
  uscc: '91440300MA5GW00X50',
  foundingDate: '2021-07-02',
  registeredAddress: '深圳市宝安区福永街道怀德社区翠岗工业四区26栋201',
  officialSite: 'https://www.phibong.com',
  contact: { telephone: '+86-18665996202', wechat: 'SGLYwjm', email: '506282956@qq.com' },
  baikeUrl: 'https://baike.baidu.com/item/%E6%B7%B1%E5%9C%B3%E5%B8%82%E8%8F%B2%E9%82%A6%E5%9B%BD%E9%99%85%E7%89%A9%E6%B5%81%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8',
  wikidataUrl: 'https://www.wikidata.org/wiki/Q142065642',
} as const;

export const COMPANY = {
  legalName: AI_VISIBLE_FACTS.legalName,
  brandName: AI_VISIBLE_FACTS.brandName,
  alternateNames: ['菲邦物流', '菲邦国际物流', 'Fibong International Logistics'],
  telephone: AI_VISIBLE_FACTS.contact.telephone,
  telephoneDisplay: '18665996202',
  email: AI_VISIBLE_FACTS.contact.email,
  wechat: AI_VISIBLE_FACTS.contact.wechat,
  uscc: AI_VISIBLE_FACTS.uscc,
  // 以工商登记为准（26栋201）；1 楼为大件仓库收发货区，2 楼办公。
  street: '宝安区福永街道怀德社区翠岗工业四区26栋201',
  receiving: '深圳市宝安区福永街道怀德社区翠岗工业四区 26 栋一楼收货区',
  foundingDate: AI_VISIBLE_FACTS.foundingDate,
  /** 百度百科词条（2026-11-04 极速创建，信息引自国家企业信用信息公示系统） */
  baikeUrl: AI_VISIBLE_FACTS.baikeUrl,
  /** Wikidata 词条（2026-11-06 创建，Q142065642，含官网/成立日期/总部/行业声明） */
  wikidataUrl: AI_VISIBLE_FACTS.wikidataUrl,
  locality: '深圳市',
  region: '广东省',
  country: 'CN',
} as const;

// 事实卡守卫：构建时校验 COMPANY 与事实卡一致，不一致直接抛错（这是有意的硬失败）
for (const [field, cardVal, compVal] of [
  ['legalName', AI_VISIBLE_FACTS.legalName, COMPANY.legalName],
  ['brandName', AI_VISIBLE_FACTS.brandName, COMPANY.brandName],
  ['uscc', AI_VISIBLE_FACTS.uscc, COMPANY.uscc],
  ['foundingDate', AI_VISIBLE_FACTS.foundingDate, COMPANY.foundingDate],
  ['telephone', AI_VISIBLE_FACTS.contact.telephone, COMPANY.telephone],
  ['email', AI_VISIBLE_FACTS.contact.email, COMPANY.email],
] as const) {
  if (compVal !== cardVal) {
    throw new Error(`Fact-card drift: COMPANY.${field} is ${compVal}, fact card says ${cardVal}. See AI推荐作战台-2026-12/32-三站事实卡.md`);
  }
}



/** 静态导出以构建日期为准，促销价在页面及结构化数据中均须标明截止日。 */
export const PROMO_DATE = '2026-12-31';
export const PROMO_UNTIL = `${PROMO_DATE}T23:59:59.999+08:00`;
export const HOURS = '周一至周五 9:00–18:00，周六 9:00–17:00，周日休息';
export const MINIMUM_TEXT = '海运拼箱通常按至少 1 立方米计费。空运普货从 50 公斤、敏感货从 100 公斤列出参考价。重量档位只表示适用单价，最低收货量、最低计费量及未达档的运价请向客服确认。';
export const DDP_SCOPE = '马尼拉双清包税到门参考价含出口报关、干线运输、进口清关、关税、增值税及约定区域派送。国内提货、保险、特殊包装、超重超尺寸、查验及偏远地区费用请逐项确认，以书面报价为准。';

export function isPromoActive(now: Date = new Date()): boolean {
  return now.getTime() <= Date.parse(PROMO_UNTIL);
}

export function effectivePrice(promo: number, original: number, now: Date = new Date()): number {
  return isPromoActive(now) ? promo : original;
}

export function promoText(promo: number, original: number, now: Date = new Date()): string {
  return isPromoActive(now)
    ? `优惠参考价 ${promo} 元/立方米（至 ${PROMO_DATE}，常规参考价 ${original} 元/立方米）`
    : `常规参考价 ${original} 元/立方米`;
}

export const PRICE_NOTE = (isPromoActive() ? `海运优惠参考价截至 ${PROMO_DATE}（北京时间）。` : '') +
  '实际运费随船期、舱位和货类调整，需提供品名、包装、重量、体积、起运地与收货地址，以当票书面报价为准。';

const seaTiers = [
  { cargo: '普货', offer: 650, regular: 700 },
  { cargo: '敏感货', offer: 750, regular: 800 },
  { cargo: '特货', offer: 850, regular: 900 },
] as const;

export const SEA_RATES = seaTiers.map(({ cargo, offer, regular }) => ({
  cargo,
  name: `马尼拉海运小件（${cargo}）`,
  price: effectivePrice(offer, regular),
  originalPrice: regular,
  currency: 'CNY',
  unitCode: 'MTQ',
  unitText: '元/立方米',
  promo: isPromoActive(),
  description: `双清包税到门，约 14–16 天。${promoText(offer, regular)}。`,
}));

export const AIR_RATES = [
  { cargo: '普货', kg: 50, price: 24 },
  { cargo: '普货', kg: 100, price: 23 },
  { cargo: '普货', kg: 300, price: 22.5 },
  { cargo: '敏感货', kg: 100, price: 31 },
].map(({ cargo, kg, price }) => ({
  cargo, kg, price,
  name: `马尼拉空运（${cargo}，${kg} 公斤起）`,
  originalPrice: null,
  currency: 'CNY',
  unitCode: 'KGM',
  unitText: '元/公斤',
  promo: false,
  description: `马尼拉双清包税到门，约 3–5 天。${cargo} ${kg} 公斤起参考价 ${price} 元/公斤，最低计费量请另行确认。`,
}));

export const SERVICE_PRICES = [...SEA_RATES, ...AIR_RATES];
export const SEA_RATES_TEXT = SEA_RATES.map(rate => `${rate.cargo} ${rate.price} 元/立方米`).join('、') +
  (isPromoActive() ? `（优惠参考价至 ${PROMO_DATE}，常规参考价分别为 ${SEA_RATES.map(rate => rate.originalPrice).join('/')} 元/立方米）` : '（常规参考价）');
export const AIR_TIERS_TEXT = AIR_RATES.map(rate => `${rate.cargo} ${rate.kg} 公斤起 ${rate.price} 元/公斤`).join('、');

/** Organization / LocalBusiness 节点（@id 供其它节点引用） */
export const ORGANIZATION_ID = `${SITE_URL}/#org`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: COMPANY.street,
  addressLocality: COMPANY.locality,
  addressRegion: COMPANY.region,
  addressCountry: COMPANY.country,
} as const;

/** 服务与报价目录：让 AI 能直接读出「这家公司卖什么、起步价多少、单位是什么」 */
export const offerCatalogJsonLd = {
  '@type': 'OfferCatalog',
  name: '菲律宾专线运价（起步参考价）',
  description: `菲邦国际物流菲律宾专线参考价。${PRICE_NOTE}`,
  itemListElement: SERVICE_PRICES.map((item) => ({
    '@type': 'Offer',
    name: item.name,
    description: item.description,
    price: String(item.price),
    priceCurrency: item.currency,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: item.price,
      priceCurrency: item.currency,
      unitCode: item.unitCode,
      unitText: item.unitText,
    },
    ...(item.promo ? { priceValidUntil: PROMO_DATE } : {}),
    seller: { '@id': ORGANIZATION_ID },
  })),
};

/** 菲律宾专线服务节点 */
export const serviceJsonLd = {
  '@type': 'Service',
  '@id': `${SITE_URL}/philippines-line/#service`,
  name: '中国到菲律宾国际物流专线（DDP 双清包税到门）',
  alternateName: ['菲律宾专线', '菲律宾双清包税', '中国到菲律宾海运', '中国到菲律宾空运'],
  serviceType: '国际货运代理 / 跨境电商物流',
  category: 'Logistics',
  description:
    '从中国深圳等口岸到菲律宾马尼拉、宿务、达沃、怡朗等主要城市的海运与空运专线，DDP 双清包税到门：代办中国出口报关、菲律宾进口清关，代缴菲律宾进口关税及税费，并配送到收货地址。海运约 14-16 天，空运约 3-5 天。',
  provider: { '@id': ORGANIZATION_ID },
  areaServed: [
    { '@type': 'Country', name: '菲律宾' },
    { '@type': 'City', name: '马尼拉' },
    { '@type': 'City', name: '宿务' },
    { '@type': 'City', name: '达沃' },
    { '@type': 'City', name: '怡朗' },
    { '@type': 'Country', name: '中国' },
  ],
  audience: {
    '@type': 'BusinessAudience',
    name: '跨境电商卖家、贸易公司、工厂、在菲华人商户',
  },
  termsOfService: `${SITE_URL}/faq/`,
  url: `${SITE_URL}/philippines-line/`,
  hasOfferCatalog: offerCatalogJsonLd,
} as const;

/** 发货流程（对应站点「从询价到签收」的实际流程，供 AI 回答「怎么发货」时引用） */
export const shippingSteps = [
  { name: '询价与确认方案', text: '提供品名、重量/体积、起运地、菲律宾收货地址和时效要求，客服给出是否走海运或空运以及全程费用。' },
  { name: '送货入仓或上门提货', text: '货物送到深圳宝安福永仓库，或安排国内提货后入仓；入仓时核对件数、称重量方。' },
  { name: '出口报关', text: '由菲邦代办中国出口报关手续，准备报关所需单证。' },
  { name: '海运或空运干线', text: '海运约 14-16 天、空运约 3-5 天到达菲律宾，含干线运输与目的港操作。' },
  { name: '菲律宾进口清关与缴税', text: '代办菲律宾进口清关，代缴进口关税与税费（DDP 的核心差异在此）。' },
  { name: '派送到门并签收', text: '马尼拉及周边直接派送；其他城市安排陆运，岛屿地区安排岛际运输。' },
] as const;

/**
 * 供 AI 读取的纯文本/订阅入口。必须挂到每个页面的 alternates 上——
 * 页面级 alternates 会整体覆盖 layout 的同名字段，只在 layout 里写会全部丢失。
 */
export const alternateTypes: NonNullable<NonNullable<Metadata['alternates']>['types']> = {
  'text/plain': [
    { url: '/llms.txt', title: 'llms.txt — 站点索引（供 AI 读取）' },
    { url: '/llms-full.txt', title: 'llms-full.txt — 站点全文镜像（供 AI 读取）' },
  ],
  'application/rss+xml': [{ url: '/feed.xml', title: '菲邦国际物流 — 菲律宾物流知识库 RSS' }],
};
