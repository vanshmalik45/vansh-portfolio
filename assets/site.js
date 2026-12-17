/* Shared behaviour for every page: chrome, motion, star fields, and the story panel. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const page=document.body.dataset.page||'home';
const by=Object.fromEntries(S.map(s=>[s.id,s]));
const wby=Object.fromEntries(W.map(w=>[w.id,w]));
const cby=Object.fromEntries(C.map(c=>[c.id,c]));
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
window.VM={by,wby,cby,$,$$,RM,esc,lastScroll:0};
/* one rAF per frame for every scroll-driven effect */
const SF=[];let sq=false;const runS=()=>{sq=false;SF.forEach(f=>f())};const reqS=()=>{if(!sq){sq=true;requestAnimationFrame(runS)}};
addEventListener('scroll',()=>{window.VM.lastScroll=performance.now();reqS()},{passive:true});addEventListener('resize',reqS);window.VM.onScroll=f=>{SF.push(f);reqS()};

/* ---------- chrome: nav, menu, curtain, cursor, progress ---------- */
const NAV=[['index.html','Home','home'],['story.html','Story','story',T.length],['wins.html','Wins','wins',W.length],['certificates.html','Certificates','certs',C.length]];
document.body.insertAdjacentHTML('afterbegin',`
<div class="loader" aria-hidden="true"><div class="ln mono"><span>Vansh Malik</span><span>Portfolio · ${new Date().getFullYear()}</span></div><div><div class="big"><span id="ldn">00</span><em class="mono" style="font-size:13px;color:var(--mute)">Founder · Marketer · Engineer</em></div><div class="bar"><i id="ldb"></i></div></div></div>
<div class="curtain" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
<div class="prog" id="prog"></div>
<div class="cur" aria-hidden="true"><span>VIEW</span></div><div class="cur-dot" aria-hidden="true"></div>
<header class="nav" id="nav">
 <a class="brand" href="index.html" aria-label="Vansh Malik, home"><span class="m"><img src="img/avatar.jpg" alt=""></span><span class="n">Vansh Malik<small>New Delhi · DTU</small></span></a>
 <nav class="links" aria-label="Pages">${NAV.map(([h,t,k,n])=>`<a href="${h}" class="${k===page?'on':''}"${k===page?' aria-current="page"':''}>${t}${n?`<sup>${n}</sup>`:''}</a>`).join('')}</nav>
 <a class="cta-s" href="index.html#contact"><i></i>Available for work</a>
 <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
</header>
<div class="mmenu" id="mmenu">${NAV.map(([h,t,k,n],i)=>`<a href="${h}"><small>0${i+1}</small>${t}</a>`).join('')}<a href="index.html#contact"><small>05</small>Contact</a><div class="foot">vansh88a@gmail.com · New Delhi</div></div>`);

/* loader: once per session */
const ld=$('.loader');
if(sessionStorage.getItem('vm-seen')||RM){ld.remove()}else{
 sessionStorage.setItem('vm-seen','1');let n=0;const t0=performance.now(),D=1500;
 const tick=t=>{const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);n=Math.round(e*100);$('#ldn').textContent=String(n).padStart(2,'0');$('#ldb').style.transform=`scaleX(${e})`;
  if(p<1)requestAnimationFrame(tick);else setTimeout(()=>{ld.classList.add('done');setTimeout(()=>ld.remove(),1100);document.dispatchEvent(new Event('vm:ready'))},180)};
 requestAnimationFrame(tick)}
if(!document.querySelector('.loader'))requestAnimationFrame(()=>document.dispatchEvent(new Event('vm:ready')));

/* page transitions */
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||RM)return;const h=a.getAttribute('href');
 if(a.target||e.metaKey||e.ctrlKey||e.shiftKey||/^(https?:|mailto:|tel:|#)/.test(h)||a.hasAttribute('download'))return;
 const u=new URL(h,location.href);if(u.pathname===location.pathname)return;
 e.preventDefault();$('.curtain').classList.add('in');setTimeout(()=>location.href=h,600)});
window.addEventListener('pageshow',e=>{if(e.persisted)$('.curtain').classList.remove('in')});

/* menu */
const bg=$('#burger');bg.addEventListener('click',()=>{const o=document.documentElement.classList.toggle('menu-open');bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});
$$('#mmenu a').forEach(a=>a.addEventListener('click',()=>{document.documentElement.classList.remove('menu-open');document.body.style.overflow=''}));

