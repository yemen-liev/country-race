/* سباق الخيول: الحركة والرسم والصوت. Horse model and gallop derived from "basic-horse" by yumin0117 (Apache-2.0), modified. Some sounds built from Kenney audio (CC0). */
{
let H=2337,TOP=-98;   // the scene keeps its own size, the screen decides how much grass shows above and below
const M={"h": [[172, 113, -95.4789011934319, -92.44393843135943], [172, 114, -95.16827091822617, -93.03642119753175], [172, 113, -95.38857592925218, -92.51048364307661], [172, 113, -94.89957096929776, -92.79917621083885], [172, 114, -95.06532469514943, -92.4056105308667], [172, 113, -94.71811866835846, -92.38352782402438], [172, 114, -95.14863548543666, -92.92925206949612], [172, 114, -94.62385399094754, -92.742072243712], [172, 114, -94.65018517717195, -92.87577754898912], [172, 113, -94.61685777973062, -92.88725190531157]], "t": [263, 86, 0.66], "s": [238, 114, -95.16827091822617, -93.03642119753175], "f": [62, 44], "lane": [475.84015852047554, 591.3461030383091, 706.8520475561427, 822.3579920739762, 937.8639365918099, 1053.3698811096433, 1168.8758256274768, 1284.3817701453108, 1399.8877146631442, 1515.3936591809777], "foot": [509.84015852047554, 625.3461030383091, 740.8520475561427, 856.3579920739762, 971.8639365918099, 1087.3698811096433, 1202.8758256274768, 1318.3817701453108, 1433.8877146631442, 1549.3936591809777], "far": 163.40984630584717, "near": 220.2851185798645},S={13:[0,0,0],2:[0,0,0]};
const C=[['السعودية','فازت'],['اليمن','فاز'],['مصر','فازت'],['فلسطين','فازت'],['الأردن','فاز'],['قطر','فازت'],['سوريا','فازت'],['العراق','فاز'],['المغرب','فاز'],['الجزائر','فازت']];
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),W=1080,FIN=4.75,HP=100;
const calm=false;
const CRUISE=3.1,Z=.7,NOSE=.56*Z,GOAL=50,START=-3.72,STEP=(FIN-NOSE-START)/GOAL,base=Array(10).fill(START),ps=[0,14,6,18,10,2,20,12,4,16];
const h=base.map((b,i)=>({x:b,to:b,v:0,bo:0,p:0,n:0,ph:ps[i],fl:0,out:0,win:0,od:0,L:FIN-NOSE-START}));
let snd=13,t=0,last=0,gifts=[],bursts=[],bands=[],puffs=[],conf=[],won=null,ready=false,half=false;

/* images */
const I={},names=['ground.jpg','railfar','railnear','finish','flags','dust','burst','ring','band','sh','panel','big'];
for(let i=0;i<10;i++)names.push('h'+i,'t'+i,'k'+i,'f'+i);
let got=0;
const load=n=>new Promise((ok,no)=>{const m=new Image,f=n.includes('.')?n:n+'.webp';m.onload=async()=>{let b=m;try{if(self.createImageBitmap)b=await createImageBitmap(m)}catch(e){}I[n.split('.')[0]]=b;$('pc').textContent=Math.round(++got/names.length*100)+'%';ok()};m.onerror=no;m.src='a/'+f});

