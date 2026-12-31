/* الخط العربي: اسم الشخص بخط خطاط، وحوله رسم بالقلم والحبر (ورد وتاج وإكليل وزخارف). حبر أسود بس، بدون ألوان.
   مربع، والمهم كله داخل الدائرة، عشان ينفع صورة بروفايل.
   المتابع واللي يكبس واللي يدخل: رقعة وزخرفة خفيفة. الداعم: ديواني وإكليل وورد. الهدية الكبيرة: نفسه وفوقه تاج */
(()=>{
const INK='#16110d',S=1024,C=S/2;
const FAM={0:'Ruqaa',1:'Diwani, Ruqaa',2:'Diwani, Ruqaa'};
const load=document.fonts?Promise.all(['Ruqaa','Diwani'].map(f=>document.fonts.load(`120px ${f}`,'عربي Ab').catch(()=>{}))):Promise.resolve();

/* ---- the pen ---- */
let rnd=Math.random;
const seed=s=>{let a=s>>>0||1;rnd=()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296}};
const R=(a,b)=>a+rnd()*(b-a);
// the hand is never quite still: a slow wander, a few px at most
const wav=()=>{const p=[R(0,7),R(0,7),R(0,7)],f=[R(.8,1.3),R(2.2,3.1),R(4.5,6)];return t=>.55*Math.sin(t*f[0]+p[0])+.3*Math.sin(t*f[1]+p[1])+.15*Math.sin(t*f[2]+p[2])};
// one stroke of the pen: thin where it lands and lifts, full in the middle; the ink fills it
const line=(x,P,w,o={})=>{const n=P.length;if(n<2)return;const a=o.a??.3,b=o.b??.3,m=o.m??.18,sh=wav(),tr=wav(),k=o.k??1;
 let len=0;const d=[0];for(let i=1;i<n;i++){len+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);d.push(len)}if(len<.5)return;
 const L=[],Q=[];for(let i=0;i<n;i++){const t=d[i]/len,p=P[Math.max(0,i-1)],q=P[Math.min(n-1,i+1)];let tx=q[0]-p[0],ty=q[1]-p[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;
  const f=Math.pow(Math.min(1,t/a,(1-t)/b),.65),wi=w*(m+(1-m)*f)*(1+.13*sh(d[i]*.02))*.5,j=.6*k*tr(d[i]*.03);const cx=P[i][0]-ty*j,cy=P[i][1]+tx*j;
  L.push([cx-ty*wi,cy+tx*wi]);Q.push([cx+ty*wi,cy-tx*wi])}
 x.beginPath();x.moveTo(L[0][0],L[0][1]);for(const p of L)x.lineTo(p[0],p[1]);for(let i=n-1;i>=0;i--)x.lineTo(Q[i][0],Q[i][1]);x.closePath();x.fill()};
const bez=(p0,p1,p2,p3,n=24)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]])}return o};
const arc=(cx,cy,r,a0,a1,n=32,rf)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n,a=a0+(a1-a0)*t,q=rf?r*rf(t):r;o.push([cx+q*Math.cos(a),cy+q*Math.sin(a)])}return o};
const dot=(x,cx,cy,r)=>{x.beginPath();x.ellipse(cx,cy,r*R(.9,1.1),r*R(.9,1.1),R(0,3),0,7);x.fill()};
const tf=(P,ox,oy,s,an,fx=1)=>{const c=Math.cos(an),n=Math.sin(an);return P.map(([u,v])=>[ox+s*(c*u*fx-n*v),oy+s*(n*u*fx+c*v)])};

/* ---- leaf: two edges to a point, the vein, a few side veins, shade on one half ---- */
const leaf=(x,bx,by,an,len,wd,o={})=>{const W=o.w??3.2,fx=o.fx??1,T=P=>tf(P,bx,by,len,an,fx),h=wd/len;
 const up=bez([0,0],[.28,-h*1.15],[.72,-h*.95],[1,0]),dn=bez([0,0],[.3,h*1.05],[.7,h*.85],[1,0]);
 line(x,T(up),W,{a:.15,b:.45});line(x,T(dn),W*.9,{a:.15,b:.45});line(x,T(bez([-.05,0],[.3,-.02],[.6,-.01],[.86,0])),W*.6,{a:.1,b:.5});
 for(let i=1;i<=4;i++){const s=i/5.4;line(x,T([[s,-.005],[s+.12,-h*.62*(1-s*.5)]]),W*.4,{a:.1,b:.7});if(o.shade!==false)for(let k=0;k<3;k++){const u=s+.03+k*.032;line(x,T([[u,h*.12],[u+.06,h*.68*(1-u*.55)]]),W*.32,{a:.3,b:.5,k:.4})}}};

