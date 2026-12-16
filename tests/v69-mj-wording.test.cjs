const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), {JSDOM}=require('jsdom');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
function run(q, via, check){
 const w=new JSDOM(html,{runScripts:'dangerously',url:'https://fixture.invalid/'+(via==='Shortcut'?'?q='+encodeURIComponent(q):'')}).window;
 try {
  const d=w.document;
  if(via==='Find Part'){d.querySelector('#q').value=q;d.querySelector('button.primary').click()}
  check([...d.querySelectorAll('#partsRows tr')].slice(1).map(r=>[...r.cells].map(c=>c.textContent)),d.querySelector('#out').textContent)
 } finally {w.close()}
}
const scenarios=[
 [1,(s,a)=>`Give me a ${s} inch MJ ${a} elbow for C900 both ends with EBAA MEGALUG restraints, gaskets and bolts`],
 [1,(s,a)=>`For ${s} inch C900 both ends on a ${s} inch MJ ${a} bend, give me EBAA, gaskets and bolts`],
 [2,(s,a)=>`2 x ${s} inch C900 MJ ${a} elbows with EBAA restraints, bolts and gaskets on both ends`],
 [2,(s,a)=>`Two ${s} inch MJ ${a} elbows, C900 both ends, with EBAA restraints and all bolts and gaskets`]
];
for(const via of ['Shortcut','Find Part'])for(const [count,prompt] of scenarios)for(const size of [4,6,8])for(const [angle,label] of [['45','45'],['90','90'],['22 1/2','22.5']]){
 const q=prompt(size,angle);
 test(via+': '+q,()=>run(q,via,(rows)=>{
  const expect=(name,qty,detail)=>assert.ok(rows.some(([item,n,spec])=>name.test(item)&&Number(n)===qty&&(!detail||spec.includes(detail))),JSON.stringify(rows));
  expect(/^MJ fitting/,count,`${label}° elbow(s) — ${size} inch`);
  expect(/^Restraint gland/,2*count,`200${size}PV`);
  expect(/^Standard MJ gaskets/,2*count);
  expect(/^T-head bolts/,count*(size===4?8:12))
 }))
}
test('spoken-style prefix, multiplication glyph and hyphenated nominal size',()=>run('I need 2 × 6-inch MJ 90 elbows, C900 both ends, EBAA, gaskets and bolts','Shortcut',(rows)=>{
 assert.ok(rows.some(([name,n,s])=>name==='Restraint gland candidates'&&n==='4'&&s.includes('2006PV')),JSON.stringify(rows));
 assert.ok(rows.some(([name,n])=>name==='T-head bolts and nuts'&&n==='24'),JSON.stringify(rows))
}));
for(const [q,hold] of [
 ['6 x 4 inch MJ reducing elbows with EBAA, C900','reducing'],
 ['6 x 4 inch MJ 90 elbow C900 with EBAA','reducing'],
 ['1.5 x 6 inch MJ 90 elbows C900 with EBAA','fractional'],
 ['minus two x 6 inch MJ 90 elbows C900 with EBAA','signed|negative'],
 ['0 x 6 inch MJ 90 elbows C900 with EBAA','quantities|positive'],
 ['2 x 6 inch MJ 90 elbows C900 with EBAA qty 3','quantities'],
 ['6 inch MJ 90 C900 both ends with no EBAA, bolts and gaskets','restraint brand|restraint instructions'],
 ['6 inch MJ 90 C900 both ends EBAA but no restraints','conflicting restraint']
])test(q,()=>run(q,'Shortcut',(rows,text)=>{assert.deepEqual(rows,[]);assert.match(text,new RegExp(hold,'i'))}));
test('mixed pipe material must not receive a single EBAA model from brand shorthand',()=>run('6 inch MJ 90 elbow C900 one end and ductile iron other end with EBAA and bolts','Shortcut',(rows,text)=>{
 assert.match(text,/MIXED PIPE/);assert.doesNotMatch(text,/2006PV|1106/)
}));
