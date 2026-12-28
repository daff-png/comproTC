'use client';

import {useEffect,useRef,useState} from 'react';
import {ArrowDown,ArrowUp,ArrowUpRight,ArrowRight,ArrowLeft,Menu,X,Pause,Play} from 'lucide-react';
import {Notebook,Mark} from './Displays';
import {practices,people,whatsapp,instagram} from './content';
import {useJourney} from './useJourney';
import {stop,end} from './motion';
import still from './tc-emblem.webp';
import team from './team.webp';

const links=[['Services','expertise'],['About','about'],['Team','team']];
const pad=n=>String(n).padStart(2,'0');
function Wordmark(){
  return <><Mark className="logo"/><span>Teman<br/>Canggih</span></>;
}

// A preloaded image can fail before React attaches its error handler.
function checkEmblem(img){
  if(img?.complete)img.hidden=!img.naturalWidth;
}

function Header(){
  const [open,set]=useState(false);
  useEffect(()=>{
    const close=e=>{if(e.key==='Escape')set(false)};
    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[]);
  return <header className={open?'opened':''}>
    <div className="barInner">
      <a href="#top" className="wordmark" aria-label="Teman Canggih home" onClick={()=>set(false)}><Wordmark/></a>
      <nav id="navigation" aria-label="Main navigation">
        {links.map(([label,id])=><a href={'#'+id} key={label} onClick={()=>set(false)}>{label}<ArrowUpRight/></a>)}
      </nav>
      <div className="actions">
        <a className="talk" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={()=>set(false)}>Let’s talk <ArrowUpRight/></a>
        <button aria-expanded={open} aria-controls="navigation" className="toggle" onClick={()=>set(!open)} aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button>
      </div>
    </div>
    <div className="progress"/>
  </header>
}
function Story({reduced,toggle}){
  const root=useRef(null);
  const [index,setIndex]=useState(0);
  useJourney(root,setIndex,reduced);
  const practice=practices[index];
  const next=practices[(index+1)%practices.length];
  const prev=practices[(index+practices.length-1)%practices.length];
  return <section id="top" className="story" ref={root} style={{'--length':end}}>
    {practices.map((service,i)=><div key={service.id} className="anchor" id={service.id} style={{'--fraction':stop(i)/end,'--order':i}}/>)}
    <div className="stage">
      <div className="aura" aria-hidden="true"/>
      <canvas aria-hidden="true"/>
      <div className="stageInner">
        <div className="art" aria-hidden="true">
          <div className="emblem"><div className="orbit">
            <div className="turn"/>
            <div className="still">
              <img alt="" src={still.src} width="1350" height="990" fetchPriority="high" draggable="false"
                ref={checkEmblem} onError={event=>checkEmblem(event.currentTarget)}/>
              <Mark className="fallbackMark"/>
            </div>
          </div></div>
          <div className="computer"><Notebook index={index}/></div>
        </div>
        <div className="hero">
          <div className="eyebrow"><span className="slashes" aria-hidden="true"/>IT Consulting &amp; Software Development</div>
          <h1>Teman <br/><em>Canggih.</em></h1>
          <p>We build web and mobile apps, connect your systems and help protect your data.</p>
          <a className="primary" href="#expertise">Explore services <ArrowDown/></a>
        </div>
        <div className="expertise" role="region" aria-label="Services">
          <div className="pager">
            <div className="eyebrow"><span className="slashes" aria-hidden="true"/>Service scope <span className="number"><b key={practice.id}>{pad(index+1)}</b> <span>/ {pad(practices.length)}</span></span></div>
            <div className="arrows">
              <a href={'#'+prev.id} aria-label={'Previous service, '+prev.title}><ArrowLeft/></a>
              <a href={'#'+next.id} aria-label={'Next service, '+next.title}><ArrowRight/></a>
            </div>
          </div>
          <div className="serviceFocus" aria-live="polite" aria-atomic="true">
            {practices.map((service,position)=>{
              const [first,second]=service.title.split(' ');
              return <div className="description" key={service.id} hidden={position!==index} style={{'--order':position}}>
                <h2><mark>{first}</mark> <br/>{second}</h2>
                <ul className="scope" aria-label={service.title+' scope'}>
                  {service.scope.map(([Icon,item],i)=>(
                    <li key={item} style={{'--order':i}}><Icon aria-hidden="true"/>{item}</li>
                  ))}
                </ul>
              </div>;
            })}
          </div>
          <a className="serviceLink" href={whatsapp+'?text='+encodeURIComponent('Hi Teman Canggih, I’d like to discuss '+practice.title+'.')} target="_blank" rel="noopener noreferrer">Discuss this service <ArrowUpRight/></a>
        </div>
        <div className="heroBottom">
          <a className="hint" href="#expertise"><ArrowDown/> Scroll to explore</a>
          <button className="motion" onClick={toggle} aria-label={reduced?'Enable motion':'Reduce motion'} title={reduced?'Enable motion':'Reduce motion'}>{reduced?<Play/>:<Pause/>}</button>
        </div>
        <nav className="tabs" aria-label="Choose a service" style={{'--selected':index,'--count':practices.length}}>
          {practices.map(({id,title,label},i)=><a key={id} aria-label={title} aria-current={index===i?'step':undefined} href={'#'+id}><span>{pad(i+1)}</span><strong>{label}</strong></a>)}
        </nav>
      </div>
    </div>
  </section>
}
function Studio(){
  return <>
    <section className="about" id="about">
      <div className="wrap">
        <div className="eyebrow"><span className="slashes" aria-hidden="true"/>About Teman Canggih</div>
        <div className="meaning" id="signature">
          <div>
            <h2>Think Beyond. <br/><em>Build Better.</em></h2>
            <p>Teman Canggih (TC) is an IT consulting and software development team. We sit down with the people who use your systems, trace where work slows down and test solutions with them.</p>
          </div>
          <div className="blueprint" aria-hidden="true">
            <svg viewBox="0 0 400 272" className="geometry">
              <circle cx="134" cy="136" r="92"/><circle cx="252" cy="136" r="92"/>
              <path d="M0 44H400M0 94H400M0 177H400M0 228H400M49 0V272M350 0V272M129 272L205 0M78 260L314 3M145 260L379 3"/>
            </svg>
            <Mark className="blueMark"/>
          </div>
        </div>
        <div className="process" id="approach">
          <div>
            <h3>Launching a digital product?</h3>
            <p>We use <a href="#business">business analysis</a> to decide which features to build first.
              Our <a href="#branding">branding team</a> designs the identity and interface, then our <a href="#expertise">developers</a> build the app and connect it to your existing tools through APIs.</p>
          </div>
          <div>
            <h3>Tracking orders by hand?</h3>
            <p>Our <a href="#factory">factory consultants</a> follow an order from the sales desk to the production floor and identify where updates get lost.
              A <a href="#cyber">security review</a> checks who can view or change those records.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="team" id="team">
      <div className="wrap">
        <div className="portrait"><img src={team.src} alt="The Teman Canggih team working together" width="1080" height="960" loading="lazy"/></div>
        <div className="teamCopy">
          <div className="eyebrow"><span className="slashes" aria-hidden="true"/>Our team</div>
          <h2>Meet Teman <br/>Canggih<em>.</em></h2>
          {people.map(([name,role])=><div key={name} className="person"><strong>{name}</strong><span>{role}</span></div>)}
          <p className="memberCount">7–10 active members</p>
        </div>
      </div>
    </section>
    <footer id="contact">
      <div className="wrap">
        <div className="contact"><div><h2>Let’s talk<em>.</em></h2>
          <a className="primary" href={whatsapp} target="_blank" rel="noopener noreferrer">Start a project <ArrowUpRight/></a></div>
          <Mark className="stamp"/>
        </div>
        <div className="endbar">
          <a href="#top" className="wordmark" aria-label="Teman Canggih"><Wordmark/></a>
          <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight/></a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight/></a>
          <a href="#top">Back to top <ArrowUp/></a>
        </div>
        <small>© 2026 Teman Canggih. All rights reserved.</small>
      </div>
    </footer>
  </>
}

export default function Home(){
  const [reduce,setReduce]=useState(null);
  useEffect(()=>{setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches)},[]);
  return <div className={reduce?'site reduced':'site'}>
    <a href="#about" className="skip">Skip animation</a>
    <Header/>
    <main><Story reduced={reduce} toggle={()=>setReduce(!reduce)}/><Studio/></main>
    <div className="intro" aria-hidden="true">
      {Array.from({length:7},(_,i)=><i key={i} style={{'--i':i}}/>)}
      <Mark className="introLogo"/>
    </div>
  </div>;
}

