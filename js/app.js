const TAU=6.2832,RM=matchMedia('(prefers-reduced-motion:reduce)'),R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.random()*a.length|0];
const jag=(a,b,x,y,d)=>{let p=[[a,b],[x,y]];for(let i=0;i<5;i++){const q=[p[0]];for(let j=1;j<p.length;j++){const u=p[j-1],v=p[j],l=Math.hypot(v[0]-u[0],v[1]-u[1])||1,o=R(-d,d)*l;q.push([(u[0]+v[0])/2-(v[1]-u[1])/l*o,(u[1]+v[1])/2+(v[0]-u[0])/l*o],v)}p=q;d*=.82}return p};
const ln=(c,p,col,w,sc,b)=>{c.beginPath();p.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));c.strokeStyle=col;c.lineWidth=w;c.shadowColor=sc||col;c.shadowBlur=b||0;c.stroke();c.shadowBlur=0};
const glow=(c,x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const star=(c,x,y,r,n,k)=>{c.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,d=i%2?r*k:r;c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}c.closePath()};
const FX={
yuji:(c,t,dt,W,T,S,on)=>{S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(70,150);S.b=[];const k=R(3,6)|0;for(let i=0;i<k;i++){const x=W*R(.2,.8),y=T*R(.2,.75),a=R(0,TAU),l=W*R(.25,.6);S.b.push(jag(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l,.28))}if(Math.random()<.45){S.r=[W*R(.3,.7),T*R(.3,.6),0];S.s=(S.s||[]).concat(Array.from({length:8},()=>({x:S.r[0],y:S.r[1],a:R(0,TAU),v:R(2,6),l:1})))}}
 (S.b||[]).forEach(p=>{ln(c,p,'rgba(255,30,30,.9)',8,'#f00',16);ln(c,p,'#05000a',3.6);ln(c,p,'rgba(255,90,90,.7)',.9)});
 if(S.r){S.r[2]+=dt/260;if(S.r[2]>1)S.r=0;else{const k=1-S.r[2];c.beginPath();c.arc(S.r[0],S.r[1],S.r[2]*W*.35,0,TAU);c.strokeStyle=`rgba(20,0,10,${k})`;c.lineWidth=7;c.stroke();c.strokeStyle=`rgba(255,40,40,${.8*k})`;c.lineWidth=2;c.stroke()}}
 S.s=(S.s||[]).filter(s=>s.l>0);S.s.forEach(s=>{s.x+=Math.cos(s.a)*s.v;s.y+=Math.sin(s.a)*s.v;s.l-=dt/450;c.fillStyle=`rgba(255,${40+s.l*90|0},40,${s.l})`;c.fillRect(s.x,s.y,3,3)})},
nobara:(c,t,dt,W,T,S,on)=>{const N=S.N=S.N||[],Rg=S.R=S.R||[];S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(110,220);const e=R(0,TAU),tx=W*R(.3,.7),ty=T*R(.25,.65),d=Math.hypot(W,T)*.6;N.push({x:tx+Math.cos(e)*d,y:ty+Math.sin(e)*d,tx,ty,a:e+Math.PI,s:0,l:1})}
 N.forEach(n=>{if(!n.s){n.x+=Math.cos(n.a)*dt*1.1;n.y+=Math.sin(n.a)*dt*1.1;if(Math.hypot(n.tx-n.x,n.ty-n.y)<dt*1.2){n.s=1;n.x=n.tx;n.y=n.ty;Rg.push({x:n.tx,y:n.ty,r:0})}}else n.l-=dt/1100;
  c.save();c.translate(n.x,n.y);c.rotate(n.a);c.globalAlpha*=Math.max(n.l,0);c.fillStyle='#cfd4e2';c.fillRect(-10,-1.3,17,2.6);c.fillRect(-13,-3.4,3.5,6.8);c.beginPath();c.moveTo(7,-1.3);c.lineTo(13,0);c.lineTo(7,1.3);c.fill();c.restore()});
 S.N=N.filter(n=>n.l>0);S.R=Rg.filter(r=>(r.r+=dt/380)<1);S.R.forEach(r=>{c.beginPath();c.arc(r.x,r.y,r.r*W*.22,0,TAU);c.strokeStyle=`rgba(255,110,190,${1-r.r})`;c.lineWidth=3;c.stroke()})},
