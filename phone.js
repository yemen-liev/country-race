/* نسخة الجوال: تقرا هدايا وتعليقات البث من Euler Stream مباشرة وتوصلها للعبة. المفتاح ينحفظ في الجوال نفسه بس */
(()=>{
const $=s=>document.querySelector(s),R=()=>window.race,LS={get(k){try{return localStorage.getItem(k)||''}catch(e){return''}},set(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
const local=/^(localhost|127\.)/.test(location.hostname),BASE=local&&new URLSearchParams(location.search).get('ws')||'wss://ws.eulerstream.com';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),low=x=>String(x||'').trim().toLowerCase();
const box=document.createElement('div');box.id='ph';box.innerHTML=`<form autocomplete="off"><h1>سباق الدول</h1>
<label for="phU">حسابك في تيك توك</label><input id="phU" dir="ltr" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40">
<label for="phK">مفتاح الربط</label><input id="phK" type="password" dir="ltr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="200" placeholder="الصق المفتاح هنا"><small>ينحفظ في هذا الجوال بس، وما يطلع في البث.</small>
<p id="phM" role="status"></p><button class="go">ابدأ</button><button type="button" class="tr" id="phT">جرّب بدون بث</button><div id="phL"></div></form>`;
document.body.append(box);const pill=document.createElement('div');pill.id='phP';pill.setAttribute('role','status');document.body.append(pill);const dot=document.createElement('i');dot.id='phD';document.body.append(dot);
let fails=0,hid=0;let user=LS.get('sd_user')||'manadeeb.ksa',key=LS.get('sd_key'),ws=null,timer=0,run=0,gap=0,everLive=false,lastMsg=0;$('#phU').value=user;$('#phK').value=key;
const log=[],note=t=>{log.unshift(t);log.length=Math.min(log.length,6);if(!box.hidden)feed()};let likes=0;const feed=()=>$('#phL').innerHTML=log.length||likes||window.__fps?(window.__fps?`<span>الوضوح ${$('#gl').width}×${$('#gl').height}، ${window.__fps} لقطة بالثانية</span>`:'')+'<b>آخر ما وصل</b>'+(likes?'<span>لايكات: '+likes+'</span>':'')+log.map(x=>'<span dir="auto">'+esc(x)+'</span>').join(''):'';
let pt=0;const say=(t,cls,ms)=>{clearTimeout(pt);pill.textContent=t;pill.className=cls||'';pill.classList.add('on');if(ms)pt=setTimeout(()=>pill.classList.remove('on'),ms)},mark=c=>{dot.className=c};
/* لو شخصين لهم نفس الاسم ما ينخلطون */
const names=new Map(),owner=new Map(),nm=u=>{const id=String(u?.uniqueId||u?.displayId||u?.userId||u?.id||u?.idStr||'?');if(names.has(id))return names.get(id);let n=String(u?.nickname||id).replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g,'').trim()||id;while(owner.has(n))n+='\u200B';names.set(id,n);owner.set(n,id);return n};
const KEYS=['Rose','TikTok','Heart Me','GG','Ice Cream Cone','Love Letter','Coffee','Football','Tennis','Lightning Bolt'],seen=new Set(),combo=new Map();
const dup=d=>{const m=d?.common?.msgId;if(!m||m==='0')return false;if(seen.has(m))return true;seen.add(m);if(seen.size>4000)seen.delete(seen.values().next().value);return false};
/* الهدايا المتتالية توصل أكثر من مرة بعدد يزيد: نحسب الزيادة بس */
function gift(d){const g=d.giftDetails||d.gift||{},id=String(d.giftId||g.id||''),name=g.giftName||g.name||'',coins=Math.max(1,+g.diamondCount||1),total=Math.max(1,+d.repeatCount||1),type=+(g.giftType||g.type||0),gid=String(d.groupId||'0'),can=type?type===1:(g.combo||gid!=='0');let n=total;
  if(can){const k=String(d.user?.userId||d.user?.id||d.user?.uniqueId||'')+'|'+id+'|'+gid,p=combo.get(k);if(p&&total>=p.n)n=total-p.n;combo.set(k,{n:total,at:Date.now()});if(combo.size>600)for(const[q,v]of combo)if(Date.now()-v.at>9e4)combo.delete(q)}
  if(!n)return;const who=nm(d.user),slot=KEYS.find(k=>low(k)===low(name));R().gift({user:who,gift:slot||'-',count:n,coins});note(`${who}: ${name||'هدية '+id} ×${n} (${coins} عملة)`)}
function handle(m){const d=m.data||{};switch(m.type){
  case'WebcastGiftMessage':if(!dup(d))gift(d);break;
  case'WebcastChatMessage':if(!dup(d)){const u=nm(d.user),x=String(d.comment??d.content??'').slice(0,120);R().comment({user:u,text:x});note(u+': '+x)}break;
  case'WebcastLikeMessage':if(!dup(d)){const n=Math.max(1,+(d.likeCount??d.count)||1);likes+=n;R().like({user:nm(d.user),count:n})}break;
  case'room.status':if(d.state==='offline'||d.state==='ended')say('البث ما بدأ للحين','w');break}}
const url=()=>BASE+'?'+new URLSearchParams({uniqueId:user,apiKey:key,'features.bundleEvents':'true','features.schemaVersion':'v2'});
function live(){if(everLive&&dot.className==='ok')return;everLive=true;gap=0;fails=0;mark('ok');say('متصل ببثك','k',3500);box.hidden=true}
function again(s,t,cls){clearTimeout(timer);mark(cls||'w');if(t)say(t,cls||'w',everLive?4000:0);timer=setTimeout(connect,s*1000)}
function connect(){if(!run)return;clearTimeout(timer);const id=run;let s;try{s=new WebSocket(url())}catch(e){again(10,'ما قدرنا نتصل، بنعيد المحاولة','w');return}ws=s;lastMsg=Date.now();if(!everLive)say('نتصل ببثك','w');mark('w');
  s.onmessage=e=>{if(id!==run)return;lastMsg=Date.now();let o;try{o=JSON.parse(e.data)}catch(x){return}const l=Array.isArray(o.messages)?o.messages:o.type?[o]:[];for(const m of l){try{if(/^Webcast|^roomInfo|^tiktok\.connect/.test(m.type))live();handle(m)}catch(x){console.error(x)}}};
  s.onclose=e=>{if(id!==run||ws!==s)return;ws=null;const c=e.code;
    if(c===4401||c===4403){run=0;mark('b');pill.classList.remove('on');open('المفتاح غلط أو ناقص. انسخه من جديد من موقع Euler Stream والصقه.');return}
    if(c===4404||c===4005){everLive=c===4005?false:everLive;again(25,c===4005?'انتهى البث':'ننتظر البث يبدأ','w');return}
    if(c===4400){run=0;mark('b');open('اسم الحساب غلط. اكتبه بدون @.');return}
    if(c===4429){again(45,'فيه اتصال ثاني مفتوح، ننتظر','w');return}
    gap=Math.min(40,gap?gap*1.7:3);if(!everLive&&++fails===4){stop();mark('b');pill.classList.remove('on');open('ما قدرنا نتصل. تأكد من النت ومن مفتاح الربط، واضغط ابدأ.');return}again(gap,everLive?'':'ما قدرنا نتصل، بنعيد المحاولة','w')}}
function stop(){run=0;clearTimeout(timer);try{ws&&ws.close()}catch(e){}ws=null}
function open(msg){box.hidden=false;$('#phM').textContent=msg||'';$('#phM').className=msg&&!run?'er':'';feed()}
/* الشاشة ما تطفي وقت البث */
let lock=null;const wake=async()=>{try{if(!lock||lock.released)lock=await navigator.wakeLock?.request('screen')}catch(e){}};const fresh=()=>{const o=ws;ws=null;try{o&&o.close()}catch(e){}lastMsg=Date.now();connect()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();return}if(run||demo)wake();if(run&&(!ws||ws.readyState>1||Date.now()-hid>15000&&Date.now()-lastMsg>15000))fresh()});
setInterval(()=>{if(run&&ws&&ws.readyState===1&&!document.hidden&&Date.now()-lastMsg>120000)fresh()},10000);
let demo=0;const sound=()=>{try{R().sound(true)}catch(e){}};
box.querySelector('form').onsubmit=e=>{e.preventDefault();const u=$('#phU').value.trim().replace(/^.*tiktok\.com\/@?/i,'').replace(/^@/,'').replace(/[/?].*$/,''),k=$('#phK').value.trim();if(!u){open('اكتب اسم حسابك.');return}if(!k){open('الصق مفتاح الربط أول.');return}
  document.activeElement?.blur?.();user=u;key=k;$('#phU').value=u;LS.set('sd_user',u);LS.set('sd_key',k);stopDemo();stop();everLive=false;gap=0;fails=0;box.hidden=true;sound();wake();run=Date.now();connect()};
