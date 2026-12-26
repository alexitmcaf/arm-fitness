import vm from 'node:vm'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {webcrypto} from 'node:crypto'
const read=n=>fs.readFileSync('public/'+n,'utf8')
const elem={value:'0,0',addEventListener(){},querySelectorAll(){return []},replaceChildren(){},setAttribute(){},removeAttribute(){},classList:{add(){},remove(){}}}
const ctx=vm.createContext({crypto:webcrypto,structuredClone,document:{body:elem,querySelector:()=>elem,querySelectorAll:()=>[],addEventListener(){}},window:{cloudConfig:{url:'https://example.supabase.co'},addEventListener(){}},navigator:{onLine:true},assert,console,setTimeout,clearTimeout,clearInterval,location:{reload(){}}})
const execute=s=>vm.runInContext(s,ctx)
execute(read('illustrations.js'));execute(read('app.js'));execute(read('cloud.js').split('init().catch')[0])
await execute(`(async()=>{
assert.equal(Object.keys(imageMap).length,19)
state=fresh()
for(day=0;day<3;day++)for(week=1;week<=8;week++)work()
day=2;week=3
const old=structuredClone(session())
old.variant='dips';old.bodyweight='88';old.alternatives={0:'kb-two-curl'}
old.sets[0][0]={kg:'14',reps:'12',done:true}
state.sessions['3-2']=old
validate(state)
history();progress()
const left=structuredClone(state),right=fresh()
right.measurements.push({date:'2026-12-01',left:35,right:36})
const merged=combine(fresh(),left,right,()=>assert.fail())
assert.equal(merged.measurements.length,1)
assert.equal(merged.sessions['3-2'].variant,'dips')
const other=structuredClone(left);other.sessions['3-2'].bodyweight='90'
assert.equal(combine(fresh(),left,other,()=>false).sessions['3-2'].bodyweight,'90')
assert.equal(combine(fresh(),left,other,()=>true).sessions['3-2'].bodyweight,'88')
let remote=null,writes=0,loggedOut=false
local=async()=>{}
account='test';baseState=fresh();auth={expires_at:Date.now()/1000+500,access_token:'mock'}
http=async(path,method,body)=>{
 if(method==='POST'){remote=structuredClone(body);writes++;return}
 if(method==='PATCH'){if(!path.includes(remote.revision))return [];remote=structuredClone(body);writes++;return [remote]}
 return remote?[structuredClone(remote)]:[]
}
navigator.onLine=false;await sync();assert.equal(writes,0)
navigator.onLine=true;await sync();assert.equal(writes,1)
state.measurements=right.measurements;await sync();assert.equal(writes,2)
await sync();assert.equal(writes,2)
remote.payload.sessions['3-2'].bodyweight='92'
await sync();assert.equal(state.sessions['3-2'].bodyweight,'92')
state=fresh();await sync();assert.equal(Object.keys(remote.payload.sessions).length,0)
document.body.classList.add=x=>loggedOut=x==='locked'
await lock();assert(loggedOut);assert.equal(auth,null)
console.log('PASS: 24 workout views, 19 images, legacy data, merge, conflict, offline queue, mock REST insert/update/pull/reset, sign-out')
})()`)
ctx.URLSearchParams=URLSearchParams
ctx.history={replaceState(){ctx.location.hash=''}}
ctx.location.hash='#type=recovery&access_token=mock'
assert.equal(execute('recoveryToken()'),'mock')
assert.equal(ctx.location.hash,'')
ctx.location.hash='#type=signup&access_token=mock'
assert.equal(execute('recoveryToken()'),'')
await execute(`(async()=>{
const fields={remove(){}},inputs=[{value:'example-pass'},{value:'example-pass'}]
const form={querySelector:()=>fields,querySelectorAll:()=>inputs,reset(){}}
let calls=[]
http=async(path,method,body,token)=>{assert.equal(token,'mock');calls.push(method);return {id:'abc'}}
await resetForm(form,'mock')
await form.onsubmit({preventDefault(){}})
assert.deepEqual(calls,['GET','PUT'])
})()`)
console.log('PASS recovery token, cleanup, wrong link type, mock password change')