gojo:(c,t,dt,W,T,S)=>{const cx=W/2,cy=T*.56,pt=S.p=S.p||Array.from({length:70},()=>({a:R(0,TAU),r:R(.05,.6)*W,v:R(.8,1.8)}));c.globalCompositeOperation='lighter';
 pt.forEach(p=>{const pa=p.a,pr=p.r;p.a+=dt*.004*p.v*(1.4-pr/W);p.r-=dt*.02*p.v;if(p.r<6){p.r=R(.4,.6)*W;p.a=R(0,TAU)}c.beginPath();c.moveTo(cx+Math.cos(pa)*pr,cy+Math.sin(pa)*pr*.8);c.lineTo(cx+Math.cos(p.a)*p.r,cy+Math.sin(p.a)*p.r*.8);c.strokeStyle='rgba(120,200,255,.85)';c.lineWidth=2;c.stroke()});
 glow(c,cx,cy,W*.14,'80,170,255',.9);glow(c,cx,cy,W*.05,'255,255,255',1);
 S.k=(S.k||0)+dt;if(S.k>2800){S.k=0;S.rd=0}if(S.rd!==undefined&&S.rd<1){S.rd+=dt/500;const r=S.rd*W*.55,k=1-Math.min(S.rd,1);c.beginPath();c.arc(cx,cy,r,0,TAU);c.strokeStyle=`rgba(255,70,100,${k})`;c.lineWidth=5;c.stroke();glow(c,cx,cy,W*.2*k+1,'255,60,90',.8);for(let i=0;i<14;i++){const a=i*TAU/14;c.beginPath();c.moveTo(cx+Math.cos(a)*r*.6,cy+Math.sin(a)*r*.6);c.lineTo(cx+Math.cos(a)*r*1.05,cy+Math.sin(a)*r*1.05);c.strokeStyle=`rgba(255,120,140,${k})`;c.lineWidth=2;c.stroke()}}},
orihime:(c,t,dt,W,T,S)=>{const F=S.f=S.f||Array.from({length:6},(_,i)=>({a:i*TAU/6,h:[]}));c.globalCompositeOperation='lighter';
 F.forEach((f,i)=>{f.a+=dt*.0016;const x=W/2+Math.cos(f.a)*W*.38,y=T*.5+Math.sin(f.a*1.3+i)*T*.28;f.x=x;f.y=y;f.h.push([x,y]);if(f.h.length>16)f.h.shift();f.h.forEach((p,j)=>glow(c,p[0],p[1],3+j*.3,'255,215,110',j/32));
  const w=Math.sin(t*.03+i)*.6;c.fillStyle='rgba(255,245,210,.55)';[-1,1].forEach(s=>{c.beginPath();c.ellipse(x+s*7,y-3,7,3.2,s*(.6+w),0,TAU);c.fill()});glow(c,x,y,11,'255,220,120',.95);glow(c,x,y,4,'255,255,255',1)});
 c.beginPath();[0,2,4,0].forEach((k,i)=>c[i?'lineTo':'moveTo'](F[k].x,F[k].y));c.strokeStyle='rgba(255,215,110,.45)';c.lineWidth=2;c.stroke();c.fillStyle='rgba(255,215,110,.06)';c.fill()},
killua:(c,t,dt,W,T,S,on)=>{S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(45,110);S.b=[];S.f=.16;const k=R(2,4)|0;for(let i=0;i<k;i++){const x=W*R(.1,.9),y=T*R(.05,.9),a=R(0,TAU),l=W*R(.3,.7),m=jag(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l,.22);S.b.push(m);for(let j=0;j<2;j++){const q=m[R(4,m.length-4)|0],b=a+R(-1,1);S.b.push(jag(q[0],q[1],q[0]+Math.cos(b)*l*.4,q[1]+Math.sin(b)*l*.4,.25))}}}
 if(S.f>0){c.fillStyle=`rgba(190,170,255,${S.f})`;c.fillRect(0,0,W,T);S.f-=dt/400}
 c.globalCompositeOperation='lighter';(S.b||[]).forEach(p=>{ln(c,p,'rgba(150,120,255,.9)',6,'#8b6cff',18);ln(c,p,'#fff',1.8)})},
luffy:(c,t,dt,W,T,S,on)=>{const U=S.u=S.u||[];S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(60,120);U.push({x:W*R(.1,.9),y:T*R(.7,1),r:R(12,22),l:1,vx:R(-.02,.02)})}
 U.forEach(u=>{u.y-=dt*.07;u.x+=u.vx*dt;u.r+=dt*.02;u.l-=dt/1300;glow(c,u.x,u.y,u.r,'255,225,225',Math.max(u.l,0)*.8)});S.u=U.filter(u=>u.l>0);
 S.m=(S.m||0)-dt;if(S.m<=0&&on){S.m=R(900,1400);S.s={x:W*R(.2,.8),y:T*R(.2,.6),k:0}}
 if(S.s){const s=S.s;s.k+=dt/420;if(s.k>1)S.s=0;else{star(c,s.x,s.y,W*.14*Math.min(s.k*4,1),9,.5);c.fillStyle=`rgba(255,60,60,${1-s.k})`;c.fill();c.strokeStyle=`rgba(255,255,255,${1-s.k})`;c.lineWidth=3;c.stroke()}}},
chopper:(c,t,dt,W,T,S,on)=>{const X=S.x=S.x||[];S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(110,200);X.push({x:W*R(.08,.92),y:T+10,s:R(7,14),p:R(0,TAU),l:1,c:P(['255,150,190','255,255,255','255,120,170'])})}
 X.forEach(k=>{k.y-=dt*.08;k.l-=dt/2200;k.p+=dt*.004;const s=k.s;c.save();c.translate(k.x+Math.sin(k.p)*14,k.y);c.rotate(Math.sin(k.p)*.4);c.globalAlpha*=Math.min(k.l*2,1);c.shadowColor=`rgb(${k.c})`;c.shadowBlur=10;c.fillStyle=`rgb(${k.c})`;c.beginPath();c.roundRect(-s/3,-s,s*2/3,s*2,s/4);c.roundRect(-s,-s/3,s*2,s*2/3,s/4);c.fill();c.restore()});S.x=X.filter(k=>k.l>0);
 S.t=S.t||Array.from({length:12},()=>({x:R(0,W),y:R(0,T),p:R(0,TAU)}));S.t.forEach(s=>{const a=Math.max(0,Math.sin(t*.006+s.p));c.save();c.globalAlpha*=a;c.fillStyle='#fff';star(c,s.x,s.y,7*a,4,.25);c.fill();c.restore()})},
