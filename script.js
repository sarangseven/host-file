/* ===== Edit these links ===== */
const LINKS={email:'mailto:atmesarang7@gmail.com',linkedin:'https://www.linkedin.com/in/sarang-s-7b0133233',instagram:'https://www.instagram.com/sarangseven',booking:'https://calendar.app.google/ifVVRtHYBuwsCH1r5',resume:'https://drive.google.com/file/d/1SRKbRa9WkxLJYChYpenINQ_uPfukZncP/view?usp=sharing'};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$('[data-link]').forEach(a=>a.href=LINKS[a.dataset.link]||'#');
// Theme: light by default, remembered after first toggle
$('#theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
// "+" menu
const plus=$('#plus'),menu=$('#menu');
plus.onclick=e=>{e.stopPropagation();menu.hidden=!menu.hidden;plus.setAttribute('aria-expanded',!menu.hidden)};
document.onclick=()=>{menu.hidden=true;plus.setAttribute('aria-expanded',false)};
// Live clock in the contact status line
const at=tz=>new Date().toLocaleTimeString('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit'}).toLowerCase();
const tick=()=>{$('#status').textContent="It's "+at('Asia/Kolkata')+" in Bengaluru"};
tick();let ck=setInterval(tick,5000);document.addEventListener('visibilitychange',()=>{clearInterval(ck);if(!document.hidden){tick();ck=setInterval(tick,5000)}});
// Skills strip: scrolls on its own. Edit the list here.
const skills=['Procurement','Vendor management','Project coordination','Cost control','Client onboarding','Sales operations','Salesforce CRM','Consultative selling'];
$('#belt').innerHTML=Array(4).fill(skills.map(s=>`<span>${s}</span>`).join('')).join('');
const topBtn=$('#top'),toggleTop=()=>topBtn.classList.toggle('show',scrollY>400);addEventListener('scroll',toggleTop,{passive:true});toggleTop();
topBtn.onclick=()=>scrollTo({top:0,behavior:'smooth'});

