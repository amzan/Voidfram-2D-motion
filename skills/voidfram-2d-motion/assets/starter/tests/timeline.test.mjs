import test from 'node:test';import assert from 'node:assert/strict';import {sceneState,frameName,FRAMES,FPS} from '../src/motion/timeline.mjs';
test('frame clock is deterministic and bounded',()=>{assert.deepEqual(sceneState(112),sceneState(112));assert.throws(()=>sceneState(FRAMES));assert.throws(()=>sceneState(-1));assert.equal(FRAMES/FPS,8);});
test('door opens and camera moves at intended beats',()=>{assert.equal(sceneState(96).open,0);assert.equal(sceneState(144).open,1);assert.ok(sceneState(191).camera>sceneState(0).camera);});
test('frame names are zero-based and ordered',()=>{assert.equal(frameName(0),'frame000000.png');assert.equal(frameName(191),'frame000191.png');});
