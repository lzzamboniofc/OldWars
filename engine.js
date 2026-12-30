/* OldWars • Motor de simulação independente da interface e do armazenamento. */
(function(root){
'use strict';
const RES={
 wood:{name:'Madeira',icon:'🪵',short:'MAD'},stone:{name:'Pedra',icon:'◆',short:'PED'},iron:{name:'Ferro',icon:'⛓',short:'FER'},food:{name:'Alimento',icon:'🌾',short:'ALI'},gold:{name:'Ouro',icon:'◉',short:'OUR'}
};
const BUILD={
 castle:{name:'Castelo',icon:'♜',description:'Governa a aldeia, desbloqueia construções e gera ouro e defesa base.',cost:[110,130,70,45,0],time:60,max:30,req:{}},
 lumber:{name:'Serraria',icon:'🪓',description:'Produz madeira dos bosques.',cost:[60,40,20,25,0],time:30,max:30,req:{}},
 quarry:{name:'Pedreira',icon:'⛏',description:'Extrai pedra para fortificações.',cost:[55,60,25,20,0],time:30,max:30,req:{}},
 mine:{name:'Mina de ferro',icon:'⚒',description:'Fornece ferro para armas e armaduras.',cost:[65,75,35,20,0],time:35,max:30,req:{}},
 farm:{name:'Fazenda',icon:'🌾',description:'Gera alimentos e sustenta a população militar.',cost:[70,45,20,30,0],time:30,max:30,req:{}},
 warehouse:{name:'Armazém',icon:'▤',description:'Amplia a capacidade dos recursos e do ouro.',cost:[100,80,45,30,0],time:45,max:30,req:{}},
 barracks:{name:'Quartel',icon:'⚔',description:'Recruta soldados de infantaria e arqueiros.',cost:[125,90,95,40,0],time:65,max:20,req:{castle:1}},
 stable:{name:'Estábulo',icon:'♞',description:'Recruta cavalaria e batedores.',cost:[170,120,130,60,10],time:90,max:20,req:{castle:3,barracks:2}},
 workshop:{name:'Oficina de cerco',icon:'⚙',description:'Constrói armas para romper muralhas.',cost:[200,200,180,65,20],time:120,max:20,req:{castle:4,barracks:3}},
 academy:{name:'Academia',icon:'📖',description:'Pesquisa tecnologias de ataque, defesa e logística.',cost:[150,140,90,60,15],time:90,max:20,req:{castle:2}},
 smith:{name:'Ferreiro',icon:'⚒',description:'Aumenta em 2% o ataque e a defesa por nível.',cost:[145,130,145,50,10],time:80,max:20,req:{castle:2}},
 wall:{name:'Muralha',icon:'▥',description:'Cada nível oferece um bônus de 12% à defesa.',cost:[100,180,60,25,0],time:55,max:20,req:{castle:1}},
 market:{name:'Mercado',icon:'⚖',description:'Troca recursos com comerciantes neutros.',cost:[150,100,80,50,10],time:70,max:20,req:{castle:2}},
 tower:{name:'Torre de vigia',icon:'♜',description:'Reforça a defesa e dificulta espionagem inimiga; reduz perdas dos seus batedores.',cost:[90,160,70,35,0],time:70,max:20,req:{castle:2}},
 embassy:{name:'Embaixada',icon:'⚑',description:'Permite fundar tribos, enviar propostas diplomáticas e oferecer presentes, conforme as regras do mundo.',cost:[125,100,65,60,15],time:80,max:20,req:{castle:2}},
 hospital:{name:'Hospital',icon:'✚',description:'Recupera 3,5% das baixas por nível, até o máximo de 35%, quando a regra está ativa.',cost:[150,120,70,100,10],time:90,max:20,req:{castle:3}},
 treasury:{name:'Tesouraria',icon:'◈',description:'Aumenta a produção de ouro.',cost:[100,180,90,40,20],time:85,max:20,req:{castle:2}},
 hideout:{name:'Esconderijo',icon:'▣',description:'Protege 200 unidades de cada recurso por nível contra saques, quando a regra está ativa.',cost:[80,120,40,30,0],time:50,max:20,req:{castle:1}}
};
const TROOPS={
 spear:{name:'Lanceiro',icon:'⚔',atk:22,def:45,speed:16,loot:25,food:1,cost:[25,15,30,15,0],time:16,req:{barracks:1}},
 sword:{name:'Espadachim',icon:'🗡',atk:46,def:38,speed:13,loot:30,food:1,cost:[35,20,55,22,0],time:24,req:{barracks:1}},
 archer:{name:'Arqueiro',icon:'➶',atk:38,def:50,speed:14,loot:20,food:1,cost:[55,18,30,20,0],time:25,req:{barracks:2}},
 crossbow:{name:'Besteiro',icon:'🏹',atk:65,def:45,speed:12,loot:22,food:2,cost:[65,25,75,30,2],time:34,req:{barracks:4}},
 scout:{name:'Batedor',icon:'♙',atk:5,def:15,speed:36,loot:0,food:1,cost:[40,20,45,35,3],time:26,req:{stable:1}},
 light:{name:'Cavalaria leve',icon:'♞',atk:105,def:55,speed:26,loot:70,food:3,cost:[90,45,100,80,5],time:45,req:{stable:1}},
 heavy:{name:'Cavalaria pesada',icon:'♞',atk:145,def:130,speed:19,loot:55,food:4,cost:[125,65,165,105,10],time:65,req:{stable:3}},
 royal:{name:'Cavaleiro real',icon:'♛',atk:210,def:180,speed:17,loot:80,food:5,cost:[160,100,220,150,25],time:90,req:{stable:5,castle:6}},
 ram:{name:'Aríete',icon:'⚒',atk:75,def:35,speed:8,loot:0,food:4,cost:[200,90,125,65,12],time:80,req:{workshop:1}},
 catapult:{name:'Catapulta',icon:'⚙',atk:125,def:35,speed:7,loot:0,food:5,cost:[250,160,180,85,20],time:110,req:{workshop:2}},
 trebuchet:{name:'Trebuchet',icon:'⚙',atk:230,def:50,speed:6,loot:0,food:7,cost:[400,220,250,120,35],time:155,req:{workshop:5}},
 commander:{name:'Comandante',icon:'♚',atk:130,def:130,speed:12,loot:0,food:8,cost:[300,300,300,200,150],time:180,req:{castle:5,academy:2}}
};
const TECH_MAX=10;
const TECH={
 attack:{name:'Doutrina ofensiva',icon:'⚔',description:'+8% de ataque por nível.',cost:[160,100,180,80,25]},
 defense:{name:'Doutrina defensiva',icon:'🛡',description:'+8% de defesa por nível.',cost:[130,180,140,80,25]},
 logistics:{name:'Logística',icon:'⚑',description:'+10% de velocidade e saque por nível.',cost:[170,120,120,100,25]}
};
const BASE_BUILD=JSON.parse(JSON.stringify(BUILD)), BASE_TROOPS=JSON.parse(JSON.stringify(TROOPS));
const OWNERS={player:{name:'Casa do jogador',color:'#d9b66d'},north:{name:'Casa de Vargan',color:'#7f9fb0'},east:{name:'Ordem de Brumaforte',color:'#b47667'},neutral:{name:'Terras livres',color:'#8a9970'}};
const BONUSES={
 wood:{name:'Bosque ancestral',label:'Produção de madeira',icon:'🪵'},stone:{name:'Pedra da serra',label:'Produção de pedra',icon:'◆'},iron:{name:'Veios de ferro',label:'Produção de ferro',icon:'⛓'},food:{name:'Terras férteis',label:'Produção de alimento',icon:'🌾'},gold:{name:'Veios dourados',label:'Produção de ouro',icon:'◉'},production:{name:'Celeiro do reino',label:'Produção de todos os recursos',icon:'✦'},storage:{name:'Cofres antigos',label:'Capacidade de armazenamento',icon:'▤'},build:{name:'Mestres construtores',label:'Velocidade de construção',icon:'⚒'},train:{name:'Campo marcial',label:'Velocidade de recrutamento',icon:'⚔'},research:{name:'Sábios do vale',label:'Velocidade de pesquisa',icon:'📖'}
};
const RIVALS=['north','east'];
const AI_PERSONALITIES={
 aggressive:{name:'Agressivo',description:'Prioriza tropas ofensivas, ataques e cercos.',attack:.95,defense:.5,economy:.7,expand:.75,force:.68,risk:1.45,units:{sword:4,light:4,crossbow:3,heavy:2,royal:2,ram:1,catapult:1,trebuchet:1,spear:1,archer:1}},
 defensive:{name:'Defensivo',description:'Prioriza muralhas, torres, defesa e reforços.',attack:.35,defense:1.5,economy:.9,expand:.45,force:.35,risk:2.1,units:{spear:5,archer:5,heavy:3,sword:1,crossbow:1}},
 economic:{name:'Econômico',description:'Prioriza produção, armazenamento e saques favoráveis.',attack:.45,defense:.7,economy:1.7,expand:.65,force:.45,risk:1.9,units:{spear:3,archer:2,light:4,sword:2}},
 expansionist:{name:'Expansionista',description:'Prioriza comandantes, conquistas neutras e aldeias de bônus.',attack:.65,defense:.8,economy:1,expand:1.6,force:.62,risk:1.6,units:{sword:4,light:3,heavy:2,spear:2,archer:2,ram:1}},
 balanced:{name:'Equilibrado',description:'Alterna desenvolvimento, ataque, defesa e expansão.',attack:.7,defense:1,economy:1,expand:1,force:.55,risk:1.75,units:{spear:3,sword:3,archer:3,light:2,heavy:2,crossbow:2,ram:1}}
};
const AI_DEFAULT_PROFILE={north:'expansionist',east:'aggressive'};
const AI_FIELDS={aiMaxVillages:[1,1000,1],aiActionsPerHouse:[1,20,1],aiMaxMissions:[1,20,1],aiRadius:[1,100,1],aiGarrison:[0,90,1],aiConquestCooldown:[0,86400,1],aiPlayerCooldown:[0,86400,1]};
const AI_FLAGS={aiExpansion:true,aiAttackPlayer:true,aiRivalWars:true,aiPlayerConquest:false,aiRivalConquest:true,aiProtectLast:true,aiSpying:true,aiReinforce:true,aiResearch:true};
const MAP_FLAGS={territoryInfluence:true,progressiveSpawn:true};
const MAP_FIELDS={influenceRadius:[1,16,1],contestPercent:[0,60,1],frontierRadius:[1,16,1]};
const COMBAT_FLAGS={combatSpecialization:true,battleTactics:true,battleLuck:false,loyaltyConquest:true,instantNeutralConquest:true,targetedSiege:true};
const COMBAT_FIELDS={specializationPercent:[0,200,1],luckPercent:[0,50,1],loyaltyDamage:[1,100,1],loyaltyRecovery:[0,100],siegeMaxLevels:[1,20,1]};
const MANAGEMENT_FLAGS={resourceTransfers:true,transferMarketRequired:true,managementAutomation:false};
const MANAGEMENT_FIELDS={merchantCapacity:[1,1000000,1],merchantsPerLevel:[1,100,1],merchantSpeed:[1,1000],managementInterval:[30,86400,1],managementMaxVillages:[1,100,1],managementTrainBatch:[1,100000,1]};
const DIPLO_FLAGS={diplomacyEnabled:true,tribesEnabled:true,diplomacyAI:false,diplomacyEmbassyRequired:true,alliedSupport:true,diplomacyWarRequired:false};
const DIPLO_FIELDS={diplomacyEmbassyLevel:[1,20,1],diplomacyResponseSeconds:[10,86400,1],diplomacyCooldown:[0,86400,1],diplomacyTruceHours:[1,168,1],diplomacyOfferHours:[1,168,1],diplomacyInterval:[60,86400,1],diplomacyAcceptance:[-100,100,1],diplomacyGiftRate:[1,100000,1]};
const RULE_DEFAULTS={...DIPLO_FLAGS,...AI_FLAGS,...MAP_FLAGS,...COMBAT_FLAGS,...MANAGEMENT_FLAGS,barbarianGrowth:true,bonusGrowth:true,bonusEffects:true,autoSpawn:false,allowAttack:true,allowRaid:true,allowSpy:true,allowConquer:true,allowSupport:true,allowMarket:true,lootEnabled:true,siegeDamage:true,hospitalRecovery:true,hideoutProtection:true,troopUpkeep:true};
const RULE_FIELDS={neutralInterval:[60,86400,1],barbarianMaxPoints:[100,42000,1],bonusMaxPoints:[100,42000,1],bonusEffectPercent:[0,200],neutralSpawnCap:[1,1000,1],bonusSpawnChance:[0,100,1]};
const POINTS={building:100,troop:3,tech:200};
const KEYS=Object.keys(RES), WIDTH=48, HEIGHT=36, PLAYER='player',SECTOR_SIZE=12;
const REGION_NAMES=['Bosques de Vargan','Marcas do Norte','Serra da Névoa','Lago de Arven','Vale do Carvalho','Campos de Ferro','Montes de Bruma','Caminho do Lobo','Terras do Sul','Planícies de Âmbar','Rochedos do Sol','Fronteira Oriental'];
const REGIONS=Array.from({length:12},(_,i)=>({id:String.fromCharCode(65+i%4)+(1+Math.floor(i/4)),name:REGION_NAMES[i],x:i%4*SECTOR_SIZE,y:Math.floor(i/4)*SECTOR_SIZE}));
function regionAt(x,y){return REGIONS[Math.floor(y/SECTOR_SIZE)*4+Math.floor(x/SECTOR_SIZE)];}

const int=(x,min=0,max=1e9)=>Math.max(min,Math.min(max,Math.trunc(Number.isFinite(+x)?+x:min)));
const dict=(obj,val=0)=>Object.fromEntries(Object.keys(obj).map(k=>[k,val]));
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const costObj=(a,m=1)=>Object.fromEntries(KEYS.map((k,i)=>[k,Math.ceil(a[i]*m)]));
const clone=o=>JSON.parse(JSON.stringify(o));
function applyRules(s){
  Object.keys(BUILD).forEach(k=>Object.assign(BUILD[k],clone(BASE_BUILD[k])));
  Object.keys(TROOPS).forEach(k=>Object.assign(TROOPS[k],clone(BASE_TROOPS[k])));
  for(const [kind,defs] of [['build',BUILD],['troops',TROOPS]])for(const [k,r] of Object.entries(s.rules?.[kind]||{})){
    if(!Object.hasOwn(defs,k)||!r||typeof r!=='object')continue;
    for(const field of kind==='troops'?['atk','def','speed','loot','food','time']:['time'])if(Number.isFinite(+r[field]))defs[k][field]=int(r[field],['speed','time'].includes(field)?1:0,1000000);
    if(Array.isArray(r.cost)&&r.cost.length===5)defs[k].cost=r.cost.map(x=>int(x,0,100000000));
  }
}
const WORLD_DEFAULTS={world:'Terras de Auren',productionSpeed:5,buildSpeed:5,trainSpeed:5,researchSpeed:5,travelSpeed:10,ai:true,paused:false,aiAttacks:true,aiInterval:180,aiChance:28,aiTraining:5,aiMaxLevel:8,aiMaxVillages:8,aiActionsPerHouse:4,aiMaxMissions:3,aiRadius:18,aiGarrison:25,aiConquestCooldown:1800,aiPlayerCooldown:900,buildQueue:3,trainQueue:5,storageMultiplier:1,upkeepMultiplier:1,attackMultiplier:1,defenseMultiplier:1,lootMultiplier:1,woodMultiplier:1,stoneMultiplier:1,ironMultiplier:1,foodMultiplier:1,goldMultiplier:1,...RULE_DEFAULTS,neutralInterval:600,barbarianMaxPoints:3500,bonusMaxPoints:5500,bonusEffectPercent:30,neutralSpawnCap:60,bonusSpawnChance:20,influenceRadius:6,contestPercent:18,frontierRadius:5,specializationPercent:100,luckPercent:10,loyaltyDamage:35,loyaltyRecovery:2,siegeMaxLevels:5,merchantCapacity:1000,merchantsPerLevel:2,merchantSpeed:20,managementInterval:120,managementMaxVillages:20,managementTrainBatch:100,diplomacyEmbassyLevel:1,diplomacyResponseSeconds:120,diplomacyCooldown:300,diplomacyTruceHours:6,diplomacyOfferHours:12,diplomacyInterval:900,diplomacyAcceptance:15,diplomacyGiftRate:100};
const WORLD_FIELDS={
 productionSpeed:[.1,1000],buildSpeed:[.1,1000],trainSpeed:[.1,1000],researchSpeed:[.1,1000],travelSpeed:[.1,1000],
 aiInterval:[30,86400,1],aiChance:[0,100,1],aiTraining:[0,10000,1],aiMaxLevel:[1,30,1],buildQueue:[1,30,1],trainQueue:[1,30,1],
 storageMultiplier:[1,1000],upkeepMultiplier:[0,100],attackMultiplier:[0,100],defenseMultiplier:[0,100],lootMultiplier:[0,100],
 woodMultiplier:[0,100],stoneMultiplier:[0,100],ironMultiplier:[0,100],foodMultiplier:[0,100],goldMultiplier:[0,100]
};
function normalizeSettings(raw={}){
 const s={...WORLD_DEFAULTS,...raw};s.world=String(s.world||WORLD_DEFAULTS.world).slice(0,50);
 if(raw.researchSpeed==null&&raw.buildSpeed!=null)s.researchSpeed=raw.buildSpeed;
 for(const [k,[min,max,whole]] of Object.entries({...WORLD_FIELDS,...RULE_FIELDS,...AI_FIELDS,...MAP_FIELDS,...COMBAT_FIELDS,...MANAGEMENT_FIELDS,...DIPLO_FIELDS})){
  let n=Number(s[k]);if(s[k]==null||!Number.isFinite(n))n=WORLD_DEFAULTS[k];s[k]=Math.max(min,Math.min(max,whole?Math.trunc(n):n));
 }
 for(const k of ['ai','paused','aiAttacks',...Object.keys(RULE_DEFAULTS)])s[k]=!!s[k];
 return s;
}
const setting=(s,k)=>s?.settings?.[k]??WORLD_DEFAULTS[k];
function rescaleQueues(s,previous){
 for(const v of s.villages)for(const [type,key] of [['build','buildSpeed'],['train','trainSpeed'],['research','researchSpeed']]){
  const ratio=previous[key]/s.settings[key];if(ratio===1)continue;
  let start=s.last;for(const q of v.queues[type]){
   const remain=Math.max(1,q.end-Math.max(q.start,s.last));q.start=start;q.end=start+Math.max(1,Math.ceil(remain*ratio));start=q.end;
  }
 }
 const ratio=previous.travelSpeed/s.settings.travelSpeed;if(ratio!==1)for(const m of [...s.missions,...(s.convoys||[])]){
  const remaining=Math.max(1,m.end-s.last);m.start=s.last-Math.round(Math.max(0,s.last-m.start)*ratio);m.end=s.last+Math.max(1,Math.round(remaining*ratio));m.travel=Math.max(3000,Math.round(m.travel*ratio));if(m.type==='transport')m.speed/=ratio;
 }
}
function updateSettings(s,overrides,retime=false){
 const previous=normalizeSettings(s.settings);s.settings=normalizeSettings({...previous,...overrides});
 if(retime)rescaleQueues(s,previous);
 if(previous.aiInterval!==s.settings.aiInterval||previous.ai!==s.settings.ai)s.nextAI=s.last+s.settings.aiInterval*1000;
 if(previous.neutralInterval!==s.settings.neutralInterval||['barbarianGrowth','bonusGrowth','autoSpawn'].some(k=>previous[k]!==s.settings[k]))s.nextNeutral=s.last+s.settings.neutralInterval*1000;
 if(s.diplomacy&&(previous.diplomacyInterval!==s.settings.diplomacyInterval||previous.diplomacyAI!==s.settings.diplomacyAI))s.diplomacy.next=s.last+s.settings.diplomacyInterval*1000;
 if(s.management&&(previous.managementInterval!==s.settings.managementInterval||previous.managementAutomation!==s.settings.managementAutomation))s.management.next=s.last+s.settings.managementInterval*1000;
 for(const v of s.villages)for(const k of KEYS)v.resources[k]=Math.min(capacity(v,s),Math.max(0,v.resources[k]));
 return s.settings;
}
function advanceTime(s,ms){
 const amount=int(ms,1,86400000),base=s.last,paused=s.settings.paused,known=new Set(s.reports.map(r=>r.id));
 s.settings.paused=false;try{tick(s,base+amount);}finally{s.settings.paused=paused;}
 const offset=s.last-base;
 for(const e of s.territoryHistory||[])e.at=Math.min(base,e.at);
 for(const v of s.villages)for(const qs of Object.values(v.queues))for(const q of qs){q.start-=offset;q.end-=offset;}
 for(const m of [...s.missions,...(s.convoys||[])]){m.start-=offset;m.end-=offset;}
 if(s.diplomacy){shiftDiplomacy(s,-offset);for(const r of Object.values(s.diplomacy.relations))r.changed=Math.min(base,r.changed);for(const q of s.diplomacy.offers){q.created=Math.min(base,q.created);q.closed=Math.max(0,Math.min(base,q.closed));}for(const h of s.diplomacy.history)h.at=Math.min(base,h.at);}
 if(s.management){s.management.next-=offset;for(const e of s.management.history)e.at=Math.min(base,e.at);for(const p of Object.values(s.management.plans))p.lastAt=Math.min(base,p.lastAt);}
 for(const r of s.reports)if(!known.has(r.id))r.at=base;
 for(const h of s.aiHistory||[])h.at=Math.min(base,h.at);
 for(const data of Object.values(s.aiIntel||{}))for(const intel of Object.values(data))intel.at=Math.max(0,intel.at-offset);
 for(const data of Object.values(s.aiStats||{}))for(const k of ['lastAction','lastConquestOrder','lastPlayerAttack'])if(data[k])data[k]=Math.max(0,data[k]-offset);
 s.nextAI-=offset;s.nextNeutral-=offset;s.last=base;
}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function village(id,name,x,y,owner=PLAYER,lv=1){
 const buildings=dict(BUILD); for(const k of ['castle','lumber','quarry','mine','farm','warehouse','barracks','wall','hideout']) buildings[k]=lv;
 if(lv>=3){buildings.stable=1;buildings.academy=1;buildings.market=1;buildings.smith=1;}
 return {id,name,x,y,owner,loyalty:100,kind:owner==='neutral'?'barbarian':'normal',bonus:null,buildings,resources:{wood:650*lv,stone:600*lv,iron:550*lv,food:700*lv,gold:80*lv},troops:{...dict(TROOPS),spear:25*lv,sword:15*lv,archer:8*lv},tech:dict(TECH),queues:{build:[],train:[],research:[]}};
}
function fresh(now=Date.now()){
 const vs=[village('home','Valedoferro',9,7),village('n1','Bosque Cinzento',7,6,'neutral',1),village('n2','Ponte dos Corvos',12,8,'neutral',1),village('n3','Vila de Pedra',4,10,'neutral',2),village('n4','Vales do Sul',14,12,'neutral',2),village('n5','Carvalhal',10,3,'neutral',1),village('a1','Forte Vargan',3,3,'north',3),village('a2','Vigia do Norte',5,5,'north',2),village('b1','Brumaforte',15,4,'east',3),village('b2','Campos de Arven',15,8,'east',2)];
 for(const v of vs.filter(v=>v.owner==='neutral')){v.troops.spear=Math.floor(v.troops.spear*.35);v.troops.sword=Math.floor(v.troops.sword*.25);v.troops.archer=0;v.buildings.wall=0;}
 const s={version:1,rules:{},profile:{name:'Lorde Lucas',house:'Casa Valedoferro'},settings:normalizeSettings(),villages:vs,selected:'home',missions:[],reports:[],logs:[],last:now,nextAI:now+180000,nextNeutral:now+600000,neutralRevision:0,specialSeeded:false,territoryHistory:[]};seedSpecialVillages(s);initializeAI(s);initializeManagement(s);initializeDiplomacy(s);return s;
}
const lookup=(s,id)=>s.villages.find(v=>v.id===id);
const own=(s)=>s.villages.filter(v=>v.owner===PLAYER);
const current=s=>own(s).find(v=>v.id===s.selected)||own(s)[0]||s.villages[0];
const ownerName=(s,o)=>o===PLAYER?s.profile.house:OWNERS[o]?.name||'Desconhecido';
const level=(v,k)=>v.buildings[k]||0;
const warehouseBase=n=>{n=int(n,0,BUILD.warehouse.max);return 1200+1800*n+Math.round(944800*Math.pow(Math.max(0,n-1)/29,4));};
const bonusMultiplier=(v,s,key)=>v?.kind==='bonus'&&Object.hasOwn(BONUSES,v.bonus)&&setting(s,'bonusEffects')&&(v.bonus===key||(v.bonus==='production'&&KEYS.includes(key)))?1+setting(s,'bonusEffectPercent')/100:1;
const capacity=(v,s)=>Math.floor(warehouseBase(level(v,'warehouse'))*setting(s,'storageMultiplier')*bonusMultiplier(v,s,'storage')+1e-7);
const upkeep=(v,s)=>setting(s,'troopUpkeep')?Object.keys(TROOPS).reduce((n,k)=>n+(v.troops[k]||0)*TROOPS[k].food,0)*.25*setting(s,'upkeepMultiplier'):0;
const BASE_INCOME={wood:80,stone:80,iron:70,food:110,gold:6};
const PRODUCERS={lumber:{resource:'wood',perLevel:170},quarry:{resource:'stone',perLevel:155},mine:{resource:'iron',perLevel:145},farm:{resource:'food',perLevel:200},treasury:{resource:'gold',perLevel:22},castle:{resource:'gold',perLevel:3}};
const incomeFactor=(v,s,r)=>setting(s,'productionSpeed')*setting(s,r+'Multiplier')*bonusMultiplier(v,s,r);
const buildingProduction=(v,s,k,n=level(v,k))=>PRODUCERS[k]?n*PRODUCERS[k].perLevel*incomeFactor(v,s,PRODUCERS[k].resource):0;
function grossProduction(v,s){const p=Object.fromEntries(KEYS.map(k=>[k,BASE_INCOME[k]*incomeFactor(v,s,k)]));for(const [k,d] of Object.entries(PRODUCERS))p[d.resource]+=buildingProduction(v,s,k);return p;}
function production(v,s){const p=grossProduction(v,s);p.food-=upkeep(v,s)*setting(s,'productionSpeed');return p;}
const protectedResources=(v,s)=>setting(s,'hideoutProtection')?level(v,'hideout')*200:0;
const missionAllowed=(s,type)=>!!setting(s,({attack:'allowAttack',raid:'allowRaid',spy:'allowSpy',conquer:'allowConquer',support:'allowSupport'})[type]);
const canPay=(v,c)=>KEYS.every(k=>v.resources[k]+1e-7>=(c[k]||0));
const pay=(v,c)=>KEYS.forEach(k=>v.resources[k]-=(c[k]||0));
const reqMet=(v,r)=>Object.entries(r).every(([k,n])=>level(v,k)>=n);
const reqText=r=>Object.entries(r).map(([k,n])=>BUILD[k].name+' '+n).join(', ')||'Nenhum';
const buildingCost=(v,k,target=level(v,k)+1)=>costObj(BUILD[k].cost,Math.pow(1.42,Math.min(target-1,14))*Math.pow(1.20,Math.max(target-15,0)));
const trainingCost=(k,n)=>costObj(TROOPS[k].cost,n);
const researchCost=(v,k,target=v.tech[k]+1)=>costObj(TECH[k].cost,Math.pow(1.65,target-1));
const researchLimit=v=>level(v,'academy')>0?Math.min(TECH_MAX,level(v,'academy')+1):0;
const buildingTime=(s,k,target,v=null)=>Math.ceil(BUILD[k].time*Math.pow(1.33,target-1)/setting(s,'buildSpeed')/bonusMultiplier(v,s,'build')*1000);
const trainingTime=(s,v,k,n=1)=>Math.ceil(TROOPS[k].time*n/setting(s,'trainSpeed')/bonusMultiplier(v,s,'train')/(1+Math.max(...Object.keys(TROOPS[k].req).map(k=>level(v,k)-1),0)*.06)*1000);
const researchTime=(s,target,v=null)=>Math.ceil(120*Math.pow(1.4,target-1)*1000/setting(s,'researchSpeed')/bonusMultiplier(v,s,'research'));
const buildingPoints=v=>Object.keys(BUILD).reduce((n,k)=>n+level(v,k)*POINTS.building,0);
const points=v=>buildingPoints(v)+sum(v.troops)*POINTS.troop+sum(v.tech)*POINTS.tech;
function log(s,text,at=s.last){s.logs.unshift({id:uid(),text,at});s.logs=s.logs.slice(0,200);}
function report(s,title,text,kind='system',detail=null,at=s.last){s.reports.unshift({id:uid(),title,text,kind,detail,at,read:false});s.reports=s.reports.slice(0,120);}
function ensurePlayer(v){if(!v||v.owner!==PLAYER)throw Error('Escolha uma aldeia da sua casa.');}
function enqueueBuild(s,v,k,ai=false){if(!ai)ensurePlayer(v);else if(!RIVALS.includes(v?.owner))throw Error('Aldeia rival inválida.');const b=BUILD[k];if(!b)throw Error('Edifício inválido.');if(v.queues.build.length>=setting(s,'buildQueue'))throw Error('A fila de construção está cheia.');if(!reqMet(v,b.req))throw Error('Requisitos: '+reqText(b.req));const target=level(v,k)+1+v.queues.build.filter(q=>q.key===k).length;if(target>b.max)throw Error('Nível máximo atingido.');const c=buildingCost(v,k,target);if(!canPay(v,c))throw Error('Recursos insuficientes.');pay(v,c);const dur=buildingTime(s,k,target,v);const start=Math.max(s.last,v.queues.build.at(-1)?.end||0);v.queues.build.push({id:uid(),key:k,target,start,end:start+dur,cost:c});}
function enqueueTrain(s,v,k,n,ai=false){if(!ai)ensurePlayer(v);else if(!RIVALS.includes(v?.owner))throw Error('Aldeia rival inválida.');const t=TROOPS[k];n=int(n,0,100000);if(!t||n<1)throw Error('Informe uma quantidade válida.');if(v.queues.train.length>=setting(s,'trainQueue'))throw Error('A fila de recrutamento está cheia.');if(!reqMet(v,t.req))throw Error('Requisitos: '+reqText(t.req));const c=trainingCost(k,n);if(!canPay(v,c))throw Error('Recursos insuficientes.');pay(v,c);const dur=trainingTime(s,v,k,n);const start=Math.max(s.last,v.queues.train.at(-1)?.end||0);v.queues.train.push({id:uid(),key:k,count:n,start,end:start+dur,cost:c});}
function enqueueResearch(s,v,k,ai=false){if(!ai)ensurePlayer(v);else if(!RIVALS.includes(v?.owner))throw Error('Aldeia rival inválida.');if(!TECH[k]||level(v,'academy')<1)throw Error('Construa uma academia.');if(v.queues.research.length)throw Error('Uma pesquisa já está em andamento.');if(v.tech[k]>=researchLimit(v))throw Error('Evolua a academia ou alcance máximo.');const cost=researchCost(v,k);if(!canPay(v,cost))throw Error('Recursos insuficientes.');pay(v,cost);v.queues.research.push({id:uid(),key:k,target:v.tech[k]+1,start:s.last,end:s.last+researchTime(s,v.tech[k]+1,v),cost});}
function cancel(s,v,type,id,refund=true){const qs=v.queues[type];if(!qs)return;const i=qs.findIndex(q=>q.id===id);if(i<0)return;const q=qs[i], shift=q.end-Math.max(q.start,s.last);qs.splice(i,1);if(refund)KEYS.forEach(k=>v.resources[k]=Math.min(capacity(v,s),v.resources[k]+Math.floor(q.cost[k]*.8)));for(let j=i;j<qs.length;j++){const x=qs[j];x.start-=shift;x.end-=shift;if(type==='build'&&x.key===q.key)x.target--;}}
function complete(s,v,type,q){if(type==='build'){v.buildings[q.key]=Math.max(v.buildings[q.key],q.target);if(v.owner===PLAYER)report(s,'Construção concluída',BUILD[q.key].name+' alcançou o nível '+q.target+' em '+v.name+'.','build');}else if(type==='train'){v.troops[q.key]+=q.count;if(v.owner===PLAYER)report(s,'Recrutamento concluído',q.count+' × '+TROOPS[q.key].name+' chegaram a '+v.name+'.','train');}else{v.tech[q.key]=Math.max(v.tech[q.key],q.target);if(v.owner===PLAYER)report(s,'Pesquisa concluída',TECH[q.key].name+' alcançou o nível '+q.target+'.','research');}}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function travelTime(s,a,b,t){let speed=Math.min(...Object.keys(t).filter(k=>t[k]>0).map(k=>TROOPS[k].speed));if(!Number.isFinite(speed))return 0;return Math.max(3000,Math.round(distance(a,b)*3600000/speed/s.settings.travelSpeed/(1+a.tech.logistics*.1)));}
function send(s,from,to,units,type='raid',ai=false,options={}){if(!ai)ensurePlayer(from);if(!to||!from||to.id===from.id)throw Error('Destino inválido.');if(!['raid','attack','conquer','spy','support'].includes(type))throw Error('Missão inválida.');if(!missionAllowed(s,type))throw Error('Esta missão está desativada nas regras do jogo.');if(!diplomaticMissionAllowed(s,from.owner,to.owner,type))throw Error(diplomacyBlockReason(s,from.owner,to.owner,type));const t=dict(TROOPS);for(const k of Object.keys(t)){t[k]=int(units[k],0,1e7);if(t[k]>from.troops[k])throw Error('Tropas insuficientes: '+TROOPS[k].name);}if(!sum(t))throw Error('Selecione ao menos uma unidade.');if(type==='spy'&&(t.scout===0||sum(t)!==t.scout))throw Error('Espionagem exige apenas batedores.');if(type==='conquer'&&!t.commander)throw Error('A conquista exige um comandante.');for(const k of Object.keys(t))from.troops[k]-=t[k];const travel=travelTime(s,from,to,t);s.missions.push({id:uid(),from:from.id,to:to.id,owner:from.owner,type,tactic:setting(s,'battleTactics')?validTactic(options.tactic):'balanced',siegeTarget:setting(s,'siegeDamage')&&setting(s,'targetedSiege')&&type!=='raid'?validSiegeTarget(options.siegeTarget):'',phase:'out',troops:t,loot:dict(RES),travel,start:s.last,end:s.last+travel,tech:clone(from.tech),smith:level(from,'smith'),hospital:level(from,'hospital')});}
function power(t,mode){return Object.keys(TROOPS).reduce((a,k)=>a+(t[k]||0)*TROOPS[k][mode],0);}
function losses(t,f){return Object.fromEntries(Object.keys(TROOPS).map(k=>[k,Math.min(t[k],Math.round(t[k]*f))]));}
function minus(t,l){Object.keys(TROOPS).forEach(k=>t[k]=Math.max(0,t[k]-l[k]));}
function recover(t,l,h){Object.keys(TROOPS).forEach(k=>t[k]+=Math.floor(l[k]*Math.min(.35,h*.035)));}
function returnMission(s,m){if(!sum(m.troops)&&!sum(m.loot))return;s.missions.push({...m,phase:'return',start:s.last,end:s.last+m.travel});}
// The battle preview and actual arrival use one pure, deterministic calculation.
// Only the resolver chooses random luck, and only when the world rule is enabled.
const COMBAT_CLASSES={infantry:'Infantaria',ranged:'Distância',cavalry:'Cavalaria',siege:'Cerco'};
const UNIT_COMBAT={
 spear:{class:'infantry',role:'Anticavalaria',def:[.95,.82,1.60,.85]},
 sword:{class:'infantry',role:'Infantaria de choque',def:[1.25,.85,.72,.95]},
 archer:{class:'ranged',role:'Defesa à distância',def:[1.30,1.10,.78,.85]},
 crossbow:{class:'ranged',role:'Perfuração de armaduras',def:[1.08,1.00,1.27,.95]},
 scout:{class:'infantry',role:'Reconhecimento',def:[.80,.85,.80,.80]},
 light:{class:'cavalry',role:'Saque e mobilidade',def:[1.05,1.15,.88,.95]},
 heavy:{class:'cavalry',role:'Cavalaria defensiva',def:[1.20,1.05,1.05,.95]},
 royal:{class:'cavalry',role:'Cavalaria de elite',def:[1.15,1.10,1.10,1.00]},
 ram:{class:'siege',role:'Rompimento de muralhas',def:[.65,.70,.55,1.15]},
 catapult:{class:'siege',role:'Demolição de edifícios',def:[.60,.75,.55,1.15]},
 trebuchet:{class:'siege',role:'Cerco pesado',def:[.60,.70,.50,1.25]},
 commander:{class:'infantry',role:'Redução de lealdade',def:[1.10,1.00,1.00,1.00]}
};
const TACTICS={
 balanced:{name:'Equilibrada',desc:'Sem alteração de força, perdas ou cerco.',attack:1,loss:1,siege:1},
 assault:{name:'Assalto',desc:'+15% ataque; +15% nas baixas próprias em vitória.',attack:1.15,loss:1.15,siege:1},
 cautious:{name:'Cautelosa',desc:'−10% ataque; −20% nas baixas próprias em vitória.',attack:.90,loss:.80,siege:1},
 siege:{name:'Cerco',desc:'−8% ataque; +35% no poder de cerco.',attack:.92,loss:1,siege:1.35}
};
const validTactic=k=>Object.hasOwn(TACTICS,k)?k:'balanced';
const validSiegeTarget=k=>Object.hasOwn(BUILD,k)&&k!=='wall'?k:'';
function defenseFactors(s,k){
 const intensity=setting(s,'combatSpecialization')?setting(s,'specializationPercent')/100:0;
 return Object.fromEntries(Object.keys(COMBAT_CLASSES).map((c,i)=>[c,Math.max(.1,1+(UNIT_COMBAT[k].def[i]-1)*intensity)]));
}
function troopMap(t={}){return Object.fromEntries(Object.keys(TROOPS).map(k=>[k,int(t?.[k]??0,0,100000000)]));}
function attackComposition(t){
 const powerByClass=dict(COMBAT_CLASSES);
 for(const k in TROOPS)powerByClass[UNIT_COMBAT[k].class]+=(t[k]||0)*TROOPS[k].atk;
 const total=sum(powerByClass);return {powerByClass,total,shares:Object.fromEntries(Object.keys(COMBAT_CLASSES).map(k=>[k,total?powerByClass[k]/total:0]))};
}
function siegePower(t,tactic){return ((t.ram||0)*1.6+(t.catapult||0)*.9+(t.trebuchet||0)*1.4)*TACTICS[tactic].siege;}
function defensePower(s,t,tech,smith,wall,tower,castle,shares){
 const breakdown=dict(COMBAT_CLASSES);
 for(const k in TROOPS){const f=defenseFactors(s,k);for(const c in breakdown)breakdown[c]+=(t[k]||0)*TROOPS[k].def*f[c];}
 const weighted=sum(shares)>0?Object.keys(breakdown).reduce((n,k)=>n+breakdown[k]*shares[k],0):power(t,'def');
 const boost=(1+tech*.08+smith*.02)*(1+wall*.12+tower*.035);
 return {total:Math.max(1,(weighted*boost+castle*35)*setting(s,'defenseMultiplier')),weighted,breakdown};
}
const loyalty=v=>Number.isFinite(v?.loyalty)?Math.max(0,Math.min(100,v.loyalty)):100;
function conquestProgress(s,{type,won,commander,owner,loyalty:before}){
 const l=Number.isFinite(+before)?Math.max(0,Math.min(100,+before)):100;
 if(type!=='conquer'||!won||commander<1)return {before:l,after:l,damage:0,conquered:false};
 const immediate=!setting(s,'loyaltyConquest')||(owner==='neutral'&&setting(s,'instantNeutralConquest'));
 const damage=immediate?l:Math.min(l,commander*setting(s,'loyaltyDamage'));
 return {before:l,after:Math.max(0,l-damage),damage,conquered:immediate||l-damage<=1e-8};
}
function battleInput(v,troops=v.troops){return {troops,tech:v.tech,smith:level(v,'smith'),hospital:level(v,'hospital'),wall:level(v,'wall'),tower:level(v,'tower'),castle:level(v,'castle'),loyalty:loyalty(v),owner:v.owner,buildings:v.buildings};}
function calculateBattle(s,{attacker={},defender={},type='attack',tactic='balanced',luck=0,siegeTarget=''}={}){
 if(!['attack','raid','conquer'].includes(type))type='attack';
 tactic=setting(s,'battleTactics')?validTactic(tactic):'balanced';
 const at=troopMap(attacker.troops),df=troopMap(defender.troops),comp=attackComposition(at),tac=TACTICS[tactic];
 const aTech=int(attacker.tech?.attack,0,10),dTech=int(defender.tech?.defense,0,10),logistics=int(attacker.tech?.logistics,0,10),aSmith=int(attacker.smith,0,20),dSmith=int(defender.smith,0,20);
 const wallBefore=int(defender.wall,0,BUILD.wall.max),wallBreach=setting(s,'siegeDamage')?Math.min(wallBefore,Math.floor(siegePower(at,tactic)/10)):0,wallDuring=wallBefore-wallBreach;
 const maxLuck=setting(s,'battleLuck')?setting(s,'luckPercent'):0;
 luck=Math.max(-maxLuck,Math.min(maxLuck,Number(luck)||0));
 const attack=comp.total*(1+aTech*.08+aSmith*.02)*setting(s,'attackMultiplier')*tac.attack*(1+luck/100);
 const d=defensePower(s,df,dTech,dSmith,wallDuring,int(defender.tower,0,20),int(defender.castle,0,30),comp.shares),defense=d.total;
 const won=attack>defense,ratio=Math.min(attack,defense)/Math.max(attack,defense,1);
 const attackerLosses=losses(at,won?Math.min(.98,Math.pow(ratio,1.5)*.78*tac.loss):1);
 const defenderLosses=losses(df,won?(type==='raid'?Math.min(1,.45+(1-ratio)*.5):1):Math.min(.85,Math.pow(ratio,1.5)*.75));
 const attackerRecovered=dict(TROOPS),defenderRecovered=dict(TROOPS),as=dict(TROOPS),ds=dict(TROOPS);
 for(const k in TROOPS){
  attackerRecovered[k]=setting(s,'hospitalRecovery')?Math.floor(attackerLosses[k]*Math.min(.35,int(attacker.hospital,0,20)*.035)):0;
  defenderRecovered[k]=setting(s,'hospitalRecovery')?Math.floor(defenderLosses[k]*Math.min(.35,int(defender.hospital,0,20)*.035)):0;
  as[k]=at[k]-attackerLosses[k]+attackerRecovered[k];ds[k]=df[k]-defenderLosses[k]+defenderRecovered[k];
 }
 const conquest=conquestProgress(s,{type,won,commander:as.commander,owner:defender.owner,loyalty:defender.loyalty});
 const wallAfter=won&&type!=='raid'?wallDuring:wallBefore;
 siegeTarget=validSiegeTarget(siegeTarget);
 const demolishBefore=siegeTarget?int(defender.buildings?.[siegeTarget],0,BUILD[siegeTarget].max):0;
 const damage=won&&type!=='raid'&&setting(s,'siegeDamage')&&setting(s,'targetedSiege')&&siegeTarget?
  Math.min(setting(s,'siegeMaxLevels'),Math.floor((as.catapult+as.trebuchet*2)*tac.siege/10),Math.max(0,demolishBefore-(siegeTarget==='castle'?1:0))):0;
 const lootCapacity=won&&!conquest.conquered&&setting(s,'lootEnabled')?Math.floor(Object.keys(TROOPS).reduce((n,k)=>n+as[k]*TROOPS[k].loot,0)*(1+logistics*.1)*setting(s,'lootMultiplier')):0;
 return {type,tactic,luck,won,attack,defense,shares:comp.shares,powerByClass:comp.powerByClass,defenseByClass:d.breakdown,defenseWeighted:d.weighted,attackerInitial:at,defenderInitial:df,attackerLosses,defenderLosses,attackerRecovered,defenderRecovered,attackerSurvivors:as,defenderSurvivors:ds,wallBefore,wallDuring,wallAfter,conquest,lootCapacity,siegeTarget,demolishBefore,demolishAfter:demolishBefore-damage,damage};
}
function damageBuilding(s,v,k,after){
 const before=level(v,k);if(after>=before)return;
 v.buildings[k]=after;const delta=before-after;
 for(const q of v.queues.build)if(q.key===k)q.target=Math.max(after+1,q.target-delta);
 for(const r of KEYS)v.resources[r]=Math.min(capacity(v,s),v.resources[r]);
}

function resolveMission(s,m){let from=lookup(s,m.from),to=lookup(s,m.to);if(m.phase==='return'){const home=from?.owner===m.owner?from:s.villages.find(v=>v.owner===m.owner);if(home){for(const k in m.troops)home.troops[k]+=m.troops[k];for(const k in m.loot)home.resources[k]=Math.min(capacity(home,s),home.resources[k]+m.loot[k]);if(m.owner===PLAYER)report(s,'Exército retornou',home.name+' recebeu '+sum(m.troops)+' tropas e '+Math.floor(sum(m.loot))+' recursos.','return');}return;}
 if(!to){returnMission(s,m);return;}
 if(!missionAllowed(s,m.type)){if(m.owner===PLAYER)report(s,'Missão retornando','A missão foi desativada nas regras do jogo. As tropas retornam sem combater.','system');returnMission(s,m);return;}
 if(!diplomaticMissionAllowed(s,m.owner,to.owner,m.type)){if(m.owner===PLAYER||to.owner===PLAYER)report(s,'Missão retornando','A missão foi cancelada pela relação diplomática vigente.','diplomacy');returnMission(s,m);return;}
 if(m.type==='support'){if(canSupport(s,m.owner,to.owner)){for(const k in m.troops)to.troops[k]+=m.troops[k];if(RIVALS.includes(m.owner))aiEvent(s,m.owner,'support','Reforços chegaram a '+to.name+' ('+sum(m.troops)+' unidades).',m.from,m.to);if(m.owner===PLAYER||to.owner===PLAYER)report(s,'Reforços chegaram',sum(m.troops)+' soldados foram transferidos para '+to.name+'.','return');}else returnMission(s,m);return;}
 if(to.owner===m.owner){returnMission(s,m);return;}
 if(setting(s,'diplomacyEnabled')&&pairOK(m.owner,to.owner))setAffinity(s,m.owner,to.owner,m.type==='spy'?-2:-5);
 const visible=m.owner===PLAYER||to.owner===PLAYER;
 if(m.type==='spy'){const chance=to.troops.scout*2+level(to,'tower')*2;const lost=Math.min(m.troops.scout,Math.floor(chance/(1+level(from||to,'tower')*.12)));m.troops.scout-=lost;
 if(RIVALS.includes(m.owner)){if(m.troops.scout>0){rememberIntel(s,m.owner,to);aiEvent(s,m.owner,'spy','Espionagem bem-sucedida em '+to.name+'.',m.from,m.to);}else aiEvent(s,m.owner,'spy','Espionagem sem sobreviventes em '+to.name+'.',m.from,m.to);}
 if(visible){report(s,'Espionagem: '+to.name,m.troops.scout>0?'Os batedores localizaram os recursos e tropas.':'Nenhum batedor sobreviveu.', 'spy',m.troops.scout>0?{resources:clone(to.resources),troops:clone(to.troops),wall:level(to,'wall'),loyalty:loyalty(to),lost}: {lost});}returnMission(s,m);return;}
 if(m.type==='conquer'&&RIVALS.includes(m.owner)&&to.owner===PLAYER&&(!setting(s,'aiPlayerConquest')||!setting(s,'aiAttackPlayer')||(setting(s,'aiProtectLast')&&own(s).length<=1))){
  aiEvent(s,m.owner,'cancel','Conquista cancelada pela proteção da aldeia '+to.name+'.',m.from,m.to);returnMission(s,m);return;
 }
 if(m.type==='conquer'&&RIVALS.includes(m.owner)&&RIVALS.includes(to.owner)&&!setting(s,'aiRivalConquest')){returnMission(s,m);return;}
 const fortune=setting(s,'battleLuck')?(Math.random()*2-1)*setting(s,'luckPercent'):0;
 const result=calculateBattle(s,{attacker:{troops:m.troops,tech:m.tech,smith:m.smith,hospital:m.hospital},defender:battleInput(to),type:m.type,tactic:m.tactic,luck:fortune,siegeTarget:m.siegeTarget});
 const {won,attack:A,defense:D,attackerLosses:al,defenderLosses:dl,conquest,wallBefore}=result;
 m.troops=result.attackerSurvivors;to.troops=result.defenderSurvivors;
 let conquered=false;
 if(won){
  to.buildings.wall=result.wallAfter;
  if(result.damage)damageBuilding(s,to,result.siegeTarget,result.demolishAfter);
  let remaining=result.lootCapacity;
  for(let i=0;i<KEYS.length&&remaining>0;i++){
   const k=KEYS[i],take=Math.max(0,Math.min(Math.floor(to.resources[k]-protectedResources(to,s)),Math.ceil(remaining/(KEYS.length-i))));
   to.resources[k]-=take;m.loot[k]=take;remaining-=take;
  }
  if(m.type==='conquer'&&m.troops.commander>0){
   to.loyalty=conquest.after;
   if(conquest.conquered){
    const prev=to.owner;
    // Survivors of the defeated house cannot join the conqueror. Evacuate to another holding if possible.
    const refuge=s.villages.filter(v=>v.id!==to.id&&v.owner===prev&&prev!=='neutral').sort((a,b)=>distance(a,to)-distance(b,to))[0];
    result.defenderEvacuated=refuge?sum(to.troops):0;result.defenderRefuge=refuge?.name||'';result.defenderDisbanded=refuge?0:sum(to.troops);
    if(refuge)for(const k in TROOPS)refuge.troops[k]+=to.troops[k];
    to.troops=troopMap(m.troops);to.troops.commander=Math.max(0,to.troops.commander-1);
    changeOwner(s,to,m.owner,'conquest',m.from);conquered=true;m.troops=dict(TROOPS);to.queues={build:[],train:[],research:[]};
    if(s.selected===to.id&&prev===PLAYER)s.selected=own(s)[0]?.id||s.selected;
    if(RIVALS.includes(m.owner))aiEvent(s,m.owner,'conquest','Conquistou '+to.name+' de '+ownerName(s,prev)+'.',m.from,m.to,{victory:true});
    if(RIVALS.includes(prev))aiEvent(s,prev,'loss','Perdeu '+to.name+' para '+ownerName(s,m.owner)+'.',m.from,m.to);
    if(prev===PLAYER&&own(s).length===0)report(s,'Seu reino foi tomado','Você pode recuperar aldeias no painel administrativo.','system');
   }
  }
 }
 if(RIVALS.includes(m.owner)){
  rememberIntel(s,m.owner,to);
  if(!conquered)aiEvent(s,m.owner,'battle',(won?'Vitória':'Derrota')+' em '+to.name+' · '+sum(al)+' baixas próprias.'+(conquest.damage?' Lealdade '+Math.round(conquest.after)+'%.':''),m.from,m.to,{victory:won});
 }
 if(RIVALS.includes(to.owner)&&!conquered&&m.owner!==to.owner){aiEvent(s,to.owner,'defense',(won?'Defesa derrotada':'Defesa bem-sucedida')+' em '+to.name+' contra '+ownerName(s,m.owner)+'.',m.from,m.to,{victory:!won});}
 if(visible){const outcome=m.owner===PLAYER?(won?'Vitória':'Derrota'):(won?'Defesa derrotada':'Defesa bem-sucedida');report(s,outcome+' · '+to.name,ownerName(s,m.owner)+' '+(won?'venceu':'foi repelida')+' em '+to.name+(conquered?' e conquistou a aldeia.':conquest.damage?' e reduziu a lealdade para '+Math.round(conquest.after)+'%.':'.'),'battle',{combat:result,attacker:from?.name||ownerName(s,m.owner),defender:to.name,attack:Math.round(A),defense:Math.round(D),attackerLosses:al,defenderLosses:dl,loot:clone(m.loot),conquered,wallBefore,wallAfter:level(to,'wall')});}
 if(!conquered)returnMission(s,m);
}
function levelsAndResources(s,dt){if(dt<=0)return;for(const v of s.villages){const p=production(v,s),cap=capacity(v,s);for(const k of KEYS)v.resources[k]=Math.max(0,Math.min(cap,v.resources[k]+p[k]*dt/3600000));if(setting(s,'loyaltyConquest'))v.loyalty=Math.min(100,loyalty(v)+setting(s,'loyaltyRecovery')*dt/3600000);}}
// Strategic AI: orders use the same paid queues and transport/combat rules as the player.
function initializeAI(s,migrating=false){
 const newAI=s.aiRevision==null;
 s.aiRevision=int(s.aiRevision,0,1e9);const profiles=s.aiProfiles||{},stats=s.aiStats||{},intel=s.aiIntel||{};
 s.aiProfiles={};s.aiStats={};s.aiIntel={};
 for(const o of RIVALS){
  const p=profiles[o]||{},st=stats[o]||{};
  s.aiProfiles[o]={personality:Object.hasOwn(AI_PERSONALITIES,p.personality)?p.personality:AI_DEFAULT_PROFILE[o],enabled:p.enabled!==false,aggression:int(p.aggression??100,0,200)};
  s.aiStats[o]={turns:int(st.turns),build:int(st.build),train:int(st.train),research:int(st.research),sent:int(st.sent),conquests:int(st.conquests),wins:int(st.wins),losses:int(st.losses),lastAction:int(st.lastAction,0,Math.max(s.last,0)),cursor:int(st.cursor,0,1e9),lastConquestOrder:int(st.lastConquestOrder,0,Math.max(s.last,0)),lastPlayerAttack:int(st.lastPlayerAttack,0,Math.max(s.last,0))};
  const visible=Object.entries(intel[o]||{}).filter(([id,d])=>s.villages.some(v=>v.id===id)&&d&&Number.isFinite(d.at)&&d.at>=0&&Number.isFinite(d.defense)&&Object.hasOwn(OWNERS,d.owner)).sort((a,b)=>b[1].at-a[1].at).slice(0,100);
  s.aiIntel[o]=Object.fromEntries(visible.map(([id,d])=>[id,{at:Math.min(s.last,d.at),defense:Math.max(1,Math.min(1e15,d.defense)),owner:d.owner}]));
 }
 s.aiHistory=Array.isArray(s.aiHistory)?s.aiHistory.filter(h=>h&&RIVALS.includes(h.owner)&&typeof h.text==='string'&&Number.isFinite(h.at)).slice(0,120).map(h=>({id:String(h.id||uid()),owner:h.owner,kind:String(h.kind||'event').slice(0,20),text:h.text.slice(0,250),at:Math.min(s.last,Math.max(0,h.at)),from:String(h.from||''),to:String(h.to||'')})):[];
 // Do not retroactively apply the new AI to idle time before updating from v0.4.
 if(migrating&&newAI)s.nextAI=Math.max(s.last,Date.now())+setting(s,'aiInterval')*1000;
}
function updateAIProfile(s,owner,patch){
 if(!RIVALS.includes(owner))throw Error('Casa rival inválida.');
 const p=s.aiProfiles[owner];if(!p)throw Error('Perfil inválido.');
 if(patch.personality!==undefined&&Object.hasOwn(AI_PERSONALITIES,patch.personality))p.personality=patch.personality;
 if(patch.enabled!==undefined)p.enabled=!!patch.enabled;
 if(patch.aggression!==undefined)p.aggression=int(patch.aggression,0,200);
 s.aiRevision++;return p;
}
function aiEvent(s,owner,kind,text,from='',to='',result=null){
 if(!RIVALS.includes(owner))return;
 const a=s.aiStats[owner];if(kind==='conquest')a.conquests++;
 if(kind==='loss')a.losses++;if(result){if(result.victory)a.wins++;else a.losses++;}
 a.lastAction=s.last;s.aiHistory.unshift({id:uid(),owner,kind,text,at:s.last,from,to});s.aiHistory=s.aiHistory.slice(0,120);s.aiRevision++;
}
function aiDefense(s,v,force={}){
 const wall=Math.max(0,level(v,'wall')-(setting(s,'siegeDamage')?Math.floor(siegePower(force,'balanced')/10):0));
 return defensePower(s,v.troops,v.tech.defense,level(v,'smith'),wall,level(v,'tower'),level(v,'castle'),attackComposition(force).shares).total;
}
function aiAttack(s,v,force){return power(force,'atk')*(1+v.tech.attack*.08+level(v,'smith')*.02)*setting(s,'attackMultiplier');}
function rememberIntel(s,owner,v){
 if(!v||!RIVALS.includes(owner))return;
 const intel=s.aiIntel[owner];intel[v.id]={at:s.last,owner:v.owner,defense:aiDefense(s,v)};
 const keys=Object.keys(intel);if(keys.length>100)delete intel[keys.sort((a,b)=>intel[a].at-intel[b].at)[0]];
}
function knownIntel(s,owner,v){const d=s.aiIntel[owner]?.[v.id];return d&&d.owner===v.owner&&s.last-d.at<=Math.max(1800000,setting(s,'aiInterval')*6000)?d:null;}
function estimatedDefense(s,v,to,force){
 if(to.owner==='neutral')return aiDefense(s,to,force); // publicly identifiable neutral garrison
 const intel=knownIntel(s,v.owner,to);
 if(intel)return intel.defense*1.15;
 // Scouts improve estimates; no exact enemy army inspection before espionage.
 return Math.max(1,(level(to,'castle')*35+(buildingPoints(to)/100*18+Math.max(0,points(to)-buildingPoints(to)-sum(to.tech)*POINTS.tech)/POINTS.troop*28)*(1+level(to,'wall')*.12))*setting(s,'defenseMultiplier'));
}
const AI_ECON=['lumber','quarry','mine','farm','warehouse','treasury'];
function aiBuildPlan(s,v,p,wantsExpansion){
 if(v.queues.build.length)return null;
 const max=setting(s,'aiMaxLevel'),castle=level(v,'castle'),farm=production(v,s).food,hasCommander=v.troops.commander||v.queues.train.some(q=>q.key==='commander');
 const goals={castle:5,lumber:Math.max(4,castle),quarry:Math.max(4,castle),mine:Math.max(4,castle),farm:Math.max(5,castle),warehouse:Math.max(4,castle),treasury:Math.max(3,castle-1),barracks:4,stable:2,workshop:1,academy:2,smith:2,wall:Math.max(3,castle),tower:2,hospital:1,market:1,hideout:2,embassy:0};
 if(farm<0)goals.farm=max;
 if(wantsExpansion&&!hasCommander){goals.castle=Math.max(goals.castle,5);goals.academy=2;}
 const scores=[];
 for(const k of Object.keys(goals)){
  const n=level(v,k),g=Math.min(max,BUILD[k].max,goals[k]);if(n>=Math.min(max,BUILD[k].max)||!reqMet(v,BUILD[k].req)||k==='embassy')continue;
  let priority=(g>n?26+(g-n)*4:1)+ (AI_ECON.includes(k)?8*p.economy:0);
  if(['barracks','stable','workshop','smith'].includes(k))priority+=8*p.attack;
  if(['wall','tower','hospital','hideout'].includes(k))priority+=8*p.defense;
  if(k==='farm'&&farm<150)priority+=60;
  if(k==='castle'&&wantsExpansion&&castle<5)priority+=28*p.expand;
  if(k==='academy'&&wantsExpansion&&n<2)priority+=26*p.expand;
  if(k==='warehouse'&&KEYS.some(r=>v.resources[r]>capacity(v,s)*.8))priority+=35;
  if(n>=g)priority*=.25;
  const c=buildingCost(v,k);scores.push({k,c,priority});
 }
 scores.sort((a,b)=>b.priority-a.priority||a.k.localeCompare(b.k));
 const best=scores[0];if(!best)return null;
 if(KEYS.some(k=>best.c[k]>capacity(v,s)))return scores.find(o=>o.k==='warehouse'&&KEYS.every(k=>o.c[k]<=capacity(v,s)))||scores.find(o=>KEYS.every(k=>o.c[k]<=capacity(v,s)))||null;
 return best;
}
function aiCanExpand(s,v){return setting(s,'aiExpansion')&&missionAllowed(s,'conquer')&&s.villages.filter(a=>a.owner===v.owner).length+s.missions.filter(m=>m.owner===v.owner&&m.type==='conquer'&&m.phase==='out').length<setting(s,'aiMaxVillages')&&s.villages.some(a=>a.owner==='neutral'&&distance(v,a)<=setting(s,'aiRadius'));}
function affordableUnits(v,k,budget,max){return Math.max(0,Math.min(max,...KEYS.map((r,i)=>TROOPS[k].cost[i]?Math.floor(Math.max(0,v.resources[r]-(budget?.[r]||0))/TROOPS[k].cost[i]):max)));}
function aiDevelop(s,v,p){
 const st=s.aiStats[v.owner],wantsExpansion=aiCanExpand(s,v),canConquer=setting(s,'aiExpansion')&&missionAllowed(s,'conquer')&&(wantsExpansion||((setting(s,'aiRivalWars')&&setting(s,'aiRivalConquest'))||setting(s,'aiAttackPlayer')&&setting(s,'aiPlayerConquest')))&&s.villages.filter(a=>a.owner===v.owner).length<setting(s,'aiMaxVillages');
 const commanderReady=canConquer&&setting(s,'aiTraining')>0&&reqMet(v,TROOPS.commander.req)&&!v.troops.commander&&!v.queues.train.some(q=>q.key==='commander');
 const commanderCost=commanderReady?trainingCost('commander',1):null;
 let reserve=null,worked=false;
 if(commanderReady&&!v.queues.train.length&&canPay(v,commanderCost)&&(!setting(s,'troopUpkeep')||production(v,s).food>=0)){
  enqueueTrain(s,v,'commander',1,true);st.train++;worked=true;
 }else if(commanderReady&&KEYS.every(k=>commanderCost[k]<=capacity(v,s)))reserve=commanderCost;
 const plan=aiBuildPlan(s,v,p,canConquer);
 if(plan){
  if(KEYS.every(k=>v.resources[k] >= plan.c[k]+(reserve?.[k]||0))){enqueueBuild(s,v,plan.k,true);st.build++;worked=true;}
  else if(!reserve)reserve=plan.c;
 }
 if(!v.queues.train.length&&setting(s,'aiTraining')>0){
  const weights={...p.units};
  if(setting(s,'aiSpying')&&missionAllowed(s,'spy')&&v.troops.scout<8)weights.scout=3;
  const currentTotal=Math.max(1,sum(v.troops)),weightTotal=sum(weights);
  const options=Object.keys(weights).filter(k=>reqMet(v,TROOPS[k].req)&&!(k==='scout'&&v.troops.scout>=12));
  options.sort((a,b)=>(weights[b]/weightTotal-(v.troops[b]||0)/currentTotal)-(weights[a]/weightTotal-(v.troops[a]||0)/currentTotal));
  for(const k of options){
   let n=affordableUnits(v,k,reserve,setting(s,'aiTraining'));
   if(k==='scout')n=Math.min(n,12-v.troops.scout);
   // Do not continually recruit into a food deficit; keep near-term upkeep sustainable.
   const unitUpkeep=TROOPS[k].food*.25*setting(s,'upkeepMultiplier')*setting(s,'productionSpeed');
   if(setting(s,'troopUpkeep')&&unitUpkeep>0)n=Math.min(n,Math.max(0,Math.floor(production(v,s).food*.8/unitUpkeep)));
   if(n>=1){enqueueTrain(s,v,k,n,true);st.train++;worked=true;break;}
  }
 }
 if(setting(s,'aiResearch')&&!v.queues.research.length&&level(v,'academy')>0){
  const weights={attack:p.attack,defense:p.defense,logistics:p.economy*.7+p.expand*.3};
  const order=Object.keys(TECH).filter(k=>v.tech[k]<researchLimit(v)).sort((a,b)=>(weights[b]/(v.tech[b]+1))-(weights[a]/(v.tech[a]+1)));
  const k=order[0];if(k){const c=researchCost(v,k);if(KEYS.every(r=>v.resources[r]>=c[r]+(reserve?.[r]||0))){enqueueResearch(s,v,k,true);st.research++;worked=true;}}
 }
 if(worked)st.lastAction=s.last;
}
function forceFor(s,v,p,type){
 const t=dict(TROOPS),fraction=Math.min(p.force,1-setting(s,'aiGarrison')/100);
 for(const k of Object.keys(t))if(!['commander','scout'].includes(k))t[k]=Math.floor(v.troops[k]*fraction);
 if(type==='conquer'&&v.troops.commander>0)t.commander=1;
 return t;
}
function aiDispatch(s,v,to,units,type){
 if(!sum(units))return false;
 try{send(s,v,to,units,type,true);}catch{return false;}
 const label={conquer:'Conquista',raid:'Saque',attack:'Ataque',spy:'Espionagem',support:'Reforços'}[type];const st=s.aiStats[v.owner];st.sent++;
 if(type==='conquer')st.lastConquestOrder=s.last;
 if(to.owner===PLAYER&&['conquer','raid','attack'].includes(type))st.lastPlayerAttack=s.last;
 aiEvent(s,v.owner,type,label+' · '+v.name+' → '+to.name+' ('+sum(units)+' tropas).',v.id,to.id);
 if(to.owner===PLAYER&&type!=='support')report(s,'Movimentação inimiga',label+' de '+v.name+' para '+to.name+'.','warning');
 return true;
}
function aiReinforcement(s,v,p){
 if(!setting(s,'aiReinforce')||!missionAllowed(s,'support'))return false;
 const incoming=s.missions.filter(m=>m.phase==='out'&&m.owner!==v.owner&&['raid','attack','conquer'].includes(m.type)&&canSupport(s,v.owner,lookup(s,m.to)?.owner)&&m.to!==v.id&&canHostile(s,m.owner,lookup(s,m.to)?.owner));
 for(const m of incoming.sort((a,b)=>a.end-b.end)){
  const to=lookup(s,m.to);if(!to||s.missions.some(q=>q.type==='support'&&q.to===to.id&&q.owner===v.owner&&q.phase==='out'))continue;
  const threat=power(m.troops,'atk')*(1+m.tech.attack*.08+m.smith*.02)*setting(s,'attackMultiplier');
  if(threat<aiDefense(s,to,m.troops)*.95)continue;
  const t=forceFor(s,v,{...p,force:Math.min(.55,p.defense*.35)},'support');
  if(sum(t)&&power(t,'def')>0&&s.last+travelTime(s,v,to,t)<m.end&&aiDispatch(s,v,to,t,'support'))return true;
 }
 return false;
}
function aiMilitary(s,v,p,profile){
 if(s.missions.some(m=>m.from===v.id&&m.owner===v.owner))return;
 if(s.missions.filter(m=>m.owner===v.owner&&m.phase==='out').length>=setting(s,'aiMaxMissions'))return;
 if(aiReinforcement(s,v,p))return;
 if(!setting(s,'aiAttacks'))return;
 const st=s.aiStats[v.owner],playerBusy=s.missions.some(m=>RIVALS.includes(m.owner)&&m.phase==='out'&&['raid','attack','conquer'].includes(m.type)&&lookup(s,m.to)?.owner===PLAYER);
 const playerAvailable=setting(s,'aiAttackPlayer')&&!playerBusy&&(!st.lastPlayerAttack||s.last-st.lastPlayerAttack>=setting(s,'aiPlayerCooldown')*1000);
 const hostiles=s.villages.filter(a=>canHostile(s,v.owner,a.owner)&&distance(v,a)<=setting(s,'aiRadius')&&(a.owner==='neutral'||(a.owner===PLAYER?playerAvailable:setting(s,'aiRivalWars'))));
 const pending=new Set(s.missions.filter(m=>m.owner===v.owner&&m.phase==='out'&&m.type!=='support').map(m=>m.to));
 const canExpand=setting(s,'aiExpansion')&&missionAllowed(s,'conquer')&&v.troops.commander>0&&(!st.lastConquestOrder||s.last-st.lastConquestOrder>=setting(s,'aiConquestCooldown')*1000)&&s.villages.filter(a=>a.owner===v.owner).length+s.missions.filter(m=>m.owner===v.owner&&m.phase==='out'&&m.type==='conquer').length<setting(s,'aiMaxVillages');
 if(canExpand){
  const t=forceFor(s,v,p,'conquer'),A=aiAttack(s,v,t);
  const possible=hostiles.filter(a=>!pending.has(a.id)&&((a.owner==='neutral')||(a.owner===PLAYER?setting(s,'aiPlayerConquest')&&(!setting(s,'aiProtectLast')||own(s).length>1):setting(s,'aiRivalConquest')&&setting(s,'aiRivalWars'))))
   .filter(a=>A>=estimatedDefense(s,v,a,t)*Math.max(1.6,p.risk)&&(a.owner==='neutral'||!!knownIntel(s,v.owner,a)||!setting(s,'aiSpying')||!missionAllowed(s,'spy')))
   .sort((a,b)=>{const score=x=>(x.kind==='bonus'?5*p.expand:0)+(x.owner==='neutral'?4:0)-distance(v,x)*.35+Math.log(1+buildingPoints(x))*.2;return score(b)-score(a);});
  if(possible.length&&aiDispatch(s,v,possible[0],t,'conquer'))return;
 }
 if(Math.random()*100>=setting(s,'aiChance')*p.attack*profile.aggression/100)return;
 const type=p.attack>.8&&missionAllowed(s,'attack')?'attack':missionAllowed(s,'raid')?'raid':missionAllowed(s,'attack')?'attack':null;
 if(!type)return;
 const t=forceFor(s,v,p,type),A=aiAttack(s,v,t);
 if(!A)return;
 // A recent attack on the home village makes that aggressor a priority if still reachable.
 const retaliate=s.aiHistory.find(h=>h.owner===v.owner&&h.kind==='defense'&&h.to===v.id&&s.last-h.at<3600000)?.from;
 const targets=hostiles.filter(a=>!pending.has(a.id)&&!(a.owner===PLAYER&&playerBusy)).sort((a,b)=>{
  const score=x=>(x.id===retaliate?7:0)+(x.owner==='neutral'?1:p.attack*3)+(x.kind==='bonus'?1:0)-distance(v,x)*.4;
  return score(b)-score(a);
 });
 for(const to of targets){
  if(A<estimatedDefense(s,v,to,t)*p.risk)continue;
  if(to.owner!=='neutral'&&setting(s,'aiSpying')&&missionAllowed(s,'spy')&&!knownIntel(s,v.owner,to)&&v.troops.scout>=3){
   const recent=s.aiHistory.some(h=>h.owner===v.owner&&h.kind==='spy'&&h.to===to.id&&s.last-h.at<setting(s,'aiInterval')*3000);
   if(!recent&&aiDispatch(s,v,to,{scout:Math.min(v.troops.scout,12)},'spy'))return;
   if(recent)continue;
  }
  if(aiDispatch(s,v,to,t,type))return;
 }
}
function aiTurn(s){
 if(!setting(s,'ai'))return;
 for(const owner of RIVALS){
  const profile=s.aiProfiles[owner],st=s.aiStats[owner];if(!profile?.enabled)continue;
  const vs=s.villages.filter(v=>v.owner===owner);if(!vs.length)continue;
  const p=AI_PERSONALITIES[profile.personality],count=Math.min(vs.length,setting(s,'aiActionsPerHouse')),cursor=st.cursor%vs.length;
  for(let i=0;i<count;i++){const v=vs[(cursor+i)%vs.length];aiDevelop(s,v,p);aiMilitary(s,v,p,profile);}
  st.cursor=(cursor+count)%vs.length;st.turns++;
 }
 s.aiRevision++;
}
// Realm management: groups, ordinary paid orders, and travelling resource convoys.
const GROUP_COLORS=['#a77b36','#587f9e','#648551','#a05b4b','#87669b','#669b91','#a88c65','#8a8982'];
const RESOURCE_LIMIT=1000000000;
function defaultPlan(){return {enabled:false,buildEnabled:true,trainEnabled:false,shipEnabled:false,reserve:300,buildTargets:dict(BUILD),trainTargets:dict(TROOPS),shipTo:'',shipResource:'all',shipThreshold:1000,shipBatch:1000,lastStatus:'Sem execução',lastAt:0};}
function normalizePlan(s,p={}){
 const d=defaultPlan(),o={...d,...p};
 for(const k of ['enabled','buildEnabled','trainEnabled','shipEnabled'])o[k]=!!o[k];
 o.reserve=int(o.reserve,0,RESOURCE_LIMIT);o.shipThreshold=int(o.shipThreshold,0,RESOURCE_LIMIT);o.shipBatch=int(o.shipBatch,1,RESOURCE_LIMIT);
 o.buildTargets=Object.fromEntries(Object.entries(BUILD).map(([k,b])=>[k,int(p.buildTargets?.[k],0,b.max)]));
 o.trainTargets=Object.fromEntries(Object.keys(TROOPS).map(k=>[k,int(p.trainTargets?.[k],0,100000000)]));
 o.shipTo=typeof o.shipTo==='string'&&own(s).some(v=>v.id===o.shipTo)?o.shipTo:'';
 o.shipResource=KEYS.includes(o.shipResource)?o.shipResource:'all';
 o.lastStatus=String(o.lastStatus||'Sem execução').slice(0,300);o.lastAt=int(o.lastAt,0,Math.max(0,s.last));return o;
}
const managementPlan=(s,id)=>s.management?.plans?.[id]||defaultPlan();
function initializeManagement(s){
 const raw=s.management&&typeof s.management==='object'?s.management:{},ids=new Set(own(s).map(v=>v.id)),seen=new Set();
 const groups=(Array.isArray(raw.groups)?raw.groups:[]).filter(g=>g&&typeof g.id==='string'&&!seen.has(g.id)&&seen.add(g.id)).slice(0,50).map(g=>({id:g.id,name:String(g.name||'Grupo').trim().slice(0,40)||'Grupo',color:GROUP_COLORS.includes(g.color)?g.color:GROUP_COLORS[0],villages:[...new Set(Array.isArray(g.villages)?g.villages.filter(id=>ids.has(id)):[])]}));
 const plans=Object.fromEntries(Object.entries(raw.plans||{}).filter(([id,p])=>ids.has(id)&&p&&typeof p==='object').map(([id,p])=>[id,normalizePlan(s,p)]));
 const history=(Array.isArray(raw.history)?raw.history:[]).filter(e=>e&&typeof e.text==='string'&&Number.isFinite(e.at)).slice(0,150).map(e=>({id:String(e.id||uid()),kind:String(e.kind||'order').slice(0,24),text:e.text.slice(0,400),village:String(e.village||''),at:Math.max(0,Math.min(s.last,e.at))}));
 const next=Number.isFinite(raw.next)&&raw.next>=0?raw.next:s.last+setting(s,'managementInterval')*1000;
 s.management={groups,plans,history,next,cursor:int(raw.cursor,0,1e9),revision:int(raw.revision,0,1e9)};
 const convoyIds=new Set();
 s.convoys=(Array.isArray(s.convoys)?s.convoys:[]).filter(m=>m&&typeof m.id==='string'&&!convoyIds.has(m.id)&&convoyIds.add(m.id)&&typeof m.from==='string'&&typeof m.to==='string'&&['out','return'].includes(m.phase)&&Number.isFinite(m.start)&&Number.isFinite(m.end)&&m.start>=0&&m.end>=m.start&&Number.isFinite(m.speed)&&m.speed>0&&m.cargo&&m.origin&&m.destination&&[m.origin,m.destination].every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.x<WIDTH&&p.y>=0&&p.y<HEIGHT)).slice(0,5000).map(m=>({
  id:m.id,type:'transport',owner:PLAYER,from:m.from,to:m.to,phase:m.phase,returnTo:typeof m.returnTo==='string'?m.returnTo:'',origin:{id:String(m.origin.id||m.from),name:String(m.origin.name||'Origem').slice(0,60),x:m.origin.x,y:m.origin.y},destination:{id:String(m.destination.id||m.to),name:String(m.destination.name||'Destino').slice(0,60),x:m.destination.x,y:m.destination.y},
  cargo:Object.fromEntries(KEYS.map(k=>[k,int(m.cargo[k],0,RESOURCE_LIMIT)])),merchants:int(m.merchants,1,2000),speed:Math.max(.0001,Math.min(1e9,m.speed)),start:m.start,end:m.end,travel:Math.max(1,int(m.travel??(m.end-m.start),1,1e12)),automatic:!!m.automatic
 }));
}
function managementEvent(s,kind,text,village=''){
 const g=s.management;if(!g)return;
 g.history.unshift({id:uid(),kind,text:String(text).slice(0,400),village,at:s.last});g.history=g.history.slice(0,150);g.revision++;
}
function pruneManagement(s){
 if(!s.management)return;
 const ids=new Set(own(s).map(v=>v.id)),g=s.management;
 for(const group of g.groups)group.villages=group.villages.filter(id=>ids.has(id));
 for(const id of Object.keys(g.plans))if(!ids.has(id))delete g.plans[id];else if(g.plans[id].shipTo&&!ids.has(g.plans[id].shipTo))g.plans[id].shipTo='';
 g.revision++;
}
function saveGroup(s,id,name,color,villages){
 name=String(name||'').trim().slice(0,40);if(!name)throw Error('Informe o nome do grupo.');
 const g=s.management.groups,old=g.find(x=>x.id===id);if(id&&!old)throw Error('Grupo não encontrado.');
 if(g.some(x=>x.id!==id&&x.name.toLocaleLowerCase('pt-BR')===name.toLocaleLowerCase('pt-BR')))throw Error('Já existe um grupo com esse nome.');
 if(!old&&g.length>=50)throw Error('Limite de 50 grupos.');
 const valid=new Set(own(s).map(v=>v.id)),members=[...new Set((Array.isArray(villages)?villages:[]).filter(x=>valid.has(x)))];
 const group={id:old?.id||uid(),name,color:GROUP_COLORS.includes(color)?color:GROUP_COLORS[0],villages:members};
 if(old)Object.assign(old,group);else g.push(group);
 managementEvent(s,'group','Grupo '+name+' salvo: '+members.length+' aldeia(s).');return group;
}
function deleteGroup(s,id){const group=s.management.groups.find(g=>g.id===id);if(!group)return;s.management.groups=s.management.groups.filter(g=>g.id!==id);managementEvent(s,'group','Grupo '+group.name+' removido; aldeias preservadas.');}
function updatePlan(s,id,patch){
 const v=lookup(s,id);ensurePlayer(v);
 const o=normalizePlan(s,{...managementPlan(s,id),...patch});
 if(o.shipTo===id)o.shipTo='';if(o.shipEnabled&&!o.shipTo)throw Error('Escolha outra aldeia para receber os excedentes.');
 o.lastStatus='Plano atualizado';o.lastAt=s.last;s.management.plans[id]=o;
 managementEvent(s,'plan','Plano de '+v.name+' '+(o.enabled?'habilitado':'desativado')+'.',id);return o;
}
function batchOrder(s,ids,type,key,count=1){
 const defs=type==='build'?BUILD:type==='train'?TROOPS:type==='research'?TECH:null;
 if(!defs||!Object.hasOwn(defs,key))throw Error('Ordem inválida.');
 if(type==='train'&&(!Number.isInteger(+count)||+count<1||+count>100000))throw Error('Quantidade entre 1 e 100.000.');
 const rows=[];for(const id of [...new Set(ids)]){
  const v=lookup(s,id);if(!v||v.owner!==PLAYER)continue;
  try{if(type==='build')enqueueBuild(s,v,key);else if(type==='train')enqueueTrain(s,v,key,+count);else enqueueResearch(s,v,key);
   rows.push({id,name:v.name,ok:true,message:'Ordem adicionada à fila'});
  }catch(err){rows.push({id,name:v.name,ok:false,message:String(err.message||'Ordem indisponível')});}
 }
 if(!rows.length)throw Error('Selecione ao menos uma aldeia própria.');
 const ok=rows.filter(r=>r.ok).length;managementEvent(s,'batch',defs[key].name+' · '+ok+' de '+rows.length+' aldeia(s) receberam a ordem.');return rows;
}
function merchantTotal(s,v){
 if(!v||v.owner!==PLAYER)return 0;
 const n=level(v,'market');return (n||(!setting(s,'transferMarketRequired')?1:0))*setting(s,'merchantsPerLevel');
}
function merchantFree(s,v){return Math.max(0,merchantTotal(s,v)-(s.convoys||[]).filter(m=>m.from===v?.id).reduce((n,m)=>n+m.merchants,0));}
const merchantLoad=s=>setting(s,'merchantCapacity');
function convoyCapacity(s,v){return merchantFree(s,v)*merchantLoad(s);}
function convoySpeed(s,v){return setting(s,'merchantSpeed')*setting(s,'travelSpeed')*(1+(v.tech.logistics||0)*.1);}
function convoyTravel(s,a,b,speed){return Math.max(3000,Math.round(distance(a,b)*3600000/Math.max(.0001,speed)));}
function point(v){return {id:v.id,name:v.name,x:v.x,y:v.y};}
function transferResources(s,from,to,raw,automatic=false){
 ensurePlayer(from);ensurePlayer(to);
 if(!setting(s,'resourceTransfers'))throw Error('Transferências de recursos desativadas nas regras.');
 if(from.id===to.id)throw Error('Escolha duas aldeias diferentes.');
 if(!merchantTotal(s,from))throw Error('Construa um Mercado na origem.');
 const cargo=Object.fromEntries(KEYS.map(k=>[k,int(raw?.[k],0,RESOURCE_LIMIT)])),n=sum(cargo);
 if(!n)throw Error('Informe ao menos um recurso.');
 if(n>convoyCapacity(s,from))throw Error('Capacidade dos mercadores insuficiente.');
 if(!canPay(from,cargo))throw Error('Recursos insuficientes na origem.');
 if(s.convoys.length>=5000)throw Error('Limite de comboios ativos atingido.');
 const speed=convoySpeed(s,from),travel=convoyTravel(s,from,to,speed),merchants=Math.ceil(n/merchantLoad(s));
 pay(from,cargo);
 const m={id:uid(),type:'transport',owner:PLAYER,from:from.id,to:to.id,phase:'out',returnTo:'',origin:point(from),destination:point(to),cargo,merchants,speed,start:s.last,end:s.last+travel,travel,automatic};
 s.convoys.push(m);managementEvent(s,automatic?'auto-ship':'ship',(automatic?'Envio automático':'Comboio enviado')+' · '+from.name+' → '+to.name+' · '+n+' recursos.',from.id);return m;
}
function convoyPosition(s,m){
 const fraction=Math.max(0,Math.min(1,(s.last-m.start)/Math.max(1,m.end-m.start))),a=m.origin,b=m.destination;
 return {origin:a,destination:b,fraction,x:a.x+(b.x-a.x)*fraction,y:a.y+(b.y-a.y)*fraction};
}
function closestOwned(s,p,preferred=''){return own(s).find(v=>v.id===preferred)||own(s).sort((a,b)=>distance(a,p)-distance(b,p))[0];}
function startConvoyReturn(s,m,origin){
 const home=closestOwned(s,origin,m.from);
 if(!home){managementEvent(s,'lost','Comboio sem aldeia de retorno: '+sum(m.cargo)+' recursos perdidos.',m.from);report(s,'Comboio perdido','Não há aldeia própria para receber a carga de retorno.','transport');return;}
 const travel=convoyTravel(s,origin,home,m.speed);
 s.convoys.push({...m,phase:'return',returnTo:home.id,origin:{...origin},destination:point(home),start:s.last,end:s.last+travel,travel});
}
function storeCargo(s,v,cargo){
 const delivered=dict(RES),remaining=dict(RES),cap=capacity(v,s);
 for(const k of KEYS){delivered[k]=Math.min(cargo[k],Math.max(0,Math.floor(cap-v.resources[k])));remaining[k]=cargo[k]-delivered[k];v.resources[k]+=delivered[k];}
 return {delivered,remaining};
}
function resolveConvoy(s,m){
 if(m.phase==='out'){
  const to=lookup(s,m.to);let delivered=dict(RES);
  if(setting(s,'resourceTransfers')&&to?.owner===PLAYER){const r=storeCargo(s,to,m.cargo);delivered=r.delivered;m.cargo=r.remaining;
   managementEvent(s,'delivery','Entrega em '+to.name+': '+sum(delivered)+' recursos; '+sum(m.cargo)+' em retorno.',m.to);
   report(s,'Comboio chegou',to.name+' recebeu '+sum(delivered)+' recursos.'+(sum(m.cargo)?' Excedente em retorno.':''),'transport',{resources:delivered,returning:clone(m.cargo)});
  }else{managementEvent(s,'recall','Entrega cancelada: destino indisponível ou transferências desativadas.',m.from);report(s,'Comboio retornando','O destino não pertence mais à sua casa ou a regra de transferência foi desativada.','transport');}
  startConvoyReturn(s,m,m.destination);return;
 }
 const home=closestOwned(s,m.destination,m.returnTo||m.from);
 if(!home){managementEvent(s,'lost','Sem destino próprio: '+sum(m.cargo)+' recursos perdidos.',m.from);report(s,'Comboio perdido','Não há aldeia própria para receber a carga.','transport');return;}
 const {delivered,remaining}=storeCargo(s,home,m.cargo);
 managementEvent(s,'return','Mercadores retornaram a '+home.name+' · '+sum(delivered)+' recursos devolvidos'+(sum(remaining)?'; '+sum(remaining)+' sem espaço e perdidos.':'.'),home.id);
 if(sum(m.cargo))report(s,'Mercadores retornaram',home.name+' recebeu '+sum(delivered)+' recursos devolvidos.'+(sum(remaining)?' '+sum(remaining)+' recursos excedentes não couberam no estoque.':''),'transport',{resources:delivered,lost:remaining});
}
function recallConvoy(s,id){
 const m=s.convoys.find(x=>x.id===id&&x.phase==='out');if(!m)throw Error('Comboio de ida não encontrado.');
 const p=convoyPosition(s,m);s.convoys=s.convoys.filter(x=>x.id!==id);
 startConvoyReturn(s,m,{id:m.to,name:'Retorno da rota',x:p.x,y:p.y});
 managementEvent(s,'recall','Comboio recolhido: '+sum(m.cargo)+' recursos em retorno.',m.from);
}
function finishConvoy(s,id){const m=s.convoys.find(x=>x.id===id);if(!m)throw Error('Comboio não encontrado.');s.convoys=s.convoys.filter(x=>x.id!==id);resolveConvoy(s,m);}
function incomingCargo(s,id,k){return (s.convoys||[]).filter(m=>m.phase==='out'&&m.to===id).reduce((n,m)=>n+m.cargo[k],0);}
function automationActive(s){return setting(s,'managementAutomation')&&Object.values(s.management?.plans||{}).some(p=>p.enabled);}
function automationTurn(s){
 if(!automationActive(s))return;
 const g=s.management,vs=own(s).filter(v=>g.plans[v.id]?.enabled);if(!vs.length)return;
 const count=Math.min(vs.length,setting(s,'managementMaxVillages')),cursor=g.cursor%vs.length;
 for(let i=0;i<count;i++){
  const v=vs[(cursor+i)%vs.length],p=g.plans[v.id],notes=[],affordable=c=>KEYS.every(k=>v.resources[k]+1e-7>=c[k]+p.reserve||c[k]===0);
  if(p.buildEnabled&&v.queues.build.length<setting(s,'buildQueue')){
   for(const [k,target] of Object.entries(p.buildTargets)){
    const next=level(v,k)+1+v.queues.build.filter(q=>q.key===k).length;
    if(next>target||!reqMet(v,BUILD[k].req)||!affordable(buildingCost(v,k,next)))continue;
    enqueueBuild(s,v,k);notes.push(BUILD[k].name+' nível '+next+' enfileirado');managementEvent(s,'auto-build',v.name+' · '+notes.at(-1)+'.',v.id);break;
   }
  }
  if(p.trainEnabled&&v.queues.train.length<setting(s,'trainQueue')){
   for(const [k,target] of Object.entries(p.trainTargets)){
    const need=target-v.troops[k]-v.queues.train.filter(q=>q.key===k).reduce((n,q)=>n+q.count,0);if(need<1||!reqMet(v,TROOPS[k].req))continue;
    let n=Math.min(need,setting(s,'managementTrainBatch'),...KEYS.map((r,i)=>TROOPS[k].cost[i]?Math.floor(Math.max(0,v.resources[r]-p.reserve)/TROOPS[k].cost[i]):100000));
    if(setting(s,'troopUpkeep')&&TROOPS[k].food>0){
     const pending=v.queues.train.reduce((a,q)=>a+q.count*TROOPS[q.key].food,0),factor=.25*setting(s,'upkeepMultiplier')*setting(s,'productionSpeed');
     if(factor>0)n=Math.min(n,Math.floor(Math.max(0,production(v,s).food-pending*factor)/(TROOPS[k].food*factor)));
    }
    if(n<1)continue;enqueueTrain(s,v,k,n);notes.push(n+' × '+TROOPS[k].name+' enfileirados');managementEvent(s,'auto-train',v.name+' · '+notes.at(-1)+'.',v.id);break;
   }
  }
  if(p.shipEnabled&&setting(s,'resourceTransfers')&&p.shipTo!==v.id&&lookup(s,p.shipTo)?.owner===PLAYER){
   const to=lookup(s,p.shipTo),cargo=dict(RES),keep=Math.max(p.reserve,p.shipThreshold);let space=Math.min(p.shipBatch,convoyCapacity(s,v));
   for(const k of KEYS){if(space<1||p.shipResource!=='all'&&p.shipResource!==k)continue;
    const surplus=Math.max(0,Math.floor(v.resources[k]-keep)),room=Math.max(0,Math.floor(capacity(to,s)-to.resources[k]-incomingCargo(s,to.id,k)));
    cargo[k]=Math.min(surplus,room,space);space-=cargo[k];
   }
   if(sum(cargo)>0){try{transferResources(s,v,to,cargo,true);notes.push(sum(cargo)+' recursos enviados');}catch{/* No cargo was debited on validation failure. */}}
  }
  p.lastStatus=notes.join(' · ')||'Aguardando recursos, requisitos, espaço ou metas';p.lastAt=s.last;
 }
 g.cursor=(cursor+count)%vs.length;g.revision++;
}

// Diplomatic relations are symmetric. The three existing houses remain the playable world.
const HOUSES=[PLAYER,...RIVALS];
const RELATIONS={neutral:{name:'Sem tratado',icon:'◌',color:'#967d57'},war:{name:'Guerra',icon:'⚔',color:'#a64632'},pact:{name:'Não agressão',icon:'⚖',color:'#9a793a'},alliance:{name:'Aliança',icon:'✦',color:'#527a51'},truce:{name:'Trégua',icon:'⌛',color:'#6989a6'},tribe:{name:'Mesma tribo',icon:'⚑',color:'#587f85'}};
const DIPLO_COLORS=['#88652e','#506e8c','#56794b','#a34e42','#735983','#43817c','#8b7962'];
const OFFER_KINDS=['pact','alliance','truce','invite'];
const houseValid=o=>HOUSES.includes(o);
const pairKey=(a,b)=>HOUSES.filter(o=>o===a||o===b).join(':');
const pairOK=(a,b)=>houseValid(a)&&houseValid(b)&&a!==b;
const houseVillages=(s,o)=>s.villages.filter(v=>v.owner===o);
const houseExists=(s,o)=>houseVillages(s,o).length>0;
const housePoints=(s,o)=>houseVillages(s,o).reduce((n,v)=>n+points(v),0);
const houseEmbassy=(s,o)=>Math.max(0,...houseVillages(s,o).map(v=>level(v,'embassy')));
const tribeOf=(s,o)=>s.diplomacy?.tribes.find(t=>t.members.includes(o))||null;
function diplomacyPair(s,a,b){return s.diplomacy?.relations[pairKey(a,b)]||{kind:'neutral',affinity:0,until:0,changed:0};}
function relation(s,a,b){
 if(a===b)return 'own';
 if(!pairOK(a,b)||!setting(s,'diplomacyEnabled'))return 'neutral';
 if(setting(s,'tribesEnabled')&&tribeOf(s,a)?.members.includes(b))return 'tribe';
 const r=diplomacyPair(s,a,b);
 return r.kind==='truce'&&r.until<=s.last?'neutral':r.kind;
}
function canHostile(s,a,b){
 if(a===b)return false;
 if(!pairOK(a,b)||!setting(s,'diplomacyEnabled'))return true;
 const r=relation(s,a,b);
 return !['alliance','pact','truce','tribe'].includes(r)&&(!setting(s,'diplomacyWarRequired')||r==='war');
}
function canSupport(s,a,b){return a===b||(pairOK(a,b)&&setting(s,'diplomacyEnabled')&&setting(s,'alliedSupport')&&['alliance','tribe'].includes(relation(s,a,b)));}
function diplomaticMissionAllowed(s,a,b,type){return type==='support'?canSupport(s,a,b):canHostile(s,a,b);}
function diplomacyBlockReason(s,a,b,type){
 if(type==='support')return 'Reforços somente entre aldeias da mesma casa ou aliadas, quando a regra está ativa.';
 if(a===b)return 'Não é possível atacar sua própria aldeia.';
 return setting(s,'diplomacyWarRequired')&&relation(s,a,b)==='neutral'?'Declare guerra antes de enviar uma missão hostil.':'Missão impedida por '+(RELATIONS[relation(s,a,b)]?.name||'um acordo diplomático')+'.';
}
function initializeDiplomacy(s){
 const raw=s.diplomacy&&typeof s.diplomacy==='object'?s.diplomacy:{},d={relations:{},tribes:[],offers:[],history:[],next:0,revision:int(raw.revision,0,1e9)};
 for(let i=0;i<HOUSES.length;i++)for(let j=i+1;j<HOUSES.length;j++){
  const key=pairKey(HOUSES[i],HOUSES[j]),r=raw.relations?.[key]||{},kind=Object.hasOwn(RELATIONS,r.kind)&&r.kind!=='tribe'?r.kind:'neutral';
  d.relations[key]={kind:kind==='truce'&&!(Number.isFinite(r.until)&&r.until>s.last)?'neutral':kind,affinity:int(r.affinity??0,-100,100),until:kind==='truce'&&Number.isFinite(r.until)&&r.until>s.last?r.until:0,changed:int(r.changed,0,s.last)};
 }
 const used=new Set(),ids=new Set(),tags=new Set();
 for(const t of Array.isArray(raw.tribes)?raw.tribes:[]){
  if(!t||typeof t.id!=='string'||ids.has(t.id)||!houseValid(t.leader)||used.has(t.leader))continue;
  const tag=String(t.tag||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);if(tag.length<2||tags.has(tag))continue;
  const members=[t.leader,...new Set((Array.isArray(t.members)?t.members:[]).filter(o=>houseValid(o)&&o!==t.leader&&!used.has(o)))];
  members.forEach(o=>used.add(o));ids.add(t.id);tags.add(tag);
  d.tribes.push({id:t.id,name:String(t.name||tag).slice(0,40),tag,color:DIPLO_COLORS.includes(t.color)?t.color:DIPLO_COLORS[0],leader:t.leader,members,description:String(t.description||'').slice(0,240),created:int(t.created,0,s.last)});
 }
 const offerIds=new Set(),pendingPairs=new Set();
 for(const q of (Array.isArray(raw.offers)?raw.offers:[]).slice(0,120)){
  if(!q||typeof q.id!=='string'||offerIds.has(q.id)||!pairOK(q.from,q.to)||!OFFER_KINDS.includes(q.kind)||!['pending','accepted','rejected','cancelled','expired'].includes(q.status)||!Number.isFinite(q.due)||!Number.isFinite(q.created))continue;
  const key=pairKey(q.from,q.to);if(q.status==='pending'&&pendingPairs.has(key))continue;if(q.status==='pending')pendingPairs.add(key);
  offerIds.add(q.id);d.offers.push({id:q.id,from:q.from,to:q.to,kind:q.kind,tribe:String(q.tribe||''),status:q.status,created:Math.max(0,Math.min(s.last,q.created)),due:Math.max(0,q.due),closed:int(q.closed,0,s.last),reason:String(q.reason||'').slice(0,180)});
 }
 d.history=(Array.isArray(raw.history)?raw.history:[]).filter(h=>h&&typeof h.text==='string'&&Number.isFinite(h.at)).slice(0,150).map(h=>({id:String(h.id||uid()),kind:String(h.kind||'event').slice(0,24),text:h.text.slice(0,350),at:Math.max(0,Math.min(s.last,h.at))}));
 d.next=Number.isFinite(raw.next)&&raw.next>=0?raw.next:s.last+setting(s,'diplomacyInterval')*1000;s.diplomacy=d;
}
function diplomacyEvent(s,kind,text,visible=true){
 const d=s.diplomacy;d.history.unshift({id:uid(),kind,text,at:s.last});d.history=d.history.slice(0,150);d.revision++;
 if(visible)report(s,'Diplomacia · '+({relation:'Tratado',offer:'Proposta',accepted:'Acordo aceito',rejected:'Acordo rejeitado',tribe:'Tribo',expired:'Trégua encerrada',gift:'Presente',cancelled:'Proposta cancelada'}[kind]||'Crônica'),text,'diplomacy');
}
function ensureDiplomacy(s,o,embassy=true){
 if(!setting(s,'diplomacyEnabled'))throw Error('Diplomacia desativada nas regras.');
 if(!houseValid(o)||!houseExists(s,o))throw Error('Esta casa não possui aldeias.');
 if(embassy&&setting(s,'diplomacyEmbassyRequired')&&houseEmbassy(s,o)<setting(s,'diplomacyEmbassyLevel'))throw Error('Construa uma Embaixada de nível '+setting(s,'diplomacyEmbassyLevel')+' em uma aldeia da casa.');
}
function setAffinity(s,a,b,amount,absolute=false){
 if(!pairOK(a,b))throw Error('Escolha duas casas diferentes.');
 const r=diplomacyPair(s,a,b);r.affinity=int(absolute?amount:r.affinity+amount,-100,100);s.diplomacy.revision++;return r.affinity;
}
function closeOffer(s,q,status,reason){
 q.status=status;q.closed=s.last;q.reason=String(reason||'').slice(0,180);
 diplomacyEvent(s,status,ownerName(s,q.from)+' → '+ownerName(s,q.to)+': '+offerName(q.kind)+' · '+(reason||status)+'.',q.from===PLAYER||q.to===PLAYER);
}
function cancelPairOffers(s,a,b,except=''){
 for(const q of s.diplomacy.offers)if(q.status==='pending'&&q.id!==except&&pairKey(q.from,q.to)===pairKey(a,b))closeOffer(s,q,'cancelled','Relação alterada');
}
function setRelation(s,a,b,kind,admin=false,except=''){
 if(!pairOK(a,b)||!Object.hasOwn(RELATIONS,kind)||kind==='tribe')throw Error('Relação inválida.');
 if(!admin){ensureDiplomacy(s,a,false);if(!houseExists(s,b))throw Error('Casa sem aldeias.');}
 if(tribeOf(s,a)?.members.includes(b))throw Error('Casas da mesma tribo já são aliadas. Remova a associação primeiro.');
 const r=diplomacyPair(s,a,b);r.kind=kind;r.until=kind==='truce'?s.last+setting(s,'diplomacyTruceHours')*3600000:0;r.changed=s.last;
 cancelPairOffers(s,a,b,except);
 diplomacyEvent(s,'relation',ownerName(s,a)+' ↔ '+ownerName(s,b)+' · '+RELATIONS[kind].name+'.',a===PLAYER||b===PLAYER);return r;
}
function declareWar(s,a,b){
 ensureDiplomacy(s,a,false);const r=relation(s,a,b);
 if(['tribe','truce','pact','alliance'].includes(r))throw Error('Encerre o acordo vigente e aguarde o término da trégua.');
 if(r==='war')throw Error('As casas já estão em guerra.');
 setRelation(s,a,b,'war');setAffinity(s,a,b,-20);
}
function endTreaty(s,a,b){
 ensureDiplomacy(s,a,false);if(!['pact','alliance'].includes(relation(s,a,b)))throw Error('Não há tratado que possa ser encerrado.');
 setRelation(s,a,b,'truce');setAffinity(s,a,b,-10);
}
function createTribe(s,leader,raw,admin=false){
 if(!admin){ensureDiplomacy(s,leader);if(!setting(s,'tribesEnabled'))throw Error('Tribos desativadas nas regras.');}
 if(!houseValid(leader)||tribeOf(s,leader))throw Error('A casa já pertence a uma tribo ou é inválida.');
 const t={id:uid(),leader,members:[leader],created:s.last};editTribe(s,t,raw,true);s.diplomacy.tribes.push(t);
 diplomacyEvent(s,'tribe',ownerName(s,leader)+' fundou '+t.name+' ['+t.tag+'].',leader===PLAYER);return t;
}
function editTribe(s,t,raw,isNew=false){
 const name=String(raw.name||'').trim().slice(0,40),tag=String(raw.tag||'').trim().toUpperCase();
 if(name.length<3||!/^[A-Z0-9]{2,6}$/.test(tag))throw Error('Nome com 3 a 40 caracteres e sigla de 2 a 6 letras/números.');
 if(s.diplomacy.tribes.some(x=>x.id!==t.id&&(x.tag===tag||x.name.toLocaleLowerCase('pt-BR')===name.toLocaleLowerCase('pt-BR'))))throw Error('Nome ou sigla já existe.');
 Object.assign(t,{name,tag,color:DIPLO_COLORS.includes(raw.color)?raw.color:DIPLO_COLORS[0],description:String(raw.description||'').trim().slice(0,240)});
 if(!isNew)diplomacyEvent(s,'tribe','Identidade de '+name+' ['+tag+'] atualizada.',t.members.includes(PLAYER));return t;
}
function addTribeMember(s,t,o,admin=false){
 if(!t||!s.diplomacy.tribes.includes(t)||!houseValid(o)||tribeOf(s,o)||!houseExists(s,o))throw Error('Casa indisponível para associação.');
 if(!admin){if(!setting(s,'tribesEnabled')||!setting(s,'diplomacyEnabled'))throw Error('Tribos desativadas.');if(t.members.some(m=>['war','truce'].includes(relation(s,m,o))))throw Error('Encerre conflitos ou aguarde as tréguas com os membros.');}
 for(const m of t.members){const r=diplomacyPair(s,m,o);r.kind='neutral';r.until=0;r.changed=s.last;cancelPairOffers(s,m,o);}
 t.members.push(o);diplomacyEvent(s,'tribe',ownerName(s,o)+' entrou em '+t.name+' ['+t.tag+'].',o===PLAYER||t.members.includes(PLAYER));return t;
}
function transferTribeLeadership(s,t,to,admin=false){
 if(!t||!s.diplomacy.tribes.includes(t)||!t.members.includes(to)||!houseExists(s,to)||t.leader===to)throw Error('Escolha outro membro com aldeias.');
 if(!admin){ensureDiplomacy(s,t.leader,false);if(!setting(s,'tribesEnabled'))throw Error('Tribos desativadas.');}
 const old=t.leader;t.leader=to;
 for(const q of s.diplomacy.offers)if(q.status==='pending'&&q.kind==='invite'&&q.tribe===t.id&&q.from===old)closeOffer(s,q,'cancelled','Liderança alterada');
 diplomacyEvent(s,'tribe',ownerName(s,to)+' assumiu a liderança de '+t.name+'.',t.members.includes(PLAYER));return t;
}
function leaveTribe(s,o,admin=false){
 const t=tribeOf(s,o);if(!t)throw Error('Casa sem tribo.');
 if(!admin){ensureDiplomacy(s,o,false);if(!setting(s,'tribesEnabled'))throw Error('Tribos desativadas.');}
 const others=t.members.filter(m=>m!==o),visible=t.members.includes(PLAYER);t.members=others;
 if(!others.length)s.diplomacy.tribes=s.diplomacy.tribes.filter(x=>x.id!==t.id);
 else if(t.leader===o)t.leader=others[0];
 for(const m of others){const r=diplomacyPair(s,m,o);r.kind='truce';r.until=s.last+setting(s,'diplomacyTruceHours')*3600000;r.changed=s.last;cancelPairOffers(s,m,o);}
 for(const q of s.diplomacy.offers)if(q.status==='pending'&&q.kind==='invite'&&q.tribe===t.id&&q.from===o)closeOffer(s,q,'cancelled','Liderança alterada');
 diplomacyEvent(s,'tribe',ownerName(s,o)+' saiu de '+t.name+(others.length?' · trégua com antigos membros.':' · tribo dissolvida.'),visible);
}
function dissolveTribe(s,t,admin=false){
 if(!t||!s.diplomacy.tribes.includes(t))throw Error('Tribo inexistente.');
 if(!admin){ensureDiplomacy(s,t.leader,false);if(!setting(s,'tribesEnabled'))throw Error('Tribos desativadas.');}
 while(t.members.length)leaveTribe(s,t.members[0],true);
 for(const q of s.diplomacy.offers)if(q.status==='pending'&&q.tribe===t.id)closeOffer(s,q,'cancelled','Tribo dissolvida');
}
const offerName=k=>k==='invite'?'Convite para tribo':RELATIONS[k]?.name||'Proposta';
function offerEligible(s,from,to,kind,tribe=''){
 if(!pairOK(from,to)||!OFFER_KINDS.includes(kind)||!houseExists(s,from)||!houseExists(s,to))return 'Casas ou proposta indisponíveis.';
 const r=relation(s,from,to);
 if(r==='tribe')return 'Casas já pertencem à mesma tribo.';
 if(kind==='invite'){
  if(!setting(s,'tribesEnabled'))return 'Tribos desativadas.';
  const t=s.diplomacy.tribes.find(t=>t.id===tribe&&t.leader===from);if(!t||tribeOf(s,to))return 'Convite requer uma tribo liderada pelo remetente e uma casa sem tribo.';
  if(t.members.some(m=>['war','truce'].includes(relation(s,m,to))))return 'A casa tem guerra ou trégua com um dos membros.';
 }else if(kind==='truce'){if(r!=='war')return 'A trégua só pode ser negociada durante uma guerra.';}
 else if(r===kind||r==='alliance'||r==='war'||r==='truce')return 'A relação atual não permite essa proposta.';
 return '';
}
function offerScore(s,from,to,kind){
 const p=s.aiProfiles[to],person=p?.personality||'balanced',agg=p?.aggression??100,aff=diplomacyPair(s,from,to).affinity;
 const strength=Math.max(-20,Math.min(20,Math.log2((housePoints(s,from)+100)/(housePoints(s,to)+100))*10));
 return Math.round(aff+strength+(person==='defensive'||person==='economic'?18:person==='aggressive'?-10:5)+(100-agg)*.20+(kind==='truce'?35:kind==='pact'?20:kind==='invite'?-10:0));
}
function propose(s,from,to,kind,tribe='',automatic=false){
 ensureDiplomacy(s,from,!automatic&&kind!=='truce');
 const reason=offerEligible(s,from,to,kind,tribe);if(reason)throw Error(reason);
 const d=s.diplomacy,key=pairKey(from,to);
 if(d.offers.some(q=>q.status==='pending'&&pairKey(q.from,q.to)===key))throw Error('Já existe proposta pendente entre estas casas.');
 const recent=d.offers.find(q=>q.from===from&&q.to===to&&q.status!=='pending');
 if(recent&&s.last-recent.closed<setting(s,'diplomacyCooldown')*1000)throw Error('Aguarde o intervalo entre propostas.');
 const q={id:uid(),from,to,kind,tribe,status:'pending',created:s.last,due:s.last+setting(s,to===PLAYER?'diplomacyOfferHours':'diplomacyResponseSeconds')*(to===PLAYER?3600000:1000),closed:0,reason:''};
 d.offers.unshift(q);if(d.offers.length>120)d.offers=d.offers.filter((o,i)=>i<110||o.status==='pending').slice(0,120);
 diplomacyEvent(s,'offer',ownerName(s,from)+' propôs '+offerName(kind)+' a '+ownerName(s,to)+'.',from===PLAYER||to===PLAYER);return q;
}
function answerOffer(s,id,accept,actor,admin=false){
 const q=s.diplomacy.offers.find(q=>q.id===id&&q.status==='pending');if(!q)throw Error('Proposta indisponível.');
 if(!admin&&actor!==q.to)throw Error('Somente o destinatário pode responder.');
 if(!admin)ensureDiplomacy(s,actor,false);
 if(!accept){closeOffer(s,q,'rejected','Proposta recusada');return q;}
 const reason=offerEligible(s,q.from,q.to,q.kind,q.tribe);
 if(reason){closeOffer(s,q,'cancelled',reason);return q;}
 // Mark resolved before changing the relation; no cancellation of the accepted offer.
 q.status='accepted';
 if(q.kind==='invite')addTribeMember(s,s.diplomacy.tribes.find(t=>t.id===q.tribe),q.to,admin);
 else setRelation(s,q.from,q.to,q.kind,true,q.id);
 setAffinity(s,q.from,q.to,8);closeOffer(s,q,'accepted','Proposta aceita');return q;
}
function cancelOffer(s,id,actor,admin=false){
 const q=s.diplomacy.offers.find(q=>q.id===id&&q.status==='pending');if(!q||!admin&&q.from!==actor)throw Error('Proposta indisponível.');
 closeOffer(s,q,'cancelled','Cancelada pelo remetente');
}
function giftGold(s,from,to,amount){
 ensureDiplomacy(s,from.owner);if(!pairOK(from.owner,to)||!houseExists(s,to)||relation(s,from.owner,to)==='war')throw Error('Presente indisponível.');
 const n=int(amount,1,1000000);if(n>from.resources.gold)throw Error('Ouro insuficiente.');
 const dest=houseVillages(s,to).sort((a,b)=>(capacity(b,s)-b.resources.gold)-(capacity(a,s)-a.resources.gold))[0];
 const accepted=Math.min(n,Math.floor(capacity(dest,s)-dest.resources.gold));if(accepted<setting(s,'diplomacyGiftRate'))throw Error('O presente deve entregar ao menos '+setting(s,'diplomacyGiftRate')+' ouro. Confira o estoque e o espaço da casa.');
 from.resources.gold-=accepted;dest.resources.gold+=accepted;
 const gain=Math.min(20,Math.max(1,Math.floor(accepted/setting(s,'diplomacyGiftRate'))));setAffinity(s,from.owner,to,gain);
 diplomacyEvent(s,'gift',ownerName(s,from.owner)+' enviou '+accepted+' ouro a '+ownerName(s,to)+' (afinidade +'+gain+').');return accepted;
}
function shiftDiplomacy(s,dt){
 const d=s.diplomacy;d.next+=dt;
 for(const r of Object.values(d.relations))if(r.kind==='truce')r.until+=dt;
 for(const q of d.offers){if(q.status==='pending')q.due+=dt;else if(q.closed)q.closed+=dt;}
}
function diplomacyDue(s){
 if(!setting(s,'diplomacyEnabled'))return Infinity;
 const d=s.diplomacy;return Math.min(...Object.values(d.relations).filter(r=>r.kind==='truce').map(r=>r.until),...d.offers.filter(q=>q.status==='pending').map(q=>q.due),setting(s,'diplomacyAI')&&setting(s,'ai')?d.next:Infinity);
}
function diplomacyTurn(s,allowAI=true){
 const d=s.diplomacy;if(!setting(s,'diplomacyEnabled'))return;
 for(const [key,r] of Object.entries(d.relations))if(r.kind==='truce'&&r.until<=s.last){const [a,b]=key.split(':');r.kind='neutral';r.until=0;r.changed=s.last;diplomacyEvent(s,'expired','Trégua entre '+ownerName(s,a)+' e '+ownerName(s,b)+' encerrada.',a===PLAYER||b===PLAYER);}
 for(const q of d.offers.filter(q=>q.status==='pending'&&q.due<=s.last)){
  if(q.to===PLAYER){closeOffer(s,q,'expired','Prazo de resposta encerrado');continue;}
  const reason=offerEligible(s,q.from,q.to,q.kind,q.tribe);
  if(reason){closeOffer(s,q,'cancelled',reason);continue;}
  const score=offerScore(s,q.from,q.to,q.kind);
  if(score<setting(s,'diplomacyAcceptance'))closeOffer(s,q,'rejected','A casa não considera o acordo vantajoso (avaliação '+score+').');
  else answerOffer(s,q.id,true,q.to);
 }
 if(d.next<=s.last){
  d.next=s.last+setting(s,'diplomacyInterval')*1000;
  if(allowAI&&setting(s,'diplomacyAI')&&setting(s,'ai'))for(const o of RIVALS){
   if(!s.aiProfiles[o]?.enabled||!houseExists(s,o))continue;
   for(const to of HOUSES.filter(x=>x!==o)){
    const r=relation(s,o,to),tribe=tribeOf(s,o),invite=tribe?.leader===o&&diplomacyPair(s,o,to).affinity>=40&&!offerEligible(s,o,to,'invite',tribe.id),kind=invite?'invite':r==='war'?'truce':r==='neutral'?'pact':r==='pact'?'alliance':null;
    if(!kind||diplomacyPair(s,o,to).affinity<(kind==='truce'?-35:kind==='pact'?0:40))continue;
    if(to!==PLAYER&&offerScore(s,o,to,kind)<setting(s,'diplomacyAcceptance'))continue;
    if(to===PLAYER&&offerScore(s,to,o,kind)<setting(s,'diplomacyAcceptance'))continue;
    try{propose(s,o,to,kind,invite?tribe.id:'',true);break;}catch{}
   }
  }
 }
}

function tick(s,now=Date.now()){
 if(!Number.isFinite(now)||now<=s.last)return;
 if(s.settings.paused){const dt=now-s.last;for(const v of s.villages)for(const qs of Object.values(v.queues))for(const q of qs){q.start+=dt;q.end+=dt;}for(const m of [...s.missions,...(s.convoys||[])]){m.start+=dt;m.end+=dt;}if(s.management)s.management.next+=dt;shiftDiplomacy(s,dt);s.nextAI+=dt;s.nextNeutral+=dt;for(const a of Object.values(s.aiStats||{}))for(const k of ['lastConquestOrder','lastPlayerAttack'])if(a[k])a[k]+=dt;for(const data of Object.values(s.aiIntel||{}))for(const i of Object.values(data))i.at+=dt;s.last=now;return;}
 // Limit AI catch-up to the last 24h, but apply all production and pending events chronologically.
 if(s.nextAI<now-86400000)s.nextAI=now-86400000;
 if(!Number.isFinite(s.nextNeutral))s.nextNeutral=s.last+setting(s,'neutralInterval')*1000;if(s.nextNeutral<now-86400000)s.nextNeutral=now-86400000;
 if(s.management.next<now-86400000)s.management.next=now-86400000;
 if(s.diplomacy.next<now-86400000)s.diplomacy.next=now-86400000;
 const neutralActive=()=>setting(s,'barbarianGrowth')||setting(s,'bonusGrowth')||setting(s,'autoSpawn');
 let guard=0;
 while(s.last<now){
  const autonomous=guard++<25000;
  let next=now;
  for(const v of s.villages)for(const qs of Object.values(v.queues))if(qs[0])next=Math.min(next,Math.max(s.last,qs[0].end));
  for(const m of [...s.missions,...s.convoys])next=Math.min(next,Math.max(s.last,m.end));
 const diplomaticDue=diplomacyDue(s);if(Number.isFinite(diplomaticDue))next=Math.min(next,Math.max(s.last,diplomaticDue));
  if(autonomous&&automationActive(s))next=Math.min(next,Math.max(s.last,s.management.next));
  if(autonomous&&s.settings.ai)next=Math.min(next,Math.max(s.last,s.nextAI));
  if(autonomous&&neutralActive())next=Math.min(next,Math.max(s.last,s.nextNeutral));
  if(!setting(s,'diplomacyEnabled'))shiftDiplomacy(s,next-s.last);
  levelsAndResources(s,next-s.last);s.last=next;diplomacyTurn(s,autonomous);
  for(const v of s.villages)for(const type of Object.keys(v.queues)){let qs=v.queues[type];while(qs.length&&qs[0].end<=s.last)complete(s,v,type,qs.shift());}
  const due=s.missions.filter(m=>m.end<=s.last);s.missions=s.missions.filter(m=>m.end>s.last);due.forEach(m=>resolveMission(s,m));
  const deliveries=s.convoys.filter(m=>m.end<=s.last);s.convoys=s.convoys.filter(m=>m.end>s.last);deliveries.forEach(m=>resolveConvoy(s,m));
  if(autonomous&&automationActive(s)&&s.management.next<=s.last){automationTurn(s);s.management.next=s.last+setting(s,'managementInterval')*1000;}
  if(!autonomous||!automationActive(s))s.management.next=s.last+setting(s,'managementInterval')*1000;
  if(autonomous&&s.settings.ai&&s.nextAI<=s.last){aiTurn(s);s.nextAI=s.last+setting(s,'aiInterval')*1000;}
  if(!autonomous||!s.settings.ai)s.nextAI=s.last+setting(s,'aiInterval')*1000;
  if(autonomous&&neutralActive()&&s.nextNeutral<=s.last){neutralTurn(s);s.nextNeutral=s.last+setting(s,'neutralInterval')*1000;}
  if(!autonomous||!neutralActive())s.nextNeutral=s.last+setting(s,'neutralInterval')*1000;
 }
 if(s.last<now){levelsAndResources(s,now-s.last);s.last=now;}
}
function trade(s,v,from,to,amount){ensurePlayer(v);if(!setting(s,'allowMarket'))throw Error('Mercado desativado nas regras do jogo.');if(level(v,'market')<1)throw Error('Construa um mercado.');amount=int(amount,1,1e8);if(from===to||!KEYS.includes(from)||!KEYS.includes(to))throw Error('Selecione recursos diferentes.');if(v.resources[from]<amount)throw Error('Recursos insuficientes.');let rate=(from==='gold'?5:1)/(to==='gold'?5:1)*Math.min(.95,.7+level(v,'market')*.025);let got=Math.floor(amount*rate);if(got<1)throw Error('Valor muito baixo.');if(v.resources[to]+got>capacity(v,s))throw Error('Armazém sem espaço.');v.resources[from]-=amount;v.resources[to]+=got;return got;}
function terrain(x,y){
 const river=8+Math.sin(y*.31)*2.5+y*.34;
 const lake=((x-34)/4.7)**2+((y-8)/3.4)**2;
 if(Math.abs(x-river)<.68||(lake<1&&x>29))return 'water';
 const mountain=Math.sin(x*.30+y*.21)+Math.cos(y*.43-x*.13);
 const woods=Math.sin(x*.61)*.4+Math.cos(y*.61)*.32+Math.sin(x*.26+y*.46)*.8+Math.cos(x*.41-y*.23)*.42;
 if(mountain>1.45&&x>19)return 'hill';
 if(woods>.56)return 'forest';
 if(Math.sin(x*.35-y*.29)+Math.cos(x*.28+y*.48)>1.02)return 'field';
 return 'grass';
}
// Territory is an informational projection, not ownership or a combat modifier.
const TERRITORY_OWNERS=['player',...RIVALS];
function influenceOf(v,s){
 const radius=setting(s,'influenceRadius')+Math.min(3,Math.floor(level(v,'castle')/10));
 const strength=1+Math.log2(1+buildingPoints(v)/1000)*.35;
 return {radius,strength};
}
function territoryMap(s){
 const cells=Array.from({length:WIDTH*HEIGHT},(_,i)=>{const x=i%WIDTH,y=Math.floor(i/WIDTH);return {x,y,terrain:terrain(x,y),owner:'free',rivals:[],scores:{}};});
 const occupied=new Map(s.villages.map(v=>[v.y*WIDTH+v.x,v]));
 const influence=setting(s,'territoryInfluence');
 if(influence)for(const v of s.villages){
  if(!TERRITORY_OWNERS.includes(v.owner))continue;
  const {radius,strength}=influenceOf(v,s);
  for(let y=Math.max(0,v.y-radius);y<=Math.min(HEIGHT-1,v.y+radius);y++)for(let x=Math.max(0,v.x-radius);x<=Math.min(WIDTH-1,v.x+radius);x++){
   const d=Math.hypot(x-v.x,y-v.y);if(d>radius)continue;
   const c=cells[y*WIDTH+x];if(c.terrain==='water'&&!occupied.has(y*WIDTH+x))continue;
   const score=strength*(1-d/(radius+1));c.scores[v.owner]=Math.max(c.scores[v.owner]||0,score);
  }
 }
 const summary={player:0,north:0,east:0,free:0,contested:0,water:0};
 const regions=REGIONS.map(r=>({...r,...summary,villages:0,bonus:0,owners:{player:0,north:0,east:0,neutral:0}}));
 for(let i=0;i<cells.length;i++){
  const c=cells[i],v=occupied.get(i),ranking=Object.entries(c.scores).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  if(v)c.owner=v.owner==='neutral'?'free':v.owner;
  else if(c.terrain==='water')c.owner='water';
  else if(ranking.length){
   const contested=ranking.length>1&&(ranking[0][1]-ranking[1][1])/ranking[0][1]<=setting(s,'contestPercent')/100;
   c.owner=contested?'contested':ranking[0][0];c.rivals=contested?ranking.filter(a=>(ranking[0][1]-a[1])/ranking[0][1]<=setting(s,'contestPercent')/100).map(a=>a[0]):[];
  }
  if(v)c.village=v.id;
  c.sector=regionAt(c.x,c.y).id;
  summary[c.owner]++;
  const r=regions[Math.floor(c.y/SECTOR_SIZE)*4+Math.floor(c.x/SECTOR_SIZE)];r[c.owner]++;if(v){r.villages++;r.owners[v.owner]++;if(v.kind==='bonus')r.bonus++;}
 }
 for(const c of cells){
  const edges=[];
  if(TERRITORY_OWNERS.includes(c.owner)||c.owner==='contested'){
   for(const [side,dx,dy] of [['n',0,-1],['e',1,0],['s',0,1],['w',-1,0]]){const nx=c.x+dx,ny=c.y+dy;if(nx<0||nx>=WIDTH||ny<0||ny>=HEIGHT||cells[ny*WIDTH+nx].owner!==c.owner)edges.push(side);}
  }
  c.edges=edges;
 }
 return {cells,summary,regions,land:cells.length-summary.water};
}
function territoryEvent(s,v,previous,kind='conquest',source=''){
 if(!s.territoryHistory)s.territoryHistory=[];
 s.territoryHistory.unshift({id:uid(),at:s.last,village:v.id,name:v.name,x:v.x,y:v.y,previous,owner:v.owner,kind,source});
 s.territoryHistory=s.territoryHistory.slice(0,150);
}
function changeOwner(s,v,owner,kind='admin',source=''){
 if(!v||!Object.hasOwn(OWNERS,owner))throw Error('Proprietário inválido.');
 const previous=v.owner;if(previous===owner)return false;
 v.owner=owner;v.loyalty=100;if(v.kind==='barbarian'&&owner!=='neutral')v.kind='normal';else if(v.kind!=='bonus'&&owner==='neutral')v.kind='barbarian';
 territoryEvent(s,v,previous,kind,source);pruneManagement(s);return true;
}
function missionPosition(s,m){
 if(m.type==='transport')return convoyPosition(s,m);
 const origin=lookup(s,m.phase==='return'?m.to:m.from);
 // If the origin village was captured, returning troops seek another village of their house.
 const original=lookup(s,m.from),fallback=m.phase==='return'&&original?.owner!==m.owner?s.villages.find(v=>v.owner===m.owner):null;
 const destination=m.phase==='return'?(fallback||original):lookup(s,m.to);
 if(!origin||!destination)return null;
 const fraction=Math.max(0,Math.min(1,(s.last-m.start)/Math.max(1,m.end-m.start)));
 return {origin,destination,fraction,x:origin.x+(destination.x-origin.x)*fraction,y:origin.y+(destination.y-origin.y)*fraction};
}
function populate(s,n,owner='neutral',lv=1,special='auto',options={}){
 if(!Object.hasOwn(OWNERS,owner))throw Error('Proprietário inválido.');
 n=int(n,1,200);lv=int(lv,1,10);
 const used=new Set(s.villages.map(v=>v.x+','+v.y)),spots=[],sector=REGIONS.find(r=>r.id===options.region);
 for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++)if(terrain(x,y)!=='water'&&!used.has(x+','+y)&&(!sector||regionAt(x,y).id===sector.id)){
  if(options.progressive&&s.villages.length){const d=Math.min(...s.villages.map(v=>Math.hypot(v.x-x,v.y-y)));if(d>setting(s,'frontierRadius'))continue;spots.push({x,y,d});}else spots.push({x,y});
 }
 if(spots.length<n)throw Error('Não há campos livres suficientes.');
 // Spread across the map; choose without replacement.
 for(let i=spots.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[spots[i],spots[j]]=[spots[j],spots[i]];}
 if(options.progressive)spots.sort((a,b)=>(b.d||0)-(a.d||0)); // first shuffled, then prefer the frontier.
 const names=['Vale','Refúgio','Ponte','Colina','Forte','Porto','Vigia','Bosque','Campo','Rochedo','Solar','Passagem'];
 const endings=['de Âmbar','do Carvalho','do Lobo','de Cinza','das Pedras','do Alvorecer','da Serra','do Vento','de Ferro','do Rio','da Névoa','do Pinheiro'];
 const created=[];for(const {x,y} of spots.slice(0,n)){
  const v=village(uid(),names[(x+y)%names.length]+' '+endings[(x*3+y*7)%endings.length]+' '+x+':'+y,x,y,owner,lv);
  setVillageKind(v,special);if(v.kind==='bonus')v.name=BONUSES[v.bonus].name+' '+x+':'+y;else if(v.kind==='barbarian')v.name='Aldeia bárbara '+x+':'+y;if(owner==='neutral'){v.troops.spear=Math.floor(v.troops.spear*.35);v.troops.sword=Math.floor(v.troops.sword*.25);v.troops.archer=0;v.buildings.wall=0;}
  for(const k of KEYS)v.resources[k]=Math.min(capacity(v,s),v.resources[k]);s.villages.push(v);created.push(v);territoryEvent(s,v,null,options.progressive||options.automatic?'spawn':'founding');
 }
 return created;
}
function setVillageKind(v,special='auto'){
 if(special==='random')special=Object.keys(BONUSES)[Math.floor(Math.random()*Object.keys(BONUSES).length)];
 if(typeof special==='string'&&Object.hasOwn(BONUSES,special)){v.kind='bonus';v.bonus=special;}
 else{v.kind=v.owner==='neutral'?'barbarian':'normal';v.bonus=null;}
 return v;
}
function seedSpecialVillages(s){
 if(s.specialSeeded)return;
 s.specialSeeded=true;
 const used=new Set(s.villages.map(v=>v.x+','+v.y)),home=current(s),spots=[];
 for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){if(used.has(x+','+y)||terrain(x,y)==='water')continue;const d=distance(home,{x,y});if(d>=3)spots.push({x,y,d});}
 // Distribute a few settlements around the starting region and further out, avoiding duplicate coordinates.
 const specials=[...Array(Math.max(0,10-s.villages.filter(v=>v.owner==='neutral'&&v.kind==='barbarian').length)).fill('auto'),...Object.keys(BONUSES).filter(k=>!s.villages.some(v=>v.kind==='bonus'&&v.bonus===k))];
 for(let i=0;i<specials.length&&spots.length;i++){
  const special=specials[i],desired=5+(i%5)*3+Math.floor(i/5)*2;
  spots.sort((a,b)=>Math.abs(a.d-desired)-Math.abs(b.d-desired)||((a.x*37+a.y*19+i*13)%97)-((b.x*37+b.y*19+i*13)%97));
  const {x,y}=spots.shift(),v=village('special-'+x+'-'+y,(special==='auto'?'Aldeia bárbara':BONUSES[special].name)+' '+x+':'+y,x,y,'neutral',1);
  while(s.villages.some(a=>a.id===v.id))v.id=uid();
  setVillageKind(v,special);v.troops=dict(TROOPS);v.buildings.wall=0;
  for(const k of KEYS)v.resources[k]=Math.min(capacity(v,s),v.resources[k]);s.villages.push(v);
 }
}
function neutralTurn(s){
 let changed=false;
 for(const v of s.villages){
  if(v.owner!=='neutral')continue;
  const isBonus=v.kind==='bonus';
  if(!setting(s,isBonus?'bonusGrowth':'barbarianGrowth'))continue;
  const limit=setting(s,isBonus?'bonusMaxPoints':'barbarianMaxPoints');
  if(buildingPoints(v)+POINTS.building>limit)continue;
  const order=['warehouse','lumber','quarry','mine','farm','castle','treasury','hideout','market','barracks','wall','academy','smith','tower','hospital','stable','workshop','embassy'];
  const candidates=order.filter(k=>level(v,k)<BUILD[k].max&&reqMet(v,BUILD[k].req));
  candidates.sort((a,b)=>level(v,a)-level(v,b)||order.indexOf(a)-order.indexOf(b));
  if(candidates.length){v.buildings[candidates[0]]++;changed=true;}
 }
 if(setting(s,'autoSpawn')&&s.villages.filter(v=>v.owner==='neutral').length<setting(s,'neutralSpawnCap')){
  try{const special=Math.random()*100<setting(s,'bonusSpawnChance')?'random':'auto';populate(s,1,'neutral',1,special,{automatic:true,progressive:setting(s,'progressiveSpawn')});changed=true;}catch{}
 }
 if(changed)s.neutralRevision=(s.neutralRevision||0)+1;
}
function deleteReports(s,ids=null){
 const before=s.reports.length,remove=ids===null?null:new Set(ids);
 s.reports=remove?s.reports.filter(r=>!remove.has(r.id)):[];return before-s.reports.length;
}
function validate(raw){
 if(!raw||raw.version!==1||!Array.isArray(raw.villages)||!raw.villages.length||raw.villages.length>WIDTH*HEIGHT||!raw.profile||!raw.settings||!Array.isArray(raw.missions)||!Array.isArray(raw.reports)||!Array.isArray(raw.logs)||!Number.isFinite(raw.last)||raw.last<0||raw.last>Date.now()+86400000)throw Error('Arquivo de progresso incompatível.');
 const s=clone(raw), ids=new Set(), coords=new Set();
 s.profile.name=String(s.profile.name||'Lorde').slice(0,40);s.profile.house=String(s.profile.house||'Minha casa').slice(0,40);s.settings.world=String(s.settings.world||'Terras de Auren').slice(0,50);
 s.settings=normalizeSettings(s.settings);s.nextAI=Number.isFinite(s.nextAI)?s.nextAI:s.last+s.settings.aiInterval*1000;s.nextNeutral=Number.isFinite(s.nextNeutral)?s.nextNeutral:s.last+s.settings.neutralInterval*1000;s.neutralRevision=int(s.neutralRevision,0,1e9);
 const validTime=x=>Number.isFinite(x)&&x>=0;
 for(const v of s.villages){
  if(typeof v.id!=='string'||ids.has(v.id)||!Object.hasOwn(OWNERS,v.owner)||!Number.isInteger(v.x)||!Number.isInteger(v.y)||v.x<0||v.x>=WIDTH||v.y<0||v.y>=HEIGHT||coords.has(v.x+','+v.y)||!v.buildings||!v.resources||!v.troops||!v.tech||!v.queues)throw Error('Aldeia inválida no arquivo.');
  ids.add(v.id);coords.add(v.x+','+v.y);v.name=String(v.name||'Aldeia').slice(0,40);v.note=typeof v.note==='string'?v.note.slice(0,240):'';v.bookmarked=!!v.bookmarked;v.loyalty=loyalty(v);setVillageKind(v,v.kind==='bonus'?v.bonus:'auto');
  for(const k in BUILD)v.buildings[k]=int(v.buildings[k],0,BUILD[k].max);for(const k in TROOPS)v.troops[k]=int(v.troops[k],0,100000000);for(const k in TECH)v.tech[k]=int(v.tech[k],0,10);for(const k in RES)v.resources[k]=Math.min(capacity(v,s),Math.max(0,Number(v.resources[k])||0));
  for(const type of ['build','train','research']){if(!Array.isArray(v.queues[type]))throw Error('Fila inválida.');const defs=type==='build'?BUILD:type==='train'?TROOPS:TECH;for(const q of v.queues[type]){if(!defs[q.key]||!validTime(q.start)||!validTime(q.end)||q.end<q.start||typeof q.id!=='string'||!q.cost||(type==='train'?(!Number.isInteger(q.count)||q.count<1):(!Number.isInteger(q.target)||q.target<1||q.target>(type==='build'?defs[q.key].max:10))))throw Error('Item inválido na fila.');for(const k in RES)q.cost[k]=int(q.cost[k]);}}
 }
 for(const m of s.missions){if(typeof m.id!=='string'||!ids.has(m.from)||!ids.has(m.to)||!Object.hasOwn(OWNERS,m.owner)||!['raid','attack','conquer','spy','support'].includes(m.type)||!['out','return'].includes(m.phase)||!validTime(m.start)||!validTime(m.end)||m.end<m.start||!validTime(m.travel)||!m.troops||!m.loot||!m.tech)throw Error('Missão inválida.');for(const k in TROOPS)m.troops[k]=int(m.troops[k],0,100000000);for(const k in RES)m.loot[k]=int(m.loot[k]);for(const k in TECH)m.tech[k]=int(m.tech[k],0,10);m.smith=int(m.smith,0,20);m.hospital=int(m.hospital,0,20);m.tactic=validTactic(m.tactic);m.siegeTarget=validSiegeTarget(m.siegeTarget);}
 s.reports=s.reports.filter(r=>r&&typeof r.title==='string'&&typeof r.text==='string').slice(0,120);s.logs=s.logs.filter(r=>r&&typeof r.text==='string').slice(0,200);
 if(!s.rules||typeof s.rules!=='object')s.rules={};
 s.territoryHistory=Array.isArray(s.territoryHistory)?s.territoryHistory.filter(e=>e&&typeof e.village==='string'&&Number.isInteger(e.x)&&e.x>=0&&e.x<WIDTH&&Number.isInteger(e.y)&&e.y>=0&&e.y<HEIGHT&&Object.hasOwn(OWNERS,e.owner)&&(e.previous===null||Object.hasOwn(OWNERS,e.previous))&&['conquest','admin','founding','spawn'].includes(e.kind)&&Number.isFinite(e.at)).slice(0,150).map(e=>({id:String(e.id||uid()),at:Math.min(s.last,Math.max(0,e.at)),village:e.village,name:String(e.name||'Aldeia').slice(0,50),x:e.x,y:e.y,previous:e.previous,owner:e.owner,kind:e.kind,source:String(e.source||'')})):[];
 seedSpecialVillages(s);initializeAI(s,true);initializeManagement(s);initializeDiplomacy(s);return s;
}
root.OW={DIPLO_FLAGS,DIPLO_FIELDS,HOUSES,RELATIONS,DIPLO_COLORS,OFFER_KINDS,houseVillages,houseExists,housePoints,houseEmbassy,tribeOf,diplomacyPair,relation,canHostile,canSupport,diplomaticMissionAllowed,diplomacyBlockReason,setAffinity,setRelation,declareWar,endTreaty,createTribe,editTribe,addTribeMember,transferTribeLeadership,leaveTribe,dissolveTribe,offerName,offerEligible,offerScore,propose,answerOffer,cancelOffer,giftGold,diplomacyTurn,MANAGEMENT_FLAGS,MANAGEMENT_FIELDS,GROUP_COLORS,managementPlan,saveGroup,deleteGroup,updatePlan,pruneManagement,batchOrder,merchantTotal,merchantFree,merchantLoad,convoyCapacity,convoyTravel,convoySpeed,transferResources,convoyPosition,recallConvoy,finishConvoy,incomingCargo,automationActive,automationTurn,COMBAT_FLAGS,COMBAT_FIELDS,COMBAT_CLASSES,UNIT_COMBAT,TACTICS,validTactic,validSiegeTarget,defenseFactors,attackComposition,calculateBattle,battleInput,loyalty,MAP_FLAGS,MAP_FIELDS,REGIONS,SECTOR_SIZE,regionAt,territoryMap,influenceOf,territoryEvent,changeOwner,missionPosition,RIVALS,AI_PERSONALITIES,AI_FIELDS,AI_FLAGS,updateAIProfile,aiTurn,aiDefense,aiAttack,WORLD_DEFAULTS,WORLD_FIELDS,RULE_DEFAULTS,RULE_FIELDS,BONUSES,POINTS,BASE_INCOME,PRODUCERS,warehouseBase,bonusMultiplier,buildingProduction,grossProduction,protectedResources,missionAllowed,buildingPoints,setVillageKind,neutralTurn,seedSpecialVillages,normalizeSettings,updateSettings,rescaleQueues,advanceTime,populate,deleteReports,applyRules,RES,BUILD,TROOPS,TECH,TECH_MAX,OWNERS,KEYS,WIDTH,HEIGHT,PLAYER,int,dict,sum,clone,uid,village,fresh,lookup,own,current,ownerName,level,capacity,upkeep,production,canPay,pay,reqMet,reqText,buildingCost,trainingCost,researchCost,researchLimit,buildingTime,trainingTime,researchTime,points,log,report,enqueueBuild,enqueueTrain,enqueueResearch,cancel,complete,distance,travelTime,send,tick,trade,terrain,validate};
})(typeof window!=='undefined'?window:globalThis);
