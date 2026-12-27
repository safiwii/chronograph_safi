/* Движок света и частиц для «Хронографа»: лучи, дым, конфетти, искры, фейерверки, вспышки. Рисует на <canvas id="fx">. */
(function(){
const cv=document.getElementById("fx"),NO=()=>{};
if(!cv){window.FX=new Proxy({},{get:()=>NO});return}
const g=cv.getContext("2d"),W=cv.width,H=cv.height,R=Math.random,PI=Math.PI,main=document.getElementById("main");
let P=[],beams=[],smoke=false,motes=false,fl=[],ts=1,tsT=0,q=1,running=false,last=0,acc=0,nf=0,shK=0,shT=0,shD=1,aimX=null,clock=0,spS=0,spM=0,rainT=0,rainRate=0,rainAcc=0;
const tint=(c,r,st)=>{const k=document.createElement("canvas");k.width=k.height=r*2;const x=k.getContext("2d"),gr=x.createRadialGradient(r,r,0,r,r,r);st.forEach(s=>gr.addColorStop(s[0],"rgba(255,255,255,"+s[1]+")"));x.fillStyle=gr;x.fillRect(0,0,r*2,r*2);x.globalCompositeOperation="source-in";x.fillStyle=c;x.fillRect(0,0,r*2,r*2);return k};
const GL={},gl=c=>GL[c]||(GL[c]=tint(c,32,[[0,1],[.3,.5],[1,0]])),SM=tint("#cfd8e8",64,[[0,.5],[1,0]]);
const hex2=(h,a)=>{const n=parseInt(h.slice(1),16);return "rgba("+(n>>16)+","+((n>>8)&255)+","+(n&255)+","+a+")"};
const add=p=>{if(P.length<1600*q)P.push(p);kick()};
function spark(x,y,vx,vy,col,l,sz,gv){add({t:"s",x,y,px:x,py:y,vx,vy,col,l,L:l,sz,gv:gv==null?420:gv})}
function sparks(x,y,n,col,o){o=o||{};n=Math.ceil(n*q);for(let i=0;i<n;i++){const a=o.up?-PI/2+(R()-.5)*1.6:R()*PI*2,s=(o.sp||260)*(.3+R());spark(x,y,Math.cos(a)*s,Math.sin(a)*s,col,.5+R()*.9,1.5+R()*2.5,o.g)}}
function flash(x,y,s){fl.push({x,y,s,l:.4,L:.4});kick()}
function burst(x,y,col){sparks(x,y,70,col,{sp:420});sparks(x,y,40,"#fff6c8",{sp:300});flash(x,y,380)}
function firework(x,y,col){add({t:"r",sx:x+(R()-.5)*160,sy:H+10,tx:x,ty:y,l:.7,L:.7,col,x:x,y:H,px:x,py:H})}
function explode(p){const cs=[p.col,"#ffd76a","#fff6c8"];for(let i=0;i<Math.ceil(90*q);i++){const a=R()*PI*2,s=120+R()*300;spark(p.tx,p.ty,Math.cos(a)*s,Math.sin(a)*s,cs[(R()*3)|0],1+R()*.9,1.5+R()*2,260)}flash(p.tx,p.ty,420)}
function confetti(n,x,y,spread,speed,dir){n=Math.ceil(n*q);const cs=["#e8b73a","#ffd76a","#e0513f","#3aa7a3","#9a7be0","#ffffff"];for(let i=0;i<n;i++){const a=(dir==null?-PI/2:dir)+(R()-.5)*spread,s=speed*(.4+R()*.8);add({t:"c",x:x+(R()-.5)*30,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,rot:R()*6,sp:(R()-.5)*8,fl:R()*6,fs:6+R()*8,w:10+R()*8,h:16+R()*10,col:cs[(R()*cs.length)|0],ph:R()*6,l:7+R()*2,L:9})}}
function embers(x,y,n){n=Math.ceil(n*q);for(let i=0;i<n;i++)spark(x+(R()-.5)*60,y,(R()-.5)*160,-R()*160,R()<.5?"#9a8f86":"#ff9a4a",1.5+R()*1.2,2+R()*2,-40)}
function puff(x,y){for(let i=0;i<5;i++)add({t:"m",x:x+(R()-.5)*60,y,vx:(R()-.5)*30,vy:-30-R()*40,r:40+R()*30,gr:30,a:.35,l:2.4,L:2.4})}
function step(dt){clock+=dt;
 for(let i=P.length-1;i>=0;i--){const p=P[i];p.l-=dt;if(p.l<=0){if(p.t==="r")explode(p);P.splice(i,1);continue}
  if(p.t==="s"){p.px=p.x;p.py=p.y;p.vx*=1-1.4*dt;p.vy=p.vy*(1-1.4*dt)+p.gv*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
  else if(p.t==="c"){p.vx*=1-.9*dt;p.vy=Math.min(p.vy+320*dt,230);p.x+=(p.vx+Math.sin(clock*2.2+p.ph)*40)*dt;p.y+=p.vy*dt;p.rot+=p.sp*dt;p.fl+=p.fs*dt;if(p.y>H+30)p.l=0}
  else if(p.t==="r"){const k=1-p.l/p.L,e=1-(1-k)*(1-k);p.px=p.x;p.py=p.y;p.x=p.sx+(p.tx-p.sx)*e;p.y=p.sy+(p.ty-p.sy)*e}
  else{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t==="m")p.r+=p.gr*dt}}
 if(smoke&&(spS+=dt)>.35){spS=0;add({t:"m",x:R()*W,y:H*(.55+R()*.5),vx:20+R()*20,vy:-8,r:120+R()*80,gr:12,a:.16,l:9,L:9})}
 if(motes&&(spM+=dt)>.08){spM=0;add({t:"d",x:R()*W,y:H+10,vx:(R()-.5)*20,vy:-40-R()*40,col:"#ffd76a",l:6,L:6,sz:1.5+R()*2})}
 if(rainT>0){rainT-=dt;rainAcc+=rainRate*q*dt;while(rainAcc>=1){rainAcc--;confetti(1,R()*W,-20,1.2,60,PI/2)}}
 beams.forEach(b=>{b.a=aimX!=null?b.a+(Math.atan2(aimX+b.off-b.x,H)-b.a)*Math.min(1,2.4*dt):b.base+Math.sin(clock*b.sp+b.ph)*b.amp;
  if(R()<.6){const t=200+R()*900,lat=(R()*2-1)*b.w*t*.9;add({t:"d",x:b.x+Math.sin(b.a)*t+Math.cos(b.a)*lat,y:-40+Math.cos(b.a)*t-Math.sin(b.a)*lat,vx:(R()-.5)*8,vy:(R()-.5)*8,col:"#ffffff",l:3,L:3,sz:1.6})}});
 fl.forEach(f=>f.l-=dt);fl=fl.filter(f=>f.l>0)}
function drawBeam(b){const ox=b.x,oy=-40,a=b.a,L=1600,sx=Math.sin(a),cy=Math.cos(a);
 [[1,.11],[.62,.13],[.3,.2]].forEach(k=>{const w=b.w*k[0],al=k[1],gr=g.createLinearGradient(ox,oy,ox+sx*L,oy+cy*L);gr.addColorStop(0,hex2(b.col,al*1.6));gr.addColorStop(.6,hex2(b.col,al*.7));gr.addColorStop(1,hex2(b.col,0));g.fillStyle=gr;g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+Math.sin(a-w)*L,oy+Math.cos(a-w)*L);g.lineTo(ox+Math.sin(a+w)*L,oy+Math.cos(a+w)*L);g.closePath();g.fill()});
 if(cy>.25){const t=(H-40-oy)/cy,ex=ox+sx*t;g.save();g.translate(ex,H-40);g.scale(1,.26);g.globalAlpha=.6;g.drawImage(gl(b.col),-280,-280,560,560);g.restore()}}
function draw(){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.globalCompositeOperation="source-over";
 P.forEach(p=>{if(p.t!=="m")return;g.globalAlpha=p.a*Math.min(1,p.l/p.L*3,(p.L-p.l)*2);g.drawImage(SM,p.x-p.r,p.y-p.r,p.r*2,p.r*2)});
 g.globalCompositeOperation="lighter";g.globalAlpha=1;beams.forEach(drawBeam);
 P.forEach(p=>{if(p.t==="s"){g.globalAlpha=Math.min(1,p.l/p.L*1.8);g.strokeStyle=p.col;g.lineWidth=p.sz;g.beginPath();g.moveTo(p.px,p.py);g.lineTo(p.x,p.y);g.stroke();const s=p.sz*7;g.drawImage(gl(p.col),p.x-s/2,p.y-s/2,s,s)}
  else if(p.t==="r"){g.globalAlpha=1;g.strokeStyle="#fff6c8";g.lineWidth=3;g.beginPath();g.moveTo(p.px,p.py);g.lineTo(p.x,p.y);g.stroke();g.drawImage(gl("#ffd76a"),p.x-18,p.y-18,36,36)}
  else if(p.t==="d"){g.globalAlpha=Math.min(.5,p.l/p.L)*.8;const s=(p.sz||2)*5;g.drawImage(gl(p.col||"#ffffff"),p.x-s/2,p.y-s/2,s,s)}});
 g.globalCompositeOperation="source-over";
 P.forEach(p=>{if(p.t!=="c")return;const c=Math.cos(p.fl);g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.scale(1,c);g.globalAlpha=Math.min(1,p.l/1.2)*(.55+.45*Math.abs(c));g.fillStyle=p.col;g.fillRect(-p.w/2,-p.h/2,p.w,p.h);if(Math.abs(c)>.93){g.fillStyle="#fff";g.globalAlpha*=.7;g.fillRect(-p.w/2,-p.h/2,p.w,3)}g.restore()});
 g.globalCompositeOperation="lighter";
 fl.forEach(f=>{const k=f.l/f.L;g.globalAlpha=k;g.drawImage(gl("#ffffff"),f.x-f.s*k,f.y-f.s*k,f.s*2*k,f.s*2*k);g.fillStyle="#fff";g.fillRect(f.x-f.s*k*1.4,f.y-1,f.s*k*2.8,2)});
 g.globalAlpha=1;g.globalCompositeOperation="source-over"}
function loop(t){const real=Math.min(.05,(t-last)/1000);last=t;
 if(tsT>0){tsT-=real;if(tsT<=0)ts=1}else if(ts<1)ts=Math.min(1,ts+3*real);
 acc+=real;if(++nf>=60){const av=acc/60;if(av>.034)q=Math.max(.35,q*.75);else if(av<.02&&q<1)q=Math.min(1,q*1.15);acc=0;nf=0}
 step(real*ts);draw();
 if(shT>0){shT-=real;const k=shK*Math.max(0,shT/shD),o="translate("+((R()-.5)*k).toFixed(1)+"px,"+((R()-.5)*k).toFixed(1)+"px)";if(main)main.style.transform=o;cv.style.transform=o}else if(main&&main.style.transform){main.style.transform="";cv.style.transform=""}
 if(P.length||beams.length||smoke||motes||fl.length||rainT>0||shT>0)requestAnimationFrame(loop);else{running=false;g.clearRect(0,0,W,H)}}
function kick(){if(!running){running=true;last=performance.now();requestAnimationFrame(loop)}}
window.FX={sparks,burst,firework,confetti,embers,puff,flash,
 smoke:v=>{smoke=v;kick()},motes:v=>{motes=v;kick()},
 beams:l=>{beams=l.map(b=>({x:b.x,base:b.base||0,amp:b.amp==null?.4:b.amp,sp:b.sp||1,ph:b.ph||0,w:b.w||.09,col:b.col||"#ffe9b8",off:b.off||0,a:b.base||0}));aimX=null;kick()},
 aim:x=>{aimX=x;kick()},rain:(s,r)=>{rainT=s;rainRate=r;kick()},shake:(p,d)=>{shK=p;shT=d;shD=d;kick()},slow:s=>{ts=.3;tsT=s;kick()},
 reset:()=>{P=[];beams=[];smoke=false;motes=false;fl=[];rainT=0;aimX=null}};
})();
