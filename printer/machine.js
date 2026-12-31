/* ماكينة الطباعة: الرسم والحركة والصوت. الماكينة عريضة: ورقها ثلاث مرات عرض الماكينة الأولى، وكل ورقة فيها اثنين.
   الورق ما ينقص: شريط واحد يطلع من الماكينة ويمشي على الطاولة لتحت لين يختفي تحت الشاشة. الصورة كلها مدوّرة شوي عشان الماكينة تكون موزونة. الصور الجديدة (a/w-*) تطلع من tools/widen.py. Lighting and wood/metal scans: Poly Haven (CC0). Sounds: CC0 recordings (Freesound 204355, 403564, 161214; Paper Cutter micro pack). Font: Cairo (OFL). */
{
const D=/*DATA*/{"fr":[{"h":1.75,"pic":[1335,525.0,270],"name":[592.5,570.0]},{"h":2.95,"pic":[900.0,630,380],"name":[900.0,1370]},{"h":3.62,"pic":[900,933.96,455],"name":[900,1700],"gold":1}],"m":[[7.285827159881592,-0.5752726197242737,0.04498618096113205,-0.16838304698467255],[0.24697335064411163,3.3168728351593018,2.416317939758301,-4.346141338348389],[0.051239099353551865,0.5856656432151794,-0.8091787695884705,20.84499168395996],[0.05122885853052139,0.5855485796928406,-0.8090170621871948,21.04080581665039]],"hx":[-1.22,-1.2169992129083038,-1.2079968516332154,-1.1929929161747344,-1.171987406532861,-1.1449803227075954,-1.1119716646989375,-1.072961432506887,-1.0279496261314442,-0.9770562770562771,-0.9242424242424242,-0.8714285714285714,-0.8186147186147186,-0.7658008658008657,-0.7129870129870131,-0.6601731601731602,-0.6073593073593074,-0.5545454545454546,-0.5017316017316017,-0.4489177489177488,-0.39610389610389607,-0.3432900432900432,-0.29047619047619033,-0.2376623376623378,-0.18484848484848504,-0.13203463203463217,-0.0792207792207793,-0.026406926406926212,0.026406926406926212,0.07922077922077908,0.13203463203463195,0.18484848484848482,0.23766233766233769,0.29047619047619055,0.3432900432900432,0.39610389610389607,0.44891774891774894,0.5017316017316018,0.5545454545454547,0.6073593073593075,0.6601731601731604,0.7129870129870133,0.7658008658008659,0.8186147186147188,0.8714285714285717,0.9242424242424245,0.977056277056277,1.0279496261314442,1.0729614325068868,1.1119716646989375,1.1449803227075954,1.171987406532861,1.192992916174734,1.2079968516332154,1.2169992129083036,1.22],"sL":4.869111943244934,"sG":4.451309323310852,"hb":[[183,582,375,296],[183,582,375,296],[185,582,375,296],[188,582,374,296],[192,581,374,296],[196,581,376,296],[203,581,375,296],[210,581,374,296],[218,581,374,295],[228,580,374,295],[237,580,375,295],[247,580,370,294],[257,580,365,294],[266,579,361,294],[276,579,355,294],[286,579,350,293],[296,579,345,293],[305,578,341,293],[315,578,336,292],[325,577,331,293],[335,577,325,292],[344,577,321,292],[354,577,316,291],[364,577,311,291],[373,576,307,291],[383,576,302,290],[392,576,297,290],[402,576,292,289],[412,575,287,290],[421,575,283,290],[431,575,278,289],[441,575,273,288],[450,574,268,289],[460,574,263,288],[470,574,258,288],[480,573,253,288],[489,573,249,287],[499,573,243,287],[508,572,239,287],[518,572,234,287],[524,571,233,287],[524,570,238,288],[524,570,242,287],[528,570,243,286],[538,569,238,287],[548,569,233,287],[556,568,230,287],[566,568,228,286],[574,567,228,287],[580,567,230,286],[586,566,230,287],[592,566,229,287],[596,566,229,287],[598,566,230,286],[600,566,229,286],[600,566,230,286]],"cw":378,"ch":298,"aw":3024,"ah":2086,"pad":0.0,"scr":[[-0.64,4.060198044374596,0.9876774900335842],[0.64,4.060198044374596,0.9876774900335842],[0.64,4.375402345817285,1.2339420801638474],[-0.64,4.375402345817285,1.2339420801638474]]};
const WD=/*WIDE*/{"k":0.503,"a":[0.502196,-0.0284288,281.5608428,0.0284288,0.502196,303.0097957],"m":[[3.670015315,-0.137036272,0.166503922,-0.870953762],[0.022350123,1.559231443,0.739555095,4.85683274],[0.051239099,0.585665643,-0.80917877,20.844991684],[0.051228859,0.58554858,-0.809017062,21.040805817]],"cl":340,"cr":615,"sx":529.6,"sy":-31.23,"mask":[582,807],"light":[582,1503],"plaque":[327,168,427,189],"head":[[99.5,93],[100.5,93],[100.0,93],[99.5,93],[99.5,93],[100.5,94],[99.5,93],[99.5,93],[99.5,93],[99.0,93],[100.0,93],[99.0,93],[99.0,93],[99.5,94],[99.5,93],[98.5,93],[98.5,93],[99.5,94],[99.0,93],[98.5,93],[98.5,93],[99.0,94],[98.5,93],[98.5,93],[99.0,94],[98.5,93],[99.5,94],[99.0,94],[99.0,94],[99.0,94],[99.0,94],[99.0,94],[99.5,94],[99.0,94],[98.5,94],[98.5,93],[99.0,94],[98.5,94],[99.5,94],[99.0,94],[102.5,98],[112.0,107],[122.0,117],[127.5,123],[126.5,122],[126.5,122],[128.0,124],[127.0,123],[127.0,123],[128.5,124],[128.5,125],[127.5,123],[126.5,123],[127.5,124],[127.5,124],[127.5,124]],"cable":{"y":592.5,"x":622,"tilt":-0.057,"gap":30,"w":25,"anchor":527,"len":790}};
const $=i=>document.getElementById(i),cv=$('c');
const W=1080,FULL=2340,HW=4.5,YE=1.95,BAND=.48,LEAD=.12,TAIL=.14,NF=34,TURN=6,LAP=4,PAIR=100,AF=WD.a;   // AF: old picture px -> page px (scaled, turned level, centred)   // HW: half the paper, in world units (it was 1.5)
const gl=cv.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
const M=WD.m,flat=[0,1,2,3].flatMap(c=>[0,1,2,3].map(r=>M[r][c]));   // the old camera, moved onto the wide plate
const fail=t=>{$('msg').hidden=false;$('msg').textContent=t;document.body.classList.add('bad')};
if(!gl)fail('المتصفح ما يدعم عرض الماكينة. حدّثه وجرّب مرة ثانية.');else{
/* ---- shaders ---- */
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp sampler2D;\nconst float HW=4.5;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);gl.attachShader(p,o)}gl.bindAttribLocation(p,0,'q');gl.bindAttribLocation(p,1,'sv');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);
 const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}};
