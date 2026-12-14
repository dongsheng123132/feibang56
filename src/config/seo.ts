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



/** 站点主要内容最后更新日（首页/关于/报价等基础页面），用于 sitemap 的 lastmod */
export const SITE_CONTENT_UPDATED = '2026-11-04';

/**
 * 对外公示的起步价。价格口径与 /pricing/ 页面保持一致，
 * 结构化数据里带 unitCode 才能被 AI 正确解析成「每立方米 / 每公斤」。
 */
export const PRICE_NOTE =
  '以下为公开参考运价样例（海运限时特惠原价见对照；空运为近期阶梯参考口径），运价随船期、舱位与货类随时调整，实际总价需按货物重量/体积、品名、包装、起运地与菲律宾收货地址核算，以当票书面报价单为准。';

/** 促销截止日（含当天，东八区）。到期后站点自动改回原价口径，不需要人工记得改。 */
export const PROMO_UNTIL = '2026-12-31T23:59:59+08:00';

/** 当前是否仍在促销期内（构建时在服务端求值，客户端渲染时在浏览器求值） */
export function isPromoActive(now: Date = new Date()): boolean {
  return now.getTime() <= new Date(PROMO_UNTIL).getTime();
}

/** 促销期内返回促销价，过期返回原价 */
export function effectivePrice(promo: number, original: number, now: Date = new Date()): number {
  return isPromoActive(now) ? promo : original;
}

/** 报价描述里的价格口径文案：促销期内写促销价+原价，过期只写现行价 */
export function promoText(promo: number, original: number, now: Date = new Date()): string {
  return isPromoActive(now)
    ? `限时促销价 ${promo} 元/立方米，原价 ${original} 元/立方米`
    : `现行价 ${original} 元/立方米`;
}

export const SERVICE_PRICES = [
  {
    name: '马尼拉海运小件（普货）',
    price: effectivePrice(650, 700),
    originalPrice: 700,
    currency: 'CNY',
    unitCode: 'MTQ',
    unitText: '元/立方米',
    promo: isPromoActive(),
    description: `深圳到马尼拉海运小件门到门，双清包税，约 14-16 天。${promoText(650, 700)}。`,
  },
  {
    name: '马尼拉海运小件（敏感货）',
    price: effectivePrice(750, 800),
    originalPrice: 800,
    currency: 'CNY',
    unitCode: 'MTQ',
    unitText: '元/立方米',
    promo: isPromoActive(),
    description: `化妆品、液体、粉末等敏感货海运小件门到门，双清包税。${promoText(750, 800)}。`,
  },
  {
    name: '马尼拉海运小件（特货）',
    price: effectivePrice(850, 900),
    originalPrice: 900,
    currency: 'CNY',
    unitCode: 'MTQ',
    unitText: '元/立方米',
    promo: isPromoActive(),
    description: `需特殊申报与操作的特货海运小件门到门，双清包税。${promoText(850, 900)}。`,
  },
  {
    name: '马尼拉空运（50 公斤起，普货）',
    price: 24,
    originalPrice: null,
    currency: 'CNY',
    unitCode: 'KGM',
    unitText: '元/公斤',
    promo: false,
    description: '马尼拉包派，双清包税到门，约 3-5 天。近期公开阶梯参考：普货 50 公斤起 24 元/公斤，起运量 50 公斤起（以当票书面报价为准）。',
  },
  {
    name: '马尼拉空运（100 公斤起，普货）',
    price: 23,
    originalPrice: null,
    currency: 'CNY',
    unitCode: 'KGM',
    unitText: '元/公斤',
    promo: false,
    description: '马尼拉包派，双清包税到门，约 3-5 天。近期公开阶梯参考：普货 100 公斤起 23 元/公斤（以当票书面报价为准）。',
  },
  {
    name: '马尼拉空运（300 公斤起，普货）',
    price: 22.5,
    originalPrice: null,
    currency: 'CNY',
    unitCode: 'KGM',
    unitText: '元/公斤',
    promo: false,
    description: '马尼拉包派，双清包税到门，约 3-5 天。近期公开阶梯参考：普货 300 公斤起 22.5 元/公斤（以当票书面报价为准）。',
  },
  {
    name: '马尼拉空运（敏感货，100 公斤起）',
    price: 31,
    originalPrice: null,
    currency: 'CNY',
    unitCode: 'KGM',
    unitText: '元/公斤',
    promo: false,
    description: '敏感货空运 100 公斤起，需提前确认品名与所需资料，具体以客服报价为准。',
  },
] as const;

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
  description: `菲邦国际物流菲律宾专线对外公示的运价，含限时促销价与原价。${PRICE_NOTE}`,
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
    // 公开参考价随船期/舱位波动，不写过期 priceValidUntil，具体以当票书面报价单为准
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
