'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, X, Phone } from 'lucide-react';
import { AIR_TIERS_TEXT, SEA_RATES_TEXT, COMPANY, HOURS } from '@/config/seo';
import CopyWechat from './CopyWechat';

const topics = [
  ['马尼拉海运多少钱？', SEA_RATES_TEXT + '。约 14–16 天，实际以书面报价为准。', '/pricing/'],
  ['空运怎么收费？', AIR_TIERS_TEXT + '。约 3–5 天，最低计费量请咨询客服。', '/pricing/'],
  ['如何计算体积和计费重？', '填写包装尺寸、件数和毛重，按承运渠道选择海运或空运规则。', '/tools/cbm-calculator/'],
  ['怎么查货？', '网站暂不支持运单自助查询。请将单号、发货日期和收货城市发给客服核对。', '/tracking/'],
] as const;

export default function AIChat() {
  const path = usePathname();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const en = path.startsWith('/en/');

  useEffect(() => {
    setOpen(false);
    const onFocus = () => {
      if (!panel.current?.contains(document.activeElement) && document.activeElement !== trigger.current) setOpen(false);
    };
    const outside = (event: PointerEvent) => {
      if (!panel.current?.contains(event.target as Node) && !trigger.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('focusin', onFocus);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('pointerdown', outside);
    };
  }, [path]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div className="relative z-40 mx-auto my-6 md:fixed md:right-4 md:bottom-4 md:m-0"
      onKeyDown={event => { if (event.key === 'Escape') close(); }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls="shipping-help"
        aria-label={en ? 'Shipping help' : '物流咨询'} onClick={() => setOpen(!open)}
        className="mx-auto flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-5 md:size-12 md:px-0 border border-white/40 bg-[#082c45] text-white shadow-lg hover:bg-[#145170]">
        {open ? <X aria-hidden size={21} /> : <MessageCircle aria-hidden size={21} />}
        <span className="md:hidden">{open ? (en ? 'Close' : '收起咨询') : (en ? 'Shipping help' : '物流咨询与常见问题')}</span>
      </button>
      <div id="shipping-help" ref={panel} hidden={!open}
        className="mt-3 md:absolute md:right-0 md:bottom-15 max-h-[calc(100dvh-7rem)] w-[min(22rem,calc(100vw-2rem))] overflow-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-800 shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
        <h2 className="mb-2 text-xl font-bold">{en ? 'Contact our team' : '物流咨询'}</h2>
        <p>{en ? 'Mon–Fri 9:00–18:00, Sat 9:00–17:00 (UTC+8)' : HOURS}</p>
        {!en && <div className="mt-3">
          {topics.map(([question, answer, href]) => (
            <details key={question} className="border-t border-slate-200 dark:border-slate-600">
              <summary className="cursor-pointer py-3 font-semibold">{question}</summary>
              <p className="mb-3 leading-6">{answer} <Link className="underline" onClick={close} href={href}>查看详情</Link></p>
            </details>
          ))}
        </div>}
        <a className="mt-2 flex min-h-11 items-center gap-2 font-semibold underline" href={'tel:' + COMPANY.telephone}><Phone size={16} aria-hidden />{COMPANY.telephone}</a>
        <p className="mb-3">WeChat · {COMPANY.wechat}</p>
        {en ? <a className="underline" href={'mailto:' + COMPANY.email}>{COMPANY.email}</a> :
          <><CopyWechat /><Link className="mt-1 inline-block py-2 font-semibold underline" href="/contact/#inquiry" onClick={close}>填写询价信息</Link></>}
      </div>
    </div>
  );
}