// ===== v2 polish: theme-color, nav state, scroll reveal, section spy =====
const root=document.documentElement,meta=$('meta[name=theme-color]');
const sync=()=>meta.content=root.dataset.theme==='dark'?'#000000':'#ffffff';sync();
new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-theme']});
const nav=$('.nav'),onScroll=()=>nav.classList.toggle('scrolled',scrollY>8);addEventListener('scroll',onScroll,{passive:true});onScroll();
$$('.eyebrow,section:not(.hero) h2,.job,.caps>div,.story>li,.edu>div,.about>*,.ct>*').forEach(el=>{el.classList.add('rv');el.style.setProperty('--i',Math.min([...el.parentNode.children].indexOf(el),4))});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.06});
$$('.rv').forEach(el=>io.observe(el));
// one glass highlight slides between the section links; while a click is travelling it goes straight to the chosen link
const links=$$('.links a'),bar=$('.links'),thumb=document.createElement('i');thumb.className='thumb';bar.prepend(thumb);
let cur='home',trip=0,placed=false;
const place=snap=>{const a=links.find(l=>l.classList.contains('on'));thumb.classList.toggle('show',!!a);if(!a)return;
  if(snap||!placed)thumb.style.transition='none';
  thumb.style.width=a.offsetWidth+'px';thumb.style.height=a.offsetHeight+'px';thumb.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop}px)`;
  if(snap||!placed){thumb.offsetWidth;thumb.style.transition=''}placed=true};
const mark=id=>{links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id));place()};
new ResizeObserver(()=>place(true)).observe(bar);
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cur=e.target.id;if(!trip)mark(cur)}}),{rootMargin:'-45% 0px -50% 0px'});
// page travel: a soft start and a long, gentle landing. Any scroll, tap or key takes over at once
const glide=x=>x<.5?8*x*x*x*x:1-Math.pow(-2*x+2,4)/2;
const travel=id=>{const sec=$('#'+id),from=scrollY,pad=parseFloat(getComputedStyle(root).scrollPaddingTop)||0;
  const goal=()=>Math.max(0,Math.min(sec.getBoundingClientRect().top+scrollY-pad,root.scrollHeight-innerHeight));
  const ms=Math.min(1250,650+Math.abs(goal()-from)*.12);let t0=0;cancelAnimationFrame(trip);mark(id);
  const step=now=>{t0=t0||now;const k=Math.min(1,(now-t0)/ms);scrollTo({top:from+(goal()-from)*glide(k),behavior:'instant'});
    if(k<1)trip=requestAnimationFrame(step);else{trip=0;sec.tabIndex=-1;sec.focus({preventScroll:true})}};
  trip=requestAnimationFrame(step)};
const halt=e=>{if(!trip||(e.type!=='wheel'&&bar.contains(e.target)))return;cancelAnimationFrame(trip);trip=0;mark(cur)};
['wheel','touchstart','pointerdown','keydown'].forEach(n=>addEventListener(n,halt,{passive:true}));
$$('.links a,.hero a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  e.preventDefault();const h=a.getAttribute('href');try{if(location.hash!==h)history.pushState(null,'',h)}catch(_){}travel(h.slice(1))}));
['home','experience','capabilities','story','education','about','contact'].forEach(id=>spy.observe($('#'+id)));
addEventListener('keydown',e=>{if(e.key==='Escape'){menu.hidden=true;plus.setAttribute('aria-expanded',false)}});

// ===== crowd footer: an illustrated crowd keeps crossing in two rows while the main character stands perfectly still =====
(()=>{const svg=$('#crowd');if(!svg)return;const N='http://www.w3.org/2000/svg';
const el=(n,a,p)=>{const e=document.createElementNS(N,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const ME={src:'assets/sarang.webp',ar:.6636,h:345};
// [file number, width/height ratio, relative height] - 34 caricature cut-outs in assets/crowd/
const CUTS=[[1,0.2586,1.06],[2,0.4607,1.02],[3,0.5246,0.98],[4,0.5505,1.00],[5,0.6035,0.99],[6,0.4678,1.02],[7,0.4434,1.04],[8,0.3465,1.07],[9,0.378,0.99],[10,0.4811,1.01],[11,0.4756,1.02],[12,0.4434,0.98],[13,0.4937,1.05],[14,0.4177,0.88],[15,0.3742,1.00],[16,0.4054,1.04],[17,0.4234,0.99],[18,0.4425,0.98],[19,0.4763,0.99],[20,0.4409,0.95],[21,0.5283,0.94],[22,0.6098,0.93],[23,0.5759,0.96],[24,0.4051,0.93],[25,0.4259,0.98],[26,0.6127,0.95],[27,0.5924,1.01],[28,0.4152,0.96],[29,0.4953,0.96],[30,0.4842,0.96],[31,0.4779,1.01],[32,0.6069,1.00],[33,0.5221,0.99],[34,0.4796,0.92]];
const rnd=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let lastW=0;
function build(){svg.replaceChildren();lastW=svg.clientWidth;const H=392,W=Math.max(420,Math.round(svg.clientWidth*H/Math.max(svg.clientHeight,1)));
svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.setProperty('--x0','-200px');svg.style.setProperty('--x1',(W+200)+'px');
const defs=el('defs',{},svg);
const sf=el('filter',{id:'soft',x:'-30%',y:'-30%',width:'160%',height:'160%'},defs);el('feGaussianBlur',{stdDeviation:12},sf);
const lg=el('linearGradient',{id:'beam',x1:0,y1:0,x2:0,y2:1},defs);
el('stop',{offset:'0',class:'bs','stop-opacity':.30},lg);el('stop',{offset:'.7',class:'bs','stop-opacity':.10},lg);el('stop',{offset:'1',class:'bs','stop-opacity':0},lg);
const rg=el('radialGradient',{id:'glow'},defs);el('stop',{offset:'0',class:'bs','stop-opacity':.42},rg);el('stop',{offset:'1',class:'bs','stop-opacity':0},rg);
// spotlight (dark mode) + floor glow/shadow under the main character
const cx=W/2,by=352;
const secEl=svg.closest('.crowd'),padU=parseFloat(getComputedStyle(secEl).paddingTop)*H/Math.max(svg.clientHeight,1),ty=-(padU+14);
// spotlight starts at the very top edge of the footer (no gap): same slanted sides, extended upward
const k=200/(by+10),tw=Math.max(10,40-k*(-10-ty));
el('polygon',{class:'beam',points:`${cx-tw},${ty} ${cx+tw},${ty} ${cx+240},${by} ${cx-240},${by}`,fill:'url(#beam)',stroke:'none',filter:'url(#soft)'},svg);
el('ellipse',{class:'floor',cx,cy:by-2,rx:190,ry:20,fill:'url(#glow)',stroke:'none'},svg);
const back=el('g',{class:'row'},svg);
// random cast: every character appears before any repeats, in a fresh random order
let deck=[];const draw=()=>{if(!deck.length)deck=shuffle(CUTS);return deck.pop()};
function walker(layer,parent){
 const [n,ar,k]=draw(),dir=Math.random()<.5?1:-1,h=345*.9*(layer?1.03:.94)*k*rnd(.97,1.03),w=h*ar,base=layer?388:338;
 const st=rnd(.72,.92),speed=rnd(70,130)*(layer?1.15:.85),dur=(W+400)/speed;
 const o=el('g',{class:'pass '+(dir>0?'r':'l'),style:`--dur:${dur.toFixed(2)}s;--dl:-${(Math.random()*dur).toFixed(2)}s;--st:${st.toFixed(2)}s;--po:${rnd(0,2*st).toFixed(2)}s`},parent);
 const g=el('g',{transform:`translate(0 ${base}) scale(${dir} 1)`},o);const bob=el('g',{class:'bob'},g);const fig=el('g',{class:'fig'},bob);
 el('image',{href:`assets/crowd/c${String(n).padStart(2,'0')}.webp?v=3`,x:-w/2,y:-h,width:w,height:h,preserveAspectRatio:'xMidYMax meet',decoding:'async'},fig)}
// density: many people; random phases and speeds make it thicker in some places and thinner in others
const total=Math.max(10,Math.round(W/50));
for(let i=0;i<Math.ceil(total/2);i++)walker(0,back);
// main character: your photo, standing perfectly still between the two rows
const w=ME.h*ME.ar;
el('image',{class:'me',href:ME.src,x:cx-w/2,y:by-ME.h,width:w,height:ME.h,preserveAspectRatio:'xMidYMax meet'},svg);
const front=el('g',{class:'row'},svg);
for(let i=0;i<Math.floor(total/2);i++)walker(1,front)}
build();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(Math.abs(svg.clientWidth-lastW)>8)build()},200)});
const sec=svg.closest('.crowd');new IntersectionObserver(es=>es.forEach(e=>sec.classList.toggle('off',!e.isIntersecting))).observe(sec);
})();

// ===== loading screen + hero particles: fine dust swirls into "Sells it.", streams across to write "Runs it.",
// then disperses off the letters while the headline lifts into place and the page arrives =====
// Afterwards fine dust keeps drifting and steps aside for the pointer. Any tap, key or scroll skips ahead. Skipped for reduced motion, paused off-screen.
(()=>{const cv=$('#dust'),hero=$('#home'),w1=$('.hero .w1'),w2=$('.hero .w2');if(!cv)return;
const ctx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)'),R=Math.random;
const T={gather:950,spread:220,solid:850,leave:1350,stream:700,write:2000,burst:2550,up:2600,end:3700}; // milliseconds
let W,H,D,dots=[],drift=[],inkA,inkB,mid=0,t=0,last=0,raf=0,seen=true,playing=root.classList.contains('intro'),px=-999,py=-999;
const clamp=x=>x<0?0:x>1?1:x,ease=x=>1-Math.pow(1-x,3),inOut=x=>x<.5?4*x*x*x:1-Math.pow(2-2*x,3)/2;
const size=()=>{const r=hero.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,W<700?3:2);cv.width=W*D;cv.height=H*D};
const sprite=c=>{const s=document.createElement('canvas');s.width=s.height=24;const x=s.getContext('2d');x.fillStyle=c;x.beginPath();x.arc(12,12,11.5,0,7);x.fill();return s};
const inks=()=>{const c=getComputedStyle(root);inkA=sprite(c.getPropertyValue('--dim').trim());inkB=sprite(c.getPropertyValue('--tx').trim())};
// read the real letters, wherever the layout put them, and turn them into points
const points=(span,step)=>{const o=hero.getBoundingClientRect(),cs=getComputedStyle(span),b=document.createElement('canvas');b.width=W*2;b.height=H*2;
  const x=b.getContext('2d',{willReadFrequently:true});x.scale(2,2);x.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;const up=x.measureText('S').fontBoundingBoxAscent,n=span.firstChild,g=document.createRange();
  for(let i=0;i<n.length;i++){g.setStart(n,i);g.setEnd(n,i+1);const r=g.getBoundingClientRect();x.fillText(n.data[i],r.left-o.left,r.top-o.top+up)}
  const r=span.getBoundingClientRect(),X=Math.max(0,Math.floor(r.left-o.left-8)),Y=Math.max(0,Math.floor(r.top-o.top-8)),w=Math.ceil(r.width+24),h=Math.ceil(r.height+24),d=x.getImageData(X*2,Y*2,w*2,h*2).data,out=[],q=step*.5,ink=(i,j)=>d[(((j*2)|0)*w*2+((i*2)|0))*4+3]>140;
  // keep only dots that sit fully inside the letter, so its edges stay clean
  for(let j=step;j<h-step;j+=step)for(let i=step;i<w-step;i+=step)if(ink(i-q,j)&&ink(i+q,j)&&ink(i,j-q)&&ink(i,j+q))out.push([X+i,Y+j]);return out};
const build=()=>{const fs=parseFloat(getComputedStyle(w1).fontSize),step=Math.max(1.6,fs/84),a=points(w1,step),b=points(w2,step),s=step;
  const from=()=>{const k=R()*6.283,m=.35+R()*.65;return [W/2+Math.cos(k)*W*.62*m,innerHeight/2+Math.sin(k)*innerHeight*.6*m]};
  dots=[...a.map(p=>({a:p,b:null})),...b.map(p=>({a:a[R()*a.length|0],b:p}))].map(p=>({...p,s:from(),r:s*(.9+R()*.25),d:R()*T.spread,e:p.b?(p.b[0]-b[0][0])/W*600+R()*110:0,c:(R()-.5)*fs*.45,w:(p.b||p.a)[0]/W*350+R()*150,f:R()<.3,u:[(R()-.4)*fs*1.1,(R()-.8)*fs*.8],q:R()*6.283}))};
const air=()=>{drift=Array.from({length:W<700?70:170},()=>({x:R()*W,y:R()*H,vx:(R()-.5)*9,vy:(R()-.5)*9,r:1.3+R()*R()*3,o:.18+R()*.42}))};
const put=(i,x,y,r)=>ctx.drawImage(i,(x-r/2)*D,(y-r/2)*D,r*D,r*D);
const done=()=>{playing=false;dots=[];root.classList.remove('intro','up')};
// loading screen: hold the headline in the middle of the window until it lifts into place
const hold=()=>{const h=$('.hero h1'),r=h.getBoundingClientRect(),o=hero.getBoundingClientRect();mid=innerHeight/2-(r.top-o.top+r.height/2);h.style.setProperty('--mid',mid.toFixed(1)+'px')};
const skip=()=>{if(playing&&dots.length&&t<T.burst)t=T.burst};['wheel','touchstart','pointerdown','keydown'].forEach(n=>addEventListener(n,skip,{passive:true}));
const frame=now=>{raf=0;const dt=Math.min(now-(last||now),40);last=now;ctx.clearRect(0,0,cv.width,cv.height);
  if(playing){t+=dt;
    if(t>T.solid)w1.classList.add('lit');if(t>T.write)w2.classList.add('lit');if(t>T.up)root.classList.add('up');
    const lift=mid*(1-Math.pow(1-clamp((t-T.up)/1100),5));
    for(const p of dots){if(t>T.burst&&!p.f)continue;const v=Math.pow(1-clamp((t-p.d)/T.gather),4),n=v*1.2,cn=Math.cos(n)*v,sn=Math.sin(n)*v,dx=p.s[0]-p.a[0],dy=p.s[1]-p.a[1];
      let x=p.a[0]+dx*cn-dy*sn,y=p.a[1]+dx*sn+dy*cn,o=Math.min(1,t/300),r=p.r,dark=0;
      if(p.b){const k=inOut(clamp((t-T.leave-p.e)/T.stream));dark=clamp(k*2.5);x+=(p.b[0]-p.a[0])*k;y+=(p.b[1]-p.a[1])*k+Math.sin(k*Math.PI)*p.c}
      const z=clamp((t-T.burst-p.w*.4)/900);
      if(z>0){const k=ease(z);x+=p.u[0]*k+Math.sin(p.q+z*4)*14*z;y+=p.u[1]*k+Math.cos(p.q+z*4)*14*z;y-=lift;o*=(1-z)*.8;r*=1-z*.4}else y-=lift;
      // dots stay grey in the first word and darken as they cross to the second
      if(o>0){if(dark<1){ctx.globalAlpha=o;put(inkA,x,y,r)}if(dark>0){ctx.globalAlpha=o*dark;put(inkB,x,y,r)}}}
    if(t>T.end)done()}
  const f=playing?clamp((t-1200)/1200):1,s=dt/1000;
  for(const p of drift){p.x=(p.x+(p.vx+Math.sin(p.y*.008+now*.0003)*9)*s+W)%W;p.y=(p.y+(p.vy+Math.cos(p.x*.007+now*.00025)*7)*s+H)%H;const dx=p.x-px,dy=p.y-py,q=dx*dx+dy*dy;if(q<14400&&q>1){const m=(1-Math.sqrt(q)/120)*70*s/Math.sqrt(q);p.x+=dx*m;p.y+=dy*m}
    ctx.globalAlpha=p.o*f;put(inkA,p.x,p.y,p.r)}
  ctx.globalAlpha=1;go()};
const go=()=>{if(!raf&&seen&&!document.hidden&&!still.matches)raf=requestAnimationFrame(frame)};
const start=()=>{window.freshTop&&freshTop();size();inks();air();if(still.matches||performance.now()>3000||scrollY>200)done();if(playing){hold();build()}go()};
const cs=getComputedStyle(w1);Promise.race([document.fonts?document.fonts.load(`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`):0,new Promise(r=>setTimeout(r,1200))]).catch(()=>{}).then(start);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;last=0;go()}).observe(hero);
document.addEventListener('visibilitychange',()=>{last=0;go()});
still.addEventListener('change',()=>{if(still.matches){done();ctx.clearRect(0,0,cv.width,cv.height)}else{last=0;go()}});
new MutationObserver(inks).observe(root,{attributes:true,attributeFilter:['data-theme']});
let vw=innerWidth;addEventListener('resize',()=>{if(innerWidth===vw)return;vw=innerWidth;if(playing)done();size();air()});
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top},{passive:true});hero.addEventListener('pointerleave',()=>{px=py=-999});
})();
