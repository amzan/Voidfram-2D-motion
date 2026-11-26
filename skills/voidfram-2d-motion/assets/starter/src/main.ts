import {Application, Assets, Container, Graphics, Texture} from 'pixi.js';
import {createCharacter} from './rig/character';
import {sceneState, FPS, FRAMES, WIDTH, HEIGHT} from './motion/timeline.mjs';
declare global {interface Window {voidframe?: {renderFrame:(frame:number)=>void;frameCount:number;width:number;height:number};voidframeError?:string;}}
async function main(){
 const app=new Application();await app.init({width:WIDTH,height:HEIGHT,resolution:1,autoStart:false,sharedTicker:false,preference:'webgl',preserveDrawingBuffer:true,antialias:true,background:0x111d2a});
 app.stop();document.querySelector('#viewport')!.appendChild(app.canvas);
 const world=new Container(), distant=new Container(), mid=new Container(), foreground=new Container();app.stage.addChild(world);world.addChild(distant,mid,foreground);
 const rect=(x:number,y:number,w:number,h:number,c:number)=>new Graphics().rect(x,y,w,h).fill(c);
 distant.addChild(rect(-180,-100,2300,1280,0x192b3d));
 for(let i=0;i<12;i++){const h=240+(i*137)%380;distant.addChild(rect(i*205-160,780-h,160,h,0x23394a));}
 mid.addChild(rect(-200,780,2400,380,0x283c48));
 mid.addChild(rect(1270,315,340,480,0x101c28));
 const light=rect(1290,340,300,440,0xffce88);light.alpha=0;mid.addChild(light);
 const door=rect(0,0,300,440,0x775646);door.position.set(1290,340);mid.addChild(door);
 mid.addChild(new Graphics().circle(1265,368,13).fill(0xf3b76a));
 const texture=await Assets.load<Texture>('/art/blank-head.svg');const traveler=createCharacter(texture);mid.addChild(traveler.root);traveler.root.scale.set(1.55);
 const rain=new Graphics();foreground.addChild(rain);
 function renderFrame(f:number){const s=sceneState(f);traveler.root.position.set(s.x,523);traveler.apply(s.pose);door.scale.x=1-.93*s.open;light.alpha=s.light;distant.x=-35*s.camera;mid.x=-64*s.camera;foreground.x=-90*s.camera;rain.clear();for(let i=0;i<100;i++){const x=(i*193+45)%2050,y=(i*97+f*13)%1080;rain.moveTo(x,y).lineTo(x-12,y+38);}rain.stroke({color:0x9bb8cc,width:2,alpha:.24});app.render();}
 const slider=document.querySelector<HTMLInputElement>('#frame')!, status=document.querySelector('#status')!;
 const paint=(f:number)=>{renderFrame(f);slider.value=String(f);status.textContent=`${f} / ${FRAMES-1}`;};
 let playing=false,start=0,origin=0,raf=0;function tick(now:number){if(!playing)return;paint((origin+Math.floor((now-start)*FPS/1000))%FRAMES);raf=requestAnimationFrame(tick);}
 slider.addEventListener('input',()=>{playing=false;cancelAnimationFrame(raf);paint(Number(slider.value));});document.querySelector('#play')!.addEventListener('click',()=>{playing=!playing;if(playing){origin=Number(slider.value);start=performance.now();raf=requestAnimationFrame(tick);}else cancelAnimationFrame(raf);});
 paint(0);window.voidframe={renderFrame(f){playing=false;cancelAnimationFrame(raf);paint(f);},frameCount:FRAMES,width:WIDTH,height:HEIGHT};
}
main().catch(e=>{window.voidframeError=String(e);document.querySelector('#status')!.textContent=String(e);console.error(e);});
