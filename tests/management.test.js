const assert=require('node:assert/strict');
require('../engine.js');const E=global.OW;
function world(){
 const s=E.fresh(Date.now());
 E.updateSettings(s,{ai:false,barbarianGrowth:false,bonusGrowth:false,autoSpawn:false,woodMultiplier:0,stoneMultiplier:0,ironMultiplier:0,foodMultiplier:0,goldMultiplier:0,troopUpkeep:false});
 const a=E.lookup(s,'home'),b=E.lookup(s,'n1');
 E.changeOwner(s,b,'player');for(const v of [a,b]){v.buildings.warehouse=5;v.buildings.market=2;for(const k of E.KEYS)v.resources[k]=4000;}
 return {s,a,b};
}
let {s,a,b}=world(),cap=E.capacity(b,s);
b.resources.wood=cap-100;
let m=E.transferResources(s,a,b,{wood:400,stone:100});
assert.equal(a.resources.wood,3600);assert.equal(a.resources.stone,3900);assert.equal(E.merchantFree(s,a),3);
assert.throws(()=>E.transferResources(s,a,b,{wood:3500}),/Capacidade/);
E.tick(s,s.last+Math.floor(m.travel/2));assert(E.convoyPosition(s,m).fraction>.49);
const end=m.end;E.updateSettings(s,{paused:true});E.tick(s,s.last+60000);assert.equal(m.end,end+60000);assert.equal(b.resources.wood,cap-100);
E.updateSettings(s,{paused:false});E.tick(s,m.end+1);assert.equal(b.resources.wood,cap);assert.equal(b.resources.stone,4100);assert.equal(s.convoys[0].phase,'return');assert.equal(s.convoys[0].cargo.wood,300);assert.equal(E.merchantFree(s,a),3);
E.tick(s,s.convoys[0].end+1);assert.equal(a.resources.wood,3900);assert.equal(E.merchantFree(s,a),4);assert.equal(s.convoys.length,0);assert(s.reports.some(r=>r.kind==='transport'));
m=E.transferResources(s,a,b,{wood:500});E.tick(s,s.last+Math.floor(m.travel/2));E.recallConvoy(s,m.id);assert.equal(s.convoys[0].phase,'return');E.tick(s,s.convoys[0].end+1);assert.equal(a.resources.wood,3900);
m=E.transferResources(s,a,b,{wood:100});E.changeOwner(s,b,'north');E.tick(s,m.end+1);assert.equal(s.convoys[0].cargo.wood,100);E.tick(s,s.convoys[0].end+1);assert.equal(a.resources.wood,3900);
E.changeOwner(s,b,'player');m=E.transferResources(s,a,b,{wood:100});E.updateSettings(s,{resourceTransfers:false});assert.throws(()=>E.transferResources(s,a,b,{wood:1}),/desativadas/);E.finishConvoy(s,m.id);assert.equal(s.convoys[0].cargo.wood,100);E.finishConvoy(s,m.id);assert.equal(a.resources.wood,3900);
E.updateSettings(s,{resourceTransfers:true,transferMarketRequired:false});a.buildings.market=0;assert.equal(E.merchantTotal(s,a),2);
m=E.transferResources(s,a,b,{stone:200});const oldEnd=m.end;E.updateSettings(s,{travelSpeed:s.settings.travelSpeed*2},true);assert(m.end<oldEnd);
let migrated=E.validate(E.clone(s));assert.equal(migrated.convoys.length,1);assert.equal(migrated.convoys[0].cargo.stone,200);assert.equal(migrated.convoys[0].destination.id,b.id);
let legacy=E.clone(s);delete legacy.management;delete legacy.convoys;for(const k of [...Object.keys(E.MANAGEMENT_FIELDS),...Object.keys(E.MANAGEMENT_FLAGS)])delete legacy.settings[k];migrated=E.validate(legacy);assert.equal(migrated.settings.managementAutomation,false);assert.equal(migrated.settings.merchantCapacity,1000);assert.equal(migrated.villages.length,s.villages.length);assert.deepEqual(migrated.villages[0].buildings,s.villages[0].buildings);
({s,a,b}=world());
const g=E.saveGroup(s,'','Fronteira',E.GROUP_COLORS[1],[a.id,b.id,'a1',a.id]);assert.deepEqual(g.villages,[a.id,b.id]);assert.throws(()=>E.saveGroup(s,'','FRONTEIRA','',[a.id]),/Já existe/);
E.saveGroup(s,g.id,'Defesa',E.GROUP_COLORS[2],[b.id]);assert.deepEqual(g.villages,[b.id]);E.updatePlan(s,b.id,{enabled:true});E.changeOwner(s,b,'north');assert.equal(g.villages.length,0);assert(!s.management.plans[b.id]);E.deleteGroup(s,g.id);assert.equal(s.management.groups.length,0);
E.changeOwner(s,b,'player');a.buildings.stable=3;b.buildings.stable=0;const initial=a.resources.wood;
let results=E.batchOrder(s,[a.id,b.id,a.id],'train','heavy',2);assert.equal(results.length,2);assert.equal(results[0].ok,true);assert.equal(results[1].ok,false);assert.equal(a.resources.wood,initial-2*E.TROOPS.heavy.cost[0]);assert.equal(b.queues.train.length,0);
({s,a,b}=world());for(const k of E.KEYS)b.resources[k]=0;
const target=a.troops.spear+3;E.updatePlan(s,a.id,{enabled:true,buildEnabled:true,trainEnabled:true,shipEnabled:true,reserve:100,buildTargets:{castle:2},trainTargets:{spear:target},shipTo:b.id,shipResource:'wood',shipThreshold:1000,shipBatch:500});
E.automationTurn(s);assert.equal(a.queues.build.length,0);assert.equal(s.convoys.length,0);
E.updateSettings(s,{managementAutomation:true,managementInterval:30,managementTrainBatch:2});E.tick(s,s.last+31000);
assert.equal(a.queues.build.length,1);assert.equal(a.queues.train[0].count,2);assert.equal(s.convoys[0].cargo.wood,500);assert(a.resources.wood>=1000);
E.updateSettings(s,{paused:true});const paused=s.last;E.tick(s,paused+120000);assert.equal(a.troops.spear,target-3);assert.equal(s.convoys.length,1);
E.advanceTime(s,120000);assert.equal(s.settings.paused,true);assert.equal(a.buildings.castle,2);assert.equal(a.troops.spear,target);assert.equal(a.queues.train.length,0);assert(a.resources.wood>=1000);assert(s.management.history.some(e=>e.kind==='auto-train'));
E.updateSettings(s,{managementAutomation:false});E.updateSettings(s,{paused:false});E.tick(s,s.last+3600000);assert.equal(a.troops.spear,target);assert.equal(s.convoys.length,0);assert.doesNotThrow(()=>E.validate(s));
console.log('OK: migração, logística, capacidade, ida/retorno, pausa, recall, conquista, regras, grupos, ordens pagas e automação com reservas.');
