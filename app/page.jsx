'use client';

import {useEffect,useRef,useState} from 'react';
import { Menu, X, Plus, MessageCircle, ChevronsDown, Pause, Play, Layers, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import {practices,phases,people,whatsapp,instagram} from './content';
import {Processor,Display,Engine} from './Displays';
import {useJourney} from './useJourney';
import {stops} from './motion';
import gripper from './gripper.webp';
import skyline from './skyline.webp';
import aisle from './aisle.webp';
import team from './team.webp';

const two=n=>String(n).padStart(2,'0');
const menu=[['Expertise','expertise',1.48],['Process','approach',8.3],['About','about'],['Team','team']];
const ids=['expertise','branding','cyber','factory','business'];
const logo=<img src="/tc-symbol.svg" alt="Teman Canggih" width="72" height="46"/>;
function Talk({children='Let’s talk',project}){
  const href=project?whatsapp+'?text='+encodeURIComponent('Hi Teman Canggih, I’d like to discuss '+project+'.'):whatsapp;
  return <a href={href} target="_blank" rel="noopener noreferrer" className="talk">{children}<span><MessageCircle size={17} strokeWidth={2}/></span></a>;
}
function Header({mode,easy,toggle}){
  const [opened,open]=useState(false);
  useEffect(()=>{
    const close=e=>{if(e.key==='Escape')open(false)};
    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[]);
  return <header className={'topbar '+mode+(opened?' opened':'')}>
    <a className="logo" href="#top" data-step="0" onClick={()=>open(false)}>{logo}</a>
    <nav aria-label="Main navigation" id="navigation">
      {menu.map(([title,id,p])=><a key={id} href={'#'+id} data-step={p} onClick={()=>open(false)}>{title}</a>)}
      <button className="control" onClick={toggle} aria-label={easy?'Enable full motion':'Reduce motion'} title={easy?'Enable full motion':'Reduce motion'}>{easy?<Play size={15}/>:<Pause size={15}/>}<span>{easy?'Enable motion':'Reduce motion'}</span></button>
    </nav>
    <div className="actions"><Talk/><button className="hamburger" aria-controls="navigation" aria-expanded={opened} aria-label={opened?'Close menu':'Open menu'} onClick={()=>open(!opened)}>{opened?<X/>:<Menu/>}</button></div>
  </header>;
}
function Hero(){
  return <>
    <div className="sky" style={{backgroundImage:'url('+skyline.src+')'}}/>
    <div className="identity">
      <h1 className="name" aria-label="Teman Canggih">
        <svg className="first" viewBox="0 0 520 100" preserveAspectRatio="none" aria-hidden="true"><text x="-2" y="99" textLength="524" lengthAdjust="spacingAndGlyphs">TEMAN</text></svg>
        <svg className="second" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true"><text x="-1" y="99" textLength="603" lengthAdjust="spacingAndGlyphs">ANGGIH</text></svg>
        <span className="tag">Think Beyond. Build Better.</span>
      </h1>
      <div className="heroFoot">
        <p>Technology, design & strategy<br/>for businesses and organizations.</p>
        <a href="#expertise" data-step={stops[0]} className="scroll"><span>Scroll to explore</span><i><ChevronsDown size={19}/></i></a>
      </div>
    </div>
    <div className="name rig" aria-hidden="true">
      <div className="machine"><div className="piston"><div/><img src={gripper.src} alt="" fetchPriority="high" draggable="false"/></div></div>
      <div className="payload"><Processor/></div>
    </div>
  </>;
}
function Backup(){
  return <div className="backup" aria-hidden="true">
    {[20.26,37.1,80.53].map(x=><i key={x} style={{'--hub':x+'%'}}/>)}
  </div>;
}
function Services({index,select}){
  return <section className="services" aria-label="Expertise">
    <div className="serviceNav">
      <div className="eyebrow"><b>{two(index+1)}</b> / 05 <span>Expertise</span></div>
      <div className="picker" aria-label="Select expertise">
        {practices.map((s,i)=><a key={i} className={index===i?'chosen':''} aria-current={index===i?'step':undefined} href={'#'+ids[i]} aria-label={s.title} data-step={stops[i]}><span>{s.code}</span></a>)}
      </div>
    </div>
    <div className="strip">
      {practices.map((s,i)=><article key={i} className="practice">
        <div className="practiceTitle"><div className="eyebrow">{s.area}</div>
          <h2>{s.title.split(' ')[0]}<br/>{s.title.split(' ')[1]}</h2>
        </div>
        <Display index={i}/>
        <div className="serviceCopy"><p>{s.body}</p><button onClick={()=>select(i*3)} className="textButton">Explore service <Plus size={18}/></button></div>
      </article>)}
    </div>
    <div className="crawl" aria-hidden="true">{[...practices,...practices,...practices].map((s,i)=><span key={i}>{s.title}<i/></span>)}</div>
  </section>;
}
function Assembly({phase,select}){
  const [slot,focus]=useState(0);
  const active=practices[Math.floor(slot/3)];
  return <>
    <div className="hall" style={{backgroundImage:'url('+aisle.src+')'}}/>
    <div className="rack" aria-label="Explore the fifteen service modules">
      {Array.from({length:15},(_,i)=>{const s=practices[Math.floor(i/3)];return <button className={'rackrow'+(slot===i?' hot':'')} key={i} onPointerEnter={()=>focus(i)} onFocus={()=>focus(i)} onClick={()=>select(i)} aria-label={s.title+' — '+s.items[i%3][0]}><span>{two(i+1)}</span></button>})}
    </div>
    <div className="process">
      <div className="processText"><div className="eyebrow">How we work</div><h2>{phases[phase][0]}</h2><p>{phases[phase][1]}</p></div>
      <div className="meter"><div className="eyebrow">Assembly</div><b className="completion">000</b><em>%</em><div className="rail"><div className="loadbar"/></div>
        <ol>{phases.map(([name],i)=><li className={i<=phase?'lit':''} key={name}>{i<phase?<Check size={14}/>:two(i+1)} <span>{name}</span></li>)}</ol>
      </div>
    </div>
    <div className="finish">
      <div className="finishTitle"><div className="eyebrow">Inside TC</div><h2>Pick a<br/> module.</h2><p>Select a server to explore a service.</p></div>
      <div className="detail"><div className="eyebrow">{active.title} / {two(slot+1)}</div>
        <h3>{active.items[slot%3][0]}</h3><button className="textButton" onClick={()=>select(slot)}>Open module <Plus size={19}/></button></div>
    </div>
  </>;
}
function Journey({easy,select,setMode}){
  const root=useRef(null);
  const [index,setIndex]=useState(0),[phase,setPhase]=useState(0);
  useJourney(root,setIndex,setPhase,setMode,easy);
  return <div ref={root} className="journey" id="top">
    <div className="stage">
      <Hero/>
      <div className="road"/><div className="shadow"/>
      <Assembly phase={phase} select={select}/>
      <div className="world"><canvas aria-hidden="true"/><Backup/></div>
      <Services index={index} select={select}/>
      <div className="shade"/>
      <div className="progress"/>
    </div>
  </div>;
}
function Studio({select}){
  return <>
    <Engine/>
    <section className="about" aria-label="Our philosophy and services">
      <div className="philosophy" id="philosophy">
        <div id="signature" className="symbol">{logo}</div>
        <div><h3>Human by nature.</h3><p>The rounded T reflects how we start a project. We listen to the people who will use the solution every day.</p></div>
        <div><h3>Precise by design.</h3><p>The sharp C reflects how we build. We test our assumptions, work through the details and improve with feedback.</p></div>
      </div>
      <div className="directory" aria-label="All services">
        {practices.map((s,i)=><button key={i} onClick={()=>select(3*i)}><span>{s.title}</span><small>{s.area}</small><Plus/></button>)}
      </div>
      <div className="steps"><h3>How we work</h3>{phases.map(([name,desc],i)=><details key={name}><summary>{two(i+1)} &nbsp; {name}<Plus size={18}/></summary><p>{desc}</p></details>)}</div>
    </section>
    <section id="team" className="team">
      <div className="portrait"><img src={team.src} alt="The Teman Canggih team gathered around a laptop" loading="lazy" width="1080" height="960"/></div>
      <div><div className="eyebrow">Our team</div><h2>People behind<br/>the thinking.</h2>
        <div className="people">{people.map(([name,role])=><div key={name}><strong>{name}</strong><span>{role}</span></div>)}</div>
        <p className="members">7–10 active members</p>
      </div>
    </section>
    <footer id="contact">
      <div className="eyebrow">Projects, consultation & collaboration</div>
      <h2>Let’s talk.</h2><Talk>Start a conversation</Talk>
      <div className="footerbar">
        <a href="#top" data-step="0" className="logo">{logo}</a>
        <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href="#top" data-step="0">Back to top</a>
      </div>
      <small>© 2026 Teman Canggih. All rights reserved.</small>
    </footer>
  </>;
}
function ServiceView({slot,select,close}){
  const ref=useRef(null);
  const index=Math.floor(slot/3);
  const service=practices[index], item=service.items[slot%3];
  useEffect(()=>{
    const node=ref.current;
    node.showModal();document.body.classList.add('modalOpen');
    return ()=>{document.body.classList.remove('modalOpen');node.close()};
  },[]);
  return <dialog className="viewer" ref={ref} onCancel={close} aria-labelledby="detail-title">
    <div className="viewerTop"><div className="eyebrow"><Layers size={18}/> {service.title}</div>
      <button className="round" aria-label="Close details" onClick={close}><X/></button></div>
    <div className="viewerMain">
      <div className="demo" key={slot}><Display index={index}/></div>
      <div className="notes"><div className="eyebrow">Module {two(slot+1)} / 15</div>
        <h2 id="detail-title">{item[0]}</h2><p>{item[1]}</p>
        <div className="items">{service.items.map(([name],i)=><button key={i} aria-pressed={i===slot%3} onClick={()=>select(index*3+i)}>{name}</button>)}</div>
        <Talk project={item[0]}>Discuss a project</Talk>
      </div>
    </div>
    <div className="viewerFoot">
      <button onClick={()=>select((slot+14)%15)}><ChevronLeft/> Previous</button>
      <button onClick={()=>select((slot+1)%15)}>Next module <ChevronRight/></button>
    </div>
  </dialog>;
}
export default function Home(){
  const [slot,select]=useState(null),[mode,setMode]=useState('light'),[easy,toggle]=useState(false);
  useEffect(()=>{toggle(window.matchMedia('(prefers-reduced-motion: reduce)').matches)},[]);
  return <div className={easy?'site reduced':'site'}>
    <a className="skip" href="#about">Skip animation</a>
    <Header mode={mode} easy={easy} toggle={()=>toggle(!easy)}/>
    <main>
      <Journey easy={easy} select={select} setMode={setMode}/>
      <Studio select={select}/>
    </main>
    {slot!==null&&<ServiceView slot={slot} select={select} close={()=>select(null)}/>}
    <div className="opening" aria-hidden="true">{Array.from({length:8},(_,i)=><i key={i} style={{'--i':i}}/>)}<div>{logo}</div></div>
  </div>;
}
