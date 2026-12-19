// Node 22.18+。直接调用计价核心与运价配置，不需要浏览器或完整构建。
import assert from 'node:assert/strict';
import { freight } from '../src/app/tools/cbm-calculator/freight.ts';
import { effectivePrice, isPromoActive, PROMO_UNTIL, SEA_RATES, AIR_RATES } from '../src/config/seo.ts';

const sample = { l: '60', w: '40', h: '30', q: '1', gw: '12' };
const sea = freight([sample], 'cm', 'sea', '1', '650');
assert.equal(sea.cbm, 0.072);
assert.equal(sea.basis, 1);
assert.equal(sea.cost, 650);
assert.equal(freight([sample], 'cm', 'air6', '0', '').cost, null);
assert.equal(freight([sample], 'cm', 'air6', '0', '').basis, 12);
assert.equal(freight([sample], 'cm', 'air5', '0', '').basis, 14.4);
assert.equal(freight([sample], 'cm', 'air6', '50', '24').cost, 1200);
const light = { l: '100', w: '100', h: '100', q: '1', gw: '20' };
const heavy = { l: '100', w: '100', h: '50.5', q: '2', gw: '340' };
assert.equal(freight([heavy], 'cm', 'sea500', '1', '').basis, 1.36);
assert.equal(freight([heavy], 'cm', 'sea', '1', '').basis, 1.01);
const mixed = freight([light, heavy], 'cm', 'sea500', '1', '650');
assert.ok(Math.abs(mixed.basis - 2.36) < 1e-10);
assert.ok(Math.abs(mixed.cost - 1534) < 1e-8);
assert.ok(Math.abs(freight([light], 'in', 'sea', '0', '').cbm - 16.387064) < 1e-10);
for (const bad of [{ q: '1.5' }, { l: '-2' }, { gw: '' }, { h: '0' }, { w: 'NaN' }]) {
  assert.equal(freight([{ ...sample, ...bad }], 'cm', 'air5', '0', '24'), null);
}
assert.equal(freight([sample], 'cm', 'air5', '-1', '24'), null);
assert.equal(freight([sample], 'cm', 'air5', '0', '-5').cost, null);
assert.equal(effectivePrice(650, 700, new Date(PROMO_UNTIL)), 650);
assert.equal(effectivePrice(650, 700, new Date(Date.parse(PROMO_UNTIL) + 1)), 700);
assert.deepEqual(SEA_RATES.map(row => row.price), isPromoActive() ? [650, 750, 850] : [700, 800, 900]);
assert.deepEqual(AIR_RATES.map(row => [row.kg, row.price]), [[50,24], [100,23], [300,22.5], [100,31]]);
console.log('PASS 计价、最低收费、箱型折算、非法输入、促销边界和公开阶梯价');
