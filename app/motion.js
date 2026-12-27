export const clamp = value => Math.max(0, Math.min(1,value));
export function ease(a,b,x) {
  const t=clamp((x-a)/(b-a));
  return t*t*(3-2*t);
}
// A single scroll track takes the mark into the display, then cycles the five demos.
export const entry = 1.14;
export const interval = .86;
export const stop = i=>entry+i*interval;
export const end = stop(4)+.53;
export const indexAt = p=>Math.max(0,Math.min(4,Math.round((p-entry)/interval)));

