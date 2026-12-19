// A decorative overhead view, drawn in ship coordinates and rotated onto the route.
const colors = ['#dc5736','#ed803c','#ffb452','#087e85','#f7ead0','#559ba6','#18465c']
const rows = [5,7,7,7,7,7,7,7,7,7,5]
const stacks = rows.map((count, i) => (
  <g key={i} transform={`translate(${-227+i*41+(i>2?36:0)} 0)`}>
    {Array.from({length:count},(_,j) => (
      <use key={j} href="#box" y={(j-count/2)*13} color={colors[(i*i+3*j+j*j*i+Math.floor(i/3)+2)%colors.length]}/>
    ))}
  </g>
))
export default function SeaLane() {
  return (
    <svg className="lane-art" aria-hidden="true" viewBox="0 0 780 560" fill="none">
      <defs>
        <linearGradient id="wake"><stop stopColor="#79e4e6" stopOpacity="0"/><stop offset=".75" stopColor="#a0f5e6" stopOpacity=".51"/><stop offset="1" stopColor="#edffff"/></linearGradient>
        <linearGradient id="steel" x2="0" y2="1"><stop stopColor="#e7eddf"/><stop offset="1" stopColor="#678799"/></linearGradient>
        <pattern id="ribs" patternUnits="userSpaceOnUse" width="3" height="12"><path d="M1 1v10" stroke="#151b25" opacity=".22"/><path d="M2 1v10" stroke="#fff" opacity=".2"/></pattern>
        <g id="box">
          <rect x="2" y="2" width="39" height="12" fill="#061c2b"/>
          <rect width="39" height="12" fill="currentColor"/>
          <rect width="39" height="12" fill="url(#ribs)"/>
          <path d="M0 12V0h39" stroke="#fff" opacity=".5"/><path d="M0 11.5h39" stroke="#051627" opacity=".38"/>
        </g>
        <g id="foam">
          <path d="M286 0Q275 55 119 70L-550 184L-500 66L144 48Z" fill="url(#wake)" opacity=".38"/>
          {Array.from({length:17},(_,j)=><path key={j} d={`M${282-j*2} 1 Q246 ${41+j*2} 138 ${50+j*2} T-520 ${68+j*8}`} stroke="url(#wake)" opacity={.7-j*.03} strokeWidth={j%4===0?3:1} strokeDasharray={j%3===0?'8 15 2 11':'63 4 28 6 22'}/>)}
        </g>
      </defs>
      <g stroke="#a5e3dd" opacity=".19">
        {[142,215,282,368].map(r=><circle key={r} cx="426" cy="257" r={r} strokeDasharray={r===282?'2 9':'none'}/>)}
        <path d="M0 257H780M426 0V560M197 28l458 458M197 486L655 28" strokeDasharray="2 8"/>
        <circle cx="426" cy="257" r="219" strokeWidth="6" strokeDasharray="1 12.5"/>
      </g>
      <path d="M-60 162Q252 44 382 231T857 394" stroke="#d9ffff" opacity=".6" strokeWidth="1.6" strokeDasharray="5 8"/>
      <g transform="translate(414 263) rotate(-32)">
        <path d="M-510-1Q-363-42-231-19V19Q-342 40-510-1Z" fill="url(#wake)" opacity=".4"/>
        {Array.from({length:10},(_,i)=><path key={i} d={`M-245 ${i*4-18}l-215 ${(i-4)*4}`} stroke="url(#wake)" strokeDasharray="2 5 14 9" opacity=".6" strokeWidth="2"/>)}
        <use href="#foam"/><use href="#foam" transform="scale(1 -1)"/>
        <path d="M-245-49H176Q265-44 288 0Q265 44 176 49H-245Q-265 0-245-49Z" fill="#072938" transform="translate(-6 11)" opacity=".7"/>
        <path d="M-245-49H176Q265-44 288 0Q265 44 176 49H-245Q-265 0-245-49Z" fill="#762f22" stroke="#ffad62" strokeWidth="2"/>
        <path d="M-242-45H169Q256-43 281 0Q256 43 169 45H-242Q-260 0-242-45Z" fill="#253746" stroke="#eee8cb"/>
        {stacks}
        <path d="M-242-38V38M-234-28V28M236-23V23M255-11V11" stroke="#ffd6a1" strokeWidth="2"/>
        <path d="M-101-44h20v94h-20z" fill="#021c2b" opacity=".4"/>
        <rect x="-105" y="-42" width="32" height="84" rx="3" fill="url(#steel)"/>
        <path d="M-79-47V47" stroke="#fff" strokeWidth="7"/>
        <path d="M-77-39V39" stroke="#17334b" strokeWidth="3" strokeDasharray="4 2"/>
        <rect x="-107" y="-12" width="17" height="24" rx="4" fill="#d45223"/>
        <path d="M-101-8V8" stroke="#142e3e" strokeWidth="7"/>
        <path d="M-93-35v16m0 38v16M245-6V6m-5-6h20" stroke="white" strokeWidth="4"/>
        <circle cx="266" r="3" fill="#fff"/>
      </g>
      {[[128,124,'深圳','SHENZHEN'],[634,401,'马尼拉','MANILA']].map(([x,y,cn,en])=>
        <g key={cn} transform={`translate(${x} ${y})`}>
          <circle r="19" fill="#ff8945" opacity=".16"/><circle r="7" stroke="#fff" strokeWidth="2" fill="#ff8836"/>
          <text x="0" y="-32" textAnchor="middle" fontWeight="600" fontSize="19" fill="#fff">{cn}</text>
          <text x="0" y="42" textAnchor="middle" fontSize="12" fill="#cef9f6" letterSpacing="2">{en}</text>
        </g>)}
    </svg>
  )
}
