'use client';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Copy, Mail } from 'lucide-react';
import { COMPANY } from '@/config/seo';
import { readCampaign } from './AttributionCapture';

const fields = {
  name: '姓名', phone: '联系电话', email: '邮箱', destination: '收货城市',
  'cargo-details': '品名、件数与单箱尺寸（厘米）', 'cargo-type': '货物类型',
  weight: '重量（kg）', volume: '体积（立方米）',
  foundVia: '获知途径', message: '详细需求',
};

export function inquiryText(data: FormData, attribution: string) {
  const lines = ['菲邦国际物流官网询价'];
  for (const [field, label] of Object.entries(fields)) {
    const value = String(data.get(field) || '').trim();
    if (value) lines.push(label + '：' + value);
    else if (field === 'destination') lines.push(label + '：待确认');
  }
  if (attribution) lines.push('UTM：' + attribution);
  return lines.join('\n');
}

export default function InquiryForm({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('');
  const [draft, setDraft] = useState('');
  useEffect(() => setReady(true), []);

  async function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const body = inquiryText(data, readCampaign());
    setDraft(body);
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (submitter?.getAttribute('value') === 'copy') {
      try {
        await navigator.clipboard.writeText(body);
        setStatus('已复制。请粘贴到微信或邮件中发送。');
      } catch {
        setStatus('浏览器未允许自动复制。请选中下方文字，手动复制并发送。');
      }
      return;
    }

    const subject = '菲律宾专线询价 ' + String(data.get('cargo-type') || '');
    const href = 'mailto:' + COMPANY.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    if (href.length > 1800) {
      setStatus('询价内容较长，请复制下方内容并发送至 ' + COMPANY.email + '，以免邮件正文被截断。');
      return;
    }
    setStatus('请在邮件应用中确认并发送。若未打开，请复制下方内容发给客服。');
    window.location.href = href;
  }

  return (
    <form method="post" id="feibang-inquiry-form" onSubmit={prepare} onInput={() => { setStatus(''); setDraft(''); }}>
      <fieldset className="space-y-5" disabled={!ready}>
        {children}
        <p className="text-sm text-gray-600">仅在本机整理询价内容，网站不会代发。请在微信或邮件中完成发送。</p>
        <div className="flex flex-wrap gap-3">
          <button type="submit" value="copy" data-action-id="inquiry.copy" className="flex min-h-12 cursor-pointer items-center gap-2 rounded-lg bg-[#ff922e] px-5 font-semibold text-[#071f36] hover:bg-[#ffa654]">
            <Copy size={18} aria-hidden />复制询价内容
          </button>
          <button type="submit" value="email" data-action-id="inquiry.email" className="flex min-h-12 cursor-pointer items-center gap-2 rounded-lg bg-[#0b304e] px-5 font-semibold text-white hover:bg-[#164869]">
            <Mail size={18} aria-hidden />打开邮件草稿
          </button>
        </div>
      </fieldset>
      <noscript>请启用 JavaScript 使用草稿功能，或直接通过微信、电话和邮箱询价。</noscript>
      <p role="status" className="my-3 text-sm">{status}</p>
      {draft && <textarea aria-label="询价内容预览" readOnly value={draft} rows={7} onFocus={e => e.target.select()}
        className="w-full rounded-lg border border-slate-300 bg-white p-3 text-base dark:bg-slate-900 dark:text-slate-100" />}
    </form>
  );
}
