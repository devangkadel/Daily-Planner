/* Data. One document per day (d-2027-01-31), month (m-2027-01) and item
   (p- plan, t- money, j- jar, c- post, l- library, v- vision board); "core" holds the rest.
   They live in the viewer's private area of the artifact database, mirrored in this browser. */
const DEF={
  name:'User',word:'Success',
  goals:[
    {id:'g1',n:'goal1',e:'🎯',v:0,max:100,u:'%',st:5},
    {id:'g2',n:'goal2',e:'🎯',v:0,max:100,u:'%',st:5},
    {id:'g3',n:'goal3',e:'🎯',v:0,max:100,u:'%',st:5},
    {id:'g4',n:'goal4',e:'🎯',v:0,max:100,u:'%',st:5}],
  habits:[
    {id:'h1',n:'example1',e:'✨',c:'#f08d78'},
    {id:'h2',n:'example2',e:'✨',c:'#a68ae8'},
    {id:'h3',n:'example3',e:'✨',c:'#6fbf83'},
    {id:'h4',n:'example4',e:'✨',c:'#eebb45'},
    {id:'h5',n:'example5',e:'✨',c:'#6fa8ec'}],
  jars:[{id:'main',n:'Savings',g:0}],cats:[],bills:[],gro:[],bh:760
};
const DSET={pal:'blossom',place:'alps',phase:'auto',mode:'auto',week:1,df:'dmy',tf:'24',lang:'en-GB',tz:'auto',cur:'INR',den:'comfy',size:'m',conf:true,motion:true,lights:true,
  water:8,sleep:8,steps:8000,wo:3,rem:{plan:{on:true,t:'08:00'},habit:{on:true,t:'19:00'},water:{on:false,t:'14:00'},week:{on:true,t:'09:00',d:0},month:{on:true,t:'09:00',d:1}}};

const docs={};let dirty={},gone={};const sending={};
let col=null,assetCap=null,dl=null,synced=false,had=false,uid=null,saveErr='',mode='boot',saveT,mirT;
const clone=o=>JSON.parse(JSON.stringify(o)),LS='life-planner-2027';
/* Career, purchases, travel, focus, business log, practice: kept in this browser only, never sent to the database */
const LOCAL=/^[akbewfnqrz]-/,LS2=LS+'-local';let localWarned=false;
function saveLocal(){try{localStorage.setItem(LS2,JSON.stringify(Object.fromEntries(Object.entries(docs).filter(([k])=>LOCAL.test(k)))))}
  catch(e){if(!localWarned){localWarned=true;setTimeout(()=>toast('This browser could not save. Download a backup now.'),0)}}}
function loadLocal(){try{const o=JSON.parse(localStorage.getItem(LS2))||{};for(const k in docs)if(LOCAL.test(k))delete docs[k];Object.assign(docs,o)}catch(e){}}
addEventListener('storage',e=>{if(e.key===LS2){loadLocal();render()}});
const nid=p=>p+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);

function mirror(){clearTimeout(mirT);mirT=setTimeout(mirrorNow,200)}
function mirrorNow(){const d={...dirty},g={...gone};for(const k in sending)if(sending[k]==='gone')g[k]=1;else d[k]={...sending[k],...d[k]};
  try{localStorage.setItem(LS,JSON.stringify({docs:Object.fromEntries(Object.entries(docs).filter(([k])=>!LOCAL.test(k))),dirty:d,gone:g,uid,synced:synced||had}))}catch(e){}}
function loadMirror(){try{const m=JSON.parse(localStorage.getItem(LS));if(m){Object.assign(docs,m.docs);dirty=m.dirty||{};gone=m.gone||{};uid=m.uid;had=!!m.synced;return true}}catch(e){}return false}

/* put merges fields into a document; undefined removes a field. 2 marks an edit made before this device ever read the saved data */
function put(id,patch){const o={...(docs[id]||{}),...patch};docs[id]=clone(o);if(LOCAL.test(id)){saveLocal();return render()}const m=dirty[id]??={};for(const k in patch)m[k]=synced||had?1:2;delete gone[id];touch()}
function drop(id){delete docs[id];if(LOCAL.test(id)){saveLocal();return render()}delete dirty[id];gone[id]=1;touch()}
function touch(){mirror();clearTimeout(saveT);saveT=setTimeout(flush,600);render()}
function dropU(id,msg){const old=clone(docs[id]||{});drop(id);toast(msg||'Deleted',()=>put(id,old))}

