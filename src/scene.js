/* Five places, each painted for five times of day. c() mixes every colour towards the hour's light. */
const PLACES={alps:'Mountain trail',tulips:'Tulip fields',coast:'Island coast',lavender:'Lavender hills',desert:'Desert canyon'};
const SKY={sunrise:['#c6c3f2','#fbcfd2','#ffe7bf','#fff1bd',1130,330,'#ffcfc4',14],morning:['#b4d3fa','#dbe9fd','#fff0d6','#fff3b0',1080,210,'#ffffff',4],afternoon:['#8cc1f6','#c0e0fb','#edf6ec','#fff6c4',900,130,'#ffffff',0],evening:['#5f4490','#cf6789','#ffb884','#ffe0a0',480,400,'#57367f',48],night:['#0e1850','#22317c','#46569f','#f3f0dc',930,130,'#152058',74]};
const TR=[[575,592],[640,548],[560,508],[700,466],[640,414],[752,372],[706,322],[788,272],[768,220],[812,176]];
function onTrail(p){const L=[];let T=0;for(let i=1;i<TR.length;i++){const l=Math.hypot(TR[i][0]-TR[i-1][0],TR[i][1]-TR[i-1][1]);L.push(l);T+=l}let r=p*T;for(let i=0;i<L.length;i++){if(r<=L[i]){const q=r/L[i];return[TR[i][0]+(TR[i+1][0]-TR[i][0])*q,TR[i][1]+(TR[i+1][1]-TR[i][1])*q]}r-=L[i]}return TR.at(-1)}
function sceneSVG(place,ph,prog=0,uid='s',small){
  const [a,b,d,sun,sx,sy,vc,va]=SKY[ph],night=ph==='night',lit=night||ph==='evening';
  const c=(h,k=1)=>{const f=[1,3,5].map(i=>parseInt(h.substr(i,2),16)),g=[1,3,5].map(i=>parseInt(vc.substr(i,2),16)),t=va/100*k;return'#'+f.map((x,i)=>Math.round(x+(g[i]-x)*t).toString(16).padStart(2,'0')).join('')};
  const P=(d,h,x='')=>`<path d="${d}" fill="${c(h)}" ${x}/>`,win=lit?'#ffd772':c('#eaf4ff');
  const tree=(x,y,s,h1='#5ea58a',h2='#3d7f70')=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-3 0h6v10h-6z','#7a5a48')}${P('M0-78 14-48 8-48 21-22 13-22 27 2H-27L-13-22-21-22-8-48-14-48Z',h1)}${P('M0-78 14-48 8-48 21-22 13-22 27 2H4Z',h2)}</g>`;
  const cloud=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path class="cl" d="M-80 20a22 22 0 0 1 14-41 34 34 0 0 1 62-12 28 28 0 0 1 48 14 20 20 0 0 1 34 39Z" fill="${c('#ffffff',.55)}"/></g>`;
  const ball=(x,y,s,h1,h2)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M0-40c26 0 36 20 36 36 0 22-20 32-26 48h-20c-6-16-26-26-26-48 0-16 10-36 36-36Z',h1)}${P('M0-40c10 0 14 20 14 36 0 22-6 32-8 48H-6c-2-16-8-26-8-48 0-16 4-36 14-36Z',h2)}${P('M-7 52H7v11H-7z','#a4734c')}</g>`;
  let L='',who='';
  if(place==='alps'){
    L=P('M0 540 130 372 215 440 350 300 470 430 560 360 700 480H0Z','#cbc8ea')+P('M900 480 1010 330 1090 410 1230 262 1330 372 1440 310V560H880Z','#cbc8ea')+P('M1230 262 1330 372 1440 310V560H1290L1250 420Z','#b4b4de')+P('M350 300 470 430 560 360 640 500 420 500 372 400Z','#b4b4de')
    +P('M350 300 388 341 362 356 344 340 318 358 311 334Z','#fff8f0')+P('M1230 262 1272 308 1246 330 1226 308 1196 334 1186 304Z','#fff8f0')
    +P('M410 612 590 408 640 446 812 170 930 330 968 306 1190 612Z','#a9a6dc')+P('M812 170 930 330 968 306 1190 612H930L880 470 900 400 838 330 850 260Z','#7f85c6')+P('M590 408 640 446 610 520 640 612H520L570 500Z','#8c90cf')
    +P('M812 170 878 260 850 296 838 262 806 318 782 280 744 316 752 266Z','#fffaf2')+P('M812 170 878 260 850 296 838 262Z','#dcdcf4')+P('M968 306 1010 364 984 378 964 352 940 344Z','#eeeafa')
    +`<path d="M${TR.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${c('#ffffff',.3)}" stroke-width="4.5" stroke-linecap="round" stroke-dasharray=".1 12"/><path d="M812 176v-34" stroke="${c('#5a4a5a')}" stroke-width="3"/>${P('M813 142l28 9-28 10Z','#f0705e')}`
    +[60,150,235,330,420,1010,1075,1180,1250,1340,1410].map((x,i)=>tree(x,606,.8+(i%3)*.14,'#92bdb4','#77a7a4')).join('')
    +P('M0 604Q360 574 760 600T1440 590V720H0Z','#cfe0a9')+P('M0 650Q420 610 840 650T1440 634V720H0Z','#b5d3a0')
    +`<g transform="translate(1010 560)">${P('M0 22h96v48H0z','#b98060')}${P('M52 22h44v48H52z','#9c6850')}${P('M-14 26 48-20 110 26Z','#f5f1fb')}${P('M48-20 110 26H56Z','#d0cde8')}${P('M74-20h13v26H74z','#8c5f4e')}<path d="M14 34h15v15H14zM70 34h15v15H70z" fill="${win}"/>${P('M40 40h15v30H40z','#70463a')}</g>`
    +[[300,650,1.15],[540,668,1],[705,656,1.25],[930,672,1.1],[1210,664,1.3]].map(t=>tree(...t)).join('');
    const[x,y]=onTrail(prog);who=`<g class="who" style="transform:translate(${x}px,${y}px)"><ellipse cx="2" cy="2" rx="17" ry="4" fill="#1b1f4a" opacity=".25"/>${P('M-19-37h13v25h-13z','#f0705e')}${P('M-10-38h20a4 4 0 0 1 4 4v24H-14v-24a4 4 0 0 1 4-4Z','#2f7f86')}<path d="M-6-10V0M7-10V0" stroke="#262a52" stroke-width="7" stroke-linecap="round"/><path d="M12-30 23-20M23-34V2" stroke="#6b4a3a" stroke-width="3" stroke-linecap="round"/><circle cy="-50" r="14" fill="#e9b48c"/><path d="M-15-52a15 15 0 0 1 30 0Z" fill="#f4b740"/><circle cy="-68" r="4" fill="#fff"/><path d="M-5-49h.1M6-49h.1" stroke="#262a52" stroke-width="3.4" stroke-linecap="round"/><path d="M-4-43q4 4 8 0" fill="none" stroke="#262a52" stroke-width="2" stroke-linecap="round"/></g>`
  }else if(place==='tulips'){
    const cs=['#f2788a','#ffd465','#f7a7c4','#f28a55','#b58ae0','#fff0e0'];let rows='';
    for(let i=-13;i<13;i++)rows+=P(`M${820+i*20} 530L${820+(i+.72)*20} 530L${820+(i+.72)*250} 720L${820+i*250} 720Z`,cs[(i+15)%6]);
    L=P('M0 505Q200 480 420 502T900 498 1440 500V540H0Z','#b9cdd0')
    +[0,1,2,3,4,5].map(i=>`<g transform="translate(${380+i*42} ${452-(i%2)*8})">${P(`M0 12 6 12 6 0 28 0 28 12 34 12V80H0Z`,['#c9785f','#e0b06b','#8e6d84','#d99a86','#6f8fa8','#b86a5a'][i])}<path d="M7 22h7v11H7zM20 22h7v11h-7zM7 42h7v11H7zM20 42h7v11h-7z" fill="${win}"/></g>`).join('')
    +[1050,1090,1130,1170,1210,1250,80,120,160].map(x=>P(`M${x} 530v-62q-17-30 0-62 17 32 0 62Z`,'#7fb08c')).join('')
    +P('M0 526H1440V720H0Z','#9cc58c')+rows+P('M0 526H1440V536H0Z','#9fd0e6')
    +`<g>${P('M812 535 826 372H876L890 535Z','#a5674f')}${P('M852 372H876L890 535H858Z','#84503f')}${P('M820 374Q851 322 882 374Z','#5f4a52')}${P('M800 470H902V480H800Z','#f3ead8')}<path d="M843 500h16v35h-16zM845 410h12v16h-12z" fill="${win}"/><g class="sail">${[0,90,180,270].map(r=>`<g transform="rotate(${r+20} 850 352)">${P('M847 352V226H853V352Z','#6a4a40')}${P('M853 232H879V332H853Z','#fff6e6')}<path d="M853 252h26M853 272h26M853 292h26M853 312h26M866 232v100" stroke="${c('#b08a70')}" stroke-width="1.6"/></g>`).join('')}</g><circle cx="850" cy="352" r="7" fill="${c('#4d3a3c')}"/></g>`
  }else if(place==='coast'){
    L=P('M0 452Q110 360 250 380T470 452Z','#a7c7c4')+P('M980 452Q1100 330 1240 350T1440 430V452Z','#a7c7c4')+P('M1160 452Q1260 380 1440 390V452Z','#84b0ac')
    +P('M0 450H1440V720H0Z','#6fc7d6')+P('M0 500Q360 486 720 502T1440 494V720H0Z','#57b4cb')+P('M0 560Q360 540 760 566T1440 552V720H0Z','#8fdada')
    +[[640,520,1.1,'#f0705e'],[800,484,.75,'#f4b740'],[1000,540,1.25,'#5a86d8']].map(([x,y,s,h])=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-34 0H34L24 16H-24Z','#fff8f0')}${P('M-3-66V-4H-32Q-14-34-3-66Z','#fff8f0')}${P('M3-76V-4H36Q26-44 3-76Z',h)}<path d="M0-78V2" stroke="${c('#6b4a3a')}" stroke-width="3"/></g>`).join('')
    +P('M0 640Q300 580 700 622T1440 600V720H0Z','#f7e3b8')+P('M0 676Q420 640 860 672T1440 650V720H0Z','#ecd09c')
    +`<g transform="translate(560 640)"><path d="M0 0 14-78" stroke="${c('#8a6a50')}" stroke-width="5"/>${P('M-46-62Q-20-112 34-98 66-88 74-42Z','#f0705e')}${P('M-18-56Q-2-104 20-102 40-92 46-48Z','#fff8f0')}</g>`
    +`<g transform="translate(1180 660)"><path d="M0 0Q-14-90 16-170" stroke="${c('#9a7555')}" stroke-width="13" fill="none" stroke-linecap="round"/>${[[-88,-150],[-60,-218],[24,-246],[96,-212],[108,-146]].map(([x,y])=>P(`M16-170Q${(16+x)/2} ${y-26} ${x} ${y+14} ${(16+x)/2+4} ${y+18} 16-170Z`,'#4f9f78')).join('')}</g>`
  }else if(place==='lavender'){
    let rows='';for(let i=-11;i<12;i++)rows+=P(`M${800+i*26} 566Q${800+i*90} 620 ${800+i*170} 720H${800+(i+.6)*170}Q${800+(i+.6)*90} 620 ${800+(i+.6)*26} 566Z`,i%2?'#8d72cf':'#a489dd');
    L=P('M0 480Q200 380 460 452T900 420 1440 440V560H0Z','#c3bfe6')+P('M0 530Q300 440 640 510T1440 480V600H0Z','#a7b7cf')
    +P('M0 566Q400 520 800 560T1440 540V720H0Z','#b79fe6')+rows
    +[[250,560],[290,566],[330,558],[1090,556],[1126,560]].map(([x,y])=>P(`M${x} ${y}q-18-70 0-130 18 60 0 130Z`,'#5d8f78')).join('')
    +`<g transform="translate(960 500)">${P('M0 0h110v56H0z','#f0cfa4')}${P('M66-22h44v78H66z','#dcb384')}${P('M-8 2 30-20H74V2Z','#c9785f')}${P('M58-20 88-44 118-20Z','#b5654f')}<path d="M16 16h14v16H16zM80 0h14v18H80zM42 26h14v30H42z" fill="${win}"/></g>`
    +ball(1000,250,1.05,'#f0705e','#ffd98a')+ball(1190,330,.62,'#5a86d8','#cfe4ff')+ball(470,330,.7,'#e889b0','#fff0e0')
  }else{
    L=P('M0 470 90 470 110 380 300 380 322 440 470 440 490 500H0Z','#e2ad97')+P('M1000 500 1020 400 1080 400 1096 340 1300 340 1322 420 1440 420V560H1000Z','#dea48d')
    +P('M500 560 560 420 600 412 616 300 760 292 784 400 850 408 930 560Z','#d58668')+P('M700 294 760 292 784 400 850 408 930 560H770L740 430Z','#b5664f')+P('M592 340 611 334 768 330 771 344 590 354ZM554 440 790 424 852 424 858 440 548 456Z','#e8a586')
    +P('M0 560Q240 500 560 556T1100 540 1440 556V720H0Z','#f0c08e')+P('M0 620Q340 540 720 624T1440 600V720H0Z','#e5a873')+P('M340 596Q540 566 720 624 560 640 420 720H0V640Q200 560 340 596Z','#d5925f')
    +[[1010,640,1.2],[330,650,.9],[1220,620,.8]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c('#5f9a74')}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"><path d="M0 0V-96M0-34H-30V-64M0-50H28V-82"/></g>`).join('')
    +`<g transform="translate(860 640)">${P('M-60 0 0-66 60 0Z','#f7ead6')}${P('M0-66 60 0H14Z','#dcc6ac')}<path d="M-12 0 0-34 12 0Z" fill="${win}"/></g>`
  }
  if(place!=='alps'&&!small)who=`<g class="who" style="transform:translate(${place==='tulips'?660:720}px,${440-prog*250}px)">${ball(0,0,1.25,'#5a6fd8','#ffd465')}</g>`;
  const st=night?Array.from({length:70},(_,i)=>`<circle cx="${(i*197.3)%1440}" cy="${(i*83.7)%400}" r="${.8+(i%4)*.55}" fill="#fff" opacity="${.45+(i%5)*.11}"/>`).join(''):'';
  return`<svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="${uid}g" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset=".78" stop-color="${d}"/></linearGradient><radialGradient id="${uid}r"><stop stop-color="${sun}" stop-opacity=".85"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs><rect x="-1440" width="4320" height="720" fill="url(#${uid}g)"/>${st}<g class="sun" style="transform:translate(${sx}px,${sy}px)"><circle r="${night?120:210}" fill="url(#${uid}r)" opacity=".75"/><circle r="${night?34:48}" fill="${sun}"/>${night?`<circle cx="14" cy="-9" r="29" fill="${a}"/>`:''}</g>${cloud(905,95,.8,.6)}${cloud(1240,150,1.35,.55)}${cloud(560,300,.6,.45)}${night?'':`<path d="M1000 250q8-9 16 0 8-9 16 0M1046 228q7-8 14 0 7-8 14 0M966 226q6-7 12 0 6-7 12 0" fill="none" stroke="${c('#6d7199')}" stroke-width="3" stroke-linecap="round"/>`}${small?L:`<g id="${uid}l">${L}</g><use href="#${uid}l" transform="scale(-1 1)"/><use href="#${uid}l" transform="translate(2880 0) scale(-1 1)"/>`}${who}</svg>`}
let sceneKey='';
/* On wide screens a full-width picture would push the summit above the top edge. Show the band from
   sky to trail instead, and mirror the land outwards so the sides stay filled. */
function fitScene(el){const svg=el.firstElementChild;if(!svg)return;const wide=ui.page==='today'&&el.clientWidth/el.clientHeight>2;
  svg.setAttribute('viewBox',wide?'0 80 1440 640':'0 0 1440 720');
  svg.setAttribute('preserveAspectRatio',wide&&el.clientWidth/el.clientHeight>1440/640?'xMidYMid meet':'xMidYMax slice')}
function paintScene(){const s=S(),c=core(),n=c.habits.length,done=c.habits.filter(h=>day(today()).hab?.[h.id]).length,pr=n?done/n:0,k=[s.place,phase()].join(),el=document.getElementById('scene');
  const html=sceneSVG(s.place,phase(),pr);if(k!==sceneKey||!el.firstChild){el.innerHTML=html;sceneKey=k}
  else if(el.dataset.p!==String(pr)){const t=document.createElement('div');t.innerHTML=html;const a=el.querySelector('.who'),b=t.querySelector('.who');if(a&&b)a.style.transform=b.style.transform}
  el.dataset.p=pr;fitScene(el)}
