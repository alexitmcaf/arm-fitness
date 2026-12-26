const cfg=window.cloudConfig, authKey='arm17:'+cfg?.url
let auth,account,head,baseState,legacy,editing=0,syncBusy=false,delay,closing=false
const statusLine=t=>$('#status').textContent=t
const dataOnly=s=>({version:1,sessions:s.sessions,measurements:s.measurements,deadline:0})
function local(k,write){
 return new Promise((ok,fail)=>{
 const tx=db.transaction('data',write===undefined?'readonly':'readwrite'),store=tx.objectStore('data')
 const req=write===undefined?store.get(k):store.put(write,k)
 tx.oncomplete=()=>ok(req.result);tx.onabort=()=>fail(tx.error)
 })
}
function persist(changed){
 if(changed){editing++;clearTimeout(delay);statusLine('Saving…')}
 const record=structuredClone({state,head,baseState})
 queue=queue.catch(()=>{}).then(()=>local(account,record))
 queue.then(()=>{if(changed){statusLine('Saved locally · Sync pending');clearTimeout(delay);delay=setTimeout(sync,1100)}},()=>statusLine('Local save failed. Export JSON now.'))
 return queue
}
async function http(path,method='GET',body,access,representation=false){
 const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),15000)
 try{
 const r=await fetch(cfg.url+path,{signal:ctrl.signal,method,cache:'no-store',headers:{...(representation?{Prefer:'return=representation'}:{}),apikey:cfg.key,...(access?{Authorization:'Bearer '+access}:{}),'Content-Type':'application/json'},body:JSON.stringify(body)})
 if(!r.ok)throw Object.assign(Error('Supabase error '+r.status),{status:r.status})
 const text=await r.text();return text?JSON.parse(text):null
 }finally{clearTimeout(t)}
}
function remember(a){
 auth=a
 if(a.keep)localStorage.setItem(authKey,JSON.stringify(a))
}
let refreshing
async function access(){
 if(closing||!auth)throw Error('Sign in required')
 if(auth.expires_at*1000>Date.now()+45000)return auth.access_token
 if(!refreshing)refreshing=(async()=>{
 const before=auth
 try{
 const next=await http('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:before.refresh_token})
 if(closing||next.user.id!==before.user.id)throw Error('Session changed')
 remember({...next,keep:before.keep});return auth.access_token
 }catch(e){if([400,401,403].includes(e.status))lock();throw e}
 })().finally(()=>refreshing=null)
 return refreshing
}
async function request(path,method,body){
 try{return await http(path,method,body,await access())}
 catch(e){if(e.status===401)lock();throw e}
}
async function lock(revoke=false){
 if(closing)return
 closing=true;document.body.classList.add('locked');main.replaceChildren();closeLightbox();clearInterval(tick);statusLine('Signed out')
 const old=auth;auth=null
 if(old?.keep)localStorage.removeItem(authKey)
 await queue.catch(()=>{})
 if(revoke&&old)await http('/auth/v1/logout?scope=local','POST',undefined,old.access_token).catch(()=>{})
 location.reload()
}
window.addEventListener('storage',e=>{if(e.key===authKey&&auth?.keep){
 const a=JSON.parse(e.newValue||'null')
 if(a?.user.id===auth.user.id)auth=a
 else{auth.keep=false;lock()}
}})
const canonical=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b))):v)
const equal=(a,b)=>canonical(a)===canonical(b)
function combine(base,mine,theirs,resolve){
 function join(b,m,t,label){
 const out={}
 for(const k of new Set([...Object.keys(b),...Object.keys(m),...Object.keys(t)])){
 const value=equal(m[k],b[k])?t[k]:equal(t[k],b[k])||equal(m[k],t[k])?m[k]:resolve(label,k)?m[k]:t[k]
 if(value!==undefined)out[k]=value
 }
 return out
 }
 const dates=s=>Object.fromEntries(s.measurements.map(m=>[m.date,m]))
 return {version:1,deadline:0,sessions:join(base.sessions,mine.sessions,theirs.sessions,'Workout'),measurements:Object.values(join(dates(base),dates(mine),dates(theirs),'Measurement')).sort((a,b)=>a.date.localeCompare(b.date))}
}
const backups='/rest/v1/arm_backups',live='/rest/v1/arm_sync'
const backup=s=>request(backups,'POST',{payload:dataOnly(s)})
async function sync(){
 if(syncBusy||closing||!account)return
 if(navigator.onLine===false){statusLine('Offline · Changes saved locally');return}
 syncBusy=true
 try{
 await queue
 const gen=editing
 const [row]=await request(live+'?select=revision,payload&limit=1')
 if(gen!==editing||closing)return
 const remote=row?validate(row.payload):fresh(),mine=dataOnly(state)
 if(!row&&head)throw Error('Missing remote row')
 let conflict=false
 const next=combine(baseState,mine,remote,(label,k)=>{
 conflict=true
 if(label==='Workout'){const [w,d]=k.split('-');k='week '+w+', '+plans[d].name}
 return confirm(label+' · '+k+' changed on both devices. OK keeps this device. Cancel keeps the cloud version. Both will be backed up.')
 })
 if(conflict){await backup(mine);await backup(remote)}
 if(closing||editing!==gen)return
 let revision=row?.revision||null
 if(!equal(next,remote)){
 revision=crypto.randomUUID()
 if(row){
 const result=await http(live+'?revision=eq.'+row.revision+'&select=revision','PATCH',{payload:next,revision},await access(),true)
 if(!result?.length)throw Error('Retry')
 }else await request(live,'POST',{payload:next,revision})
 }
 if(closing)return
 if(editing!==gen){statusLine('New edits pending');return}
 const changed=!equal(next,mine)
 head=revision;baseState=structuredClone(next)
 if(changed){editing++;state={...next,deadline:state.deadline};if(tab!=='settings')render();updateTimer()}
 await persist(false)
 statusLine('Synced · '+new Date().toLocaleTimeString('en-CA'))
 }catch(e){if(!closing)statusLine(e.status===404?'Sync table missing · Run upgrade.sql':'Sync pending · Retrying automatically')}
 finally{syncBusy=false}
}
async function migrate(){
 if(!legacy)return
 if(!confirm('Merge earlier workouts on this device into '+auth.user.email+'? Only continue if they belong to you.'))return
 const previous=validate(structuredClone(legacy))
 const merged=combine(fresh(),state,previous,(label,k)=>confirm(label+' '+k+' already exists. OK keeps the current entry. Cancel uses the older entry.'))
 await local(authKey+':claimed',account)
 legacy=null;state={...merged,deadline:state.deadline};await save();render()
}
window.showCloud=function(){
 const box=$('#cloud')
 box.innerHTML='<h2>Account & sync</h2><p>'+esc(auth.user.email)+'</p><button id="now">Sync now</button><button id="logout">Sign out</button>'+(legacy?'<button id="migrate" class="primary">Import earlier workouts</button>':'')+'<p class="muted">Auto-sync is on. Manual backups are separate restore points. Signing out locks the app and keeps local records.</p><button id="push">Create backup</button><button id="list">My backups</button><div id="copies"></div>'
 $('#now').onclick=sync
 $('#logout').onclick=()=>lock(true)
 if(legacy)$('#migrate').onclick=()=>migrate().catch(()=>statusLine('Import failed. Original records retained.'))
 const run=fn=>async()=>{try{await fn()}catch{statusLine('Backup request failed. Check your connection.')}}
 $('#push').onclick=run(async()=>{await backup(state);await list()})
 $('#list').onclick=run(list)
 async function list(){
 const area=box.querySelector('#copies')
 const rows=await request(backups+'?select=id,created_at&order=created_at.desc&limit=50')
 area.textContent=rows.length?'Recent backups':'No backups yet'
 for(const row of rows){
 const path=backups+'?id=eq.'+encodeURIComponent(row.id)
 const line=document.createElement('p');line.textContent=new Date(row.created_at).toLocaleString('en-CA')
 for(const del of [false,true]){
 const b=document.createElement('button');b.textContent=del?'Delete':'Restore'
 b.onclick=run(async()=>{
 if(del){if(confirm('Delete this backup?')){await request(path,'DELETE');await list()}return}
 const [r]=await request(path+'&select=payload')
 const restored=validate(r.payload)
 if(confirm('Replace synced workouts with this backup? Your current log will be backed up first.')){
 const g=editing;await backup(state);if(editing!==g)throw Error('Changed')
 state=restored;await save();updateTimer();render()
 }
 });line.append(b)
 }
 area.append(line)
 }
 }
}
async function unlock(){
 const user=await request('/auth/v1/user')
 if(user.id!==auth.user.id)throw Error('Invalid account')
 account=authKey+':'+user.id
 const stored=await local(account)
 state=stored?.state||fresh();baseState=stored?.baseState||fresh();head=stored?.head||null
 if(!await local(authKey+':claimed')){
 const old=await load()
 if(Object.keys(old.sessions).length||old.measurements.length)legacy=old
 }
 document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{if(auth){tab=b.dataset.tab;render();scrollTo(0,0)}})
 render();updateTimer();tick=setInterval(updateTimer,500)
 $('#gate').reset();document.body.classList.remove('locked');statusLine('Checking cloud records…')
 await sync()
 if(legacy&&!closing)await migrate().catch(()=>statusLine('Use Data to retry import.'))
 setInterval(sync,20000);window.addEventListener('online',sync)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()})
}
function recoveryToken(){
 const params=new URLSearchParams(location.hash.slice(1))
 if(!params.has('access_token')&&!params.has('error')&&!params.has('type')&&!new URLSearchParams(location.search).has('code'))return null
 history.replaceState(null,'',location.pathname)
 return params.get('type')==='recovery'?params.get('access_token')||'':''
}
async function resetForm(form,token){
 form.innerHTML=`<h1>Reset password</h1><p role="alert" id="message">Checking your link…</p>
 <fieldset disabled style="border:0;padding:0"><label>New password<input type="password" minlength="12" required autocomplete="new-password"></label>
 <label>Confirm password<input type="password" minlength="12" required autocomplete="new-password"></label>
 <p>Use at least 12 characters.</p><button class="primary">Save password</button></fieldset>
 <button type="button" id="back">Back to sign in</button>`
 const msg=$('#message'),fields=form.querySelector('fieldset'),[first,second]=form.querySelectorAll('input')
 $('#back').onclick=()=>location.replace('/')
 form.onsubmit=e=>e.preventDefault()
 try{
 if(!token)throw Error()
 const user=await http('/auth/v1/user','GET',undefined,token)
 if(!user?.id)throw Error()
 msg.textContent='Set a password for '+user.email
 fields.disabled=false
 form.onsubmit=async e=>{
 e.preventDefault()
 if(fields.disabled)return
 if(first.value!==second.value){msg.textContent='Passwords do not match.';return}
 fields.disabled=true
 try{
 const updated=await http('/auth/v1/user','PUT',{password:first.value},token)
 if(updated?.id!==user.id)throw Error()
 form.reset();fields.remove();token=''
 msg.textContent='Password updated. Sign in with your new password.'
 }catch{fields.disabled=false;msg.textContent='Update failed. Try a stronger password or request a fresh link.'}
 }
 }catch{msg.textContent='Invalid or expired link. Return to sign in and select Forgot password.'}
}
async function init(){
 const token=recoveryToken()
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{})
 const form=$('#gate'),btn=form.querySelector('button'),msg=$('#message')
 btn.disabled=true
 if(!cfg){msg.textContent='Missing Supabase configuration. Check Vercel settings.';return}
 if(token!==null){localStorage.removeItem(authKey);return resetForm(form,token)}
 const forgot=$('#forgot')
 forgot.disabled=false
 forgot.onclick=async()=>{
 const email=form.querySelector('input')
 if(!email.reportValidity())return
 forgot.disabled=true
 msg.textContent='Requesting a reset link…'
 try{
 await http('/auth/v1/recover?redirect_to='+encodeURIComponent(location.origin+'/'),'POST',{email:email.value.trim()})
 msg.textContent='If the account exists, check your inbox and spam folder for a reset link.'
 }catch{msg.textContent='Could not request a link. Check your connection and try again in a minute.'}
 finally{forgot.disabled=false}
 }
 db=await openDB()
 form.onsubmit=async e=>{
 e.preventDefault();if(btn.disabled)return
 btn.disabled=true;msg.textContent='Signing in…'
 try{
 const [u,p]=form.querySelectorAll('input')
 const a=await http('/auth/v1/token?grant_type=password','POST',{email:u.value.trim(),password:p.value})
 p.value='';localStorage.removeItem(authKey);remember({...a,keep:$('#remember').checked});await unlock()
 }catch{msg.textContent='Sign-in failed. Check your email, password and internet connection.'}
 finally{btn.disabled=false}
 }
 const saved=localStorage.getItem(authKey)
 if(saved){
 try{auth=JSON.parse(saved);await unlock();return}
 catch{msg.textContent='Connect to the internet and sign in again.'}
 }
 btn.disabled=false
}
init().catch(()=>$('#message').textContent='Unable to open local storage. Enable site storage and reload.')