// textured rectangle in pixels of the plate
const RECT=prog(`in vec2 q;uniform vec4 r,s;uniform vec3 ax,ay;out vec2 t;void main(){t=s.xy+q*s.zw;vec2 p=r.xy+q*r.zw;p=vec2(dot(ax,vec3(p,1)),dot(ay,vec3(p,1)));gl_Position=vec4(p.x/540.-1.,1.-p.y/1170.,0,1);}`,
`in vec2 t;uniform sampler2D a;uniform float k;out vec4 o;void main(){o=texture(a,t);if(k>.5)o=vec4(o.rgb,1);}`);
// quad in world space (status screen)
const QUAD=prog(`in vec2 q;uniform mat4 m;uniform vec3 c[4];out vec2 t;void main(){t=vec2(q.x,1.-q.y);vec3 p=mix(mix(c[0],c[1],q.x),mix(c[3],c[2],q.x),q.y);gl_Position=m*vec4(p,1);}`,
`in vec2 t;uniform sampler2D a;out vec4 o;void main(){o=vec4(texture(a,t).rgb,1);}`);
const HGT=`uniform vec2 e;uniform float cu,bl;uniform vec4 ct,tr;uniform vec2 kn;
float past(float x){return ct.w<.5?1.:smoothstep(0.,1.,(ct.x-x)*ct.y/.95);}
float hz(vec2 p){float s=p.y-e.x,c=clamp((.95-s)/.95,0.,1.),g=clamp((.62-(e.x+e.y-p.y))/.62,0.,1.);float x=abs(p.x)/HW;
 return .042+.17*cu*kn.x*pow(c,2.1)+.05*cu*c*c*pow(x,2.2)*(p.x>0.?1.2:.7)+bl*pow(g,2.)*(1.+.55*clamp(kn.y,-1.,1.)*p.x/HW)*(ct.w<.5?1.:past(p.x));}
vec2 mid(){return vec2(0,e.x+e.y*.5);}
vec2 put(vec2 p){vec2 q=p-mid();return mid()+vec2(tr.x*q.x-tr.y*q.y,tr.y*q.x+tr.x*q.y)+tr.zw;}
vec2 back(vec2 p){vec2 q=p-tr.zw-mid();return mid()+vec2(tr.x*q.x+tr.y*q.y,-tr.y*q.x+tr.x*q.y);}`;
// shadow of the paper on the table
const SHAD=prog(`in vec2 q;uniform mat4 m;uniform vec2 e;out vec2 w;void main(){w=vec2(mix(-HW-.5,HW+1.1,q.x),mix(e.x-.8,min(e.x+e.y+.3,2.6),q.y));gl_Position=m*vec4(w,0,1);}`,
`in vec2 w;out vec4 o;${HGT}
uniform sampler2D k;uniform vec3 vp;uniform vec2 mr;
void main(){vec2 L=vec2(-1.2,.62);float h=.05;vec2 p=w,w0=back(w);for(int i=0;i<3;i++){p=back(w+L*h);h=hz(vec2(clamp(p.x,-HW,HW),clamp(p.y,e.x,e.x+e.y)));}
 float b=.012+h*.42;float a=smoothstep(-b,b,HW-abs(p.x))*smoothstep(-b,b,p.y-e.x)*smoothstep(-b,b,e.x+e.y-p.y);
 float d=length(max(vec2(abs(w0.x)-HW,max(e.x-w0.y,w0.y-e.x-e.y)),0.));float ao=.34*exp(-d*11.);float ps=kn.y>8.?past(w0.x):1.;a*=ps;ao*=ps;
 vec2 s=vec2(gl_FragCoord.x/vp.x*1080.,(1.-(gl_FragCoord.y-vp.z)/vp.y)*2340.);float mk=s.y<mr.x?1.:s.y<mr.y?texture(k,vec2(s.x/1080.,(s.y-mr.x)/(mr.y-mr.x))).r:0.;
 float f=(1.-.60*a)*(1.-ao*(1.-a));o=vec4(vec3(mix(f,1.,mk))*vec3(1),1);}`);
