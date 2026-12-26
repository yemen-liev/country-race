/* الربط: يقرا هدايا ومتابعات البث من Euler Stream مباشرة ويرسلها للماكينة. المفتاح ينحفظ في الجوال نفسه بس */
(()=>{
const $=s=>document.querySelector(s),P=()=>window.printer,LS={get(k){try{return localStorage.getItem(k)||''}catch(e){return''}},set(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
const local=/^(localhost|127\.)/.test(location.hostname),Q=new URLSearchParams(location.search),BASE=local&&Q.get('ws')||'wss://ws.eulerstream.com',VIA=local&&Q.get('via')||'https://wsrv.nl/';
const box=$('#ph'),pill=$('#phP'),dot=$('#phD');
let user=LS.get('sd_user')||'manadeeb.ksa',key=LS.get('sd_key'),ws=null,timer=0,run=0,gap=0,fails=0,hid=0,everLive=false,lastMsg=0,demo=0;$('#phU').value=user;$('#phK').value=key;
const log=[],note=t=>{log.unshift(t);log.length=Math.min(log.length,8);if(!box.hidden)feed()};
const feed=()=>{const l=$('#phL');l.textContent='';if(!log.length)return;const b=document.createElement('b');b.textContent='آخر ما وصل';l.append(b);for(const t of log){const s=document.createElement('span');s.dir='auto';s.textContent=t;l.append(s)}};
let pt=0;const say=(t,cls,ms)=>{clearTimeout(pt);pill.textContent=t;pill.className=(cls||'')+' on';if(ms)pt=setTimeout(()=>pill.classList.remove('on'),ms)},mark=c=>{dot.className=c};
const clean=(s,n=22)=>{s=[...String(s||'').replace(/[\u0000-\u001f\u200B\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,'').replace(/\s+/g,' ').trim()];return s.length>n?s.slice(0,n-1).join('').trim()+'…':s.join('')};
const uid=u=>String(u?.userId||u?.id||u?.uniqueId||u?.displayId||u?.nickname||'?'),who=u=>clean(u?.nickname)||clean(u?.uniqueId||u?.displayId)||'مشاهد';
/* الصور: مباشرة من تيك توك، ولو ما سمحت المتصفح نجيبها عن طريق وسيط صور، ولو ما جت أبد نطبع أول حرف من الاسم */
const urls=(...im)=>{const o=[];for(const i of im){if(!i)continue;const l=Array.isArray(i)?i:i.url||i.urlList||i.mUrls||i.urls||[];for(const x of Array.isArray(l)?l:[l])if(typeof x==='string'&&/^https:\/\//.test(x)&&!o.includes(x))o.push(x)}return o.sort((a,b)=>/\.heic/i.test(a)-/\.heic/i.test(b))};
const one=(src,ms)=>new Promise((ok,no)=>{const i=new Image;let t=setTimeout(()=>{i.src='';no()},ms);i.crossOrigin='anonymous';i.referrerPolicy='no-referrer';i.onload=()=>{clearTimeout(t);i.naturalWidth>1?ok(i):no()};i.onerror=()=>{clearTimeout(t);no()};i.src=src});
const stat={d:0,v:0,x:0},cache=new Map();
const fetchPic=async l=>{for(const u of l.slice(0,2))try{const i=await one(u,2500);stat.d++;return i}catch(e){}for(const u of l.slice(0,2))try{const i=await one(VIA+'?w=480&h=480&fit=inside&output=png&url='+encodeURIComponent(u),4000);stat.v++;return i}catch(e){}stat.x++;return null};
const pic=(k,l)=>{if(!l.length)return Promise.resolve(null);if(!cache.has(k)){const p=fetchPic(l);cache.set(k,p);p.then(i=>{if(!i)cache.delete(k)});if(cache.size>60)cache.delete(cache.keys().next().value)}return cache.get(k)};
const print=(j,a,b)=>{const q=P().add(j);if(!q){return}if(q!==j)return;Promise.all([a,b]).then(([x,y])=>{q.pic=x;q.gift=y;q.ready=true})};
/* كل من ظهر في البث: دخل أو علّق أو كبس أو تابع أو أرسل. منهم بس تختار الماكينة وقت الهدوء */
const crowd=new Map(),face=u=>urls(u.profilePictureMedium,u.profilePictureLarge,u.profilePicture,u.avatarMedium,u.avatarThumb);
const meet=u=>{const id=uid(u);if(id==='?'||!(u.nickname||u.uniqueId||u.displayId))return id;const c=crowd.get(id);if(c){if(face(u).length)c.u=u}else{crowd.set(id,{u,n:0,at:0});if(crowd.size>500)crowd.delete(crowd.keys().next().value)}return id};
const sheet=(u,why,say)=>{const id=uid(u),name=who(u),j={id,name,why,say},ok=P().add(j)===j;if(ok){const c=crowd.get(id);if(c){c.n++;c.at=Date.now()}pic('u'+id,face(u)).then(x=>{j.pic=x;j.ready=true})}return ok};
/* متابعة: ورقة وحدة لكل شخص في البث */
const fans=new Set();
const follow=u=>{const id=meet(u);if(fans.has(id))return;fans.add(id);note(who(u)+': متابعة');sheet(u,'','متابع جديد')};
/* أول تعليق: اسمه وصورته مرة وحدة */
const spoke=new Set(),chat=u=>{const id=meet(u);if(id==='?'||spoke.has(id))return;if(sheet(u,'chat','شكرًا لتعليقك')){spoke.add(id);note(who(u)+': أول تعليق')}};
/* 50 تكبيسة من نفس الشخص: اسمه وصورته مرة وحدة */
const TAPS=50,taps=new Map(),like=d=>{const u=d.user,id=meet(u);if(id==='?')return;const n=taps.get(id)||0;if(n<0)return;const m=n+Math.max(1,+(d.likeCount??d.count)||1);if(m<TAPS){taps.set(id,m);return}if(sheet(u,'like','شكرًا على التكبيس')){taps.set(id,-1);note(who(u)+': 50 تكبيسة')}else taps.set(id,m)};
/* أول 20 يدخلون البث: ورقة ترحيب لكل واحد، عشان الشاشة تتحرك من البداية */
const HELLO=20,came=new Set();
const enter=u=>{const id=meet(u);if(id==='?'||came.size>=HELLO||came.has(id)||fans.has(id))return;came.add(id);if(sheet(u,'hi','نوّرت البث'))note(`${who(u)}: دخل البث (${came.size} من ${HELLO})`)};
/* وقت الهدوء: تطبع واحد عشوائي من الموجودين، والأولوية للي ما انطبع له. نفس الشخص ما يتكرر قبل نص دقيقة */
let quiet=0;setInterval(()=>{if(!run||document.hidden||dot.className!=='ok'||!P()?.idle())return void(quiet=0);if(++quiet<3)return;const L=[...crowd.values()].filter(c=>Date.now()-c.at>3e4);if(!L.length)return;const m=Math.min(...L.map(c=>c.n)),A=L.filter(c=>c.n===m),c=A[Math.random()*A.length|0];quiet=0;sheet(c.u,'idle','نوّرت البث')},700);
const fresh=()=>{for(const s of[fans,came,spoke,taps,crowd])s.clear()};
/* الهدايا المتتالية: ننتظر لين يخلص الشخص، وتطلع ورقة وحدة بالمجموع */
const open_=new Map(),shut=k=>{const c=open_.get(k);if(!c)return;clearTimeout(c.t);const n=c.n-c.done;c.done=c.n;c.t=setTimeout(()=>open_.delete(k),9e4);if(n<1)return;const u=c.u,id=meet(u),name=who(u);note(`${name}: ${c.name} ×${n} (${n*c.coins} عملة)`);print({id,name,gid:c.gid,n,coins:c.coins},pic('u'+id,urls(u.profilePictureMedium,u.profilePictureLarge,u.profilePicture,u.avatarMedium,u.avatarThumb)),pic('g'+c.gid,c.im))};
const gift=d=>{const g=d.giftDetails||d.gift||{},gid=String(d.giftId||g.id||'0'),type=+(g.giftType||g.type||0),grp=String(d.groupId||'0'),total=Math.max(1,+d.repeatCount||1),combo=type?type===1:!!(g.combo||grp!=='0'),end=!combo||+d.repeatEnd===1||d.repeatEnd===true;
  const k=uid(d.user)+'|'+gid+'|'+(combo?grp:'x'+Math.random());let c=open_.get(k);if(!c||total<c.n&&c.done>=c.n&&!end)c={n:0,done:0,u:d.user,gid,coins:Math.max(1,+g.diamondCount||1),name:g.giftName||g.name||'هدية',im:urls(g.giftImage,g.icon,g.image,g.previewImage)};
  c.n=Math.max(c.n,total);clearTimeout(c.t);open_.set(k,c);if(end)shut(k);else c.t=setTimeout(()=>shut(k),4500)};
const seen=new Set(),dup=d=>{const m=d?.common?.msgId;if(!m||m==='0')return false;if(seen.has(m))return true;seen.add(m);if(seen.size>4000)seen.delete(seen.values().next().value);return false};
const isFollow=d=>{const k=String(d.common?.displayText?.key||d.displayType||'');return k?/follow/i.test(k):String(d.action)==='1'};
function handle(m){const d=m.data||{};switch(m.type){
  case'WebcastGiftMessage':if(d.user&&!dup(d))gift(d);break;
  case'WebcastSocialMessage':if(d.user&&!dup(d)&&isFollow(d))follow(d.user);break;
  case'WebcastChatMessage':if(d.user&&!dup(d))chat(d.user);break;
  case'WebcastLikeMessage':if(d.user&&!dup(d))like(d);break;
  case'WebcastMemberMessage':if(d.user&&!dup(d)&&(d.action===undefined||+d.action===1||/JOIN/i.test(d.action)))enter(d.user);break;
  case'room.status':if(d.state==='offline'||d.state==='ended')say('البث ما بدأ للحين','w');break}}
const url=()=>BASE+'?'+new URLSearchParams({uniqueId:user,apiKey:key,'features.bundleEvents':'true','features.schemaVersion':'v2'});
function live(){if(everLive&&dot.className==='ok')return;everLive=true;gap=0;fails=0;mark('ok');say('متصل ببثك','k',3500);box.hidden=true}
function again(s,t,cls){clearTimeout(timer);mark(cls||'w');if(t)say(t,cls||'w',everLive?4000:0);timer=setTimeout(connect,s*1000)}
function connect(){if(!run)return;clearTimeout(timer);const id=run;let s;try{s=new WebSocket(url())}catch(e){again(10,'ما قدرنا نتصل، بنعيد المحاولة');return}ws=s;lastMsg=Date.now();if(!everLive)say('نتصل ببثك','w');mark('w');
  s.onmessage=e=>{if(id!==run)return;lastMsg=Date.now();let o;try{o=JSON.parse(e.data)}catch(x){return}const l=Array.isArray(o.messages)?o.messages:o.type?[o]:[];for(const m of l){try{if(/^Webcast|^roomInfo|^tiktok\.connect/.test(m.type))live();handle(m)}catch(x){console.error(x)}}};
  s.onclose=e=>{if(id!==run||ws!==s)return;ws=null;const c=e.code;
    if(c===4401||c===4403){run=0;mark('b');pill.classList.remove('on');menu('المفتاح غلط أو ناقص. انسخه من جديد من موقع Euler Stream والصقه.');return}
    if(c===4404||c===4005){if(c===4005){everLive=false;fresh()}again(25,c===4005?'انتهى البث':'ننتظر البث يبدأ');return}
    if(c===4400){run=0;mark('b');menu('اسم الحساب غلط. اكتبه بدون @.');return}
    if(c===4429){again(45,'فيه اتصال ثاني مفتوح. اقفل لعبة الطيارات');return}
    gap=Math.min(40,gap?gap*1.7:3);if(!everLive&&++fails===4){stop();mark('b');pill.classList.remove('on');menu('ما قدرنا نتصل. تأكد من النت ومن مفتاح الربط، واضغط ابدأ.');return}again(gap,everLive?'':'ما قدرنا نتصل، بنعيد المحاولة')}}
function stop(){run=0;clearTimeout(timer);const o=ws;ws=null;try{o&&o.close()}catch(e){}}
function menu(msg){box.hidden=false;$('#phM').textContent=msg||'';$('#phM').className=msg&&!run?'er':'';feed()}
/* الشاشة ما تطفي وقت البث */
let lock=null;const wake=async()=>{try{if(!lock||lock.released)lock=await navigator.wakeLock?.request('screen')}catch(e){}};const again0=()=>{const o=ws;ws=null;try{o&&o.close()}catch(e){}lastMsg=Date.now();connect()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();return}P()?.redraw();if(run||demo)wake();if(run&&(!ws||ws.readyState>1||Date.now()-hid>15000&&Date.now()-lastMsg>15000))again0()});
setInterval(()=>{if(run&&ws&&ws.readyState===1&&!document.hidden&&Date.now()-lastMsg>120000)again0()},10000);
const sound=()=>{try{P().wake()}catch(e){}};
$('#ph form').onsubmit=e=>{e.preventDefault();const u=$('#phU').value.trim().replace(/^.*tiktok\.com\/@?/i,'').replace(/^@/,'').replace(/[/?].*$/,''),k=$('#phK').value.trim();if(!u){menu('اكتب اسم حسابك.');return}if(!k){menu('الصق مفتاح الربط أول.');return}
  document.activeElement?.blur?.();user=u;key=k;$('#phU').value=u;LS.set('sd_user',u);LS.set('sd_key',k);if(demo){stopDemo();P().clear()}stop();everLive=false;gap=0;fails=0;box.hidden=true;sound();wake();P().half(true);run=Date.now();connect()};
/* تجربة بدون بث: نفس أشكال صفحة التجربة */
function stopDemo(){clearInterval(demo);demo=0}
$('#phT').onclick=()=>{stop();mark('');pill.classList.remove('on');box.hidden=true;sound();wake();stopDemo();P().half(true);const N=['أبو فهد','نورة','سلطان','Khaled','أم ريان','ماجد','Sara','عبدالعزيز'],G=[['نوّرت البث','hi'],[0,20],['شكرًا لتعليقك','chat'],[3,60],['شكرًا على التكبيس','like'],[1,5]];let i=0;const go=()=>{if(P().waiting()>1)return;const g=G[i%6],j={id:'d'+i,name:N[i%8],pic:P().pic('p'+i%4+'.jpg'),ready:true};if(typeof g[0]==='string')Object.assign(j,{say:g[0],why:g[1]});else Object.assign(j,{gid:'d'+g[0],n:g[1],coins:1,gift:P().pic('g'+g[0]+'.png')});P().add(j);i++};go();demo=setInterval(go,2500);say('هذي تجربة، ما هي بث','w',4000)};
/* ضغطة مطولة على الشاشة ترجع الإعدادات */
let hold=0,at=null;const up=()=>{clearTimeout(hold);at=null},ask=()=>{at=null;if(box.hidden)menu(run?'الماكينة شغالة وراك. اضغط ابدأ عشان ترجع لها.':'')};
addEventListener('pointerdown',e=>{if(!box.hidden)return;sound();clearTimeout(hold);at=[e.clientX,e.clientY];hold=setTimeout(ask,1400)});addEventListener('pointermove',e=>{if(at&&Math.hypot(e.clientX-at[0],e.clientY-at[1])>24)up()});addEventListener('pointerup',up);addEventListener('pointercancel',up);
/* الآيفون ما يقبل تشغيل الصوت إلا مع رفع الإصبع */
for(const t of['touchend','click','keydown'])addEventListener(t,()=>{if(run||demo)sound()},{passive:true,capture:true});
addEventListener('contextmenu',e=>{if(!box.contains(e.target))e.preventDefault()});
/* من الشاشة الرئيسية: الآيفون يعطي ارتفاع ناقص، ناخذ ارتفاع الشاشة كامل */
const root=document.documentElement,fit=()=>{if(/^INPUT$/.test(document.activeElement?.tagName||''))return;const on=navigator.standalone===true&&innerWidth<screen.height&&!matchMedia('(orientation:landscape)').matches;root.classList.toggle('sa',on);root.style.setProperty('--h',on?Math.max(screen.width,screen.height)+'px':'100%')};
fit();for(const v of['resize','orientationchange','pageshow'])addEventListener(v,()=>setTimeout(fit,60));addEventListener('focusout',()=>setTimeout(()=>{scrollTo(0,0);fit()},120));
addEventListener('printer-ready',()=>{$('#phF').disabled=false});
window.__ph={state:()=>({run:!!run,dot:dot.className,pill:pill.classList.contains('on')?pill.textContent:'',box:!box.hidden,log:[...log],stat:{...stat},crowd:crowd.size})};
})();
