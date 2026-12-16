const {test}=require('node:test'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom')
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8')
const poly='1" cts poly by 1" cts poly with stiffeners'
const ea='8 inch MJ 90s quantity 3 C900 both ends EA restraints with all hardware'
for(const url of [false,true]){
 function run(q,fn){
  const w=new JSDOM(src,{runScripts:'dangerously',url:'https://fixture.invalid/?v=assembly68%0A'+(url?'&q='+encodeURIComponent(q):'')}).window
  const d=w.document
  try{
   if(!url){d.querySelector('#q').value=q;d.querySelector('button.primary').click()}
   fn(d.querySelector('#out'),d.querySelector('#fitReference'),d,w)
  }finally{w.close()}
 }
 const check=(s,f)=>test((url?'Shortcut ':'Button ')+s,()=>run(s,f))
 check(poly,(o,r,d,w)=>{
  assert.match(o.textContent,/C44-44-NL/);assert.match(o.textContent,/Choose ONE.*DR9 → 2 × INSERT-52.*DR11 → 2 × INSERT-82-200/s);assert.equal(r.hidden,false);assert.match(r.textContent,/reference only.*inside diameter/)
  d.querySelector('#q').dispatchEvent(new w.Event('input'));assert.ok(r.hidden);assert.equal(r.textContent,'')
 })
 for(const suffix of [' both ends 0.875 ID',' ID .875'])check(poly+suffix,(o,r)=>{assert.match(o.textContent,/2 × INSERT-52/);assert.ok(r.hidden)})
 for(const q of [poly+' ID 0.900',poly+' ID 0.875 ID 0.90',poly+' quick joint',poly.replace('with','without'),poly.replace('1"','3/4"'),poly+' qty -2',poly.replace('poly','copper')])check(q,(o,r)=>assert.doesNotMatch(o.textContent+r.textContent,/INSERT-52/))
 check('1 inch Minneapolis curb stop CTS pack joint both ends',o=>{assert.match(o.textContent,/B44-444M-NL/);assert.equal(o.querySelector('button'),null)})
 check('1 inch CC saddle to 3/4 inch CC corp stop',o=>{assert.match(o.innerHTML,/BBAA-43-NL/);assert.ok(o.querySelector('select').closest('details:not([open])'))})
 check('8 inch C900 main 1 inch copper service saddle through curb stop',o=>{assert.ok(o.querySelector('.serviceForm').closest('details:not([open])'));assert.match(o.querySelector('.serviceResult').textContent,/1 × Saddle.*1 × Corporation stop.*1 × Ford curb stop/s);assert.doesNotMatch(o.textContent,/FC202-905|FB1000-4-NL|B44-444M-NL/)})
 check('8 inch C900 main 1 inch copper service FC202 saddle CC Ballcorp CTS Pack Joint through Minneapolis curb stop CTS pack joint both ends all service connections equal',o=>assert.match(o.querySelector('.serviceResult').textContent,/FC202-905-CC4.*FB1000-4-NL.*B44-444M-NL/s))
 check(ea,(o,r,d)=>{const list=o.querySelector('.pick68');assert.match(list.textContent,/36 × T-head/);assert.match(list.textContent,/brand pending/);assert.doesNotMatch(list.textContent,/MEGALUG 2008/);o.querySelector('button').click();assert.match(o.textContent,/EBAA MEGALUG/);assert.doesNotMatch(o.textContent,/brand pending/)})
 check('8 inch MJ 45 degree bend Star Grip restraints DI both sides including bolts and gaskets',o=>assert.match(o.querySelector('.pick68').textContent,/2 × Standard MJ gaskets/))
 check('all USA fittings '+poly,(o,r)=>{assert.match(o.textContent,/USA REQUIRED/);assert.match(r.textContent,/reference only/)})
}
for(const [q,expected] of [
 ['1" IPS poly by 1" IPS poly with stiffeners',/DR9 .*default.*C77-44-NL.*2 × INSERT-72-DR9/s],
 ['1 inch IPS poly DR11 coupling',/DR11.*INSERT-53-72/s],
 ['2 inch IPS poly stiffener',/INSERT-75-DR9/],
 ['3/4 inch IPS poly insert',/INSERT-71/],
 ['1-1/2 inch IPS HDPE coupling',/INSERT-74-DR9/],
 ['1-1/4 inch IPS poly insert',/No listed/],
 ['3 inch IPS poly coupling',/No listed/],
 ['1 inch IPS poly DR11 by 1 inch IPS poly DR9',/No automatic/],
 ['1 inch IPS poly to 1 inch CTS poly',/No automatic/]
])test(q,()=>{
 const w=new JSDOM(src,{runScripts:'dangerously',url:'https://fixture.invalid/?q='+encodeURIComponent(q)}).window
 try{assert.match(w.document.querySelector('#out').textContent,expected)}finally{w.close()}
})
