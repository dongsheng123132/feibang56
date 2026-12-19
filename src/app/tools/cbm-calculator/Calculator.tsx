'use client';
import { useMemo, useState } from 'react';

type Row = { id: number; name: string; l: string; w: string; h: string; q: string; gw: string };

const initial: Row[] = [{ id: 1, name: '纸箱', l: '60', w: '40', h: '30', q: '1', gw: '12' }];

export default function Calculator() {
  const [rows, setRows] = useState<Row[]>(initial);
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const [mode, setMode] = useState<'sea' | 'air6' | 'air5'>('sea');
  const [rate, setRate] = useState('650');
  const [min, setMin] = useState('0');

  const result = useMemo(() => {
    let cbm = 0, kg = 0;
    for (const r of rows) {
      const f = unit === 'in' ? 2.54 : 1;
      const l = (parseFloat(r.l) || 0) * f;
      const w = (parseFloat(r.w) || 0) * f;
      const h = (parseFloat(r.h) || 0) * f;
      const q = parseFloat(r.q) || 0;
      const gw = parseFloat(r.gw) || 0;
      cbm += (l * w * h / 1e6) * q;
      kg += gw * q;
    }
    const div = mode === 'air5' ? 5000 : 6000;
    const vw = (cbm * 1e6) / div;
    const cw = Math.max(kg, vw);
    const minV = parseFloat(min) || 0;
    const basis = mode === 'sea' ? Math.max(cbm, minV) : Math.max(cw, minV);
    const cost = basis * (parseFloat(rate) || 0);
    return { cbm, kg, vw, cw, basis, cost };
  }, [rows, unit, mode, rate, min]);

  const upd = (id: number, k: keyof Row, v: string) =>
    setRows(rs => rs.map(r => (r.id === id ? { ...r, [k]: v } : r)));

  const add = () => setRows(rs => [...rs, { id: Date.now(), name: '', l: '', w: '', h: '', q: '1', gw: '' }]);
  const del = (id: number) => setRows(rs => (rs.length > 1 ? rs.filter(r => r.id !== id) : rs));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm text-gray-600">单位</span>
          <select value={unit} onChange={e => setUnit(e.target.value as 'cm' | 'in')} className="mt-1 w-full border rounded-lg p-2">
            <option value="cm">厘米 cm</option>
            <option value="in">英寸 in</option>
          </select>
        </label>
        <label className="block">
          <span className="text-sm text-gray-600">计费方式</span>
          <select value={mode} onChange={e => setMode(e.target.value as 'sea' | 'air6' | 'air5')} className="mt-1 w-full border rounded-lg p-2">
            <option value="sea">海运（按 CBM）</option>
            <option value="air6">空运（体积重 ÷ 6000）</option>
            <option value="air5">空运（体积重 ÷ 5000）</option>
          </select>
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="py-2">箱型</th><th>长</th><th>宽</th><th>高</th><th>件数</th><th>单件毛重 kg</th><th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className="border-b last:border-0">
                <td className="py-2 pr-2"><input value={r.name} onChange={e => upd(r.id, 'name', e.target.value)} className="w-24 border rounded p-1" placeholder="纸箱/木箱" /></td>
                {(['l', 'w', 'h', 'q', 'gw'] as const).map(k => (
                  <td key={k} className="pr-2"><input type="number" value={r[k]} onChange={e => upd(r.id, k, e.target.value)} className="w-20 border rounded p-1" /></td>
                ))}
                <td><button onClick={() => del(r.id)} className="text-gray-400 hover:text-red-500">×</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3">
        <button onClick={add} className="px-4 py-2 border rounded-lg text-sm">+ 添加箱型</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { k: '总体积 CBM', v: result.cbm.toFixed(3) },
          { k: '实际总重 kg', v: result.kg.toFixed(1) },
          { k: '体积重 kg', v: result.vw.toFixed(1) },
          { k: '计费重 kg', v: result.cw.toFixed(1) },
        ].map(x => (
          <div key={x.k} className="bg-blue-50 border border-blue-100 rounded-xl p-3">
            <div className="text-xl font-bold text-blue-700">{x.v}</div>
            <div className="text-xs text-gray-500">{x.k}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm text-gray-600">单价（元/CBM 或 元/kg）</span>
          <input type="number" value={rate} onChange={e => setRate(e.target.value)} className="mt-1 w-full border rounded-lg p-2" />
        </label>
        <label className="block">
          <span className="text-sm text-gray-600">最低计费量（kg 或 CBM）</span>
          <input type="number" value={min} onChange={e => setMin(e.target.value)} className="mt-1 w-full border rounded-lg p-2" />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-50 border rounded-xl p-3">
          <div className="text-xl font-bold">{mode === 'sea' ? `${result.basis.toFixed(3)} CBM` : `${result.basis.toFixed(1)} kg`}</div>
          <div className="text-xs text-gray-500">按此单价计费</div>
        </div>
        <div className="bg-gray-50 border rounded-xl p-3">
          <div className="text-xl font-bold">¥{result.cost.toFixed(0)}</div>
          <div className="text-xs text-gray-500">预估运费（不含附加费）</div>
        </div>
      </div>

      <p className="text-xs text-gray-500">
        体积重 = 长×宽×高(cm) ÷ 除数；计费重取实际重量与体积重的较大者。本工具只做估算，不含报关、清关、派送、燃油与旺季附加费，实际以报价单和复尺复重为准。
      </p>
    </div>
  );
}