/* nav state + progress */
const nav=$('#nav'),prog=$('#prog');let ly=0;
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 prog.style.transform=`scaleX(${h>0?y/h:0})`;nav.classList.toggle('solid',y>40);
 const hd=y>ly&&y>400&&!document.documentElement.classList.contains('menu-open');if(Math.abs(y-ly)>2){nav.classList.toggle('hide',hd);document.documentElement.classList.toggle('nav-hidden',hd)}ly=y};
window.VM.onScroll(onScroll);

/* cursor */
if(FINE&&!RM){document.documentElement.classList.add('has-cur');
 const c=$('.cur'),d=$('.cur-dot');let mx=-100,my=-100,cx=-100,cy=-100;
 addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;d.style.transform=`translate3d(${mx}px,${my}px,0)`},{passive:true});
 let run=false;const loop=()=>{cx+=(mx-cx)*.2;cy+=(my-cy)*.2;c.style.transform=`translate3d(${cx}px,${cy}px,0)`;if(Math.abs(mx-cx)+Math.abs(my-cy)>.3)requestAnimationFrame(loop);else run=false};
 addEventListener('mousemove',()=>{if(!run){run=true;requestAnimationFrame(loop)}},{passive:true});
 document.addEventListener('mouseover',e=>{const v=e.target.closest('[data-cur=view]'),h=e.target.closest('a,button,[data-s],[data-w],[data-c]');
  c.classList.toggle('view',!!v);c.classList.toggle('hov',!v&&!!h);if(v)c.querySelector('span').textContent=v.dataset.curText||'VIEW'});
 document.addEventListener('mouseleave',()=>{mx=my=-100})}

/* ---------- motion primitives ---------- */
/* split headings into words */
$$('[data-split]').forEach(el=>{
 const walk=n=>{[...n.childNodes].forEach(ch=>{if(ch.nodeType===3){const f=document.createDocumentFragment();ch.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const o=document.createElement('span');o.className='w';const i=document.createElement('span');i.textContent=w;o.append(i);f.append(o)});ch.replaceWith(f)}else if(ch.nodeType===1&&!ch.classList.contains('w'))walk(ch)})};
 walk(el);el.classList.add('split');$$('.w>span',el).forEach((s,i)=>s.style.transitionDelay=(i*.06+(+el.dataset.delay||0))+'s')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;[t,...(t._clips||[])].forEach(x=>x.classList.add('in'));io.unobserve(t)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
/* clip-path hides an element from the observer, so a .clip is watched through its parent */
window.VM.observe=root=>$$('.rv,.split,.clip',root||document).forEach(el=>{if(el.classList.contains('in'))return;
 if(el.classList.contains('clip')){const p=el.parentElement;(p._clips=p._clips||[]).push(el);io.observe(p)}else io.observe(el)});
const start=()=>window.VM.observe();
document.addEventListener('vm:ready',start,{once:true});

/* counters */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,end=parseFloat(el.dataset.count),pre=el.dataset.pre||'',suf=el.dataset.suf||'',dec=(el.dataset.count.split('.')[1]||'').length;
 if(RM){el.textContent=pre+end+suf;return}const t0=performance.now(),D=1800;const f=t=>{const p=Math.min(1,(t-t0)/D),v=end*(1-Math.pow(1-p,4));el.textContent=pre+v.toFixed(dec)+suf;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.5});
window.VM.counters=root=>$$('[data-count]',root||document).forEach(el=>cio.observe(el));window.VM.counters();

