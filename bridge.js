// Connects the page to its own Supabase project: sign-in, saved records, stored files, the assistant and email.
self.Site=(()=>{
if(!/^https:\/\//.test(SITE.url)){document.getElementById('l-msg').textContent='This site is not set up yet: add the two values to config.js.';throw Error('config.js is not filled in')}
const sb=supabase.createClient(SITE.url=SITE.url.trim().replace(/\/+$/,''),SITE.key.trim(),{auth:{storageKey:'jobbot-session'}});
const oops=(r,w)=>{if(r.error)throw Error(r.error.message||w);return r.data};

/* saved records */
const watch={},cache={};
async function pull(){const rows=[];
  for(let i=0;;i+=1000){const part=oops(await sb.from('records').select('col,id,data').order('col').order('id').range(i,i+999),'could not load');rows.push(...part);if(part.length<1000)break}
  for(const c in watch)cache[c]={};for(const r of rows)(cache[r.col]??={})[r.id]=r.data;for(const c in watch)fire(c)}
const fire=c=>watch[c]?.({metadata:{fromCache:false},docs:Object.entries(cache[c]||{}).map(([id,d])=>({id,data:()=>d}))});
let pulling=null,writes=0;
const sync=()=>pulling??=pull().finally(()=>pulling=null);
const db={
  collection:c=>({onSnapshot(ok,no){watch[c]=ok;db.fail=no}}),
  doc:p=>{const i=p.indexOf('/'),col=p.slice(0,i),id=p.slice(i+1);const wrap=async f=>{writes++;try{oops(await f(),'could not save')}finally{writes--}};return{
    async set(data){await wrap(()=>sb.from('records').upsert({col,id,data}));(cache[col]??={})[id]=data},
    async delete(){await wrap(()=>sb.from('records').delete().eq('col',col).eq('id',id));if(cache[col])delete cache[col][id]}}},
  load:()=>sync()};
// Pick up changes made on another device when this one is looked at again.
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Object.keys(watch).length&&!writes)sync().catch(()=>{})});

/* stored files */
const assets={
  async upload(f,{type}){const ext=f.name.split('.').pop().toLowerCase(),id=crypto.randomUUID()+'.'+ext;oops(await sb.storage.from('files').upload(id,f,{contentType:type}));return{id}},
  async delete(id){oops(await sb.storage.from('files').remove([id]))},
  async get(id){return oops(await sb.storage.from('files').download(id))}};
const downloads={async save({filename,data}){const a=document.createElement('a'),u=URL.createObjectURL(data);a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),30000)}};

/* server functions */
async function call(name,body,signal){const s=oops(await sb.auth.getSession()).session;if(!s)throw Error('sign in again');
  return fetch(SITE.url+'/functions/v1/'+name,{method:body?'POST':'GET',signal,headers:{Authorization:'Bearer '+s.access_token,apikey:SITE.key,...(body&&{'Content-Type':'application/json'})},...(body&&{body:JSON.stringify(body)})})}
const status=async n=>{try{const r=await call(n);return r.ok?await r.json():{ready:false}}catch{return{ready:false}}};

/* one request to the assistant */
async function turn(body,signal,onText){
  const r=await call('ai',body,signal);
  if(!r.ok){let m;try{m=(await r.json()).error}catch{}throw Error(m||'the assistant could not be reached')}
  const rd=r.body.pipeThrough(new TextDecoderStream()).getReader();let buf='',done=null;
  for(;;){const x=await rd.read();if(x.value)buf+=x.value;let i;
    while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i);buf=buf.slice(i+1);if(!l)continue;const o=JSON.parse(l);
      if(o.text)onText?.(o.text);if(o.error)throw Object.assign(Error(o.error),{code:o.code});if(o.done)done=o.done}
    if(x.done)break}
  if(!done)throw Error('the connection dropped before the answer finished');
  return done}