function flush(){if(!col||!synced)return;let n=Object.keys(sending).length;
  for(const id of new Set([...Object.keys(gone),...Object.keys(dirty)])){if(n>=4)break;if(sending[id])continue;n++;send(id)}status()}
async function send(id){const g=gone[id],m=dirty[id];delete gone[id];delete dirty[id];sending[id]=g?'gone':m;let wait=0;
  try{if(g)await col.doc(id).delete();else await col.doc(id).set(clone(docs[id]));saveErr=''}
  catch(e){if(g){if(!docs[id])gone[id]=1}else if(docs[id])dirty[id]={...m,...dirty[id]};saveErr=e?.code||'unavailable';wait=saveErr==='unavailable'||saveErr==='resource_exhausted'?4000:20000}
  delete sending[id];mirror();status();
  if(Object.keys(dirty).length||Object.keys(gone).length){clearTimeout(saveT);saveT=setTimeout(flush,wait||30)}}

function onSnap(q){const seen={};
  for(const s of q.docs){const id=s.id;seen[id]=1;if(gone[id]||sending[id]==='gone')continue;
    const m={...sending[id],...dirty[id]},r=clone(s.data()),l=docs[id]||{};
    for(const k in m){if(m[k]===2&&k in r){if(dirty[id])delete dirty[id][k]}else if(k in l)r[k]=l[k];else delete r[k]}
    if(dirty[id]&&!Object.keys(dirty[id]).length)delete dirty[id];docs[id]=r}
  if(!q.metadata.fromCache||q.size>=900){if(!q.metadata.fromCache)for(const id in docs)if(!LOCAL.test(id)&&!seen[id]&&!dirty[id]&&!sending[id])delete docs[id];
    synced=had=true;mode='cloud';mirror();flush()}
  if(synced||q.size)ready();render()}

let isReady=false;function ready(){if(!isReady){isReady=true;render(true)}}
async function connect(){
  const slow=setTimeout(()=>{if(!synced){if(mode==='boot')mode='slow';ready();status()}},10000);
  const use=async n=>{try{return await window.claude?.use?.(n)??null}catch(e){return null}};
  use('assets').then(a=>{assetCap=a;render()});use('downloads').then(d=>{dl=d;render()});
  const [db,user]=await Promise.all([use('db'),use('user')]);const id=user&&await user.id();
  if(!db||!id){clearTimeout(slow);mode='local';ready();return status()}
  if(uid&&uid!==id){for(const k in docs)if(!LOCAL.test(k))delete docs[k];dirty={};gone={};had=false}
  uid=id;col=db.collection('data/users/'+id);
  col.onSnapshot(q=>{clearTimeout(slow);onSnap(q);status()},()=>{clearTimeout(slow);mode='lost';col=null;ready();status()})}
addEventListener('pagehide',()=>{mirrorNow();flush()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){mirrorNow();flush()}else render()});

/* ---------- getters ---------- */
const core=()=>({...DEF,...docs.core}),S=()=>{const s=docs.core?.set||{};return{...DSET,...s,rem:{...DSET.rem,...s.rem}}};
const setS=p=>put('core',{set:{...(docs.core?.set||{}),...p}}),setC=p=>put('core',p);
const day=k=>docs['d-'+k]||{},putDay=(k,p)=>put('d-'+k,p),mon=m=>docs['m-'+m]||{},putMon=(m,p)=>put('m-'+m,p);
const items=p=>Object.keys(docs).filter(k=>k.startsWith(p+'-')).map(k=>({id:k,...docs[k]}));
const upd=(list,id,p)=>list.map(x=>x.id===id?{...x,...p}:x),without=(list,id)=>list.filter(x=>x.id!==id);