robin:(c,t,dt,W,T,S,on)=>{const F=S.f=S.f||[];S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(130,260);F.push({x:W*R(.1,.9),y:T*R(.1,.85),a:R(0,TAU),s:R(.7,1.3),k:0,c:P(['45,212,191','150,235,255','192,132,252','255,255,255'])})}
 c.globalCompositeOperation='lighter';F.forEach(f=>{f.k+=dt/1500;f.a+=dt*.001;f.y+=dt*.01;const g=Math.min(f.k*5,1),al=f.k>.7?(1-f.k)/.3:1,r=16*f.s*g;c.save();c.translate(f.x,f.y);c.rotate(f.a);c.shadowColor=`rgb(${f.c})`;c.shadowBlur=12;c.fillStyle=`rgba(${f.c},${.85*al})`;for(let i=0;i<5;i++){c.rotate(TAU/5);c.beginPath();c.ellipse(0,-r*.7,r*.38,r*.7,0,0,TAU);c.fill()}c.fillStyle=`rgba(255,255,255,${al})`;c.beginPath();c.arc(0,0,r*.22,0,TAU);c.fill();c.restore()});S.f=F.filter(f=>f.k<1);
 S.x=(S.x||0)-dt;if(S.x<=0&&on){S.x=R(1600,2600);S.q=1}if(S.q>0){S.q-=dt/350;const a=Math.max(S.q,0),x=W/2,y=T*.5,d=W*.3;c.strokeStyle=`rgba(190,140,255,${a})`;c.lineWidth=5;c.shadowColor='#b48cff';c.shadowBlur=14;c.beginPath();c.moveTo(x-d,y-d);c.lineTo(x+d,y+d);c.moveTo(x+d,y-d);c.lineTo(x-d,y+d);c.stroke()}},
alphonse:(c,t,dt,W,T,S,on)=>{const cx=W/2,cy=T*.62,r=W*.36,B=S.b=S.b||[],H=S.h=S.h||[];c.globalCompositeOperation='lighter';
 c.save();c.translate(cx,cy);c.scale(1,.55);c.rotate(t*.0007);c.strokeStyle='rgba(150,220,255,.9)';c.shadowColor='#7fd6ff';c.shadowBlur=14;c.lineWidth=2.5;[1,.88].forEach(k=>{c.beginPath();c.arc(0,0,r*k,0,TAU);c.stroke()});[0,Math.PI].forEach(o=>{c.beginPath();for(let i=0;i<=3;i++){const a=i*TAU/3+o;c.lineTo(Math.cos(a)*r*.88,Math.sin(a)*r*.88)}c.stroke()});for(let i=0;i<24;i++){const a=i*TAU/24;c.beginPath();c.moveTo(Math.cos(a)*r*.94,Math.sin(a)*r*.94);c.lineTo(Math.cos(a)*r,Math.sin(a)*r);c.stroke()}c.restore();
 S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(70,150);const a=R(0,TAU),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.55;B.push({p:jag(x,y,x+R(-40,40),y-R(50,130),.3),l:1});H.push({x:cx+R(-r,r),y:cy+R(-8,8),v:R(.03,.07),a:R(0,TAU),s:R(4,9),l:1})}
 B.forEach(b=>{b.l-=dt/220;if(b.l>0){ln(c,b.p,`rgba(130,210,255,${b.l})`,4,'#7fd6ff',12);ln(c,b.p,`rgba(255,255,255,${b.l})`,1.3)}});S.b=B.filter(b=>b.l>0);
 H.forEach(h=>{h.y-=dt*h.v;h.a+=dt*.004;h.l-=dt/1400;c.save();c.translate(h.x,h.y);c.rotate(h.a);c.fillStyle=`rgba(190,205,225,${Math.max(h.l,0)})`;c.fillRect(-h.s/2,-h.s/2.6,h.s,h.s/1.3);c.restore()});S.h=H.filter(h=>h.l>0)},
levi:(c,t,dt,W,T,S,on)=>{const Z=S.z=S.z||[];S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(900,1500);const cx=W*R(.3,.7),cy=T*R(.3,.65);for(let i=0;i<3;i++)Z.push({d:i*110,k:0,x:cx+R(-W*.1,W*.1),y:cy+R(-T*.1,T*.1),a:R(-.9,-.3)+(i%2?.5:0),L:W*R(.7,1),b:R(.15,.3)})}
 c.globalCompositeOperation='lighter';Z.forEach(z=>{if(z.d>0){z.d-=dt;return}z.k+=dt/330;const h=Math.min(z.k*3,1),fade=z.k>.35?Math.max(0,1-(z.k-.35)/.65):1;if(fade<=0)return;const n=24,up=[],dn=[],ca=Math.cos(z.a),sa=Math.sin(z.a);for(let i=0;i<=n*h;i++){const u=i/n,x=(u-.5)*z.L,y=-Math.sin(u*Math.PI)*z.L*z.b*.4,w=Math.sin(u*Math.PI)*5*(.4+h*.6);up.push([z.x+x*ca-(y-w)*sa,z.y+x*sa+(y-w)*ca]);dn.push([z.x+x*ca-(y+w)*sa,z.y+x*sa+(y+w)*ca])}c.beginPath();up.concat(dn.reverse()).forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.fillStyle=`rgba(255,255,255,${fade})`;c.shadowColor='#bfe3ff';c.shadowBlur=16;c.fill()});S.z=Z.filter(z=>z.k<1.1)},