// a sheet of paper: print x light measured in Blender, then Blender's own film response
const SHEET=prog(`in vec2 q;uniform mat4 m;out vec2 w;out vec3 n;${HGT}
uniform float gp;void main(){w=vec2(mix(-HW,HW,q.x),e.x+q.y*e.y);float z=hz(w),d=.01;vec2 b=w;float en=smoothstep(e.x+e.y-.75,e.x+e.y,w.y);b.y-=gp*past(w.x)*en*en;if(ct.w>.5&&kn.y<8.)b.y+=.014*(1.-past(w.x))*step(.999,q.y);b=put(b);n=normalize(vec3((hz(w-vec2(d,0))-hz(w+vec2(d,0)))/(2.*d),(hz(w-vec2(0,d))-hz(w+vec2(0,d)))/(2.*d),1));gl_Position=m*vec4(b,z,1);}`,
`${HGT.replace('uniform vec2 e;','uniform vec2 e;')}
in vec2 w;in vec3 n;out vec4 o;uniform vec3 vp;uniform vec2 sc,mr,lq;uniform vec4 pr;uniform sampler2D art,gold,L,G,fb,fg,lut,k;uniform float ph,fr;
vec3 film(vec3 c){vec3 x=clamp((log2(max(c,vec3(1e-5)))+9.)/14.,0.,1.)*31.;float b=floor(x.b),f=x.b-b;vec2 u=vec2((x.r+.5)/1024.,1.-(x.g+.5)/32.);return mix(texture(lut,u+vec2(b/32.,0)).rgb,texture(lut,u+vec2(min(b+1.,31.)/32.,0)).rgb,f);}
void main(){vec2 s=vec2(gl_FragCoord.x/vp.x*1080.,(1.-(gl_FragCoord.y-vp.z)/vp.y)*2340.);
 if(s.y<mr.x)discard;float a=1.;if(s.y<mr.y)a=1.-texture(k,vec2(s.x/1080.,(s.y-mr.x)/(mr.y-mr.x))).r;if(a<.004)discard;
 float p=w.y-e.x;vec2 lu=vec2(s.x/1080.,(s.y-lq.x)/(lq.y-lq.x));
 vec3 l=texture(L,lu).rgb;l=l*l*sc.x;vec3 g=texture(G,lu).rgb;g=g*g*sc.y;
 vec2 uv=vec2((w.x+HW)/(2.*HW),1.-(p-.12)/ph);
 float on=step(p,pr.x);if(p>pr.x&&p<pr.x+pr.w)on=pr.z>0.?step(w.x,pr.y):step(pr.y,w.x);if(uv.y<0.||uv.y>1.||ph<=0.)on=0.;
 vec3 al=mix(vec3(.9686,.9569,.9255),texture(art,uv).rgb,on);float go=texture(gold,uv).r*on;
 vec3 lin=mix(pow((al+.055)/1.055,vec3(2.4)),al/12.92,step(al,vec3(.04045)))*vec3(.925,.915,.90);
 vec2 fu=vec2(w.x,p)/1.5;float f=texture(fb,fu).r*2.;vec3 gf=texture(fg,fu).rgb*2.;
 vec3 K=normalize(vec3(-15,8,12.5));float sh=mix(1.,max(dot(n,K),0.)/K.z,.6);
 vec3 c=mix(lin*l*f,g*gf,go*.92)*sh;
 // real cut edges: the sheet has a thickness, and the blade leaves a faint burr
 float jag=.0022*(sin(w.x*61.)+sin(w.x*137.+2.));float fe=p-jag,be=e.x+e.y-w.y+jag;float ps=kn.y>8.?past(w.x):1.,pb=ct.w>.5&&kn.y<8.?past(w.x):1.;
 c*=1.-.42*fr*ps*(1.-smoothstep(.006,.017,fe));   // only the free end of the paper has an edgeif(kn.y<8.)c*=1.+.10*pb*(1.-smoothstep(.004,.02,be))-.10*pb*(1.-smoothstep(.0,.16,be));
 c=film(c);vec2 z=s/vec2(540,1170)-1.;c*=1.-.13*pow(clamp(dot(z,z)/2.,0.,1.),1.3);
 float r=fract(sin(dot(floor(s),vec2(12.9898,78.233)))*43758.5453)-.5;c+=r*.018;
 o=vec4(c,a);}`);
