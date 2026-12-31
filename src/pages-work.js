/* Career (job applications, documents) and Purchase planner. Saved in this browser only. */
const byId=id=>docs[id]||{};
const kv=(l,v)=>`<div class="stat"><span class="sm">${l}</span><span class="num">${v}</span></div>`;
const daysTo=k=>Math.round((D(k)-D(today()))/864e5);
const delBtn=(id,l)=>ib('rm:'+id,'trash',l);
A.rm=id=>{if(ui.modal)close_();dropU(id,'Deleted')};
const field=(l,name,v,type='text',x='')=>`<label class="f">${l}<input type="${type}" name="${name}" id="x-${name}" value="${esc(v)}" autocomplete="off" ${x}></label>`;
const area=(l,name,v)=>`<label class="f">${l}<textarea name="${name}" id="x-${name}" rows="3">${esc(v)}</textarea></label>`;
const actions=(id,save='Save')=>`<div class="row"><button class="btn pri">${save}</button>${id?btn('rm:'+id,'Delete','bad'):''}</div>`;
const GOAL_PAGE={g1:['career','Open job tracker'],g2:['purchases','Open purchase planner'],g3:['purchases','Open purchase planner'],g4:['travel','Open travel map']};
const goalLink=id=>GOAL_PAGE[id]?`<button type="button" class="link" style="align-self:flex-start" data-a="go:${GOAL_PAGE[id][0]}">${GOAL_PAGE[id][1]}</button>`:'';

