/* Month report as a PDF. Pages are drawn on a canvas, so ₹, emoji and any language print as typed. */
IN.rep=el=>{ui.rep=el.value;render()};
const repMonth=()=>ui.rep||ym(anchor());
function reportCard(){const list=[...new Set([...Array.from({length:12},(_,i)=>'2027-'+p2(i+1)),...Object.keys(docs).filter(k=>/^[dm]-\d{4}-\d\d/.test(k)).map(k=>k.slice(2,9)),repMonth()])].sort();
  return card('','Monthly report','PDF',`<label class="set"><span>Month</span><select id="s-rep" data-in="rep">${opts(list.map(m=>[m,fM(m)]),repMonth())}</select></label><div class="row">${btn('report',ui.busy?'Preparing…':'Download PDF report','pri',dl&&!ui.busy?'':'disabled')}</div><p class="mut sm">${dl?'Habits, goals, moods, health, money, plans, reflections and a day by day record for the month.':'Downloads are available when you open the published planner signed in to Claude.'}</p>`,'report')}

function pdfDoc(title){
  const W=1240,H=1754,X=90,CW=W-2*X,END=H-110,pages=[];let c,x,y;
  const font=(s,w=500,f='Manrope')=>`${w} ${s}px ${f}, system-ui, sans-serif`;
  const newPage=()=>{if(c)finish();c=document.createElement('canvas');c.width=W;c.height=H;x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.textBaseline='top';y=90};
  const finish=()=>{x.font=font(18);x.fillStyle='#777b96';x.fillText(title,X,H-70);x.textAlign='right';x.fillText('Page '+(pages.length+1),W-X,H-70);x.textAlign='left';
    const b=atob(c.toDataURL('image/jpeg',.9).split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);pages.push(u);c.width=c.height=0;c=null};
  const room=h=>{if(y+h>END){newPage();return true}return false};
  const wrap=(t,w)=>{const out=[];for(const line of String(t??'').split('\n')){let cur='';for(const word of line.split(' ')){const tryL=cur?cur+' '+word:word;if(x.measureText(tryL).width<=w){cur=tryL;continue}if(cur)out.push(cur);cur='';for(const ch of word){if(x.measureText(cur+ch).width>w&&cur){out.push(cur);cur=''}cur+=ch}}out.push(cur)}return out};
  newPage();
  return{
    title(t,sub){x.fillStyle='#242848';x.font=font(52,500,'Fraunces');for(const l of wrap(t,CW)){x.fillText(l,X,y);y+=64}x.font=font(24);x.fillStyle='#50557a';x.fillText(sub,X,y+4);y+=52},
    heading(t){room(150);y+=24;x.font=font(32,500,'Fraunces');x.fillStyle='#2a2f5e';x.fillText(t,X,y);y+=48;x.fillStyle='#d7d5ec';x.fillRect(X,y,CW,2);y+=14},
    text(t,opt={}){const set=()=>{x.font=font(opt.size||22,opt.bold?700:500);x.fillStyle=opt.mut?'#6a6e8c':'#242848'};set();for(const l of wrap(t,CW)){if(room(32))set();x.fillText(l,X,y);y+=32}y+=6},
    table(head,widths,rows){const ws=widths.map(f=>f*CW),row=(cells,isHead,shade)=>{x.font=font(19,isHead?800:500);const ls=cells.map((v,i)=>wrap(v,ws[i]-16));let at=0,n=Math.max(...ls.map(l=>l.length));
          while(at<n){const fit=Math.max(1,Math.min(n-at,Math.floor((END-y-14)/27))),h=fit*27+14;if(y+h>END){newPage();if(!isHead)row(head,true);x.font=font(19,isHead?800:500);continue}
            if(isHead||shade){x.fillStyle=isHead?'#e9e7f8':'#f7f6fc';x.fillRect(X,y,CW,h)}x.font=font(19,isHead?800:500);x.fillStyle='#242848';let cx=X;ls.forEach((l,i)=>{l.slice(at,at+fit).forEach((s,j)=>x.fillText(s,cx+8,y+9+j*27));cx+=ws[i]});y+=h;at+=fit}};
      room(120);row(head,true);rows.forEach((r,i)=>row(r,false,i%2));y+=10},
    blob(){finish();const enc=new TextEncoder(),parts=[],off=[];let len=0;const add=d=>{const u=typeof d==='string'?enc.encode(d):d;parts.push(u);len+=u.length},obj=(n,body,stream)=>{off[n]=len;add(`${n} 0 obj\n${body}\n`);if(stream){add('stream\n');add(stream);add('\nendstream\n')}add('endobj\n')};
      add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>3+i*3+' 0 R').join(' ')}] >>`);
      pages.forEach((img,i)=>{const n=3+i*3,draw='q 595 0 0 842 0 0 cm /I Do Q';obj(n,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /I ${n+2} 0 R >> >> /Contents ${n+1} 0 R >>`);obj(n+1,`<< /Length ${draw.length} >>`,draw);obj(n+2,`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>`,img)});
      const size=3+pages.length*3,at=len;add(`xref\n0 ${size}\n0000000000 65535 f \n`);for(let n=1;n<size;n++)add(String(off[n]).padStart(10,'0')+' 00000 n \n');add(`trailer\n<< /Size ${size} /Root 1 0 R >>\nstartxref\n${at}\n%%EOF`);
      return new Blob(parts,{type:'application/pdf'})}
  }}

