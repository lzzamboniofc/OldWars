/* Smoke test for client rendering without external browser dependencies. */
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const nodes=new Map(),events={};
function makeNode(){return {dataset:{},innerHTML:'',textContent:'',classList:{toggle(){},remove(){}},style:{},open:false,addEventListener(){},append(){},showModal(){this.open=true},close(){this.open=false},remove(){}};}
const doc={querySelector(q){if(!nodes.has(q))nodes.set(q,makeNode());return nodes.get(q);},querySelectorAll(){return [];},addEventListener(name,fn){(events[name]??=[]).push(fn);},createElement:makeNode};
const mem={};
const ctx=vm.createContext({console,document:doc,localStorage:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=v},setInterval(){},setTimeout(){},Date,Math,JSON,Intl,URL,Blob,FormData:class{constructor(form){this.data=form.values||{};}entries(){return Object.entries(this.data);}has(k){return Object.hasOwn(this.data,k);}},window:null});
ctx.window=ctx;ctx.addEventListener=()=>{};ctx.scrollTo=()=>{};
for(const file of ['engine.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),ctx);
const content=()=>doc.querySelector('#main').innerHTML;
function click(dataset){let el={dataset,disabled:false};for(const cb of events.click||[])cb({target:{closest(q){return q.includes('confirm-import')?null:el;}}});}
assert(content().includes('Valedoferro'));assert(content().includes('Vista da aldeia'));
assert.equal((content().match(/data-action="select-building"/g)||[]).length,18);
assert.equal((content().match(/class="troop-summary /g)||[]).length,12);
click({action:'select-building',key:'barracks'});assert(content().includes('Abrir quartel'));
for(const [page,title] of [['build','Construções'],['military','Exército'],['research','Academia'],['market','Mercado'],['map','Mapa mundial'],['reports','Relatórios'],['ranking','Ranking'],['admin','Administração'],['settings','Configurações']]){click({page});assert(content().includes(title),page);}
click({page:'settings'});click({action:'settings-tab',key:'world'});assert(content().includes('Configurações do mundo'));
click({action:'settings-tab',key:'guide'});assert(content().includes('Informações do jogo'));assert(content().includes('Evolução por nível'));assert.equal((content().match(/data-action="guide-building"/g)||[]).length,18);assert(content().includes('Máx. 30'));
click({action:'guide-building',key:'warehouse'});assert(content().includes('1.000.000 por recurso'));
click({action:'guide-tab',key:'troops'});assert(content().includes('Comparativo de tropas'));click({action:'guide-troop',key:'commander'});assert(content().includes('Obrigatório para conquistar'));
click({action:'guide-tab',key:'tech'});assert(content().includes('Limite global'));click({action:'guide-tech',key:'logistics'});assert(content().includes('+100%'));
click({action:'guide-tab',key:'rules'});assert(content().includes('Configurações vigentes'));assert(content().includes('1.728 campos'));click({action:'settings-tab',key:'world'});assert(content().includes('Administração ao vivo'));
click({action:'settings-tab',key:'ai'});assert(content().includes('Inteligência artificial das casas'));assert(content().includes('Casa de Vargan'));assert(content().includes('Crônicas dos rivais'));assert(content().includes('Intervalo entre conquistas'));assert(content().includes('Proteger última aldeia'));assert.equal((content().match(/data-form="ai-profile"/g)||[]).length,2);
function submit(type,values){let form={dataset:{form:type},values};for(const cb of events.submit||[])cb({target:{closest:q=>form},preventDefault(){}});}
submit('ai-profile',{owner:'north',personality:'economic',aggression:'45',enabled:'on'});assert.equal(JSON.parse(mem['oldwars-world-v1']).aiProfiles.north.personality,'economic');assert.equal(JSON.parse(mem['oldwars-world-v1']).aiProfiles.north.aggression,45);
let aiSaved=JSON.parse(mem['oldwars-world-v1']),aiData={ai:'on',aiAttacks:'on',aiMaxVillages:'6',aiProtectLast:'on'};for(const k of ['aiInterval','aiChance','aiTraining','aiMaxLevel',...Object.keys(ctx.OW.AI_FIELDS)])if(!(k in aiData))aiData[k]=String(aiSaved.settings[k]);submit('ai-settings',aiData);aiSaved=JSON.parse(mem['oldwars-world-v1']);assert.equal(aiSaved.settings.aiMaxVillages,6);assert.equal(aiSaved.settings.aiExpansion,false);assert.equal(aiSaved.settings.aiProtectLast,true);
click({action:'ai-history-filter',key:'north'});assert(content().includes('Crônicas dos rivais'));
click({page:'ranking'});assert(content().includes('Econômico'));assert(content().includes('Crônicas dos rivais'));click({page:'settings'});

click({action:'settings-tab',key:'summary'});assert(content().includes('Todos os edifícios'));assert(content().includes('Todas as tropas'));assert(content().includes('Pts / nível'));assert.equal((content().match(/data-action="reference-build"/g)||[]).length,18);assert.equal((content().match(/data-action="reference-troop"/g)||[]).length,12);
click({action:'reference-build',key:'farm'});assert(content().includes('Pontos (+ / total)'));assert(content().includes('produção atribuída'));
click({action:'settings-tab',key:'rules'});assert(content().includes('Crescimento das aldeias bárbaras'));assert(content().includes('Salvar regras'));assert(content().includes('Especializações disponíveis'));assert(content().includes('name="allowConquer"'));
click({page:'admin'});for(const [key,title] of [['world','Configurações do mundo'],['ai','Inteligência artificial das casas'],['map','Mapa e território'],['combat','Regras de combate'],['rules','Editar regras'],['missions','Todas as movimentações'],['logs','Histórico administrativo'],['backup','Progresso local'],['villages','Dados da aldeia']]){click({action:'admin-tab',key});assert(content().includes(title),key);}
click({action:'fill-res'});let data=JSON.parse(mem['oldwars-world-v1']);assert.equal(data.villages[0].resources.wood,3000);
click({action:'all-build',level:'10'});data=JSON.parse(mem['oldwars-world-v1']);assert.equal(data.villages[0].buildings.castle,10);
click({page:'overview'});assert(content().includes('data-stage="2"'));
click({page:'admin'});click({action:'all-build',level:'max'});data=JSON.parse(mem['oldwars-world-v1']);assert.equal(data.villages[0].buildings.castle,30);
click({page:'overview'});assert(content().includes('data-stage="4"'));
click({page:'admin'});click({action:'all-build',level:'10'});
click({action:'add-troops',count:'100'});data=JSON.parse(mem['oldwars-world-v1']);assert.equal(data.villages[0].troops.spear,125);
click({page:'build'});click({action:'build',key:'castle'}); // May exceed current stock; must remain operational regardless.
assert(content().includes('Castelo'));
click({page:'map'});assert(content().includes('Resumo territorial'));assert(content().includes('territory-cell'));assert(content().includes('Histórico territorial'));assert(content().includes('Movimentações militares'));assert.equal((content().match(/class="tile /g)||[]).length,1728);assert(content().includes('kind-bonus'));assert(content().includes('kind-barbarian'));click({action:'map-filter',key:'bonus'});assert(content().includes('✦ Bônus'));click({action:'map-filter',key:'rivals'});assert(content().includes('filtered'));click({action:'map-zoom',delta:'8'});assert(content().includes('--cell:57px'));click({action:'center-target',id:'home'});assert(content().includes('Abrir minha aldeia'));click({action:'select-target',id:'n2'});assert(content().includes('Ponte dos Corvos'));
click({action:'map-mode',key:'political'});assert(content().includes('map-viewport show-grid political')||content().includes('political'));click({action:'map-mode',key:'terrain'});assert(content().includes('terrain-mode'));click({action:'map-mode',key:'territory'});assert(content().includes('territory-mode'));click({action:'map-routes-scope',key:'none'});assert(content().includes('Movimentações ocultas'));click({action:'map-fit'});assert(content().includes('atlas-zoom'));click({action:'tile-info',x:'0',y:'0'});assert(content().includes('Campo selecionado'));click({action:'map-open-region',key:'D3'});assert(content().includes('D3'));click({page:'settings'});click({action:'settings-tab',key:'map'});assert(content().includes('Raio'));assert.equal((content().match(/data-action="map-open-region"/g)||[]).length,12);submit('map-settings',{territoryInfluence:'on',progressiveSpawn:'on',influenceRadius:'7',contestPercent:'22',frontierRadius:'4'});assert.equal(JSON.parse(mem['oldwars-world-v1']).settings.influenceRadius,7);click({page:'map'});click({action:'mission',id:'n2',type:'attack'});assert(doc.querySelector('#modal-content').innerHTML.includes('Confirmar ataque'));
assert(doc.querySelector('#modal-content').innerHTML.includes('miss'+'ion-tactic'));assert(doc.querySelector('#modal-content').innerHTML.includes('mission-siege'));
click({action:'close-modal'});click({page:'military'});assert(content().includes('Simulador de batalhas'));const frozen=mem['oldwars-world-v1'];click({action:'open-simulator'});assert(content().includes('Copiar dados de aldeia'));assert(content().includes('Doutrina defensiva'));
submit('battle-simulator',{a_sword:'1000',d_spear:'20',type:'attack',tactic:'assault',luck:'0'});assert(content().includes('Resultado do atacante'));assert(content().includes('Poder ofensivo'));assert(content().includes('Baixas atacantes'));assert.equal(mem['oldwars-world-v1'],frozen);
click({page:'settings'});click({action:'settings-tab',key:'combat'});assert(content().includes('Regras de combate'));assert(content().includes('Defesa efetiva por classe atacante'));assert(content().includes('name="loyaltyConquest"'));
const saveCombat={combatSpecialization:'on',battleTactics:'on',loyaltyConquest:'on',instantNeutralConquest:'on',targetedSiege:'on',siegeDamage:'on',hospitalRecovery:'on',lootEnabled:'on',specializationPercent:'120',luckPercent:'12',loyaltyDamage:'40',loyaltyRecovery:'3',siegeMaxLevels:'6',attackMultiplier:'1',defenseMultiplier:'1',lootMultiplier:'1'};
submit('combat-settings',saveCombat);assert.equal(JSON.parse(mem['oldwars-world-v1']).settings.specializationPercent,120);assert.equal(JSON.parse(mem['oldwars-world-v1']).settings.loyaltyDamage,40);
click({action:'settings-tab',key:'rules'});assert(content().includes('name="battleTactics"'));click({action:'settings-tab',key:'guide'});click({action:'guide-tab',key:'troops'});click({action:'guide-troop',key:'spear'});assert(content().includes('Anticavalaria'));assert(content().includes('vs. Cavalaria'));
click({page:'admin'});click({action:'admin-tab',key:'villages'});submit('village-loyalty',{loyalty:'45'});assert.equal(JSON.parse(mem['oldwars-world-v1']).villages[0].loyalty,45);click({action:'restore-loyalty'});assert.equal(JSON.parse(mem['oldwars-world-v1']).villages[0].loyalty,100);
click({page:'realm'});assert(content().includes('Aldeias do reino'));assert(content().includes('Valedoferro'));
click({action:'realm-tab',key:'groups'});assert(content().includes('Grupos do reino'));
submit('realm-group',{id:'',name:'Fronteira',color:'#587f9e',member_home:'on'});assert.equal(JSON.parse(mem['oldwars-world-v1']).management.groups[0].name,'Fronteira');
let pos;for(let y=0;y<ctx.OW.HEIGHT&&!pos;y++)for(let x=0;x<ctx.OW.WIDTH&&!pos;x++)if(ctx.OW.terrain(x,y)!=='water'&&!JSON.parse(mem['oldwars-world-v1']).villages.some(v=>v.x===x&&v.y===y))pos={x,y};
click({page:'admin'});submit('new-village',{name:'Porto',x:String(pos.x),y:String(pos.y),owner:'player',level:'3',special:'auto'});
const port=JSON.parse(mem['oldwars-world-v1']).villages.find(v=>v.name==='Porto');assert(port);
click({page:'realm'});click({action:'realm-tab',key:'overview'});assert(content().includes('Porto'));
click({action:'realm-select-all'});click({action:'realm-tab',key:'orders'});assert(content().includes('Nova ordem em lote'));
submit('realm-batch',{type:'train',key:'spear',realm_batch_count:'1'});assert(content().includes('2 de 2 ordens executadas'));
click({action:'realm-tab',key:'logistics'});assert(content().includes('Transferir recursos'));assert(content().includes('Rota comercial e militar'));
submit('realm-transfer',{from:'home',to:port.id,wood:'10',stone:'0',iron:'0',food:'0',gold:'0'});let convoy=JSON.parse(mem['oldwars-world-v1']).convoys[0];assert(convoy);
click({page:'map'});click({action:'map-routes-scope',key:'all'});assert(content().includes('route-transport'));assert(content().includes('Comboios'));
click({page:'realm'});click({action:'realm-tab',key:'logistics'});click({action:'realm-finish',id:convoy.id});assert.equal(JSON.parse(mem['oldwars-world-v1']).convoys[0].phase,'return');click({action:'realm-finish',id:convoy.id});assert.equal(JSON.parse(mem['oldwars-world-v1']).convoys.length,0);
click({action:'realm-tab',key:'automation'});assert(content().includes('Automação desativada'));submit('realm-plan',{id:'home',enabled:'on',buildEnabled:'on',reserve:'100',b_castle:'11',shipThreshold:'1000',shipBatch:'1000'});assert.equal(JSON.parse(mem['oldwars-world-v1']).management.plans.home.buildTargets.castle,11);
click({page:'settings'});click({action:'settings-tab',key:'management'});assert(content().includes('Gestão e logística'));let mg=JSON.parse(mem['oldwars-world-v1']).settings;const mgData={resourceTransfers:'on',transferMarketRequired:'on'};for(const key of Object.keys(ctx.OW.MANAGEMENT_FIELDS))mgData[key]=String(mg[key]);mgData.merchantCapacity='2000';submit('management-settings',mgData);assert.equal(JSON.parse(mem['oldwars-world-v1']).settings.merchantCapacity,2000);
click({action:'settings-tab',key:'rules'});assert(content().includes('name="managementAutomation"'));
console.log('OK: renderização de todas as páginas, abas admin, recursos, níveis, tropas, mapa, modal de ataque e gestão do reino.');
