const RM=matchMedia('(prefers-reduced-motion:reduce)'),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const FX={
yuji:{sh:'shard',col:['#0a0a12','#ff2a2a','#ff2a2a','#fff'],r:55,dx:[-28,28],dy:[-28,28],sp:[-120,120],sz:[9,20],l:[600,1000],fl:1},
nobara:{sh:'nail',col:['#e2e6f0','#ff7fc4','#fff'],r:80,rad:1,dist:[90,190],sz:[10,16],l:[600,900]},
gojo:{sh:'orb',col:['#4fc3ff','#ff4d6d','#b06bff'],r:200,orbit:1,R:[70,130],sz:[10,20],l:[1400,2000]},
orihime:{sh:'petal',col:['#ffd36b','#fff','#ffb347'],r:130,bot:1,dx:[-40,40],dy:[-180,-90],sp:[-120,120],sz:[8,14],l:[1400,2000]},
killua:{sh:'bolt',col:['#fff','#c9b8ff','#a98bff'],r:60,dx:[-14,14],dy:[-14,14],sp:[-60,60],sz:[12,26],l:[220,420],fl:1},
luffy:{sh:'puff',col:['#fff','#ffd0d0'],r:110,bot:1,dx:[-20,20],dy:[-130,-70],sz:[20,36],l:[900,1300]},
chopper:{sh:'cross',col:['#ffb3cc','#fff','#ff8fb1'],r:120,bot:1,dx:[-30,30],dy:[-150,-80],sp:[-45,45],sz:[10,18],l:[1200,1700]},
robin:{sh:'petal',col:['#2dd4bf','#9be7ff','#c084fc'],r:100,rad:1,dist:[40,110],sp:[-200,200],sz:[9,15],l:[1100,1600]},
alphonse:{sh:'chip',col:['#9aa7bb','#c9d3e3','#5b6578','#7fd6ff'],r:110,bot:1,dx:[-30,30],dy:[-140,-60],sp:[-200,200],sz:[8,16],l:[900,1300]},
levi:{sh:'slash',col:['#fff','#dfe9ff'],r:230,ang:[-55,-35],dx:[90,160],dy:[-160,-90],sz:[10,18],l:[250,380]}};
function burst(el,f){const W=el.offsetWidth,T=el.offsetHeight,p=document.createElement('i'),l=rnd(...f.l);
 let x=rnd(0,W),y=f.bot?T+8:rnd(0,T),dx=f.dx?rnd(...f.dx):0,dy=f.dy?rnd(...f.dy):0,r=f.ang?rnd(...f.ang):rnd(0,360),sp=f.sp?rnd(...f.sp):0;
 if(f.rad){const a=rnd(0,6.283),d=rnd(...f.dist);x=W/2;y=T/2;dx=Math.cos(a)*d;dy=Math.sin(a)*d;r=a*57.3+90}
 p.className='p '+f.sh+(f.fl?' fl':'')+(f.orbit?' o':'');
 p.style.cssText=`--c:${pick(f.col)};--s:${rnd(...f.sz)}px;--x:${x}px;--y:${y}px;--dx:${dx}px;--dy:${dy}px;--r:${r}deg;--sp:${sp}deg;--R:${f.R?rnd(...f.R):0}px;--d:${l}ms`;
 el.appendChild(p);setTimeout(()=>p.remove(),l+80)}
function bind(el,id){const f=FX[id];if(!el||!f)return;let t=0;const stop=()=>{clearInterval(t);t=0},go=()=>{if(RM.matches||t)return;burst(el,f);t=setInterval(()=>el.isConnected?burst(el,f):stop(),f.r)};el.onmouseenter=el.onfocus=go;el.onmouseleave=el.onblur=stop}
const $=document.getElementById('app'),by=id=>H.find(h=>h.id===id);
let F='All';
function home(){
 const cl=['All',...new Set(H.map(h=>h.c))];
 $.innerHTML=`<h1>Hero selection</h1>
 <div class="chips">${cl.map(c=>`<button class="chip" aria-pressed="${c===F}" data-c="${c}">${c==='All'?'All heroes':IC[c]+' '+c}</button>`).join('')}</div>
 <div class="grid">${H.filter(h=>F==='All'||h.c===F).map((h,i)=>`<a class="card" href="#${h.id}" style="--c:${h.col};--i:${i}">${IMG[h.id]?`<img class="art" src="${IMG[h.id].card}" alt="">`:`<span class="kj">${h.k}</span>`}<span class="lb"><b>${h.n}</b><span>${IC[h.c]} ${h.c} · ${h.a}</span></span></a>`).join('')}</div>`;
 $.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{F=b.dataset.c;home()});
 $.querySelectorAll('.card').forEach(c=>bind(c,c.getAttribute('href').slice(1)));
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
 <h3>Team-up abilities</h3>${h.tu.map((t,i)=>{const m=(I.tu||[])[i];return `<a class="tu${m?' wi':''}" href="#${t[1]}" style="--c:${by(t[1]).col}">${m?`<span class="gl"><span class="ic" style="${mk(m)}"></span></span>`:''}<div><b>${t[0]}</b> with ${by(t[1]).n} (${h.sn||h.n.split(' ')[0]} is ${t[2]})<p style="margin:4px 0 0;color:#d6d9ff">${t[3]}</p></div></a>`}).join('')}
 <h3>Playstyle</h3><div class="two">${h.pl.map((p,i)=>`<div class="box"><b>${L[i]}</b>${p}</div>`).join('')}</div></div></div>
 <nav class="strip" aria-label="Switch hero">${H.map(x=>`<a href="#${x.id}" style="--c:${x.col}"${x.id===h.id?' aria-current="page"':''}>${x.sn||x.n.split(' ')[0]}</a>`).join('')}</nav>`;
}
function route(){const h=by(location.hash.slice(1));h?(prof(h),bind($.querySelector('.ph'),h.id)):home();scrollTo(0,0);document.title=(h?h.n+' · ':'')+'Anime Hero Shooter'}
addEventListener('hashchange',route);route();
