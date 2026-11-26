import {readdir,readFile} from 'node:fs/promises';
import {FRAMES,WIDTH,HEIGHT,frameName} from '../src/motion/timeline.mjs';
import {createHash} from 'node:crypto';
const names=(await readdir('public/frames')).sort();
if(names.length!==FRAMES||names.some((n,i)=>n!==frameName(i)))throw Error('Incomplete or noncontiguous frame sequence');
const hashes=new Set();for(const n of names){const b=await readFile(`public/frames/${n}`);if(b.length<33||b.subarray(0,8).toString('hex')!=='89504e470d0a1a0a'||b.readUInt32BE(16)!==WIDTH||b.readUInt32BE(20)!==HEIGHT)throw Error(`Invalid PNG or dimensions: ${n}`);hashes.add(createHash('sha256').update(b).digest('hex'));}
if(hashes.size<2)throw Error('Identical frames: no motion detected');console.log(`PASS: ${FRAMES} contiguous ${WIDTH}x${HEIGHT} PNGs, ${hashes.size} distinct hashes. Visual QC still required.`);
