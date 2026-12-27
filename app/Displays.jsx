import {useId} from 'react';

export function Processor() {
  const id=useId().replace(/:/g,'');
  const ref=name=>'url(#'+id+name+')';
  return <svg viewBox="0 0 160 160" aria-hidden="true" className="processor">
    <defs>
      <linearGradient id={id+'edge'} x2=".3" y2="1"><stop stopColor="#c1d2ee"/><stop offset=".05" stopColor="#354460"/><stop offset=".42" stopColor="#070b12"/><stop offset=".8" stopColor="#3c526c"/><stop offset="1" stopColor="#080f19"/></linearGradient>
      <linearGradient id={id+'chip'} x2="1" y2="1"><stop stopColor="#2d3847"/><stop offset=".42" stopColor="#10151d"/><stop offset="1" stopColor="#070e19"/></linearGradient>
      <linearGradient id={id+'blue'} x1=".2" y1="0" x2=".7" y2="1"><stop stopColor="#6bd7ff"/><stop offset=".24" stopColor="#2992ff"/><stop offset=".55" stopColor="#0c61ff"/><stop offset="1" stopColor="#003dda"/></linearGradient>
      <path id={id+'letter'} d="M139 67H104C101 57 94 51 81 51C65 51 57 63 57 80C57 98 66 108 81 108C94 108 101 102 104 92H139C135 119 113 136 81 136C45 136 21 115 21 80C21 46 46 23 81 23C112 23 135 40 139 67Z"/>
    </defs>
    <rect x="4" y="5" width="152" height="153" rx="12" fill={ref('edge')}/>
    <rect x="5" y="4" width="150" height="148" rx="10" fill={ref('chip')} stroke="#506176"/>
    {[0,90,180,270].map(a=><g key={a} transform={'rotate('+a+' 80 79)'}>
      {Array.from({length:25},(_,i)=><rect key={i} x={21+4.8*i} y="1" width="2.7" height="7" rx=".8" fill={ref('edge')}/>)}
      <path d="M29 12H67l3 2h19l3-2h39" fill="none" stroke="#52657d" strokeWidth=".7"/>
      <path d="M70 13h20" stroke="#55bdff" strokeWidth="1.5"/>
      <circle cx="15" cy="15" r="4.2" fill="#080e17"/><circle cx="15" cy="15" r="3" fill={ref('edge')} stroke="#788591" strokeWidth=".6"/><path d="M13.5 16.5l3-3" stroke="#0e141e"/>
    </g>)}
    <use href={'#'+id+'letter'} fill="#082781" y="4"/>
    <use href={'#'+id+'letter'} fill={ref('blue')} stroke="#62c5ff" strokeWidth=".85"/>
  </svg>
}

function Coding() {
  const rows=[
    ['#82a6ff','const', ' order = { id, items }'],
    ['#b3cdff','async', ' function sync() {'],
    ['#68caff','  await', ' api.save(order)'],
    ['#86e5c2','  return', ' "ready"'],
    ['#f7faff','}', ''],
  ];
  return <>
    <rect x="28" y="20" width="344" height="198" rx="8" className="glass"/>
    <path d="M28 55H372M77 55V218" className="line"/>
    {[44,56,68].map(x=><circle cx={x} cy="38" r="3" key={x} fill={x===44?'#397fff':'#64718b'}/>)}
    <text x="96" y="43">orders.ts</text>
    {rows.map(([color,start,end],i)=><g key={i}>
      <text x="47" y={85+i*26} className="dim">{i+1}</text>
      <text x="92" y={85+i*26} xmlSpace="preserve"><tspan fill={color}>{start}</tspan>{end}</text>
      <rect x="86" y={67+i*26} width="275" height="24" fill="#101823" className="typing" style={{animationDelay:(i*.94)+'s'}}/>
    </g>)}
    <rect x="105" y="175" width="8" height="17" className="blink" fill="#388aff"/>
  </>
}
function Branding(){
  return <>
    <g className="guides">
      {[48,119,173,247,290,354].map(x=><path key={x} d={'M'+x+' 19v192'}/>)}
      {[37,80,165].map(y=><path key={y} d={'M26 '+y+'h348'}/>)}
      <circle cx="160" cy="101" r="64"/><circle cx="210" cy="101" r="64"/>
      <path d="M65 193L250 8M98 194L282 10"/>
    </g>
    <g transform="translate(68 37) scale(1.12)">
      <path className="trace" d="M111 0H33C18 0 6 11 0 30l47 1-16 82c18 0 31-9 36-30l10-46Z"/>
      <path className="trace second" d="M122 0h63l-20 31h-40c-6 0-10 3-12 11l-5 23c-2 11 1 17 8 17h68l-26 31h-43c-25 0-38-17-38-42 0-12 2-22 5-30Z"/>
    </g>
    {['#0d1e3f','#255bff','#69cbff','#f4f9ff'].map((c,i)=><rect key={c} x="307" y={40+i*34} width="33" height="27" fill={c} className="swatch" style={{animationDelay:i*.18+'s'}}/>)}
    <text x="75" y="207" letterSpacing="3">TEMAN CANGGIH</text>
  </>
}
function Cyber(){
  const nodes=[[66,57],[89,173],[143,104],[176,40],[208,163],[255,71],[296,145],[330,46],[345,192]];
  return <>
    <g className="guides">
      {[40,76,105].map(r=><circle key={r} cx="200" cy="120" r={r}/>)}
      <path d="M20 120H380M200 9V231"/>
    </g>
    <path d="M66 57L143 104L176 40L255 71L330 46L296 145L345 192L208 163L89 173L66 57M89 173L143 104L208 163L255 71L296 145L208 163M143 104L255 71" fill="none" stroke="#4389ff" strokeWidth="1.3"/>
    {nodes.map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}>
      <circle className="pulse" r="16" style={{animationDelay:(i*.34)+'s'}} fill="none" stroke={i===5?'#f59257':'#55beff'}/>
      <circle r="6" fill={i===5?'#f59257':'#6cbeff'} stroke="#fff"/>
    </g>)}
    <g className="radar"><path d="M200 120L200 15A105 105 0 0 1 300 88Z" fill="#2379ff" opacity=".18"/><path d="M200 120L300 88" stroke="#74daff" strokeWidth="2"/></g>
    <text x="16" y="224" fill="#90bcff">NET / 09</text>
  </>
}
function Factory(){
  return <>
    <path className="line" d="M21 214H382M80 18V214M319 18V214"/>
    <rect x="25" y="161" width="350" height="35" rx="17.5" className="glass"/>
    {Array.from({length:12},(_,i)=><g key={i} transform={'translate('+(43+i*28.5)+' 178.5)'}><circle r="12" className="line"/><path d="M-7 0H7" stroke="#7691b4" className="roller"/></g>)}
    {[0,1,2].map(i=><g key={i} className="parcel" style={{animationDelay:-i*1.6+'s'}}>
      <path d="M15 114H65V160H15Z" stroke="#86b8ff" fill="#123373"/><path d="M35 114V133H45V114" fill="#417bff"/><path d="M20 151H39M20 155H30" stroke="white"/>
    </g>)}
    <path d="M115 20h170v12H115z" className="glass"/>
    <g className="arm"><path d="M185 4v68h30V4M182 100l-10-13 15-20h26l15 20-10 13" fill="#122553" stroke="#6598ff" strokeWidth="3"/>
      <rect x="173" y="45" width="54" height="28" rx="6" fill="#2376ff"/><path d="M186 59H214" stroke="white" strokeWidth="3"/></g>
  </>
}
function Strategy(){
  return <>
    <g className="guides">{[26,70,114,158,202].map(y=><path key={y} d={'M32 '+y+'h336'}/>)}</g>
    {[35,68,50,94,72,125,103,143,132,167].map((n,i)=><rect className="bar" key={i} style={{animationDelay:i*.09+'s'}} x={38+33*i} y={202-n} width="22" height={n} fill={i>6?'#247aff':'#234675'} rx="2"/>)}
    <path d="M36 165L108 116L189 130L259 65L351 21" className="curve" strokeWidth="3" stroke="#91e3ff" fill="none"/>
    <circle cx="351" cy="21" fill="white" r="5" className="blink"/>
    <text x="32" y="229">Q1</text><text x="330" y="229">Q4</text>
  </>
}
const screens=[Coding,Branding,Cyber,Factory,Strategy];
export function Display({index}){
  const Screen=screens[index];
  return <svg viewBox="0 0 400 240" className="display" aria-hidden="true">
    <path d="M3 19V4H18M382 4H397V19M397 221V236H382M18 236H3V221" fill="none" stroke="#7994bb"/>
    <Screen/>
  </svg>
}