/* ---- the rose, seen from the side as a pen artist draws it: the bud rolled in a spiral, petals wrapped round it,
   the front petal rolled back at its lip, shade in short lines, sepals under it ---- */
const rose=(x,cx,cy,r,an=0,o={})=>{const W=o.w??3.4,T=P=>tf(P,cx,cy,r,an),B=(a,b,c,d,w,q)=>line(x,T(bez(a,b,c,d,22)),W*w,q||{a:.18,b:.18});
 // what is behind the flower is not drawn: the paper shows through up to its outline
 x.save();x.fillStyle='#f7f4ec';x.beginPath();const sil=T(arc(0,-.05,1,0,Math.PI*2,48,t=>{const a=t*Math.PI*2,c=Math.cos(a),s=Math.sin(a);return 1/Math.sqrt(c*c/1.08+s*s/(s<0?.62:.5))}));sil.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.fill();x.restore();
 const sp=[];for(let i=0;i<=48;i++){const t=i/48,a=.9+t*Math.PI*2.5,q=.05+.24*t;sp.push([q*Math.cos(a)*1.15,-.45+q*Math.sin(a)*.42])}line(x,T(sp),W*.85,{a:.06,b:.15});
 B([-.38,-.44],[-.44,-.74],[.12,-.84],[.37,-.52],1);B([-.41,-.45],[-.36,-.14],[.26,-.1],[.41,-.46],1.05);
 B([-.42,-.5],[-.78,-.62],[-.84,-.08],[-.5,.06],1.05);B([-.5,.06],[-.3,.13],[-.1,.02],[0,-.14],.8);
 B([.38,-.55],[.76,-.72],[.88,-.14],[.52,.06],1.05);B([.52,.06],[.3,.13],[.1,.03],[0,-.14],.8);
 B([-.62,-.56],[-1.08,-.5],[-1.06,.28],[-.55,.46],1.15);B([-.55,.46],[-.36,.6],[-.12,.63],[0,.6],1);
 B([.64,-.6],[1.1,-.44],[1.02,.32],[.52,.48],1.15);B([.52,.48],[.32,.6],[.12,.63],[0,.6],1);
 B([-.66,-.02],[-.42,.33],[.36,.33],[.64,-.04],1.1);B([-.58,.06],[-.32,.25],[.3,.25],[.57,.05],.55,{a:.25,b:.25});
 B([-.66,-.02],[-.64,.02],[-.6,.05],[-.56,.06],.6,{a:.1,b:.6});B([.64,-.04],[.62,0],[.6,.03],[.55,.05],.6,{a:.1,b:.6});
 B([-.78,-.35],[-.86,-.15],[-.82,.1],[-.7,.25],.35,{a:.3,b:.3});B([.82,-.32],[.9,-.12],[.86,.12],[.72,.28],.35,{a:.3,b:.3});
 // shade: under the bud's lip, inside the wrapped petals, under the rolled front lip
 for(let i=0;i<13;i++){const u=-.33+i*.055,y0=-.19+.07*Math.abs(u)*2;line(x,T([[u,y0],[u*.96,y0+.16-.06*Math.abs(u)*2]]),W*.48,{a:.25,b:.45,k:.4})}
 for(const s of[-1,1])for(let i=0;i<10;i++){const t=i/10,ax=s*(.48+.26*Math.sin(t*2.6)),ay=-.48+t*.52;line(x,T([[ax,ay],[ax+s*.15,ay+.05]]),W*.44,{a:.25,b:.45,k:.4})}
 for(let i=0;i<15;i++){const u=-.49+i*.07,y0=.27-.25*u*u;line(x,T([[u,y0],[u*1.02,y0+.17]]),W*.44,{a:.25,b:.45,k:.4})}
 for(const s of[-1,1])for(let i=0;i<9;i++){const t=i/9,ax=s*(.97-.17*t),ay=-.3+t*.62;line(x,T([[ax,ay],[ax-s*.16,ay+.03]]),W*.42,{a:.25,b:.45,k:.4})}
 if(o.sepal!==false){B([0,.58],[-.3,.58],[-.52,.74],[-.8,.7],.8,{a:.1,b:.5});B([-.8,.7],[-.48,.86],[-.22,.76],[0,.68],.7,{a:.4,b:.1});
  B([0,.58],[.3,.58],[.52,.74],[.8,.7],.8,{a:.1,b:.5});B([.8,.7],[.48,.86],[.22,.76],[0,.68],.7,{a:.4,b:.1});B([-.08,.66],[-.06,.8],[0,.9],[.04,.98],.7,{a:.1,b:.6})}};

