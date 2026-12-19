export type Box = { l: string; w: string; h: string; q: string; gw: string };
export type Mode = 'sea' | 'sea500' | 'air6' | 'air5';
export type Unit = 'cm' | 'in';

export function freight(rows: Box[], unit: Unit, mode: Mode, minimum: string, rate: string) {
  if (!rows.length || !minimum.trim() || !Number.isFinite(+minimum) || +minimum < 0) return null;
  let cbm = 0, kg = 0, sea500 = 0;
  const scale = unit === 'in' ? 2.54 : 1;
  for (const row of rows) {
    const [l, w, h, q, gw] = [row.l, row.w, row.h, row.q, row.gw].map(Number);
    if (![l, w, h, q, gw].every(v => Number.isFinite(v) && v > 0) || !Number.isSafeInteger(q)) return null;
    const volume = l * w * h * scale ** 3 * q / 1e6;
    const weight = gw * q;
    cbm += volume;
    kg += weight;
    // 与站内家具算例一致，每种箱型单独比较，最后合计。
    sea500 += Math.max(volume, weight / 500);
  }
  const airWeight = cbm * 1e6 / (mode === 'air5' ? 5000 : 6000);
  const raw = mode === 'sea' ? cbm : mode === 'sea500' ? sea500 : Math.max(kg, airWeight);
  const basis = Math.max(raw, +minimum);
  if (!Number.isFinite(basis) || !Number.isFinite(kg)) return null;
  const cost = +rate > 0 && Number.isFinite(basis * +rate) ? basis * +rate : null;
  return { cbm, kg, raw, basis, airWeight, cost };
}
