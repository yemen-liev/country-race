/* الربط: يقرا هدايا ومتابعات البث من Euler Stream مباشرة ويرسلها للماكينة. المفتاح ينحفظ في الجوال نفسه بس */
(()=>{
const $=s=>document.querySelector(s),P=()=>window.printer,LS={get(k){try{return localStorage.getItem(k)||''}catch(e){return''}},set(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
const local=/^(localhost|127\.)/.test(location.hostname),Q=new URLSearchParams(location.search),BASE=local&&Q.get('ws')||'wss://ws.eulerstream.com',VIA=local&&Q.get('via')||'https://wsrv.nl/';
const box=$('#ph'),pill=$('#phP'),dot=$('#phD');
let user=LS.get('sd_user')||'manadeeb.ksa',key=LS.get('sd_key'),ws=null,timer=0,run=0,gap=0,fails=0,hid=0,everLive=false,lastMsg=0,demo=0;$('#phU').value=user;$('#phK').value=key;
/* اللي يكتب اسمه في التعليقات ("اسمي محمد" أو "اكتب سارة")، الماكينة تكتبه له بالخط العربي مع رسم بالحبر، بدون صورة.
   مرة وحدة لكل شخص، ولو صحّح اسمه قبل ما تنطبع ورقته ينكتب الجديد. اللي دعم ينكتب اسمه مع إكليل وورد، والهدية الكبيرة معها تاج */
addEventListener('printer-ready',()=>P().tips(['اكتب اسمك في التعليقات','ونكتبه لك بالخط العربي','ابعث وردة','وشوف حظك اليوم']));
/* الوردة: اللي يرسلها تنطبع له ورقة "حظك اليوم" باسمه وفال طريف، بدل ورقة الشكر. كل مرة فال جديد ما تكرر عليه */
const LUCK=["اليوم بيجيك خبر يفرحك، بس لا تنام عنه", "فيه أحد يذكرك بالخير الحين", "قهوتك اليوم بتطلع مضبوطة من أول مرة", "بتلقى فلوس منسية في جيب ثوب قديم", "اليوم يومك، حتى الإشارة بتفتح لك خضرا", "بتضحك اليوم من قلب على شي بسيط", "سرّك اليوم خله في قلبك، الجدار له أذنين", "الشبكة اليوم بتكون في صفك من أول الصبح", "أحد بيعزمك على عزيمة، لا تتردد", "بترجع لك سالفة قديمة وتضحك عليها", "اليوم مناسب تبدأ الشي اللي مأجله", "اليوم عندك صبر ما عند أحد", "بتسمع أغنية تحبها وانت ما توقعت", "الليلة بتنام نومة ما نمتها من زمان", "اللي في بالك بيكلمك قريب", "بتكسب نقاش اليوم بدون ما ترفع صوتك", "أكلتك المفضلة بتكون قدامك اليوم", "أحد بيمدحك وانت مو موجود", "خطوة صغيرة اليوم بتفرق معك بكرة", "اليوم طالع أحلى من أمس، ولا تنكر", "بتخلص شغلك بدري وتلحق تستانس", "الشي اللي تبيه بيجيك بروحه، بس اصبر", "قلبك أبيض، وهذا بيرجع لك بالخير", "بتلقى موقف قريب من الباب على طول", "الناس بتضحك على نكتتك حتى لو بايخة", "شخص قديم بيرجع يسلّم عليك", "طريقك اليوم بدون زحمة", "بتتعلم اليوم شي جديد يفيدك", "الأشياء الحلوة بتجيك وحدة ورا وحدة", "بتنجح في الشي اللي خايف منه", "يومك أخضر من أوله لآخره", "حظك اليوم مثل وردتك: حلو وريحته زينة", "الليلة بتشوف حلم حلو، تذكّره الصبح", "بيجيك ضيف خفيف دم", "اليوم أحد بيرد لك جميل قديم", "كلمة حلوة منك اليوم بتفرّح أحد كثير", "اليوم بتلقى الشي اللي ضايع منك", "بيطلع لك وقت فاضي تسوي فيه اللي تحب", "الدعوة اللي دعيتها بتتحقق قريب بإذن الله", "اليوم بتحس إنك أخف وأريح", "فيه مفاجأة صغيرة تنتظرك آخر اليوم", "بتربح تحدي مع ربعك اليوم", "جوالك اليوم بيشحن بسرعة ويقعد طويل", "بتشرب شاي على مزاجك اليوم", "بتلقى الكلام المناسب في الوقت المناسب", "اليوم بيقولون لك: وش هالزين", "بيتصل عليك أحد يفرحك صوته", "خلك قريب من أهلك اليوم، فيها خير", "حظك اليوم ممتاز، ولو ترسل وردة ثانية يصير أحسن"];
const isRose=c=>c.gid==='5655'||/rose|وردة|ورده/i.test(c.name),lucky=new Map();
const luckFor=id=>{const had=lucky.get(id)||new Set();if(had.size>=LUCK.length)had.clear();let i;do{i=Math.random()*LUCK.length|0}while(had.has(i));had.add(i);lucky.set(id,had);return LUCK[i]};
const ASK=/^(?:(?:لو\s*سمحت|الله\s*يخليك|تكفى|تكفون|ممكن)\s*)?(?:(?:(?:(?:اكتب|ارسم|سو)(?:ي|وا)?(?:\s*(?:لي|لنا))?|ابي|أبي|ابغى|أبغى|ودي)\s*)?(?:اسمي|اسم)(?:\s*هو)?|(?:اكتب|ارسم)(?:ي|وا)?(?:\s*(?:لي|لنا))?|my\s+name\s+is)(?![\p{L}])[\s:：\-ـ]*/iu;
const named=new Map(),gave=new Map(),tier=id=>{const g=gave.get(id)||0;return g>50?2:g?1:0};
/* هل التعليق اسم؟ "اسمي محمد" وين ما جات، "اكتب سارة"، "أنا نوف"، أو الاسم بروحه: اسم معروف، أو أبو/أم فلان، أو عبد كذا،
   أو يشبه اسم حسابه. السلام والترحيب والكلام العادي ما ينحسب اسم */
const norm=x=>String(x||'').replace(/[إأآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u065F\u0670ـ]/g,'').toLowerCase();
const NAMES=new Set(`محمد أحمد احمد محمود مصطفى علي عمر عثمان أبوبكر خالد سعد سعود سعيد سالم سلطان سلمان سليمان صالح صلاح ناصر نايف نواف فهد فيصل فارس فراس فواز تركي بندر مشعل متعب ماجد مجيد ماهر منصور منير مازن مالك مراد مروان مساعد مشاري مطلق مفلح مقرن مهند موسى عيسى يوسف يعقوب إبراهيم ابراهيم إسماعيل اسماعيل إسحاق يحيى زكريا إلياس ادريس إدريس يونس هود صالح لقمان آدم ادم نوح أيوب ايوب داود داوود هارون حمد حمود حامد حميد حمدان حسن حسين حسام حازم حاتم حارث حمزة جاسم جابر جبر جمال جميل جلال جواد زياد زيد زايد زامل زكي راشد  راكان ريان رائد رامي رياض رضا رضوان رعد ركان شادي شاكر شريف شهاب شهد طارق طلال طلحة طه ظافر عادل عارف عاصم عامر عباس عبيد عبود عزيز عزام عصام علاء عماد عمار عمران عوض عون غازي غانم غسان فادي فاضل فالح فايز فتحي فرج فريد فلاح قاسم قيس كريم كمال كنان لؤي لؤى لافي مأمون مبارك مجاهد محسن مختار مدحت مرزوق مسفر مشهور مطر معاذ معتز مهدي مؤيد موفق نادر ناجي نبيل نجيب نزار نصر نضال نعمان نهار هاشم هاني هزاع هشام هيثم وائل وليد وسام وضاح وحيد ياسر ياسين يزن يزيد سيف سامي سامر سمير سهيل شامل صقر صهيب ضاري عايض عبدالله عبدالرحمن عبدالعزيز عبدالكريم عبدالرحيم عبدالمجيد عبدالمحسن عبدالإله عبدالاله عبدالملك عبدالسلام عبدالوهاب عبدالرزاق عبداللطيف عبدالحكيم عبدالخالق عبدالناصر عبدالقادر عبدالباسط عبدالمنعم عبدالهادي عبدالفتاح عبدالحميد عبدالجليل غيث ليث نمر أنس انس أسامة اسامة أمجد امجد أمين امين أنور انور أيمن ايمن إياد اياد أكرم اكرم أشرف اشرف إيهاب ايهاب باسل باسم بدر برهان بسام بشير بلال بهاء تامر تميم توفيق ثامر ثابت جراح جمعان حيدر خليل خليفة خميس دحام ذياب ذيب راجح رشيد سعدون سند شجاع شافي صبري صفوان ضيف الله عبيدالله عتيبي عقيل عمرو عواد عيد عيضة غالب فتح فواد فؤاد قصي لبيب مالك ماجد محمدعلي مرعي مسلم مشرف مصلح معن مفرح منيف ميثم نجم نواف هادي همام وديع ياقوت يامن عزوز حمودي عبودي فيصلو بو فاطمة عائشة خديجة مريم زينب سارة ساره نورة نوره نور نوف ريم ريما رنا رنيم رهف روان رزان ربى رغد لمى لما لين لينا ليان ليلى ليلي لولو لطيفة منى مها مي مياء ميار ميرا ميس ملاك منيرة موضي مشاعل ندى نجلاء نجود نهى نوال نادية هند هيا هيفاء هدى هالة هاجر وعد وفاء وجدان ياسمين يارا جود جنى جنا جمانة جواهر حصة حنان حلا حياة خلود دانة دانه دلال دعاء ديما رحاب رحمة رقية رؤى روى رولا زهراء زهرة سلمى سلوى سماح سمر سمية سهام سهى سوسن شهد شيماء صفاء صفية ضحى عبير عزة علياء عنود العنود غادة غدير غيداء فجر فرح فريدة كوثر لجين لبنى أمل امل أماني اماني أسماء اسماء أروى اروى إيمان ايمان آلاء الاء أريج اريج آية اية بشرى بتول بيان تهاني تغريد ثريا جيهان حنين حوراء خولة دينا ريهام زينة شروق شوق عفاف غلا غزل فدوى قمر لميس مرام مروة مريام منار مودة نسرين نسيم نهال هبة هتون هنادي هيام وئام ود وصال جوري جوريه تالا تالين ساجدة أسيل اسيل أفنان افنان ألين الين mohammed mohamed muhammad ahmed ahmad ali omar khaled khalid saad saud salem sultan fahad faisal fares nawaf turki majed mansour yousef youssef ibrahim hamad hassan hussein jassim ziad zayed rashid rayan abdullah abdulaziz abdulrahman sami saif bader badr anas osama ayman sara sarah noura nora noor nour reem rana lama lina layla leila mona maha mariam maryam fatima aisha hind haya huda dana jana joud shahd ghala lulu`.split(/\s+/).map(norm));
const NOT=/^(?:ال)?سلام|^وعليكم|^هل[اا]|^مرحب|^حي[اي]|^يا\s*هلا|^ياهلا|^شكر|^تسلم|^يعطيك|^الله|^ما\s*شاء|^تبارك|^ه{2,}|^خخ|^واو|^حلو|^جميل|^روع|^منور|^نور(?:ت|تي|تو)?$|^تمام|^صح|^لا$|^نعم$|^اي[هو]?$|^اوك|^ok\b|^hi\b|^hello|^lol|^wow/iu;
const isName=(t,u)=>{if(NOT.test(t))return false;const w=t.split(' '),f=norm(w[0]);if(NAMES.has(f))return true;
 if(/^(?:ابو|بو|ام)$/.test(f)&&w.length>1)return true;if(/^عبد/.test(f)&&(f.length>4||w.length>1))return true;
 const tt=norm(t).replace(/\s/g,''),nk=norm(`${u?.nickname||''} ${u?.uniqueId||''}`).replace(/[^\p{L}]/gu,'');return [...tt].length>=3&&nk.includes(tt)};
const heard=(u,text)=>{const id=uid(u);if(id==='?')return;let t=String(text||'').replace(/[\u0000-\u001f\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,'').replace(/^(?:@\S+\s*)+/,'').trim(),asked=false;
 const at=t.search(/(?:^|\s)(?:اسمي|إسمي|اسمى)(?=\s|:|$)/);
 if(ASK.test(t)){t=t.replace(ASK,'');asked=true}else if(at>=0){t=t.slice(at).replace(/^\s*(?:اسمي|إسمي|اسمى)(?:\s*هو)?[\s:：\-ـ]*/,'');asked=true}
 t=t.replace(/[^\p{L}\p{M}\s]/gu,' ').replace(/\s+/g,' ').trim();
 if(!asked){const a=t.match(/^(?:انا|أنا)\s+(.+)$/);if(a)t=a[1];if(!isName(t,u))return}
 if(!t||[...t].length>24||t.split(' ').length>(asked?4:3))return;
 // every name goes straight to the front of the queue. Only the same name again within 30 s, or a 4th name while 3 still wait, is let go
 const o=named.get(id)||{n:new Map(),jobs:[]},key=norm(t).replace(/\s/g,'');if(Date.now()-(o.n.get(key)||0)<3e4||o.jobs.filter(q=>P().has(q)).length>=3)return;
 const j={id,name:t,why:'name',cal:tier(id),ready:true};o.last=t;named.set(id,o);if(P().add(j)===j){o.n.set(key,Date.now());o.jobs=o.jobs.filter(q=>P().has(q)).concat(j);named.set(id,o);note(`${who(u)}: اسمه ${t}`)}};
const log=[],note=t=>{log.unshift(t);log.length=Math.min(log.length,8);if(!box.hidden)feed()};
const feed=()=>{const l=$('#phL');l.textContent='';if(!log.length)return;const b=document.createElement('b');b.textContent='آخر ما وصل';l.append(b);for(const t of log){const s=document.createElement('span');s.dir='auto';s.textContent=t;l.append(s)}};
let pt=0;const say=(t,cls,ms)=>{clearTimeout(pt);pill.textContent=t;pill.className=(cls||'')+' on';if(ms)pt=setTimeout(()=>pill.classList.remove('on'),ms)},mark=c=>{dot.className=c};
const clean=(s,n=22)=>{s=[...String(s||'').replace(/[\u0000-\u001f\u00AD\u034F\u115F\u1160\u17B4\u17B5\u180E\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\u2800\u3164\uFEFF\uFFA0]/g,'').replace(/\s+/g,' ').trim()];return s.length>n?s.slice(0,n-1).join('').trim()+'…':s.join('')};
const uid=u=>String(u?.userId||u?.id||u?.uniqueId||u?.displayId||u?.nickname||'?'),who=u=>clean(u?.nickname)||clean(u?.uniqueId||u?.displayId)||'مشاهد';
/* الصور: مباشرة من تيك توك، ولو ما سمحت المتصفح نجيبها عن طريق وسيط صور، ولو ما جت أبد نطبع أول حرف من الاسم */
const urls=(...im)=>{const o=[];for(const i of im){if(!i)continue;const l=Array.isArray(i)?i:i.url||i.urlList||i.mUrls||i.urls||[];for(const x of Array.isArray(l)?l:[l])if(typeof x==='string'&&/^https:\/\//.test(x)&&!o.includes(x))o.push(x)}return o.sort((a,b)=>/\.heic/i.test(a)-/\.heic/i.test(b))};
const one=(src,ms)=>new Promise((ok,no)=>{const i=new Image;let t=setTimeout(()=>{i.src='';no()},ms);i.crossOrigin='anonymous';i.referrerPolicy='no-referrer';i.onload=()=>{clearTimeout(t);i.naturalWidth>1?ok(i):no()};i.onerror=()=>{clearTimeout(t);no()};i.src=src});
const stat={d:0,v:0,x:0},cache=new Map();
const fetchPic=async l=>{for(const u of l.slice(0,2))try{const i=await one(u,2500);stat.d++;return i}catch(e){}for(const u of l.slice(0,2))try{const i=await one(VIA+'?w=480&h=480&fit=inside&output=png&url='+encodeURIComponent(u),4000);stat.v++;return i}catch(e){}stat.x++;return null};
const pic=(k,l)=>{if(!l.length)return Promise.resolve(null);if(!cache.has(k)){const p=fetchPic(l);cache.set(k,p);p.then(i=>{if(!i)cache.delete(k)});if(cache.size>140)cache.delete(cache.keys().next().value)}return cache.get(k)};
const print=(j,a,b)=>{const q=P().add(j);if(!q){return}if(q!==j)return;Promise.all([a,b]).then(([x,y])=>{q.pic=x;q.gift=y;q.ready=true})};
/* كل من ظهر في البث: دخل أو علّق أو كبس أو تابع أو أرسل. منهم بس تختار الماكينة وقت الهدوء */
const crowd=new Map(),face=u=>urls(u.profilePictureMedium,u.profilePictureLarge,u.profilePicture,u.avatarMedium,u.avatarThumb);
const meet=u=>{const id=uid(u);if(id==='?'||!(u.nickname||u.uniqueId||u.displayId))return id;const c=crowd.get(id);if(c){if(face(u).length)c.u=u}else{crowd.set(id,{u,n:0,at:0});if(crowd.size>500)crowd.delete(crowd.keys().next().value)}stay(id,u);return id};
const sheet=(u,why,say)=>{const id=uid(u),name=who(u),j={id,name,why,say},ok=P().add(j)===j;if(ok){const c=crowd.get(id);if(c){c.n++;c.at=Date.now()}pic('u'+id,face(u)).then(x=>{j.pic=x;j.ready=true})}return ok};
/* اللي ينطبع: الداعم (هدية) قبل الكل، بعده المتابع الجديد، بعده اللي كبس 50 مرة، وآخرهم الترحيب باللي يدخل البث.
   التعليقات ووقت الهدوء والفعاليات (هويتي، جوازي، إهداء، شاي ولا قهوة، العائلة) ما تنطبع. EXTRA=true يرجعها */
const EXTRA=false;
/* متابعة: ورقة وحدة لكل شخص في البث */
const fans=new Set();
const follow=u=>{const id=meet(u);if(fans.has(id))return;fans.add(id);note(who(u)+': متابعة');sheet(u,'','متابع جديد')};
/* ---- الفعاليات (الأشكال والأسماء في events.js) ---- */
const E=window.EV,FAMILY=30,visits=new Map(),given=new Map(),givers=new Set(),wrote=new Map(),shownPass=new Map(),newFam=[],inFam=new Set();
const put=(key,why,data,paint,u)=>{const j={id:key,name:data.name||'',why,...paint(data)},ok=P().add(j)===j;if(ok){if(u)pic('u'+uid(u),face(u)).then(x=>{data.pic=x;j.ready=true});else j.ready=true}return ok};
/* الحضور: كل 5 دقايق يظهر فيها الشخص (تعليق أو تكبيس أو هدية) بختم */
const stamps=id=>{const v=visits.get(id);return v?Math.min(5,v.b.size):0};
function stay(id,u){if(!EXTRA)return;const now=Date.now();let v=visits.get(id);if(!v){visits.set(id,v={t:now,b:new Set()});if(visits.size>1500)visits.delete(visits.keys().next().value)}const b=Math.floor((now-v.t)/3e5);if(b>0)v.b.add(b);if(v.b.size>=5&&!v.gold&&(shownPass.get(id)?.n||0)<5){v.gold=1;passport(u,id)}
 if(!inFam.has(id)){inFam.add(id);newFam.push({id,u,name:who(u)});if(newFam.length>=FAMILY)poster(newFam.splice(0,FAMILY))}}
const passport=(u,id)=>{const n=stamps(id),s=shownPass.get(id);if(s&&s.n>=n)return false;if(!put('p:'+id,'event',{name:who(u),n},E.pass,u))return false;shownPass.set(id,{n});note(`${who(u)}: جواز (${n} أختام)`);return true};
const poster=L=>Promise.all(L.map(f=>pic('u'+f.id,face(f.u)).then(x=>({name:f.name,pic:x})))).then(R=>{put('fam'+Date.now(),'big',{},()=>E.family(R));note('صورة العائلة: '+R.length)});
/* الهوية: مرة لكل شخص، ولو أرسل هدية بعدها ياخذ الذهبية بنفس لقبه */
let bag=[];const title=f=>{if(!bag.length)bag=E.TITLES.map((_,i)=>i).sort(()=>Math.random()-.5);return E.TITLES[bag.pop()][f?1:0]};
const identity=(u,id)=>{const gold=givers.has(id),g=given.get(id);if(g&&(g.gold||!gold))return false;const name=who(u),d={name,gold,no:g?g.no:given.size+1,title:g?g.title:title(E.isF(name))};if(!put('i:'+id,'event',d,E.card,u))return false;given.set(id,{no:d.no,title:d.title,gold});note(`${name}: هوية (${d.title})`);return true};
let wish=Math.random()*8|0;const dedicate=(u,id,to)=>{if(Date.now()-(wrote.get(id)||0)<18e4)return false;const name=who(u);if(!put('d:'+id,'event',{},()=>E.letterTo(name,to||'شخص غالي',E.WISH[wish++%E.WISH.length])))return false;wrote.set(id,Date.now());note(`${name}: إهداء إلى ${to||'شخص غالي'}`);return true};
/* شاي ولا قهوة: كل 10 دقايق سؤال جديد، والنتيجة تنطبع كل دقيقتين ونص إذا تغيرت */
const duel={i:0,on:0,last:0,seen:-1,v:new Map()},score=()=>{let a=0,b=0;for(const x of duel.v.values())x?b++:a++;return[a,b]};
const vote=(id,W)=>{if(!duel.on)return;const T=E.TOP[duel.i],h=[0,1].map(k=>W.some(w=>T.s[k].has(w)||T.s[k].has(E.bare(w))));if(h[0]===h[1])return;duel.v.set(id,h[0]?0:1)};
const showDuel=end=>{const[a,b]=score(),T=E.TOP[duel.i];if(put('v'+Date.now(),'show',{},()=>E.duel(T,a,b,end))){duel.last=Date.now();duel.seen=a*1e4+b}};
/* أول تعليق: اسمه وصورته مرة وحدة. ولو كتب هويتي أو جوازي أو إهداء تنطبع له ورقتها بدالها */
const spoke=new Set(),chat=(u,text)=>{const id=meet(u);if(id==='?')return;const W=E.norm(text).split(/[^\p{L}]+/u).filter(Boolean),to=E.target(text);vote(id,W);
 let did=null;if(W.includes('هويتي')||W.length<3&&W.includes('هويه'))did=identity(u,id);else if(W.includes('جوازي')||W.length<3&&W.includes('جواز'))did=passport(u,id);else if(to!==null)did=dedicate(u,id,to);if(did){spoke.add(id);return}
 if(spoke.has(id))return;if(sheet(u,'chat','شكرًا لتعليقك')){spoke.add(id);note(who(u)+': أول تعليق')}};
/* 50 تكبيسة من نفس الشخص: اسمه وصورته مرة وحدة */
const TAPS=50,taps=new Map(),like=d=>{const u=d.user,id=meet(u);if(id==='?')return;const n=taps.get(id)||0;if(n<0)return;const m=n+Math.max(1,+(d.likeCount??d.count)||1);if(m<TAPS){taps.set(id,m);return}if(sheet(u,'like','شكرًا على التكبيس')){taps.set(id,-1);note(who(u)+': 50 تكبيسة')}else taps.set(id,m)};
/* كل من يدخل البث: ورقة ترحيب مرة وحدة، بعد الداعمين والمتابعين والتكبيس. اللي ينتظر دقيقتين ينشال (الماكينة) */
const came=new Set();
const enter=u=>{const id=meet(u);if(id==='?'||came.has(id)||fans.has(id))return;if(sheet(u,'hi','نوّرت البث')){came.add(id);note(`${who(u)}: دخل البث`)}};
/* وقت الهدوء: تطبع اثنين من الموجودين على ورقة وحدة، والأولوية للي ما انطبع لهم. نفس الشخص ما يتكرر قبل نص دقيقة */
let quiet=0;setInterval(()=>{if(!EXTRA||!run||document.hidden||dot.className!=='ok'||!P()?.idle())return void(quiet=0);if(++quiet<3)return;const L=[...crowd.values()].filter(c=>Date.now()-c.at>3e4);if(!L.length)return;L.sort((a,b)=>a.n-b.n||Math.random()-.5);quiet=0;for(const c of L.slice(0,2))sheet(c.u,'idle','نوّرت البث')},700);   // two at a time: they share one sheet
/* ورقة التعليمات والسؤال: في وقتها، وبدون ما تزاحم الناس */
let began=0,taught=0;const show=()=>{if(!EXTRA||!run||document.hidden||dot.className!=='ok'){return}const now=Date.now();began=began||now;
 P().tips(['اكتب: هويتي','اكتب: جوازي','اكتب: إهداء',E.TOP[duel.i].q+'؟',`العائلة ${newFam.length} من ${FAMILY}`]);
 if(now-began>4e3&&now-taught>24e4&&P().waiting()<3&&put('guide','show',{},()=>E.guide))taught=now;
 if(!duel.on){if(now-began>5e4&&P().waiting()<3){duel.on=now;duel.v.clear();showDuel()}return}
 if(now-duel.on>6e5){if(duel.v.size)showDuel(true);duel.on=0;began=now;duel.i=(duel.i+1)%E.TOP.length;return}
 const[a,b]=score();if(now-duel.last>15e4&&a+b>1&&duel.seen!==a*1e4+b)showDuel()};setInterval(show,1000);
/* لو انقفلت الصفحة بالغلط وانفتحت خلال ثلث ساعة، ما ينطبع لنفس الناس مرة ثانية وما تضيع الأختام */
const KEEP='pr_live',save=()=>{try{localStorage.setItem(KEEP,JSON.stringify({at:Date.now(),f:[...fans],c:[...came],s:[...spoke],g:[...givers],i:[...given],p:[...shownPass],m:[...inFam],k:[...taps],r:[...wrote],w:[...visits].map(([k,v])=>[k,v.t,[...v.b],v.gold||0])}))}catch(e){}};setInterval(()=>{if(run&&everLive)save()},1e4);
const restore=()=>{try{const d=JSON.parse(LS.get(KEEP)||'null');if(!d||!(Date.now()-d.at<12e5))return;for(const[s,a]of[[fans,d.f],[came,d.c],[spoke,d.s],[givers,d.g],[inFam,d.m]])for(const x of a||[])s.add(x);for(const[m,a]of[[given,d.i],[shownPass,d.p],[taps,d.k],[wrote,d.r]])for(const[k,v]of a||[])m.set(k,v);for(const[k,t,b,g]of d.w||[])visits.set(k,{t,b:new Set(b),gold:g})}catch(e){}};let back=false;
const fresh=()=>{for(const s of[fans,came,spoke,taps,crowd,visits,given,givers,wrote,shownPass,inFam,duel.v])s.clear();named.clear();gave.clear();lucky.clear();newFam.length=0;duel.on=0;began=taught=0;LS.set(KEEP,'')};
/* الهدايا المتتالية: ننتظر لين يخلص الشخص، وتطلع ورقة وحدة بالمجموع */
const open_=new Map(),shut=k=>{const c=open_.get(k);if(!c)return;clearTimeout(c.t);const n=c.n-c.done;c.done=c.n;c.t=setTimeout(()=>open_.delete(k),9e4);if(n<1)return;const u=c.u,id=meet(u),name=who(u);givers.add(id);gave.set(id,Math.max(gave.get(id)||0,n*c.coins));named.get(id)?.jobs.forEach(j=>j.cal=tier(id));note(`${name}: ${c.name} ×${n} (${n*c.coins} عملة)`);if(isRose(c)){const nm=named.get(id)?.last||name,j={id,name:nm,why:'luck',cal:tier(id),luck:luckFor(id),ready:true};P().add(j);return}print({id,name,gid:c.gid,n,coins:c.coins},pic('u'+id,urls(u.profilePictureMedium,u.profilePictureLarge,u.profilePicture,u.avatarMedium,u.avatarThumb)),pic('g'+c.gid,c.im))};
const gift=d=>{const g=d.giftDetails||d.gift||{},gid=String(d.giftId||g.id||'0'),type=+(g.giftType||g.type||0),grp=String(d.groupId||'0'),total=Math.max(1,+d.repeatCount||1),combo=type?type===1:!!(g.combo||grp!=='0'),end=!combo||+d.repeatEnd===1||d.repeatEnd===true;
  const k=uid(d.user)+'|'+gid+'|'+(combo?grp:'x'+Math.random());let c=open_.get(k);if(!c||total<c.n&&c.done>=c.n&&!end)c={n:0,done:0,u:d.user,gid,coins:Math.max(1,+g.diamondCount||1),name:g.giftName||g.name||'هدية',im:urls(g.giftImage,g.icon,g.image,g.previewImage)};
  c.n=Math.max(c.n,total);clearTimeout(c.t);open_.set(k,c);if(end)shut(k);else c.t=setTimeout(()=>shut(k),4500)};
const seen=new Set(),dup=d=>{const m=d?.common?.msgId;if(!m||m==='0')return false;if(seen.has(m))return true;seen.add(m);if(seen.size>4000)seen.delete(seen.values().next().value);return false};
const isFollow=d=>{const k=String(d.common?.displayText?.key||d.displayType||'');return k?/follow/i.test(k):String(d.action)==='1'};
function handle(m){const d=m.data||{};switch(m.type){
  case'WebcastGiftMessage':if(d.user&&!dup(d))gift(d);break;
  case'WebcastSocialMessage':if(d.user&&!dup(d)&&isFollow(d))follow(d.user);break;
  case'WebcastChatMessage':if(d.user&&!dup(d)){const t=String(d.comment??d.content??'').slice(0,120);heard(d.user,t);if(EXTRA)chat(d.user,t)}break;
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
  document.activeElement?.blur?.();user=u;key=k;$('#phU').value=u;LS.set('sd_user',u);LS.set('sd_key',k);if(demo){stopDemo();P().clear()}stop();everLive=false;gap=0;fails=0;box.hidden=true;sound();wake();P().half(true);if(!back){back=true;restore()}run=Date.now();connect()};
/* تجربة بدون بث: نفس أشكال صفحة التجربة */
function stopDemo(){clearInterval(demo);demo=0}
$('#phT').onclick=()=>{stop();mark('');pill.classList.remove('on');box.hidden=true;sound();wake();stopDemo();P().half(true);P().tips([]);const N=['أبو فهد','نورة','سلطان','Khaled','أم ريان','ماجد','Sara','عبدالعزيز'],G=EXTRA?[['نوّرت البث','hi'],[0,20],['شكرًا لتعليقك','chat'],[3,60],['شكرًا على التكبيس','like'],[1,5],'card','pass','to','duel','guide']:[['متابع جديد',''],[0,20],['نوّرت البث','hi'],['شكرًا على التكبيس','like'],['متابع جديد',''],[3,60],['نوّرت البث','hi'],['شكرًا على التكبيس','like'],'name',[1,5],'luck','name'];let i=0;const go=()=>{if(P().waiting()>3)return;const g=G[i%G.length],nm=N[i%8],pp=P().pic('p'+i%4+'.jpg'),X={card:()=>E.card({name:nm,pic:pp,no:i+1,title:title(E.isF(nm)),gold:i%2}),pass:()=>E.pass({name:nm,pic:pp,n:3}),to:()=>E.letterTo(nm,'محمد',E.WISH[i%8]),duel:()=>E.duel(E.TOP[(i/11|0)%4],62,38),guide:()=>E.guide,name:()=>({why:'name',cal:i%3===2?1:0}),luck:()=>({why:'luck',cal:1,luck:LUCK[i%LUCK.length]})}[g];if(X){P().add({id:'d'+i,name:nm,why:'event',ready:true,...X()});i++;return}const j={id:'d'+i,name:N[i%8],pic:P().pic('p'+i%4+'.jpg'),ready:true};if(typeof g[0]==='string')Object.assign(j,{say:g[0],why:g[1]});else Object.assign(j,{gid:'d'+g[0],n:g[1],coins:1,gift:P().pic('g'+g[0]+'.png')});P().add(j);i++};go();demo=setInterval(go,2500);say('هذي تجربة، ما هي بث','w',4000)};
/* ضغطة مطولة على الشاشة ترجع الإعدادات */
let hold=0,at=null;const up=()=>{clearTimeout(hold);at=null},ask=()=>{at=null;if(box.hidden)menu(run?'الماكينة شغالة وراك. اضغط ابدأ عشان ترجع لها.':'')};
addEventListener('pointerdown',e=>{if(!box.hidden)return;sound();clearTimeout(hold);at=[e.clientX,e.clientY];hold=setTimeout(ask,1400)});addEventListener('pointermove',e=>{if(at&&Math.hypot(e.clientX-at[0],e.clientY-at[1])>24)up()});addEventListener('pointerup',up);addEventListener('pointercancel',up);
/* الآيفون ما يقبل تشغيل الصوت إلا مع رفع الإصبع */
for(const t of['touchend','click','keydown'])addEventListener(t,()=>{if(run||demo)sound()},{passive:true,capture:true});
addEventListener('contextmenu',e=>{if(!box.contains(e.target))e.preventDefault()});
/* من الشاشة الرئيسية: الآيفون يعطي ارتفاع ناقص، ناخذ ارتفاع الشاشة كامل */
const root=document.documentElement,fit=()=>{if(/^INPUT$/.test(document.activeElement?.tagName||''))return;const on=navigator.standalone===true&&innerWidth<screen.height&&!matchMedia('(orientation:landscape)').matches;root.classList.toggle('sa',on);root.style.setProperty('--h',on?Math.max(screen.width,screen.height)+'px':'100%')};
fit();for(const v of['resize','orientationchange','pageshow'])addEventListener(v,()=>setTimeout(fit,60));addEventListener('focusout',()=>setTimeout(()=>{scrollTo(0,0);fit()},120));
addEventListener('printer-ready',()=>window.EV.load.then(()=>{$('#phF').disabled=false}));
window.__ph={state:()=>({run:!!run,dot:dot.className,pill:pill.classList.contains('on')?pill.textContent:'',box:!box.hidden,log:[...log],stat:{...stat},crowd:crowd.size,fam:newFam.length,duel:[E.TOP[duel.i].q,...score()],given:[...given],stamps:[...visits].map(([k,v])=>[k,v.b.size])}),_:{visits,duel,show,back:n=>{began-=n;taught-=n;duel.on&&(duel.on-=n);duel.last-=n;for(const v of visits.values())v.t-=n;for(const k of wrote.keys())wrote.set(k,wrote.get(k)-n)}}};
})();