/* ---- stem with a thorn or two, and leaves ---- */
const stem=(x,P,o={})=>{const W=o.w??3.4;line(x,P,W*1.1,{a:.05,b:.12,m:.5});const Q=P.map(p=>[p[0]+W*.9,p[1]+W*.3]);line(x,Q,W*.55,{a:.1,b:.2,m:.5,k:.5})};

/* ---- the crown: a band with stones, five points with pearls, shade drawn in lines ---- */
const crown=(x,cx,cy,w,o={})=>{const W=o.w??3.6,h=w*.62,L=cx-w/2,Rr=cx+w/2,bt=cy+h*.5,bb=bt-h*.24,sag=w*.035;
 const band=(y,s)=>bez([L,y],[L+w*.3,y+s],[Rr-w*.3,y+s],[Rr,y],30);
 line(x,band(bt,sag),W*1.2,{a:.05,b:.05});line(x,band(bb,sag),W,{a:.05,b:.05});line(x,band(bb-W*2.2,sag),W*.45,{a:.1,b:.1});
 line(x,[[L,bt],[L+W*.2,bb]],W,{a:.1,b:.1});line(x,[[Rr,bt],[Rr-W*.2,bb]],W,{a:.1,b:.1});
 // stones on the band: an oval in the middle, diamonds on the sides
 const by=(bt+bb)/2+sag*.75;line(x,arc(cx,by,h*.075,0,Math.PI*2,30,t=>1+.35*Math.cos(t*Math.PI*4)*0),W*.8,{a:.02,b:.02,m:.9});
 x.save();x.translate(cx,by);x.scale(1.5,1);dot(x,0,0,h*.03);x.restore();
 for(const s of[-1,1])for(const u of[.22,.38]){const sx=cx+s*w*u,sy=by-sag*.15*(u*4);const d=h*.055;line(x,[[sx,sy-d],[sx+d*.8,sy],[sx,sy+d],[sx-d*.8,sy],[sx,sy-d]],W*.6,{a:.02,b:.02,m:.9});dot(x,sx,sy,W*.45)}
 // the points: the middle one the tallest, the outer ones lean out
 const tip=[[L+w*.02,bb-h*.5],[cx-w*.25,bb-h*.62],[cx,bb-h*.86],[cx+w*.25,bb-h*.62],[Rr-w*.02,bb-h*.5]];
 const val=[[cx-w*.37,bb-h*.2],[cx-w*.12,bb-h*.26],[cx+w*.12,bb-h*.26],[cx+w*.37,bb-h*.2]];
 const P=[[L+W*.2,bb]];for(let i=0;i<5;i++){P.push(tip[i]);if(i<4)P.push(val[i])}P.push([Rr-W*.2,bb]);
 for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],up=b[1]<a[1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],cv=(up?-1:1)*w*.035;line(x,bez(a,[m[0]+cv,m[1]-Math.abs(cv)*.3],[m[0]+cv*.6,m[1]],b,14),W,{a:.12,b:.12,m:.35})}
 tip.forEach(([tx,ty],i)=>{const pr=i===2?h*.075:h*.055;line(x,arc(tx,ty-pr*1.05,pr,0,Math.PI*2,26),W*.75,{a:.02,b:.02,m:.9});x.save();x.globalAlpha=.9;dot(x,tx-pr*.3,ty-pr*1.35,pr*.22);x.restore()});
 // a small fleur on the middle pearl
 const fy=bb-h*.86-h*.15;line(x,bez([cx,fy],[cx-h*.05,fy-h*.07],[cx-h*.02,fy-h*.14],[cx,fy-h*.18],10),W*.7,{a:.2,b:.4});
 line(x,bez([cx,fy-h*.04],[cx-h*.08,fy-h*.04],[cx-h*.12,fy-h*.1],[cx-h*.09,fy-h*.15],10),W*.55,{a:.2,b:.5});line(x,bez([cx,fy-h*.04],[cx+h*.08,fy-h*.04],[cx+h*.12,fy-h*.1],[cx+h*.09,fy-h*.15],10),W*.55,{a:.2,b:.5});
 // shade: hatching inside each point, thicker toward the left (the light comes from the right)
 for(let i=0;i<5;i++){const t=tip[i],k=i<2?9:i===2?7:5;for(let j=0;j<k;j++){const u=(j+1)/(k+1),xx=t[0]-w*.07+w*.14*u,y0=t[1]+h*(.18+.1*Math.abs(u-.5)),y1=bb-W*1.5;if(y1-y0>8)line(x,[[xx,y0],[xx+1,y1]],W*.32*(1.3-u*.6),{a:.3,b:.3,k:.4})}}
 for(let j=0;j<10;j++){const xx=L+w*.03+j*w*.011;line(x,[[xx,bb+W*1.2],[xx+.5,bt-W*1.2]],W*.3,{a:.3,b:.3,k:.3})}};

