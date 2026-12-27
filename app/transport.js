import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ease, mix, span } from './motion';

export default function mountTransport(canvas) {
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!gl) return null;
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(28,1,.04,65);
  const pmrem=new T.PMREMGenerator(renderer);
  const room=new RoomEnvironment();
  const env=pmrem.fromScene(room,.04);
  scene.environment=env.texture;
  scene.environmentIntensity=1.02;
  pmrem.dispose();room.dispose();
  const key=new T.DirectionalLight(0xfffaff,2.15);
  key.position.set(4,7,4);scene.add(key);
  const rim=new T.DirectionalLight(0x82caff,3);rim.position.set(-4,2,-3);scene.add(rim);
  const group=(parent,x=0,y=0,z=0)=>{
    const obj=new T.Group();parent.add(obj);obj.position.set(x,y,z);return obj;
  };
  const standard=(color,metalness=.65,roughness=.31)=>new T.MeshStandardMaterial({color,metalness,roughness});
  const basic=color=>new T.MeshBasicMaterial({color});
  const matte=standard(0x11151e,.28,.54), slate=standard(0x354254), enamel=standard(0xeaf2ff,.36,.23);
  const blue=standard(0x064fec,.39,.22), black=standard(0x050912,.44,.28), silver=standard(0xb5c0ce,.88,.24);
  const tire=standard(0x131519,.04,.81),glass=standard(0x08192e,.85,.13);
  const led=basic(0x74deff), red=basic(0xff3619), white=basic(0xf2faff), voidMat=basic(0x010307);
  function mesh(parent,geo,mat,x,y,z) {
    const obj=new T.Mesh(geo,mat);obj.position.set(x,y,z);parent.add(obj);return obj;
  }
  function box(parent,mat,x,y,z,w,h,d,r=0) {
    return mesh(parent,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d).toNonIndexed(),mat,x,y,z);
  }
  function cyl(parent,mat,x,y,z,r,len,segments=32) {
    const m=mesh(parent,new T.CylinderGeometry(r,r,len,segments).toNonIndexed(),mat,x,y,z);
    m.rotation.x=Math.PI/2;return m;
  }
  // Static parts with a common material are rendered as a single mesh.
  function batch(parent) {
    const parts=new Map();
    for(const child of parent.children.slice()) {
      if(!child.isMesh)continue;
      const {geometry,material}=child;
      if(!parts.has(material))parts.set(material,[]);
      child.updateMatrix();
      parts.get(material).push(geometry.applyMatrix4(child.matrix));
      parent.remove(child);
    }
    for(const [mat,geos] of parts) {
      mesh(parent,mergeGeometries(geos),mat,0,0,0);
      geos.forEach(g=>g.dispose());
    }
  }
  const truck=group(scene),wheels=[],doors=[];
  box(truck,black,0,.76,0,6.06,.49,2.04,.09);
  box(truck,slate,0,1,0,6.19,.13,2.15,.035);
  box(truck,silver,0,1.1,0,6.18,.05,2.14);
  box(truck,matte,-.96,2.21,0,3.97,2.23,2.16,.05);
  box(truck,black,-1,2.21,0,3.93,2.04,2.2);
  // Enclosed server module with corrugated panels and brushed metal corners.
  for(let i=0;i<26;i++)box(truck,matte,-2.86+.148*i,2.2,0,.075,2,2.23);
  for(const y of [1.19,3.26])box(truck,silver,-1.01,y,0,4.08,.07,2.29,.023);
  for(const x of [-2.98,.95])box(truck,slate,x,2.21,0,.115,2.21,2.31,.032);
  box(truck,blue,-1.04,2.2,1.126,1.89,2,.05);
  box(truck,enamel,-2.19,2.2,1.133,.115,2,.05);
  box(truck,blue,-2.39,2.2,1.133,.09,2,.05);
  for(let i=0;i<7;i++)box(truck,led,-2.83+i*.55,1.26,1.15,.16,.025,.012);
  // TC monogram printed on the carrier.
  const mark=document.createElement('canvas');mark.width=512;mark.height=512;
  const ctx=mark.getContext('2d');
  ctx.fillStyle='#fff';ctx.save();ctx.translate(52,113);ctx.scale(2.18,2.18);
  ctx.fill(new Path2D('M111 0H33C18 0 6 11 0 30l47 1-16 82c18 0 31-9 36-30l10-46ZM122 0h63l-20 31h-40c-6 0-10 3-12 11l-5 23c-2 11 1 17 8 17h68l-26 31h-43c-25 0-38-17-38-42 0-12 2-22 5-30Z'));ctx.restore();
  ctx.font='bold 35px sans-serif';ctx.textAlign='center';ctx.fillText('TEMAN CANGGIH',256,426);
  const texture=new T.CanvasTexture(mark);texture.colorSpace=T.SRGBColorSpace;
  const labelMat=new T.MeshBasicMaterial({map:texture,transparent:true});
  mesh(truck,new T.PlaneGeometry(1.66,1.66).toNonIndexed(),labelMat,-1.04,2.2,1.16);
  // Cab, windscreen, lighting, bumper, mirrors, vents and side steps.
  box(truck,matte,1.26,2,0,.22,1.72,1.8,.08);
  box(truck,enamel,2.19,1.35,0,1.94,1.32,2.18,.18);
  box(truck,blue,2.19,1.24,0,1.97,.39,2.2,.09);
  box(truck,glass,2.15,2.36,0,1.77,1.18,2.1,.17);
  box(truck,enamel,2.05,2.97,0,1.75,.24,2.19,.11);
  box(truck,blue,1.87,3.1,0,1.22,.18,1.94,.08);
  box(truck,enamel,1.43,2.44,0,.28,1.12,2.16,.08);
  box(truck,slate,2.79,2.44,0,.09,1.09,2.13,.03).rotation.z=.16;
  box(truck,black,3.106,1.35,0,.15,1,1.55,.07);
  for(let i=0;i<6;i++)box(truck,slate,3.19,1.06+i*.12,0,.07,.04,1.38);
  box(truck,matte,3.01,.65,0,.53,.35,2.28,.07);
  box(truck,silver,3.04,.46,0,.45,.07,2.09);
  box(truck,silver,1.29,.61,0,.75,.47,1.95,.11);
  for(const s of [-1,1]) {
    box(truck,black,2.9,2.34,s*1.23,.24,.52,.15,.06);
    box(truck,slate,2.9,2.1,s*1.13,.08,.09,.35);
    box(truck,led,3.06,1.01,s*.97,.27,.12,.25,.04);
    box(truck,silver,1.79,1.75,s*1.1,.26,.05,.04);
    box(truck,slate,1.21,.44,s*.94,.84,.07,.22);
    box(truck,red,-3.11,.85,s*.82,.09,.19,.38);
  }
  // Hollow rear and independent hinges.
  box(truck,voidMat,-3.06,2.21,0,.045,2.14,2.14);
  for(const s of [-1,1]){
    const door=group(truck,-3.095,2.21,-s*1.08);doors.push({door,s});
    box(door,slate,0,0,s*.54,.1,2.12,1.067,.025);
    box(door,matte,-.06,0,s*.54,.05,1.98,.92);
    for(const z of [.17,.87]){
      box(door,silver,-.098,0,s*z,.058,2.05,.05);
      for(const y of [-.84,0,.84])box(door,slate,-.125,y,s*z,.055,.09,.16);
    }
    box(door,blue,-.1,0,s*.54,.018,.39,.53);
    box(door,led,-.118,0,s*.54,.016,.04,.32);
    batch(door);
  }
  const radius=.545;
  for(const x of [-2.26,-.98,2.32])for(const s of [-1,1]) {
    const wheel=group(truck,x,radius,.945*s);wheels.push(wheel);
    cyl(wheel,tire,0,0,0,radius,.45,48);
    cyl(wheel,matte,0,0,.22*s,.429,.06);
    cyl(wheel,silver,0,0,.24*s,.331,.065);
    cyl(wheel,slate,0,0,.281*s,.252,.026);
    cyl(wheel,blue,0,0,.306*s,.13,.063);
    for(let i=0;i<10;i++) {
      const a=i*Math.PI/5;
      cyl(wheel,black,.208*Math.sin(a),.208*Math.cos(a),.307*s,.045,.034,10);
      cyl(wheel,silver,.095*Math.sin(a),.095*Math.cos(a),.345*s,.018,.025,8);
    }
    for(let i=0;i<36;i++){
      const a=i*Math.PI/18;
      box(wheel,black,.494*Math.sin(a),.494*Math.cos(a),.228*s,.019,.059,.009).rotation.z=-a;
    }
    batch(wheel);
  }
  batch(truck);
  // Rack is built bottom-up. Each tray corresponds to a focusable detail in the DOM.
  const rack=group(scene),trays=[];
  const tray=group(rack);
  box(tray,slate,0,0,0,3.6,.347,1.74,.026);
  box(tray,black,0,0,.88,3.44,.296,.04);
  for(let i=0;i<14;i++){
    const x=-1.5+i*.193;
    box(tray,slate,x,0,.912,.16,.235,.043);
    box(tray,matte,x,0,.94,.117,.194,.026);
    box(tray,silver,x,-.051,.963,.078,.013,.02);
    box(tray,i%3?led:blue,x,.061,.963,.034,.014,.02);
  }
  box(tray,blue,1.37,0,.914,.513,.185,.04);
  box(tray,led,1.36,0,.944,.26,.029,.02);
  for(const s of [-1,1])box(tray,silver,s*1.72,0,.955,.072,.242,.085);
  batch(tray);
  for(let i=0;i<15;i++){
    const obj=i===0?tray:tray.clone();
    if(i)rack.add(obj);trays.push(obj);
  }
  for(const s of [-1,1]){
    box(rack,slate,1.88*s,0,0,.155,5.8,1.9,.04);
    box(rack,blue,1.88*s,0,.962,.054,5.44,.02);
    box(rack,silver,0,2.81*s,0,3.8,.125,1.9,.025);
  }
  batch(rack);
  const focal=.5/Math.tan(14*Math.PI/180);
  const orth=new T.OrthographicCamera(-1,1,1,-1,.1,90);
  orth.position.z=20;
  let size='';
  function draw({p,w,h,ground,turn,open,enter,build,pixels,track,rackH,rackY}) {
    const dims=w+'x'+h;
    if(size!==dims){
      size=dims;renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(2100000/(w*h))));
      renderer.setSize(w,h,false);
    }
    rack.visible=p>=8.03;
    truck.visible=!rack.visible;
    if(rack.visible){
      const u=rackH/5.4;
      orth.left=-w/(2*u);orth.right=-orth.left;orth.top=rackY/u;orth.bottom=(rackY-h)/u;
      orth.updateProjectionMatrix();
      rack.rotation.y=.5*(1-ease(.18,.96,build));
      rack.rotation.x=.16*(1-build);
      trays.forEach((tray,i)=>{
        const a=ease(i/17,(i+3)/17,build);
        tray.visible=a>0;
        tray.position.set((1-a)*(i%2?6:-6),(i-7)*.36+(1-a)*2,(1-a)*4);
        tray.rotation.z=(1-a)*.4;
      });
      renderer.render(scene,orth);return;
    }
    const z=(focal*h/pixels)+1.16;
    // A fixed focal length lets the camera move through the open doors.
    camera.aspect=w/h;camera.updateProjectionMatrix();
    const aim=mix(1.65,2.21,turn);
    const aimY=mix(ground-aim*pixels,h*.5,turn);
    camera.projectionMatrix.elements[9]=2*aimY/h-1;
    camera.position.set(0,aim,mix(mix(z,3.1+focal*h/Math.min(.27*h,.32*w),turn),3.31,enter));
    truck.rotation.y=Math.PI*.5*turn;
    truck.position.x=1.7*(1-ease(.57,1.29,p));
    wheels.forEach(wheel=>{wheel.rotation.z=-(track*w/pixels+1.7-truck.position.x)/radius});
    doors.forEach(({door,s})=>{door.rotation.y=-s*open*110*Math.PI/180});
    renderer.render(scene,camera);
  }
  return {draw,dispose(){
    const used=new Set();
    scene.traverse(obj=>{if(obj.isMesh){used.add(obj.geometry);used.add(obj.material)}});
    used.forEach(o=>o.dispose());texture.dispose();env.dispose();renderer.dispose();
  }};
}
