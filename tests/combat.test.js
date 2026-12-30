const assert=require('node:assert/strict');
require('../engine.js');const E=OW;
function fresh(){const s=E.fresh(Date.now());E.applyRules(s);E.updateSettings(s,{ai:false,barbarianGrowth:false,bonusGrowth:false,loyaltyRecovery:0});return s;}
const s=fresh(),a=E.current(s),def=E.lookup(s,'a1');
const input={attacker:{troops:{sword:100},tech:{attack:0},smith:0},defender:{troops:{spear:100},tech:{defense:0},wall:0,tower:0,castle:1,owner:'north'},type:'attack'};
const before=JSON.stringify(s),data=JSON.stringify(input);
let r=E.calculateBattle(s,input);const infantryD=r.defense;
const cavalry=E.calculateBattle(s,{...input,attacker:{troops:{light:100}}});
assert(cavalry.defense>infantryD);assert.equal(cavalry.shares.cavalry,1);assert.equal(r.shares.infantry,1);
assert.equal(JSON.stringify(s),before);assert.equal(JSON.stringify(input),data);assert.deepEqual(E.calculateBattle(s,input),r);
E.updateSettings(s,{combatSpecialization:false});assert.equal(E.calculateBattle(s,input).defense,E.calculateBattle(s,{...input,attacker:{troops:{light:100}}}).defense);
assert.equal(E.defenseFactors(s,'spear').cavalry,1);E.updateSettings(s,{combatSpecialization:true});
const assault=E.calculateBattle(s,{...input,tactic:'assault'}),cautious=E.calculateBattle(s,{...input,tactic:'cautious'});
assert(Math.abs(assault.attack-r.attack*1.15)<.001);assert(Math.abs(cautious.attack-r.attack*.9)<.001);
E.updateSettings(s,{battleTactics:false});assert.equal(E.calculateBattle(s,{...input,tactic:'assault'}).attack,r.attack);
E.updateSettings(s,{battleTactics:true,battleLuck:true,luckPercent:10});assert.equal(E.calculateBattle(s,{...input,luck:99}).luck,10);assert.equal(E.calculateBattle(s,{...input,luck:-99}).luck,-10);E.updateSettings(s,{battleLuck:false});
const siege={attacker:{troops:{sword:2000,ram:100,catapult:50,trebuchet:25}},defender:{troops:{spear:50},castle:5,wall:15,buildings:{warehouse:12}},type:'attack',tactic:'siege',siegeTarget:'warehouse'};
r=E.calculateBattle(s,siege);assert(r.won);assert.equal(r.wallAfter,0);assert.equal(r.demolishAfter,7);assert.equal(r.damage,5);
const raid=E.calculateBattle(s,{...siege,type:'raid'});assert.equal(raid.wallAfter,15);assert.equal(raid.demolishAfter,12);
const legacy=E.calculateBattle(s,{...siege,attacker:{troops:{sword:1}},defender:{troops:{spear:1000},wall:15,castle:5,buildings:{warehouse:12}}});assert(!legacy.won);assert.equal(legacy.damage,0);assert.equal(legacy.wallAfter,15);
E.updateSettings(s,{targetedSiege:false});assert.equal(E.calculateBattle(s,siege).damage,0);E.updateSettings(s,{targetedSiege:true});
E.updateSettings(s,{siegeDamage:false});r=E.calculateBattle(s,siege);assert.equal(r.wallDuring,15);assert.equal(r.damage,0);E.updateSettings(s,{siegeDamage:true});
const cap=E.calculateBattle(s,{...siege,siegeTarget:'castle',defender:{...siege.defender,castle:3,buildings:{castle:3}}});assert.equal(cap.demolishAfter,1);
for(const k of Object.keys(E.TROOPS))assert.equal(r.attackerSurvivors[k],r.attackerInitial[k]-r.attackerLosses[k]+r.attackerRecovered[k]);

