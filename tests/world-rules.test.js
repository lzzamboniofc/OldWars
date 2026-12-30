const assert=require('node:assert/strict');require('../engine.js');const E=global.OW;
let s=E.fresh(Date.now()),v=E.current(s);
E.updateSettings(s,{ai:false});
assert.equal(E.warehouseBase(0),1200);assert.equal(E.warehouseBase(1),3000);assert.equal(E.warehouseBase(30),1000000);
for(let n=2;n<=30;n++){
 assert(E.warehouseBase(n)>E.warehouseBase(n-1));
 assert(Object.values(E.buildingCost(v,'warehouse',n)).every(c=>c<=E.warehouseBase(n-1)),'warehouse attainable '+n);
}
for(const [k,b] of Object.entries(E.BUILD))assert(Object.values(E.buildingCost(v,k,b.max)).every(c=>c<=1000000),k);
assert.equal(E.buildingPoints(v),Object.values(v.buildings).reduce((a,b)=>a+b,0)*100);
assert.equal(E.buildingProduction(v,s,'lumber'),850);assert.equal(E.grossProduction(v,s).wood,1250);
let old=E.clone(s);old.villages=old.villages.slice(0,10);delete old.specialSeeded;delete old.nextNeutral;for(const a of old.villages){delete a.kind;delete a.bonus;}const original=E.clone(old.villages);
let migrated=E.validate(old);assert.equal(migrated.villages.length,25);assert.equal(migrated.villages.filter(a=>a.kind==='bonus').length,10);
for(let i=0;i<10;i++){const a=migrated.villages[i];assert.equal(a.id,original[i].id);assert.deepEqual(a.buildings,original[i].buildings);assert.deepEqual(a.resources,original[i].resources);}
assert.equal(E.validate(migrated).villages.length,25);assert.equal(new Set(migrated.villages.map(a=>a.x+','+a.y)).size,25);
const barb=s.villages.find(a=>a.kind==='barbarian'), bonus=s.villages.find(a=>a.kind==='bonus'&&a.bonus==='wood');
E.updateSettings(s,{neutralInterval:60,barbarianGrowth:true,bonusGrowth:false,barbarianMaxPoints:E.buildingPoints(barb)+100});
const p=E.buildingPoints(barb),b=E.buildingPoints(bonus);
E.tick(s,s.last+61000);assert.equal(E.buildingPoints(barb),p+100);assert.equal(E.buildingPoints(bonus),b);
E.tick(s,s.last+61000);assert.equal(E.buildingPoints(barb),p+100);assert.equal(E.buildingPoints(bonus),b);
E.updateSettings(s,{barbarianGrowth:false,bonusGrowth:true,bonusMaxPoints:b+200});
E.advanceTime(s,180000);assert.equal(E.buildingPoints(bonus),b+200);
E.updateSettings(s,{paused:true});const before=E.buildingPoints(bonus),next=s.nextNeutral;E.tick(s,s.last+60000);assert.equal(E.buildingPoints(bonus),before);assert.equal(s.nextNeutral,next+60000);
E.updateSettings(s,{paused:false,bonusGrowth:false,autoSpawn:true,neutralSpawnCap:100,bonusSpawnChance:100});let n=s.villages.length;E.tick(s,s.last+61000);assert.equal(s.villages.length,n+1);assert.equal(s.villages.at(-1).kind,'bonus');
E.updateSettings(s,{autoSpawn:false});n=s.villages.length;E.tick(s,s.last+121000);assert.equal(s.villages.length,n);
const copy=E.clone(v);E.setVillageKind(copy,'wood');assert.equal(E.production(copy,s).wood,E.production(v,s).wood*1.3);
E.setVillageKind(copy,'storage');copy.buildings.warehouse=30;assert.equal(E.capacity(copy,s),1300000);
E.setVillageKind(copy,'build');assert.equal(E.buildingTime(s,'castle',2,copy),Math.ceil(E.BUILD.castle.time*1.33/s.settings.buildSpeed/1.3*1000));
E.setVillageKind(copy,'train');assert(E.trainingTime(s,copy,'spear')<E.trainingTime(s,v,'spear'));
E.setVillageKind(copy,'research');assert(E.researchTime(s,2,copy)<E.researchTime(s,2,v));
E.updateSettings(s,{bonusEffects:false});assert.equal(E.bonusMultiplier(copy,s,'research'),1);
E.updateSettings(s,{bonusEffects:true,troopUpkeep:false,hideoutProtection:false});assert.equal(E.upkeep(v,s),0);assert.equal(E.protectedResources(v,s),0);
E.updateSettings(s,{allowAttack:false,allowRaid:false,allowSpy:false,allowConquer:false,allowSupport:false,allowMarket:false});
v.buildings.market=1;assert.throws(()=>E.trade(s,v,'wood','iron',1),/desativado/);
for(const type of ['attack','raid','spy','conquer','support'])assert.throws(()=>E.send(s,v,barb,{spear:1},type),/desativada/);
E.updateSettings(s,{allowAttack:true});v.troops.sword=10000;E.send(s,v,barb,{sword:100},'attack');E.updateSettings(s,{allowAttack:false});E.tick(s,s.missions[0].end+1);assert.equal(s.missions[0].phase,'return');E.tick(s,s.missions[0].end+1);assert.equal(v.troops.sword,10000);
E.updateSettings(s,{allowConquer:true});v.troops.commander=10;E.send(s,v,bonus,{sword:500,commander:1},'conquer');E.tick(s,s.missions[0].end+1);assert.equal(bonus.owner,'player');assert.equal(bonus.kind,'bonus');assert.equal(bonus.bonus,'wood');assert.equal(E.bonusMultiplier(bonus,s,'wood'),1.3);
E.updateSettings(s,{allowRaid:true,lootEnabled:false});const rival=E.lookup(s,'n3');E.send(s,v,rival,{sword:1000},'raid');E.tick(s,s.missions[0].end+1);assert(s.missions.every(m=>E.sum(m.loot)===0));
console.log('OK: capacidade de 1 milhão e progressão alcançável; migração idempotente, aldeias especiais, evolução e pausa, surgimento, todos os bônus e regras de missões.');
