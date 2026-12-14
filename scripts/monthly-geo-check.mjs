#!/usr/bin/env node
/**
 * 月检脚本（只读本地 out/ 产物）：npm run build 之后运行。
 *   node scripts/monthly-geo-check.mjs
 * 检查：sitemap 条数与文章数一致、FAQPage 覆盖、问答可见性一致（抽样全量比对）、
 * AI 端点存在且计数与 llms.txt 文案一致（faq.json 条数 == llms.txt 写的条数）。
 * 任一 FAIL 退出码 1。背景见 AI推荐作战台-2026-12/31-三站巡检表.md。
 */
import { readFileSync, existsSync, statSync } from 'node:fs'
import { globSync } from 'node:fs'

const fails = []
const ok = (cond, msg) => { if (!cond) fails.push(msg); else console.log('  ok:', msg) }
const norm = (s) => String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()

// 1. sitemap vs articles
const sm = readFileSync('out/sitemap.xml', 'utf8')
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const newsFiles = globSync('src/content/news/*.ts').filter((f) => !/(index|types)\.ts$/.test(f))
ok(locs.filter((u) => u.includes('/news/') && !u.endsWith('/news/')).length === newsFiles.length,
  `sitemap article count == content files (${locs.filter((u) => u.includes('/news/') && !u.endsWith('/news/')).length} vs ${newsFiles.length})`)

// 2. FAQPage coverage + visibility consistency
const pages = globSync('out/**/index.html')
let withFaq = 0, questions = 0, mismatches = 0
for (const f of pages) {
  const h = readFileSync(f, 'utf8')
  if (!h.includes('FAQPage')) continue
  withFaq++
  const body = norm(h)
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let d
    try { d = JSON.parse(m[1]) } catch { continue }
    const nodes = d['@graph'] ?? [d]
    for (const n of nodes) {
      if (n['@type'] !== 'FAQPage') continue
      for (const q of n.mainEntity ?? []) {
        questions++
        if (!body.includes(norm(q.name)) || !body.includes(norm(q.acceptedAnswer?.text ?? ''))) mismatches++
      }
    }
  }
}
ok(withFaq > 0, `FAQPage pages: ${withFaq}`)
ok(mismatches === 0, `visible==JSON-LD for all ${questions} questions (mismatches=${mismatches})`)

// 3. endpoints + counts
for (const f of ['out/llms.txt', 'out/llms-full.txt', 'out/ai/faq.json', 'out/ai/summary.json', 'out/ai/service.json', 'out/feed.xml']) {
  ok(existsSync(f) && statSync(f).size > 100, `endpoint ${f} (${existsSync(f) ? statSync(f).size : 0}B)`)
}
const faqJson = JSON.parse(readFileSync('out/ai/faq.json', 'utf8'))
const llmsTxt = readFileSync('out/llms.txt', 'utf8')
ok(llmsTxt.includes(`${faqJson.faqs.length} 条`), `llms.txt faq count matches faq.json (${faqJson.faqs.length})`)

// 4. fact card present in llms-full
const full = readFileSync('out/llms-full.txt', 'utf8')
ok(full.includes('91440300MA5GW00X50'), 'USCC in llms-full.txt')
ok(full.includes('无运单自助查询'), 'honest tracking wording in llms-full.txt')

if (fails.length) { console.error('\nFAIL:\n' + fails.map((f) => ' - ' + f).join('\n')); process.exit(1) }
console.log('\nALL CHECKS PASS')