/* تجربة بدون بث: تتأكد من الصوت والحركة */
function stopDemo(){clearInterval(demo);demo=0}
$('#phT').onclick=()=>{stop();mark('');pill.classList.remove('on');box.hidden=true;sound();wake();stopDemo();const N=['مشاهد 1','مشاهد 2','مشاهد 3','مشاهد 4'];demo=setInterval(()=>{const T=R().TEAMS;R().gift({user:N[Math.floor(Math.random()*4)],gift:T[Math.floor(Math.random()*T.length)].gift,count:1+Math.floor(Math.random()*4),coins:1})},1400);say('هذي تجربة، ما هي بث','w',4000)};
/* ضغطة مطولة على الشاشة ترجع الإعدادات */
let hold=0,at=null;const up=()=>{clearTimeout(hold);at=null},menu=()=>{at=null;if(box.hidden)open(run?'اللعبة شغالة وراك. اضغط ابدأ عشان ترجع لها.':'')};
addEventListener('pointerdown',e=>{if(!box.hidden)return;sound();clearTimeout(hold);at=[e.clientX,e.clientY,performance.now()];hold=setTimeout(menu,1400)});addEventListener('pointermove',e=>{if(at&&Math.hypot(e.clientX-at[0],e.clientY-at[1])>24)up()});addEventListener('pointerup',()=>{if(at&&performance.now()-at[2]>1400)menu();up()});addEventListener('pointercancel',up);
addEventListener('contextmenu',e=>{if(!box.contains(e.target))e.preventDefault()});
/* من الشاشة الرئيسية: الآيفون يعطي ارتفاع ناقص، ناخذ ارتفاع الشاشة كامل */
const root=document.documentElement,fit=()=>{const h=screen.height,on=(navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches)&&innerWidth<innerHeight&&h>innerHeight&&h-innerHeight<110;if(/^(INPUT)$/.test(document.activeElement?.tagName||''))return;root.classList.toggle('sa',on);root.style.setProperty('--h',on?h+'px':'100%')};
fit();for(const v of['resize','orientationchange','pageshow'])addEventListener(v,()=>setTimeout(fit,60));addEventListener('focusout',()=>setTimeout(()=>{scrollTo(0,0);fit()},120));
/* لو الجوال سحب كرت الشاشة وما رجعه: نفتح الصفحة من جديد */
let gone=0;const gl=$('#gl');gl.addEventListener('webglcontextlost',()=>gone=Date.now());gl.addEventListener('webglcontextrestored',()=>gone=0);setInterval(()=>{if(!gone||document.hidden)return;if(Date.now()-gone>8000)location.reload();},1000);document.addEventListener('visibilitychange',()=>{if(gone)gone=Date.now()});
window.__ph={state:()=>({run:!!run,dot:dot.className,pill:pill.className.includes('on')?pill.textContent:'',box:!box.hidden,log:[...log]})};
})();