/* ---- the scroll beside the name: a stem that rolls into a spiral, with leaves and a dot ---- */
const scroll=(x,ox,oy,s,fx,o={})=>{const W=(o.w??3.2),T=P=>tf(P,ox,oy,s,0,fx);
 const main=bez([0,0],[.25,-.05],[.45,.12],[.62,.05],20);const sp=[];for(let i=0;i<=40;i++){const t=i/40,a=Math.PI*(1.1+2.3*t),q=.17*(1-.78*t);sp.push([.66+q*Math.cos(a)*-1,.0+q*Math.sin(a)*-1])}
 line(x,T(main.concat(sp.slice(1))),W*1.15,{a:.06,b:.3});
 line(x,T(bez([.2,-.02],[.28,-.18],[.42,-.24],[.52,-.2],14)),W*.75,{a:.1,b:.5});
 leaf(x,...T([[.33,.05]])[0],fx>0?.85:Math.PI-.85,s*.2,s*.06,{w:W*.7,fx:1,shade:false});
 leaf(x,...T([[.46,-.21]])[0],fx>0?-.35:Math.PI+.35,s*.15,s*.05,{w:W*.6,fx:1,shade:false});
 dot(x,...T([[.08,.1]])[0],W*1.1);dot(x,...T([[.15,.15]])[0],W*.7)};

/* ---- a wreath of leaves, the two branches meeting under the name ---- */
const wreath=(x,r,o={})=>{const W=o.w??3.2,top=o.top??.62;
 for(const s of[-1,1]){const P=[];const a0=Math.PI/2+s*.16,a1=Math.PI/2+s*(Math.PI-top);for(let i=0;i<=60;i++){const t=i/60,a=a0+(a1-a0)*t,q=r*(1-.025*Math.sin(t*Math.PI));P.push([C+q*Math.cos(a),C+q*Math.sin(a)])}
  line(x,P,W*1.15,{a:.05,b:.25,m:.4});
  const n=11;for(let i=0;i<n;i++){const t=(i+.6)/n,a=a0+(a1-a0)*t,q=r*(1-.025*Math.sin(t*Math.PI)),px=C+q*Math.cos(a),py=C+q*Math.sin(a),tg=a+s*Math.PI/2,L=r*.15*(1-.35*t);
   for(const side of[-1,1]){const an=tg+side*.55*s*-1;leaf(x,px,py,an,L,L*.32,{w:W*.75,fx:1})}
   if(i%3===1)dot(x,px+Math.cos(a)*r*.06,py+Math.sin(a)*r*.06,W*1.3)}}};

/* ---- small ornaments ---- */
const rule=(x,cx,cy,w,o={})=>{const W=o.w??3;for(const s of[-1,1]){line(x,bez([cx+s*w*.08,cy],[cx+s*w*.25,cy-6],[cx+s*w*.38,cy+5],[cx+s*w*.5,cy],16),W,{a:.1,b:.6});dot(x,cx+s*w*.56,cy,W*.9)}
 const d=W*4;line(x,[[cx,cy-d],[cx+d*.8,cy],[cx,cy+d],[cx-d*.8,cy],[cx,cy-d]],W*.8,{a:.02,b:.02,m:.9});dot(x,cx,cy,W*.8)};
const ring=(x,r,o={})=>{const W=o.w??2.6;line(x,arc(C,C,r,0,Math.PI*2,120),W,{a:.01,b:.01,m:.85});line(x,arc(C,C,r-W*4,0,Math.PI*2,120),W*.5,{a:.01,b:.01,m:.85});
 const n=72;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;dot(x,C+(r-W*2)*Math.cos(a),C+(r-W*2)*Math.sin(a),W*(i%6?.38:.8))}};

