export const clamp = x => Math.max(0, Math.min(1,x));
export const mix = (a,b,t) => a+(b-a)*t;
export const span = (a,b,x) => clamp((x-a)/(b-a));
export function ease(a,b,x) {
  const t=span(a,b,x);
  return t*t*(3-2*t);
}
export const stops=[1.48,2.58,3.68,4.78,5.88];
export const last=11;
export function frame(p,w,h) {
  const mobile=w<=740;
  const load=ease(.12,1.08,p);
  const turn=ease(6.14,7.12,p);
  const open=ease(7.06,7.68,p);
  const enter=ease(7.55,8.13,p);
  const build=span(8.16,10.13,p);
  const pixels=Math.min(w*(mobile?.113:.054),h*.095);
  const horizon=mix(.5,mobile?.485:.5,load);
  const ground=h*(horizon+(1-load)*.58);
  const rackH=Math.min(w*(mobile?1.08:.573),h*(mobile?.49:.715));
  const rackY=h*(mobile?.455:.525);
  // Pauses at the center of each panel keep the copy legible with a short swipe.
  const distance=span(stops[0],stops[4],p)*4;
  const track=Math.floor(distance)+ease(.2,.8,distance%1);
  return {w,h,p,load,mobile,turn,open,enter,build,pixels,ground,rackH,rackY,track};
}
