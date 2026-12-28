import {useEffect} from 'react';
import {clamp,ease,end,indexAt,departure,stop,interval} from './motion';
import frames from './tc-turn.webp';

// Camera poses at each service stop, in degrees. The rig turns around the
// center of the keyboard and the display pivots around its own hinge.
const poses=[[-23,15],[24,18],[-18,14],[26,17],[-22,16]];
function poseAt(p){
  const from=Math.min(poses.length-2, Math.max(0,Math.floor((p-stop(0))/interval)));
  const t=ease(stop(from),stop(from+1),p);
  return poses[from].map((value,i)=>value+(poses[from+1][i]-value)*t);
}

// Bring the camera into hinge coordinates by undoing the chassis transform.
// Units match notebook.css (cqw). A viewer between the two planes sees only
// the metal edge. Explicit culling keeps animated screen layers off the back.
function lidFace(yaw,pitch,roll,rise,hinge){
  const rad=Math.PI/180;
  const y=yaw*rad, x=pitch*rad, z=roll*rad, a=hinge*rad;
  const perspective=260;
  const height=rise*Math.cos(z);
  const cameraY=.55-height*Math.cos(x)-perspective*Math.sin(x);
  const cameraZ=30-rise*Math.sin(z)*Math.sin(y)
    +(perspective*Math.cos(x)-height*Math.sin(x))*Math.cos(y);
  const depth=cameraZ*Math.cos(a)-cameraY*Math.sin(a);
  return depth>0?'front':depth< -1.55?'back':'edge';
}

export function useJourney(root, setIndex, reduced){
  useEffect(()=>{
    if(reduced===null)return;
    const host=root.current;
    const get=s=>host.querySelector(s);
    const stage=get('.stage'), hero=get('.hero'), story=get('.expertise');
    const emblem=get('.emblem'), laptop=get('.computer'), screen=get('.lid');
    const machine=get('.machine'), glass=get('.glass');
    const turn=get('.turn'), boot=get('.boot'), full=get('.still'), canvas=get('canvas');
    const about=document.querySelector('#about'), mast=document.querySelector('header');
    const trail=document.querySelector('.progress');
    let w=0,h=0,range=1,small=false,raf=0,oldIndex=-1,shown=false,visible=true,dead=false;
    let flow,px=0,py=0,targetX=0,targetY=0,p=0,lastPaint=-1000;
    let retreat=0,releaseTimer=0;
    let yaw=0,pitch=0,open=0;
    // Keep the still logo visible until the full rotation is available.
    let framesReady=false;
    if(!reduced){
      const sprite=new Image();
      sprite.fetchPriority='low';
      sprite.src=frames.src;
      sprite.decode().then(()=>{
        if(dead)return;
        turn.style.backgroundImage='url("'+frames.src+'")';
        framesReady=true;
        position();
      }).catch(()=>{ /* The static mark also works during the transition. */ });
    }
    function aim(t){
      // Keep the edge-on crossover stable even when the user pauses there.
      const drift=reduced?0:ease(.48,1,open);
      const turn=yaw+drift*(Math.sin(.82*t)*2.4+px*9);
      const elevation=pitch+drift*(py*4+Math.cos(.7*t)*.72);
      const rise=3+19*open, roll=turn*.052, hinge=-89+100*open;
      const face=open===1?'front':lidFace(turn,elevation,roll,rise,hinge);
      if(screen.dataset.face!==face)screen.dataset.face=face;
      machine.style.transform='translateY('+rise+'cqw) rotateZ('+roll+'deg) rotateX('+(-elevation)+'deg) rotateY('+turn+'deg) translateZ(-30cqw)';
      screen.style.transform='rotateX('+hinge+'deg)';
      glass.style.transform='translateX('+(turn*1.14)+'%)';
    }
    function setRetreat(value){
      if(retreat===value)return;
      retreat=value;
      story.style.setProperty('--retreat',value.toFixed(3));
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
      open=ease(.42,1,progress);
      const [azimuth,elevation]=poseAt(progress);
      const orbit=ease(.33,1.12,progress);
      yaw=-44*(1-orbit)+azimuth*orbit;
      pitch=32*(1-orbit)+elevation*orbit;
      if(progress>.30)aim(performance.now()*.001);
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
      }
      if(oldIndex!==active){
        oldIndex=active;setIndex(active);
      }
      if(shown!==(progress>.49)||hero.inert===story.inert){
        shown=progress>.49;
        hero.inert=shown;story.inert=!shown;
        host.classList.toggle('running',shown);
      }
      if(progress>1.1&&previous>1.1)return;
      const frame=framesReady?Math.round(ease(.02,.78,progress)*29):0;
      turn.style.backgroundPosition=(frame%6*20)+'% '+(Math.floor(frame/6)*25)+'%';
      full.style.opacity=frame===0?1:0;
      turn.style.visibility=frame===0?'hidden':'visible';
      const process=ease(.15,.8,progress);
      emblem.style.transform='translate3d(0,'+(process*6)+'%,0) scale('+(1-process*.55)+')';
      emblem.style.opacity=1-ease(.27,.43,progress);
      laptop.style.opacity=ease(.32,.46,progress);
      laptop.style.transform='scale('+(.71+.29*ease(.46,1.1,progress))+')';
      boot.style.opacity=1-ease(.71,1,progress);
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
        if(p<.64)emblem.style.translate=px*19+'px '+py*14+'px';
        if(p>.33)aim(now*.001);
        lastPaint=now;
      }
      raf=requestAnimationFrame(animate);
    }
    function update(){
      if(!raf&&!reduced&&visible&&!document.hidden)raf=requestAnimationFrame(animate);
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
    resize();update();
    import('./transport').then(({dataStream})=>{
      if(dead)return;
      flow=dataStream(canvas);
      if(!flow)return;
      flow.resize(w,h,small);
      flow.draw(0,p,0,0);update();
    }).catch(()=>{canvas.style.visibility='hidden'});
    return ()=>{
      dead=true;sizes.disconnect();view.disconnect();
      clearTimeout(releaseTimer);setRetreat(0);
      cancelAnimationFrame(raf);cancelAnimationFrame(scrollFrame);
      window.removeEventListener('scroll',onScroll);window.removeEventListener('pointermove',pointer);
      document.removeEventListener('visibilitychange',update);
    };
  },[root,setIndex,reduced]);
}