const plain=c=>c.filter(b=>b.type==='text').map(b=>b.text).join('');
async function sample(input,o={}){
  const messages=typeof input==='string'?[{role:'user',content:input}]:input.map(m=>({...m})),T=o.tools||[],
    tools=T.map(t=>({name:t.name,description:t.description,input_schema:t.inputSchema||{type:'object',properties:{}}}));
  let text='',container;
  try{for(let n=0;n<24;n++){
    const before=text,d=await turn({messages,...(tools.length&&{tools}),...(o.webSearch&&{webSearch:true}),...(container&&{container})},o.signal,t=>{text+=t;o.onText?.({text})});
    container=d.container||container;
    if(d.stop==='refusal')throw Error('the assistant declined that request');
    if(d.stop==='schema_enforcement_failed')throw Error('the answer came back malformed. Try again');
    if(d.stop==='pause_turn'){messages.push({role:'assistant',content:d.content});continue}
    const calls=d.stop==='tool_use'?d.content.filter(b=>b.type==='tool_use'):[];
    if(!calls.length){text=before+plain(d.content);return{text,truncated:d.stop==='max_tokens'}}
    messages.push({role:'assistant',content:d.content});const out=[];
    for(const c of calls){if(o.signal?.aborted)throw new DOMException('','AbortError');
      try{const t=T.find(t=>t.name===c.name);if(!t)throw Error('there is no such tool');const missing=(t.inputSchema?.required||[]).filter(k=>c.input?.[k]==null);if(missing.length)throw Error('missing '+missing.join(', '));
        out.push({type:'tool_result',tool_use_id:c.id,content:JSON.stringify(await t.execute(c.input||{},{signal:o.signal})??null)})}
      catch(e){if(o.signal?.aborted)throw e;out.push({type:'tool_result',tool_use_id:c.id,is_error:true,content:String(e?.message||e)})}}
    messages.push({role:'user',content:out});if(text&&!text.endsWith('\n\n'))text+='\n\n'}
    throw Error('that took too many steps. Try a smaller request')}
  catch(e){if(e?.name==='AbortError')e=Object.assign(Error('stopped'),{code:'cancelled'});e.text=text;throw e}}
// Finds the JSON value in an answer, even with words around it.
function parse(t){const tries=[t,...[...t.matchAll(/```(?:json)?\s*([\s\S]*?)```/g)].map(m=>m[1]).reverse()];
  for(const [a,b]of t.search(/[[{]/)>=0&&t[t.search(/[[{]/)]==='{'?[['{','}'],['[',']']]:[['[',']'],['{','}']])for(let i=t.indexOf(a);i>=0&&tries.length<40;i=t.indexOf(a,i+1))tries.push(t.slice(i,t.lastIndexOf(b)+1));
  for(const x of tries)try{const v=JSON.parse(x);if(v&&typeof v==='object')return v}catch{}
  throw Error('the assistant answered in a form this page could not read. Try again')}
sample.json=async(p,o)=>{const r=await sample(p+'\n\nAnswer with the JSON only, no other words.',o);if(r.truncated)throw Error('the answer was cut short. Ask for less at once');return parse(r.text)};

async function send(m){let r;try{r=await call('mail',m)}catch{throw Object.assign(Error('The connection dropped, so this may or may not have been sent. Check Gmail’s Sent folder.'),{code:'unsure'})}
  let o={};try{o=await r.json()}catch{}if(!r.ok)throw Object.assign(Error(o.error||'The email service did not answer.'),{code:o.code||(r.status>=500?'unsure':'failed')});return o}

/* sign-in */
const signIn=async(email,password)=>{const r=await sb.auth.signInWithPassword({email,password});if(r.error)throw Error(/invalid/i.test(r.error.message)?'That email and password do not match.':r.error.message)};
const signOut=async()=>{await sb.auth.signOut({scope:'local'});localStorage.removeItem('job-search-desk');location.replace(location.pathname)};
const password=async p=>{oops(await sb.auth.updateUser({password:p}))};
const session=async()=>(await sb.auth.getSession()).data.session;
return{sb,db,assets,downloads,sample,status,send,signIn,signOut,password,session,parse}})();