/* ---------- dates and money ---------- */
const p2=n=>String(n).padStart(2,'0'),D=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d||1,12)},K=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const plus=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return K(d)},ym=k=>k.slice(0,7),mAdd=(m,n)=>{const d=D(m+'-01');d.setMonth(d.getMonth()+n);return ym(K(d))},mLen=m=>{const[y,x]=m.split('-');return new Date(y,x,0).getDate()};
function clock(){const tz=S().tz,o={hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'};if(tz!=='auto')o.timeZone=tz;
  const p={};for(const x of new Intl.DateTimeFormat('en-GB',o).formatToParts(new Date()))p[x.type]=x.value;return{k:`${p.year}-${p.month}-${p.day}`,h:+p.hour,t:p.hour+':'+p.minute}}
const today=()=>clock().k,anchor=()=>{const t=today();return t<'2027-01-01'?'2027-01-01':t};
const F=(k,o)=>new Intl.DateTimeFormat(S().lang,o).format(D(k)),fD=k=>{if(!k)return'';const[y,m,d]=k.split('-');return{dmy:`${d}/${m}/${y}`,mdy:`${m}/${d}/${y}`,ymd:k}[S().df]},fM=m=>F(m+'-01',{month:'long',year:'numeric'});
const fT=t=>{if(!t)return'';if(S().tf==='24')return t;const[h,m]=t.split(':');return(h%12||12)+':'+m+(h<12?' am':' pm')};
const wkStart=k=>{const d=D(k).getDay();return plus(k,-((d-S().week+7)%7))};
const CL={INR:'en-IN',EUR:'en-IE',USD:'en-US',GBP:'en-GB',AED:'en-AE',SGD:'en-SG',AUD:'en-AU',CAD:'en-CA',JPY:'ja-JP'};
const money=n=>new Intl.NumberFormat(CL[S().cur]||'en-GB',{style:'currency',currency:S().cur,currencyDisplay:'narrowSymbol',maximumFractionDigits:n%1?2:0,minimumFractionDigits:n%1?2:0}).format(n||0);
const cents=n=>Math.round(n*100)/100,sum=(a,f)=>cents(a.reduce((x,y)=>x+(+f(y)||0),0));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https?:\/\//i.test(u||'')?u:'';

/* ---------- derived ---------- */
const hDone=k=>Object.values(day(k).hab||{}).filter(Boolean).length,full=k=>{const d=day(k),n=hDone(k);return n>0&&n>=(d.hn||core().habits.length)};
function streak(f,t=today()){let n=0,k=f(t)?t:plus(t,-1);while(f(k)&&n<999){n++;k=plus(k,-1)}return n}
function best(f,a,b){let m=0,n=0;for(let k=a;k<=b;k=plus(k,1)){n=f(k)?n+1:0;m=Math.max(m,n)}return m}
function points(){let p=0;for(const k in docs)if(k.startsWith('d-')){const d=docs[k];p+=Object.values(d.hab||{}).filter(Boolean).length*10+(d.todos||[]).filter(t=>t.d).length*5+(d.mood?5:0)+(d.jr?.trim()?5:0)}return p}
const level=p=>Math.floor(Math.sqrt(p/60))+1,pct=g=>Math.round(Math.max(0,Math.min(1,g.max?g.v/g.max:0))*100),total=()=>{const g=core().goals;return g.length?Math.round(g.reduce((a,x)=>a+pct(x),0)/g.length):0};
const PH=['sunrise','morning','afternoon','evening','night'];
const autoPhase=()=>{const h=clock().h;return h<5||h>=21?'night':h<8?'sunrise':h<12?'morning':h<17?'afternoon':'evening'},phase=()=>S().phase==='auto'?autoPhase():S().phase;
const EVC=['#7a8cf0','#f08d78','#57b57f','#e9b13d','#a884e6','#ea7fb0'];
function occ(k){const out=[];const dt=D(k);
  for(const p of items('p')){if(k<p.d||(p.until&&k>p.until)||p.ex?.includes(k))continue;const s=D(p.d),r=p.rep;
    if(k===p.d||r==='day'||(r==='week'&&s.getDay()===dt.getDay())||(r==='month'&&s.getDate()===dt.getDate())||(r==='year'&&s.getDate()===dt.getDate()&&s.getMonth()===dt.getMonth()))out.push({id:p.id,t:p.t,time:p.time,end:p.end,c:EVC[p.c||0],a:`plan:${p.id}:${k}`})}
  for(const c of items('c'))if(c.d===k)out.push({id:c.id,t:'Post: '+c.t,c:'#5fb7c4',a:`post:${c.id}`});
  for(const g of core().goals)if(g.due===k)out.push({id:g.id,t:'Goal date: '+g.n,c:'#e79a26',a:`goal:${g.id}`});
  for(const b of core().bills)if(Math.min(b.day,mLen(ym(k)))===dt.getDate())out.push({id:b.id,t:'Bill: '+b.n,c:'#d98a8a',a:`bill:${b.id}`});
  return out.sort((a,b)=>(a.time||'').localeCompare(b.time||''))}