/* ---------- career ---------- */
const STG=['Saved','Applied','Interview','Offer','Rejected'],DST=['To get','In progress','Ready'];
const dueState=a=>{if(!a.fu||a.st>=3)return'';const n=daysTo(a.fu);return n<0?'late':n===0?'due':''};
A.appNew=()=>open_({t:'app'});A.app=id=>open_({t:'app',id});
M.app=({id})=>{const a=id?byId(id):{st:0};return[id?'Edit application':'New application',`<form data-f="app:${id||''}">${field('Company','co',a.co,'text','required maxlength="100" autofocus')}${field('Role','role',a.role,'text','maxlength="120"')}${field('Link','link',a.link,'url','placeholder="https://"')}<label class="f">Stage<select name="st">${opts(STG.map((s,i)=>[i,s]),a.st||0)}</select></label><div class="two">${field('Date applied','d',a.d,'date')}${field('Follow-up date','fu',a.fu,'date')}</div>${area('Notes','n',a.n)}${actions(id)}</form>`]};
FN.app=(o,f,id)=>{if(!o.co.trim())return;put(id||nid('a'),{...o,co:o.co.trim(),st:+o.st});close_();toast('Application saved')};
IN.astage=(el,id)=>{const st=+el.value;put(id,{st,...(st===1&&!byId(id).d?{d:today()}:{})})};
A.docNew=()=>open_({t:'doc'});A.doc=id=>open_({t:'doc',id});
M.doc=({id})=>{const k=id?byId(id):{};return[id?'Edit document':'New document',`<form data-f="doc:${id||''}">${field('Document','n',k.n,'text','required maxlength="120" autofocus')}<label class="f">Status<select name="st">${opts(DST.map(x=>[x,x]),k.st||DST[0])}</select></label>${field('Expiry date (optional)','ex',k.ex,'date')}${area('Notes','note',k.note)}${actions(id)}</form>`]};
FN.doc=(o,f,id)=>{if(!o.n.trim())return;put(id||nid('k'),{...o,n:o.n.trim()});close_()};
PAGE.career=()=>{const apps=items('a').sort((a,b)=>(a.fu||'9999').localeCompare(b.fu||'9999')),due=apps.filter(dueState),ds=items('k').sort((a,b)=>(a.ex||'9999').localeCompare(b.ex||'9999')),g=core().goals.find(x=>x.id==='g1');
  const appCard=a=>{const s=dueState(a),u=safeUrl(a.link);return`<div class="pc ${s?'late':''}" data-k="${a.id}"><button type="button" class="t" data-a="app:${a.id}">${esc(a.co)}${a.role?`<br><span class="mut sm">${esc(a.role)}</span>`:''}</button>${a.d?`<span class="sm mut">Applied ${fD(a.d)}</span>`:''}${a.fu&&a.st<3?`<span class="sm ${s?'warn':'mut'}">${s==='late'?'Overdue':s==='due'?'Due today':'Follow up'}: ${fD(a.fu)}</span>`:''}${a.n?`<span class="sm clip">${esc(a.n)}</span>`:''}${u?`<a class="link" href="${esc(u)}" target="_blank" rel="noopener">Open link</a>`:''}<select id="st-${a.id}" data-in="astage:${a.id}" aria-label="Stage for ${esc(a.co)}">${opts(STG.map((x,i)=>[i,x]),a.st)}</select></div>`};
  return top_('Career',btn('appNew',ic('plus')+'Add application','pri'))+`<div class="grid">
  ${g?card('','Job goal','',`<div class="row no"><span class="emo">${esc(g.e)}</span><span class="grow"><b>${esc(g.n)}</b></span><span class="num mid">${pct(g)}%</span></div>${bar(pct(g))}<button type="button" class="link" style="align-self:flex-start" data-a="go:goals">Update progress on Goals</button>`,'jg'):''}
  ${due.length?card('','Follow-ups to do',`${due.length}`,`<ul class="list">${due.map(a=>`<li class="li late" data-k="${a.id}"><button type="button" class="t" data-a="app:${a.id}">${esc(a.co)}${a.role?' · '+esc(a.role):''}<br><span class="sm warn">${dueState(a)==='late'?'Overdue since':'Due today,'} ${fD(a.fu)}</span></button></li>`).join('')}</ul>`,'due'):''}
  ${card('','Applications',`${apps.length} total`,apps.length?`<div class="stages">${STG.map((s,i)=>{const l=apps.filter(a=>a.st===i);return`<div class="colm" data-k="c${i}"><h3>${s} <span class="mut sm">${l.length}</span></h3>${l.map(appCard).join('')}</div>`}).join('')}</div>`:'<p class="empty">No applications yet. Add the first job you are interested in.</p>','apps')}
  ${card('','Document checklist',ds.length?`${ds.filter(x=>x.st==='Ready').length} of ${ds.length} ready`:'',`${ds.length?`<ul class="list">${ds.map(k=>{const n=k.ex?daysTo(k.ex):null,w=n!==null&&n<=180;return`<li class="li ${w?'late':''}" data-k="${k.id}"><button type="button" class="t" data-a="doc:${k.id}">${esc(k.n)}<br><span class="sm ${w?'warn':'mut'}">${k.ex?(n<0?'Expired ':'Expires ')+fD(k.ex):'No expiry date'}</span></button><span class="tag" style="--c:${k.st==='Ready'?'#57b57f':k.st==='In progress'?'#e9b13d':'#8a93d8'}">${esc(k.st)}</span>${delBtn(k.id,'Delete document')}</li>`}).join('')}</ul>`:'<p class="empty">Add each document you need to collect.</p>'}<div class="row">${btn('docNew',ic('plus')+'Add document')}</div>`,'docs')}</div>`};

/* ---------- purchases ---------- */
/* Runs once per browser (and after a reset): clears earlier Career and Purchases entries and adds one example of each Career record. */
function seed(){if(docs['z-cfg']?.v===2)return;for(const p of['a','k','b','e'])for(const x of items(p))drop(x.id);
  put('a-example',{co:'Example company',role:'Example role',st:0,n:'Example note'});put('k-example',{n:'Example document',st:'To get'});put('z-cfg',{v:2})}
const buys=()=>items('b').sort((a,b)=>(a.o??99)-(b.o??99)),paid=id=>items('e').filter(x=>x.b===id).sort((a,b)=>b.d.localeCompare(a.d));
function plan_(b){const saved=sum(paid(b.id),x=>x.a),left=cents(Math.max(0,(b.price||0)-saved)),p=b.price?saved/b.price*100:0;let per=0,months=0,late=false;
  if(b.price&&left&&b.by){late=b.by<today();const t=D(today()),g=D(b.by);months=Math.max(1,(g.getFullYear()-t.getFullYear())*12+g.getMonth()-t.getMonth());per=late?0:Math.ceil(left/months)}
  return{saved,left,p,per,months,late}}
