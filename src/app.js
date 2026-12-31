/* Shell: routing, rendering, events, toast, confetti, start-up */
const PAGES=[['today','Today'],['calendar','Calendar'],['health','Health'],['goals','Goals'],['focus','Focus'],['finances','Finances'],['content','Content'],['vision','Vision board','vision'],['balloons','Year in balloons'],['career','Career'],['purchases','Purchases'],['travel','Travel map'],['review','Monthly review'],['insights','Insights'],['preferences','Settings']];
const main=document.getElementById('main'),dlg=document.getElementById('dlg'),side=document.getElementById('side'),tabs=document.getElementById('tabs');

/* morph: update the page in place, so typing, focus and transitions survive every save */
function morph(a,b){
  if(a.nodeType===3){if(a.data!==b.data)a.data=b.data;return}
  const f=document.activeElement===a,tag=a.localName,ov=a.getAttribute('value');
  for(const x of [...a.attributes])if(!b.hasAttribute(x.name)&&x.name!=='open')a.removeAttribute(x.name);
  for(const x of b.attributes)if(a.getAttribute(x.name)!==x.value)a.setAttribute(x.name,x.value);
  if(tag==='input'){if(a.type==='checkbox'||a.type==='radio'){if(!a.closest('form'))a.checked=b.hasAttribute('checked')}else if(!f&&ov!==b.getAttribute('value')&&a.type!=='file')a.value=b.getAttribute('value')||'';return}
  if(tag==='textarea'){if(a.defaultValue!==b.defaultValue){a.defaultValue=b.defaultValue;if(!f)a.value=b.defaultValue}return}
  const keyed={};for(const c of a.children)if(c.dataset.k)keyed[c.dataset.k]=c;
  let cur=a.firstChild;
  for(const n of [...b.childNodes]){const k=n.dataset?.k;let m=null;
    if(k)m=keyed[k];else if(cur&&cur.nodeName===n.nodeName&&!cur.dataset?.k)m=cur;
    if(m&&m.nodeName===n.nodeName){if(m!==cur)a.insertBefore(m,cur);else cur=cur.nextSibling;morph(m,n)}
    else a.insertBefore(n,cur)}
  while(cur){const x=cur.nextSibling;cur.remove();cur=x}
  if(tag==='select'&&!f&&!a.closest('form')){const o=b.querySelector('[selected]');if(o)a.value=o.value}
}
const into=(el,html)=>{const t=document.createElement(el.localName);t.innerHTML=html;for(const x of el.attributes)t.setAttribute(x.name,x.value);morph(el,t)};

let shown='',queued=false,lastDay='';
function render(now){if(now)return draw();if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;draw()})}}
function draw(){if(!isReady||ui.drag)return;const s=S(),b=document.body,ph=phase(),tone=s.mode==='auto'?(ph==='night'?'dark':'light'):s.mode;
  Object.assign(b.dataset,{pal:s.pal,phase:ph,tone,den:s.den,motion:s.motion?'on':'off',page:ui.page});document.documentElement.dataset.size=s.size;
  lastDay=today();paintScene();nav();
  const html=PAGE[ui.page]();
  if(shown!==ui.page){main.innerHTML=html;main.classList.remove('enter');void main.offsetWidth;main.classList.add('enter');clearTimeout(draw.t);draw.t=setTimeout(()=>main.classList.remove('enter'),1100);shown=ui.page}else into(main,html);
  AFTER[ui.page]?.();
  if(ui.modal){const[t,h]=M[ui.modal.t](ui.modal);into(dlg,`<div class="dh"><h2 id="dlgt">${esc(t)}</h2>${ib('close','x','Close')}</div>${h}`)}
  if(ui.pop)setTimeout(()=>{ui.pop=''},480)}
const AFTER={};
function nav(){const c=core();into(side,`<div class="brand"><b>2027</b><span>${esc(c.word)}</span></div>${PAGES.map(([k,n])=>`<a href="#${k}" title="${n}" ${ui.page===k?'aria-current="page"':''}>${ic(k)}<span>${n}</span></a>`).join('')}<p class="sv" id="sv" role="status"></p>`);
  const t=['today','calendar','health','goals'];into(tabs,t.map(k=>`<a href="#${k}" ${ui.page===k?'aria-current="page"':''}>${ic(k)}${PAGES.find(p=>p[0]===k)[1]}</a>`).join('')+`<button type="button" data-a="menu" aria-expanded="${side.classList.contains('open')}" ${t.includes(ui.page)?'':'aria-current="page"'}>${ic('menu')}Menu</button>`);status()}