function Circuit({pins=false}){
  return <svg className="circuit" viewBox="0 0 320 320" aria-hidden="true">
    <rect x="4" y="4" width="312" height="312" rx="16" fill="none" stroke="currentColor" strokeWidth="2"/>
    {[0,90,180,270].map(rotation=><g key={rotation} transform={'rotate('+rotation+' 160 160)'}>
      <circle cx="21" cy="21" r="5" fill="#081838" stroke="#a4c5e8" strokeWidth="3"/>
      {Array.from({length:24},(_,i)=>{
        const x=45+10*i, offset=(i<12?1:-1)*18;
        return <g key={i}>
          <path d={'M'+x+' 14v17l'+offset+' 18v26'} fill="none" stroke={i%3?'currentColor':'#c9eeff'} strokeWidth={i%3?1.4:2}/>
          <rect x={x-2.8} y="10" width="5.6" height="12" rx="1" fill={pins?'#e2be85':'#95d1ff'}/>
        </g>
      })}
    </g>)}
    <rect x="69" y="69" width="182" height="182" rx="6" fill="#0a1731" stroke="#95dbff" strokeWidth="2"/>
    {pins?Array.from({length:17},(_,i)=><path key={i} d={'M80 '+(80+10*i)+'h165'} stroke="#ecca8e" strokeWidth="5" strokeLinecap="round" strokeDasharray=".5 9.5"/>):
      <g transform="translate(88 116) scale(.78)" fill="white">
        <path d="M111 0H33C18 0 6 11 0 30l47 1-16 82c18 0 31-9 36-30l10-46ZM122 0h63l-20 31h-40c-6 0-10 3-12 11l-5 23c-2 11 1 17 8 17h68l-26 31h-43c-25 0-38-17-38-42 0-12 2-22 5-30Z"/>
      </g>}
  </svg>;
}

export function Engine(){
  return <section className="engine" id="about">
    <div className="engineStage">
      <div className="core" aria-hidden="true">
        <div className="stack">
          <div className="part bed" style={{'--layer':-2}}><Circuit pins/></div>
          <div className="part board" style={{'--layer':-1}}><Circuit/></div>
          <div className="part socket" style={{'--layer':0}}><Circuit pins/></div>
          <div className="part wafer" style={{'--layer':1}}><Circuit/></div>
          <div className="part lid" style={{'--layer':2}}><Processor/></div>
        </div>
      </div>
      <div className="engineCopy">
        <div className="eyebrow">About Teman Canggih</div>
        <h2>Think beyond.<br/><span>Build better.</span></h2>
        <p>We’re an independent team of developers, designers and analysts. Together we build software, shape brands and help organizations improve the way they work.</p>
      </div>
    </div>
  </section>;
}

