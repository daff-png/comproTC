import {PerspectiveCamera,Vector3} from 'three';
import {ease} from './motion';

// Project a flowing surface of data points onto a canvas. The camera also works
// on browsers where GPU contexts are unavailable or power saving is enabled.
export function dataStream(canvas) {
  const c=canvas.getContext('2d');
  if(!c)return null;
  const camera=new PerspectiveCamera(37,1,.01,60);
  const point=new Vector3();
  const colours=['#276fff','#328bff','#62bbff','#9cdfff','#d0f7ff'];
  const sprites=colours.map(colour=>{
    const tile=document.createElement('canvas');
    tile.width=tile.height=24;
    const cx=tile.getContext('2d'),g=cx.createRadialGradient(12,12,0,12,12,12);
    g.addColorStop(0,colour);g.addColorStop(.33,colour);
    g.addColorStop(.48,colour+'7d');g.addColorStop(1,colour+'00');
    cx.fillStyle=g;cx.fillRect(0,0,24,24);return tile;
  });
  let w=1,h=1,ratio=1,small=false;
  function resize(width,height,portrait){
    small=portrait;w=width;h=height;
    ratio=Math.min(window.devicePixelRatio||1,1.7,Math.sqrt(2300000/(w*h)));
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    c.setTransform(ratio,0,0,ratio,0,0);
    camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  function draw(t,p,px,py){
    const entering=ease(.04,1.08,p);
    c.clearRect(0,0,w,h);
    camera.position.set(.25*px,.32+.1*py,6.4-entering*.5);
    camera.lookAt(0,0,0);camera.updateMatrixWorld();
    const aim=small?.38:.715;
    const distance=small?2.65:5.8;
    const base=small?.41:.685;
    const rows=small?24:32;
    const cols=small?72:124;
    const shift=t*.48+p*2;
    const sway=t*.63;
    for(let j=0;j<rows;j++){
      const f=j/rows;
      const z=(f-.4)*4.5;
      const freq=f*4+sway;
      const intensity=Math.sin(f*Math.PI);
      for(let i=0;i<cols;i++){
        const u=(i+(shift%1))/cols;
        const x=(u-.54)*distance*2;
        const y=.51*Math.sin(.96*x+freq*.55)+.26*Math.cos(1.55*x-f*2.1-sway)+.1*Math.cos(2.2*x+freq);
        point.set(x,y*(small?.58:.92)+.2*(f-.5),z);
        point.project(camera);
        const sx=point.x*w/2+w*aim,sy=base*h-point.y*h*.5+(f-.5)*h*(small?.1:.16)+entering*h*.09;
        if(sx<0||sx>w||sy<0||sy>h)continue;
        const shimmer=Math.pow(.5+.5*Math.sin(.99*x-f*3.8-t*1.7),7);
        const size=(2.1+2.3*f+shimmer*2.1)*(small?.9:1);
        const brightness=Math.min(1,intensity*(.52+shimmer*.48));
        c.globalAlpha=brightness*(small?.92:Math.min(1,sx/w*1.45))*(1-entering*.62);
        c.drawImage(sprites[Math.floor(4*shimmer)],sx-size/2,sy-size/2,size,size);
      }
    }
    c.globalAlpha=1;
  }
  return {draw, resize};
}

