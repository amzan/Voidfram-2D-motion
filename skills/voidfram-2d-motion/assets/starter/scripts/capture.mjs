import {chromium} from 'playwright';
import {createServer} from 'vite';
import {mkdir,writeFile,readdir,rename,rm} from 'node:fs/promises';
import {resolve} from 'node:path';
import {FRAMES,WIDTH,HEIGHT,frameName} from '../src/motion/timeline.mjs';
const target=resolve('public/frames');const staging=resolve('public/frames-staging');
async function exists(p){try{await readdir(p);return true;}catch(e){if(e.code==='ENOENT')return false;throw e;}}
if(await exists(target)||await exists(staging))throw Error('Frame directory already exists. Archive or remove generated frames explicitly before recapture.');
await mkdir(staging,{recursive:true});let browser,server;
try{
 server=await createServer({server:{host:'127.0.0.1',port:9010,strictPort:true}});await server.listen();
 browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:WIDTH,height:HEIGHT},deviceScaleFactor:1});
 await page.goto('http://127.0.0.1:9010');await page.waitForFunction(()=>window.voidframe||window.voidframeError,{},{timeout:30000});
 const info=await page.evaluate(()=>({error:window.voidframeError,frameCount:window.voidframe?.frameCount,width:window.voidframe?.width,height:window.voidframe?.height}));
 if(info.error||info.frameCount!==FRAMES||info.width!==WIDTH||info.height!==HEIGHT)throw Error(JSON.stringify(info));
 for(let i=0;i<FRAMES;i++){const data=await page.evaluate(f=>{window.voidframe.renderFrame(f);return document.querySelector('canvas').toDataURL('image/png').split(',')[1];},i);await writeFile(resolve(staging,frameName(i)),Buffer.from(data,'base64'));if(i%24===0)console.log(`Captured ${i+1}/${FRAMES}`);}
 await rename(staging,target);console.log(`Captured ${FRAMES} frames in ${target}`);
}catch(e){await rm(staging,{recursive:true,force:true});throw e;}finally{await browser?.close();await server?.close();}
