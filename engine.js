/* OldWars • Motor de simulação independente da interface e do armazenamento. */
(function(root){
'use strict';
const RES={
 wood:{name:'Madeira',icon:'🪵',short:'MAD'},stone:{name:'Pedra',icon:'◆',short:'PED'},iron:{name:'Ferro',icon:'⛓',short:'FER'},food:{name:'Alimento',icon:'🌾',short:'ALI'},gold:{name:'Ouro',icon:'◉',short:'OUR'}
};
const BUILD={
 castle:{name:'Castelo',icon:'♜',description:'Governa a aldeia e desbloqueia novas construções.',cost:[110,130,70,45,0],time:60,max:30,req:{}},
 lumber:{name:'Serraria',icon:'🪓',description:'Produz madeira dos bosques.',cost:[60,40,20,25,0],time:30,max:30,req:{}},
 quarry:{name:'Pedreira',icon:'⛏',description:'Extrai pedra para fortificações.',cost:[55,60,25,20,0],time:30,max:30,req:{}},
 mine:{name:'Mina de ferro',icon:'⚒',description:'Fornece ferro para armas e armaduras.',cost:[65,75,35,20,0],time:35,max:30,req:{}},
 farm:{name:'Fazenda',icon:'🌾',description:'Gera alimentos e sustenta a população militar.',cost:[70,45,20,30,0],time:30,max:30,req:{}},
 warehouse:{name:'Armazém',icon:'▤',description:'Amplia a capacidade dos recursos e do ouro.',cost:[100,80,45,30,0],time:45,max:30,req:{}},
 barracks:{name:'Quartel',icon:'⚔',description:'Recruta soldados de infantaria e arqueiros.',cost:[125,90,95,40,0],time:65,max:20,req:{castle:1}},
 stable:{name:'Estábulo',icon:'♞',description:'Recruta cavalaria e batedores.',cost:[170,120,130,60,10],time:90,max:20,req:{castle:3,barracks:2}},
 workshop:{name:'Oficina de cerco',icon:'⚙',description:'Constrói armas para romper muralhas.',cost:[200,200,180,65,20],time:120,max:20,req:{castle:4,barracks:3}},
 academy:{name:'Academia',icon:'📖',description:'Pesquisa tecnologias de ataque, defesa e logística.',cost:[150,140,90,60,15],time:90,max:20,req:{castle:2}},
 smith:{name:'Ferreiro',icon:'⚒',description:'Cada nível melhora em 2% o poder militar.',cost:[145,130,145,50,10],time:80,max:20,req:{castle:2}},
 wall:{name:'Muralha',icon:'▥',description:'Cada nível oferece um bônus de 12% à defesa.',cost:[100,180,60,25,0],time:55,max:20,req:{castle:1}},
 market:{name:'Mercado',icon:'⚖',description:'Troca recursos com comerciantes neutros.',cost:[150,100,80,50,10],time:70,max:20,req:{castle:2}},
 tower:{name:'Torre de vigia',icon:'♜',description:'Reforça a capacidade defensiva e reduz perdas de espionagem.',cost:[90,160,70,35,0],time:70,max:20,req:{castle:2}},
 embassy:{name:'Embaixada',icon:'⚑',description:'Aumenta a pontuação diplomática. Alianças online serão futuras.',cost:[125,100,65,60,15],time:80,max:20,req:{castle:2}},
 hospital:{name:'Hospital',icon:'✚',description:'Recupera uma parte das baixas em batalhas.',cost:[150,120,70,100,10],time:90,max:20,req:{castle:3}},
 treasury:{name:'Tesouraria',icon:'◈',description:'Aumenta a produção de ouro.',cost:[100,180,90,40,20],time:85,max:20,req:{castle:2}},
 hideout:{name:'Esconderijo',icon:'▣',description:'Protege 200 recursos de cada tipo por nível contra saques.',cost:[80,120,40,30,0],time:50,max:20,req:{castle:1}}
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
const TECH={
 attack:{name:'Doutrina ofensiva',icon:'⚔',description:'+8% de ataque por nível.',cost:[160,100,180,80,25]},
 defense:{name:'Doutrina defensiva',icon:'🛡',description:'+8% de defesa por nível.',cost:[130,180,140,80,25]},
 logistics:{name:'Logística',icon:'⚑',description:'+10% de velocidade e saque por nível.',cost:[170,120,120,100,25]}
};
const BASE_BUILD=JSON.parse(JSON.stringify(BUILD)), BASE_TROOPS=JSON.parse(JSON.stringify(TROOPS));
const OWNERS={player:{name:'Casa do jogador',color:'#d9b66d'},north:{name:'Casa de Vargan',color:'#7f9fb0'},east:{name:'Ordem de Brumaforte',color:'#b47667'},neutral:{name:'Terras livres',color:'#8a9970'}};
const KEYS=Object.keys(RES), WIDTH=19, HEIGHT=15, PLAYER='player';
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
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function village(id,name,x,y,owner=PLAYER,lv=1){
 const buildings=dict(BUILD); for(const k of ['castle','lumber','quarry','mine','farm','warehouse','barracks','wall','hideout']) buildings[k]=lv;
 if(lv>=3){buildings.stable=1;buildings.academy=1;buildings.market=1;buildings.smith=1;}
 return {id,name,x,y,owner,buildings,resources:{wood:650*lv,stone:600*lv,iron:550*lv,food:700*lv,gold:80*lv},troops:{...dict(TROOPS),spear:25*lv,sword:15*lv,archer:8*lv},tech:dict(TECH),queues:{build:[],train:[],research:[]}};
}
function fresh(now=Date.now()){
 const vs=[village('home','Valedoferro',9,7),village('n1','Bosque Cinzento',7,6,'neutral',1),village('n2','Ponte dos Corvos',12,8,'neutral',1),village('n3','Vila de Pedra',4,10,'neutral',2),village('n4','Vales do Sul',14,12,'neutral',2),village('n5','Carvalhal',10,3,'neutral',1),village('a1','Forte Vargan',3,3,'north',3),village('a2','Vigia do Norte',5,5,'north',2),village('b1','Brumaforte',15,4,'east',3),village('b2','Campos de Arven',15,8,'east',2)];
 for(const v of vs.filter(v=>v.owner==='neutral')){v.troops.spear=Math.floor(v.troops.spear*.35);v.troops.sword=Math.floor(v.troops.sword*.25);v.troops.archer=0;v.buildings.wall=0;}
 return {version:1,rules:{},profile:{name:'Lorde Lucas',house:'Casa Valedoferro'},settings:{world:'Terras de Auren',productionSpeed:5,buildSpeed:5,trainSpeed:5,travelSpeed:10,ai:true,paused:false},villages:vs,selected:'home',missions:[],reports:[],logs:[],last:now,nextAI:now+180000};
}
const lookup=(s,id)=>s.villages.find(v=>v.id===id);
const own=(s)=>s.villages.filter(v=>v.owner===PLAYER);
const current=s=>own(s).find(v=>v.id===s.selected)||own(s)[0]||s.villages[0];
const ownerName=(s,o)=>o===PLAYER?s.profile.house:OWNERS[o]?.name||'Desconhecido';
const level=(v,k)=>v.buildings[k]||0;
const capacity=v=>1200+level(v,'warehouse')*1800;
const upkeep=v=>sum(Object.fromEntries(Object.keys(TROOPS).map(k=>[k,v.troops[k]*TROOPS[k].food])))*0.25;
function production(v,s){const p=s.settings.productionSpeed;return {wood:(80+level(v,'lumber')*170)*p,stone:(80+level(v,'quarry')*155)*p,iron:(70+level(v,'mine')*145)*p,food:(110+level(v,'farm')*200-upkeep(v))*p,gold:(6+level(v,'treasury')*22+level(v,'castle')*3)*p};}
const canPay=(v,c)=>KEYS.every(k=>v.resources[k]+1e-7>=(c[k]||0));
const pay=(v,c)=>KEYS.forEach(k=>v.resources[k]-=(c[k]||0));
const reqMet=(v,r)=>Object.entries(r).every(([k,n])=>level(v,k)>=n);
const reqText=r=>Object.entries(r).map(([k,n])=>BUILD[k].name+' '+n).join(', ')||'Nenhum';
const buildingCost=(v,k,target=level(v,k)+1)=>costObj(BUILD[k].cost,Math.pow(1.42,target-1));
const trainingCost=(k,n)=>costObj(TROOPS[k].cost,n);
const researchCost=(v,k)=>costObj(TECH[k].cost,Math.pow(1.65,v.tech[k]));
const points=v=>sum(v.buildings)*100+sum(v.troops)*3+sum(v.tech)*200;
function log(s,text,at=s.last){s.logs.unshift({id:uid(),text,at});s.logs=s.logs.slice(0,200);}
function report(s,title,text,kind='system',detail=null,at=s.last){s.reports.unshift({id:uid(),title,text,kind,detail,at,read:false});s.reports=s.reports.slice(0,120);}
function ensurePlayer(v){if(!v||v.owner!==PLAYER)throw Error('Escolha uma aldeia da sua casa.');}
function enqueueBuild(s,v,k){ensurePlayer(v);const b=BUILD[k];if(!b)throw Error('Edifício inválido.');if(v.queues.build.length>=3)throw Error('A fila de construção está cheia.');if(!reqMet(v,b.req))throw Error('Requisitos: '+reqText(b.req));const target=level(v,k)+1+v.queues.build.filter(q=>q.key===k).length;if(target>b.max)throw Error('Nível máximo atingido.');const c=buildingCost(v,k,target);if(!canPay(v,c))throw Error('Recursos insuficientes.');pay(v,c);const dur=Math.ceil(b.time*Math.pow(1.33,target-1)/s.settings.buildSpeed*1000);const start=Math.max(s.last,v.queues.build.at(-1)?.end||0);v.queues.build.push({id:uid(),key:k,target,start,end:start+dur,cost:c});}
function enqueueTrain(s,v,k,n){ensurePlayer(v);const t=TROOPS[k];n=int(n,0,100000);if(!t||n<1)throw Error('Informe uma quantidade válida.');if(v.queues.train.length>=5)throw Error('A fila de recrutamento está cheia.');if(!reqMet(v,t.req))throw Error('Requisitos: '+reqText(t.req));const c=trainingCost(k,n);if(!canPay(v,c))throw Error('Recursos insuficientes.');pay(v,c);let boost=1+Math.max(...Object.keys(t.req).map(k=>level(v,k)-1),0)*.06;const dur=Math.ceil(t.time*n/s.settings.trainSpeed/boost*1000);const start=Math.max(s.last,v.queues.train.at(-1)?.end||0);v.queues.train.push({id:uid(),key:k,count:n,start,end:start+dur,cost:c});}
function enqueueResearch(s,v,k){ensurePlayer(v);if(!TECH[k]||level(v,'academy')<1)throw Error('Construa uma academia.');if(v.queues.research.length)throw Error('Uma pesquisa já está em andamento.');if(v.tech[k]>=Math.min(10,level(v,'academy')+1))throw Error('Evolua a academia ou alcance máximo.');const cost=researchCost(v,k);if(!canPay(v,cost))throw Error('Recursos insuficientes.');pay(v,cost);v.queues.research.push({id:uid(),key:k,target:v.tech[k]+1,start:s.last,end:s.last+Math.ceil(120*Math.pow(1.4,v.tech[k])*1000/s.settings.buildSpeed),cost});}
function cancel(s,v,type,id,refund=true){const qs=v.queues[type];if(!qs)return;const i=qs.findIndex(q=>q.id===id);if(i<0)return;const q=qs[i], shift=q.end-Math.max(q.start,s.last);qs.splice(i,1);if(refund)KEYS.forEach(k=>v.resources[k]=Math.min(capacity(v),v.resources[k]+Math.floor(q.cost[k]*.8)));for(let j=i;j<qs.length;j++){const x=qs[j];x.start-=shift;x.end-=shift;if(type==='build'&&x.key===q.key)x.target--;}}
function complete(s,v,type,q){if(type==='build'){v.buildings[q.key]=Math.max(v.buildings[q.key],q.target);if(v.owner===PLAYER)report(s,'Construção concluída',BUILD[q.key].name+' alcançou o nível '+q.target+' em '+v.name+'.','build');}else if(type==='train'){v.troops[q.key]+=q.count;if(v.owner===PLAYER)report(s,'Recrutamento concluído',q.count+' × '+TROOPS[q.key].name+' chegaram a '+v.name+'.','train');}else{v.tech[q.key]=Math.max(v.tech[q.key],q.target);if(v.owner===PLAYER)report(s,'Pesquisa concluída',TECH[q.key].name+' alcançou o nível '+q.target+'.','research');}}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function travelTime(s,a,b,t){let speed=Math.min(...Object.keys(t).filter(k=>t[k]>0).map(k=>TROOPS[k].speed));if(!Number.isFinite(speed))return 0;return Math.max(3000,Math.round(distance(a,b)*3600000/speed/s.settings.travelSpeed/(1+a.tech.logistics*.1)));}
function send(s,from,to,units,type='raid',ai=false){if(!ai)ensurePlayer(from);if(!to||!from||to.id===from.id)throw Error('Destino inválido.');if(!['raid','attack','conquer','spy','support'].includes(type))throw Error('Missão inválida.');if(type==='support'&&from.owner!==to.owner)throw Error('Envie reforços somente para suas próprias aldeias.');if(type!=='support'&&from.owner===to.owner)throw Error('Não é possível atacar sua própria aldeia.');const t=dict(TROOPS);for(const k of Object.keys(t)){t[k]=int(units[k],0,1e7);if(t[k]>from.troops[k])throw Error('Tropas insuficientes: '+TROOPS[k].name);}if(!sum(t))throw Error('Selecione ao menos uma unidade.');if(type==='spy'&&(t.scout===0||sum(t)!==t.scout))throw Error('Espionagem exige apenas batedores.');if(type==='conquer'&&!t.commander)throw Error('A conquista exige um comandante.');for(const k of Object.keys(t))from.troops[k]-=t[k];const travel=travelTime(s,from,to,t);s.missions.push({id:uid(),from:from.id,to:to.id,owner:from.owner,type,phase:'out',troops:t,loot:dict(RES),travel,start:s.last,end:s.last+travel,tech:clone(from.tech),smith:level(from,'smith'),hospital:level(from,'hospital')});}
function power(t,mode){return Object.keys(TROOPS).reduce((a,k)=>a+(t[k]||0)*TROOPS[k][mode],0);}
function losses(t,f){return Object.fromEntries(Object.keys(TROOPS).map(k=>[k,Math.min(t[k],Math.round(t[k]*f))]));}
function minus(t,l){Object.keys(TROOPS).forEach(k=>t[k]=Math.max(0,t[k]-l[k]));}
function recover(t,l,h){Object.keys(TROOPS).forEach(k=>t[k]+=Math.floor(l[k]*Math.min(.35,h*.035)));}
function returnMission(s,m){if(!sum(m.troops)&&!sum(m.loot))return;s.missions.push({...m,phase:'return',start:s.last,end:s.last+m.travel});}
function resolveMission(s,m){let from=lookup(s,m.from),to=lookup(s,m.to);if(m.phase==='return'){const home=from?.owner===m.owner?from:s.villages.find(v=>v.owner===m.owner);if(home){for(const k in m.troops)home.troops[k]+=m.troops[k];for(const k in m.loot)home.resources[k]=Math.min(capacity(home),home.resources[k]+m.loot[k]);if(m.owner===PLAYER)report(s,'Exército retornou',home.name+' recebeu '+sum(m.troops)+' tropas e '+Math.floor(sum(m.loot))+' recursos.','return');}return;}
 if(!to){returnMission(s,m);return;}
 if(m.type==='support'){if(to.owner===m.owner){for(const k in m.troops)to.troops[k]+=m.troops[k];if(m.owner===PLAYER)report(s,'Reforços chegaram',sum(m.troops)+' soldados foram transferidos para '+to.name+'.','return');}else returnMission(s,m);return;}
 if(to.owner===m.owner){returnMission(s,m);return;}
 const visible=m.owner===PLAYER||to.owner===PLAYER;
 if(m.type==='spy'){const chance=to.troops.scout*2+level(to,'tower')*2;const lost=Math.min(m.troops.scout,Math.floor(chance/(1+level(from||to,'tower')*.12)));m.troops.scout-=lost;if(visible){report(s,'Espionagem: '+to.name,m.troops.scout>0?'Os batedores localizaram os recursos e tropas.':'Nenhum batedor sobreviveu.', 'spy',m.troops.scout>0?{resources:clone(to.resources),troops:clone(to.troops),wall:level(to,'wall'),lost}: {lost});}returnMission(s,m);return;}
 const siege=m.troops.ram*1.6+m.troops.catapult*.9+m.troops.trebuchet*1.4;
 const wallBefore=level(to,'wall'), wallAfter=Math.max(0,wallBefore-Math.floor(siege/10));
 const A=power(m.troops,'atk')*(1+m.tech.attack*.08+m.smith*.02);
 const D=Math.max(1,power(to.troops,'def')*(1+to.tech.defense*.08+level(to,'smith')*.02)*(1+wallAfter*.12+level(to,'tower')*.035)+level(to,'castle')*35);
 const won=A>D;const ratio=Math.min(A,D)/Math.max(A,D,1);
 const al=losses(m.troops,won?Math.min(.9,Math.pow(ratio,1.5)*.78):1);
 const dl=losses(to.troops,won?(m.type==='raid'?Math.min(1,.45+(1-ratio)*.5):1):Math.min(.85,Math.pow(ratio,1.5)*.75));
 minus(m.troops,al);minus(to.troops,dl);recover(m.troops,al,m.hospital);recover(to.troops,dl,level(to,'hospital'));
 let conquered=false;
 if(won){if(m.type!=='raid')to.buildings.wall=wallAfter;const lootCap=Math.floor(Object.keys(TROOPS).reduce((n,k)=>n+m.troops[k]*TROOPS[k].loot,0)*(1+m.tech.logistics*.1));let remaining=lootCap;if(m.type!=='conquer'||!m.troops.commander){for(let i=0;i<KEYS.length&&remaining>0;i++){const k=KEYS[i];const take=Math.max(0,Math.min(Math.floor(to.resources[k]-level(to,'hideout')*200),Math.ceil(remaining/(KEYS.length-i))));to.resources[k]-=take;m.loot[k]=take;remaining-=take;}}
 if(m.type==='conquer'&&m.troops.commander>0){const prev=to.owner;to.owner=m.owner;conquered=true;for(const k in m.troops)to.troops[k]+=m.troops[k];to.troops.commander=Math.max(0,to.troops.commander-1);m.troops=dict(TROOPS);to.queues={build:[],train:[],research:[]};if(prev===PLAYER&&own(s).length===0){report(s,'Seu reino foi tomado','Você pode recuperar aldeias no painel administrativo.','system');}}}
 if(visible){const outcome=m.owner===PLAYER?(won?'Vitória':'Derrota'):(won?'Defesa derrotada':'Defesa bem-sucedida');report(s,outcome+' · '+to.name,ownerName(s,m.owner)+' '+(won?'venceu':'foi repelida')+' em '+to.name+(conquered?' e conquistou a aldeia.':'.'),'battle',{attacker:from?.name||ownerName(s,m.owner),defender:to.name,attack:Math.round(A),defense:Math.round(D),attackerLosses:al,defenderLosses:dl,loot:clone(m.loot),conquered,wallBefore,wallAfter:level(to,'wall')});}
 if(!conquered)returnMission(s,m);
}
function levelsAndResources(s,dt){if(dt<=0)return;for(const v of s.villages){const p=production(v,s),cap=capacity(v);for(const k of KEYS)v.resources[k]=Math.max(0,Math.min(cap,v.resources[k]+p[k]*dt/3600000));}}
function aiTurn(s){if(!s.settings.ai)return;const foes=s.villages.filter(v=>v.owner==='north'||v.owner==='east');let v=foes[Math.floor(Math.random()*foes.length)];if(!v)return;const k=['lumber','quarry','mine','farm','wall'][Math.floor(Math.random()*5)];if(level(v,k)<8&&canPay(v,buildingCost(v,k))){pay(v,buildingCost(v,k));v.buildings[k]++;}if(canPay(v,trainingCost('spear',5))){pay(v,trainingCost('spear',5));v.troops.spear+=5;}const targets=own(s);if(targets.length&&Math.random()<.28&&!s.missions.some(m=>m.owner!==PLAYER&&m.phase==='out'&&lookup(s,m.to)?.owner===PLAYER)){const dest=targets.slice().sort((a,b)=>distance(v,a)-distance(v,b))[0];const t={spear:Math.floor(v.troops.spear*.20),sword:Math.floor(v.troops.sword*.15)};if(sum(t)>0){try{send(s,v,dest,t,'raid',true);report(s,'Movimentação inimiga','Uma força de '+v.name+' marcha em direção a '+dest.name+'.','warning');}catch{}}}}
function tick(s,now=Date.now()){
 if(!Number.isFinite(now)||now<=s.last)return;
 if(s.settings.paused){const dt=now-s.last;for(const v of s.villages)for(const qs of Object.values(v.queues))for(const q of qs){q.start+=dt;q.end+=dt;}for(const m of s.missions){m.start+=dt;m.end+=dt;}s.nextAI+=dt;s.last=now;return;}
 // Limit AI catch-up to the last 24h, but apply all production and pending events chronologically.
 const start=s.last; if(s.nextAI<now-86400000)s.nextAI=now-86400000;
 let guard=0;
 while(s.last<now&&guard++<5000){
  let next=now;
  for(const v of s.villages)for(const qs of Object.values(v.queues))if(qs[0])next=Math.min(next,Math.max(s.last,qs[0].end));
  for(const m of s.missions)next=Math.min(next,Math.max(s.last,m.end));
  if(s.settings.ai)next=Math.min(next,Math.max(s.last,s.nextAI));
  levelsAndResources(s,next-s.last);s.last=next;
  for(const v of s.villages)for(const type of Object.keys(v.queues)){let qs=v.queues[type];while(qs.length&&qs[0].end<=s.last)complete(s,v,type,qs.shift());}
  const due=s.missions.filter(m=>m.end<=s.last);s.missions=s.missions.filter(m=>m.end>s.last);due.forEach(m=>resolveMission(s,m));
  if(s.settings.ai&&s.nextAI<=s.last){aiTurn(s);s.nextAI=s.last+180000;}
  if(!s.settings.ai)s.nextAI=s.last+180000;
 }
 if(s.last<now){levelsAndResources(s,now-s.last);s.last=now;}
}
function trade(s,v,from,to,amount){ensurePlayer(v);if(level(v,'market')<1)throw Error('Construa um mercado.');amount=int(amount,1,1e8);if(from===to||!KEYS.includes(from)||!KEYS.includes(to))throw Error('Selecione recursos diferentes.');if(v.resources[from]<amount)throw Error('Recursos insuficientes.');let rate=(from==='gold'?5:1)/(to==='gold'?5:1)*Math.min(.95,.7+level(v,'market')*.025);let got=Math.floor(amount*rate);if(got<1)throw Error('Valor muito baixo.');if(v.resources[to]+got>capacity(v))throw Error('Armazém sem espaço.');v.resources[from]-=amount;v.resources[to]+=got;return got;}
function terrain(x,y){if((x===8||x===9)&&y<5||x===8&&y>=9||y===8&&x>8&&x<12)return 'water';let n=(x*91+y*113+x*y*17)%31;if(n<6)return 'forest';if(n<9)return 'hill';if(n<13)return 'field';return 'grass';}
function validate(raw){
 if(!raw||raw.version!==1||!Array.isArray(raw.villages)||!raw.villages.length||raw.villages.length>WIDTH*HEIGHT||!raw.profile||!raw.settings||!Array.isArray(raw.missions)||!Array.isArray(raw.reports)||!Array.isArray(raw.logs)||!Number.isFinite(raw.last)||raw.last<0||raw.last>Date.now()+86400000)throw Error('Arquivo de progresso incompatível.');
 const s=clone(raw), ids=new Set(), coords=new Set();
 s.profile.name=String(s.profile.name||'Lorde').slice(0,40);s.profile.house=String(s.profile.house||'Minha casa').slice(0,40);s.settings.world=String(s.settings.world||'Terras de Auren').slice(0,50);
 for(const k of ['productionSpeed','buildSpeed','trainSpeed','travelSpeed'])s.settings[k]=Math.max(.1,Math.min(1000,Number(s.settings[k])||1));s.settings.ai=!!s.settings.ai;s.settings.paused=!!s.settings.paused;s.nextAI=Number.isFinite(s.nextAI)?s.nextAI:s.last+180000;
 const validTime=x=>Number.isFinite(x)&&x>=0;
 for(const v of s.villages){
  if(typeof v.id!=='string'||ids.has(v.id)||!Object.hasOwn(OWNERS,v.owner)||!Number.isInteger(v.x)||!Number.isInteger(v.y)||v.x<0||v.x>=WIDTH||v.y<0||v.y>=HEIGHT||coords.has(v.x+','+v.y)||!v.buildings||!v.resources||!v.troops||!v.tech||!v.queues)throw Error('Aldeia inválida no arquivo.');
  ids.add(v.id);coords.add(v.x+','+v.y);v.name=String(v.name||'Aldeia').slice(0,40);
  for(const k in BUILD)v.buildings[k]=int(v.buildings[k],0,BUILD[k].max);for(const k in TROOPS)v.troops[k]=int(v.troops[k],0,100000000);for(const k in TECH)v.tech[k]=int(v.tech[k],0,10);for(const k in RES)v.resources[k]=Math.min(capacity(v),Math.max(0,Number(v.resources[k])||0));
  for(const type of ['build','train','research']){if(!Array.isArray(v.queues[type]))throw Error('Fila inválida.');const defs=type==='build'?BUILD:type==='train'?TROOPS:TECH;for(const q of v.queues[type]){if(!defs[q.key]||!validTime(q.start)||!validTime(q.end)||q.end<q.start||typeof q.id!=='string'||!q.cost||(type==='train'?(!Number.isInteger(q.count)||q.count<1):(!Number.isInteger(q.target)||q.target<1||q.target>(type==='build'?defs[q.key].max:10))))throw Error('Item inválido na fila.');for(const k in RES)q.cost[k]=int(q.cost[k]);}}
 }
 for(const m of s.missions){if(typeof m.id!=='string'||!ids.has(m.from)||!ids.has(m.to)||!Object.hasOwn(OWNERS,m.owner)||!['raid','attack','conquer','spy','support'].includes(m.type)||!['out','return'].includes(m.phase)||!validTime(m.start)||!validTime(m.end)||m.end<m.start||!validTime(m.travel)||!m.troops||!m.loot||!m.tech)throw Error('Missão inválida.');for(const k in TROOPS)m.troops[k]=int(m.troops[k],0,100000000);for(const k in RES)m.loot[k]=int(m.loot[k]);for(const k in TECH)m.tech[k]=int(m.tech[k],0,10);m.smith=int(m.smith,0,20);m.hospital=int(m.hospital,0,20);}
 s.reports=s.reports.filter(r=>r&&typeof r.title==='string'&&typeof r.text==='string').slice(0,120);s.logs=s.logs.filter(r=>r&&typeof r.text==='string').slice(0,200);
 if(!s.rules||typeof s.rules!=='object')s.rules={};
 return s;
}
root.OW={applyRules,RES,BUILD,TROOPS,TECH,OWNERS,KEYS,WIDTH,HEIGHT,PLAYER,int,dict,sum,clone,uid,village,fresh,lookup,own,current,ownerName,level,capacity,upkeep,production,canPay,pay,reqMet,reqText,buildingCost,trainingCost,researchCost,points,log,report,enqueueBuild,enqueueTrain,enqueueResearch,cancel,complete,distance,travelTime,send,tick,trade,terrain,validate};
})(typeof window!=='undefined'?window:globalThis);