naruto:(c,t,dt,W,T,S,on)=>{const F=S.f=S.f||[],cx=W*.3,cy=T*.66,r=W*.15;S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(35,70);F.push({x:W*P([R(0,.25),R(.75,1),R(.25,.75)]),y:T+8,r:R(14,30),l:1,v:R(.08,.16),p:R(0,TAU)})}
 c.globalCompositeOperation='lighter';F.forEach(f=>{f.y-=dt*f.v;f.l-=dt/1100;f.p+=dt*.006;glow(c,f.x+Math.sin(f.p)*8,f.y,f.r*f.l+4,f.l>.5?'255,170,40':'255,90,20',.55*Math.max(f.l,0))});S.f=F.filter(f=>f.l>0);
 glow(c,cx,cy,r*1.8,'80,170,255',.45);const a0=t*.012;for(let k=0;k<4;k++){c.beginPath();for(let q=0;q<=1;q+=.04){const a=a0+k*TAU/4+q*5;c.lineTo(cx+Math.cos(a)*q*r,cy+Math.sin(a)*q*r)}c.strokeStyle='rgba(190,235,255,.9)';c.lineWidth=2.5;c.stroke()}
 c.beginPath();c.arc(cx,cy,r,0,TAU);c.strokeStyle='rgba(150,210,255,.7)';c.lineWidth=2;c.stroke();glow(c,cx,cy,r*.5,'255,255,255',.9)},
hinata:(c,t,dt,W,T,S,on)=>{const cx=W/2,cy=T*.7,r=W*.38,U=S.u=S.u||[];c.globalCompositeOperation='lighter';
 c.save();c.translate(cx,cy);c.scale(1,.45);c.rotate(t*.0005);c.strokeStyle='rgba(150,200,255,.9)';c.shadowColor='#8fc2ff';c.shadowBlur=12;c.lineWidth=2.5;[1,.9,.28].forEach(k=>{c.beginPath();c.arc(0,0,r*k,0,TAU);c.stroke()});
 c.beginPath();c.arc(0,-r*.14,r*.14,-Math.PI/2,Math.PI/2);c.arc(0,r*.14,r*.14,-Math.PI/2,Math.PI/2,true);c.stroke();
 for(let i=0;i<8;i++){c.save();c.rotate(i*TAU/8);for(let j=0;j<3;j++){const y=-r*(.5+j*.1);c.beginPath();if(i>>j&1){c.moveTo(-r*.07,y);c.lineTo(r*.07,y)}else{c.moveTo(-r*.07,y);c.lineTo(-r*.015,y);c.moveTo(r*.015,y);c.lineTo(r*.07,y)}c.stroke()}c.restore()}c.restore();
 S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(60,140);U.push({x:W*R(.15,.85),y:T*R(.1,.85),k:0})}
 U.forEach(p=>{p.k+=dt/420;const a=Math.max(0,1-p.k);c.beginPath();c.arc(p.x,p.y,p.k*W*.12,0,TAU);c.strokeStyle=`rgba(170,215,255,${a})`;c.lineWidth=2;c.stroke();glow(c,p.x,p.y,10*a+2,'200,230,255',a);c.beginPath();c.moveTo(p.x-8*a,p.y);c.lineTo(p.x+8*a,p.y);c.moveTo(p.x,p.y-8*a);c.lineTo(p.x,p.y+8*a);c.strokeStyle=`rgba(255,255,255,${a})`;c.stroke()});S.u=U.filter(p=>p.k<1)},
