'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
  ['/', '首页', 'Home'], ['/philippines-line/', '菲律宾专线', 'Routes'], ['/pricing/', '运价', 'Rates'],
  ['/tools/cbm-calculator/', '运费计算', 'Calculator'], ['/tracking/', '查货', 'Tracking'],
  ['/news/', '发货指南', 'Guides'], ['/about/', '关于菲邦', 'About'],
]
export default function Header() {
  const [open,setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const current = usePathname() ?? '/'
  const en = current.startsWith('/en/')
  const close = () => setOpen(false)
  return <header className="fb-header" onKeyDown={e=>{if(open && e.key==='Escape'){close();toggle.current?.focus()}}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))close()}}>
    <div className="fb-container fb-bar">
      <Link href="/" className="fb-brand" onClick={close}>
        <Image src="/logo.jpg" alt="" width={44} height={44} priority />
        <span>菲邦国际物流<small>FIBONG LOGISTICS</small></span>
      </Link>
      <div className="fb-controls">
        <Link onClick={close} href={en?'/philippines-line/':'/en/china-to-philippines-sea-freight/'} className="fb-lang">{en?'中文':'EN'}</Link>
        <Link onClick={close} href="/contact/" className="fb-action">{en?'Contact':'联系询价'} <ArrowUpRight size={17}/></Link>
        <button ref={toggle} type="button" aria-controls="primary" aria-label={en?'Menu':'菜单'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
      <nav id="primary" aria-label={en?'Main navigation':'主导航'} className={open?'is-open':''}>
        {links.map(([href,zh,english])=><Link key={href} href={href} onClick={close}
          aria-current={current===href?'page':undefined}>{en?english:zh}</Link>)}
      </nav>
    </div>
  </header>
}
