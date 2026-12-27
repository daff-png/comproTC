import {useEffect} from 'react';
import {clamp,ease,end,indexAt,departure} from './motion';

export function useJourney(root, setIndex, reduced){
  useEffect(()=>{
    const host=root.current;
    const get=s=>host.querySelector(s);
    const stage=get('.stage'), hero=get('.hero'), story=get('.expertise');
    const emblem=get('.emblem'), laptop=get('.computer'), screen=get('.lid');
    const notebook=get('.notebook');
    const turn=get('.turn'), boot=get('.boot'), full=get('.still'), canvas=get('canvas');
    const about=document.querySelector('#about'), mast=document.querySelector('header');
    const trail=document.querySelector('.progress');
    let w=0,h=0,range=1,small=false,raf=0,oldIndex=-1,shown=false,visible=true,dead=false;
    let flow,px=0,py=0,targetX=0,targetY=0,p=0,lastPaint=-1000;
    let retreat=0,releaseTimer=0,arrival;
    function setRetreat(value){
      if(retreat===value)return;
      retreat=value;
      // Limit inherited style changes to the two parts that move.
      for(const el of [story,laptop])el.style.setProperty('--retreat',value.toFixed(3));
    }
    function bringForward(){
      if(reduced||!notebook.animate)return;
      arrival?.cancel();
      // A separate transform keeps the laptop hinge on its original scroll track.
      arrival=notebook.animate([
        {transform:'perspective(1000px) translateZ(-84px) translateY(2%)',easing:'cubic-bezier(.17,.74,.28,1)'},
        {transform:'perspective(1000px) translateZ(16px) translateY(-.6%)',offset:.66,easing:'ease-in-out'},
        {transform:'perspective(1000px) translateZ(0) translateY(0)'}
      ],{duration:620});
    }
    function resize(){
      w=stage.clientWidth;h=stage.clientHeight;range=Math.max(1,host.offsetHeight-h);
      small=w<=800&&h>w;
      flow?.resize(w,h,small);
      position();
    }
    function position(){
      const y=Math.max(window.scrollY,0);
      const previous=p;
      p=clamp(y/range)*end;
      const progress=reduced?(p>.58?1:0):p;
      const intro=ease(.31,.98,progress);
      const active=indexAt(p);
      const aboutPos=about.getBoundingClientRect();
      mast.toggleAttribute('data-solid',y>h*.1);
      trail.style.transform='scaleX('+clamp(y/Math.max(1,document.documentElement.scrollHeight-h))+')';
      if(aboutPos.top<1.15*h&&aboutPos.bottom>0){
        const split=reduced?0:1-ease(.12,.89,1-aboutPos.top/h);
        about.style.setProperty('--split',split.toFixed(3));
      }
      // Run before the intro's early return so every service gets the same treatment.
      if(!reduced&&p!==previous){
        const amount=departure(p,active,Math.sign(p-previous));
        setRetreat(amount);
        clearTimeout(releaseTimer);
        // Never leave a title dimmed if scrolling stops just before a change.
        if(amount>0)releaseTimer=setTimeout(()=>setRetreat(0),150);
        if(oldIndex!==active||(p>=.89&&previous<.89))bringForward();
      }
      if(oldIndex!==active){
        oldIndex=active;setIndex(active);
      }
      if(shown!==(progress>.49)||hero.inert===story.inert){
        shown=progress>.49;
        hero.inert=shown;story.inert=!shown;
        host.classList.toggle('running',shown);
      }
      if(progress>1.06&&host.dataset.entered==='yes')return;
      host.dataset.entered=progress>1.06?'yes':'no';
      const frame=Math.round(ease(.02,.78,progress)*29);
      turn.style.backgroundPosition=(frame%6*20)+'% '+(Math.floor(frame/6)*25)+'%';
      full.style.opacity=frame===0?1:0;
      turn.style.visibility=frame===0?'hidden':'visible';
      const process=ease(.15,.8,progress);
      emblem.style.transform='translate3d(0,'+(process*6)+'%,0) scale('+(1-process*.55)+')';
      emblem.style.opacity=1-ease(.37,.63,progress);
      laptop.style.opacity=ease(.31,.59,progress);
      laptop.style.transform='translateY('+((1-intro)*14)+'%) scale('+(.86+.14*intro)+')';
      screen.style.transform='rotateX('+(-86*(1-intro))+'deg)';
      boot.style.opacity=1-ease(.72,1.03,progress);
      if(reduced)flow?.draw(0,0,0,0);
    }
    function pointer(e){
      if(e.pointerType!=='mouse'||reduced)return;
      targetX=e.clientX/w-.5;targetY=e.clientY/h-.5;
    }
    function animate(now){
      raf=0;
      if(!visible||document.hidden||dead||reduced)return;
      if(now-lastPaint>=(small?32:25)){
        px+=(targetX-px)*.1;py+=(targetY-py)*.1;
        flow?.draw(now*.001,p,px,py);
        emblem.style.translate=px*19+'px '+py*14+'px';
        lastPaint=now;
      }
      raf=requestAnimationFrame(animate);
    }
    function update(){
      if(!raf&&!reduced&&visible&&!document.hidden&&flow)raf=requestAnimationFrame(animate);
    }
    function onScroll(){
      if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;position()});
    }
    let scrollFrame=0;
    const sizes=new ResizeObserver(resize);
    sizes.observe(stage);sizes.observe(host);sizes.observe(document.body);
    const view=new IntersectionObserver(([event])=>{
      visible=event.isIntersecting;
      host.classList.toggle('offscreen',!visible);
      update();
    });
    view.observe(stage);
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('pointermove',pointer,{passive:true});
    document.addEventListener('visibilitychange',update);
    resize();
    import('./transport').then(({dataStream})=>{
      if(dead)return;
      flow=dataStream(canvas);
      if(!flow)return;
      flow.resize(w,h,small);
      flow.draw(0,p,0,0);update();
    }).catch(()=>{canvas.style.visibility='hidden'});
    return ()=>{
      dead=true;sizes.disconnect();view.disconnect();
      clearTimeout(releaseTimer);arrival?.cancel();setRetreat(0);
      cancelAnimationFrame(raf);cancelAnimationFrame(scrollFrame);
      window.removeEventListener('scroll',onScroll);window.removeEventListener('pointermove',pointer);
      document.removeEventListener('visibilitychange',update);
    };
  },[root,setIndex,reduced]);
}