tsunade:(c,t,dt,W,T,S,on)=>{const G=S.g=S.g||[],K=S.k=S.k||[];S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(90,170);G.push({x:W*R(.1,.9),y:T+8,r:R(6,14),l:1,p:R(0,TAU)})}
 c.globalCompositeOperation='lighter';G.forEach(g=>{g.y-=dt*.06;g.l-=dt/2200;g.p+=dt*.004;glow(c,g.x+Math.sin(g.p)*12,g.y,g.r*2,'120,255,170',.7*Math.min(Math.max(g.l,0)*2,1))});S.g=G.filter(g=>g.l>0);
 S.m=(S.m||0)-dt;if(S.m<=0&&on){S.m=R(1500,2200);const x=W*R(.3,.7),y=T*R(.55,.8);K.push({x,y,k:0,c:Array.from({length:6},(_,i)=>{const a=i*TAU/6+R(-.4,.4),l=W*R(.15,.4);return jag(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l,.3)}),d:Array.from({length:9},()=>({x,y,vx:R(-.25,.25),vy:R(-.5,-.1),s:R(3,7)}))})}
 c.globalCompositeOperation='source-over';K.forEach(k=>{k.k+=dt/700;const a=Math.max(0,1-k.k);k.c.forEach(p=>{const q=p.slice(0,Math.max(2,p.length*Math.min(k.k*5,1)|0));ln(c,q,`rgba(25,10,35,${a})`,4.5);ln(c,q,`rgba(255,255,255,${a*.9})`,1.4)});
  c.beginPath();c.arc(k.x,k.y,Math.min(k.k*4,1)*W*.28,0,TAU);c.strokeStyle=`rgba(255,255,255,${a*.6})`;c.lineWidth=4;c.stroke();
  if(k.k<.3){const f=1-k.k/.3;glow(c,k.x,k.y,W*.2*f+2,'187,92,255',.8*f);c.save();c.translate(k.x,k.y);c.rotate(Math.PI/4);c.fillStyle=`rgba(187,92,255,${f})`;c.fillRect(-7,-7,14,14);c.restore()}
  k.d.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*.0012;c.fillStyle=`rgba(200,190,210,${a})`;c.fillRect(p.x,p.y,p.s,p.s*.7)})});S.k=K.filter(k=>k.k<1)},
rengoku:(c,t,dt,W,T,S,on)=>{const F=S.f=S.f||[],E=S.e=S.e||[];S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(18,40);for(let i=0;i<2;i++)F.push({x:W*(Math.random()<.7?P([R(0,.3),R(.7,1)]):R(.3,.7)),y:T+10,r:R(16,34),l:1,v:R(.1,.2),p:R(0,TAU)});if(Math.random()<.5)E.push({x:W*R(0,1),y:T,l:1,vx:R(-.03,.03),v:R(.1,.25)})}
 c.globalCompositeOperation='lighter';F.forEach(f=>{f.y-=dt*f.v;f.l-=dt/1000;f.p+=dt*.008;const col=f.l>.66?'255,215,70':f.l>.33?'255,120,25':'225,40,20';glow(c,f.x+Math.sin(f.p)*7,f.y,f.r*(.4+Math.max(f.l,0)*.7),col,.6*Math.min(Math.max(f.l,0)*1.6,1))});S.f=F.filter(f=>f.l>0);
 E.forEach(e=>{e.y-=dt*e.v;e.x+=e.vx*dt;e.l-=dt/1500;c.fillStyle=`rgba(255,${150+Math.max(e.l,0)*80|0},60,${Math.max(e.l,0)*(.5+.5*Math.sin(t*.03+e.x))})`;c.fillRect(e.x,e.y,3,3)});S.e=E.filter(e=>e.l>0)},
