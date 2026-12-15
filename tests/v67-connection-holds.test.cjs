const assert=require('node:assert/strict')
const {test}=require('node:test')
const {readFileSync}=require('node:fs')
const {join}=require('node:path')
const {JSDOM,VirtualConsole}=require('jsdom')
const src=readFileSync(join(__dirname,'..','index.html'),'utf8')
const corp='1 inch CC Ford Ballcorp 1 inch CTS Pack Joint'
const ford='8 inch C900 FC202 saddle 1 inch CC tap 1 inch CC Ballcorp 1 inch CTS poly Pack Joint'
function withApp(q,route,fn){
 const errors=[]
 const vc=new VirtualConsole().on('jsdomError',e=>errors.push(e.message)).on('error',e=>errors.push(String(e)))
 const w=new JSDOM(src,{runScripts:'dangerously',virtualConsole:vc,url:'https://fixture.invalid/'+(route==='URL'?'?q='+encodeURIComponent(q):''),beforeParse(w){w.HTMLElement.prototype.scrollIntoView=()=>{}}}).window
 const d=w.document
 try{
  if(route!=='URL'){
   d.querySelector('#q').value=q
   const btn=route==='Find Part'?d.querySelector('button.primary'):[...d.querySelectorAll('button')].find(x=>x.textContent===route)
   assert.ok(btn);btn.click()
   if(route==='Ford saddle & corp builder'||route==='Ford connection builder'){
    const review=[...d.querySelectorAll('#out button')].find(x=>x.textContent==='Review Ford assembly')
    if(review){
     const values={'Main material':'existing','Saddle tap thread':'A','Saddle tap size':'4','Corporation inlet thread':'A','Corp inlet size':'4','Service outlet size • confirm':'4','Service pipe':'CTS','Connection style':'P'}
     for(const l of d.querySelectorAll('#out label')){
      const v=values[l.firstChild.textContent];if(v)l.querySelector('select').value=v
     }
     review.click()
    }
   }
  }
  fn(d)
  assert.deepEqual(errors,[])
 }finally{w.close()}
}
const out=d=>d.querySelector('#out').textContent
function noParts(d){
 assert.equal(d.querySelector('#partsRows').textContent,'')
 assert.equal(d.querySelector('#partsBox').hidden,true)
 assert.doesNotMatch(out(d),/\b(?:FB(?:RW)?\d{4}-\d|FC(?:101|202)-\d{3,4}-(?:CC|IP)\d)/)
}
const cases=[
 [corp+' for reclaimed water',/reclaimed|nonpotable/i],
 [ford+' for recycled water',/reclaimed|recycled/i],
 [corp+' with a tee-head adapter',/tee.head adapter/i],
 [corp+' with tracer wire terminal',/tracer wire/i],
 [corp+' with an integral check valve',/check valve/i],
 [corp+' with locking handle',/locking handle/i],
 [corp.replace('Pack Joint','Quick Joint'),/No Pack Joint substitution/i],
 [corp.replace('Pack Joint','Grip Joint'),/No Pack Joint substitution/i],
 [corp.replace('Pack Joint','Ultra-Tite'),/No Pack Joint substitution/i],
 [corp.replace('CTS','Type L or M copper'),/Type M.*not verified/i],
 ['FBRW1000-4-NL',/exact Ford corporation stop/i],
 ['FBRW1000-4-NL '+corp,/exact Ford part number separately/i]
]
for(const [q,re] of cases)for(const route of ['URL','Find Part','Ford saddle & corp builder'])test(route+' holds '+q,()=>withApp(q,route,d=>{
 assert.match(out(d),/hold|manual review|No Pack Joint substitution/i)
 assert.match(out(d),re);noParts(d)
}))
for(const suffix of ['', ' for potable water'])test('positive control: ordinary Pack Joint'+suffix,()=>withApp(corp+suffix,'URL',d=>assert.match(out(d),/FB1000-4-NL/)))
test('positive control: guided normal Ford lookup',()=>withApp(corp,'Ford saddle & corp builder',d=>assert.match(out(d),/FB1000-4-NL/)))
test('other Ford builder also holds reclaimed water',()=>withApp(corp+' for reclaimed water','Ford connection builder',d=>{
 assert.match(out(d),/HOLD.*reclaimed/i);noParts(d)
}))
test('service-span does not substitute Pack Joint for Quick Joint',()=>withApp('8 inch C900 saddle 1 inch copper service through Ford curb stop Quick Joint','Find Part',d=>{
 assert.match(out(d),/No Pack Joint substitution/i);noParts(d)
}))