// the flat cable from the head to its fixed end: four black wires side by side (the head frames lost theirs: it was too short for the wide machine)
const CAB=prog(`in vec2 q;in float sv;out float s;void main(){s=sv;gl_Position=vec4(q.x/540.-1.,1.-q.y/1170.,0,1);}`,
`in float s;uniform float md;out vec4 o;void main(){float w=fract(s*4.),c=.03+.12*pow(sin(3.14159*w),1.5)+.05*exp(-pow((w-.36)/.1,2.));if(md>.5)c=.045+.06*smoothstep(.85,1.,s);o=vec4(vec3(c),1);}`);
/* ---- meshes ---- */
const vao=(a)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);return{v,n:a.length/2}};
const q1=vao([0,0,1,0,0,1,0,1,1,0,1,1]);const gr=[];{const X=120,Y=96;for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const a=i/X,b=(i+1)/X,c=j/Y,d=(j+1)/Y;gr.push(a,c,b,c,a,d,a,d,b,c,b,d)}}const qg=vao(gr);
const ani=gl.getExtension('EXT_texture_filter_anisotropic');
const tex=(src,o={})=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!o.pre);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);const w=o.rep?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,o.mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(o.mip){gl.generateMipmap(gl.TEXTURE_2D);if(ani)gl.texParameterf(gl.TEXTURE_2D,ani.TEXTURE_MAX_ANISOTROPY_EXT,4)}return t};
const I={},T={};let done=0;const names=['w-plate.jpg','w-mask.png','w-L.webp','w-G.webp','lut.png','fib.webp','figo.webp','w-heads.webp','w-shad.webp','fr0.webp','fr1.webp','fr2.webp','p0.jpg','p1.jpg','p2.jpg','p3.jpg','g0.png','g1.png','g3.png','g5.png'];
const load=n=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>{I[n]=i;$('pc').textContent=Math.round(++done/names.length*100)+'%';ok()};i.onerror=()=>no(n);i.src='a/'+n});
/* ---- the page of each supporter ---- */
const letter=name=>{const c=document.createElement('canvas');c.width=c.height=480;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,480);g.addColorStop(0,'#1d6a4c');g.addColorStop(1,'#0c3a29');x.fillStyle=g;x.fillRect(0,0,480,480);x.fillStyle='#ecd9a8';x.textAlign='center';x.textBaseline='middle';x.font='800 270px Print,Tahoma,sans-serif';x.fillText([...name][0]||'',240,250);return c};
const box=()=>{const c=document.createElement('canvas');c.width=c.height=200;const x=c.getContext('2d');x.fillStyle='#b3261e';x.fillRect(28,88,144,96);x.fillRect(16,58,168,36);x.fillStyle='#e2b04c';x.fillRect(86,58,28,126);x.lineWidth=13;x.strokeStyle='#e2b04c';x.beginPath();x.ellipse(70,38,28,16,.5,0,7);x.stroke();x.beginPath();x.ellipse(130,38,28,16,-.5,0,7);x.stroke();return c};
const own=j=>{const H=Math.round(j.h*1024/3),mk=()=>{const c=document.createElement('canvas');c.width=1024;c.height=H;return c},c=mk(),x=c.getContext('2d');x.imageSmoothingQuality='high';x.fillStyle='#f7f4ec';x.fillRect(0,0,1024,H);j.paint(x,1024,H);let g=null;if(j.shine){g=mk();const y=g.getContext('2d');y.fillStyle='#000';y.fillRect(0,0,1024,H);j.shine(y,1024,H)}return{h:j.h,c,g}};
const art=(k,name,pic,gift,n,hi)=>{pic=pic||letter(name);if(k&&!gift)gift=box();const f=D.fr[k],s=1024/1800,h=Math.round(f.h*600*s),mk=()=>{const c=document.createElement('canvas');c.width=1024;c.height=h;return c};
 const c=mk(),x=c.getContext('2d');x.fillStyle='#f7f4ec';x.fillRect(0,0,1024,h);const[px,py,r]=f.pic.map(v=>v*s);x.save();x.beginPath();x.arc(px,py,r,0,7);x.clip();const z=Math.max(2*r/pic.width,2*r/pic.height);x.imageSmoothingQuality='high';x.drawImage(pic,px-pic.width*z/2,py-pic.height*z/2,pic.width*z,pic.height*z);x.restore();
 if(f.gold){const m=mk(),y=m.getContext('2d');y.drawImage(I['fr2.webp'],0,0,1024,h);y.globalCompositeOperation='source-in';y.fillStyle='#b98a35';y.fillRect(0,0,1024,h);x.drawImage(m,0,0)}else x.drawImage(I['fr'+k+'.webp'],0,0,1024,h);
 // a name never runs onto the photo: blank padding letters go, the visible ink is measured and centred, and a name still too long ends in "…"
 const line=(t,y,fs,max,c)=>{t=String(t||'').replace(/[\u00AD\u034F\u115F\u1160\u17B4\u17B5\u180E\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\u2800\u3164\uFEFF\uFFA0]/g,'').replace(/\s+/g,' ').trim();
  x.fillStyle=c;x.textAlign='center';x.direction=/[\u0600-\u06ff]/.test(t)?'rtl':'ltr';const f0=fs*s,M=max*s;fs=f0;let m;
  const fit=()=>{x.font=`800 ${fs}px Print,Cairo,Tahoma,sans-serif`;m=x.measureText(t);return Math.max(m.width,(m.actualBoundingBoxLeft||0)+(m.actualBoundingBoxRight||0))};
  while(fit()>M&&fs>f0*.45)fs*=.95;
  if(fit()>M){const g=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter().segment(t)].map(v=>v.segment):[...t];let k=g.length;do{k--;t=g.slice(0,k).join('').trim()+'…'}while(k>1&&fit()>M)}
  const dx=((m.actualBoundingBoxRight||0)-(m.actualBoundingBoxLeft||0))/2;x.fillText(t,f.name[0]*s-(isFinite(dx)?dx:0),y*s)};
 line(name,f.name[1]-(k===2?18:0),[190,250,235][k],[790,1330,1330][k],'#17110d');line(k?'شكرًا لدعمك':hi||'متابع جديد',f.name[1]+[150,184,176][k],[104,122,122][k],[790,1200,1200][k],k===1?'#7a2f2a':'#4a3a2c');
 // the gift and its count, in a small medallion on the rim of the photo
 const an=.72,BX=px+(r+6*s)*Math.cos(an)+44*s,BY=py+(r+6*s)*Math.sin(an)-6*s,BR=178*s;
 if(gift){x.beginPath();x.arc(BX,BY,BR,0,7);x.fillStyle='#f7f4ec';x.fill();x.lineWidth=12*s;x.strokeStyle=f.gold?'#b98a35':'#7a2f2a';x.stroke();const z=204*s/Math.max(gift.width,gift.height);x.drawImage(gift,BX-gift.width*z/2,BY-52*s-gift.height*z/2,gift.width*z,gift.height*z);
  let q=118*s;x.textAlign='center';x.direction='ltr';x.fillStyle=f.gold?'#7a5212':'#7a2f2a';do{x.font=`800 ${q}px Print,Cairo,Tahoma,sans-serif`;q*=.95}while(x.measureText('×'+n).width>236*s&&q>10);x.fillText('×'+n,BX,BY+132*s)}
 let g=null;if(f.gold){g=mk();const y=g.getContext('2d');y.fillStyle='#000';y.fillRect(0,0,1024,h);y.drawImage(I['fr2.webp'],0,0,1024,h);if(gift){y.beginPath();y.arc(BX,BY,BR+6*s,0,7);y.fill();y.beginPath();y.arc(BX,BY,BR,0,7);y.lineWidth=12*s;y.strokeStyle='#fff';y.stroke()}}
 return{h:f.h,c,g}};
// one sheet of the wide paper: two pages side by side, the first on the right; one alone stands in the middle
const PW=1536,SL=768;let nog=null;
const page=L=>{const z=SL/1024,hu=Math.max(...L.map(p=>p.h)),H=Math.round(hu*1024/3*z),mk=()=>{const c=document.createElement('canvas');c.width=PW;c.height=H;return c},c=mk(),x=c.getContext('2d');
 x.fillStyle='#f7f4ec';x.fillRect(0,0,PW,H);x.imageSmoothingQuality='high';const at=L.length>1?[SL,0]:[(PW-SL)/2];let g=null;
 L.forEach((p,i)=>{const h=p.c.height*z,y=(H-h)/2;x.drawImage(p.c,at[i],y,SL,h);if(p.g){if(!g){g=mk();const q=g.getContext('2d');q.fillStyle='#000';q.fillRect(0,0,PW,H)}g.getContext('2d').drawImage(p.g,at[i],y,SL,h)}});
 if(L.length>1){x.strokeStyle='rgba(74,58,44,.28)';x.lineWidth=3;x.setLineDash([16,14]);x.beginPath();x.moveTo(SL,30);x.lineTo(SL,H-30);x.stroke()}
 return{h:hu*1.5,a:tex(c,{mip:1}),g:g?tex(g,{mip:1}):nog}};
