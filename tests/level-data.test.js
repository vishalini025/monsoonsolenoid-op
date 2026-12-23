import test from 'node:test';import assert from 'node:assert/strict';import {LEVELS} from '../src/level-data.js';
test('two stages are defined',()=>assert.equal(LEVELS.length,2));
test('each stage has platforms, sluices, and an exit',()=>{for(const level of LEVELS){assert.ok(level.platforms.length>=1);assert.ok(level.sluices.length>=1);assert.ok(level.exit);}});
test('advanced stage has conveyors and a faster runoff rate',()=>{assert.ok(LEVELS[1].conveyors.length>0);assert.ok(LEVELS[1].runoffRate>LEVELS[0].runoffRate);});
test('all sluices require a positive pulse count',()=>{for(const level of LEVELS)for(const sluice of level.sluices)assert.ok(sluice.required>0);});
