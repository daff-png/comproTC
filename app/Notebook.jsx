import {memo} from 'react';
import './notebook.css';

// All three axes use the width of the computer as their unit. The origin is
// the center of the hinge, with the front edge 61 units toward the viewer.
const rows = [
  ['esc:1.55','F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12','◉:1.12'],
  ['~','1','2','3','4','5','6','7','8','9','0','-','=','delete:1.62'],
  ['tab:1.42','Q','W','E','R','T','Y','U','I','O','P','[',']','|:1.2'],
  ['caps:1.75','A','S','D','F','G','H','J','K','L',';',"'",'enter:1.87'],
  ['shift:2.2','Z','X','C','V','B','N','M',',','.','/','shift:2.42'],
  ['fn','ctrl','alt','cmd:1.32',' :5.98','cmd:1.32','←','↑','↓','→'],
];
function KeyRow({row,index}){
  const keys=row.map(key=>key.split(':'));
  const unit=836/keys.reduce((sum,[,size])=>sum+Number(size||1),0);
  const top=index===0?0:38+(index-1)*54;
  const height=index===0?33:49;
  let x=0;
  return <g transform={'translate(82 '+(top+72)+')'}>
    {keys.map(([label,size],i)=>{
      const left=x,span=unit*Number(size||1);
      x+=span;
      return <g key={i} transform={'translate('+left+' 0)'}>
        <rect x="2.5" y="2" width={span-5} height={height+2} rx="7" fill="#03060e"/>
        <rect x="3.5" y="-2" width={span-7} height={height} rx="6" fill="url(#keyFinish)" stroke="#758caa" strokeWidth="1.6"/>
        <text x={span/2} y={height/2+4} textAnchor="middle" fill="#e0ecff" fontSize={label.length===1?17:13}>{label}</text>
      </g>;
    })}
  </g>;
}

// A shared SVG surface keeps the legends sharp without a GPU layer per key.
const Keyboard=memo(function Keyboard(){
  return <svg viewBox="0 0 1000 610" className="keybed">
    <defs>
      <linearGradient id="keyFinish" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#374353"/><stop offset="1" stopColor="#101624"/>
      </linearGradient>
      <linearGradient id="padFinish" x1="0" y1="0" x2=".9" y2=".4">
        <stop stopColor="#a3b4c8"/><stop offset="1" stopColor="#718498"/>
      </linearGradient>
      <pattern id="speakerMesh" width="7" height="7" patternUnits="userSpaceOnUse">
        <circle r="1.95" cx="3.5" cy="3.5" fill="#263442"/>
      </pattern>
    </defs>
    <rect x="74" y="58" width="852" height="333" rx="18" fill="#c4d5f7"/>
    <rect x="74" y="54" width="852" height="333" rx="18" fill="#0a1120" stroke="#445266" strokeWidth="5"/>
    {[18,948].map(x=><rect key={x} x={x} y="71" width="34" height="304" rx="6" fill="url(#speakerMesh)"/>)}
    {rows.map((row,i)=><KeyRow row={row} index={i} key={i}/>)}
    <rect x="322" y="410" width="356" height="174" rx="12" stroke="#c6dbf3" strokeWidth="2.5" fill="none"/>
    <rect x="322" y="407" width="356" height="174" rx="12" stroke="#39485d" strokeWidth="3" fill="url(#padFinish)"/>
    <g fill="#425066" fontFamily="monospace" fontSize="12" letterSpacing="3">
      <text x="829" y="552">TEMAN CANGGIH</text>
    </g>
  </svg>;
});

const Chassis=memo(function Chassis(){
  return <>
    <div className="deckShade"/>
    <div className="deck">
      <div className="hinge"/>
      <Keyboard/>
    </div>
    <div className="barrel"/>
    <div className="nose"><span/></div>
    <div className="edge edgeLeft"><i/><i/><i/></div>
    <div className="edge edgeRight"><i/><i/></div>
  </>;
});

export default function NotebookShell({children,logo}){
  return <div className="notebook" aria-hidden="true">
    <div className="camera">
      <div className="machine">
        <Chassis/>
        <div className="lid">
          <div className="shellBack">{logo}</div>
          <div className="rim rimLeft"/><div className="rim rimRight"/><div className="rim rimTop"/>
          <div className="bezel">
            <div className="webcam"/>
            {children}
            <div className="chin">{logo}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
}