/* ---- sound: real CC0 recordings, one piece for each movement ---- */
const SETS=[{k:'w'}],CUTS=[['شفرة',['c0','c1','c2']]];
const SN=['d0','d1',...CUTS.flatMap(c=>c[1]),...SETS.flatMap(s=>s.k==='w'?['w0','w1','v0','v1','f0','f1','f2','f3','f4','load']:s.loop?[s.k+'_l',s.k+'_e']:[...Array(s.w).keys()].map(i=>s.k+'_w'+i).concat([...Array(s.f).keys()].map(i=>s.k+'_f'+i),s.k+'_e'))],raw={},buf={};let ac=null,bus,nS=0;
for(const n of SN)raw[n]=fetch('a/s/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>null);
// iPhone stops a page's sound whenever another app takes over; the looping music keeps the page an audio player, and every touch brings the sound back
let tune=null,tuneG=null,stuck=0;
const build=()=>{ac=new(window.AudioContext||window.webkitAudioContext)();bus=ac.createGain();bus.gain.value=.45;const c=ac.createDynamicsCompressor();c.threshold.value=-13;c.knee.value=10;c.ratio.value=4;c.attack.value=.004;c.release.value=.16;bus.connect(c);c.connect(ac.destination);
 ac.onstatechange=()=>{if(ac.state==='running')stuck=0};
 for(const n of SN)if(!buf[n])raw[n].then(b=>b&&ac.decodeAudioData(b.slice(0),d=>{buf[n]=d},()=>{}))};
const wake=()=>{try{if(!tune){tune=new Audio('a/s/song.m4a?v=2');tune.loop=true;tune.preload='auto';tune.onended=()=>tune.play().catch(()=>{});tune.setAttribute('playsinline','')}if(tune.paused)tune.play().catch(()=>{});
 if(!ac)build();if(ac.state!=='running'){if(++stuck>3){stuck=0;const o=ac;halt();build();o.close().catch(()=>{})}ac.resume().catch(()=>{})}}catch(e){}};
setInterval(()=>{if(document.hidden||!ac)return;if(ac.state!=='running')ac.resume().catch(()=>{});if(tune&&tune.paused)tune.play().catch(()=>{})},1500);
const play=(n,g=1,p0=0,p1=p0,dur=0)=>{window.__log&&window.__log.push([time,n]);if(!ac||ac.state!=='running'||!buf[n]||document.hidden)return;const t=ac.currentTime,s=ac.createBufferSource(),v=ac.createGain(),L=dur||buf[n].duration;s.buffer=buf[n];s.playbackRate.value=.985+Math.random()*.03;v.gain.setValueAtTime(g*(.94+Math.random()*.12),t);
 if(dur){v.gain.setValueAtTime(g,t+dur*.8);v.gain.linearRampToValueAtTime(0,t+dur)}let o=v;if(ac.createStereoPanner){o=ac.createStereoPanner();o.pan.setValueAtTime(p0,t);o.pan.linearRampToValueAtTime(p1,t+L);v.connect(o)}s.connect(v);o.connect(bus);s.start(t);if(dur)s.stop(t+dur+.02)};
const pick=(p,n)=>p+Math.floor(Math.random()*n);
let si=0,ci=0,bed=null;
const S=()=>SETS[si],fast=()=>busy()>2||!!(act&&act.k===0&&queue[0]&&queue[0].n);   // hurry when many wait, or when a gift waits behind a small sheet

// a continuous recording runs while the head prints
const run=()=>{const s=S(),n=s.k+'_l';if(!s.loop||bed||!ac||ac.state!=='running'||!buf[n]||document.hidden)return;const t=ac.currentTime,o=ac.createBufferSource(),v=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():null;o.buffer=buf[n];o.loop=true;o.loopStart=.1;o.loopEnd=.1+s.loop;o.playbackRate.value=s.rate*(fast()?1.2:1);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(1,t+.06);o.connect(v);if(p){v.connect(p);p.connect(bus)}else v.connect(bus);o.start(t,.1);bed={o,v,p}};
const halt=()=>{if(!bed)return;const t=ac.currentTime;bed.v.gain.cancelScheduledValues(t);bed.v.gain.setValueAtTime(bed.v.gain.value,t);bed.v.gain.linearRampToValueAtTime(0,t+.07);bed.o.stop(t+.09);bed=null};
const pass=(g=1)=>{const s=S(),i=nS++;if(s.loop){if(g===1){run();if(bed&&bed.p)bed.p.pan.linearRampToValueAtTime(.35*dir,ac.currentTime+.9)}return}
 if(s.k==='w')play((fast()?'v':'w')+(i&1),g,-.4*dir,.4*dir,fast()?.42:.8);else play(s.k+'_w'+i%s.w,g,-.4*dir,.4*dir,fast()?.47:0)};
const feedS=()=>{const s=S();if(s.loop){run();return}play(s.k==='w'?pick('f',5):s.k+'_f'+Math.floor(Math.random()*s.f),1,.35*dir)};
const outS=d=>{halt();play(S().k==='w'?'load':S().k+'_e',1,0,0,d)};
/* ---- machine ---- */
let did=[],blank,sheets=[],act,queue=[],ph='idle',f=0,dir=1,feed=null,time=0,cnt=0,pct=-1,scr;
const rnd=(a,b)=>a+Math.random()*(b-a),calmT=[1,0,0,0],calmC=[0,0,0,0];
// the paper is one strip: every page is a piece of it, joined to the one before; they all move together when the machine feeds
const fresh=()=>({e:YE,len:6,pg:null,row:0,cu:0,k1:rnd(.75,1.25)});
const kind=j=>j.n?j.n*j.coins>50?2:1:0;
// order on paper: gifts before everyone, then follows, 50 likes, first comments, people who just came in, and last the sheets that only keep the machine busy
const RANK={like:2,chat:3,name:3,event:3,big:2,show:4,hi:4,idle:5},rank=j=>j.n?0:RANK[j.why]||1,busy=()=>queue.filter(q=>rank(q)<4).length;let tips=[],tipN=0;
const add=j=>{j.t0=time;const R=rank(j);if(!R){const w=queue.find(q=>q.n&&q.id===j.id&&q.gid===j.gid);if(w){w.n+=j.n;return w}}
 else{const nm=j.why==='name',mine=q=>q.id===j.id&&rank(q)&&(q.why==='name')===nm;   // the name in calligraphy is a sheet of its own: it neither replaces nor is replaced by the person's other sheets, and one person may have several (live.js keeps it to 5)
  if(!nm){if(queue.some(q=>mine(q)&&rank(q)<=R))return null;queue=queue.filter(q=>!mine(q))}if(queue.filter(q=>rank(q)===R).length>=(R===3?40:20))return null}   // one person never waits twice for the same kind of sheet
 let i=queue.findIndex(q=>rank(q)>R);if(i<0)i=queue.length;queue.splice(i,0,j);return j};
const say=()=>{};
const ez=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
// one tick = 1/60 s; the head follows the exact Blender run, frame by frame
const tick=()=>{
 time++;
 if(time%60===0)queue=queue.filter(q=>q.why!=='hi'||time-q.t0<7200);   // a welcome that waited two minutes is dropped: they may have left
 let nx=-1;if(ph==='idle'&&queue.length){nx=queue.findIndex(q=>q.ready);if(nx>0&&!rank(queue[0])&&time-queue[0].t0<360)nx=-1}   // a gift whose picture is still coming keeps its turn
 let mate=-1;if(nx>=0){mate=queue.findIndex((q,i)=>i!==nx&&q.ready);if(mate<0&&time-queue[nx].t0<PAIR&&!fast())nx=-1}   // two on every sheet: one alone waits a moment for company
 if(nx>=0){const L=[queue[nx]];if(mate>=0)L.push(queue[mate]);queue=queue.filter(q=>!L.includes(q));act.pg=page(L.map(j=>j.paint?own(j):j.cal!=null&&window.CAL?CAL.sheet(j.cal,j.name,j.id):art(kind(j),j.name,j.pic,j.gift,j.n,j.say)));act.k=Math.max(...L.map(kind));
  for(const j of L){j.done=true;did.push([j.why||(j.n?'gift':'follow'),j.name])}while(did.length>200)did.shift();act.full=act.pg.h+LEAD+TAIL;act.row=LEAD;ph='print';say();pass()}
 const sp=fast()?2:1;
 for(let z=0;z<sp;z++){
  if(ph==='print'){
   if(f<NF-1)f++;
   else if(!feed){act.row+=BAND;const end=act.row>=act.pg.h+LEAD;feed={a:act.e,b:end?YE-act.full:act.e-BAND,t:0,n:end?Math.round(16+30*Math.max(0,act.e-(YE-act.full))):TURN+LAP,end};end?outS(Math.min(.85,feed.n/60/sp+.12)):feedS()}
  }
  if(feed){feed.t++;move(feed.a+(feed.b-feed.a)*ez(feed.t/feed.n));
   if(!feed.end&&feed.t===TURN){dir=-dir;f=0;pass()}
   if(feed.t>=feed.n){move(feed.b);const end=feed.end;feed=null;
    if(end){dir=-dir;f=0;act.len=act.full;sheets.push(act);act=fresh();ph='idle';say()}}}   // no blade: the next page goes on the same paper
 }
 // what went past the bottom of the screen is let go
 while(sheets.length&&sheets[0].e+sheets[0].len<GONE){const q=sheets.shift();gl.deleteTexture(q.pg.a);if(q.pg.g!==nog)gl.deleteTexture(q.pg.g)}
 const fr=sheets[0]||act;for(const s of[act,...sheets])s.cu=s===fr?ez((YE-s.e)/1.7):0;   // only the free end curls
};
const move=e=>{const d=e-act.e;act.e=e;for(const s of sheets)s.e+=d};
const hf=()=>dir>0?f:NF-1-f;
const cam=(x,y)=>{const c=[0,1,3].map(r=>M[r][0]*x+M[r][1]*y+M[r][3]);return[(c[0]/c[2]+1)*540,(1-c[1]/c[2])*1170]};
let GONE=YE;while(cam(-HW,GONE)[1]<FULL+40||cam(HW,GONE)[1]<FULL+40)GONE-=.05;   // paper beyond this has left the screen
/* ---- the head on the wide carriage ---- */
// the frames were rendered along the old carriage; on the wide one the head takes the frame of the same place on the old
// machine (left part, the cut, the middle, the cut, right part) and is moved by as much as that part was moved
const PC=D.hb.map((b,i)=>b[0]+WD.head[i][0]),XL=PC[0]-WD.sx,XR=PC[PC.length-1]+WD.sx;
const hxn=D.hx.map(v=>(v-D.hx[0])/(D.hx[D.hx.length-1]-D.hx[0])),ease=t=>{const u=t*(hxn.length-1),i=Math.min(hxn.length-2,Math.floor(u));return hxn[i]+(hxn[i+1]-hxn[i])*(u-i)};
const HX=[],RX=[];for(let i=0;i<NF;i++){const g=ease(i/(NF-1));HX.push(XL+(XR-XL)*g);RX.push(1.1*HW*(2*g-1))}   // where the head stands (picture px) and where it prints (world)
const sect=x=>{const{cl,cr,sx,sy}=WD;if(x<cl-sx)return[x+sx,-sy];if(x<cl)return[cl,-(cl-x)/sx*sy];if(x<=cr)return[x,0];if(x<=cr+sx)return[cr,(x-cr)/sx*sy];return[x-sx,sy]};
const headAt=X=>{const[xo,dy]=sect(X);let i=0,d=1e9;PC.forEach((p,k)=>{if(Math.abs(p-xo)<d){d=Math.abs(p-xo);i=k}});return{i,dx:X-PC[i],dy}};
const onPage=(x,y)=>[AF[0]*x+AF[1]*y+AF[2],AF[3]*x+AF[4]*y+AF[5]];
// the cable: from the clamp on the head to a bend, and back along the carriage to its fixed end in the middle
const CB=WD.cable,cyU=x=>{const[xo,dy]=sect(x);return CB.y+CB.tilt*(xo-CB.x)+dy};
let cbuf=null,cvao=null,cdata=new Float32Array(3*400);
const cable=(X,i)=>{const v=[],runs=[];let n=0;const put=(x,y,s)=>{v.push(...onPage(x,y),s);n++};
 const run=(f)=>{const a=n;f();if(n>a)runs.push([a,n-a])};
 const strand=(x0,x1,off,s0,s1)=>{if(x1-x0<1)return;run(()=>{const k=Math.max(2,Math.ceil((x1-x0)/14));for(let j=0;j<=k;j++){const x=x0+(x1-x0)*j/k,y=cyU(x)+off;put(x,y-CB.w/2,s0);put(x,y+CB.w/2,s1)}})};
 const cl=X-WD.head[i][0]+WD.head[i][1],cr=cl+34,U=Math.max((CB.len+X+CB.anchor)/2,cr+16),R=(CB.gap+CB.w)/2,yc=cyU(U)+CB.gap/2;
 strand(cr-8,U,0,0,1);
 run(()=>{for(let j=0;j<=14;j++){const t=-Math.PI/2+Math.PI*j/14,c=Math.cos(t),s=Math.sin(t);put(U+R*c,yc+R*s,0);put(U+(R-CB.w)*c,yc+(R-CB.w)*s,1)}});
 const a=CB.anchor;if(cl>a)strand(a,cl+2,CB.gap,1,0),strand(cr-2,U,CB.gap,1,0);else strand(a,U,CB.gap,1,0);
 const blk=runs.length;run(()=>{const y=cyU(a)+CB.gap;put(a-18,y-19,0);put(a-18,y+19,1);put(a+13,y-19,0);put(a+13,y+19,1)});
 if(v.length>cdata.length)cdata=new Float32Array(v.length*2);cdata.set(v);
 if(!cbuf){cbuf=gl.createBuffer();cvao=gl.createVertexArray();gl.bindVertexArray(cvao);gl.bindBuffer(gl.ARRAY_BUFFER,cbuf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,12,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,1,gl.FLOAT,false,12,8)}
 gl.bindVertexArray(cvao);gl.bindBuffer(gl.ARRAY_BUFFER,cbuf);gl.bufferData(gl.ARRAY_BUFFER,cdata.subarray(0,v.length),gl.DYNAMIC_DRAW);gl.useProgram(CAB.p);gl.disable(gl.BLEND);
 runs.forEach(([s,c],k)=>{gl.uniform1f(CAB.u.md,k===blk?1:0);gl.drawArrays(gl.TRIANGLE_STRIP,s,c)});gl.enable(gl.BLEND)};
/* ---- status screen ---- */
const sc=document.createElement('canvas');sc.width=640;sc.height=200;const sx=sc.getContext('2d');
const screen=()=>{const p=ph==='print'?Math.min(100,Math.round((act.row-LEAD+BAND*f/(NF-1))/act.pg.h*100)):-2;const tip=p<0&&tips.length?tips[(time/210|0)%tips.length]:'',key=p<0?p+tip:p;if(key===pct)return;pct=key;sx.fillStyle='#000';sx.fillRect(0,0,640,200);sx.direction='rtl';sx.textAlign=p<0?'center':'right';sx.font='800 66px Print,Cairo,Tahoma,sans-serif';sx.fillStyle='#ffcf7a';if(p<0){let q=88;do sx.font=`800 ${q}px Print,Cairo,Tahoma,sans-serif`;while(sx.measureText(tip||'جاهز للطباعة').width>600&&(q-=3)>30);sx.fillText(tip||'جاهز للطباعة',320,128)}else sx.fillText('يطبع الآن',596,76);
 if(p>=0){sx.direction='ltr';sx.textAlign='left';sx.fillStyle='#fff';sx.font='800 58px Print,Cairo,Tahoma,sans-serif';sx.fillText(p+'%',44,74);sx.beginPath();sx.fillStyle='#3a2c14';sx.roundRect(44,128,552,18,9);sx.fill();sx.beginPath();sx.fillStyle='#ffb545';const w=Math.max(18,552*p/100);sx.roundRect(596-w,128,w,18,9);sx.fill()}
 gl.bindTexture(gl.TEXTURE_2D,scr);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sc)};