/* ---- the name: written by the calligrapher, ink pooling a little at the ends ---- */
const clean=n=>{const s=String(n||'').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} ]/gu,'').replace(/\s+/g,' ').trim();return s};
const write=(x,name,k,maxW,cy,f0)=>{const fam=FAM[k],ar=/[\u0600-\u06ff]/.test(name);let fs=f0||(k?250:220),lines=[name];x.textAlign='center';x.textBaseline='alphabetic';x.direction=ar?'rtl':'ltr';
 const fit=()=>{x.font=`${fs}px ${fam}, serif`;return Math.max(...lines.map(l=>x.measureText(l).width))};
 while(fit()>maxW&&fs>60)fs*=.95;
 if(!f0&&fs<130&&name.includes(' ')){const w=name.split(' ');let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),d=Math.abs(a.length-b.length);if(!best||d<best[0])best=[d,[a,b]]}lines=best[1];fs=k?220:190;while(fit()>maxW&&fs>60)fs*=.95}
 const ms=lines.map(l=>x.measureText(l)),asc=ms.map(m=>m.actualBoundingBoxAscent||fs*.7),dsc=ms.map(m=>m.actualBoundingBoxDescent||fs*.3),gap=fs*.12,tot=asc.reduce((a,b)=>a+b)+dsc.reduce((a,b)=>a+b)+gap*(lines.length-1),top=cy-tot/2;
 // the text goes on a sheet of its own first, then onto the page with the tremor of a hand
 const t=document.createElement('canvas');t.width=S;t.height=S;const y=t.getContext('2d');y.font=x.font;y.textAlign='center';y.direction=x.direction;y.fillStyle=INK;
 let yy=top;lines.forEach((l,i)=>{yy+=asc[i];y.fillText(l,C,yy);yy+=dsc[i]+gap});
 const ph=R(0,6),ph2=R(0,6);for(let r=0;r<S;r+=4){const dx=.9*Math.sin(r*.021+ph)+.5*Math.sin(r*.057+ph2);x.drawImage(t,0,r,S,4,dx,r,S,4)}
 return{top,bot:top+tot,fs,w:fit()}};

/* ---- one square ---- */
const sheet=(k,name,id)=>{seed([...String(id||name)].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7));
 const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');x.fillStyle='#f7f4ec';x.fillRect(0,0,S,S);x.fillStyle=INK;x.strokeStyle=INK;
 let nm=clean(name);if(!nm)nm=k?'داعم':'متابع';
 if(k===0){const t=write(x,nm,0,620,C-10),hw=Math.min(310,t.w/2+40);
  rule(x,C,Math.min(S-170,t.bot+45),300);scroll(x,C-hw,C-20,Math.min(150,C-hw-90),-1);scroll(x,C+hw,C-20,Math.min(150,C-hw-90),1);
  for(const s of[-1,1])line(x,bez([C,t.top-50],[C+s*40,t.top-75],[C+s*90,t.top-40],[C+s*130,t.top-58],18),3,{a:.15,b:.5});x.save();x.translate(C,t.top-56);x.rotate(Math.PI/4);x.fillRect(-6,-6,12,12);x.restore();
  line(x,arc(C,C,470,0,Math.PI*2,140),2.4,{a:.01,b:.01,m:.85})}
 else{wreath(x,440,{top:k===2?.78:.55});
  const t=write(x,nm,k,610,k===2?C+40:C-10),top=t.top-20;
  // roses where the branches meet; the big gift gets two buds beside the rose
  rose(x,C,S-170,86,R(-.12,.12));
  if(k===2){for(const s of[-1,1]){const a=Math.PI/2+s*.62;rose(x,C+430*Math.cos(a),C+430*Math.sin(a),52,-s*.62+R(-.08,.08),{w:2.8,sepal:false})}crown(x,C,Math.max(120,t.top-150),250);ring(x,500)}
  else{for(const s of[-1,1]){line(x,bez([C,top-40],[C+s*30,top-70],[C+s*70,top-30],[C+s*105,top-52],16),3,{a:.15,b:.5});dot(x,C+s*118,top-54,4)}dot(x,C,top-42,6)}}
 return{h:3,c,g:null}};

window.CAL={sheet,load};
})();
