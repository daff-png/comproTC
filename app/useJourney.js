import {useEffect} from 'react';
import {clamp,ease,mix,span,last,frame,stops} from './motion';

export function useJourney(root, setIndex, setPhase, setMode, easy){
  useEffect(()=>{
    const host=root.current,by=selector=>host.querySelector(selector);
    const stage=by('.stage'),road=by('.road'),canvas=by('canvas'),world=by('.world');
    const intro=by('.identity'),word=by('.rig'),mark=by('.payload'),crane=by('.machine');
    const sky=by('.sky'),hall=by('.hall'),rack=by('.rack'),shade=by('.shade');
    const services=by('.services'),strip=by('.strip'),crawl=by('.crawl'),shadow=by('.shadow');
    const process=by('.process'),finish=by('.finish'),number=by('.completion'),badge=by('.loadbar');
    const cards=[...host.querySelectorAll('.practice')];
    const fallback=by('.backup');
    const engine=document.getElementById('about'),stack=engine.querySelector('.stack');
    const team=document.getElementById('team');
    let engineStep=-1;
    const rackRows=[...host.querySelectorAll('.rackrow')];
    let w,h,step=0,raf=0,rect,pointerX=0,pointerY=0,prev=-1,three=null,disposed=false;
    const measure=()=>{
      w=stage.offsetWidth;h=stage.offsetHeight;
      host.style.setProperty('--screen',w+'px');
      step=Math.max(1,(host.offsetHeight-h)/last);
      rect={x:word.offsetLeft+mark.offsetLeft+mark.offsetWidth/2,y:word.offsetTop-word.offsetHeight/2+mark.offsetTop+mark.offsetHeight/2,size:mark.offsetWidth};
      prev=-1;request();
    };
    const move=e=>{
      if(e.pointerType==='mouse'&&scrollY<h&&!easy){
        pointerX=(e.clientX/w-.5)*14;pointerY=(e.clientY/h-.5)*7;request();
      }
    };
    const transform=(el,x,y,scale=1,rotation=0)=>{
      el.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+rotation+'deg) scale('+scale+')';
    };
    const show=(el,alpha)=>{
      el.style.opacity=alpha;
      el.style.visibility=alpha<.002?'hidden':'visible';
    };
    let oldActive=-1,oldPhase=-1,oldMode='',direction=1,previousY=window.scrollY;
    function draw(){
      raf=0;if(!w||!h)return;
      const sy=window.scrollY;
      if(sy!==previousY)direction=Math.sign(sy-previousY);
      previousY=sy;
      let p=clamp(sy/(step*last))*last;
      if(easy){
        if(p<.68)p=0;
        else if(p<6.6)p=stops[Math.max(0,Math.min(4,Math.round((p-stops[0])/1.1)))];
        else p=p<9.6?mix(8.17,10.07,span(6.6,9.6,p)):last;
      }
      const engineEnd=engine.offsetTop+engine.offsetHeight;
      const mode=sy>=team.offsetTop-h*.09?'dark solid':sy>=engineEnd-h*.09?'light solid':p>=7.72?'dark':p<.42?'hero':'light';
      // Follow the viewport through the five physical layers of the processor.
      if(sy>engine.offsetTop-h&&sy<engineEnd){
        const t=easy?.57:span(engine.offsetTop-h*.89,engineEnd-h*.18,sy);
        if(t!==engineStep){
          engineStep=t;
          const expand=ease(.07,.51,t)*(1-ease(.69,1,t));
          stack.style.setProperty('--depth',String(.038+expand*.216));
          stack.style.transform='rotateX('+(48+expand*11)+'deg) rotateZ('+(-62+t*74)+'deg)';
        }
      }
      if(mode!==oldMode){oldMode=mode;setMode(mode)}
      if(p===prev&&p>1.3)return;
      prev=p;
      const f=frame(p,w,h);
      const {track,ground,pixels,mobile,turn,enter,open,build,rackH,rackY,load}=f;
      const introOut=ease(.02,.55,p),drop=ease(.38,1.15,p),lift=ease(.02,.34,p);
      const deploy=ease(1.1,1.3,p),raised=ease(1.19,1.62,p);
      const active=Math.round(track);
      if(active!==oldActive){
        setIndex(active);oldActive=active;
        cards.forEach((el,i)=>{el.inert=i!==active;el.classList.toggle('playing',i===active)});
      }
      const phase=Math.min(5,Math.floor(build*6));
      if(phase!==oldPhase){setPhase(phase);oldPhase=phase}
      show(intro,1-introOut);
      transform(intro,0,-introOut*h*.16,1+introOut*.04);
      sky.style.backgroundPosition=(50-track*9)+'% bottom';
      show(sky,1-ease(7.72,8,p));
      sky.style.transform='translate3d('+(-pointerX*.05)+'%,'+(-load*(mobile?45:48)-pointerY*.07)+'%,0) scale('+(1+turn*.14+track*.068)+')';
      const height=rect.size;
      const payloadScale=mix(1,1.55*pixels/height,drop);
      const truckX=pixels*(1.7*(1-ease(.57,1.29,p))-1.04);
      const dx=mix(pointerX*(1-lift),w/2+truckX-rect.x,drop);
      const dy=mix(-lift*h*.17+pointerY*(1-lift),ground-2.2*pixels-rect.y,drop);
      const rotation=(1-drop)*(pointerX*.13+Math.sin(p*10)*3);
      transform(mark,dx,dy,payloadScale*(1-deploy*.09),rotation);
      transform(crane,dx,dy-h*.85*raised,payloadScale,rotation*.3);
      show(mark,1-deploy);show(crane,1-raised);
      const visible=ease(.4,.87,p)*(1-ease(7.88,8.04,p));
      show(road,visible*(1-turn));
      transform(road,-track*w,ground);
      shadow.style.width=pixels*6.75+'px';
      shadow.style.top=ground+'px';
      show(shadow,visible*(1-turn)*.7);
      transform(shadow,pixels*1.7*(1-ease(.57,1.29,p)),0);
      show(services,ease(.2,.63,p)*(1-ease(6.15,6.72,p)));
      transform(services,0,ground+turn*h*.54);
      transform(strip,-track*w,0);
      transform(crawl,-track*w*.75,0);
      services.inert=p<.63||p>6.47;
      host.classList.toggle('onRoad',p>.5&&p<6.6);
      const assembly=ease(8.03,8.32,p);
      show(hall,ease(7.93,8.19,p));
      transform(hall,0,0,1.15-build*.15);
      show(world,p<8.03?visible:assembly);
      show(shade,ease(7.72,8,p)*(1-ease(8,8.26,p)));
      if(p>.3&&three){
        try{ three.draw(f); }catch(err){console.warn('TC / 3D context',err.message);lose()}
      }
      if(!three){
        show(fallback,visible);
        // An offline render of the same meshes preserves the camera path without WebGL.
        const px=mix(pixels,Math.min(.27*h,.32*w),turn);
        const origin=mix(ground-1.65*pixels,h*.5,turn);
        const magnify=1/(1-.91*enter);
        const frameNo=Math.round(turn*30)+Math.round(open*15);
        fallback.style.width=7.6*px+'px';
        fallback.style.top=(origin+(turn*.56-1.9)*px)+'px';
        fallback.style.transformOrigin='50% '+(50-turn*14.74)+'%';
        fallback.style.backgroundPosition=(frameNo%6*20)+'% '+(Math.floor(frameNo/6)*100/7)+'%';
        transform(fallback,truckX+1.04*pixels,0,magnify);
        fallback.style.setProperty('--wheels',turn===0?1:0);
        fallback.style.setProperty('--angle',((track*w/pixels+1.7-truckX/pixels-1.04)/.545)+'rad');
        rackRows.forEach((el,i)=>{
          const a=ease((14-i)/17,(17-i)/17,build);
          el.style.setProperty('--assembled',a);
          transform(el,(i%2?1:-1)*(1-a)*w*.42,-(1-a)*h*.12);
        });
      }
      rack.style.height=rackH+'px';rack.style.width=rackH*.66667+'px';rack.style.top=rackY-rackH/2+'px';
      const done=ease(9.99,10.3,p);
      rack.inert=done<.85;
      rack.classList.toggle('ready',done>.85);
      show(rack,assembly);show(process,assembly*(1-done));show(finish,done);
      finish.inert=done<.85;
      const value=String(Math.round(build*100)).padStart(3,'0');
      if(number.textContent!==value)number.textContent=value;
      badge.style.transform='scaleX('+build+')';
      host.style.setProperty('--progress',p/last);
    }
    function request(){if(!raf)raf=requestAnimationFrame(draw)}
    const handleJump=e=>{
      const link=e.target.closest('a[data-step]');
      if(!link||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      const target=Number(link.dataset.step);
      const url=link.getAttribute('href');
      if(url&&location.hash!==url)history.pushState(null,'',url);
      window.scrollTo({top:target*step,behavior:easy||Math.abs(target*step-scrollY)>h*2?'instant':'smooth'});
    };
    const hashJump=()=>{
      const anchor=[...document.querySelectorAll('a[data-step]')].find(el=>el.hash===location.hash);
      if(anchor&&location.hash)window.scrollTo({top:Number(anchor.dataset.step)*step,behavior:'instant'});
    };
    // If a swipe ends between two panels, complete it in the direction of travel.
    const settle=()=>{
      if(easy||document.body.classList.contains('modalOpen'))return;
      const position=scrollY/step;
      if(position<=stops[0]||position>=stops[4])return;
      const right=stops.findIndex(point=>point>position);
      const before=stops[right-1],after=stops[right];
      if(position-before<.26||after-position<.26)return;
      const target=direction>0?after-.15:before+.15;
      window.scrollTo({top:target*step,behavior:'smooth'});
    };
    window.addEventListener('scrollend',settle);
    const handleResize=new ResizeObserver(measure);
    handleResize.observe(stage);
    window.addEventListener('scroll',request,{passive:true});
    window.addEventListener('pointermove',move,{passive:true});
    document.addEventListener('click',handleJump);
    window.addEventListener('hashchange',hashJump);
    measure();if(!scrollY)hashJump();
    const lose=()=>{three?.dispose();three=null;host.classList.remove('rendered');prev=-1;request()};
    canvas.addEventListener('webglcontextlost',lose);
    import('./transport').then(({default:create})=>{
      if(disposed)return;
      three=create(canvas);
      if(three){
        rackRows.forEach(el=>el.style.removeProperty('transform'));
        host.classList.add('rendered');prev=-1;request();
      }
    }).catch(error=>{console.warn('TC / 3D renderer unavailable',error.message);if(!disposed)lose()});
    return ()=>{
      disposed=true;handleResize.disconnect();cancelAnimationFrame(raf);
      window.removeEventListener('scroll',request);window.removeEventListener('pointermove',move);
      window.removeEventListener('scrollend',settle);
      document.removeEventListener('click',handleJump);window.removeEventListener('hashchange',hashJump);
      canvas.removeEventListener('webglcontextlost',lose);three?.dispose();host.classList.remove('rendered');
    };
  },[root,setIndex,setPhase,setMode,easy]);
}
