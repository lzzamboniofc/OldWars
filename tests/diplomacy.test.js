const assert=require('node:assert/strict');
require('../engine.js');const E=global.OW;
function world(){
 const s=E.fresh(Date.now()-1000);E.updateSettings(s,{ai:false,barbarianGrowth:false,bonusGrowth:false,autoSpawn:false,troopUpkeep:false,diplomacyCooldown:0,diplomacyResponseSeconds:10,diplomacyTruceHours:1});
 return s;
}
let s=world(),home=E.current(s),north=E.lookup(s,'a1'),east=E.lookup(s,'b1');
assert.equal(E.relation(s,'player','north'),'neutral');assert(E.canHostile(s,'north','player'));assert(!E.canSupport(s,'player','north'));
assert.throws(()=>E.createTribe(s,'player',{name:'Guardiões',tag:'GUA'}),/Embaixada/);
assert.throws(()=>E.propose(s,'player','north','alliance'),/Embaixada/);
home.buildings.embassy=1;
E.updateSettings(s,{diplomacyWarRequired:true});assert(!E.canHostile(s,'player','north'));assert(E.canHostile(s,'player','neutral'));
assert.throws(()=>E.send(s,home,north,{spear:1},'raid'),/Declare guerra/);
E.declareWar(s,'player','north');assert.equal(E.relation(s,'north','player'),'war');assert(E.canHostile(s,'player','north'));
E.send(s,home,north,{spear:1},'raid');let m=s.missions[0];
E.setRelation(s,'player','north','truce',true);assert(!E.canHostile(s,'player','north'));assert.throws(()=>E.send(s,home,north,{spear:1},'spy'),/Trégua/);
E.tick(s,m.end+1);assert.equal(s.missions[0].phase,'return');assert(s.reports.some(r=>r.kind==='diplomacy'&&r.title==='Missão retornando'));E.tick(s,s.missions[0].end+1);
let until=E.diplomacyPair(s,'player','north').until;E.updateSettings(s,{paused:true});E.tick(s,s.last+3600000);assert.equal(E.diplomacyPair(s,'player','north').until,until+3600000);E.advanceTime(s,3600000);assert.equal(E.relation(s,'player','north'),'neutral');assert(s.settings.paused);
E.updateSettings(s,{paused:false,diplomacyWarRequired:false});E.setAffinity(s,'player','north',100,true);let q=E.propose(s,'player','north','alliance');
assert.throws(()=>E.propose(s,'player','north','pact'),/pendente/);
E.tick(s,q.due+1);assert.equal(q.status,'accepted');assert.equal(E.relation(s,'north','player'),'alliance');assert(E.canSupport(s,'north','player'));assert(!E.canHostile(s,'north','player'));
let prior=north.troops.spear;E.send(s,home,north,{spear:5},'support');E.tick(s,s.missions[0].end+1);assert.equal(north.troops.spear,prior+5);assert.equal(s.missions.length,0);
E.endTreaty(s,'player','north');assert.equal(E.relation(s,'player','north'),'truce');assert.throws(()=>E.declareWar(s,'player','north'),/trégua/);
E.tick(s,E.diplomacyPair(s,'player','north').until+1);assert.equal(E.relation(s,'player','north'),'neutral');
E.setAffinity(s,'player','east',-100,true);q=E.propose(s,'player','east','alliance');E.tick(s,q.due+1);assert.equal(q.status,'rejected');assert.equal(E.relation(s,'player','east'),'neutral');
let tribe=E.createTribe(s,'player',{name:'Guardiões de Auren',tag:'GUA',color:E.DIPLO_COLORS[1]});
E.setAffinity(s,'player','north',100,true);q=E.propose(s,'player','north','invite',tribe.id);E.tick(s,q.due+1);assert.equal(q.status,'accepted');assert.equal(E.tribeOf(s,'north').id,tribe.id);assert.equal(E.relation(s,'north','player'),'tribe');
assert.throws(()=>E.declareWar(s,'north','player'),/trégua/);assert.throws(()=>E.setRelation(s,'north','player','war',true),/mesma tribo/);
let priorGold=home.resources.gold;home.resources.gold=500;let destGold=E.houseVillages(s,'east').reduce((n,v)=>n+v.resources.gold,0);
assert.throws(()=>E.giftGold(s,home,'east',1),/ao menos/);const sent=E.giftGold(s,home,'east',200);assert.equal(home.resources.gold,500-sent);assert(Math.abs(E.houseVillages(s,'east').reduce((n,v)=>n+v.resources.gold,0)-destGold-sent)<1e-6);
assert.equal(E.relation(s,'player','north'),'tribe');E.updateSettings(s,{diplomacyEnabled:false});assert(E.canHostile(s,'player','north'));assert(!E.canSupport(s,'player','north'));E.updateSettings(s,{diplomacyEnabled:true});assert(!E.canHostile(s,'player','north'));
E.transferTribeLeadership(s,tribe,'north');assert.equal(tribe.leader,'north');E.transferTribeLeadership(s,tribe,'player',true);E.leaveTribe(s,'player');assert.equal(tribe.leader,'north');assert.equal(E.relation(s,'player','north'),'truce');assert(!E.tribeOf(s,'player'));
let validated=E.validate(E.clone(s));assert.equal(E.tribeOf(validated,'north').tag,'GUA');assert.equal(E.relation(validated,'player','north'),'truce');
E.dissolveTribe(s,tribe,true);assert.equal(s.diplomacy.tribes.length,0);
let old=E.clone(s);delete old.diplomacy;for(const k of [...Object.keys(E.DIPLO_FIELDS),...Object.keys(E.DIPLO_FLAGS)])delete old.settings[k];
validated=E.validate(old);assert.equal(validated.settings.diplomacyEnabled,true);assert.equal(validated.settings.diplomacyAI,false);assert.equal(validated.diplomacy.tribes.length,0);assert.equal(E.relation(validated,'player','north'),'neutral');assert.equal(validated.villages[0].id,home.id);
// AI does not choose allied targets; it is still permitted to conquer neutral villages.
s=world();home=E.current(s);north=E.lookup(s,'a1');east=E.lookup(s,'b1');E.setRelation(s,'player','north','alliance',true);
E.setRelation(s,'north','east','alliance',true);for(const o of E.HOUSES)for(const v of E.houseVillages(s,o)){for(const k in v.troops)v.troops[k]=0;if(o==='north')v.troops.sword=5000;}
E.updateSettings(s,{ai:true,aiChance:100,aiTraining:0,aiExpansion:false,aiSpying:false});E.aiTurn(s);assert(s.missions.every(m=>m.owner!=='north'||E.lookup(s,m.to).owner==='neutral'||m.type==='support'));
// Incoming player offer does not auto-accept and can expire while paused timers are preserved.
s=world();E.setAffinity(s,'north','player',100,true);q=E.propose(s,'north','player','pact','',true);assert(q.status==='pending');E.updateSettings(s,{diplomacyEnabled:false});let due=q.due;E.tick(s,s.last+100000);assert.equal(q.due,due+100000);E.updateSettings(s,{diplomacyEnabled:true});E.answerOffer(s,q.id,true,'player');assert.equal(E.relation(s,'north','player'),'pact');
s=world();E.updateSettings(s,{ai:true,diplomacyAI:true,diplomacyInterval:60,aiInterval:86400});E.setAffinity(s,'north','player',100,true);E.tick(s,s.last+61000);assert(s.diplomacy.offers.some(q=>q.from==='north'&&q.to==='player'&&q.status==='pending'));
console.log('OK: migração, embaixada, guerra, proteção de missões, tréguas e pausa, IA, propostas, reforços, presentes, tribos e liderança.');