/* sound */
let ac=null,out=null;const buf={},pend={};
let tune=null,stuck=0;
// the leading country's own song plays until another one passes it; a country without a song leaves the race music on
const SONG={0:['m-sa','m-sa2'],1:['m-ye'],2:['m-eg'],3:['m-ps'],4:['m-jo'],5:['m-qa']},near_={};let cur=-1,part=0,swap=0;
const lead=()=>{const i=top3[0];return h[i].win*GOAL+h[i].n>0&&SONG[i]?i:-1};
function put(){const f=cur<0?'song':SONG[cur][part];tune.loop=cur<0||SONG[cur].length<2;tune.src=near_[f]||'a/'+f+'.mp3';tune.play().catch(()=>{})}
function music(){if(!tune)return;const w=lead(),n=performance.now();if(w!==cur&&n-swap>4000){cur=w;part=0;swap=n;put()}}
setInterval(music,500);
async function stock(){for(const f of['song',...Object.values(SONG).flat()])try{const r=await fetch('a/'+f+'.mp3');if(r.ok)near_[f]=URL.createObjectURL(await r.blob())}catch(e){}}   // kept in the phone, so a change of song starts at once
const build=()=>{ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=5;out.connect(ac.destination);ac.onstatechange=()=>{if(ac.state==='running')stuck=0};for(const i in S)getBuf(i).catch(()=>{})};
function wake(){try{if(!tune){tune=new Audio;tune.preload='auto';tune.setAttribute('playsinline','');tune.onended=()=>{if(cur>=0)part=(part+1)%SONG[cur].length;put()};cur=lead();put();stock()}if(tune.paused)tune.play().catch(()=>{});
 if(!ac)build();if(ac.state!=='running'){if(++stuck>3){stuck=0;const o=ac;build();o.close().catch(()=>{})}ac.resume().catch(()=>{})}}catch(e){}}
setInterval(()=>{if(document.hidden||!ac)return;if(ac.state!=='running')ac.resume().catch(()=>{});if(tune&&tune.paused)tune.play().catch(()=>{})},1500);
function getBuf(i){if(buf[i])return Promise.resolve(buf[i]);return pend[i]??=fetch('a/s'+i+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no))).then(b=>buf[i]=b).catch(e=>{delete pend[i];throw e})}
function play(i,k,delay,vol,rate=1){if(!ac||ac.state!=='running'||document.hidden)return;const go=late=>{const b=buf[i];if(!b)return;const s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;s.playbackRate.value=rate;v.gain.value=vol;s.connect(v).connect(out);s.start(ac.currentTime+Math.max(0,delay-late),k%5*1.9+.04,1.75)};
 if(buf[i])go(0);else{const a=performance.now();getBuf(i).then(()=>go((performance.now()-a)/1000)).catch(()=>{})}}

/* gifts */
const FLY=.62;let chain=0,lastG=-9;
// a big gift opens in the middle, then pours down its lane: 200 gifts of 5 coins, each with its own sound
let pours=[];
function pour(i,v,im){if(!ready)return;const w=Math.max(1,Math.ceil(v/1200)),u=Math.round(v/w);   // a huge gift: each flying one is worth more, so it ends in a minute or two and every win still counts
 pours.push({i,v,w,u,im,left:u,got:0,laps:0,t0:t,next:t+1.15,k:0});if(ac){play(snd,0,.05,1,.55);play(2,2,.22,.8,.7)}}
function send(i,n,im){if(!ready)return;if(n>=GOAL)return pour(i,n,im);const sp=n>5?.14:.26;   // spaced so the gifts keep arriving for as long as the horse moves
 const L=gifts.filter(q=>q.i===i&&!q.p);let at=Math.max(t,...L.map(q=>q.t0+sp));
 if(at-t>5){L.sort((a,b)=>a.t0-b.t0);const z=L.slice(-12);for(let j=0;j<n;j++)z[j%z.length].c++;return}   // a long queue: the waiting gifts carry the new coins
 for(let j=0;j<n;j++){gifts.push({i,c:1,t0:at,k:n===1?(t-lastG<1.2?++chain:chain=0):j,near:n>5?.62:.85,s:0,hit:0});at+=sp*(.92+.16*Math.random())}lastG=t}
const ez=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u)};