A.buyNew=()=>open_({t:'buy'});A.buy=id=>open_({t:'buy',id});
M.buy=({id})=>{const b=id?byId(id):{e:'🎯'};return[id?'Edit item':'New item',`<form data-f="buy:${id||''}">${field('Name','n',b.n,'text','required maxlength="80" autofocus')}${field('Emoji','e',b.e,'text','maxlength="8"')}${field('Target price ('+S().cur+')','price',b.price,'number','min="0" step="any" inputmode="decimal"')}${field('Target date','by',b.by,'date')}${actions(id)}</form>`]};
FN.buy=(o,f,id)=>{if(!o.n.trim())return;put(id||nid('b'),{n:o.n.trim(),e:o.e,price:Math.max(0,+o.price||0),by:o.by,...(id?{}:{o:Date.now()})});close_()};
FN.pay=(o,f,b)=>{const a=cents(+o.a);if(!a||!o.d)return toast('Enter an amount and a date');f.reset();put(nid('e'),{b,a,d:o.d,note:o.note.trim()})};
A.payEdit=id=>open_({t:'pay',id});
M.pay=({id})=>{const e=byId(id);return['Edit amount',`<form data-f="payEdit:${id}">${field('Amount','a',e.a,'number','step="any" required')}${field('Date','d',e.d,'date','required')}${field('Note','note',e.note,'text','maxlength="80"')}${actions(id)}</form>`]};
FN.payEdit=(o,f,id)=>{const a=cents(+o.a);if(!a||!o.d)return;put(id,{a,d:o.d,note:o.note.trim()});close_()};
A.buyDel=id=>{const b=byId(id),old=paid(id).map(({id,...x})=>[id,x]);close_();const copy={...b};drop(id);old.forEach(([k])=>drop(k));toast('Item deleted',()=>{put(id,copy);old.forEach(([k,x])=>put(k,x))})};
PAGE.purchases=()=>{const l=buys(),P=l.map(b=>[b,plan_(b)]),tp=sum(l,b=>b.price),ts=sum(P,x=>x[1].saved),tm=sum(P,x=>x[1].per);
  return top_('Purchases',btn('buyNew',ic('plus')+'Add item','pri'))+`<div class="grid"><section class="card" data-k="sum"><div class="four">${kv('Total target',money(tp))}${kv('Saved so far',money(ts))}${kv('Needed each month',money(tm))}</div></section>
  ${P.map(([b,q])=>{const h=paid(b.id);return`<section class="card s6" data-k="${b.id}"><div class="row no"><span class="emo">${esc(b.e)}</span><h2 class="grow" style="overflow-wrap:anywhere">${esc(b.n)}</h2>${ib('buy:'+b.id,'edit','Edit item')}${ib('buyDel:'+b.id,'trash','Delete item')}</div>
  <div class="row"><span class="num mid">${money(q.saved)}</span><span class="mut">${b.price?'of '+money(b.price):'no target price yet'}</span></div>${bar(q.p,'#6fbf83')}
  <p class="${q.late?'warn':'mut'} sm">${!b.price?'Add a target price and date to see the monthly amount.':!q.left?'Target reached.':!b.by?`${money(q.left)} to go. Add a target date to see the monthly amount.`:q.late?`The target date ${fD(b.by)} has passed, with ${money(q.left)} to go.`:`Save <b>${money(q.per)}</b> a month for ${q.months} ${q.months===1?'month':'months'}, until ${fD(b.by)}.`}</p>
  <form data-f="pay:${b.id}" class="payf"><input type="number" step="any" name="a" id="pa-${b.id}" placeholder="Amount" aria-label="Amount saved" inputmode="decimal"><input type="date" name="d" id="pd-${b.id}" value="${today()}" aria-label="Date"><input name="note" id="pn-${b.id}" placeholder="Note" aria-label="Note" maxlength="80" autocomplete="off"><button class="btn pri">Record</button></form>
  ${h.length?`<details data-k="h${b.id}"><summary>History (${h.length})</summary><ul class="list">${h.map(e=>`<li class="li" data-k="${e.id}"><button type="button" class="t" data-a="payEdit:${e.id}">${money(e.a)} <span class="mut sm">${fD(e.d)}${e.note?' · '+esc(e.note):''}</span></button>${delBtn(e.id,'Delete amount')}</li>`).join('')}</ul></details>`:''}</section>`}).join('')}${l.length?'':'<section class="card" data-k="none"><p class="empty">No items yet. Tap Add item to start.</p></section>'}</div>`};
