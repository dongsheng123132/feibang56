'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { Plus, Trash2 } from 'lucide-react';
import { freight, type Box, type Mode, type Unit } from './freight';

type Row = Box & { id: number; name: string };
const sample: Row = { id: 1, name: '纸箱', l: '60', w: '40', h: '30', q: '1', gw: '12' };
const input = 'mt-1.5 min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100';
const fields = [['l', '长'], ['w', '宽'], ['h', '高'], ['q', '件数'], ['gw', '单件毛重 kg']] as const;

export default function Calculator() {
  const [rows, setRows] = useState<Row[]>([sample]);
  const nextId = useRef(2);
  const [unit, setUnit] = useState<Unit>('cm');
  const [mode, setMode] = useState<Mode>('sea');
  const [rate, setRate] = useState('');
  const [min, setMin] = useState('1');
  const byVolume = mode === 'sea' || mode === 'sea500';
  const chargeUnit = byVolume ? 'CBM' : 'kg';
  const result = freight(rows, unit, mode, min, rate);
  const update = (id: number, k: keyof Omit<Row, 'id'>, v: string) =>
    setRows(rs => rs.map(r => r.id === id ? { ...r, [k]: v } : r));

  function changeMode(next: Mode) {
    if (byVolume !== (next === 'sea' || next === 'sea500')) {
      setRate('');
      setMin(byVolume ? '0' : '1');
    }
    setMode(next);
  }

  return (
    <div className="space-y-6 text-sm text-slate-700 dark:text-slate-200">
      <div className="grid gap-4 sm:grid-cols-2">
        <label>计费方式
          <select className={input} value={mode} onChange={e => changeMode(e.target.value as Mode)}>
            <option value="sea">海运 · 实测体积</option>
            <option value="sea500">海运 · 按箱型折算 1:500</option>
            <option value="air6">空运 · 体积重 ÷6000</option>
            <option value="air5">空运 · 体积重 ÷5000</option>
          </select>
        </label>
        <label>尺寸单位
          <select className={input} value={unit} onChange={e => setUnit(e.target.value as Unit)}>
            <option value="cm">厘米 cm</option><option value="in">英寸 in</option>
          </select>
        </label>
      </div>

      {rows.map((row, index) => (
        <fieldset key={row.id} className="min-w-0 rounded-xl border border-slate-200 px-4 pb-4 dark:border-slate-700">
          <legend className="px-1 font-semibold">箱型 {index + 1}</legend>
          <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
            <label className="min-w-0">包装名称
              <input className={input} value={row.name} onChange={e => update(row.id, 'name', e.target.value)} placeholder="纸箱或木箱" />
            </label>
            {fields.map(([k, title]) => (
              <label key={k} className="min-w-0">{title}{k !== 'gw' && k !== 'q' && ' (' + unit + ')'}
                <input className={input} type="number" min={k === 'q' ? 1 : 0} step={k === 'q' ? 1 : 'any'}
                  inputMode={k === 'q' ? 'numeric' : 'decimal'} required value={row[k]} onChange={e => update(row.id, k, e.target.value)} />
              </label>
            ))}
          </div>
          {rows.length > 1 && <button type="button" className="mt-2 flex min-h-11 cursor-pointer items-center gap-2 text-red-700 dark:text-red-300"
            onClick={() => setRows(rs => rs.filter(r => r.id !== row.id))}><Trash2 size={16} aria-hidden />删除箱型 {index + 1}</button>}
        </fieldset>
      ))}
      <button type="button" className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 font-semibold"
        onClick={() => setRows([...rows, { id: nextId.current++, name: '', l: '', w: '', h: '', q: '1', gw: '' }])}>
        <Plus size={16} aria-hidden />添加箱型
      </button>

      <div className="grid gap-4 sm:grid-cols-2">
        <label>最低计费量（{chargeUnit}）
          <input className={input} type="number" min="0" step="any" inputMode="decimal" value={min} onChange={e => setMin(e.target.value)} />
        </label>
        <label>单价（元/{chargeUnit}）
          <input className={input} type="number" min="0" step="any" inputMode="decimal" value={rate} placeholder="按报价填写，选填" onChange={e => setRate(e.target.value)} />
        </label>
      </div>
      <p className="leading-6">
        {byVolume ? '海运默认最低计费 1 方。' : '空运默认 0 表示暂不设最低计费量。请确认最低收费，普货不足 50 公斤请单独询价。'}
        {mode === 'sea500' && '各箱型分别取实测体积与毛重 ÷ 500 的较大值，再相加。'}
        请按报价单调整，切换海空运会重置单价和最低计费量。<Link href="/pricing/" className="font-semibold underline">查看参考价</Link>
      </p>

      <div aria-live="polite" className="rounded-xl bg-[#0b304e] p-5 text-white">
        {result ? (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                ['实测体积', result.cbm.toFixed(3) + ' CBM'],
                ['实际总重', result.kg.toFixed(2) + ' kg'],
                [byVolume ? '计费前体积' : '体积重', byVolume ? result.raw.toFixed(3) + ' CBM' : result.airWeight.toFixed(2) + ' kg'],
                ['计费量', result.basis.toFixed(byVolume ? 3 : 2) + ' ' + chargeUnit],
              ].map(([label, value]) => (
                <div key={label}><p className="text-slate-200">{label}</p><p className="mt-1 break-words text-lg font-bold">{value}</p></div>
              ))}
            </div>
            <p className="mt-4 border-t border-slate-500 pt-4 font-semibold text-[#ffb773]">
              {result.cost == null ? '输入大于 0 的单价可估算运费' : '预估运费 ¥' + result.cost.toFixed(2)}
            </p>
            {result.raw < +min && <p className="mt-2">货量低于所填下限，已按最低计费量计算。</p>}
          </>
        ) : <p>请填写正数尺寸、毛重、整数件数和非负最低计费量。</p>}
      </div>
      <p>结果仅按所填单价估算，未另外计算包装、清关、派送等费用。最终以复尺复重和书面报价为准。</p>
      <Link href="/contact/#inquiry" className="inline-flex min-h-12 items-center rounded-lg bg-[#ff922e] px-5 font-semibold text-[#071f36]">向客服询价</Link>
    </div>
  );
}