// one coin is 1/50 of the track; coins past the 50th wait for the next lap
function add(i,n){const o=h[i];o.n+=n;o.at=++turn;aim(i);board()}
const due=i=>pours.reduce((a,p)=>p.i===i&&p.got?a+p.u-p.got:a,0),hot=i=>h[i].n>=GOAL||due(i)>0;   // due: coins already sent and still on their way
function aim(i){const o=h[i];if(!o.out)o.to=o.n>=GOAL?FIN+.6:START+o.n*STEP}
const chips=()=>{};
function step(d){
 t+=d;
 // one flying gift = one coin. Launches follow the horse round the track, so the 50th lands just before the line
 for(const p of pours){if(t<p.next||p.left<=0||pours.find(q=>q.i===p.i&&q.left>0)!==p)continue;const o=h[p.i],ahead=CRUISE*(FLY+.22)/o.L,goal=GOAL*(p.laps+Math.min(1.35,(p.got?o.od/o.L:0)+ahead));
  while(p.left>0&&t>=p.next&&p.k<goal){p.left--;gifts.push({i:p.i,c:1,p,t0:p.next,k:p.k++,near:.62,s:p.k%3!==1,hit:0});p.next+=.042}
  if(p.next<t)p.next=t}
 pours=pours.filter(p=>p.left>0||t-p.next<2.5);
 for(const q of gifts){const e=t-q.t0,ld=S[snd][2];
  if(!q.s&&e>=FLY-ld-.02&&e>=0){q.s=1;play(snd,q.k<5?q.k:q.k%5,Math.max(0,FLY-ld-e),q.near)}
  if(!q.hit&&e>=FLY){q.hit=1;const o=h[q.i];add(q.i,q.c);o.p=Math.min(1,o.p+.45);if(q.p){q.p.got+=q.c;if(q.k%6===0)bursts.push({i:q.i,t:t});if(q.k%18===0)bands.push({i:q.i,t:t,x:o.x})}else{bursts.push({i:q.i,t:t});o.fl=1;bands.push({i:q.i,t:t,x:o.x})}}}
 gifts=gifts.filter(q=>!q.hit);
 // the horse advances with each gift as it closes in, not after the whole bunch has landed
 const air=Array(10).fill(0);for(const q of gifts)if(!q.p)air[q.i]+=q.c*ez(((t-q.t0)/FLY-.5)/.5);
 h.forEach((o,i)=>{if(!o.out){const k=o.n+air[i];o.to=k>GOAL-.02?FIN+.6:START+Math.max(0,k)*STEP}
  // a big gift: one steady gallop, through the line and round again at the same speed, then an easy stop
  const run=hot(i),full=o.n>=GOAL;if(run&&!o.fast){o.od=0;o.L=FIN-NOSE-o.x}if(run)o.fast=1;
  const cross=()=>{o.out=1;o.od=0;o.L=12.35;const f=pours.find(p=>p.i===i&&p.got&&p.got<=p.u);if(f)f.laps++;o.n-=GOAL;const pr=pours.find(p=>p.i===i),more=won&&won.i===i,wn=f?f.w:1;o.win+=wn;o.at=++turn;save();won={i,t:more?t-.5:t,c:(more?won.c:0)+wn,p:pr||(more?won.p:null)};if(!more||(won.k=(won.k||0)+1)%5===0)party();board()};
  if(o.fast){
   const near=full||run&&o.n+gifts.reduce((a,q)=>a+(q.i===i?q.c:0),0)>=GOAL;   // no braking when the last coins are already in the air
   const lim=o.out||near?99:run?FIN-NOSE-.12:o.to,want=Math.max(0,Math.min(CRUISE,(lim-o.x)*1.9));
   o.v+=(want-o.v)*(1-Math.exp(-d*(o.v>want?7.6:2.6)));o.x+=o.v*d;o.od+=o.v*d;
   if(!o.out&&full&&o.x+NOSE>=FIN)cross();
   if(o.out&&o.x>6.45){o.out=0;o.x=-5.9;aim(i)}
   if(!run&&!o.out&&o.v<.05&&o.to-o.x<.05)o.fast=0}
  else if(o.out){o.v+=(3.4-o.v)*Math.min(1,d*3);o.x+=o.v*d;if(o.x>6.45){o.out=0;o.x=-5.9;o.fast=1;aim(i)}}
  else{const w=4.6,a=(o.to-o.x)*w*w-2*w*o.v;o.v+=a*d;o.x+=o.v*d;if(o.n>=GOAL&&o.x+NOSE>=FIN)cross()}
  o.p=Math.max(0,o.p-d*.8);const b=Math.min(1,Math.max(o.v/1.5,o.p),o.fast?.62:1);o.bo+=(b-o.bo)*Math.min(1,d*5);o.fl=Math.max(0,o.fl-d*4.2);
  const p=o.ph;o.ph+=d*60*(.8+.5*o.bo);
  for(const [q,z] of [[8,.55],[14,.42]])if(Math.floor((o.ph-q)/24)!==Math.floor((p-q)/24)){puffs.push({i,x:o.x-.4+Math.random()*.12-.06,t,j:Math.random()*3|0,s:z+.62*o.bo});if(o.bo>.4)puffs.push({i,x:o.x-.55,t,j:Math.random()*3|0,s:.5+.4*o.bo})}});
 puffs=puffs.filter(p=>t-p.t<.62);bursts=bursts.filter(b=>t-b.t<.5);bands=bands.filter(b=>t-b.t<1);conf=conf.filter(p=>t-p.t<3)}
