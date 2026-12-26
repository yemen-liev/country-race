/* الربط: يقرا هدايا وتعليقات البث من Euler Stream مباشرة ويرسلها للخيول. المفتاح ينحفظ في الجوال نفسه بس */
(()=>{
const $=s=>document.querySelector(s),P=()=>window.race,LS={get(k){try{return localStorage.getItem(k)||''}catch(e){return''}},set(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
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
/* هدية كل دولة باسمها في تيك توك، نفس هدايا لعبة الطيارات. الأرقام احتياط لو جاء الاسم بلغة ثانية */
const GIFT=[['Rose',5655,'وردة'],['Heart Me',7934],['TikTok',5269],['Love Letter'],['Coffee'],['Tennis'],['Ice Cream Cone',5827,'أيس كريم'],['GG',6064,'جبتها صح'],['Lightning Bolt'],['Football']],low=x=>String(x||'').trim().toLowerCase();
const slot=(id,name)=>GIFT.findIndex(g=>g.some(v=>typeof v==='number'?String(v)===id:low(v)===low(name)));
const WORDS=['السعودية سعودي سعودية ksa saudi 🇸🇦','اليمن يمن يمني يمنية yemen 🇾🇪','مصر مصري مصرية egypt 🇪🇬','فلسطين فلسطيني فلسطينية palestine 🇵🇸','الأردن اردن اردني اردنية jordan 🇯🇴','قطر قطري قطرية qatar 🇶🇦','سوريا سورية سوري syria 🇸🇾','العراق عراق عراقي عراقية iraq 🇮🇶','المغرب مغرب مغربي مغربية morocco 🇲🇦','الجزائر جزائر جزائري جزائرية algeria 🇩🇿'];
const norm=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي'),WL=WORDS.map(w=>new Set(norm(w).split(' ')));
const land=s=>{const f=String(s||'').match(/[\u{1F1E6}-\u{1F1FF}]{2}/u);if(f){const i=WL.findIndex(w=>w.has(f[0]));if(i>=0)return i}for(const w of norm(s).split(/[^\p{L}]+/u)){if(!w)continue;const i=WL.findIndex(l=>l.has(w)||w.length>4&&/^[وف]/.test(w)&&l.has(w.slice(1)));if(i>=0)return i}return-1};
/* اللي كتب اسم دولته: كل هداياه لها، حتى لو أرسل هدية دولة ثانية، ولو كتب غيرها ينتقل. اللي ما كتب: هدية الدولة تختارها. اللي ما اختار شي يساعد الأخير */
const fans=new Map(),typed=new Set(),NAMES=()=>P().C;
const put=(d,i,n,coins,name,im)=>{const id=uid(d.user),own=i>=0||fans.has(id);if(typed.has(id)||i<0)i=fans.has(id)?fans.get(id):P().last();if(own)fans.set(id,i);const v=n*coins;note(`${who(d.user)}: ${name} ×${n} (${v} عملة) ← ${NAMES()[i]}`);
  if(v>=50&&im.length)Promise.race([pic('g'+name,im),new Promise(o=>setTimeout(o,1800))]).then(m=>P().send(i,v,m||P().pic('k'+i)));else P().send(i,v)};
/* الهدايا المتتالية توصل أكثر من مرة بعدد يزيد: نحسب الزيادة بس */
const combo=new Map(),shown=new Set();
const gift=d=>{const g=d.giftDetails||d.gift||{},gid=String(d.giftId||g.id||''),name=g.giftName||g.name||'هدية '+gid,coins=Math.max(1,+g.diamondCount||1),total=Math.max(1,+d.repeatCount||1),type=+(g.giftType||g.type||0),grp=String(d.groupId||'0'),can=type?type===1:!!(g.combo||grp!=='0');let n=total;
  if(can){const k=uid(d.user)+'|'+gid+'|'+grp,p=combo.get(k);if(p&&total>=p.n)n=total-p.n;combo.set(k,{n:total,at:Date.now()});if(combo.size>600)for(const[q,v]of combo)if(Date.now()-v.at>9e4)combo.delete(q)}
  if(!n)return;const i=slot(gid,name),im=urls(g.giftImage,g.icon,g.image,g.previewImage);if(i>=0&&!shown.has(i)&&im.length){shown.add(i);real(i,im)}put(d,i,n,coins,name,im)};
/* صورة الهدية الحقيقية من تيك توك تحل مكان رسمتنا في مسار الدولة أول ما توصل */
const real=(i,im)=>pic('g'+i,im).then(m=>{if(!m)return;try{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d',{willReadFrequently:true}),w=m.naturalWidth,h=m.naturalHeight,k=122/Math.max(w,h);x.drawImage(m,64-w*k/2,64-h*k/2,w*k,h*k);if(x.getImageData(5,5,1,1).data[3]>40&&x.getImageData(122,5,1,1).data[3]>40)return;P().setPic(i,c)}catch(e){}});
/* 50 لايك = عملة وحدة */
const lk=Array(11).fill(0);let likes=0;const like=d=>{const n=Math.max(1,+(d.likeCount??d.count)||1),id=uid(d.user),i=fans.has(id)?fans.get(id):10;likes+=n;lk[i]+=n;const c=Math.floor(lk[i]/50);if(c){lk[i]-=c*50;P().coin(i<10?i:P().last(),c)}};
/* بعد ما يختار، ما تتغير دولته إلا إذا كتب اسم الدولة لحاله، مو لأنه ذكرها وسط كلام */
const chat=d=>{const x=String(d.comment??d.content??'').slice(0,120),i=land(x);if(i<0)return;const id=uid(d.user);if(typed.has(id)&&(fans.get(id)===i||norm(x).split(/[^\p{L}]+/u).filter(Boolean).length>2))return;fans.set(id,i);typed.add(id);note(`${who(d.user)}: اختار ${NAMES()[i]}`)};
const seen=new Set(),dup=d=>{const m=d?.common?.msgId;if(!m||m==='0')return false;if(seen.has(m))return true;seen.add(m);if(seen.size>4000)seen.delete(seen.values().next().value);return false};
function handle(m){const d=m.data||{};switch(m.type){
  case'WebcastGiftMessage':if(d.user&&!dup(d))gift(d);break;
  case'WebcastChatMessage':if(d.user&&!dup(d))chat(d);break;
  case'WebcastLikeMessage':if(d.user&&!dup(d))like(d);break;
  case'room.status':if(d.state==='offline'||d.state==='ended')say('البث ما بدأ للحين','w');break}}
const url=()=>BASE+'?'+new URLSearchParams({uniqueId:user,apiKey:key,'features.bundleEvents':'true','features.schemaVersion':'v2'});
function live(){if(everLive&&dot.className==='ok')return;everLive=true;gap=0;fails=0;mark('ok');say('متصل ببثك','k',3500);box.hidden=true}
function again(s,t,cls){clearTimeout(timer);mark(cls||'w');if(t)say(t,cls||'w',everLive?4000:0);timer=setTimeout(connect,s*1000)}
function connect(){if(!run)return;clearTimeout(timer);const id=run;let s;try{s=new WebSocket(url())}catch(e){again(10,'ما قدرنا نتصل، بنعيد المحاولة');return}ws=s;lastMsg=Date.now();if(!everLive)say('نتصل ببثك','w');mark('w');
  s.onmessage=e=>{if(id!==run)return;lastMsg=Date.now();let o;try{o=JSON.parse(e.data)}catch(x){return}const l=Array.isArray(o.messages)?o.messages:o.type?[o]:[];for(const m of l){try{if(/^Webcast|^roomInfo|^tiktok\.connect/.test(m.type))live();handle(m)}catch(x){console.error(x)}}};
  s.onclose=e=>{if(id!==run||ws!==s)return;ws=null;const c=e.code;
    if(c===4401||c===4403){run=0;mark('b');pill.classList.remove('on');menu('المفتاح غلط أو ناقص. انسخه من جديد من موقع Euler Stream والصقه.');return}
    if(c===4404||c===4005){if(c===4005){everLive=false;fans.clear();typed.clear()}again(25,c===4005?'انتهى البث':'ننتظر البث يبدأ');return}
    if(c===4400){run=0;mark('b');menu('اسم الحساب غلط. اكتبه بدون @.');return}
    if(c===4429){again(45,'فيه اتصال ثاني مفتوح. اقفل لعبة الطيارات وماكينة الطباعة');return}
    gap=Math.min(40,gap?gap*1.7:3);if(!everLive&&++fails===4){stop();mark('b');pill.classList.remove('on');menu('ما قدرنا نتصل. تأكد من النت ومن مفتاح الربط، واضغط ابدأ.');return}again(gap,everLive?'':'ما قدرنا نتصل، بنعيد المحاولة')}}
function stop(){run=0;clearTimeout(timer);const o=ws;ws=null;try{o&&o.close()}catch(e){}}
function menu(msg){box.hidden=false;$('#phM').textContent=msg||'';$('#phM').className=msg&&!run?'er':'';feed()}
/* الشاشة ما تطفي وقت البث */
let lock=null;const wake=async()=>{try{if(!lock||lock.released)lock=await navigator.wakeLock?.request('screen')}catch(e){}};const again0=()=>{const o=ws;ws=null;try{o&&o.close()}catch(e){}lastMsg=Date.now();connect()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();return}if(run||demo)wake();if(run&&(!ws||ws.readyState>1||Date.now()-hid>15000&&Date.now()-lastMsg>15000))again0()});
setInterval(()=>{if(run&&ws&&ws.readyState===1&&!document.hidden&&Date.now()-lastMsg>120000)again0()},10000);
const sound=()=>{try{P().wake()}catch(e){}};
$('#ph form').onsubmit=e=>{e.preventDefault();const u=$('#phU').value.trim().replace(/^.*tiktok\.com\/@?/i,'').replace(/^@/,'').replace(/[/?].*$/,''),k=$('#phK').value.trim();if(!u){menu('اكتب اسم حسابك.');return}if(!k){menu('الصق مفتاح الربط أول.');return}
  document.activeElement?.blur?.();user=u;key=k;$('#phU').value=u;LS.set('sd_user',u);LS.set('sd_key',k);const was=demo;stopDemo();stop();begin(was);everLive=false;gap=0;fails=0;box.hidden=true;sound();wake();P().half(true);run=Date.now();connect()};
/* نفس البث: ترجع النتيجة. بث جديد: تبدأ من صفر */
let on=0;const begin=was=>{if(on&&!was)return;on=1;lk.fill(0);const x=P().back();if(!x){P().reset();fans.clear();typed.clear()}else for(const[u,i,w]of x.fans||[]){fans.set(u,i);if(w!==0)typed.add(u)}P().keep(()=>({fans:[...fans].slice(-3000).map(f=>[...f,typed.has(f[0])?1:0])}))};
/* تجربة بدون بث */
function stopDemo(){clearInterval(demo);demo=0}
$('#phT').onclick=()=>{stop();on=0;mark('');pill.classList.remove('on');box.hidden=true;sound();wake();stopDemo();P().half(true);P().keep(null);P().reset();let i=0;demo=setInterval(()=>{if(P().busy()>60)return;const n=++i%14===0?100:1+Math.floor(Math.random()*5);P().send(Math.floor(Math.random()*10),n)},900);say('هذي تجربة، ما هي بث','w',4000)};
/* ضغطة مطولة على الشاشة ترجع الإعدادات */
let hold=0,at=null;const up=()=>{clearTimeout(hold);at=null},ask=()=>{at=null;if(box.hidden)menu(run?'السباق شغال وراك. اضغط ابدأ عشان ترجع له.':'')};
addEventListener('pointerdown',e=>{if(!box.hidden)return;sound();clearTimeout(hold);at=[e.clientX,e.clientY];hold=setTimeout(ask,1400)});addEventListener('pointermove',e=>{if(at&&Math.hypot(e.clientX-at[0],e.clientY-at[1])>24)up()});addEventListener('pointerup',up);addEventListener('pointercancel',up);
/* الآيفون ما يقبل تشغيل الصوت إلا مع رفع الإصبع */
for(const t of['touchend','click','keydown'])addEventListener(t,()=>{if(run||demo)sound()},{passive:true,capture:true});
addEventListener('contextmenu',e=>{if(!box.contains(e.target))e.preventDefault()});
/* من الشاشة الرئيسية: الآيفون يعطي ارتفاع ناقص، ناخذ ارتفاع الشاشة كامل */
const root=document.documentElement,fit=()=>{if(/^INPUT$/.test(document.activeElement?.tagName||''))return;const on=navigator.standalone===true&&innerWidth<screen.height&&!matchMedia('(orientation:landscape)').matches;root.classList.toggle('sa',on);root.style.setProperty('--h',on?Math.max(screen.width,screen.height)+'px':'100%')};
fit();for(const v of['resize','orientationchange','pageshow'])addEventListener(v,()=>setTimeout(fit,60));addEventListener('focusout',()=>setTimeout(()=>{scrollTo(0,0);fit()},120));
addEventListener('race-ready',()=>{$('#phF').disabled=false});
window.__ph={state:()=>({run:!!run,dot:dot.className,pill:pill.classList.contains('on')?pill.textContent:'',box:!box.hidden,log:[...log],stat:{...stat},likes,fans:[...fans]})};
})();
