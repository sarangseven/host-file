// ===== thread flow: a sheet of fine loom threads (glowing emerald in dark theme, rich gold in light) runs down the page behind the content,
// turning over in 3D as it goes, and leaves at the left edge just above the "© 2026" line. Pulses of energy race along the threads,
// a few threads branch away and rejoin, and small sparks drift around them =====
// Colours are in TONES (deep, mid, energy). Overall strength is in POWER. Paused when hidden or over the footer; a still picture for reduced motion.
(()=>{const root=document.documentElement,main=document.querySelector('main'),cv=document.createElement('canvas');cv.className='flow';cv.setAttribute('aria-hidden','true');
const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;document.body.prepend(cv);
const TONES={dark:[[.0,.13,.065],[.03,.46,.21],[.50,1,.60]],light:[[.80,.52,.03],[.99,.75,.09],[1,.92,.48]]};
const POWER={dark:.9,light:1};
const dark=()=>root.dataset.theme==='dark',still=matchMedia('(prefers-reduced-motion:reduce)');
const common=`#version 300 es
precision highp float;uniform highp sampler2D P,Q;uniform vec2 R;uniform float T,Y,N,S,K,F,D;uniform float M,G;uniform vec3 A,B,C;
float h(float n){return fract(sin(n*91.345+3.7)*47453.545);}
// the sheet's turn at distance s along it
float turn(float s){return .55*sin(s*.0017-T*.10)+.75*sin(s*.00083+T*.07+1.3)+.35;}
const float BU=.62;
// wind: slow gusts that travel down the sheet and sway the threads apart a little
float gust(float s){return .55+.45*sin(T*.09+s*.00045)*sin(T*.05+1.7);}
float wind(float s,float u,float id){return gust(s)*(.06*sin(s*.0016-T*.32+u*1.1)+.016*sin(s*.0075-T*.7+h(id+5.)*6.28));}
// energy: surges that travel down the threads, slightly out of step with each other
float surge(float s,float u,float id){float a=.5+.5*sin((s-T*170.)*.0062+u*1.3+h(id+7.)*2.4),b=.5+.5*sin((s-T*250.)*.0041+h(id+27.)*6.28);return pow(a,9.)+.55*pow(b,22.);}
`;
const vs=common+`out vec3 c;out float al,d,hw,sf,al2;
// place thread u (-1 to 1 across the sheet) at sample i: returns page position, z towards the viewer.
// the turn shows mostly in the light, and only a little in the spacing, so threads never pile up along the sheet's two sides
vec3 at(int i,float u,float id){i=clamp(i,0,int(N)-1);vec4 p=texelFetch(P,ivec2(i,0),0),q=texelFetch(Q,ivec2(i,0),0);float s=q.w,a=turn(s);
 u+=.010*sin(s*.006+h(id+9.)*6.28+T*.2)+.014*sin(s*.0023+h(id+17.)*6.28-T*.15)+wind(s,u,id);
 if(h(id+51.)<.20){float g=max(0.,sin(s*.0019+h(id+53.)*6.28));u+=(h(id+55.)-.5)*1.9*g*g*g*g+.02*g*sin(s*.035-T*3.+id);}
 float b=BU*(u*u-.33)+.10*sin(u*5.+s*.002+T*.12);float sway=10.*gust(s)*sin(s*.0011-T*.26);return vec3(p.xy+p.zw*((u*(.80+.20*cos(a))-.12*b*sin(a))*q.x+sway),u*sin(a)+b*cos(a));}
void main(){int i=gl_VertexID/2;float side=float(gl_VertexID%2)*2.-1.,id=float(gl_InstanceID);vec4 q=texelFetch(Q,ivec2(clamp(i,0,int(N)-1),0),0);
 float u=(id+.5)/S*2.-1.+(h(id+2.)-.5)*.8/S;if(h(id+31.)<.07)u*=1.22;
 vec3 p=at(i,u,id);vec2 t=normalize(at(i+1,u,id).xy-at(i-1,u,id).xy+1e-4);float soft=q.y,s=q.w,a=turn(s);
 // light the whole sheet as one curved surface
 float db=2.*BU*u+.5*cos(u*5.+s*.002+T*.12);vec2 tg=vec2(cos(a)-db*sin(a),sin(a)+db*cos(a)),n=normalize(vec2(-tg.y,tg.x));
 float lam=dot(n,normalize(vec2(-.55,.84))),face=lam>0.?lam:-lam*.35,dep=clamp(.5+p.z*.55,0.,1.);
 float glint=pow(face,9.),run=.5+.5*sin(s*.0032-T*.4+h(id+7.)*1.6+u*1.2);
 float lit=(.10+.94*face*face)*mix(.62,1.,dep)*(.72+.56*h(id+11.))*(.78+.34*run);
 vec3 dye=B*mix(vec3(.6,.82,1.),vec3(2.2,1.12,.80),h(id+41.));if(M>.5)dye=B*mix(vec3(.86,.78,.6),vec3(1.05,1.16,3.),h(id+41.));c=mix(A,dye,clamp(lit*1.3,0.,1.));float e=surge(s,u,id)*mix(.35,1.,dep)*mix(1.,.30,soft);c=mix(c,C,clamp(glint*.6*dep*(.5+run*.7)+e*mix(.95,.85,M),0.,1.));
 hw=mix(.62+.42*h(id+3.),2.7,soft)*K*mix(.8,1.18,dep);hw*=1.+.35*min(e,1.);bool aura=M>.5&&mod(id,5.)==1.;if(F>1.5)hw=mix(13.,20.,h(id+3.))*K*(aura?3.4:mix(1.,1.35,M));float ex=hw*(F>1.5?1.9:mix(1.,1.9,soft))+1.;
 al=clamp(q.x*2./(S*2.6*K),.55,1.)*mix(.92,.34,soft)*mix(.5,1.,dep)*min(q.z,1.1)*G*mix(1.,mix(1.,.24,soft),M)*mix(1.,clamp(.22+abs(tg.x)*.8,0.,1.),soft);
 if(F<1.5&&(F<.5)==(p.z>0.))al=0.;
 sf=soft;if(F>1.5){sf=1.;c=M>.5?vec3(1.,.77,.13):mix(B,C,.35);al=mix(1.,mix(.24,.10,M),soft)*min(q.z,1.1)*mix(.060,.105,M)*(.45+2.6*min(e,1.2));if(aura)al*=.36;else if(mod(id,3.)>.5)al=0.;}
 // where the sheet narrows, every second thread fades out, then every fourth, so the rest keep an even gap
 float room=q.x*2./(S*4.2*K);if(mod(id,2.)>.5)al*=smoothstep(.55,1.,room);else if(mod(id,4.)>1.5)al*=smoothstep(.26,.48,room);
 d=side*ex;al2=s;p.xy+=vec2(-t.y,t.x)*d;p.y-=Y;gl_Position=vec4(p.x/R.x*2.-1.,1.-p.y/R.y*2.,0,1);}`;
const fs=`#version 300 es
precision highp float;uniform float D,F,M;in vec3 c;in float al,d,hw,sf,al2;out vec4 o;void main(){if(al<.004)discard;
 float x=d/hw,edge=clamp((hw+.5/D-abs(d))*D,0.,1.),a=al*mix(edge,exp(-x*x*1.6),sf);
 // each thread is round, and spun: a faint twist runs along it
 float ply=.5+.5*sin(al2*1.25+x*2.4),rd=mix(.62+.38*sqrt(max(0.,1.-x*x)),1.,sf);float sh=rd*mix(mix(.70,1.12,ply),1.,sf);vec3 k=c*(M>.5?vec3(pow(sh,.50),pow(sh,.72),pow(sh,1.4)):vec3(sh));
 float n=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+al2)*43758.5453)-.5)/255.;o=vec4(k*a+n*step(.003,a),F>1.5?a*M:a);}`;
// sparks: a few fine specks drifting along with the threads
const vp=common+`out float al;out vec3 c;void main(){float id=float(gl_VertexID),s=mod(h(id+.5)*N+T*(.35+.5*h(id+4.)),N-2.);int i=int(s);float f=fract(s);
 vec4 p=mix(texelFetch(P,ivec2(i,0),0),texelFetch(P,ivec2(i+1,0),0),f),q=texelFetch(Q,ivec2(i,0),0);
 float o=(h(id+8.)+h(id+12.)-1.)*1.9;float gw=gust(s*12.);vec2 z=p.xy+p.zw*o*(q.x+26.)+9.*vec2(sin(T*.4+id),cos(T*.33+id*1.7))+gw*vec2(22.*sin(T*.18+id*.7)+10.*sin(T*.47+h(id+3.)*6.28),7.*cos(T*.29+id*1.3));z.y-=Y;
 float g=h(id+15.);gl_PointSize=(1.5+2.2*g*g)*D*mix(1.,.85,q.y);al=(.38+.5*h(id+19.))*(.75+.25*sin(T*.8+id*2.))*mix(1.,.55,q.y)*min(1.,min(s,N-s)/12.)*mix(1.,.8,M);
 c=mix(B,C,h(id+23.));if(M>.5)c=mix(A,B,.35+.65*h(id+23.));gl_Position=vec4(z.x/R.x*2.-1.,1.-z.y/R.y*2.,0,1);}`;
const fp=`#version 300 es
precision highp float;in float al;in vec3 c;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.,a=al*smoothstep(1.,.35,r);o=vec4(c*a,a);}`;
const NAMES=['P','Q','R','T','Y','N','S','K','F','D','M','G','A','B','C'];
const make=(v,f)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(h));return null}gl.attachShader(p,h)}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(p));return null}const U={};for(const n of NAMES)U[n]=gl.getUniformLocation(p,n);return {p,U}};
const yarn=make(vs,fs),lint=make(vp,fp);if(!yarn||!lint){cv.remove();return}
const each=f=>[yarn,lint].forEach(({p,U})=>{gl.useProgram(p);f(U)});
gl.bindVertexArray(gl.createVertexArray());each(U=>{gl.uniform1i(U.P,0);gl.uniform1i(U.Q,1)});
const tex=[0,1].map(i=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);return t});
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const paint=()=>{const d=dark(),c=TONES[d?'dark':'light'],b=d?0:1;each(U=>{['A','B','C'].forEach((n,i)=>gl.uniform3fv(U[n],c[i]));gl.uniform1f(U.M,b);gl.uniform1f(U.G,POWER[d?'dark':'light'])});gl.clearColor(b,b,b,1)};paint();
let W=0,H=0,D=1,n=0,ys=[],end=0,strands=0,raf=0,t=0,last=0;
// path: [section, how far down it, x across the page, spread, softness 0-1, brightness]. 'line' is the © 2026 row, measured in pixels from its top
const WIDE=[['home',-.10,1.22,.34,0,.8],['home',.13,1.04,.24,0,.9],['home',.36,.885,.11,0,1],['home',.50,.86,.085,0,1],['home',.64,.89,.11,0,1],['home',.86,.955,.17,0,.9],
 ['experience',.02,.86,.22,.55,.75],['experience',.20,.52,.24,1,.85],['experience',.45,.16,.22,1,.6],['experience',.72,.34,.24,1,.7],['capabilities',.05,.78,.20,.75,.85],['capabilities',.60,.88,.20,1,.85],
 ['story',.20,.52,.22,1,.6],['story',.70,.14,.20,1,.27],['education',.30,.30,.22,.9,.85],['about',.05,.80,.20,.9,.8],['about',.60,.90,.18,1,.6],['contact',.04,.74,.16,.8,.75],['contact',.30,.61,.10,.7,.8],['line',-450,.605,.075,.35,.9],['line',-290,.60,.068,.1,1],['line',-165,.53,.064,0,1],['line',-114,.36,.06,0,1],['line',-110,.16,.06,0,1],['line',-120,-.08,.064,0,1]];