frieren:(c,t,dt,W,T,S,on)=>{const cx=W/2,cy=T*.42,r=W*.34,Pt=S.p=S.p||[],B=S.b=S.b||[];c.globalCompositeOperation='lighter';
 c.save();c.translate(cx,cy);c.strokeStyle='rgba(255,235,170,.85)';c.shadowColor='#ffe6a0';c.shadowBlur=12;c.lineWidth=2;c.rotate(t*.0004);[1,.82].forEach(k=>{c.beginPath();c.arc(0,0,r*k,0,TAU);c.stroke()});
 c.beginPath();for(let i=0;i<=5;i++){const a=i*TAU*2/5-Math.PI/2;c.lineTo(Math.cos(a)*r*.82,Math.sin(a)*r*.82)}c.stroke();c.rotate(-t*.0009);for(let i=0;i<24;i++){const a=i*TAU/24;c.beginPath();c.moveTo(Math.cos(a)*r*1.04,Math.sin(a)*r*1.04);c.lineTo(Math.cos(a)*r*1.1,Math.sin(a)*r*1.1);c.stroke()}c.restore();
 S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(160,300);Pt.push({x:W*R(.05,.95),y:T+10,s:R(.7,1.2),a:R(0,TAU),l:1,p:R(0,TAU)})}
 Pt.forEach(f=>{f.y-=dt*.04;f.l-=dt/3200;f.a+=dt*.0015;f.p+=dt*.002;const al=Math.min(Math.max(f.l,0)*2,1),q=7*f.s;c.save();c.translate(f.x+Math.sin(f.p)*10,f.y);c.rotate(f.a);c.fillStyle=`rgba(225,240,255,${.85*al})`;c.shadowColor='#bfe0ff';c.shadowBlur=8;for(let i=0;i<5;i++){c.rotate(TAU/5);c.beginPath();c.ellipse(0,-q*.7,q*.34,q*.7,0,0,TAU);c.fill()}c.restore()});S.p=Pt.filter(f=>f.l>0);
 S.m=(S.m||0)-dt;if(S.m<=0&&on){S.m=R(1400,2200);B.push({x:W*R(0,.2),y:T*R(.2,.7),a:R(-.35,.35),k:0})}
 B.forEach(b=>{b.k+=dt/450;const g=Math.min(b.k*4,1),al=b.k>.3?Math.max(0,1-(b.k-.3)/.7):1,L=W*1.3*g;c.save();c.translate(b.x,b.y);c.rotate(b.a);c.globalAlpha*=al;const gr=c.createLinearGradient(0,0,L,0);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(120,200,255,0)');c.fillStyle=gr;c.shadowColor='#8fd0ff';c.shadowBlur=18;c.fillRect(0,-3,L,6);c.fillStyle='#fff';c.fillRect(0,-1,L*.9,2);c.restore();c.beginPath();c.arc(b.x,b.y,8+b.k*26,0,TAU);c.strokeStyle=`rgba(200,235,255,${al*.8})`;c.lineWidth=2;c.stroke()});S.b=B.filter(b=>b.k<1)}};
Object.assign(FX,{
izuku:(c,t,dt,W,T,S,on)=>{S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(50,110);S.b=[];const k=R(3,6)|0;for(let i=0;i<k;i++){const x=W*R(.1,.9),y=T*R(.1,.85),a=R(0,TAU),l=W*R(.12,.3);S.b.push(jag(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l,.3))}if(Math.random()<.3)S.r={x:W*R(.3,.7),y:T*R(.35,.65),k:0}}
 c.globalCompositeOperation='lighter';glow(c,0,T*.5,W*.6,'40,230,120',.18+.08*Math.sin(t*.02));glow(c,W,T*.5,W*.6,'40,230,120',.18+.08*Math.cos(t*.02));
 (S.b||[]).forEach(p=>{ln(c,p,'rgba(40,230,120,.9)',6,'#28e678',16);ln(c,p,'#eafff0',1.6)});
 if(S.r){const r=S.r;r.k+=dt/380;if(r.k>1)S.r=0;else{const a=1-r.k,q=r.k*W*.5;c.beginPath();c.arc(r.x,r.y,q,0,TAU);c.strokeStyle=`rgba(210,255,225,${a})`;c.lineWidth=4*a+1;c.stroke();for(let i=0;i<12;i++){const an=i*TAU/12;c.beginPath();c.moveTo(r.x+Math.cos(an)*q*.7,r.y+Math.sin(an)*q*.7);c.lineTo(r.x+Math.cos(an)*q*1.15,r.y+Math.sin(an)*q*1.15);c.strokeStyle=`rgba(120,255,170,${a})`;c.lineWidth=2;c.stroke()}glow(c,r.x,r.y,W*.15*a+2,'120,255,170',.7*a)}}},
uraraka:(c,t,dt,W,T,S,on)=>{const Rk=S.k=S.k||[],Rg=S.g=S.g||[];S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(110,220);Rk.push({x:W*R(.05,.95),y:T*R(.7,1.05),s:R(7,16),a:R(0,TAU),w:R(-.003,.003),v:R(.02,.05),p:R(0,TAU),l:1,pts:Array.from({length:6},(_,i)=>[i*TAU/6+R(-.3,.3),R(.65,1)])})}
 S.m=(S.m||0)-dt;if(S.m<=0&&on){S.m=R(900,1400);Rg.push({x:W*R(.25,.75),y:T*R(.55,.85),k:0})}
 c.globalCompositeOperation='lighter';Rg.forEach(g=>{g.k+=dt/1300;const a=Math.max(0,1-g.k);for(let j=0;j<3;j++){const kk=Math.max(0,g.k-j*.12);c.beginPath();c.ellipse(g.x,g.y-kk*T*.25,kk*W*.4+1,kk*W*.14+1,0,0,TAU);c.strokeStyle=`rgba(255,150,200,${a*.7*(1-j*.25)})`;c.lineWidth=2.5;c.stroke()}});S.g=Rg.filter(g=>g.k<1);
 c.globalCompositeOperation='source-over';Rk.forEach(k=>{k.y-=dt*k.v;k.a+=dt*k.w;k.p+=dt*.003;k.l-=dt/3200;const al=Math.min(Math.max(k.l,0)*2,1);c.save();c.translate(k.x+Math.sin(k.p)*6,k.y);c.rotate(k.a);c.globalAlpha*=al;c.beginPath();k.pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](Math.cos(p[0])*k.s*p[1],Math.sin(p[0])*k.s*p[1]));c.closePath();c.fillStyle='#6b6478';c.fill();c.lineWidth=2;c.strokeStyle='#ffb3dc';c.shadowColor='#ff8fcf';c.shadowBlur=10;c.stroke();c.restore()});S.k=Rk.filter(k=>k.l>0)},
jiro:(c,t,dt,W,T,S,on)=>{const Rg=S.r=S.r||[];S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(700,1100);Rg.push({x:W*R(.25,.75),y:T*R(.3,.7),k:0})}
 c.globalCompositeOperation='lighter';const n=16,bw=W/n;for(let i=0;i<n;i++){const h=(Math.sin(t*.011*(1+i%3*.4)+i*1.7)*.5+.5)*T*.28+6,g=c.createLinearGradient(0,T,0,T-h);g.addColorStop(0,'rgba(184,255,61,.8)');g.addColorStop(1,'rgba(255,255,255,.25)');c.fillStyle=g;c.fillRect(i*bw+bw*.15,T-h,bw*.7,h)}
 Rg.forEach(g=>{g.k+=dt/900;const a=Math.max(0,1-g.k);for(let j=0;j<3;j++){const kk=Math.max(0,g.k-j*.1);c.beginPath();c.arc(g.x,g.y,kk*W*.55,0,TAU);c.strokeStyle=`rgba(184,255,61,${a*(1-j*.28)})`;c.lineWidth=3-j*.7;c.stroke()}});S.r=Rg.filter(g=>g.k<1);
 c.beginPath();for(let x=0;x<=W;x+=3){const ph=((x-t*.25)%90+90)%90,d=ph<8?-Math.sin(ph/8*Math.PI)*T*.1:ph<14?Math.sin((ph-8)/6*Math.PI)*T*.2:ph<26?Math.sin((ph-14)/12*Math.PI)*T*.04:0;c.lineTo(x,T*.5+d)}c.strokeStyle='rgba(235,255,200,.8)';c.shadowColor='#b8ff3d';c.shadowBlur=10;c.lineWidth=2;c.stroke()},