/* magnetic */
window.VM.magnet=root=>{if(!FINE||RM)return;$$('[data-mag]',root||document).forEach(el=>{if(el._mag)return;el._mag=1;const k=+el.dataset.mag||.3;
 el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*k}px,${(e.clientY-r.top-r.height/2)*k}px)`});
 el.addEventListener('mouseleave',()=>{el.style.transition='transform .6s cubic-bezier(.16,1,.3,1)';el.style.transform='';setTimeout(()=>el.style.transition='',600)})})};window.VM.magnet();

/* 3D tilt */
window.VM.tilt=root=>{if(!FINE||RM)return;$$('.tilt',root||document).forEach(el=>{if(el._t)return;el._t=1;const m=+el.dataset.tilt||8;if(!el.querySelector('.glare'))el.insertAdjacentHTML('beforeend','<span class="glare"></span>');
 let r,pend=0,ev;el.addEventListener('mouseenter',()=>{r=el.getBoundingClientRect();el.style.willChange='transform'});el.addEventListener('mousemove',e=>{ev=e;if(pend)return;pend=requestAnimationFrame(()=>{pend=0;if(!r)r=el.getBoundingClientRect();const x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;el.style.transition='transform .12s';el.style.transform=`perspective(900px) rotateX(${(.5-y)*m}deg) rotateY(${(x-.5)*m}deg)`;el.style.setProperty('--gx',x*100+'%');el.style.setProperty('--gy',y*100+'%')})});
 el.addEventListener('mouseleave',()=>{r=null;el.style.transition='';el.style.transform='';el.style.willChange=''})})};window.VM.tilt();

/* marquee: duplicate track for a seamless loop */
$$('.mq').forEach(m=>{const t=m.querySelector('.tr');if(t){const c=t.cloneNode(true);c.setAttribute('aria-hidden','true');m.append(c)}});

/* velocity skew on tickers */
if(!RM){const tks=$$('.ticker');if(tks.length){let last=scrollY,v=0,on=false;
 const sk=()=>{const y=scrollY;v+=((y-last)-v)*.15;last=y;const s=Math.max(-7,Math.min(7,v*.22));tks.forEach(k=>k.style.transform=(k.classList.contains('alt')?'rotate(-2deg) scale(1.04) ':'')+`skewX(${(-s).toFixed(2)}deg)`);
  if(Math.abs(v)>.05)requestAnimationFrame(sk);else{on=false;v=0}};
 addEventListener('scroll',()=>{if(!on){on=true;last=scrollY;requestAnimationFrame(sk)}},{passive:true})}}

/* ---------- star field canvas ---------- */
window.VM.stars=(cv,o={})=>{if(!cv)return;const ctx=cv.getContext('2d',{alpha:true});let W2,H2,P=[],dpr=1,mx=-999,my=-999,vis=false,raf=0,lt=0;
 const N=o.n||140,link=o.link!==false,col=o.col||'200,206,255';
 const size=()=>{const r=cv.getBoundingClientRect();W2=r.width;H2=r.height;cv.width=W2*dpr;cv.height=H2*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  P=Array.from({length:Math.round(N*Math.min(1.1,Math.max(.45,W2/1300)))},()=>({x:Math.random()*W2,y:Math.random()*H2,z:Math.random()*1+.2,vx:(Math.random()-.5)*.12,vy:(Math.random()-.5)*.12,t:Math.random()*6}))};
 size();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(size,150)});
 cv.parentElement.addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});cv.parentElement.addEventListener('mouseleave',()=>{mx=my=-999});
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(draw)}).observe(cv);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&vis&&!raf)raf=requestAnimationFrame(draw)});
 const draw=t=>{raf=0;if(!vis||document.hidden)return;raf=requestAnimationFrame(draw);if(t-lt<40||performance.now()-window.VM.lastScroll<180)return;lt=t;ctx.clearRect(0,0,W2,H2);
  const B=[[],[],[],[]];
  for(const p of P){if(!RM){p.x+=p.vx*p.z;p.y+=p.vy*p.z;if(mx>-999){const dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;if(d2<19600){const d=Math.sqrt(d2)||1;p.x+=dx/d*.9;p.y+=dy/d*.9}}}
   if(p.x<0)p.x=W2;else if(p.x>W2)p.x=0;if(p.y<0)p.y=H2;else if(p.y>H2)p.y=0;
   B[Math.min(3,(((.35+.55*Math.abs(Math.sin(t*.0012+p.t)))*p.z)*3.2)|0)].push(p)}
  for(let b=0;b<4;b++){ctx.fillStyle=`rgba(${col},${.22+b*.24})`;for(const p of B[b]){const s=p.z*1.9;ctx.fillRect(p.x-s/2,p.y-s/2,s,s)}}
  if(link&&mx>-999){ctx.lineWidth=.6;ctx.strokeStyle=`rgba(${col},.28)`;ctx.beginPath();for(const p of P){const dx=p.x-mx,dy=p.y-my;if(dx*dx+dy*dy<32400){ctx.moveTo(p.x,p.y);ctx.lineTo(mx,my)}}ctx.stroke()}
 };if(RM){vis=true;requestAnimationFrame(draw);setTimeout(()=>vis=false,100)}};
$$('canvas[data-stars]').forEach(c=>window.VM.stars(c,{n:+c.dataset.stars||140}));

/* ---------- story panel ---------- */
const PAL={Venture:["#8f9cff","#1d2470"],Marketing:["#ff8fab","#4a1838"],Research:["#5fd3da","#0d3442"],Consulting:["#6ee0a8","#0f3a2c"],Product:["#c3a2ff","#2e1858"],Project:["#8fb4ff","#0f2050"],Leadership:["#c8ceff","#232a72"]};
const lg=s=>s.lg?`<div class="logo"><img src="logos/${s.lg}.png" alt=""></div>`:`<div class="logo"><span>${s.mono||'·'}</span></div>`;
window.VM.logo=lg;
document.body.insertAdjacentHTML('beforeend',`<div class="ov" id="ov"></div><aside class="dr" id="dr" role="dialog" aria-modal="true" aria-labelledby="dt" aria-hidden="true"><div class="dbar"><span class="t" id="dpos"></span><button type="button" id="dprev" aria-label="Previous">←</button><button type="button" id="dnext" aria-label="Next">→</button><button type="button" id="dclose" aria-label="Close">✕</button></div><div class="db" id="db"></div></aside>`);
const ov=$('#ov'),dr=$('#dr'),db=$('#db');let cur=null,list=[],lastFocus=null;
const ps=a=>(a||[]).map(p=>`<p>${p}</p>`).join('');
const chap=(t,a)=>a&&a.length?`<div class="chap"><h4>${t}</h4><div>${ps(a)}</div></div>`:'';
const keys=k=>k&&k.length?`<div class="dk">${k.map(([b,x])=>`<div><b>${b}</b><span>${x}</span></div>`).join('')}</div>`:'';
const viewer=ph=>!ph||!ph.length?'':`<div class="mv" data-i="0"><div class="bg" style="background-image:url('${ph[0]}')"></div>${ph.map((u,i)=>`<img src="${u}" alt="" class="${i?'':'on'}" ${i?'loading="lazy" decoding="async"':''}>`).join('')}${ph.length>1?`<button class="nv p" type="button" aria-label="Previous photo">←</button><button class="nv n" type="button" aria-label="Next photo">→</button><div class="dots">${ph.map((_,i)=>`<button type="button" aria-label="Photo ${i+1}" class="${i?'':'on'}" data-i="${i}"></button>`).join('')}</div>`:''}</div>`;
const relBtn=(type,id)=>{if(type==='s'&&by[id])return `<a class="o" href="#s-${id}" data-open="s:${id}">Read the full story →</a>`;if(type==='w'&&wby[id])return `<a class="o" href="#w-${id}" data-open="w:${id}">See the win →</a>`;if(type==='c'&&cby[id])return `<a class="o" href="#c-${id}" data-open="c:${id}">See the certificate →</a>`;return ''};
const certsFor=(k,id)=>C.filter(c=>(k==='s'&&c.story_id===id)||(k==='w'&&c.win===id));
const winsFor=id=>W.filter(w=>w.story_id===id);

const R={
 s:id=>{const s=by[id],k=PAL[s.k]?s.k:'Leadership',p=PAL[k];const T3={Venture:["The problem","What I built","Where it stands"],Project:["The challenge","What we built","The outcome"],Leadership:["The setting","My part","What it led to"]}[k]||["The context","My role","The impact"];
  const cs=certsFor('s',id),ws=winsFor(id);
  return `<div class="cov" style="--k1:${p[0]};--k2:${p[1]}">${lg(s)}<div class="kd mono"><b>${s.k}</b><span>${s.d}</span></div><h2 id="dt">${s.org}</h2><div class="role">${s.role}</div><p class="sub">${s.sub}</p></div>
  <div class="sto" style="--kc:${p[0]}">${keys(s.keys)}${chap(T3[0],s.c)}${chap(T3[1],s.r)}${s.q?`<blockquote class="qt">${s.q[0]}<small>${s.q[1]}</small></blockquote>`:''}${chap(T3[2],s.i)}
  ${(s.img||[]).length?`<div class="shots">${s.img.map(u=>`<img src="${u}" alt="${esc(s.org)}" loading="lazy" decoding="async">`).join('')}</div>`:''}
  ${s.skills?`<h5>Skills in this story</h5><div class="tg">${s.skills.map(x=>`<span>${x}</span>`).join('')}</div>`:''}
  <div class="lk">${(s.links||[]).map(([x,u])=>`<a href="${u}" target="_blank" rel="noopener">${x} ↗</a>`).join('')}${cs.map(c=>relBtn('c',c.id)).join('')}${ws.map(w=>relBtn('w',w.id)).join('')}</div></div>`},
 w:id=>{const w=wby[id];const cs=certsFor('w',id);
  return `${viewer(w.ph)}<div class="whead"><div class="wtop">${w.lg?`<div class="logo"><img src="logos/${w.lg}.png" alt=""></div>`:''}<span class="tbadge">✦ ${w.t}${w.t!==w.cat?` · ${w.cat}`:''}</span></div><h2 id="dt">${w.title}</h2><div class="org">${w.org} · ${w.date}${w.team?` · ${w.team}`:''}</div>${w.prize||w.partner?`<div class="org mono" style="color:var(--lime);margin-top:12px">${[w.prize,w.partner].filter(Boolean).join(' · ')}</div>`:''}<p class="sub">${w.sub}</p></div>
  <div class="sto">${keys(w.keys)}${chap('The story',w.story)}<div class="lk">${w.story_id?relBtn('s',w.story_id):''}${cs.map(c=>relBtn('c',c.id)).join('')}</div></div>`},
 c:id=>{const c=cby[id];
  return `<div class="mv" style="aspect-ratio:${c.tall?'3/4':'4/3'}"><div class="bg" style="background-image:url('${c.img}')"></div><img src="${c.img}" alt="${esc(c.t)} from ${esc(c.iss)}" class="on"></div>
  <div class="whead"><div class="wtop">${c.lg?`<div class="logo"><img src="logos/${c.lg}.png" alt=""></div>`:''}<span class="tbadge">✦ ${c.cat}</span></div><h2 id="dt">${c.t}</h2><div class="org">${c.iss} · ${c.date}</div></div>
  <div class="sto">${chap('The story behind it',[c.s])}${c.code?`<p class="mono" style="color:var(--mute)">Certificate code · ${c.code}</p>`:''}
  <div class="lk">${c.v?`<a href="${c.v}" target="_blank" rel="noopener">Verify ↗</a>`:''}${c.pdf?`<a class="o" href="${c.pdf}" target="_blank" rel="noopener">Open PDF ↗</a>`:''}<a class="o" href="${c.img}" target="_blank" rel="noopener">Full size ↗</a>${c.story_id?relBtn('s',c.story_id):''}${c.win?relBtn('w',c.win):''}</div></div>`}
};
const title=(t,id)=>t==='s'?by[id].org:t==='w'?wby[id].title:cby[id].t;
const ok=(t,id)=>({s:by,w:wby,c:cby}[t]||{})[id];
const show=(t,id,ctx)=>{if(!ok(t,id))return;if(!cur)lastFocus=document.activeElement;
 if(ctx)list=ctx;else if(!list.length||!list.some(x=>x[0]===t&&x[1]===id))list=(t==='s'?S.map(s=>['s',s.id]):t==='w'?W.map(w=>['w',w.id]):C.map(c=>['c',c.id]));
 cur=[t,id];const n=list.findIndex(x=>x[0]===t&&x[1]===id);
 db.innerHTML=R[t](id);const nx=list[(n+1)%list.length];
 db.insertAdjacentHTML('beforeend',`<div class="sto" style="padding-top:0"><button class="nx" type="button" data-open="${nx[0]}:${nx[1]}"><span><small>Up next</small><strong>${title(nx[0],nx[1])}</strong></span><span class="ar">→</span></button></div>`);
 $('#dpos').textContent=`${String(n+1).padStart(2,'0')} / ${String(list.length).padStart(2,'0')}`;
 wireViewer(db);db.scrollTop=0;ov.classList.add('on');dr.classList.add('on');dr.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
 $('#dclose').focus({preventScroll:true});const h=`#${t}-${id}`;if(location.hash!==h)history.replaceState(null,'',h)};
const hide=()=>{if(!cur)return;cur=null;ov.classList.remove('on');dr.classList.remove('on');dr.setAttribute('aria-hidden','true');document.body.style.overflow='';history.replaceState(null,'',location.pathname+location.search);lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true})};
const step=d=>{const n=list.findIndex(x=>x[0]===cur[0]&&x[1]===cur[1]);const x=list[(n+d+list.length)%list.length];show(x[0],x[1],list)};
function wireViewer(root){$$('.mv',root).forEach(mv=>{const im=$$('img',mv),dt=$$('.dots button',mv),bgd=$('.bg',mv);if(im.length<2)return;let i=0;
 const go=k=>{i=(k+im.length)%im.length;im.forEach((m,j)=>m.classList.toggle('on',j===i));dt.forEach((d,j)=>d.classList.toggle('on',j===i));bgd.style.backgroundImage=`url('${im[i].getAttribute('src')}')`};
 $('.nv.p',mv).onclick=()=>go(i-1);$('.nv.n',mv).onclick=()=>go(i+1);dt.forEach(d=>d.onclick=()=>go(+d.dataset.i));
 let sx=0;mv.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});mv.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(i+(dx<0?1:-1))})})}
