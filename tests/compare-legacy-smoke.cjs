/* Runs the unmodified legacy iframe smoke page against two local HTML revisions. */
const assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const {readFileSync}=require('node:fs')
const {createServer}=require('node:http')
const {join}=require('node:path')
const {JSDOM}=require('jsdom')
const {setTimeout:delay}=require('node:timers/promises')
const root=join(__dirname,'..')
const base=process.argv[2]||'0e7cbb9b8e38b873691de6348eac6a69ae2f4721'
assert.match(base,/^[a-f0-9]{40}$/,'Give the exact baseline commit (full SHA).')
const smoke=readFileSync(join(__dirname,'smoke.html'),'utf8')
async function report(app){
 const server=createServer((req,res)=>{
  res.setHeader('Content-Type','text/html; charset=UTF-8')
  res.end(req.url.startsWith('/tests/smoke.html')?smoke:app)
 })
 await new Promise((resolve,reject)=>server.listen(0,'127.0.0.1',resolve).once('error',reject))
 let dom
 try{
  dom=await JSDOM.fromURL('http://127.0.0.1:'+server.address().port+'/tests/smoke.html',{runScripts:'dangerously',resources:'usable'})
  const d=dom.window.document
  let summary=''
  for(let i=0;i<120;i++){summary=d.querySelector('#status').textContent;if(/^\d+\/\d+ passed$/.test(summary))break;await delay(100)}
  assert.match(summary,/^\d+\/\d+ passed$/,'Legacy smoke did not finish')
  const rows=[...d.querySelectorAll('#results tr')].map(tr=>[...tr.cells].map(c=>c.textContent))
  assert.equal(rows.length,Number(summary.match(/\/(\d+)/)[1]),'Missing legacy results')
  assert.equal(new Set(rows.map(r=>r[0])).size,rows.length,'Duplicate legacy results')
  return {summary,rows}
 }finally{
  dom?.window.close()
  server.close()
 }
}
;(async()=>{
 const baseline=await report(execFileSync('git',['show',base+':index.html'],{cwd:root,encoding:'utf8'}))
 const candidate=await report(readFileSync(join(root,'index.html'),'utf8'))
 console.log('Baseline '+base.slice(0,12)+': '+baseline.summary)
 console.log('Candidate: '+candidate.summary)
 const failures=new Map(baseline.rows.filter(r=>r[1]==='FAIL').map(r=>[r[0],r[2]]))
 assert.deepEqual(candidate.rows.map(r=>r[0]),baseline.rows.map(r=>r[0]))
 const changed=[]
 for(const [name,status,detail] of candidate.rows){
  if(status==='FAIL'){
   console.log((detail===failures.get(name)?'UNCHANGED LEGACY FAILURE':'NEW OR CHANGED FAILURE')+' | '+name+' | '+detail)
   if(detail!==failures.get(name))changed.push(name)
  }else if(failures.has(name))console.log('NOW PASSES | '+name+' | Review the changed behavior')
 }
 assert.deepEqual(changed,[],'Investigate new or changed legacy failure details')
})().catch(err=>{console.error(err);process.exitCode=1})
