const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {join} = require('node:path')
const {test} = require('node:test')
const {JSDOM,VirtualConsole} = require('jsdom')
const html = readFileSync(join(__dirname,'..','index.html'),'utf8')
const ford = '8 inch C900 FC202 saddle 1 inch CC tap 1 inch CC Ballcorp 1 inch CTS poly Pack Joint'
const mj = '8 inch MJ'
const cases = []
const add = (name,input,want,{hold=false,rows=[]}={})=>cases.push({name,input,want,hold,rows})
for(const qty of ['minus three services','negative three services','−3 services','– 3 services','qty:-3','quantity 0','quantity 1.5','quantity 3 quantity 4','quantity 1000','quantity 1e3','qty +3','qty 3-4','qty 3 to 4','qty 1,000','3-4 services']){
 add('Ford rejects '+qty,ford+' '+qty,/positive whole quantity|whole quantity|check quantity/i,{hold:true})
}
for(const [qty,n] of [['three of these',3],['times three',3],['a dozen',12],['qty 2',2]]){
 add('Ford keeps '+qty,ford+' '+qty,new RegExp(n+' × FB1000-4-NL'))
}
for(const qty of ['qty −3','quantity negative three','minus three','quantity 0','quantity 2.5','qty 1e3','qty 1000','qty 3–4','qty 3 to 4','qty 1,000','qty twenty-five']){
 add('MJ rejects '+qty,mj+' 90 bend C900 '+qty,/whole|check quantit/i,{hold:true})
}
for(const [form,angle] of [['22.5 degree','22.5'],['11.25°','11.25'],['22½°','22.5'],['11 1/4 degree','11.25'],['22-1/2 degree','22.5'],['twenty two and a half degree','22.5'],['eleven and a quarter degree','11.25']]){
 add('MJ keeps precise '+form,mj+' '+form+' bend C900 qty 2',new RegExp(angle.replace('.','\\.')+'°'),{rows:[['MJ fitting','2'],['T-head bolts and nuts','24']]})
}
add('MJ allows fractional angle with separate valid qty',mj+' 22.5° bend C900 qty 3',/22\.5°/,{rows:[['T-head bolts and nuts','36']]})
add('MJ uses no angle as a quantity','8 inch MJ 3 bends 22.5° C900',/22\.5°/,{rows:[['MJ fitting','3']]})
add('MJ asks which angle',mj+' 22 degree bend C900',/confirm.*22\.5/i,{hold:true})
add('MJ conflicting angles do not silently pick first',mj+' 22.5° or 11.25° bend C900',/several fittings|confirm one bend angle/i,{hold:true})
add('MJ does not round unsupported angle',mj+' 22.6° bend C900',/whole|confirm|specify/i,{hold:true})
add('MJ rejects fractional nominal diameter','8.5 inch MJ 22.5° bend C900',/whole|confirm|specify/i,{hold:true})
add('MJ recognizes fractional angle before standalone restraint route',mj+' 22.5° C900 EBAA restraints',/22\.5°/,{rows:[['MJ fitting','1'],['Restraint gland candidates','2']]})
add('Ford tap/inlet mismatch holds',ford.replace('1 inch CC tap','3/4 inch CC tap'),/hold.*differ/i,{hold:true})
add('Ford incompatible thread holds',ford.replace('1 inch CC tap','1 inch FIP tap'),/CC and IP threads differ/i,{hold:true})
add('Ford Quick Joint is not swapped for Pack Joint',ford.replace('Pack Joint','Quick Joint'),/No Pack Joint substitution/i,{hold:true})
add('Ford explicitly incompatible copper holds','3/4 inch CC Ford Ballcorp 3/4 inch Type M copper Pack Joint',/Type M.*hold|hold.*Type M/i,{hold:true})
add('Ford explicitly supported Type K copper remains eligible','3/4 inch CC Ford Ballcorp 3/4 inch Type K copper Pack Joint',/FB1000-3-NL/)
add('Ford source disagreement blocks Pack Joint selection','3/4 inch CC standard corporation stop 5/8 inch CTS Pack Joint',/source.*review|review.*source/i,{hold:true})
add('Ford exact search shows source review, not compatibility','F1000-32-NL',/source.*review|review.*source/i,{hold:true})
add('Ford second source difference holds','1 inch MIP standard corporation stop 1-1/4 inch CTS Pack Joint',/source.*review|review.*source/i,{hold:true})
add('Ford unknown joint abbreviation does not substitute','1 inch CC Ballcorp CTS GRIP JOINT',/No Pack Joint substitution/i,{hold:true})
function withApp(request,via,fn){
 const errors=[]
 const vc=new VirtualConsole().on('jsdomError',e=>errors.push(e.message)).on('error',e=>errors.push(String(e)))
 const dom=new JSDOM(html,{url:'https://fixture.invalid/'+(via==='URL'?'?q='+encodeURIComponent(request):''),runScripts:'dangerously',virtualConsole:vc,beforeParse(w){w.HTMLElement.prototype.scrollIntoView=()=>{}}})
 try{
  const doc=dom.window.document
  if(via!=='URL'){
   doc.querySelector('#q').value=request
   if(via==='button') doc.querySelector('button.primary').click()
   else [...doc.querySelectorAll('button')].find(b=>b.textContent==='Ford saddle & corp builder').click()
  }
  assert.deepEqual(errors,[])
  fn(doc)
 }finally{dom.window.close()}
}
for(const c of cases)for(const via of ['URL','button'])test(c.name+' ('+via+')',()=>withApp(c.input,via,doc=>{
 const result=doc.querySelector('#out').textContent
 const parts=doc.querySelector('#partsRows')
 assert.match(result,c.want)
 if(c.hold){
  assert.equal(parts.textContent,'')
  assert.equal(doc.querySelector('#partsBox').hidden,true)
  assert.doesNotMatch(result,/Verified catalog row|× FB1000|× FC202|FB1000-3-NL|FB1000-4-NL/)
 }
 const rows=[...parts.querySelectorAll('tr')].map(tr=>[...tr.cells].map(td=>td.textContent))
 for(const [item,qty] of c.rows)assert.ok(rows.some(r=>r[0]===item&&r[1]===qty),JSON.stringify(rows))
}))
for(const invalid of ['minus three services','−3 services','qty 1000','qty 1e3'])test('guided Ford does not prefill '+invalid,()=>withApp(ford+' '+invalid,'guided',doc=>{
 const qty=doc.querySelector('[aria-label="Number of services"]')
 const text=doc.querySelector('#out').textContent
 assert.ok(qty?qty.value==='':/positive whole quantity|check quantity/i.test(text))
 assert.doesNotMatch(text,/× FB1000/)
}))
test('guided Ford holds explicit Type M before selection',()=>withApp(ford.replace('CTS poly','Type M copper'),'guided',doc=>{
 assert.match(doc.querySelector('#out').textContent,/hold.*Type M/i)
 assert.equal(doc.querySelector('#partsRows').textContent,'')
}))

test('confirming abbreviated bend angle preserves the explicit count',()=>withApp(mj+' 22 degree bend C900 qty 2','button',doc=>{
 const confirm=[...doc.querySelector('#out').querySelectorAll('button')].find(b=>b.textContent==='Use 22.5°')
 assert.ok(confirm)
 confirm.click()
 assert.match(doc.querySelector('#out').textContent,/2 MJ 22\.5° elbow/)
 assert.match(doc.querySelector('#partsRows').textContent,/T-head bolts and nuts24/)
}))
test('new hold clears stale MJ bill of materials',()=>withApp(mj+' 22.5° bend C900 qty 2','button',doc=>{
 assert.equal(doc.querySelector('#partsBox').hidden,false)
 doc.querySelector('#q').value=mj+' 22.5° bend C900 qty −3'
 doc.querySelector('button.primary').click()
 assert.equal(doc.querySelector('#partsBox').hidden,true)
 assert.equal(doc.querySelector('#partsRows').textContent,'')
}))