erza:(c,t,dt,W,T,S,on)=>{const cx=W/2,cy=T*.55,rx=W*.4,ry=W*.24,Q=S.q=S.q||[],Fl=S.f=S.f||[];S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(60,120);Q.push({x:W*R(.1,.9),y:T+6,l:1,v:R(.06,.14),s:R(2,4),c:P(['255,215,110','255,90,90','255,255,255'])})}
 S.m=(S.m||0)-dt;if(S.m<=0&&on){S.m=R(1400,2200);Fl.push({x:W*R(.25,.75),y:T*R(.3,.7),k:0})}
 c.globalCompositeOperation='lighter';Q.forEach(q=>{q.y-=dt*q.v;q.l-=dt/1600;glow(c,q.x,q.y,q.s*3,q.c,Math.max(q.l,0))});S.q=Q.filter(q=>q.l>0);
 Fl.forEach(f=>{f.k+=dt/450;const a=Math.max(0,1-f.k),r=40*Math.min(f.k*3,1);glow(c,f.x,f.y,r,'255,200,120',.8*a);c.fillStyle=`rgba(255,255,255,${a})`;star(c,f.x,f.y,r*1.6,4,.12);c.fill()});S.f=Fl.filter(f=>f.k<1);
 c.globalCompositeOperation='source-over';const ph=t*.0035;for(let i=0;i<8;i++){const a=ph+i*TAU/8,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,sc=.75+.25*Math.sin(a);c.save();c.translate(x,y);c.rotate(a+Math.PI/2);c.scale(sc,sc);c.fillStyle='#dfe6f2';c.shadowColor='#fff';c.shadowBlur=8;c.beginPath();c.moveTo(0,-34);c.lineTo(5,-8);c.lineTo(-5,-8);c.closePath();c.fill();c.fillStyle='#e0b84a';c.fillRect(-9,-8,18,3);c.fillRect(-1.5,-5,3,9);c.restore()}},
anya:(c,t,dt,W,T,S,on)=>{const N=S.n2=S.n2||[],Rg=S.r=S.r||[];S.n=(S.n||0)-dt;if(S.n<=0&&on){S.n=R(140,260);N.push({x:W*R(.1,.9),y:T+8,vx:R(-.08,.08),vy:R(-.75,-.45),a:R(0,TAU),w:R(-.01,.01),l:1})}
 S.m=(S.m||0)-dt;if(S.m<=0&&on){S.m=R(800,1300);Rg.push({x:W*R(.35,.65),y:T*R(.2,.4),k:0})}
 S.t=S.t||Array.from({length:14},()=>({x:R(0,W),y:R(0,T),p:R(0,TAU),s:R(5,11)}));
 c.globalCompositeOperation='lighter';Rg.forEach(g=>{g.k+=dt/1000;const a=Math.max(0,1-g.k);for(let j=0;j<3;j++){const kk=Math.max(0,g.k-j*.12);c.beginPath();c.arc(g.x,g.y,kk*W*.5+1,0,TAU);c.strokeStyle=`rgba(255,120,190,${a*(1-j*.28)})`;c.lineWidth=2.5;c.stroke()}});S.r=Rg.filter(g=>g.k<1);
 S.t.forEach(s=>{const a=Math.max(0,Math.sin(t*.005+s.p));c.fillStyle=`rgba(255,${210+a*45|0},150,${a})`;star(c,s.x,s.y,s.s*a+1,4,.2);c.fill()});
 c.globalCompositeOperation='source-over';N.forEach(n=>{n.x+=n.vx*dt;n.y+=n.vy*dt;n.vy+=dt*.0012;n.a+=n.w*dt;n.l-=dt/1800;c.save();c.translate(n.x,n.y);c.rotate(n.a);c.globalAlpha*=Math.min(Math.max(n.l,0)*3,1);c.fillStyle='#d9a864';c.strokeStyle='#8a5a28';c.lineWidth=1.5;c.beginPath();c.ellipse(-4,0,5,3.6,0,0,TAU);c.ellipse(4,0,5,3.6,0,0,TAU);c.fill();c.stroke();c.restore()});S.n2=N.filter(n=>n.l>0&&n.y<T+30)},
});
function bind(el,id){const E=FX[id];if(!el||!E)return;let cv,c,raf=0,A=0,on=0,S={},last=0;
 const frame=ts=>{if(!el.isConnected){raf=0;return}const dt=Math.min(ts-last,50);last=ts;A+=((on?1:0)-A)*.12;const W=el.offsetWidth,T=el.offsetHeight;if(cv.width!==W*2){cv.width=W*2;cv.height=T*2}
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,W,T);c.shadowBlur=0;c.globalCompositeOperation='source-over';c.globalAlpha=Math.min(A*1.5,1);E(c,ts,dt,W,T,S,on);
  if(on||A>.02)raf=requestAnimationFrame(frame);else{raf=0;S={};c.clearRect(0,0,W,T)}};
 const go=()=>{if(RM.matches)return;if(!cv){cv=document.createElement('canvas');cv.className='fx';el.appendChild(cv);c=cv.getContext('2d')}on=1;if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}};
 el.onmouseenter=el.onfocus=go;el.onmouseleave=el.onblur=()=>{on=0}}
