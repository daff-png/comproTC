import {CodeXml, Activity, PenTool, Workflow, ChartNoAxesCombined} from 'lucide-react';
import {practices} from './content';

export const letters=[
  'M291 195H213c-15 0-27 11-33 30l47 1-16 82c18 0 31-9 36-30l10-46 24-24 10-13Z',
  'M302 195h63l-20 31h-40c-6 0-10 3-12 11l-5 23c-2 11 1 17 8 17h68l-26 31h-43c-25 0-38-17-38-42 0-12 2-22 5-30l40-41Z'
];

export function Mark({className}){
  return <svg viewBox="174 189 197 126" aria-hidden="true" className={className}>
    <path d={letters[0]} fill="currentColor"/><path d={letters[1]} fill="var(--accent,#428aff)"/>
  </svg>;
}
function Editor(){
  const rows=[
    <><b>import</b> &#123; save &#125; <b>from</b> <i>'./db'</i></>,
    <><b>async function</b> <em>sync</em>(cart) &#123;</>,
    <>&nbsp; <b>const</b> id = <b>await</b> <em>save</em>(cart)</>,
    <>&nbsp; <b>await</b> <em>notify</em>(id)</>,
    <>&nbsp; <b>return</b> &#123; status: <i>'synced'</i> &#125;</>,
    <> &#125;</>
  ];
  return <div className="editor">
    <div className="code">
      {rows.map((row,i)=><div key={i} className="line">
        <span>{i+1}</span><code>{row}</code></div>)}
    </div>
    <div className="terminal"><div><span>❯</span> npm run test</div><div className="result">✓ Order saved &nbsp; ✓ User notified</div></div>
  </div>;
}
function Network(){
  const nodes=[[58,68],[98,201],[155,125],[199,49],[226,196],[293,98],[307,195],[380,46],[425,207],[465,120]];
  return <svg viewBox="0 0 530 278" className="network">
    <defs>
      <linearGradient id="scan"><stop stopColor="#2175ff" stopOpacity="0"/><stop offset="1" stopColor="#237aff" stopOpacity=".65"/></linearGradient>
    </defs>
    <g stroke="#3766a0" strokeDasharray="3 5" fill="none">
      {[37,75,115].map(r=><circle key={r} cx="265" cy="136" r={r}/>)}
      <path d="M20 136H510M265 20V251"/>
    </g>
    <path d="M58 68L155 125L199 49L293 98L380 46L465 120L425 207L307 195L226 196L98 201L58 68M98 201L155 125L226 196L293 98L307 195L465 120M155 125L293 98" fill="none" stroke="#3989ff" strokeWidth="1.25"/>
    {nodes.map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}>
      <circle className="pulse" r="15" style={{animationDelay:(i*.28)+'s'}} fill="none" stroke={i===5?'#ff9f72':'#81e4ff'} strokeWidth="1.7"/>
      <circle r="6" fill={i===5?'#ffb076':'#66bfff'} stroke="white"/>
    </g>)}
    <g className="radar"><path d="M265 136L265 21A115 115 0 0 1 380 136Z" fill="url(#scan)"/><path d="M265 136L380 136" stroke="#75dfff" strokeWidth="2"/></g>
    <g fontSize="16" fill="#b5ccef"><text x="20" y="263">10 devices</text><text x="384" y="263" fill="#ffb076">1 for review</text></g>
  </svg>;
}
function Identity(){
  return <svg viewBox="0 0 530 278">
    <g className="guide">
      {[76,141,179,244,313,380,460].map(x=><path key={x} d={'M'+x+' 15v239'}/>)}
      {[48,93,173,218].map(y=><path key={y} d={'M32 '+y+'h466'}/>)}
      <circle cx="155" cy="133" r="85"/><circle cx="257" cy="133" r="85"/>
      <path d="M125 239L320 24M143 239L337 24"/>
    </g>
    <g transform="translate(66 48) scale(1.5) translate(-180 -195)">
      {letters.map((d,i)=><path d={d} pathLength="1" className="trace" fill={i?'#2073ff':'#f4f9ff'} stroke={i?'#6eefff':'#def5ff'} key={i}/>)}
    </g>
    {['#092653','#1366d7','#52caff','#ffffff'].map((c,i)=><rect key={c} x="403" y={48+i*45} width="53" height="35" rx="2" fill={c} stroke="#abc9e877" className="swatch" style={{animationDelay:i*.18+'s'}}/>)}
    <text x="70" y="257" letterSpacing="5" fill="#c7dafa">TEMAN CANGGIH</text>
  </svg>;
}
function Operations(){
  return <svg viewBox="0 0 530 278">
    <text x="26" y="42" fontSize="23" fill="#f0f6ff">Order tracking</text>
    <circle cx="416" cy="34" r="4" fill="#61ecd1" className="pulse"/>
    <text x="429" y="40" fontSize="16" fill="#61ecd1">Synced</text>
    {['Queued','In progress','Ready'].map((item,i)=><text key={i} x={100+i*149} y="89" fontSize="14" fill="#a9c5ed">{item}</text>)}
    {['#152','#153','#154'].map((id,i)=><g key={id} transform={'translate(0 '+(i*55+124)+')'}>
      <text x="26" y="6" fontSize="17" fill="#c4dbff">{id}</text>
      <path d="M123 0H425" stroke="#254262" strokeWidth="4"/>
      <path d="M123 0H425" stroke="#3d89ff" strokeWidth="4" pathLength="1" className="flowLine" style={{animationDelay:i*1.46+'s'}}/>
      {[123,274,425].map((x,j)=><g key={j} transform={'translate('+x+' 0)'}>
        <circle r="13" fill="#0a1e3c" stroke="#436092" strokeWidth="2"/>
        <g className="checkpoint" style={{animationDelay:i*1.46+j*1.5+'s'}}><circle r="14" fill={j===2?'#71ebd4':'#5eacff'}/><path d="M-6 0L-2 4L6 -4" stroke="#06142a" fill="none" strokeWidth="2"/></g>
      </g>)}
    </g>)}
  </svg>;
}
function Insights(){
  const values=[45,78,41,95,62,125,91,142,104,157,129,171];
  return <svg viewBox="0 0 530 278">
    <g className="guide">{[65,109,153,197,241].map(y=><path key={y} d={'M28 '+y+'h474'}/>)}</g>
    <text x="28" y="39" fontSize="21" fill="#ebf3ff">Monthly orders</text>
    <text x="380" y="38" fontSize="15" fill="#8ab6ff">12 months</text>
    {values.map((n,i)=><rect className="bar" key={i} style={{animationDelay:i*.085+'s'}} x={38+39*i} y={241-n} width="25" height={n} fill={i>=9?'#67cbff':'#2671ed'} rx="3"/>)}
    <path d="M50 177L128 149L206 151L284 113L362 112L479 55" pathLength="1" className="trend" strokeWidth="3" stroke="white" fill="none"/>
    <circle cx="479" cy="55" r="5" fill="white" className="pulse"/>
    {['Q1','Q2','Q3','Q4'].map((q,i)=><text key={q} x={48+i*117} y="265" fontSize="15" fill="#91b4eb">{q}</text>)}
  </svg>;
}
const scenes=[Editor,Network,Identity,Operations,Insights];
const icons=[CodeXml,Activity,PenTool,Workflow,ChartNoAxesCombined];

export function Notebook({index}){
  const Scene=scenes[index],Icon=icons[index];
  return <div className="notebook" aria-hidden="true">
    <div className="lid">
      <div className="screen">
        <div className="windowbar"><Mark className="windowMark"/><div><Icon/>{practices[index].file}</div><span><i/><i/><i/></span></div>
        <div className="workspace" key={index}><Scene/></div>
        <div className="boot"><Mark/></div>
      </div>
    </div>
    <div className="keyboard"><div/></div>
    <div className="base"/>
  </div>
}

