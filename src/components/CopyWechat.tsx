'use client';

import { useState } from 'react';
import { Copy } from 'lucide-react';
import { COMPANY } from '@/config/seo';

export default function CopyWechat() {
  const [status, setStatus] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.wechat);
      setStatus('已复制，请在微信中搜索并添加。');
    } catch {
      setStatus('请长按或选中复制微信号 ' + COMPANY.wechat);
    }
  };
  return (
    <div>
      <button type="button" onClick={copy} data-action-id="wechat.copy"
        className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#ff922e] px-4 py-2 font-semibold text-[#071f36] hover:bg-[#ffa654]">
        <Copy size={16} aria-hidden />复制微信号
      </button>
      <p role="status" className="mt-2 select-text text-sm">{status}</p>
    </div>
  );
}
