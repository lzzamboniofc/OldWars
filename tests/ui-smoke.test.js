/* Smoke test for client rendering without external browser dependencies. */
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const nodes=new Map(),events={};
function makeNode(){return {dataset:{},innerHTML:'',textContent:'',classList:{toggle(){},remove(){}},style:{},open:false,addEventListener(){},append(){},showModal(){this.open=true},close(){this.open=false},remove(){}};}
const doc={querySelector(q){if(!nodes.has(q))nodes.set(q,makeNode());return nodes.get(q);},querySelectorAll(){return [];},addEventListener(name,fn){(events[name]??=[]).push(fn);},createElement:makeNode};
const mem={};
const ctx=vm.createContext({console,document:doc,localStorage:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=v},setInterval(){},setTimeout(){},Date,Math,JSON,Intl,URL,Blob,FormData:class{},window:null});
ctx.window=ctx;ctx.addEventListener=()=>{};ctx.scrollTo=()=>{};
for(const file of ['engine.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),ctx);
const content=()=>doc.querySelector('#main').innerHTML;
function click(dataset){let el={dataset,disabled:false};for(const cb of events.click||[])cb({target:{closest(q){return q.includes('confirm-import')?null:el;}}});}
assert(content().includes('Valedoferro'));assert(content().includes('Vista da aldeia'));
assert.equal((content().match(/data-action="select-building"/g)||[]).length,18);
assert.equal((content().match(/class="troop-summary /g)||[]).length,12);
click({action:'select-building',key:'barracks'});assert(content().includes('Abrir quartel'));
for(const [page,title] of [['build','Construções'],['military','Exército'],['research','Academia'],['market','Mercado'],['map','Mapa mundial'],['reports','Relatórios'],['ranking','Ranking'],['admin','Administração'],['settings','Configurações']]){click({page});assert(content().includes(title),page);}
click({page:'admin'});for(const [key,title] of [['world','Configurações do mundo'],['rules','Editar regras'],['missions','Todas as movimentações'],['logs','Histórico administrativo'],['backup','Progresso local'],['villages','Dados da aldeia']]){click({action:'admin-tab',key});assert(content().includes(title),key);}
click({action:'fill-res'});let data=JSON.parse(mem['oldwars-world-v1']);assert.equal(data.villages[0].resources.wood,3000);
click({action:'all-build',level:'10'});data=JSON.parse(mem['oldwars-world-v1']);assert.equal(data.villages[0].buildings.castle,10);
click({page:'overview'});assert(content().includes('data-stage="2"'));
click({page:'admin'});click({action:'all-build',level:'max'});data=JSON.parse(mem['oldwars-world-v1']);assert.equal(data.villages[0].buildings.castle,30);
click({page:'overview'});assert(content().includes('data-stage="4"'));
click({page:'admin'});click({action:'all-build',level:'10'});
click({action:'add-troops',count:'100'});data=JSON.parse(mem['oldwars-world-v1']);assert.equal(data.villages[0].troops.spear,125);
click({page:'build'});click({action:'build',key:'castle'}); // May exceed current stock; must remain operational regardless.
assert(content().includes('Castelo'));
click({page:'map'});assert.equal((content().match(/class="tile /g)||[]).length,1728);click({action:'map-filter',key:'rivals'});assert(content().includes('filtered'));click({action:'map-zoom',delta:'8'});assert(content().includes('--cell:57px'));click({action:'center-target',id:'home'});assert(content().includes('Abrir minha aldeia'));click({action:'select-target',id:'n2'});assert(content().includes('Ponte dos Corvos'));
click({action:'mission',id:'n2',type:'attack'});assert(doc.querySelector('#modal-content').innerHTML.includes('Confirmar ataque'));
console.log('OK: renderização de todas as páginas, abas admin, recursos, níveis, tropas, mapa e modal de ataque.');
