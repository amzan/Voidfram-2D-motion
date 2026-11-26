import {Container, Graphics, Sprite, Texture} from 'pixi.js';
import {neutral} from '../motion/pose.mjs';
export type Pose = typeof neutral;
const limb = (length:number,width:number,color:number) => new Graphics().roundRect(-width/2,-width/2,width,length+width/2,width/2).fill(color);
function joint(parent:Container,x:number,y:number){const n=new Container(); n.position.set(x,y);parent.addChild(n);return n;}
export function createCharacter(headTexture:Texture){
 const root=new Container(); const pelvis=joint(root,0,0);
 const legL=joint(pelvis,-24,0), legR=joint(pelvis,24,0);
 const kneeL=joint(legL,0,87), kneeR=joint(legR,0,87);
 legL.addChildAt(limb(87,28,0x354857),0);legR.addChildAt(limb(87,30,0x425564),0);
 for(const k of [kneeL,kneeR]){k.addChild(limb(81,24,0x263744));k.addChild(new Graphics().roundRect(-13,75,36,20,8).fill(0x101c26));}
 const body=joint(pelvis,0,0); body.addChild(new Graphics().poly([-43,-110,38,-110,48,-5,-43,6]).fill(0x354b59));
 const head=joint(body,0,-145);const blank=new Sprite(headTexture);blank.anchor.set(.5);blank.width=75;blank.height=90;head.addChild(blank);
 const armL=joint(body,-39,-96), armR=joint(body,39,-96);
 const elbowL=joint(armL,0,60), elbowR=joint(armR,0,60);
 for(const arm of [armL,armR])arm.addChildAt(limb(60,26,0x526675),0);
 for(const el of [elbowL,elbowR]){el.addChild(limb(53,23,0x435866));el.addChild(new Graphics().circle(0,54,12).fill(0xd4b09a));}
 const scarf=joint(body,-10,-111);scarf.addChild(new Graphics().poly([12,-5,-88,-10,-112,5,-70,13,10,10]).fill(0xa84e39));
 return {root, apply(p:Pose){pelvis.y=p.bob;body.angle=p.body;head.angle=p.head;armL.angle=p.armL;armR.angle=p.armR;elbowL.angle=p.elbowL;elbowR.angle=p.elbowR;legL.angle=p.legL;legR.angle=p.legR;kneeL.angle=p.kneeL;kneeR.angle=p.kneeR;scarf.angle=p.scarf;}};
}
