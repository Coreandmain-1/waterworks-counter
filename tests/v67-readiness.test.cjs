const assert=require('node:assert/strict')
const {test}=require('node:test')
const {readFileSync}=require('node:fs')
const {join}=require('node:path')
const {JSDOM,VirtualConsole}=require('jsdom')
const src=readFileSync(join(__dirname,'..','index.html'),'utf8')
function run(q,route,fn){
 const errors=[]
 const virtualConsole=new VirtualConsole().on('jsdomError',e=>errors.push(e.message)).on('error',e=>errors.push(String(e)))
 const w=new JSDOM(src,{runScripts:'dangerously',virtualConsole,url:'https://fixture.invalid/'+(route==='URL'?'?q='+encodeURIComponent(q):''),beforeParse(w){w.HTMLElement.prototype.scrollIntoView=()=>{}}}).window
 const d=w.document
 try{
  if(route!=='URL'){
   d.querySelector('#q').value=q
   const button=route==='guided'?[...d.querySelectorAll('button')].find(b=>b.textContent==='Ford saddle & corp builder'):d.querySelector('button.primary')
   button.click()
  }
  fn(d,w)
  assert.deepEqual(errors,[])
 }finally{w.close()}
}
const rows=d=>[...d.querySelectorAll('#partsRows tr')].slice(1).map(tr=>[...tr.cells].map(c=>c.textContent))
const out=d=>d.querySelector('#out').textContent
const hold=(d,re)=>{
 assert.match(out(d),re)
 assert.equal(d.querySelector('#partsBox').hidden,true)
 assert.deepEqual(rows(d),[])
 assert.doesNotMatch(out(d),/\b(?:FC(?:101|202)-\d+-(?:CC|IP)\d|FB?1\d{3}-\d)/)
}
// Independent fixture based on Ford AA-29/31/32 and AA price book. A
// derivable code is not an exact individually verified or order-ready SKU.
const od={4:'480',6:'690',8:'905',10:'1110',12:'1320'}
const taps={3:'3/4',4:'1',5:'1-1/4',6:'1-1/2',7:'2'}
for(const series of ['FC101','FC202'])for(const main of Object.keys(od))for(const thread of ['CC','IP'])for(const digit of Object.keys(taps)){
 const sku=series+'-'+od[main]+'-'+thread+digit
 const blocked=series==='FC101'&&(+digit===5||([6,10,12].includes(+main)&&+digit>4))
 test('catalog '+sku+': description and exact code',()=>{
  const desc=main+' inch C900 '+series+' saddle '+taps[digit]+' inch '+thread
  for(const [q,route] of [[desc,'URL'],[desc,'button'],[sku,'URL']])run(q,route,d=>{
   if(blocked)hold(d,/HOLD.*(?:Ford AA|source review|factory)/i)
   else{
    assert.ok(out(d).includes(sku),out(d))
    assert.match(out(d),/Catalog-derived/)
    assert.doesNotMatch(out(d),/Verified catalog row|order.ready/i)
    assert.deepEqual([...out(d).matchAll(/\bFC(?:101|202)-\d+-(?:CC|IP)\d\b/g)].map(x=>x[0]),[sku])
   }
  })
 })
}
for(const [q,re] of [
 ['FC101-905-CC4-I',/HOLD.*exact Ford saddle/i],
 ['FC202-905-CC4-X',/HOLD.*exact Ford saddle/i],
 ['FC202-999-CC4',/HOLD.*exact Ford saddle/i],
 ['FC202-905-CC4 for 6 inch C900','separate'],
 ['F1000-32-NL 3/4 inch CC standard corp stop 1 inch CTS Pack Joint','separate'],
 ['FB1000-999-NL',/HOLD.*exact Ford corporation/i],
 ['F1000-32-Q-NL',/HOLD.*exact Ford corporation/i],
 ['8 inch C900 FC202 saddle 1 inch MIP',/HOLD.*(?:male|female)/i],
 ['8 inch C900 FC202 saddle 1 inch NPT',/HOLD.*thread/i],
 ['6 inch C900 saddle 1-1/2 inch CC',/HOLD.*Ford AA/i]
])test('hold '+q,()=>{for(const route of ['URL','button'])run(q,route,d=>hold(d,re==='separate'?/HOLD.*exact Ford.*separate/i:re))})
const assemble=(main,series,sz)=>main+' inch C900 '+series+' saddle '+sz+' inch CC tap '+sz+' inch CC Ballcorp '+sz+' inch CTS poly Pack Joint'
function select(d,name,value){
 const label=[...d.querySelectorAll('#out label')].find(x=>x.firstChild?.textContent===name)
 assert.ok(label,name);label.querySelector('select').value=value
}
for(const [series,blocked] of [['FC101',true],['FC202',false]])test('guided '+series+' 6-inch C900 with large tap',()=>run(assemble(6,series,'1-1/2'),'guided',d=>{
 select(d,'Connection style','P')
 ;[...d.querySelectorAll('#out button')].find(b=>b.textContent==='Review Ford assembly').click()
 if(blocked)hold(d,/HOLD.*Ford AA/)
 else assert.match(out(d),/FC202-690-CC6/)
}))
test('service-span suppresses all SKU lines on an unresolved selected saddle',()=>run('6 inch C900 FC101 saddle 1-1/2 inch copper service through a 1-1/2 inch Ford curb stop CC','button',(d,w)=>{
 select(d,'Tap, valve and both ends equal service size?','Yes')
 select(d,'Corporation stop','Ford Ballcorp');select(d,'Corporation outlet','CTS Pack Joint')
 select(d,'Ford curb stop pattern','Minneapolis');select(d,'Curb stop connections','CTS Pack Joint both ends')
 d.querySelector('.serviceForm').dispatchEvent(new w.Event('change'))
 hold(d,/HOLD.*Ford AA/)
 assert.doesNotMatch(out(d),/\bB44-\d/)
}))
const tee='I need an 8 inch MJ tee connecting C900 DR18 pipe on all three ends with EBAA MEGALUG restraints gaskets and bolts'
const star='I need an 8 inch Star Pipe STARGRIP restraint for IPS SDR21 pipe'
const old=[
 ['typed tee',tee,1,18,3,/MJ tee\(s\)/,/2008PV/],
 ['dictated tee',tee.replace('8 inch MJ tee','M8 inch MJT'),1,18,3,/MJ tee\(s\)/,/2008PV/],
 ['Star elbow','I need a 6 inch MJ 90 degree elbow connecting C900 DR18 pipe with STARGRIP restraints gaskets and bolts',1,12,2,/MJ 90° elbow\(s\)/,/PVC4006G2DD/]
]
for(const [label,q,qty,bolts,ends,shape,sku] of old)test('legacy semantics: '+label,()=>run(q,'URL',d=>{
 const third=(x,n,re)=>rows(d).some(r=>r[0]===x&&r[1]===String(n)&&re.test(r[2]))
 assert.ok(third('MJ fitting',qty,shape),JSON.stringify(rows(d)))
 assert.ok(third('T-head bolts and nuts',bolts,/reference/i))
 assert.ok(third('Standard MJ gaskets',ends,/C900/))
 assert.ok(third('Restraint gland candidates',ends,sku))
}))
test('legacy semantics: mixed tee and elbow has no guessed bill of materials',()=>run(tee.replace('tee connecting','tee and an 8 inch MJ 90 degree elbow connecting'),'URL',d=>hold(d,/several fittings|one shape and size/i)))
test('legacy semantics: IPS never displays a C900-only ordering code',()=>run(star,'URL',d=>{
 assert.match(out(d),/IPS PVC/)
 assert.match(out(d),/do not substitute C900 item code/i)
 assert.doesNotMatch(out(d),/\bPVC4008G2DD\b/)
 assert.equal(rows(d).length,1)
 assert.match(rows(d)[0][2],/exact IPS ordering code MUST be confirmed/)
}))
