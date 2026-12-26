(()=>{
let token,email
const cfg=window.cloudConfig
async function request(path,method='GET',body){
 const r=await fetch(cfg.url+path,{method,cache:'no-store',headers:{apikey:cfg.key,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json'},body:JSON.stringify(body)})
 if(!r.ok){if(r.status===401){token=null;showCloud()}throw Error('Error '+r.status+'. Check your login, connection and Supabase settings Supabase.')}
 const t=await r.text()
 return t?JSON.parse(t):null
}
const base='/rest/v1/arm_backups'
window.showCloud=function(){
 const box=$('#cloud')
 if(!box)return
 box.innerHTML='<h2>Cloud backups · Supabase</h2><p class="muted">Backups are manual. Signing out leaves local data on this device.</p>'
 if(!cfg){box.append('Configure cloud access in Vercel.');return}
 box.innerHTML+=token?'<p>'+esc(email)+'</p><button id="push">Create backup</button> <button id="list">My backups</button> <button id="logout">Sign out</button><div id="copies"></div>':'<form><label>Email<input type="email" autocomplete="username" required></label><label>Password<input type="password" autocomplete="current-password" required></label><button class="primary">Sign in</button></form>'
 const status=document.createElement('p');status.role='status';box.append(status)
 let busy=false
 const run=fn=>async e=>{
 e.preventDefault();if(busy)return;busy=true;status.textContent='Please wait…'
 try{await fn();status.textContent='Done'}catch(err){status.textContent=err.message}finally{busy=false}
 }
 if(!token){box.querySelector('form').onsubmit=run(async()=>{
 const [u,p]=box.querySelectorAll('input')
 const a=await request('/auth/v1/token?grant_type=password','POST',{email:u.value.trim(),password:p.value})
 token=a.access_token;email=a.user.email;showCloud()
 });return}
 async function list(){
 const rows=await request(base+'?select=id,created_at&order=created_at.desc&limit=50')
 const area=$('#copies');area.textContent=rows.length?'Recent backups':'No backups yet'
 for(const row of rows){
 const line=document.createElement('p');line.textContent=new Date(row.created_at).toLocaleString('en-CA')+' '
 const path=base+'?id=eq.'+encodeURIComponent(row.id)
 for(const del of [false,true]){
 const b=document.createElement('button');b.textContent=del?'Delete':'Restore'
 b.onclick=run(async()=>{
 if(del){if(confirm('Delete this cloud backup?')){await request(path,'DELETE');await list()}return}
 const [r]=await request(path+'&select=payload')
 const data=validate(r.payload)
 if(confirm('Replace local data with this backup? Save current entries first using Export JSON.')){
 const old=state;state=data;try{await save()}catch(e){state=old;throw e}updateTimer()
 }
 });line.append(b)
 }
 area.append(line)
 }
 }
 $('#push').onclick=run(async()=>{await request(base,'POST',{payload:validate(structuredClone(state))});await list()})
 $('#list').onclick=run(list)
 $('#logout').onclick=run(async()=>{try{await request('/auth/v1/logout?scope=local','POST')}finally{token=null;showCloud()}})
}
})()