const SLIM=WIDE.map(([s,y,x,w,f,b])=>[s,y,s==='home'?x+.10:x,w*1.35,s==='home'?f:Math.max(f,.55),b*(s==='home'?.75:.7)]);SLIM.splice(-7,7,['contact',.30,.86,.16,.9,.5],['line',-300,.62,.14,.5,.8],['line',-110,.40,.12,.1,.9],['line',-52,.16,.075,0,1],['line',-42,-.12,.065,0,1]);
const build=()=>{W=innerWidth;H=cv.clientHeight;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;gl.viewport(0,0,cv.width,cv.height);strands=W<700?28:52;
  const rects={},pts=(W<820?SLIM:WIDE).map(([s,y,x,w,f,b])=>{const r=rects[s]||(rects[s]=(e=>({t:e.getBoundingClientRect().top+scrollY,h:e.offsetHeight}))(s==='line'?main.querySelector('footer'):document.getElementById(s)));return [x*W,r.t+(s==='line'?y:y*r.h),w*Math.min(W,1700),f,b]});
  end=main.getBoundingClientRect().bottom+scrollY;
  // smooth curve (centripetal Catmull-Rom) through the points, then even steps along it
  const raw=[],g=i=>pts[Math.max(0,Math.min(pts.length-1,i))];
  for(let i=0;i<pts.length-1;i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=(p,q)=>Math.max(1,Math.sqrt(Math.hypot(q[0]-p[0],q[1]-p[1]))),t1=k(a,b),t2=t1+k(b,c),t3=t2+k(c,d);
    for(let j=0;j<60;j++){const e=j/60,q=t1+(t2-t1)*e,m=e*e*(3-2*e);raw.push([0,1].map(z=>{const A1=((t1-q)*a[z]+q*b[z])/t1,A2=((t2-q)*b[z]+(q-t1)*c[z])/(t2-t1),A3=((t3-q)*c[z]+(q-t2)*d[z])/(t3-t2),B1=((t2-q)*A1+q*A2)/t2,B2=((t3-q)*A2+(q-t1)*A3)/(t3-t1);return ((t2-q)*B1+(q-t1)*B2)/(t2-t1)}).concat([2,3,4].map(z=>b[z]+(c[z]-b[z])*m)))}}
  raw.push(pts[pts.length-1]);
  const out=[];let acc=0,next=0;for(let i=1;i<raw.length;i++){const a=raw[i-1],b=raw[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(next<=acc+l){const e=l?(next-acc)/l:0;out.push(a.map((v,z)=>v+(b[z]-v)*e).concat(next));next+=12}acc+=l}
  n=Math.min(out.length,gl.getParameter(gl.MAX_TEXTURE_SIZE));const P=new Float32Array(n*4),Q=new Float32Array(n*4);ys=[];
  // smooth the sideways direction, then keep the bundle narrower than each bend so strands never fold over themselves
  const at=i=>out[Math.max(0,Math.min(n-1,i))],box=(f,r)=>out.slice(0,n).map((_,i)=>{let v=0;for(let j=-r;j<=r;j++)v+=f(Math.max(0,Math.min(n-1,i+j)));return v/(2*r+1)});
  const raws=out.slice(0,n).map((_,i)=>{const a=at(i-2),b=at(i+2),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]}),nx=box(i=>raws[i][0],9),ny=box(i=>raws[i][1],9),ang=nx.map((x,i)=>Math.atan2(ny[i],x));
  const cap=ang.map((_,i)=>{let m=1e9;for(let j=-14;j<=14;j++){const q=Math.max(1,Math.min(n-2,i+j)),d=Math.abs(Math.atan2(Math.sin(ang[q+1]-ang[q-1]),Math.cos(ang[q+1]-ang[q-1])));m=Math.min(m,24/Math.max(d,1e-4)*.52)}return Math.min(m,out[i][2])}),sp=box(i=>cap[i],14);
  for(let i=0;i<n;i++){const o=out[i],l=Math.hypot(nx[i],ny[i])||1;P.set([o[0],o[1],nx[i]/l,ny[i]/l],i*4);Q.set([sp[i],o[3],o[4],o[5]],i*4);ys.push([o[1],sp[i]*1.3+160])}
  [P,Q].forEach((d,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,n,1,0,gl.RGBA,gl.FLOAT,d)});
  each(U=>{gl.uniform2f(U.R,W,H);gl.uniform1f(U.N,n);gl.uniform1f(U.S,strands);gl.uniform1f(U.K,W<700?.8:1);gl.uniform1f(U.D,D)});draw();go()};