// Real resolution and preview use precisely the same engine, including siege damage.
a.troops=E.dict(E.TROOPS,1000);def.troops=E.dict(E.TROOPS);def.buildings.warehouse=12;def.buildings.wall=10;
const troops={sword:2000,ram:100,catapult:60};a.troops.sword=10000;
const preview=E.calculateBattle(s,{attacker:E.battleInput(a,troops),defender:E.battleInput(def),type:'attack',tactic:'siege',siegeTarget:'warehouse'});
E.send(s,a,def,troops,'attack',false,{tactic:'siege',siegeTarget:'warehouse'});
let m=s.missions[0];assert.equal(m.tactic,'siege');assert.equal(m.siegeTarget,'warehouse');
E.tick(s,m.end+1);let report=s.reports.find(r=>r.kind==='battle');
assert.deepEqual(report.detail.combat,preview);assert.equal(def.buildings.warehouse,preview.demolishAfter);assert.equal(def.buildings.wall,preview.wallAfter);
E.tick(s,s.missions[0].end+1);

// Loyalty accumulates between campaigns, with a commander consumed only on transfer.
const c=fresh(),home=E.current(c),target=E.lookup(c,'a1'),refuge=E.lookup(c,'a2');home.troops.sword=10000;home.troops.commander=10;target.troops=E.dict(E.TROOPS);target.buildings.wall=0;
E.send(c,home,target,{sword:1000,commander:1},'conquer');m=c.missions[0];E.tick(c,m.end+1);
assert.equal(target.owner,'north');assert.equal(target.loyalty,65);assert.equal(c.missions[0].troops.commander,1);
E.tick(c,c.missions[0].end+1);assert.equal(home.troops.commander,10);
target.troops.spear=100;target.buildings.hospital=10;const refugeeBefore=refuge.troops.spear;
E.send(c,home,target,{sword:3000,commander:2},'conquer');m=c.missions[0];E.tick(c,m.end+1);
assert.equal(target.owner,'player');assert.equal(target.loyalty,100);assert.equal(target.troops.commander,1);assert.equal(target.troops.spear,0);assert.equal(refuge.troops.spear,refugeeBefore+35);
report=c.reports.find(r=>r.kind==='battle');assert(report.detail.combat.conquest.conquered);assert.equal(report.detail.combat.defenderEvacuated,35);assert(c.territoryHistory.some(e=>e.kind==='conquest'));
const neutral=E.lookup(c,'n1');assert.equal(E.calculateBattle(c,{attacker:{troops:{sword:10000,commander:1}},defender:E.battleInput(neutral),type:'conquer'}).conquest.conquered,true);
E.updateSettings(c,{instantNeutralConquest:false});assert.equal(E.calculateBattle(c,{attacker:{troops:{sword:10000,commander:1}},defender:E.battleInput(neutral),type:'conquer'}).conquest.after,65);
target.loyalty=50;E.updateSettings(c,{loyaltyRecovery:2});E.tick(c,c.last+3600000);assert.equal(target.loyalty,52);E.updateSettings(c,{paused:true});E.tick(c,c.last+3600000);assert.equal(target.loyalty,52);E.advanceTime(c,3600000);assert.equal(target.loyalty,54);

// Migration retains old data and in-flight orders, seeds loyalty and balanced tactics.
const old=fresh(),oldHome=E.current(old),oldTarget=E.lookup(old,'n2');
E.send(old,oldHome,oldTarget,{sword:1},'attack');for(const v of old.villages)delete v.loyalty;delete old.missions[0].tactic;delete old.missions[0].siegeTarget;
for(const k of [...Object.keys(E.COMBAT_FLAGS),...Object.keys(E.COMBAT_FIELDS)])delete old.settings[k];
const migrated=E.validate(old);assert.equal(migrated.villages[0].loyalty,100);assert.equal(migrated.missions[0].tactic,'balanced');assert.equal(migrated.missions[0].end,old.missions[0].end);assert.equal(migrated.settings.loyaltyDamage,35);assert.deepEqual(migrated.villages.map(v=>v.troops),old.villages.map(v=>v.troops));
console.log('OK: especializações, formações, sorte, simulação pura, cerco, resultado real idêntico, lealdade, conquista, evacuação, pausa e migração.');