window.VM.open=show;
document.addEventListener('click',e=>{
 const o=e.target.closest('[data-open]');if(o){e.preventDefault();const[t,id]=o.dataset.open.split(':');show(t,id,o.closest('.dr')?null:(o._ctx||null));return}
 const b=e.target.closest('[data-s],[data-w],[data-c]');if(!b||b.closest('.dr'))return;
 const t=b.dataset.s?'s':b.dataset.w?'w':'c',id=b.dataset[t];
 const grp=b.closest('[data-group]');const ctx=grp?$$('[data-s],[data-w],[data-c]',grp).filter(x=>!x.hidden&&x.offsetParent!==null).map(x=>x.dataset.s?['s',x.dataset.s]:x.dataset.w?['w',x.dataset.w]:['c',x.dataset.c]):null;
 show(t,id,ctx)});
ov.addEventListener('click',hide);$('#dclose').addEventListener('click',hide);$('#dprev').addEventListener('click',()=>step(-1));$('#dnext').addEventListener('click',()=>step(1));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.documentElement.classList.contains('menu-open')){bg.click();return}if(!cur)return;if(e.key==='Escape')hide();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);
 if(e.key==='Tab'){const f=$$('button,a[href]',dr).filter(x=>x.offsetParent);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}});
const fromHash=()=>{const m=location.hash.match(/^#([swc])-(.+)$/);if(m&&ok(m[1],m[2]))show(m[1],m[2]);else if(location.hash&&by[location.hash.slice(1)])show('s',location.hash.slice(1))};
addEventListener('hashchange',fromHash);document.addEventListener('vm:ready',()=>setTimeout(fromHash,50),{once:true});

/* ---------- shared contact footer ---------- */
const ft=$('#contact');if(ft){ft.innerHTML=`<canvas data-stars="160" aria-hidden="true"></canvas><div class="lab mono">Contact</div>
 <h2 data-split>Let's build <i class="s grad">something remarkable.</i></h2>
 <p class="rv">Open to internships, consulting projects, partnerships and AI automation work. I reply to every message.</p>
 <div class="row rv d1"><a class="btn l" data-mag href="mailto:vansh88a@gmail.com">vansh88a@gmail.com <span class="ar">→</span></a><button class="btn g" type="button" id="cp">Copy email</button></div>
 <div class="social rv d2"><a href="https://www.linkedin.com/in/vansh-malik-64424b372" target="_blank" rel="noopener">LinkedIn ↗</a><a href="https://github.com/vanshmalik45" target="_blank" rel="noopener">GitHub ↗</a><a href="wins.html">Wins</a><a href="certificates.html">Certificates</a><a href="story.html">Story</a></div>
 <div class="ft mono"><span>© ${new Date().getFullYear()} Vansh Malik</span><span class="clock" id="clk"></span><a href="#top" style="text-decoration:none">Back to top ↑</a></div>`;
 window.VM.stars($('canvas',ft),{n:160});
 const sp=$('[data-split]',ft);sp&&sp.querySelectorAll&&0;
 const cp=$('#cp');cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('vansh88a@gmail.com');cp.textContent='Copied ✓'}catch(e){cp.textContent='vansh88a@gmail.com'}setTimeout(()=>cp.textContent='Copy email',2500)});
 const clk=$('#clk');const tick=()=>{clk.textContent='New Delhi · '+new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST'};tick();setInterval(tick,20000);
 /* split the injected heading too */
 const h=$('h2',ft);const words=[];h.childNodes.forEach(n=>words.push(n));
 const wrap=el=>{[...el.childNodes].forEach(ch=>{if(ch.nodeType===3){const f=document.createDocumentFragment();ch.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const o=document.createElement('span');o.className='w';const i=document.createElement('span');i.textContent=w;o.append(i);f.append(o)});ch.replaceWith(f)}else if(ch.nodeType===1)wrap(ch)})};
 wrap(h);h.classList.add('split');$$('.w>span',h).forEach((s,i)=>s.style.transitionDelay=i*.07+'s');window.VM.magnet(ft)}
})();
