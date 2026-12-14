'use client';

import { useEffect } from 'react';

/**
 * 菲邦联系页询盘归因：静态导出没有后端接口，沿用科普特已验证的
 * mailto 草稿模式——提交时把表单（含「您是怎么找到我们的」下拉）
 * 和 URL 上的 UTM 参数拼成邮件正文，客服收到邮件即可归因。
 * 不新增任何服务端点，不收集超出表单本身的信息。
 */
const FIELD_LABELS: Record<string, string> = {
  name: '姓名',
  phone: '联系电话',
  email: '邮箱',
  'cargo-type': '货物类型',
  weight: '货物重量(kg)',
  volume: '货物体积(立方米)',
  foundVia: '您是怎么找到我们的',
  message: '详细需求',
};

export default function InquiryAttributionScript() {
  useEffect(() => {
    const form = document.getElementById('feibang-inquiry-form') as HTMLFormElement | null;
    const status = document.getElementById('feibang-form-status');
    if (!form) return;

    const handler = (e: Event) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const params = new URLSearchParams(window.location.search);
      const utm = ['utm_source', 'utm_medium', 'utm_campaign']
        .map((k) => params.get(k))
        .filter(Boolean)
        .join(' / ');

      const lines: string[] = ['菲邦国际物流官网询价', ''];
      for (const [key, label] of Object.entries(FIELD_LABELS)) {
        const value = String(data.get(key) || '').trim();
        if (value) lines.push(`${label}：${value}`);
      }
      lines.push(`页面来源：${window.location.origin}${window.location.pathname}`);
      if (utm) lines.push(`UTM：${utm}`);

      const cargo = String(data.get('cargo-type') || '').trim();
      const subject = cargo ? `菲律宾专线询价 - ${cargo}` : '菲律宾专线询价';
      window.location.href = `mailto:506282956@qq.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      if (status) {
        status.textContent =
          '已打开您的邮件客户端并预填询价内容，请在邮件中补充附件后发送；如未弹出邮件窗口，请直接把内容发送至 506282956@qq.com。';
      }
    };

    form.addEventListener('submit', handler);
    return () => form.removeEventListener('submit', handler);
  }, []);

  return null;
}
