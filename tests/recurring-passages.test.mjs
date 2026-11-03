import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const row=ref=>JSON.parse(readFileSync(new URL(`../data/script/${ref.split(':')[2]}.json`,import.meta.url))).rows.find(r=>r.ref===ref);
test('reviewed definitions, replays and explicit callbacks preserve established wording',()=>{
 const pairs=[['0336:0000a103','0247:000042f7'],['0315:000008fe','0063:00000607'],['0098:00002123','0060:000020db'],['0228:0000089a','0060:000020db'],['0333:00000f8e','0060:000020db'],['0108:00000a92','0242:00000c14'],['0098:000015d7','0060:0000152e']];
 for(const [a,b] of pairs){const x=row(`ccfc:sn:${a}:text`),y=row(`ccfc:sn:${b}:text`);assert.equal(x.en.slice(1,-1),y.en.slice(1,-1),a);}
});
