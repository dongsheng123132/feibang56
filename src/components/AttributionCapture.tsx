'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const storageKey = 'phibong-campaign';
const fields = ['utm_source', 'utm_medium', 'utm_campaign'] as const;

// 不记录整条链接或表单内容。仅在本次标签页内沿用最近一次带标记的入口。
export function campaign(search: string) {
  const params = new URLSearchParams(search);
  const tags = fields.flatMap(key => {
    const value = params.get(key)?.replace(/[\r\n\t]/g, ' ').trim().slice(0, 100);
    return value ? [key + '=' + value] : [];
  });
  return tags.join(' / ');
}

export function readCampaign() {
  const current = campaign(window.location.search);
  if (current) return current;
  try {
    return window.sessionStorage.getItem(storageKey) || '';
  } catch {
    return '';
  }
}

export default function AttributionCapture() {
  const path = usePathname();
  useEffect(() => {
    const current = campaign(window.location.search);
    if (!current) return;
    try {
      window.sessionStorage.setItem(storageKey, current);
    } catch {
      // 隐私模式下仍可在联系页直接使用 URL 上的来源。
    }
  }, [path]);
  return null;
}