function party(){if(calm)return;const co=['#f7c02e','#0f9a4d','#fff','#ffd964'];for(let k=0;k<90;k++){const s=k%2?1:-1;conf.push({t,x:540+s*560,y:900+Math.random()*120,vx:-s*(150+Math.random()*800),vy:-(700+Math.random()*900),w:9+Math.random()*9,h:6+Math.random()*5,a:Math.random()*6,r:Math.random()*14-7,c:co[k%4]})}}

/* scoreboard */
let top3=[0,1,2],turn=0;   // on a tie, whoever got there first stays ahead
function board(){top3=h.map((o,i)=>i).sort((a,b)=>h[b].win*GOAL+h[b].n-h[a].win*GOAL-h[a].n||(h[a].at||0)-(h[b].at||0)||a-b).slice(0,3)}
function rr(x,y,w,hh,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+hh,r);g.arcTo(x+w,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const cell=(m,k,c,w,hh,x,y,dw=w,dh=hh)=>g.drawImage(m,k%c*w,(k/c|0)*hh,w,hh,x,y,dw,dh);
function rail(m,per,y,off,sc){const sf=off*sc%per;g.drawImage(m,sf,0,W-sf,m.height,0,y,W-sf,m.height);g.drawImage(m,W-per,0,sf,m.height,W-sf,y,sf,m.height)}
const off=()=>calm?0:t*3;

// gifts pass behind the horse and its flag, and vanish at its back
function flying(i){for(const q of gifts){if(q.i!==i)continue;const u=(t-q.t0)/FLY;if(u<=0||u>=1)continue;let x1=Math.max(130,Math.min(1150,540+h[q.i].x*HP-29));if(q.lx&&x1<q.lx-250)x1=q.lx;q.lx=x1;const x=40+(x1-40)*(1-Math.pow(1-u,2.1)),z=(q.p?80:102)*(.34+.30*ez(u/.18)-.16*ez((u-.86)/.14)),y=M.lane[q.i]-TOP-4;g.globalAlpha=ez(u/.12)*(1-.9*ez((u-.88)/.12));g.drawImage(I.ring,x-z/2,y-z/2,z,z);g.drawImage(q.p&&q.k%5===0?q.p.im||I.big:I['k'+q.i],x-z*.27,y-z*.27,z*.54,z*.54)}g.globalAlpha=1}
// the flag stands by its gift, where the race starts; only the horse runs
function flag(i,fy){const w=M.f[0]*Z,hh=M.f[1]*Z,x=540+base[i]*HP-146*Z;g.globalAlpha=1;g.drawImage(I.flags,((t*30+i*5|0)%24)*M.f[0],i*M.f[1],M.f[0],M.f[1],x,fy-80*Z+Math.sin(t*9+i),w,hh)}
function draw(){
 const k=cv.width/W;g.setTransform(k,0,0,k,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 const O=off(),gx=O*100%1600;{const y=-140-TOP;g.drawImage(I.ground,-gx,y);if(gx>520)g.drawImage(I.ground,1600-gx,y)}
 rail(I.railfar,M.far,230-TOP,O,M.far/1.9);g.drawImage(I.finish,985,200-TOP);
 for(let i=0;i<10;i++){
  const o=h[i],cx=540+o.x*HP,fy=M.foot[i]-TOP-5,ly=M.lane[i]-TOP,vis=cx>-300&&cx<1400;
  for(const b of bands)if(b.i===i){const a=t-b.t,x=540+b.x*HP-120+a*1050,w=Math.min(430,1012-x);if(w>4){g.globalAlpha=.85*ez(a/.12)*(1-ez((a-.6)/.4));g.drawImage(I.band,0,0,w,108,x,ly-54,w,108)}}
  g.globalAlpha=1;if(!vis){flag(i,fy);flying(i);continue}
  const fr=Math.round(o.ph*2)%48;
  g.save();g.translate(cx,fy);g.scale(Z,Z);g.translate(-cx,-fy);   // horse, flag, trail and dust share one size
  cell(I.sh,fr,6,M.s[0],M.s[1],cx+M.s[2],fy+M.s[3]);
  for(const p of puffs)if(p.i===i){const a=(t-p.t)/.62,s=74*p.s;g.globalAlpha=.85;g.drawImage(I.dust,(a*24|0)*72,p.j*72,72,72,540+(p.x-2.4*(t-p.t))*HP-s/2,fy-s*.6,s,s)}
  g.globalCompositeOperation='lighter';
  const T=M.t,ty=fy-38,tf=(t*30|0)%24,tr=I['t'+i];
  if(o.bo<.98){g.globalAlpha=.62*(1-o.bo);cell(tr,tf,6,T[0],T[1],cx-24-.833*260,ty-42,260,85)}
  if(o.bo>.02){g.globalAlpha=Math.min(1,1.1*o.bo);cell(tr,tf,6,T[0],T[1],cx-18-.833*399,ty-65,399,130)}
  for(const b of bursts)if(b.i===i){g.globalAlpha=.95;cell(I.burst,Math.min(29,(t-b.t)*60|0),6,210,105,cx-26-210,fy-99,300,150)}
  g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.restore();flag(i,fy);flying(i);g.save();g.translate(cx,fy);g.scale(Z,Z);g.translate(-cx,-fy);
  const m=M.h[i];cell(I['h'+i],fr,8,m[0],m[1],cx+m[2],fy+m[3]);
  if(o.fl>.02){const f=white(i,fr,m);g.globalAlpha=.34*ez(o.fl);g.drawImage(f,0,0,m[0],m[1],cx+m[2],fy+m[3],m[0],m[1]);g.globalAlpha=1}
  g.restore();
 }
 g.globalAlpha=1;
 g.globalAlpha=1;rail(I.railnear,M.near,1500-TOP,O,M.near/1.9);g.drawImage(I.finish,43,1175,52,285,1028,1375-TOP,52,285);
 for(let i=0;i<10;i++){const y=M.lane[i]-TOP;g.fillStyle='rgba(13,23,18,.85)';rr(6,y-27,54,54,14);g.fill();g.drawImage(I['k'+i],9,y-24,48,48)}
 const co=['#e8b020','#aeb6bf','#c07a3a'];
 g.textBaseline='middle';g.direction='ltr';g.save();g.translate(0,200-TOP);top3.forEach((i,n)=>{const x=24+n*349.3;g.fillStyle='rgba(13,23,18,.92)';rr(x,14,333,92,20);g.fill();g.lineWidth=4;g.strokeStyle=co[n];g.stroke();g.fillStyle=co[n];g.beginPath();g.arc(x+58,60,27,0,7);g.fill();g.fillStyle='#2a1a00';g.textAlign='center';g.font='900 30px Cairo,Tahoma';g.fillText(n+1,x+58,62);g.drawImage(I['f'+i],x+108,34,83,52);g.fillStyle='#fff';let q=52;do g.font='900 '+q+'px Cairo,Tahoma';while(g.measureText(h[i].win).width>118&&(q-=3)>20);g.fillText(h[i].win,x+258,63)});g.restore();
 if(won){const a=t-won.t;if(a>2.75)won=null;else{const z=(.6+.4*ez(a/.24)+.07*Math.sin(Math.min(1,a/.45)*Math.PI));g.save();g.globalAlpha=Math.min(1,a/.12)*(1-ez((a-2.4)/.35));g.translate(540,(won.i>2&&won.i<8?1340:1010)-TOP);g.scale(z,z);cell(I.panel,(a*12|0)%24,4,588,156,-490,-130,980,260);const f=I['f'+won.i];g.drawImage(f,-430,-57,182,114);g.lineWidth=4;g.strokeStyle='#f0b429';g.strokeRect(-430,-57,182,114);g.textAlign='center';g.direction='rtl';g.fillStyle='#fff';let s=74;do g.font='900 '+s+'px Cairo,Tahoma';while(g.measureText(C[won.i].join(' ')).width>470&&(s-=3)>30);g.fillText(C[won.i].join(' '),15,-22);g.fillStyle='#ffc93c';g.font='900 44px Cairo,Tahoma';g.fillText('+'+won.c+' فوز'+(won.p?'  ·  '+Math.min(won.p.v,won.p.got*won.p.w)+' من '+won.p.v:''),15,56);g.restore()}}
 for(const p of pours){const a=t-p.t0;if(a<1.35){const o=ez(a/.12)*(1-ez((a-1.1)/.25)),e=a/.5,z=a<.5?1+Math.sin(e*Math.PI)*.18-(1-ez(e*2))*.6:1+.03*Math.sin(a*16),yy=a<1?630-TOP:630-TOP+(M.lane[p.i]-630)*ez((a-1)/.35),xx=a<1?540:540-500*ez((a-1)/.35),q=a<1?z:z*(1-.8*ez((a-1)/.35));
  g.save();g.globalAlpha=o;g.translate(xx,yy);g.scale(q,q);g.globalCompositeOperation='lighter';cell(I.burst,Math.min(29,a*34|0),6,210,105,-620,-300,900,450);cell(I.burst,Math.min(29,a*26|0),6,210,105,-450,-225,900,450);g.globalCompositeOperation='source-over';g.drawImage(I.ring,-210,-210,420,420);g.drawImage(p.im||I.big,-130,-150,260,260);g.textAlign='center';g.direction='ltr';g.font='900 120px Cairo,Tahoma';g.lineJoin='round';g.lineWidth=22;g.strokeStyle='#4a2a00';g.strokeText(p.v,0,170);g.fillStyle='#ffd34d';g.fillText(p.v,0,170);g.restore()}}
 for(const p of conf){const a=t-p.t,e=(1-Math.exp(-1.7*a))/1.7;g.save();g.translate(p.x+p.vx*e,p.y-TOP+p.vy*e+230*(a-e));g.rotate(p.a+p.r*a);g.scale(1,Math.cos(a*8+p.a)*.9+.1);g.fillStyle=p.c;g.fillRect(-p.w/1,-p.h/1,p.w*2,p.h*2);g.restore()}
}
const wc=document.createElement('canvas'),wg=wc.getContext('2d');
function white(i,fr,m){if(wc.width!==m[0]||wc.height!==m[1]){wc.width=m[0];wc.height=m[1]}wg.globalCompositeOperation='copy';wg.drawImage(I['h'+i],fr%8*m[0],(fr/8|0)*m[1],m[0],m[1],0,0,m[0],m[1]);wg.globalCompositeOperation='source-in';wg.fillStyle='#fff';wg.fillRect(0,0,m[0],m[1]);return wc}
function size(){const r=$('st').getBoundingClientRect(),w=Math.min(1080,Math.round(r.width*Math.min(2,devicePixelRatio||1))),nh=Math.min(2520,Math.round(W*r.height/r.width));if(!w||!nh)return;const ch=Math.round(w*nh/W);if(cv.width!==w||cv.height!==ch){H=nh;TOP=Math.round(200-Math.max(0,(H-1460)*.34));cv.width=w;cv.height=ch;if(ready)draw()}}
new ResizeObserver(size).observe($('st'));

/* الفوز والعملات ترجع لو انقفلت الصفحة بالغلط وانفتحت خلال ثلث ساعة */
let extra=null;function save(){try{localStorage.setItem('hr_state',JSON.stringify({at:Date.now(),w:h.map(o=>o.win),r:h.map(o=>o.at||0),n:h.map(o=>o.n%GOAL),x:extra&&extra()}))}catch(e){}}
setInterval(()=>{if(ready&&half)save()},4000);
const reset=()=>{pours=[];gifts=[];won=null;h.forEach((o,i)=>{o.win=o.n=o.at=0;o.out=o.fast=0;o.v=0;o.x=o.to=base[i];o.od=0});board()};
const back=()=>{try{const d=JSON.parse(localStorage.getItem('hr_state')||'null');if(!d||!(Date.now()-d.at<12e5))return null;reset();h.forEach((o,i)=>{o.win=Math.max(0,d.w[i]|0);o.at=d.r?d.r[i]|0:0;turn=Math.max(turn,o.at);o.n=Math.max(0,Math.min(GOAL-1,d.n[i]|0));aim(i);o.x=o.to});board();return d.x||{}}catch(e){return null}};
const fail=()=>{$('msg').hidden=false;$('msg').textContent='ما اكتمل التحميل. تأكد من النت وافتح الصفحة من جديد.'};
let acc=0;
function loop(n){requestAnimationFrame(loop);const d=Math.min(.1,(n-last)/1000||0);last=n;if(window.__hold||document.hidden)return;acc+=d;if(half&&acc<1/33)return;const a=acc;acc=0;for(let k=Math.max(1,Math.ceil(a/.034)),i=0;i<k;i++)step(a/k);draw()}
window.race={C:C.map(c=>c[0]),send,wake,half:v=>{half=v},reset,back,keep:f=>{extra=f},
 coin:(i,n)=>{if(ready){add(i,n);h[i].p=Math.min(1,h[i].p+.3)}},setPic:(i,m)=>{I['k'+i]=m},pic:n=>I[n],
 last:()=>{const v=h.map(o=>o.win*GOAL+o.n),m=Math.min(...v),L=v.flatMap((x,i)=>x===m?[i]:[]);return L[Math.random()*L.length|0]},   // equal countries take turns, not always the first lane
 busy:()=>gifts.length+pours.reduce((a,p)=>a+p.left,0),
 state:()=>({ready,t:+t.toFixed(1),n:h.map(o=>o.n),win:h.map(o=>o.win),x:h.map(o=>+o.x.toFixed(2)),gifts:gifts.length,pours:pours.length,top3,H,TOP,sound:[ac&&ac.state,Object.keys(buf).length,!!tune&&!tune.paused],song:cur<0?'song':SONG[cur][part]}),_:{step,draw}};
board();size();
Promise.all(names.map(load)).then(()=>Promise.all([document.fonts.load('900 40px Cairo','ف'),document.fonts.load('900 40px Cairo','5')]).catch(()=>{})).then(()=>{ready=true;$('msg').hidden=true;size();draw();requestAnimationFrame(loop);dispatchEvent(new Event('race-ready'))}).catch(fail);
}
