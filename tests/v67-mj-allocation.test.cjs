const assert=require('node:assert/strict')
const {test}=require('node:test')
const {readFileSync}=require('node:fs')
const {join}=require('node:path')
const {JSDOM}=require('jsdom')
const src=readFileSync(join(__dirname,'..','index.html'),'utf8')
const cases=[
 ['one end C900 and IPS on the remaining two ends',1,2],
 ['C900 on the first end and IPS on the remaining ends',null,null],
 ['one end C900 and IPS on the remaining ends',null,null],
 ['C900 on three ends and IPS',null,null],
 ['two ends C900 and IPS on the last end',2,1],
 ['one end C900 and two ends IPS',1,2],
 ['all ends C900',3,0]
]
for(const [input,standard,transition] of cases)for(const route of ['URL','Find Part'])test(route+': '+input,()=>{
 const q='8 inch MJ tee '+input, path=route==='URL'?'?q='+encodeURIComponent(q):''
 const w=new JSDOM(src,{runScripts:'dangerously',url:'https://fixture.invalid/'+path}).window
 try{
  const d=w.document
  if(route==='Find Part'){d.querySelector('#q').value=q;d.querySelector('button.primary').click()}
  const out=d.querySelector('#out').textContent
  const rows=[...d.querySelectorAll('#partsRows tr')].slice(1).map(r=>[...r.cells].map(c=>c.textContent))
  const qty=name=>rows.find(r=>r[0]===name)?.[1]
  if(transition===null){
   assert.match(out,/ALLOCATION UNDETERMINED|Specify the pipe for each end/i)
   assert.equal(qty('Standard MJ gaskets'),undefined)
   assert.equal(qty('Transition MJ gaskets'),undefined)
  }else{
   assert.match(out,new RegExp(standard+' standard MJ; '+transition+' transition MJ'))
   assert.equal(qty('Standard MJ gaskets'),standard?String(standard):undefined)
   assert.equal(qty('Transition MJ gaskets'),transition?String(transition):undefined)
  }
 }finally{w.close()}
})
