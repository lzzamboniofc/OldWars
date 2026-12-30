const assert=require('node:assert/strict');
require('../engine.js');const E=OW;
let seed=37;const random=Math.random;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
function world(){const s=E.fresh(Date.now());E.applyRules(s);E.updateSettings(s,{aiAttacks:false,barbarianGrowth:false,bonusGrowth:false});return s;}
function rich(s,v){v.buildings.warehouse=10;for(const k of E.KEYS)v.resources[k]=E.capacity(v,s);}
let s=world(),a=E.lookup(s,'a1'),b=E.lookup(s,'b1');
assert.equal(s.aiProfiles.north.personality,'expansionist');assert.equal(s.aiProfiles.east.personality,'aggressive');
E.updateAIProfile(s,'east',{personality:'defensive',enabled:false,aggression:200});
rich(s,a);let before=E.clone(b),old=E.clone(a);const paid=E.clone(a.resources);
E.aiTurn(s);assert.deepEqual(b,before);assert(a.queues.build.length);assert(a.queues.train.length);
assert.deepEqual(a.buildings,old.buildings);assert.deepEqual(a.troops,old.troops);
for(const k of E.KEYS){const cost=Object.values(a.queues).flat().reduce((n,q)=>n+q.cost[k],0);assert.equal(a.resources[k],paid[k]-cost);}
assert(s.aiStats.north.build>=1);assert.equal(s.aiStats.east.turns,0);
const saved=E.validate(E.clone(s));assert.equal(saved.aiProfiles.east.personality,'defensive');assert.equal(saved.aiProfiles.east.enabled,false);assert.equal(saved.aiStats.north.build,s.aiStats.north.build);
const migration=E.clone(s);for(const k of ['aiRevision','aiProfiles','aiStats','aiIntel','aiHistory'])delete migration[k];migration.last=Date.now()-3600000;migration.nextAI=migration.last+180000;const migrated=E.validate(migration);assert(migrated.nextAI>Date.now());assert.deepEqual(migrated.villages.map(v=>v.owner),s.villages.map(v=>v.owner));
E.updateSettings(s,{paused:true});let oldTurns=s.aiStats.north.turns;E.tick(s,s.last+3600000);assert.equal(s.aiStats.north.turns,oldTurns);
E.advanceTime(s,3600000);assert(s.aiStats.north.turns>oldTurns);assert(s.settings.paused);

s=world();a=E.lookup(s,'a1');let home=E.current(s);let target=E.lookup(s,'n1');E.updateAIProfile(s,'east',{enabled:false});E.updateSettings(s,{aiAttacks:true,aiAttackPlayer:false,aiChance:0,aiConquestCooldown:1800,aiMaxVillages:3,aiTraining:0});
a.troops.sword=500;a.troops.commander=2;E.aiTurn(s);let m=s.missions.find(m=>m.type==='conquer');assert(m);assert.equal(E.lookup(s,m.to).owner,'neutral');assert.equal(m.troops.commander,1);assert(a.troops.sword>=125);assert(s.aiStats.north.lastConquestOrder===s.last);
E.updateSettings(s,{ai:false});E.tick(s,m.end+1);assert.equal(s.villages.filter(v=>v.owner==='north').length,3);assert.equal(s.aiStats.north.conquests,1);assert(s.aiHistory.some(e=>e.kind==='conquest'));assert.equal(home.owner,'player');
E.updateSettings(s,{ai:true});E.aiTurn(s);assert(!s.missions.some(m=>m.type==='conquer'&&m.phase==='out'));assert.equal(s.aiStats.north.sent,1);
E.updateSettings(s,{ai:false,aiPlayerConquest:false});a.troops.commander=2;a.troops.sword=500;E.send(s,a,home,{commander:1,sword:300},'conquer',true);m=s.missions.at(-1);E.tick(s,m.end+1);assert.equal(home.owner,'player');assert(s.aiHistory.some(e=>e.kind==='cancel'));
E.updateSettings(s,{aiPlayerConquest:true,aiAttackPlayer:true,aiProtectLast:true});a.troops.commander=2;a.troops.sword=500;E.send(s,a,home,{commander:1,sword:300},'conquer',true);m=s.missions.find(m=>m.type==='conquer'&&m.phase==='out');E.tick(s,m.end+1);assert.equal(home.owner,'player');
target.owner='player';E.setVillageKind(target,'auto');E.updateSettings(s,{loyaltyConquest:false});E.send(s,a,home,{commander:1,sword:100},'conquer',true);m=s.missions.find(m=>m.type==='conquer'&&m.phase==='out');E.tick(s,m.end+1);assert.equal(home.owner,'north');assert.equal(E.current(s).id,target.id);