/* ---- drawing ---- */
const bind=(P,l)=>{gl.useProgram(P.p);l.forEach(([n,t],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(P.u[n],i)});gl.activeTexture(gl.TEXTURE0)};
const ID=[1,0,0,0,1,0],rect=(t,r,s,solid,a=ID)=>{bind(RECT,[['a',t]]);gl.uniform3f(RECT.u.ax,a[0],a[1],a[2]);gl.uniform3f(RECT.u.ay,a[3],a[4],a[5]);gl.uniform4fv(RECT.u.r,r);gl.uniform4fv(RECT.u.s,s);gl.uniform1f(RECT.u.k,solid?1:0);gl.bindVertexArray(q1.v);gl.drawArrays(gl.TRIANGLES,0,6)};
const draw=()=>{const vw=cv.width,vh=cv.height,oy=0;gl.disable(gl.DEPTH_TEST);screen();
 gl.disable(gl.BLEND);gl.viewport(0,0,vw,vh);rect(T.plate,[0,0,W,FULL],[0,0,1,1],1);gl.enable(gl.BLEND);
 gl.blendFunc(gl.ONE,gl.ONE);bind(QUAD,[['a',scr]]);gl.uniformMatrix4fv(QUAD.u.m,false,flat);gl.uniform3fv(QUAD.u['c[0]']||QUAD.u.c,D.scr.flat());gl.bindVertexArray(q1.v);gl.drawArrays(gl.TRIANGLES,0,6);
 const all=[...sheets,act];
 const geo=(P,s,e,len)=>{gl.uniformMatrix4fv(P.u.m,false,flat);gl.uniform2f(P.u.e,e,len);gl.uniform1f(P.u.cu,s.cu);gl.uniform1f(P.u.bl,0);gl.uniform4fv(P.u.ct,calmC);gl.uniform4fv(P.u.tr,calmT);gl.uniform2f(P.u.kn,s.k1,9);if(P.u.gp)gl.uniform1f(P.u.gp,0);gl.uniform3f(P.u.vp,vw,vh,oy);gl.uniform2f(P.u.mr,WD.mask[0],WD.mask[1]);if(P.u.lq)gl.uniform2f(P.u.lq,WD.light[0],WD.light[1])};
 const fr=all[0];gl.blendFunc(gl.DST_COLOR,gl.ZERO);bind(SHAD,[['k',T.mask]]);geo(SHAD,fr,fr.e,3.05-fr.e);gl.bindVertexArray(q1.v);gl.drawArrays(gl.TRIANGLES,0,6);
 for(const s of all){gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);const g=s.pg||blank;bind(SHEET,[['art',g.a],['gold',g.g],['L',T.L],['G',T.G],['fb',T.fib],['fg',T.figo],['lut',T.lut],['k',T.mask]]);geo(SHEET,s,s.e,s===act?3.05-s.e:s.len);gl.uniform1f(SHEET.u.fr,s===fr?1:0);gl.uniform2f(SHEET.u.sc,D.sL,D.sG);gl.uniform1f(SHEET.u.ph,s.pg?s.pg.h:0);
  const live=s===act&&ph==='print';gl.uniform4f(SHEET.u.pr,live?s.row:99,RX[hf()],dir,live&&!(feed&&feed.t<TURN)?BAND:0);gl.bindVertexArray(qg.v);gl.drawArrays(gl.TRIANGLES,0,qg.n)}
 const X=HX[hf()],h=headAt(X),i=h.i,c=i%8,r=i>>3;
 gl.blendFunc(gl.DST_COLOR,gl.SRC_COLOR);rect(T.shad,[60+h.dx,470+h.dy,940,540],[(c+D.pad/2)/8,(r+D.pad/2)/7,(1-D.pad)/8,(1-D.pad)/7],1,AF);
 gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);const[hx,hy,hw,hh]=D.hb[i];rect(T.heads,[hx+h.dx,hy+h.dy,hw,hh],[c*D.cw/D.aw,r*D.ch/D.ah,hw/D.aw,hh/D.ah],0,AF);
 cable(X,i);
};
let dirty=2,half=false,odd=0,ready=false;
const size=()=>{const w=$('st').clientWidth,h=$('st').clientHeight,z=Math.max(w/W,h/FULL),d=Math.min(devicePixelRatio||1,3),px=Math.min(1080,Math.round(W*z*d));if(cv.width!==px){cv.width=px;cv.height=Math.round(px*FULL/W)}cv.style.width=W*z+'px';cv.style.height=FULL*z+'px';cv.style.left=(w-W*z)/2+'px';cv.style.top=(h-FULL*z)*.4+'px';dirty=2};
let last=0,acc=0,hold=false;
const moving=()=>ph!=='idle';
const loop=n=>{requestAnimationFrame(loop);if(hold||document.hidden){last=n;return}const d=Math.min(.1,(n-last)/1e3||0);last=n;acc+=d*60;let k=Math.min(6,Math.floor(acc+.02));acc-=k;const was=moving();while(k-->0)tick();if(tips.length&&(time/210|0)!==tipN){tipN=time/210|0;dirty=2}if(moving()||was)dirty=Math.max(dirty,1);if(half&&(odd^=1))return;if(dirty>0){dirty--;draw()}};
window.printer={add,wake,half:v=>{half=v},redraw:()=>{dirty=2},pic:n=>I[n],waiting:()=>queue.length,idle:()=>ph==='idle'&&!queue.length,letter,tips:l=>{tips=l},clear:()=>{queue=[]},state:()=>({ph,f,q:queue.map(q=>[q.name,q.n||0,!!q.ready]),sheets:sheets.map(s=>s.k),act:act&&act.k,ready,did:[...did],sound:[ac&&ac.state,Object.keys(buf).length,!!tune&&!tune.paused]}),_:{tick,draw,hold:v=>{hold=v}}};
Promise.all([...names.map(load),document.fonts.load('800 80px Print','أبو'),document.fonts.load('800 80px Print','Sara')]).then(()=>{
 for(const[k,n,o]of[['plate','w-plate.jpg',{}],['mask','w-mask.png',{}],['L','w-L.webp',{}],['G','w-G.webp',{}],['lut','lut.png',{}],['fib','fib.webp',{rep:1,mip:1}],['figo','figo.webp',{rep:1,mip:1}],['heads','w-heads.webp',{pre:1}],['shad','w-shad.webp',{}]])T[k]=tex(I[n],o);
 scr=tex(sc);const b=document.createElement('canvas');b.width=b.height=2;const x=b.getContext('2d');x.fillRect(0,0,2,2);const z=tex(b);blank={a:z,g:z};const o=document.createElement('canvas');o.width=o.height=2;const ox=o.getContext('2d');ox.fillStyle='#000';ox.fillRect(0,0,2,2);nog=tex(o);act=fresh();size();new ResizeObserver(size).observe($('st'));ready=true;document.fonts.ready.then(()=>{pct=-1;dirty=2});document.fonts.addEventListener?.('loadingdone',()=>{pct=-1;dirty=2});
 $('msg').hidden=true;requestAnimationFrame(loop);
 window.dispatchEvent(new Event('printer-ready'));
}).catch(e=>fail('ما اكتمل تحميل الماكينة. اقفل الصفحة وافتحها من جديد.'));
let gone=0;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gone=Date.now()});setInterval(()=>{if(gone&&!document.hidden&&Date.now()-gone>2500)location.reload()},800);
}}
