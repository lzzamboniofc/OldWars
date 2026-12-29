const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
const css=read('theme.css'),html=read('index.html'),app=read('app.js');
for(const a of ['buildings-low','buildings-mid','buildings-high','buildings-epic','troops','resources','terrain','village-terrain','map-settlements']){
 const f=path.join(root,'assets',a+'.webp');
 assert(fs.statSync(f).size>1000,'missing artwork '+a);
 const bytes=fs.readFileSync(f);assert.equal(bytes.toString('ascii',8,12),'WEBP');
 assert(css.includes('assets/'+a+'.webp'),'art not referenced '+a);
}
assert(html.includes('theme.css?v=03a'));assert(app.includes("const STORE='oldwars-world-v1'"));
assert(app.includes("data-action=\"select-building\""));
assert(app.includes("data-action=\"map-zoom\""));
assert(app.includes("data-form=\"map-search\""));
assert(app.includes("map-routes"));
console.log('OK: 9 atlas/terrain assets, all four stages, game UI and original save key.');