s=world();a=E.lookup(s,'a1');b=E.lookup(s,'b1');home=E.current(s);s.villages=[a,b,home];E.updateAIProfile(s,'east',{enabled:false});E.updateAIProfile(s,'north',{personality:'aggressive',aggression:200});
E.updateSettings(s,{aiAttacks:true,aiAttackPlayer:false,aiChance:100,aiExpansion:false,aiTraining:0,aiSpying:true});a.troops.sword=1000;a.troops.scout=12;b.troops=E.dict(E.TROOPS);b.buildings.wall=0;
E.aiTurn(s);m=s.missions[0];assert.equal(m.type,'spy');assert.equal(m.to,b.id);
E.updateSettings(s,{ai:false});E.tick(s,m.end+1);assert(s.aiIntel.north[b.id]);assert(s.aiHistory.some(e=>e.kind==='spy'&&e.text.includes('bem-sucedida')));E.tick(s,s.missions[0].end+1);
E.updateSettings(s,{ai:true});E.aiTurn(s);m=s.missions[0];assert.equal(m.type,'attack');assert.equal(m.to,b.id);
E.updateSettings(s,{ai:false});E.tick(s,m.end+1);assert(s.aiHistory.some(h=>h.kind==='defense'&&h.owner==='east'));assert(s.aiStats.north.wins>0);

s=world();a=E.lookup(s,'a1');b=E.lookup(s,'a2');home=E.current(s);s.villages=[a,b,home];a.x=0;a.y=0;b.x=1;b.y=0;home.x=16;home.y=0;a.troops.spear=0;a.troops.sword=0;a.troops.archer=0;b.troops.spear=1000;home.troops.trebuchet=100;E.send(s,home,a,{trebuchet:100},'attack');
E.updateSettings(s,{aiAttacks:false,aiTraining:0,aiReinforce:true});E.aiTurn(s);m=s.missions.find(m=>m.type==='support');assert(m);assert.equal(m.from,b.id);assert.equal(m.to,a.id);assert(m.end<s.missions.find(m=>m.type==='attack').end);
E.updateSettings(s,{ai:false});E.tick(s,m.end+1);assert(a.troops.spear>0);

s=E.fresh(Date.now());let start=s.last;E.tick(s,start+24*3600000);
for(const owner of E.RIVALS){const st=s.aiStats[owner];assert(st.build>0&&st.train>0&&st.research>0&&st.conquests>0);assert(s.villages.filter(v=>v.owner===owner).length<=s.settings.aiMaxVillages);}
assert(E.own(s).length===1);assert(s.villages.some(v=>v.owner==='neutral'));assert(s.villages.some(v=>v.kind==='bonus'&&E.RIVALS.includes(v.owner)));assert(s.villages.every(v=>E.KEYS.every(k=>Number.isFinite(v.resources[k])&&v.resources[k]>=0&&v.resources[k]<=E.capacity(v,s)+1e-5)));assert(s.missions.every(m=>Number.isFinite(m.end)));
assert(s.aiHistory.length<=120);assert.doesNotThrow(()=>E.validate(s));
Math.random=random;
console.log('OK: IA paga ordens, perfis e migração, pausa/avanço, conquistas/limites, proteção do jogador, espionagem, guerras entre casas, reforços e simulação offline de 24 horas.');