function saveText(){const n=Object.keys(dirty).length+Object.keys(gone).length+Object.keys(sending).length;
  if(mode==='local')return['w','Saved on this device'];if(saveErr==='quota_exceeded')return['e','Storage full'];if(mode==='lost'||saveErr)return['e','Not synced yet'];if(!synced)return['w','Connecting…'];return n?['w','Saving…']:['','All saved']}
function status(){const e=document.getElementById('sv');if(!e)return;const[c,t]=saveText();e.className='sv '+c;const h=`<span>${t}</span>`;if(e.innerHTML!==h)e.innerHTML=h;e.title=t}

function route(){const h=location.hash.slice(1),p=PAGE[h]?h:'today';side.classList.remove('open');if(p!==ui.page||!shown){ui.page=p;ui.sel=null;ui.breath=0;if(ui.modal)close_();scrollTo(0,0);render(true)}else render()}
addEventListener('hashchange',route);
A.go=p=>{close_();location.hash=p};A.menu=()=>{side.classList.toggle('open');render()};A.close=()=>close_();
function open_(m){ui.modal=m;dlg.innerHTML='';render(true);if(!dlg.open)dlg.showModal();dlg.scrollTop=0;const f=dlg.querySelector('[autofocus]');if(f&&innerWidth>700)f.focus()}
function close_(){ui.modal=null;if(dlg.open)dlg.close();render()}
dlg.addEventListener('close',()=>{if(!dlg.open)ui.modal=null});dlg.addEventListener('mousedown',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close_()}});

document.addEventListener('click',e=>{if(!e.target.closest('#side,#tabs')&&side.classList.contains('open')){side.classList.remove('open');render()}
  const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const[n,...a]=el.dataset.a.split(':');ACT=el;A[n]?.(...a)});
document.addEventListener('keydown',e=>{const el=e.target;if((e.key==='Enter'||e.key===' ')&&el.matches?.('[role=button][data-a]')){e.preventDefault();el.click()}KEY[ui.page]?.(e)});
const KEY={vision:keyVision};
document.addEventListener('input',e=>{const d=e.target.dataset?.in;if(d){const[n,...a]=d.split(':');IN[n]?.(e.target,...a)}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(!f.dataset.f)return;const[n,...a]=f.dataset.f.split(':');FN[n]?.(Object.fromEntries(new FormData(f)),f,...a)});

let ACT=null,toastT;function toast(t,undo){const b=document.getElementById('toast'),host=dlg.open?dlg:document.body;if(b.parentNode!==host)host.append(b);b.textContent='';const s=document.createElement('span');s.textContent=t;b.append(s);if(undo){const u=document.createElement('button');u.textContent='Undo';u.onclick=()=>{undo();b.classList.remove('on')};b.append(u)}else s.style.paddingRight='11px';b.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>b.classList.remove('on'),undo?6500:3000)}
dlg.addEventListener('close',()=>document.body.append(document.getElementById('toast')));

function confetti(){if(!S().conf||!S().motion||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.getElementById('conf'),x=c.getContext('2d'),w=c.width=innerWidth,h=c.height=innerHeight,cs=['#f08d78','#f6c945','#6fc48a','#6fa8ec','#a68ae8','#ea8fbb','#ffffff'];c.style.display='block';
  const P=Array.from({length:170},(_,i)=>({x:Math.random()*w,y:-20-Math.random()*h*.7,v:2.4+Math.random()*3.4,s:6+Math.random()*8,r:Math.random()*6,q:Math.random()*.2-.1,c:cs[i%7],z:Math.random()*6}));const t0=performance.now();
  (function f(t){x.clearRect(0,0,w,h);for(const p of P){p.y+=p.v;p.x+=Math.sin(t/420+p.z)*1.3;p.r+=p.q;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,Math.cos(t/170+p.z));x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);x.restore()}if(t-t0<5600)requestAnimationFrame(f);else c.style.display='none'})(t0)}

/* the clock: new day empties the glass, the scene follows the hour, the time ticks */
let lastMin='';setInterval(()=>{const c=clock();if(c.t!==lastMin){lastMin=c.t;render()}},5000);
addEventListener('resize',()=>render());

function start(d){d=d||{};if(d.ui)Object.assign(ui,d.ui,{modal:null,drag:null,busy:0});
  const h=location.hash.slice(1);ui.page=PAGE[h]?h:PAGE[ui.page]?ui.page:'today';
  if(loadMirror()&&Object.keys(docs).length)isReady=true;loadLocal();seed();render(true);if(d.y)requestAnimationFrame(()=>scrollTo(0,d.y));connect()}
const hot=window.claude?.hot;hot?.snapshot?.(()=>{mirrorNow();flush();const{modal,drag,...u}=ui;return{ui:u,y:scrollY}});
if(hot?.ready)hot.ready(start);else start(hot?.data);