const on=()=>!document.hidden&&n&&scrollY<end;
const draw=()=>{if(!n)return;gl.clear(gl.COLOR_BUFFER_BIT);const y=scrollY;let a=-1,b=-1;for(let i=0;i<n;i++)if(ys[i][0]>y-ys[i][1]&&ys[i][0]<y+H+ys[i][1]){if(a<0)a=i;b=i}
  if(a<0)return;each(U=>{gl.uniform1f(U.T,t);gl.uniform1f(U.Y,y)});
  // far side of the sheet, then the near side over it, then the sparks. The glow goes over the threads on black and under them on white
  gl.useProgram(yarn.p);for(const f of dark()?[0,1,2]:[2,0,1]){gl.uniform1f(yarn.U.F,f);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,a*2,(b-a+1)*2,strands)}
  gl.useProgram(lint.p);gl.drawArrays(gl.POINTS,0,Math.round(n*(W<700?.35:.6)))};
const frame=now=>{raf=0;t+=Math.min(now-(last||now),50)/1000;last=now;draw();go()};
const go=()=>{if(!raf&&on()&&!still.matches)raf=requestAnimationFrame(frame)};
new ResizeObserver(build).observe(main);let was=root.dataset.theme;new MutationObserver(()=>{if(root.dataset.theme===was)return;was=root.dataset.theme;paint();last=0;draw();go();if(!still.matches)cv.animate([{opacity:0},{opacity:1}],{duration:700,easing:'ease'})}).observe(root,{attributes:true,attributeFilter:['data-theme']});
addEventListener('scroll',()=>{if(still.matches){if(on())draw()}else if(!raf){last=0;go()}},{passive:true});document.addEventListener('visibilitychange',()=>{last=0;go()});still.addEventListener('change',()=>{last=0;draw();go()});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw||cv.clientHeight!==H){rw=innerWidth;build()}});
})();