function buildReport(m){
  const c=core(),r=mon(m),f=facts(m),n=mAdd(m,1),P=pdfDoc(`2027 life planner · ${fM(m)}`),days=f.ks,hs=c.habits,past=m<ym(today())?days.length:m===ym(today())?+today().slice(8):0;
  const list=(a,empty)=>a.length?a.forEach(t=>P.text('•  '+t)):P.text(empty,{mut:true});
  P.title(`${fM(m)} report`,[c.name,c.word&&`Word for 2027: ${c.word}`,`Made on ${fD(today())}`].filter(Boolean).join('  ·  '));
  P.heading('The month in numbers');
  P.table(['Measure','Result'],[.5,.5],[['Full habit days',f.full],['To-dos done',f.todo],['Best habit streak',f.streak+' days'],['Workouts',f.wo],['Average sleep',f.sleep?f.sleep.toFixed(1)+' h':'Not logged'],['Average water',f.water?f.water.toFixed(1)+' glasses':'Not logged'],['Journal entries',f.jr],['Month rating',r.rate?r.rate+' of 5':'Not rated']]);
  P.heading('Habits');P.table(['Habit','Days done','Rate'],[.66,.18,.16],hs.map(h=>{const k=days.filter(d=>day(d).hab?.[h.id]).length,of=past||days.length;return[h.e+' '+h.n,`${k} of ${of}`,Math.round(k/of*100)+'%']}));
  P.heading('Goals');P.table(['Goal','Progress at month end','Change'],[.62,.22,.16],c.goals.map(g=>{const now=gAt(g,m),d=now-gAt(g,mAdd(m,-1));return[g.e+' '+g.n,now+'%',(d>0?'+':'')+d]}));
  if(f.steps.length){P.text('Goal steps finished',{bold:true});list(f.steps.map(s=>s.t))}
  P.heading('Achievements');list((r.ach||[]).map(a=>a.t),'None added.');
  P.heading('Mood');P.table(MOODS.map(q=>q[0]),[.2,.2,.2,.2,.2],[f.mood]);
  P.heading('Reflection');for(const[k,q]of[...QS,['notes','Detailed notes']]){P.text(q,{bold:true});P.text(r[k]||'Nothing written.',{mut:!r[k]})}
  P.heading('Priorities');P.text(fM(m),{bold:true});list((r.pri||[]).map(p=>(p.d?'Done: ':'Open: ')+p.t),'None set.');P.text(fM(n)+(mon(n).word?` · Focus: ${mon(n).word}`:''),{bold:true});list((mon(n).pri||[]).map(p=>p.t),'None set.');
  const t=tx(m).sort((a,b)=>a.d.localeCompare(b.d)),inn=sum(t.filter(q=>q.y==='in'),q=>q.a),out=sum(t.filter(q=>q.y==='out'),q=>q.a),cat=id=>c.cats.find(q=>q.id===id)?.n||'';
  P.heading('Money');P.table(['In','Out','Left','Saved to jars','No-spend days'],[.2,.2,.2,.22,.18],[[money(inn),money(out),money(cents(inn-out)),money(f.saved),Object.keys(r.nos||{}).length]]);
  if(c.cats.length)P.table(['Category','Spent','Monthly limit'],[.5,.25,.25],c.cats.map(q=>[q.n,money(sum(t.filter(e=>e.y==='out'&&e.c===q.id),e=>e.a)),q.l?money(q.l):'No limit']));
  if(t.length)P.table(['Date','Description','Category','Amount'],[.16,.46,.2,.18],t.map(q=>[fD(q.d),q.n||'Spending',cat(q.c),(q.y==='in'?'+':'−')+money(q.a)]));
  const jt=items('j').filter(q=>ym(q.d)===m);if(jt.length)P.table(['Date','Savings jar','Amount'],[.2,.55,.25],jt.map(q=>[fD(q.d),c.jars.find(j=>j.id===q.j)?.n||'Jar',(q.a<0?'−':'+')+money(Math.abs(q.a))]));
  P.heading('Plans');const pl=days.flatMap(d=>occ(d).map(e=>[fD(d),e.time?fT(e.time)+(e.end?'–'+fT(e.end):''):'All day',e.t]));pl.length?P.table(['Date','Time','Plan'],[.18,.2,.62],pl):P.text('No plans.',{mut:true});
  P.heading('Content and learning');list([...items('c').filter(q=>q.st===3&&q.done&&ym(q.done)===m).map(q=>`Published: ${q.t} (${q.pf})`),...items('l').filter(q=>q.st===2&&q.done&&ym(q.done)===m).map(q=>`Finished: ${q.t} (${q.ty})`)],'Nothing published or finished.');
  extraReport(P,m);
  P.heading('Day by day');
  let any=false;for(const k of days){const d=day(k),lines=[];
    const got=hs.filter(h=>d.hab?.[h.id]).map(h=>h.n);if(got.length)lines.push('Habits: '+got.join(', '));
    const health=[d.water!=null&&d.water+' glasses',d.sleep!=null&&d.sleep+' h sleep',d.steps&&d.steps+' steps',d.en&&'energy '+['drained','tired','steady','good','full'][d.en-1],d.kg&&d.kg+' kg'].filter(Boolean);if(health.length)lines.push('Health: '+health.join(', '));
    if(d.wo?.length)lines.push('Workouts: '+d.wo.map(w=>`${w.k} ${w.m} min`).join(', '));
    const meals=[['b','Breakfast'],['l','Lunch'],['d','Dinner'],['s','Snack']].filter(q=>d['me_'+q[0]]).map(q=>q[1]+': '+d['me_'+q[0]]);if(meals.length)lines.push(meals.join('; '));
    if(d.todos?.length)lines.push('To-dos: '+d.todos.map(q=>(q.d?'✓ ':'○ ')+q.t).join(';  '));
    if(d.hl)lines.push('Note: '+d.hl);if(d.jr?.trim())lines.push('Journal: '+d.jr.trim());
    if(!lines.length&&!d.mood)continue;any=true;P.text(F(k,{weekday:'long',day:'numeric',month:'long'})+(d.mood?' · '+MOODS[d.mood-1][0]:''),{bold:true});lines.forEach(q=>P.text(q,{size:20}))}
  if(!any)P.text('Nothing logged on any day yet.',{mut:true});
  return P.blob()}

A.report=async()=>{if(!dl||ui.busy)return;const m=repMonth();ui.busy=1;render();
  try{await Promise.race([Promise.all(['500 20px Manrope','800 20px Manrope','500 30px Fraunces'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,3000))]).catch(()=>{});
    await new Promise(r=>setTimeout(r,30));const blob=buildReport(m);await save_(`planner-report-${m}.pdf`,blob)}
  catch(e){toast('The report could not be made')}
  ui.busy=0;render()};
