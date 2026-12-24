/* Aléa : animations */

(()=>{
/* ---------- planche de Galton : l'aléa qui dessine la loi normale ---------- */
const cv=document.getElementById('galton');
if(cv){const cx=cv.getContext('2d');const R=11,N=R+1;let W,H,sx,sy,top,bins,balls=[],t0=0,last=0,dpr=1;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){dpr=window.devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);sx=Math.min(W*0.85/N,34);sy=Math.min((H*0.5)/R,20);top=18}
function reset(){bins=new Array(N).fill(0);balls=[]}
size();reset();addEventListener('resize',size);
function px(k,row){return W/2+(k-row/2)*sx}
function spawn(){balls.push({row:0,k:0,p:0,x:px(0,0),y:top})}
function stepBall(b,dt){b.p+=dt*0.007;if(b.p>=1){b.p=0;b.k+=b.d;b.row++;b.d=Math.random()<.5?0:1;if(b.row>=R){bins[b.k]++;b.dead=1;lastK=b.k}}
const x0=px(b.k,b.row),x1=px(b.k+b.d,b.row+1),e=b.p<.5?2*b.p*b.p:1-Math.pow(-2*b.p+2,2)/2;b.x=x0+(x1-x0)*e;b.y=top+(b.row+b.p)*sy}
let lastK=-1;
function draw(){cx.clearRect(0,0,W,H);
const base=H-12,bw=sx*0.78,maxH=base-(top+R*sy)-14,mx=Math.max(8,...bins);
// courbe de Gauss théorique
cx.strokeStyle='rgba(255,255,255,.28)';cx.lineWidth=2.5;cx.beginPath();
for(let i=0;i<=120;i++){const u=-0.6+i/120*(N+0.2);const x=W/2+(u-R/2)*sx;const z=(u-R/2)/Math.sqrt(R/4);const y=base-maxH*Math.exp(-z*z/2);i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke();
// barres
for(let k=0;k<N;k++){const h=maxH*bins[k]/mx;cx.fillStyle=k===lastK?'rgba(217,97,47,.85)':'rgba(255,255,255,.18)';cx.fillRect(W/2+(k-R/2)*sx-bw/2,base-h,bw,h)}
cx.fillStyle='rgba(255,255,255,.25)';cx.fillRect(W/2-(N/2)*sx,base,N*sx,2);
// clous
cx.fillStyle='rgba(255,255,255,.35)';for(let r=1;r<=R;r++)for(let k=0;k<r;k++){cx.beginPath();cx.arc(px(k+.5,r),top+r*sy-sy*.5,2,0,7);cx.fill()}
// billes
for(const b of balls){cx.fillStyle='#d9612f';cx.beginPath();cx.arc(b.x,b.y,5,0,7);cx.fill()}}
function loop(ts){const dt=Math.min(40,ts-(last||ts));last=ts;
if(ts-t0>140){t0=ts;balls.push({row:0,k:0,p:0,d:Math.random()<.5?0:1,x:px(0,0),y:top})}
for(const b of balls)stepBall(b,dt);balls=balls.filter(b=>!b.dead);
if(Math.max(...bins)>60)reset();draw();requestAnimationFrame(loop)}
if(reduce){for(let i=0;i<400;i++){let k=0;for(let r=0;r<R;r++)k+=Math.random()<.5?0:1;bins[k]++}draw()}else requestAnimationFrame(loop);}

/* ---------- apparitions au défilement ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('reveal');io.observe(el)});


})();

(()=>{const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SUN='#d9612f',W1='rgba(255,255,255,';
const ex=m=>-Math.log(1-Math.random())*m;
function setup(id,draw){const cv=document.getElementById(id);if(!cv)return;const cx=cv.getContext('2d');let W,H,vis=false,last=0;
const size=()=>{const d=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};size();addEventListener('resize',size);
new IntersectionObserver(e=>{vis=e[0].isIntersecting},{threshold:.05}).observe(cv);
const st={};const loop=ts=>{const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;if(vis||reduce)draw(cx,W,H,dt,st);if(!reduce)requestAnimationFrame(loop)};
if(reduce){for(let i=0;i<600;i++)draw(cx,W,H,.05,st,true);draw(cx,W,H,0,st)}else requestAnimationFrame(loop)}

/* 1. File d'attente : simulation à événements discrets (arrivées et services exponentiels) */
setup('v-queue',(cx,W,H,dt,s,silent)=>{if(!s.init){Object.assign(s,{init:1,t:0,na:ex(1.1),q:[],srv:null,se:0,out:[],hist:[],hs:0,served:0,wsum:0});}
s.t+=dt;const sx=W-60,sy=H*0.42,lane=y=>y;
if(s.t>=s.na){s.q.push({x:-10,y:sy,ta:s.t});s.na=s.t+ex(1.1)}
if(!s.srv&&s.q.length&&s.q[0].x>=sx-41){s.srv=s.q.shift();s.se=s.t+ex(1.0);s.wsum+=s.t-s.srv.ta;s.served++}
if(s.srv){s.srv.x+=(sx-s.srv.x)*Math.min(1,dt*8);if(s.t>=s.se){s.out.push(s.srv);s.srv=null}}
s.q.forEach((c,i)=>{const tx=sx-40-i*15;c.x+=(Math.min(tx,c.x+dt*220)-c.x)});
s.out.forEach(c=>{c.x+=dt*120;c.y-=dt*90});s.out=s.out.filter(c=>c.y>-10);
s.hs+=dt;if(s.hs>.25){s.hs=0;s.hist.push(s.q.length);if(s.hist.length>120)s.hist.shift()}
if(silent)return;cx.clearRect(0,0,W,H);
cx.strokeStyle=W1+'.25)';cx.lineWidth=2;cx.strokeRect(sx-16,sy-22,44,44);cx.fillStyle=W1+'.55)';cx.font='15px Caveat, cursive';cx.fillText('guichet',sx-14,sy+40);
for(const c of s.q){cx.fillStyle=W1+'.85)';cx.beginPath();cx.arc(c.x,c.y,6,0,7);cx.fill()}
if(s.srv){cx.fillStyle=SUN;cx.beginPath();cx.arc(s.srv.x+6,sy,7,0,7);cx.fill()}
for(const c of s.out){cx.fillStyle=W1+'.3)';cx.beginPath();cx.arc(c.x,c.y,5,0,7);cx.fill()}
const by=H-8,bh=H*0.3,m=Math.max(6,...s.hist);cx.strokeStyle=SUN;cx.lineWidth=2;cx.beginPath();
s.hist.forEach((v,i)=>{const x=i/(119)*W,y=by-v/m*bh;i?cx.lineTo(x,y):cx.moveTo(x,y)});cx.stroke();
cx.fillStyle=W1+'.5)';cx.fillText('longueur de la file',4,by-bh-4);
const el=document.getElementById('q-stat');if(el&&s.served>2)el.textContent='Attente moyenne simulée : '+(s.wsum/s.served).toFixed(1)+' unités de temps';});

/* 2. Processus de Poisson : arrivées et histogramme des écarts */
setup('v-poisson',(cx,W,H,dt,s,silent)=>{if(!s.init){Object.assign(s,{init:1,t:0,nx:ex(.5),ev:[],lastT:0,bins:new Array(16).fill(0),n:0})}
s.t+=dt;while(s.t>=s.nx){const g=s.nx-s.lastT;s.lastT=s.nx;s.ev.push(s.nx);const b=Math.floor(g/0.2);if(b<16)s.bins[b]++;s.n++;s.nx+=ex(.5)}
if(s.n>900){s.bins.fill(0);s.n=0}
const span=6;s.ev=s.ev.filter(e=>s.t-e<span);if(silent)return;cx.clearRect(0,0,W,H);
const ty=34;cx.strokeStyle=W1+'.3)';cx.lineWidth=2;cx.beginPath();cx.moveTo(0,ty);cx.lineTo(W,ty);cx.stroke();
for(const e of s.ev){const x=W-(s.t-e)/span*W;cx.strokeStyle=SUN;cx.lineWidth=3;cx.beginPath();cx.moveTo(x,ty-14);cx.lineTo(x,ty+14);cx.stroke()}
const by=H-10,bh=H-80,bw=W/16,m=Math.max(1,...s.bins);
for(let k=0;k<16;k++){const h=bh*s.bins[k]/m;cx.fillStyle=W1+'.2)';cx.fillRect(k*bw+2,by-h,bw-4,h)}
if(s.n>20){const tot=s.n,lam=2;cx.strokeStyle=W1+'.75)';cx.lineWidth=2;cx.beginPath();
for(let i=0;i<=80;i++){const x=i/80*W,g=x/W*3.2,p=tot*(Math.exp(-lam*g)-Math.exp(-lam*(g+0.2)));const y=by-bh*p/m;i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}
cx.fillStyle=W1+'.5)';cx.font='15px Caveat, cursive';cx.fillText('temps',W-40,ty+30);cx.fillText('écart entre deux arrivées →',4,by-bh-6)});

/* 3. Monte Carlo : trajectoires et fourchette 5 %–95 % */
setup('v-fan',(cx,W,H,dt,s,silent)=>{const T=60;if(!s.init||s.paths.length>=70){Object.assign(s,{init:1,paths:[],cur:null,k:0,acc:0})}
s.acc+=dt;while(s.acc>0.012){s.acc-=0.012;if(!s.cur){s.cur=[0];}const v=s.cur[s.cur.length-1]+0.025+(Math.random()-.5)*1.1;s.cur.push(v);if(s.cur.length>T){s.paths.push(s.cur);s.cur=null}}
if(silent)return;cx.clearRect(0,0,W,H);const y0=H*0.6,sc=H/17,X=i=>i/T*W,Y=v=>y0-v*sc;
if(s.paths.length>=10){const lo=[],hi=[],md=[];for(let i=0;i<=T;i++){const a=s.paths.map(p=>p[i]).sort((a,b)=>a-b);lo.push(a[Math.floor(.05*(a.length-1))]);hi.push(a[Math.ceil(.95*(a.length-1))]);md.push(a[Math.floor(a.length/2)])}
cx.fillStyle='rgba(217,97,47,.42)';cx.beginPath();hi.forEach((v,i)=>i?cx.lineTo(X(i),Y(v)):cx.moveTo(X(i),Y(v)));for(let i=T;i>=0;i--)cx.lineTo(X(i),Y(lo[i]));cx.fill();
cx.strokeStyle=SUN;cx.lineWidth=2.5;cx.beginPath();md.forEach((v,i)=>i?cx.lineTo(X(i),Y(v)):cx.moveTo(X(i),Y(v)));cx.stroke()}
cx.lineWidth=1;for(const p of s.paths){cx.strokeStyle=W1+'.07)';cx.beginPath();p.forEach((v,i)=>i?cx.lineTo(X(i),Y(v)):cx.moveTo(X(i),Y(v)));cx.stroke()}
if(s.cur){cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();s.cur.forEach((v,i)=>i?cx.lineTo(X(i),Y(v)):cx.moveTo(X(i),Y(v)));cx.stroke()}
cx.fillStyle=W1+'.5)';cx.font='15px Caveat, cursive';cx.fillText(s.paths.length+' trajectoires',6,16)});
})();
