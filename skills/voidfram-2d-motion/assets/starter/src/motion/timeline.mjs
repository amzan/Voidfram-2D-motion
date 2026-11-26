import {poses, sample} from './pose.mjs';
export const clamp = (v) => Math.min(1, Math.max(0, v));
export const ease = (v) => { const t=clamp(v); return t*t*(3-2*t); };
export const lerp = (a,b,t) => a+(b-a)*t;
export const FPS = 24, FRAMES = 192, WIDTH = 1920, HEIGHT = 1080;
export const frameName = (f) => `frame${String(f).padStart(6,'0')}.png`;
const keys = [[0,poses.stepA],[12,poses.stepB],[24,poses.stepA],[36,poses.stepB],[48,poses.idle],[70,poses.hesitate],[96,poses.reach],[128,poses.reach],[160,poses.resolve],[191,poses.resolve]];
export function sceneState(frame) {
 if (!Number.isInteger(frame) || frame<0 || frame>=FRAMES) throw Error('Frame out of range');
 const walk=clamp(frame/48), open=ease((frame-96)/48);
 return {frame, x:lerp(550,1030,walk), pose:sample(keys,frame), open, camera: ease(frame/191), light:open, rainTime:frame/FPS};
}