const $=document.getElementById('app'),by=id=>H.find(h=>h.id===id);
let F='All';
function home(){
 const cl=['All',...new Set(H.map(h=>h.c))];
 $.innerHTML=`<h1>Hero selection</h1>
 <div class="chips">${cl.map(c=>`<button class="chip" aria-pressed="${c===F}" data-c="${c}">${c==='All'?'All heroes':IC[c]+' '+c}</button>`).join('')}</div>
 <div class="grid">${H.filter(h=>F==='All'||h.c===F).map((h,i)=>`<a class="card" href="#${h.id}" style="--c:${h.col};--i:${i}">${IMG[h.id]?`<img class="art" src="${IMG[h.id].card}" alt="">`:`<span class="kj">${h.k}</span>`}<span class="lb"><b>${h.n}</b><span>${IC[h.c]} ${h.c} · ${h.a}</span></span></a>`).join('')}</div>`;
 $.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{F=b.dataset.c;home()});
 $.querySelectorAll('.card').forEach(c=>{c.insertAdjacentHTML('beforeend','<i class="rg"></i>');bind(c,c.getAttribute('href').slice(1))});
}
function prof(h){
 const I=IMG[h.id]||{},mk=m=>`-webkit-mask-image:url(${m});mask-image:url(${m})`;
 const g=a=>a.map((x,i)=>{const m=(I.ic||[])[i];return `<div class="ab${x[0]==='Q'?' ult':''}" style="--i:${i}">${m?`<div class="key ico"><span class="gl"><span class="ic" style="${mk(m)}"></span></span></div>`:`<div class="key">${x[0]}</div>`}<div><b>${m?`<em class="kp">${x[0]}</em>`:''}${x[1]}</b><div class="st">${x[2]}</div><p>${x[3]}</p></div></div>`}).join('');
 const L=['Strengths','Weaknesses','Best against','Struggles against'];
 $.innerHTML=`<a class="back" href="#heroes">‹ All heroes</a><div class="prof" style="--c:${h.col}">
 <div class="ph">${IMG[h.id]?`<img class="art" src="${IMG[h.id].prof}" alt="${h.n}">`:`<span class="kj">${h.k}</span>`}<div class="nm"><i>${h.a}</i></div></div>
 <div><div class="cls">${IC[h.c]} ${h.c}</div><h2 class="big">${h.n}</h2><div class="tt">${h.t} · ${h.s}</div>
 <p class="ov">${h.ov}</p><p class="q">${h.q}</p>
 <div class="stats"><div><small>Health</small><b>${h.hp}</b></div><div><small>Shield</small><b>${h.ar}</b></div><div><small>Speed</small><b>${h.sp}</b></div><div><small>Difficulty</small><b>${'★'.repeat(h.d)+'☆'.repeat(5-h.d)}</b></div></div>
 <div class="box"><b>Movement</b>${h.mv}</div>
 <h3>Abilities</h3>${g(h.ab)}
 <h3>Passives</h3><div class="two">${h.ps.map(p=>`<div class="box"><b>${p[0]}</b>${p[1]}</div>`).join('')}</div>
 <h3>Team-up abilities</h3>${h.tu.map((t,i)=>{const m=(I.tu||[])[i];return `<a class="tu${m?' wi':''}" ${by(t[1])?`href="#${t[1]}" `:''}style="--c:${(by(t[1])||h).col}">${m?`<span class="gl"><span class="ic" style="${mk(m)}"></span></span>`:''}<div><b>${t[0]}</b> with ${(by(t[1])||{n:t[1][0].toUpperCase()+t[1].slice(1)}).n} (${h.sn||h.n.split(' ')[0]} is ${t[2]})<p style="margin:4px 0 0;color:#d6d9ff">${t[3]}</p></div></a>`}).join('')}
 <h3>Playstyle</h3><div class="two">${h.pl.map((p,i)=>`<div class="box"><b>${L[i]}</b>${p}</div>`).join('')}</div></div></div>
 <nav class="strip" aria-label="Switch hero">${H.map(x=>`<a href="#${x.id}" style="--c:${x.col}"${x.id===h.id?' aria-current="page"':''}>${x.sn||x.n.split(' ')[0]}</a>`).join('')}</nav>`;
}
function route(){const h=by(location.hash.slice(1));h?(prof(h),bind($.querySelector('.ph'),h.id)):home();scrollTo(0,0);document.title=(h?h.n+' · ':'')+'Anime Hero Shooter'}
addEventListener('hashchange',route);route();
