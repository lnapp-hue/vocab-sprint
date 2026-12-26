// PROTOTYPE - NOT FOR PRODUCTION
// The figures from the front with their clothes and in gold (menus, next to the question, shop, podium). Made by drafts/puppe/spiel_vorn.sh out of the drawing programme in drafts/puppe;
// do not change it here. Loaded by the game (js/25b) only when a figure wears something or is golden. FRONTART(id) = the programme for one figure: {VORN, KLEID}
window.FRONTART=(()=>{const made={},page=window,make=id=>{const window={},POOL=[],document={createElement:n=>{const e=page.document.createElement(n);if(n==='canvas')POOL.push(e);return e;}};let TIER,PAPPE,GESICHT,POSEN,VORNTIER,VORNKLEID,VORN;
if(id==='hare'){
(()=>{
const SMALL=.93, HEAD=1.2, BIG=HEAD/SMALL, O='#cf9759',D='#b98149',W='#fffdf9',G='#2c8f4e',GD='#1f7340', NECK=[426,441], m=225/1138*1.518/HEAD, px=(x,y)=>[745+(x-NECK[0])/m,1262+(y-NECK[1])/m];
const r=v=>Math.round(v*10)/10, r2=v=>Math.round(v*100)/100, POM=(()=>{const n=8,R=25,P=Array.from({length:n},(_,i)=>{const a=(i+.35)/n*Math.PI*2;return [r(R*Math.cos(a)),r(R*1.06*Math.sin(a))];});return 'M'+P[0].join(' ')+P.map((_,i)=>'A11.5 11.5 0 0 1 '+P[(i+1)%n].join(' ')).join('')+'Z';})();
const F=['rgba(120,105,90,.16)','rgba(110,95,80,.26)','#a39a90'];
const ell=(x,y,a,b)=>`M${x-a} ${y}A${a} ${b} 0 1 0 ${x+a} ${y}A${a} ${b} 0 1 0 ${x-a} ${y}Z`;
const SIDE={d:'M402 392C420 386 462 384 480 392Q489 396 490 410C494 434 499 460 498 486C497 506 493 521 487 535Q481 547 466 548C430 550 380 545 347 537Q333 533 335 518C338 499 346 486 356 474C370 458 390 440 397 424Q401 410 402 392Z',
  arm:[382,438,34,51],neck:[456,402,27,37],strip:'M368 478L398 482L392 562L361 562Z',nr:[467,490]},
 FRONT={d:'M390 398C420 386 462 386 484 398Q490 402 491 414C494 440 500 474 506 512L510 534Q511 545 499 547C456 553 392 550 350 541Q336 537 338 522C341 502 350 486 358 470C370 452 382 432 388 414Z',
  arm:[366,438,33,48],neck:[447,404,36,46],strip:'M365 474L392 470L385 562L362 562Z',nr:[463,496]};
const three=(x,y)=>{const d='M'+[[-20,-19],[-13,-31],[16,-32],[16,-14.5],[16,-4],[5,-1.5],[-5,-1.5],[6,-1.5],[20,2],[20,15.5],[20,34],[-12,35],[-21,20]].map(p=>[r(x+p[0]*.86),r(y+p[1]*.88)]).reduce((s,p,i)=>s+(i===0?p.join(' '):(i%3===1?'C':' ')+p.join(' ')),'');return d;};
const LOW=17, short=L=>L.map(([x,y,a])=>[r(414+(x-414)*.86),r(652-(652-y)*.84),a]);
const ARM=[45,41], LEGS=50, SITS=[449,374], UNIT=1.518/SMALL, HEADS={}, POSES={}, RAD=Math.PI/180;
const build=o=>{ const a=o.lean*RAD,[u,v]=o.sc||[1,1],co=Math.cos(a),si=Math.sin(a),on=(X,Y)=>[410+co*u*(X-410)-si*v*(Y-530)+o.at[0],530+si*u*(X-410)+co*v*(Y-530)+o.at[1]],S=o.cut==='front'?[[367,428],[466,432]]:[[389,440],[470,430]];
 const arm=(l,p)=>{const s=on(...(l.s||p)).map(r);let e,w,deg;if(l.to){w=l.to;const dx=w[0]-s[0],dy=w[1]-s[1],d=Math.hypot(dx,dy),k=Math.max(1,(d+1)/(ARM[0]+ARM[1])),A=ARM[0]*k,B=ARM[1]*k,x=(d*d+A*A-B*B)/(2*d),h=Math.sqrt(Math.max(0,A*A-x*x))*(l.up?-1:1);e=[r(s[0]+dx/d*x-dy/d*h),r(s[1]+dy/d*x+dx/d*h)];deg=Math.atan2(w[1]-e[1],w[0]-e[0])/RAD;}
  else{const [q,f]=l.a;e=[r(s[0]+ARM[0]*Math.sin(q*RAD)),r(s[1]+ARM[0]*Math.cos(q*RAD))];w=[r(e[0]+ARM[1]*Math.sin(f*RAD)),r(e[1]+ARM[1]*Math.cos(f*RAD))];deg=90-f;}
  const {a:_,to,up,s:__,...rest}=l;return {s,e,w,deg:r(deg),hand:'thumb',...rest};};
 const leg=l=>{const [hx,hy]=l.h,[ax,ay]=l.a,dx=ax-hx,dy=ay-hy,d=Math.hypot(dx,dy)||1,L=Math.max(LEGS,d/2+.5),h=Math.sqrt(L*L-d*d/4)*(l.bend??1);return {k:[r((hx+ax)/2+dy/d*h),r((hy+ay)/2-dx/d*h)],...l};};
 const pose={rim:[3,8],...o,near:{wd:[56,50],...arm(o.near,S[0])},...(o.far&&{far:{wd:[50,44],k:.92,...arm(o.far,S[1])}}),nl:leg(o.nl),...(o.fl&&{fl:leg(o.fl)})};
 const h=on(...(o.sits||SITS));return {pose,neck:[r((h[0]-379.5)/UNIT),r((h[1]-713.5)/UNIT),o.nod||0],scarf:-.04}; };
const add=(id,o)=>{const b=build(o);POSES[id]=b.pose;HEADS[id]=b.neck;};
const CHEER=[
 {t:0,   lean:4, x:0, y:20,nod:2, nu:-30,nf:64,  fu:34,ff:104,nx:342,ny:650,ns:0,  nb:1, fx:480,fy:642,fs:0,  fb:1,up:0},
 {t:.2,  lean:20,x:4, y:46,nod:9, nu:-64,nf:22,  fu:-6,ff:78, nx:342,ny:650,ns:0,  nb:1, fx:480,fy:642,fs:0,  fb:1,up:0},
 {t:.27, lean:12,x:5, y:28,nod:1, nu:-100,nf:-24,fu:60,ff:120,nx:346,ny:650,ns:8, nb:1, fx:478,fy:641,fs:4,  fb:1,up:0},
 {t:.36, lean:2, x:6, y:6, nod:-6,nu:-116,nf:-150,fu:104,ff:150,nx:352,ny:650,ns:26,nb:1, fx:474,fy:636,fs:16, fb:1,up:8},
 {t:.56, lean:-9,x:2, y:6, nod:-10,nu:-118,nf:-132,fu:112,ff:130,nx:302,ny:594,ns:88,nb:.9,fx:494,fy:584,fs:-18,fb:1,up:78},
 {t:.76, lean:-3,x:2, y:10,nod:-5,nu:-124,nf:-138,fu:116,ff:138,nx:336,ny:640,ns:22,nb:1, fx:486,fy:636,fs:-8, fb:1,up:16},
 {t:.9,  lean:15,x:4, y:44,nod:6, nu:-96,nf:-150,fu:40,ff:112,nx:334,ny:650,ns:0,  nb:1, fx:492,fy:642,fs:0,  fb:1,up:0},
 {t:1.1, lean:-7,x:-4,y:14,nod:-8,nu:-122,nf:-134,fu:30,ff:124,nx:334,ny:650,ns:0, nb:1, fx:492,fy:642,fs:0,  fb:1,up:0},
 {t:1.32,lean:6, x:0, y:27,nod:1, nu:-80,nf:-164,fu:46,ff:110,nx:334,ny:650,ns:0,  nb:1, fx:492,fy:642,fs:0,  fb:1,up:0},
 {t:1.52,lean:-7,x:-4,y:14,nod:-8,nu:-122,nf:-134,fu:30,ff:124,nx:334,ny:650,ns:0, nb:1, fx:492,fy:642,fs:0,  fb:1,up:0},
 {t:1.74,lean:6, x:0, y:27,nod:1, nu:-80,nf:-164,fu:46,ff:110,nx:334,ny:650,ns:0,  nb:1, fx:492,fy:642,fs:0,  fb:1,up:0},
 {t:1.94,lean:-7,x:-4,y:14,nod:-8,nu:-122,nf:-134,fu:30,ff:124,nx:334,ny:650,ns:0, nb:1, fx:492,fy:642,fs:0,  fb:1,up:0},
 {t:2.3, lean:-4,x:-3,y:16,nod:-5,nu:-116,nf:-134,fu:30,ff:120,nx:338,ny:650,ns:0, nb:1, fx:486,fy:642,fs:0,  fb:1,up:0},
 {t:2.6, lean:4, x:0, y:20,nod:2, nu:-30,nf:64,  fu:34,ff:104,nx:342,ny:650,ns:0,  nb:1, fx:480,fy:642,fs:0,  fb:1,up:0}];
const SHOTS=[0,.08,.15,.2,.25,.28,.31,.34,.38,.43,.49,.56,.64,.7,.76,.81,.86,.91,.97,1.03,1.1,1.18,1.25,1.32,1.4,1.46,2.3,2.4,2.48,2.54], CUT=[...SHOTS.slice(0,26).map((t,i)=>[t,i]),...[20,21,22,23,24,25].map(i=>[r2(SHOTS[i]+.42),i]),[1.94,20],...[26,27,28,29].map(i=>[SHOTS[i],i]),[2.6,0]];
const glide=(K,c,t)=>{const n=K.length,i=Math.max(0,Math.min(n-2,K.findLastIndex(k=>k.t<=t))),sl=j=>(K[j+1][c]-K[j][c])/(K[j+1].t-K[j].t),m=j=>{if(j===0||j===n-1)return 0;const a=sl(j-1),b=sl(j);return a*b<=0?0:2*a*b/(a+b);},h=K[i+1].t-K[i].t,u=Math.max(0,Math.min(1,(t-K[i].t)/h)),a=u*u;return K[i][c]*(1-3*a+2*a*u)+h*m(i)*(u-2*a+a*u)+K[i+1][c]*(3*a-2*a*u)+h*m(i+1)*(a*u-a);};
const cheer=t=>{const v={};for(const c in CHEER[0])v[c]=r(glide(CHEER,c,t));const hi=v.nu<-70&&v.nf<-70;
 return {...build({cut:'front',lean:v.lean,at:[v.x,v.y],back:1,sits:[436,372],nod:v.nod,near:{s:[361,430],a:[v.nu,v.nf],hand:hi?'r':'thumb'},far:{s:[476,432],a:[v.fu,v.ff],hand:v.fu>70?'r-':'thumb'},to:.5,strip:[372,506],
  nl:{h:[380+v.x,544+v.y],a:[v.nx,v.ny],sh:v.ns,bend:v.nb,sx:.95,hip:[372,516,46,37]},fl:{h:[448+v.x,544+v.y],a:[v.fx,v.fy],sh:v.fs,bend:v.fb,sx:.95,sy:.94,c:GD,hip:[424,521,84,37]}}),up:v.up,t};};
{const b=cheer(.56);POSES.cheer=b.pose;HEADS.cheer=b.neck;}
add('tired',{lean:30,at:[-20,14],nod:14,near:{a:[10,-4],k:.96},far:{a:[8,2],k:.88,wd:[50,42]},
 nl:{h:[374,556],a:[354,650],sx:.95},fl:{h:[414,556],a:[456,638],sx:.92,sy:.96}});
add('fist',{lean:14,at:[0,12],nod:-5,near:{a:[-62,20]},far:{a:[72,94],hand:'fist',k:.96},to:.55,nl:{h:[386,556],a:[336,618],sh:70,sx:.95},fl:{h:[432,556],a:[488,610],sh:-8,sx:.95,c:GD}});
add('tuck',{lean:40,at:[-14,6],nod:16,near:{a:[24,40]},far:{a:[40,20],k:.88,wd:[50,42]},nl:{h:[388,548],a:[412,602],sh:14,sx:.92,to:.6},fl:{h:[426,550],a:[456,608],sh:6,sx:.9,c:GD,to:.55}});
add('ride',{rim:0,lean:9,at:[2,14],nod:2,near:{to:[492,470],k:.88,wd:[56,46]},nl:{h:[392,546],a:[462,626],sh:-16,sx:.88,sy:.88,to:.63,wide:25,hip:[396,522,66,36],st:[418,612]},fl:{h:[452,550],a:[476,606],only:1,to:.6,wide:8}});
add('drive',{rim:0,lean:7,at:[-20,148],nod:2,near:{to:[486,606],k:.82,wd:[54,44]},far:{to:[590,598],k:.76,wd:[46,40]},rear:1,nl:{h:[392,684],k:[456,694],a:[520,716],to:.97,wide:14,shoe:null,st:[470,708]}});
add('steer',{rim:0,lean:7,at:[-20,148],nod:2,near:{to:[501,604],k:.82,wd:[54,44]},far:{to:[617,537],deg:-32,k:.76,wd:[46,40]},rear:1,nl:{h:[392,684],k:[456,694],a:[520,716],to:.97,wide:14,shoe:null,st:[470,708]}});
add('board',{lean:23,at:[-22,30],nod:1,near:{a:[-84,-94],hand:'flat',k:.9},far:{a:[82,88],hand:'flat',k:.88},back:1,
 nl:{h:[368,574],a:[292,645],sh:7,sx:.87,sy:.87,hip:[372,515,46,37],to:.5},fl:{h:[416,574],a:[484,642],sx:.9,sy:.9,c:GD,to:.45,wide:20,hip:[392,521,52,40]}});
add('broom',{rim:0,lean:31,at:[-18,12],nod:6,near:{to:[464,545],deg:18,k:.88,wd:[56,46]},far:{to:[524,541],deg:14,k:.8,wd:[46,40]},nl:{h:[386,546],a:[396,650],sh:14,sx:.9,sy:.9,to:.5},fl:{h:[430,546],a:[452,636],sh:10,sx:.86,sy:.86,c:GD,to:.5}});
HEADS.ready=[58,-137,0]; HEADS.set=[68,-143,3]; const SET={deg:21,at:[12,-3]};
const CREWH=({CREW,CREWM,ONE})=>[[CREW,G,0,0,ONE,-20],[ell(384,508,33,31),W,CREW,0,ONE,0],[ell(384,508,26.5,24.5),D,CREW,0,ONE,0],[ell(474,491,30,35),W,CREW,0,ONE,0],[ell(474,491,23.5,28.5),D,CREW,0,ONE,0],[three(461,491),W,0,11.5,NUM(CREWM)]];
const NUM=([a,b,c,d,e,f],k=.68,x=448,y=547)=>[a*k,b*k,c*k,d*k,x-(a*461+c*491)*k,y-(b*461+d*491)*k];
const LEAPS={at:[.2,.4,.62,.82],lean:[24,12,12,26],by:[0,-6,-6,0],nx:[-104,-146,-144,-70],ny:[32,0,2,46],ns:[90,138,134,108],fx:[74,146,144,88],fy:[26,-10,-4,54],fs:[-14,-36,-30,-20],nu:[-40,4,4,-24],nf:[-20,4,4,30],fu:[34,96,96,20],ff:[86,116,114,72],tw:[0,0,0,0],tb:[0,0,0,0],nod:[0,-6,-5,3],split:1,to:.46};
const hand=w=>[r((w[0]+44*.88-379.5)/UNIT),r((w[1]-713.5)/UNIT)], RIDES={turtle:{put:[-31,-196],hand:hand(POSES.ride.near.w)},kart:{put:[-75.7,-167]}};
TIER=window.TIER={px,signs:{jubelt:[65,-131]},id:'hare',name:'Harry',neck:NECK,fine:72,paper:9,   // paper: his white edge is computed exactly (posen.js, paper), without the steps made for the shape of Felix' head
 body:SMALL,glove:1,curl:'M66 -10C56 -3 45 -7 43 -18',   // kept plain like Felix (24.12.): one fold in each glove, smooth headband and tail, one stripe
 lean:26,rush:43,arm:ARM,armw:[[56,48],[52,46]],arms:{near:[[-34,-4,70,4],[20,2,72,2]],far:[[-22,-8,56,6],[64,2,50,4]]},
 dash:{lean:20,nod:1,seat:[4,-16],long:1.24,hands:['flat','flat'],back:[-112,11],near:[-76,3,-82,4],far:[-91,3,-92,4]},
 shoulders:[[389,440],[470,430]],strip:[380,506],stripto:80,numlean:.55,nod:[1.5,3],hop:[17,5,3],drop:-5+LOW,leg:LEGS,give:.5,pump:.1,
 step:short([[466,649,-16],[410,652,0],[356,646,16],[306,620,62],[280,590,110],[292,562,122],[366,568,86],[450,584,24],[520,612,-22],[522,638,-33]]),
 sprint:short([[474,650,-14],[404,652,2],[342,644,22],[284,612,70],[250,572,114],[272,540,128],[366,550,90],[464,562,18],[538,594,-24],[538,632,-34]]),
 sits:SITS,
 room:{w:500,h:376,x:228,y:334},   // his fist reaches further forward than Felix' hands
 col:{O,D,C:W,W,B:G,N:GD,Y:G,R:G,K:'#5a3a24',RF:'#247d44',NF:GD,BD:W}, fold:F,
 points:{size:BIG,neck:[745,1262],eye:px(462,365),lens:400,far:px(541,357),ear:px(345,350),hat:[px(325,360),px(535,321.6)]},
 shirt:({num,cut})=>{const S=cut==='front'?FRONT:SIDE,[ax,ay,aw,ah]=S.arm,[nx,ny,nw,nh]=S.neck,q=6.5,N=three(...S.nr);return [[`M${nx-25} ${ny-44}L${nx+25} ${ny-44}L${nx+25} ${ny+20}L${nx-25} ${ny+20}Z`,D],[S.d,G],[ell(ax,ay,aw,ah),W,S.d],[ell(ax,ay,aw-q,ah-q),D,S.d],
  [ell(nx,ny,nw,nh),W,S.d],[ell(nx,ny,nw-q,nh-q),D,S.d],[N,W,S.d,11,num]];},
 at:{stand:[45,-187,2],trip:[51,-162,16],...HEADS},
 pose:{stand:{rim:[3,8],cut:'front',lean:11,at:[0,17],near:{s:[374,434],e:[340,466],w:[352,506],deg:62,hand:'thumb',wd:[56,50]},far:{s:[475,440],e:[506,478],w:[548,470],deg:-14,hand:'thumb',k:.88,wd:[48,42]},
   nl:{h:[382,560],k:[372,606],a:[342,650],sx:.95,hip:[372,517,46,37]},fl:{h:[448,560],k:[484,590],a:[490,641],sx:.95,sy:.94,c:GD,hip:[424,522,84,37]},to:.5,strip:[372,506],back:1},
  trip:{rim:[3,8],cut:'trip',lean:18,sc:[1,.9],at:[-4,43],near:{s:[402,475],e:[365,455],w:[334,425],deg:-139,hand:'open',wd:[54,50]},far:{s:[491,498],e:[531,517],w:[571,526],deg:4,hand:'open',k:.94,wd:[50,46]},
   nl:{h:[388,585],k:[391,620],a:[401,652],sh:-9,to:.5},fl:{h:[446,587],k:[474,604],a:[490,624],sh:-43,to:.46}},
  ...POSES},
 leap:LEAPS, film:{cheer}, shots:SHOTS, cut:CUT, ride:RIDES, crew:CREWH,
 set:SET, ears:{jump:[-4,-6],tired:[-34,-27],board:[-10,-12]},
 face:{stand:'bereit',jump:'spurt',cheer:'jubelt',tired:'muede',ready:'bereit',set:'biss',ride:'ehrgeizig',drive:'ehrgeizig',steer:'ehrgeizig',board:'ehrgeizig',fist:'lacht',tuck:'jubelt'},
 tail:(m,wag=0,cut)=>{const [x,y,k]=cut==='crouch'?[262,520,1.36]:cut==='front'?[290,528,1.34]:cut==='trip'?[314,532,1.4]:[309,531,1.28],a=wag*.8*Math.PI/180,c=Math.cos(a)*k,n=Math.sin(a)*k,X=m[0]*x+m[2]*y+m[4],Y=m[1]*x+m[3]*y+m[5],M=[m[0]*c+m[2]*n,m[1]*c+m[3]*n,m[2]*c-m[0]*n,m[3]*c-m[1]*n,X,Y];return [[POM,W,0,0,M,0]];},
};
})();
}
if(id==='panda'){
(()=>{
const SMALL=1, HEAD=1.1, BIG=HEAD/SMALL, O='#4d443e',D='#39312c',C='#f0e9de', V='#b288c4',VD='#6d3d93',VT='#d3b1dc', NECK=[452,426], m=225/1138*1.518/HEAD, px=(x,y)=>[745+(x-NECK[0])/m,1262+(y-NECK[1])/m];
const r=v=>Math.round(v*10)/10, RAD=Math.PI/180, F=['rgba(120,105,90,.16)','rgba(110,95,80,.26)','#a39a90'];
const ell=(x,y,a,b)=>`M${r(x-a)} ${r(y)}A${a} ${b} 0 1 0 ${r(x+a)} ${r(y)}A${a} ${b} 0 1 0 ${r(x-a)} ${r(y)}Z`;
const SHIRT={d:'M395 407L485 411Q499 412 501 426C503 452 511 480 511 508Q509 540 487 547C437 552 384 545 340 529Q322 521 326 502C330 480 344 458 355 441Z',
  arm:[376,434,39,42],neck:[461,404,34,39],low:'M300 480C380 495 450 504 540 498L540 600L300 600Z',nr:[463,490]}, SHOULDERS=[[376,432],[478,438]];
const five=(x,y)=>'M'+[[15,-31],[-12.5,-31],[-15.5,-3.5],[-10,-9.5],[-4,-12],[2,-12],[14.5,-12],[20.5,-2.5],[20.5,10],[20.5,25],[11,34],[-2,34],[-10.5,34],[-17,31],[-21,25]].map(p=>[r(x+p[0]*.77),r(y+p[1]*.74)]).reduce((s,p,i)=>s+(i===0?p.join(' '):i<3?'L'+p.join(' '):((i-3)%3===0?'C':' ')+p.join(' ')),'');
const STRIDE=.58, OFF=.29, UNIT=1.518/SMALL, pass=g=>(520+430*g)*UNIT*STRIDE*(1-.2*g);   // how far the track moves during one stride: the same speed for every animal
const EASY={from:44,turn:[[0,-12],[.04,-4],[.075,0],[.14,1],[.19,6],[.24,13],[.29,21],[.38,46],[.47,58],[.56,46],[.65,22],[.75,2],[.85,-12],[.94,-16]],air:[[.38,-66,598],[.47,-58,580],[.56,-22,586],[.65,20,600],[.75,52,610],[.85,64,622],[.94,53,638]]},
 FAST={from:60,turn:[[0,-12],[.04,-3],[.075,0],[.14,3],[.19,10],[.24,20],[.29,32],[.38,66],[.47,86],[.56,74],[.65,38],[.75,6],[.85,-14],[.94,-18]],air:[[.38,-104,580],[.47,-98,552],[.56,-46,558],[.65,26,584],[.75,82,596],[.85,102,610],[.94,86,632]]},
 SPRING=[[0,-4],[.1,4],[.22,10],[.34,9],[.46,2],[.58,-8],[.69,-17],[.79,-22],[.9,-16]];
const herm=(u,h,v0,m0,v1,m1)=>{const q=u*u;return v0*(1-3*q+2*q*u)+h*m0*(u-2*q+q*u)+v1*(3*q-2*q*u)+h*m1*(q*u-q);};
const loop=(K,c,t0)=>{const n=K.length,t=((t0%1)+1)%1;let i=n-1;while(i>0&&K[i][0]>t)i--;const at=j=>{const q=Math.floor(j/n),k=K[j-q*n];return [k[0]+q,k[c]];},[a,b,d,e]=[-1,0,1,2].map(j=>at(i+j)),h=d[0]-b[0];return herm((t-b[0])/h,h,b[1],(d[1]-a[1])/(d[0]-a[0]),d[1],(e[1]-b[1])/(e[0]-b[0]));};
const way=(K,t,m0,m1)=>{const n=K.length-1;let i=n-1;while(i>0&&K[i][0]>t)i--;const m=j=>j===0?m0:j===n?m1:(K[j+1][1]-K[j-1][1])/(K[j+1][0]-K[j-1][0]),h=K[i+1][0]-K[i][0];return herm((t-K[i][0])/h,h,K[i][1],m(i),K[i+1][1],m(i+1));};
const HIPS=[407,516,81,38], cos=(t,lag=0)=>Math.cos((t-lag)*2*Math.PI), LOW=14;
const SOLE=[[97,45],[96,54],[92,61],[82,64],[-27,64],[-38,61],[-43,50],[-43,38]], under=deg=>{const c=Math.cos(deg*RAD),n=Math.sin(deg*RAD);return Math.max(...SOLE.map(([x,y])=>x*n+y*c));},
 rolled=deg=>{let s=0;for(let i=0;i<16;i++)s+=under(deg*(i+.5)/16);return s*deg*RAD/16;};
const foot=(t0,g,k)=>{const mix=(a,b)=>a+(b-a)*g,t=((t0%1)+1)%1,turn=q=>mix(loop(EASY.turn,1,q),loop(FAST.turn,1,q)),
  on=q=>{const d=turn(q);return [mix(EASY.from,FAST.from)-pass(g)*q+k*rolled(d),652+(64-under(d))*k];};
 if(t<=OFF)return [...on(t),turn(t)];
 const e=.004,a=on(OFF),b=on(OFF-e),c=on(0),d=on(e),K=i=>[[OFF,a[i]],...EASY.air.map((p,j)=>[p[0],mix(p[i+1],FAST.air[j][i+1])]),[1,c[i]]];
 return [way(K(0),t,(a[0]-b[0])/e,(d[0]-c[0])/e),Math.min(way(K(1),t,(a[1]-b[1])/e,170),652+(64-under(turn(t)))*k),turn(t)];};
const run=(t,g=0)=>{const mix=(a,b)=>a+(b-a)*g,n=foot(t,g,1.02),f=foot(t+.5,g,.98),
  spring=loop(SPRING,1,(t*2)%1)*mix(1,1.12), y=LOW+spring+3*g, roll=cos(t,.12), beat=cos(2*t,.36), hip=2.4*roll;
 return {x:1.6*cos(2*t,.05),y,lean:2+4*g+8*g*g+1.5*roll+.8*cos(2*t,.28),nod:.4+1.6*g+1.1*cos(2*t,.42),sits:-.24*spring,
  hips:[[408,536+y-hip],[424,536+y+hip]],near:[408+n[0],n[1],n[2],1],far:[424+f[0],f[1],f[2],1],
  shoulders:SHOULDERS,
  arms:{near:[mix(-40,-42)+mix(23,36)*cos(t,.5),mix(36,50)+mix(21,30)*cos(t,.55)+5*beat],far:[mix(9,14)+mix(18,32)*cos(t),mix(60,78)+mix(18,24)*cos(t,.05)+5*beat]},
  wag:4*cos(2*t,.56)+3*cos(t,.2),belly:3.4*cos(2*t,.34),ring:[HIPS,HIPS],to:.6,shoe:[[1.02,1.02],[.98,.98]],grip:1,strip:[380,508],stripx:-5};};
const STAND={x:-4,y:2,lean:-2,nod:0,sits:0,hips:[[386,538],[444,530]],near:[376,650,0,.12],far:[456,641,0,.12],shoulders:SHOULDERS,arms:{near:[-23,-9],far:[33,16]},wag:0,belly:0,
 ring:[[372,515,44,37],[424,518,80,38]],to:.5,shoe:[[.95,1.02],[.9,.95]],grip:.86,strip:[352,508],stripx:-8};
const blend=(a,b,q)=>typeof a==='number'?a+(b-a)*q:Array.isArray(a)?a.map((v,i)=>blend(v,b[i],q)):Object.fromEntries(Object.keys(a).map(k=>[k,blend(a[k],b[k],q)]));
const PART={near:'legs',far:'legs',ring:'legs',to:'legs',shoe:'legs',strip:'legs',stripx:'legs',arms:'arms',grip:'arms'};
const gait=(t,g=0,still=0)=>{if(!still)return run(t,g);if(still.bones)return still.bones;   // a finished pose (penny_posen.js)
 const c=typeof still==='number'?{legs:still,body:still,arms:still}:still,R=run(t,g),w={};for(const k in R)w[k]=blend(R[k],STAND[k],c[PART[k]||'body']);
 w.hips=blend(R.hips,STAND.hips,c.legs).map(([x,y])=>[x,y+(c.dip||0)]);w.y+=c.dip||0;w.lean+=c.lean||0;w.nod+=c.nod||0;if(c.reach)w.far=[w.far[0]+c.reach,...w.far.slice(1)];return w;};
const soft01=(u,a,b)=>{const x=Math.min(1,Math.max(0,(u-a)/(b-a)));return x*x*(3-2*x);}, hill=(u,a,b)=>u<=a||u>=b?0:Math.pow(Math.sin((u-a)/(b-a)*Math.PI),2);
const CHANGE={
 start:{time:.46,n:20,on:0,at:u=>({t:.145+.255*Math.pow(u,2.5),g:.5*soft01(u,.1,1),still:{legs:1-soft01(u,.1,.78),body:1-soft01(u,0,.85),arms:1-soft01(u,.06,.96),dip:9*hill(u,0,.62),lean:3.5*hill(u,.05,.95)}})},
 stop:{time:.62,n:26,on:1,at:u=>({t:.36+.28*(1-Math.pow(1-u,2.75)),g:0,still:{legs:soft01(u,.16,.76),body:soft01(u,.05,.85),arms:soft01(u,.08,.95),dip:11*hill(u,.18,.95),lean:-4*hill(u,.06,.88),reach:30*soft01(u,0,.2)*(1-soft01(u,.2,.7))}})}
};
const touch=(a,deg,[sx,sy],i)=>{const c=Math.cos(deg*RAD),n=Math.sin(deg*RAD),P=SOLE.map(([x,y],j)=>[a[0]+x*sx*c-y*sy*n,a[1]+x*sx*n+y*sy*c,j]);return i!=null?P[i]:P.reduce((b,p)=>p[1]>b[1]+1e-9?p:b);};
const covered=(kind,u,N=400)=>{const C=CHANGE[kind],f=(v,i)=>{const q=C.at(v),w=gait(q.t,q.g,q.still),p=C.on?w.far:w.near;return {p:touch(p,p[2],w.shoe[C.on],i),t:q.t,g:q.g};};let x=0,a=f(0);for(let i=1;i<=Math.round(u*N);i++){const b=f(i/N);x+=a.p[1]>711?a.p[0]-f(i/N,a.p[2]).p[0]:pass(b.g)*(b.t-a.t);a=b;}return x;};
const ARM=[45,43], LEGS=57, SITS=[452,396];
const seat=w=>{const a=w.lean*RAD,c=Math.cos(a),n=Math.sin(a),[X,Y]=SITS;return [(c*X-n*Y+w.x+410-410*c+530*n-379.5)/UNIT,(n*X+c*Y+w.y+530-530*c-410*n+w.sits-713.5)/UNIT,w.nod];};
const soft=(d,b)=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,a,c)=>{const x=+a,y=+c,q=Math.min(1,Math.max(0,(y-430)/80));return r(x+(x>440?q*b*.45:0))+' '+r(y+q*b);});
TIER=window.TIER={px,signs:{staunt:[142,-200],denkt:[143,-202],jubelt:[71,-122]},gait,change:CHANGE,still:STAND,shirt0:SHIRT,sole:SOLE,touch,covered,hips:HIPS,pass,off:OFF,fr:20,stride:STRIDE,smooth:2,id:'panda',name:'Penny',neck:NECK,fine:72,paper:9,plain:30,
 body:SMALL,glove:.98,curl:'M66 -10C56 -3 45 -7 43 -18',
 arm:ARM,armw:[[57,48],[53,46]],shoulders:SHOULDERS,strip:[380,508],stripto:300,numlean:.55,leg:LEGS,give:.4,sits:SITS,
 room:{w:500,h:376,x:228,y:334},
 col:{O,D,C,W:'#fdf8f0',B:VD,N:'#58307a',Y:V,R:'#ad80c0',K:'#2f2723',RF:'#9669aa',NF:'#58307a',BD:'#e9e0d2',CAP:'#ddd0bd',SOLE:'#d9ccb8',STR:VT}, fold:F,
 points:{size:BIG,neck:[745,1262],eye:px(511,314),lens:436,far:px(588,308),ear:px(365,300),hat:[px(315,291),px(580,259)]},
 shirt:({num,now})=>{const S=now?{...SHIRT,d:soft(SHIRT.d,now.belly),low:soft(SHIRT.low,now.belly*.7)}:SHIRT,[ax,ay,aw,ah]=S.arm,[nx,ny,nw,nh]=S.neck,q=6.5,b=now&&now.hands!=null?r(Math.max(0,now.lean-12)*.42):0;   // b: bent far forward, the neck goes up to the head instead of sticking out under the chin
  return [[`M${nx-21} ${ny-40}L${nx+21-b} ${ny-40}C${nx+23-b*.7} ${ny-22} ${nx+27} ${ny-8} ${nx+27} ${ny+6}L${nx+27} ${ny+20}L${nx-27} ${ny+20}L${nx-27} ${ny+6}C${nx-27} ${ny-8} ${nx-23} ${ny-22} ${nx-21} ${ny-40}Z`,D],[S.d,V],[S.low,VD,S.d],[ell(ax,ay,aw,ah),VD,S.d],[ell(ax,ay,aw-q,ah-q),D,S.d],
  [ell(nx,ny,nw,nh),VT,S.d],[ell(nx,ny,nw-q,nh-q),D,'M300 340L600 340L600 600L300 600Z'],[five(...S.nr),'#fffaf4',S.d,12.4,num]];},
 at:{stand:seat(STAND)},
 pose:{stand:{rim:[3,8],rig:[0,0],back:1}},
 face:{stand:'froh'},
 tail:(m,wag=0)=>{const [x,y]=[316,530],a=wag*RAD,c=Math.cos(a),n=Math.sin(a),X=350+c*(x-350)-n*(y-515),Y=515+n*(x-350)+c*(y-515);return [[ell(X,Y,29,28.5),'#2c2521',0,0,m,20]];}
};
})();
}
if(id==='cat'){
(()=>{
const SMALL=1, HEAD=1.08, BIG=HEAD/SMALL, O='#96a9b5',D='#667a87',C='#eee9e1', V='#e78730',VD='#b4532a',VT='#f3a65c', NECK=[453,426], m=225/1138*1.518/HEAD, px=(x,y)=>[745+(x-NECK[0])/m,1262+(y-NECK[1])/m];
const r=v=>Math.round(v*10)/10, RAD=Math.PI/180, F=['rgba(120,110,100,.16)','rgba(105,96,88,.28)','#8f877d'], FUR='rgba(52,74,90,.6)';
const ell=(x,y,a,b)=>`M${r(x-a)} ${r(y)}A${a} ${b} 0 1 0 ${r(x+a)} ${r(y)}A${a} ${b} 0 1 0 ${r(x-a)} ${r(y)}Z`;
const herm=(u,h,v0,m0,v1,m1)=>{const q=u*u;return v0*(1-3*q+2*q*u)+h*m0*(u-2*q+q*u)+v1*(3*q-2*q*u)+h*m1*(q*u-q);};
const loop=(K,c,t0)=>{const n=K.length,t=((t0%1)+1)%1;let i=n-1;while(i>0&&K[i][0]>t)i--;const at=j=>{const q=Math.floor(j/n),k=K[j-q*n];return [k[0]+q,k[c]];},[a,b,d,e]=[-1,0,1,2].map(j=>at(i+j)),h=d[0]-b[0];return herm((t-b[0])/h,h,b[1],(d[1]-a[1])/(d[0]-a[0]),d[1],(e[1]-b[1])/(e[0]-b[0]));};
const way=(K,t,m0,m1)=>{const n=K.length-1;let i=n-1;while(i>0&&K[i][0]>t)i--;const m=j=>j===0?m0:j===n?m1:(K[j+1][1]-K[j-1][1])/(K[j+1][0]-K[j-1][0]),h=K[i+1][0]-K[i][0];return herm((t-K[i][0])/h,h,K[i][1],m(i),K[i+1][1],m(i+1));};
const blob=(parts,k=16,st=3)=>{const Q=parts.map(p=>{if(p.length===6){const [x,y,a,X,Y,b]=p,dx=X-x,dy=Y-y,l=dx*dx+dy*dy||1;return (u,v)=>{const t=Math.min(1,Math.max(0,((u-x)*dx+(v-y)*dy)/l));return Math.hypot(u-x-t*dx,v-y-t*dy)-a-(b-a)*t;};}
  const [x,y,a,b,g]=p,c=Math.cos(g*RAD),n=Math.sin(g*RAD);return (u,v)=>{const X=(c*(u-x)+n*(v-y)),Y=(-n*(u-x)+c*(v-y)),q=Math.hypot(X/a,Y/b),w=Math.hypot(X/a/a,Y/b/b)||1e-6;return q*(q-1)/w;};});
 const f=(u,v)=>{let d=1e9;for(const q of Q){const e=q(u,v),h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k/4;}return d;};
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of parts)for(const [x,y,a] of p.length===6?[p.slice(0,3),p.slice(3)]:[[p[0],p[1],Math.max(p[2],p[3])]]){x0=Math.min(x0,x-a);y0=Math.min(y0,y-a);x1=Math.max(x1,x+a);y1=Math.max(y1,y+a);}
 x0-=k;y0-=k;const W=Math.ceil((x1+k-x0)/st)+1,H=Math.ceil((y1+k-y0)/st)+1,G=new Float64Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++)G[j*W+i]=f(x0+i*st,y0+j*st);
 const next=new Map(),P=new Map(),cut=(i,j,e)=>{const K=e?`v${i},${j}`:`h${i},${j}`;if(!P.has(K)){const a=G[j*W+i],b=e?G[(j+1)*W+i]:G[j*W+i+1],t=a/(a-b);P.set(K,[x0+(i+(e?0:t))*st,y0+(j+(e?t:0))*st]);}return K;};
 for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){const a=G[j*W+i]<0,b=G[j*W+i+1]<0,c=G[(j+1)*W+i+1]<0,d=G[(j+1)*W+i]<0,E=[];if(a===b&&b===c&&c===d)continue;
  const T=()=>cut(i,j,0),R=()=>cut(i+1,j,1),B=()=>cut(i,j+1,0),L=()=>cut(i,j,1),n=a*8+b*4+c*2+d*1;
  ({1:()=>E.push([B,L]),2:()=>E.push([R,B]),3:()=>E.push([R,L]),4:()=>E.push([T,R]),5:()=>E.push([T,R],[B,L]),6:()=>E.push([T,B]),7:()=>E.push([T,L]),8:()=>E.push([L,T]),9:()=>E.push([B,T]),10:()=>E.push([L,T],[R,B]),11:()=>E.push([R,T]),12:()=>E.push([L,R]),13:()=>E.push([B,R]),14:()=>E.push([L,B])})[n]();
  for(const [p,q] of E)next.set(p(),q());}
 let best=[];const seen=new Set();for(const s of next.keys()){if(seen.has(s))continue;const l=[];let c=s;while(c&&!seen.has(c)){seen.add(c);l.push(P.get(c));c=next.get(c);}if(l.length>best.length)best=l;}
 const S=best.filter((_,i)=>i%2===0),M=S.map((p,i)=>{const q=S[(i+1)%S.length];return [(p[0]+q[0])/2,(p[1]+q[1])/2];});
 return 'M'+M[M.length-1].map(r).join(' ')+S.map((p,i)=>'Q'+p.map(r).join(' ')+' '+M[i].map(r).join(' ')).join('')+'Z';};
const SHIRT={d:'M395 408L486 412.6Q500 413.6 502 427C505 456 503 490 495 524Q490 543 471 545C424 546 376 534 340 516Q323 506 328 490C333 472 346 455 356 440Z',arm:[376,434,38,41],neck:[461,404,34,38],
  band:'M290 466C360 486 440 498 530 499L530 527C440 526 360 512 290 492Z',nr:[459,494],
  L:{d:'M388 388L470 384Q488 384 492 400C500 430 498 468 492 500Q489 519 470 521C432 526 392 525 362 519Q345 515 345 498C345 470 349 440 356 420Z',arm:[420,430,38,37],neck:[402,400,26,20],band:'M455 560C457 500 457 440 455 350L540 350C540 440 540 500 540 560Z',nr:[449,496]},
  G:{d:'M392 388L468 390Q486 392 490 408C494 426 494 446 490 466Q487 484 468 489C428 501 384 514 352 526Q334 530 330 512C326 478 334 444 350 418Z',arm:[420,430,38,37],neck:[402,402,26,20],band:'M455 560C457 500 457 440 455 350L540 350C540 440 540 500 540 560Z',nr:[449,482]}}, SHOULDERS=[[376,432],[478,438]];
const between=(a,b,q)=>{const B=b.match(/-?[\d.]+/g);let i=0;return a.replace(/-?[\d.]+/g,v=>r(+v+(B[i++]-v)*q));}, mixed=(a,b,q)=>a.map((v,i)=>v+(b[i]-v)*q);
const shirtNow=s=>{const q=s&&s.four||0;if(!q)return SHIRT;const h=Math.min(1,Math.max(0,(s.arch||0)/36)),o={};for(const k of ['d','band'])o[k]=between(SHIRT[k],between(SHIRT.L[k],SHIRT.G[k],h),q);for(const k of ['arm','neck','nr'])o[k]=mixed(SHIRT[k],mixed(SHIRT.L[k],SHIRT.G[k],h),q);return o;};
const digit=(x,y)=>{const p=(a,b)=>r(x+a*.8)+' '+r(y+b*.78);return `M${p(7,-34)}L${p(-20,10)}L${p(23,10)}M${p(7,-34)}L${p(7,34)}`;};
const TAIL={len:262,root:[362,520],stand:[-104,-84,-44,-8,6,-18,-70,-112,-138],run:[-104,-84,-50,-20,-4,-8,-34,-68,-94],fast:[-104,-92,-70,-46,-30,-30,-48,-74,-94]};
const tailLine=A=>{const n=A.length-1,N=40,at=s=>{const u=Math.min(n-1e-6,Math.max(0,s*n)),i=u|0,f=u-i,p=j=>A[Math.min(n,Math.max(0,j))],m0=(p(i+1)-p(i-1))/2,m1=(p(i+2)-p(i))/2;return herm(f,1,p(i),m0,p(i+1),m1);};
 const L=[[0,0]],T=[at(0)];for(let i=1;i<=N;i++){const a=at((i-.5)/N)*RAD,q=L[i-1];L.push([q[0]+Math.sin(a)*TAIL.len/N,q[1]-Math.cos(a)*TAIL.len/N]);T.push(at(i/N));}return {L,T,N};};
const tail=(M,A,s0)=>{const {L,T,N}=tailLine(A),half=s=>23.5+3*Math.sin(Math.PI*Math.min(1,s*1.05)),[X,Y]=s0&&s0.root||TAIL.root,on=(x,y)=>[M[0]*(X+x)+M[2]*(Y+y)+M[4],M[1]*(X+x)+M[3]*(Y+y)+M[5]],side=(i,q)=>{const a=T[i]*RAD,w=half(i/N)*q;return on(L[i][0]+Math.cos(a)*w,L[i][1]+Math.sin(a)*w);};
 const a=T[N]*RAD,w=half(1),round=q=>Array.from({length:11},(_,j)=>{const g=a+Math.PI/2-(j+1)/12*Math.PI;return on(L[N][0]+Math.sin(g)*w*q,L[N][1]-Math.cos(g)*w*q);}),cap=round(1),R=[],B=[];for(let i=0;i<=N;i++){R.push(side(i,1));B.unshift(side(i,-1));}
 const d='M'+[...R,...cap,...B].map(p=>p.map(r).join(' ')).join('L')+'Z', ring=(a,b)=>{const i=Math.round(a*N),j=Math.round(b*N),c=[];for(let k=i;k<=j;k++)c.push(side(k,1.2));if(b===1)c.push(...round(1.2));for(let k=j;k>=i;k--)c.push(side(k,-1.2));return 'M'+c.map(p=>p.map(r).join(' ')).join('L')+'Z';};
 return [[d,'#8a9daa',0,0,0,90],...[[.28,.37],[.49,.585],[.7,.8]].map(([a,b])=>[ring(a,b),FUR,d,-1]),[ring(.82,1),'rgba(240,244,246,.24)',d,-1]];};
const PAW='M-9 -23.5C4 -29 19 -32 33 -30.4C51 -28 63 -15 63 1C63 17.6 51 30 33 31.4C18 32.6 4 30 -9 24.5C-13 9 -13 -9 -9 -23.5Z', TOES=['M61.6 -9.4C54 -12 46 -11.4 40 -7.4','M61 11C53.4 9.6 46 11 40.6 15'];
const FOOT='M-27 -13C-15 -19 9 -20 22 -14C35 -10.6 48 -5 58 3.6C69.6 13.4 76 25 75 36.4C74 47.6 67 53 56 53L-17 53C-31 53 -38.6 46 -37.6 33.6C-36.4 17 -33 0 -27 -13Z', FTOES=['M52.6 20C59.6 28 62.4 39 60 51.6','M33 25C39.6 32.6 42.4 42 40.6 52.4'];
const SOLE=[[75,36.4],[73,45],[66,51],[56,53],[-17,53],[-29,49.6],[-36,42],[-37.6,33.6]], fold=(d,m,c)=>[[d,F[0],c,10,m],[d,F[1],c,6,m],[d,F[2],c,2.7,m]];
const paw=(m,near)=>[[PAW,near?C:'#ded6cb',0,0,m,0],...TOES.flatMap(d=>fold(d,m,PAW))], foot3=(m,c)=>[[FOOT,c,0,0,m,0],...FTOES.flatMap(d=>fold(d,m,FOOT))], mat=(x,y,deg,k)=>{const c=Math.cos(deg*RAD)*k,n=Math.sin(deg*RAD)*k;return [c,n,-n,c,x,y];};
const legs=({near:N,far:Z,on,s})=>{const l=(q,a,b,c)=>[[...q.h,a,...q.k,b],[...q.k,b,...q.a,c]],[[a],[b]]=s.shoe,hip=on(...s.hip.slice(0,2));
 return {far:s.solo?[]:[[blob(l(Z,34,28,22.5),14),D,0,0,0,0],...foot3(mat(...Z.a,Z.sh,b),'#d9d0c4')],near:[...((d,q)=>q?[[d,O,0,0,0,0],...s.bars.map((p,i)=>{const [x,y]=on(...p),g=(s.lean-s.arch-p[2]*.7)*RAD,[c,n]=[Math.cos(g),Math.sin(g)],[l,b]=[[46,9],[54,10.5],[46,9]][i],P=(u,v)=>r(x+c*u-n*v)+' '+r(y+n*u+c*v);return [`M${P(-14,-b)}C${P(l*.4,-b)} ${P(l*.8,-b*.5)} ${P(l,0)}C${P(l*.8,b*.5)} ${P(l*.4,b)} ${P(-14,b)}Z`,`rgba(52,74,90,${r(q*8)/10})`,d,-1];})]:[[d,O,0,0,0,0]])(blob([[...hip,s.hip[2],s.hip[3],s.lean],...(s.four?[[...on(...s.trunk[0]),s.trunk[2],...on(...s.trunk[1]),s.trunk[3]]]:[]),...l(N,37+7*(s.four||0),29.5,23.5)],20+12*(s.four||0)),s.bars?s.four:0),...foot3(mat(...N.a,N.sh,a),C)]};};
const STRIDE=.54, OFF=.22, UNIT=1.518/SMALL, pass=g=>(520+430*g)*UNIT*STRIDE*(1-.2*g), GR=717;   // how far the track moves during one stride: the same speed for every animal
const EASY={from:42,turn:[[0,8],[.03,3],[.06,0],[.1,1],[.14,8],[.18,20],[.22,34],[.3,58],[.4,68],[.5,58],[.6,36],[.7,16],[.8,4],[.9,6]],air:[[.3,-84,602],[.39,-90,576],[.48,-58,566],[.57,-4,580],[.66,46,596],[.75,78,611],[.84,82,629],[.93,62,651]]},
 FAST={from:50,turn:[[0,6],[.03,2],[.06,0],[.1,3],[.14,14],[.18,30],[.22,46],[.3,78],[.4,94],[.5,80],[.6,48],[.7,16],[.8,-4],[.9,0]],air:[[.3,-116,590],[.39,-122,553],[.48,-76,543],[.57,-2,562],[.66,64,577],[.75,103,590],[.84,107,611],[.93,79,643]]},
 SPRING=[[0,3],[.1,10],[.22,13],[.4,5],[.56,-9],[.74,-17],[.89,-9]];
const HIP=[404,513,64,33], cos=(t,lag=0)=>Math.cos((t-lag)*2*Math.PI), LOW=15, pace=g=>Math.min(1,2*g);
const under=deg=>{const c=Math.cos(deg*RAD),n=Math.sin(deg*RAD);return Math.max(...SOLE.map(([x,y])=>x*n+y*c));}, rolled=deg=>{let s=0;for(let i=0;i<16;i++)s+=under(deg*(i+.5)/16);return s*deg*RAD/16;};
const foot=(t0,g,k)=>{const q0=pace(g),mix=(a,b)=>a+(b-a)*q0,t=((t0%1)+1)%1,turn=q=>mix(loop(EASY.turn,1,q),loop(FAST.turn,1,q)),
  on=q=>{const d=turn(q);return [mix(EASY.from,FAST.from)-pass(g)*q+k*(rolled(d)-rolled(turn(0))),GR-under(d)*k];};
 if(t<=OFF)return [...on(t),turn(t)];
 const e=.004,a=on(OFF),b=on(OFF-e),c=on(0),d=on(e),K=i=>[[OFF,a[i]],...EASY.air.map((p,j)=>[p[0],mix(p[i+1],FAST.air[j][i+1])]),[1,c[i]]];
 return [way(K(0),t,(a[0]-b[0])/e,(d[0]-c[0])/e),Math.min(way(K(1),t,(a[1]-b[1])/e,120),GR-under(turn(t))*k),turn(t)];};
const run=(t,g=0)=>{const q=pace(g),mix=(a,b)=>a+(b-a)*q,n=foot(t,g,.97),f=foot(t+.5,g,.93),spring=loop(SPRING,1,(t*2)%1)*mix(.7,1), y=LOW+spring+2*q, roll=cos(t,.1), hip=2*roll;
 return {x:1.5*cos(2*t,.05),y,lean:mix(6,17)+1.6*roll+1.2*cos(2*t,.2),nod:mix(-2,0)+.8*cos(2*t,.42),sits:-.12*spring,hips:[[406,536+y-hip],[426,536+y+hip]],near:[406+n[0],n[1],n[2],1],far:[426+f[0],f[1],f[2],1],shoulders:SHOULDERS,
  arms:{near:[mix(-20,-24)+mix(36,54)*cos(t,.5),mix(52,58)+mix(34,46)*cos(t,.54)],far:[mix(10,9)+mix(32,44)*cos(t),mix(72,78)+mix(26,30)*cos(t,.04)]},twist:[8+8*cos(t,.6),6+8*cos(t,.1)],
  wag:TAIL.run.map((a,i)=>mix(a,TAIL.fast[i])+(4+11*i/8)*Math.sin(2*Math.PI*(t-.1-.045*i))+(1+3*i/8)*Math.sin(4*Math.PI*(t-.05-.03*i))),belly:0,hip:HIP,shoe:[[.97,.97],[.93,.93]],grip:.94};};
const G4={time:.5,g:1,mid:430}, FAR4=.06, PSOLE=[[63,1],[60,14],[52,24],[42,29],[33,31.4],[10,29],[-9,24.5]], pass4=(520+430*G4.g)*UNIT*G4.time, turned4=(sole,k)=>{const under=d=>{const c=Math.cos(d*RAD),n=Math.sin(d*RAD);return Math.max(...sole.map(([x,y])=>x*n+y*c))*k;};return {under,rolled:d=>{let s=0;for(let i=0;i<16;i++)s+=under(d*(i+.5)/16);return s*d*RAD/16;}};};
const path4=({off,from,turn,air,sole,k},t0)=>{const {under,rolled}=turned4(sole,k),t=((t0%1)+1)%1,T=q=>loop(turn,1,q),on=q=>{const d=T(q);return [from-pass4*q+rolled(d)-rolled(T(0)),GR-under(d)];};
 if(t<=off)return [...on(t),T(t)];
 const e=.004,a=on(off),b=on(off-e),c=on(0),d=on(e),K=i=>[[off,a[i]],...air.map(p=>[p[0],p[i+1]]),[1,c[i]]];
 return [way(K(0),t,(a[0]-b[0])/e,(d[0]-c[0])/e),Math.min(way(K(1),t,(a[1]-b[1])/e,90),GR-under(T(t))),T(t)];};
const HAND4={off:.13,from:50,sole:PSOLE,k:1,turn:[[0,16],[.03,4],[.055,0],[.08,7],[.105,22],[.13,40],[.2,88],[.31,124],[.44,116],[.57,70],[.7,34],[.82,26],[.93,24]],air:[[.2,-62,640],[.31,-46,622],[.44,-8,618],[.57,42,616],[.7,86,610],[.82,102,612],[.92,86,642]]},
 HIND4={off:.24,from:78,sole:SOLE,k:.95,turn:[[0,-4],[.04,0],[.1,1],[.15,12],[.2,34],[.24,58],[.31,104],[.4,138],[.5,134],[.62,86],[.74,34],[.85,6],[.94,-6]],air:[[.31,-112,632],[.4,-128,620],[.5,-114,617],[.62,-54,625],[.74,18,636],[.85,70,642],[.94,88,652]]},
 LEAN4=[[0,85],[.1,89],[.22,88],[.36,82],[.5,75],[.63,72],[.76,77],[.9,82]], RISE4=[[0,584],[.1,588],[.22,568],[.35,546],[.5,560],[.62,570],[.76,554],[.9,560]], ARCH4=[[0,0],[.1,5],[.22,12],[.36,18],[.5,13],[.62,3],[.76,-5],[.9,-5]], PUSH4=[[0,4],[.25,-4],[.5,-6],[.75,6]],
 LONG4=[[0,72],[.12,66],[.24,58],[.38,54],[.52,58],[.64,68],[.78,78],[.9,78]];   // LONG4: how far the hindquarters are from the shirt
const heelAt=t=>{const q=((t+.5)%1+1)%1-.5;return -13*(1-soft01(Math.abs(q-.06),.07,.17));};
const reach=([sx,sy],[ex,ey],[a,b],side=-1)=>{const dx=ex-sx,dy=ey-sy,d=Math.hypot(dx,dy),k=Math.min(1.22,Math.max(1,(d+1.5)/(a+b))),A=a*k,B=b*k,D=Math.min(d,A+B-.01),base=Math.atan2(dx,dy)/RAD,p=Math.acos(Math.min(1,Math.max(-1,(A*A+D*D-B*B)/(2*A*D))))/RAD,q=Math.acos(Math.min(1,Math.max(-1,(B*B+D*D-A*A)/(2*B*D))))/RAD;return {deg:[base+side*p,base-side*q],k};};
const ARM=[45,43], LEGS=57, SITS=[456,396], CORE=[420,470];
const onBody=w=>{const a=w.lean*RAD,c=Math.cos(a),n=Math.sin(a),ex=w.x+410-410*c+530*n,ey=w.y+530-530*c-410*n;return {on:(X,Y)=>[c*X-n*Y+ex,n*X+c*Y+ey],off:(x,y)=>[c*(x-ex)+n*(y-ey),-n*(x-ex)+c*(y-ey)]};};
const behind=(arch,long)=>{const a=arch*RAD,p=(u,v)=>[422+u*Math.cos(a)+v*Math.sin(a),500-u*Math.sin(a)+v*Math.cos(a)];const up=Math.max(0,arch),R=66+.8*up;return {rump:p(-3-1.6*up,long),joint:p(14-.5*up,long+10),root:p(-34-1.2*up,long+32+.3*up),chest:[422,452],R,bars:[-48,-20,12].map(d=>{const b=d*RAD,q=R*1.04;return [...p(-3-1.6*up-q*Math.cos(b),long+q*Math.sin(b)),d];})};};
const four=(t,g=1)=>{const lean=loop(LEAN4,1,t),arch=loop(ARCH4,1,t),cx=G4.mid+loop(PUSH4,1,t),cy=loop(RISE4,1,t),w={lean,x:0,y:0};{const [x,y]=onBody(w).on(...CORE);w.x=cx-x;w.y=cy-y;}
 const B=onBody(w),H=behind(arch,loop(LONG4,1,t)),near=path4({...HAND4},t-FAR4),far=path4({...HAND4,k:.94,from:58,air:HAND4.air.map(([q,x,y])=>[q,x+14*soft01(q,.4,.7),y-10*soft01(q,.4,.7)*(1-soft01(q,.82,1))])},t),hn=path4({...HIND4},t-.5),hf=path4({...HIND4,k:.92},t-.44),home=[466,498,326,334],sn=[420,430],sf=[440,408],heel=[heelAt(t-FAR4),heelAt(t)],hand=(p,h,l)=>[h+p[0]-l*Math.cos(p[2]*RAD),p[1]-l*Math.sin(p[2]*RAD)],an=reach(B.on(...sn),hand(near,home[0]-6,heel[0]),ARM),af=reach(B.on(...sf),hand(far,home[1]-6,heel[1]),ARM),j=B.on(...H.joint);
 const calm=.45*(cy-576)+.3*(loop(LEAN4,1,t-.03)-80),head=[cx+128,531+calm];
 return {...w,nod:-1+.10*(lean-80),sits:0,seat:B.off(...head),hips:[j,[j[0]+8,j[1]+2]],near:[home[2]+hn[0],hn[1],hn[2],1],far:[home[3]+hf[0],hf[1],hf[2],1],shoulders:[sn,sf],arms:{near:an.deg,far:af.deg},long:[an.k,af.k],
  twist:[near[2]-(90-an.deg[1]),far[2]-(90-af.deg[1])],wag:[-88,-76,-62,-54,-57,-68,-86,-99,-107].map((a,i)=>a-lean+(4+15*i/8)*Math.sin(2*Math.PI*(t-.02-.05*i))+4*(1-i/8)),belly:0,lg:loop(LONG4,1,t),hip:[...H.rump,H.R,H.R-2],heel,trunk:[H.chest,H.rump,56,H.R-3],root:H.root,bars:H.bars,shoe:[[.95,.95],[.92,.92]],grip:.94,four:1,arch};};
const STAND={x:-6,y:17,lean:-5,nod:-4,sits:5,hips:[[392,554],[434,550]],near:[382,GR-53*.95,0,.05],far:[470,GR-5-under(32)*.9,32,1],shoulders:SHOULDERS,arms:{near:[-22,-3],far:[22,32]},twist:[4,4],wag:TAIL.stand,belly:0,hip:[394,515,56,33],shoe:[[.95,.95],[.9,.9]],grip:.86};
const blend=(a,b,q)=>typeof a==='number'?a+(b-a)*q:Array.isArray(a)?a.map((v,i)=>blend(v,b[i],q)):Object.fromEntries(Object.keys(a).map(k=>[k,blend(a[k],b[k],q)]));
const PART={near:'legs',far:'legs',hip:'legs',shoe:'legs',arms:'arms',grip:'arms',twist:'arms',wag:'tail'};
const gait=(t,g=0,still=0)=>{if(!still)return run(t,g);if(still.bones)return still.bones;
 const c=typeof still==='number'?{legs:still,body:still,arms:still,tail:still}:{tail:still.body,...still},R=run(t,g),w={};for(const k in R)w[k]=blend(R[k],STAND[k],c[PART[k]||'body']);
 w.hips=blend(R.hips,STAND.hips,c.legs).map(([x,y])=>[x,y+(c.dip||0)]);w.y+=c.dip||0;w.lean+=c.lean||0;w.nod+=c.nod||0;if(c.reach)w.far=[w.far[0]+c.reach,...w.far.slice(1)];w.near=[w.near[0],Math.min(w.near[1],GR-under(w.near[2])*w.shoe[0][1]),...w.near.slice(2)];w.far=[w.far[0],Math.min(w.far[1],GR-under(w.far[2])*w.shoe[1][1]),...w.far.slice(2)];return w;};
const soft01=(u,a,b)=>{const x=Math.min(1,Math.max(0,(u-a)/(b-a)));return x*x*(3-2*x);}, hill=(u,a,b)=>u<=a||u>=b?0:Math.pow(Math.sin((u-a)/(b-a)*Math.PI),2);
const CHANGE={
 start:{time:.5,n:22,on:0,edge:560,at:u=>({t:.13+.27*Math.pow(u,2.4),g:.5*soft01(u,.1,1),still:{legs:1-soft01(u,.1,.78),body:1-soft01(u,0,.88),arms:1-soft01(u,.06,.96),tail:1-soft01(u,.05,1),dip:13*hill(u,0,.66),lean:5*hill(u,.05,.95)}})},
 stop:{time:.76,n:32,on:0,edge:430,at:u=>({t:.9+.236*(1-Math.pow(1-u,4)),g:0,still:{legs:soft01(u,.2,.86),body:soft01(u,.05,.92),arms:soft01(u,.08,.96),tail:soft01(u,.1,1),dip:9*hill(u,.1,.84),lean:-3*hill(u,.06,.9)}})}
};
const RUNG=.5, RUNT=STRIDE*(1-.2*RUNG), late=(v,m=.27)=>m*(1-Math.exp(-v/m));   // late: time before the landing; near the end it runs like the real stride, before that she hangs in the air
const between4=(R,G,c)=>{const w={},A=onBody(R),B=onBody(G);R={...R,seat:SITS,four:0,arch:0,hip:HIP,trunk:[[412,455],[404,508],18,28],root:TAIL.root,bars:G.bars,long:[1,1],heel:[0,0]};
 for(const k of ['x','y','lean','nod','sits','shoulders','hip','trunk','root','bars','arch','four','belly'])w[k]=blend(R[k],G[k],c.body);
 const W=onBody(w),local=blend(R.hips.map(p=>A.off(...p)),G.hips.map(p=>B.off(...p)),c.body),headR=A.on(...SITS),headG=B.on(...G.seat);
 for(const k of ['arms','long','twist','grip','heel'])w[k]=blend(R[k],G[k],c.arms);w.wag=blend(R.wag,G.wag,c.tail);w.shoe=G.shoe.map((v,i)=>blend(R.shoe[i],v,c.body));
 w.hips=local.map(p=>W.on(...p));w.near=blend(R.near,G.near,c.near);w.far=blend(R.far,G.far,c.far);w.seat=W.off(...blend([headR[0],headR[1]+R.sits],headG,c.head));w.sits=0;return w;};
const lifted=(w,h,fn=1,ff=1)=>{const B=onBody(w),q=B.on(...w.seat),W={...w,y:w.y-h,hips:w.hips.map(([x,y])=>[x,y-h]),near:[w.near[0],w.near[1]-h*fn,...w.near.slice(2)],far:[w.far[0],w.far[1]-h*ff,...w.far.slice(2)]};W.seat=onBody(W).off(q[0],q[1]-.85*h);return W;};
const arc=(u,a)=>u<=a?0:Math.sin(Math.PI*Math.pow((u-a)/(1-a),1.35)), S01=soft01, ways=(v,T,N=200)=>{const L=[0];for(let i=0;i<N;i++)L.push(L[i]+v((i+.5)/N)*T/N);return u=>{const x=Math.min(1,Math.max(0,u))*N,i=Math.min(N-1,x|0);return L[i]+(L[i+1]-L[i])*(x-i);};};
const leap=side=>{const T=.46,t0=.08,off=(OFF-t0)*RUNT/T,own=u=>S01(u,off,.6),other=u=>S01(u,.1,.66);return {time:T,n:20,ph:t0+.5*side,off,at:u=>{
  const R=run(t0+.5*side+u*T/RUNT,RUNG),G=four(1-late((1-u)*T/G4.time,.18)),dip=11*hill(u,0,.32),w=between4(R,G,{body:S01(u,.05,.62),arms:S01(u,.02,.5),tail:S01(u,.05,.8),head:S01(u,.03,.8),near:side?other(u):own(u),far:side?own(u):other(u)});
  w.y+=dip;w.hips=w.hips.map(([x,y])=>[x,y+dip]);return lifted(w,54*arc(u,off));},way:ways(u=>735+215*S01(u,off,.6),T)};};
const rise={time:.48,n:21,ph:.56,off:.17,at:u=>{const T=.48,G=four(.56+Math.min(u,.5)*T/G4.time),R=run(1-late((1-u)*T/RUNT),RUNG),w=between4(R,G,{body:1-S01(u,.05,.78),arms:1-S01(u,.1,.82),tail:1-S01(u,.1,.95),head:1-S01(u,.05,.85),near:1-S01(u,.19,.72),far:1-S01(u,.125,.66)});return lifted(w,30*arc(u,.17));},way:ways(u=>950-215*S01(u,.19,.8),.48)};
const FILM4={leap0:leap(0),leap1:leap(1),rise};
const touch=(a,deg,[sx,sy],i)=>{const c=Math.cos(deg*RAD),n=Math.sin(deg*RAD),P=SOLE.map(([x,y],j)=>[a[0]+x*sx*c-y*sy*n,a[1]+x*sx*n+y*sy*c,j]);return i!=null?P[i]:P.reduce((b,p)=>p[1]>b[1]+1e-9?p:b);};
const WAYS={}, covered=(kind,u,N=400)=>{const L=WAYS[kind]||(WAYS[kind]=(()=>{const C=CHANGE[kind],dt=C.time/N,V=[],f=(v,i)=>{const q=C.at(v),w=gait(q.t,q.g,q.still),p=C.on?w.far:w.near;return touch(p,p[2],w.shoe[C.on],i);};
  let a=f(0);for(let i=1;i<=N;i++){const b=f(i/N);V.push(a[1]>GR-.3&&b[1]>GR-.6?(a[0]-f(i/N,a[2])[0])/dt:null);a=b;}
  const g=V.map((v,i)=>v==null?-1:i).filter(i=>i>=0),i0=g[0],i1=g[g.length-1],mean=(i,j)=>V.slice(i,j).filter(v=>v!=null).reduce((s,v,_,A)=>s+v/A.length,0),v0=mean(i0,i0+12),v1=mean(i1-44,i1+1),E=C.edge*UNIT;for(let i=0;i<N;i++)if(V[i]==null)V[i]=i<i0?E+(v0-E)*(i/i0):i>i1?v1+(E-v1)*soft01(i,i1,N):V[i-1];
  const L=[0];for(const v of V)L.push(L[L.length-1]+v*dt);return L;})()),x=Math.min(1,Math.max(0,u))*N,i=Math.min(N-1,x|0);return L[i]+(L[i+1]-L[i])*(x-i);};
const plate=(w,[x,y],f)=>{const a=(w.lean*.55*(1-f)+12*f)*RAD,k=1-.1*f,c=Math.cos(a)*k,n=Math.sin(a)*k,[X,Y]=onBody(w).on(x,y);return [c,n,-n,c,X-c*x+n*y,Y-n*x-c*y];};
const seat=w=>{const a=w.lean*RAD,c=Math.cos(a),n=Math.sin(a),[X,Y]=w.seat||SITS;return [(c*X-n*Y+w.x+410-410*c+530*n-379.5)/UNIT,(n*X+c*Y+w.y+530-530*c-410*n+w.sits-713.5)/UNIT,w.nod];};
TIER=window.TIER={px,signs:{jubelt:[70,-131],staunt:[142,-206],denkt:[143,-207],pustet:[-134,-128]},gr:GR,behind,core:CORE,root:TAIL.root,run,gait,four,four4:G4,palm:PSOLE,film4:FILM4,reach,onBody,change:CHANGE,still:STAND,touch,covered,hips:HIP,shirt0:SHIRT,sole:SOLE,pass,off:OFF,fr:20,stride:STRIDE,smooth:2,id:'cat',name:'Coco',neck:NECK,fine:72,paper:9,plain:40,tail0:TAIL,blob,
 body:SMALL,glove:1,edge:['rgba(36,38,48,.24)','rgba(34,34,42,.6)','rgba(24,22,30,.62)','rgba(30,32,44,.3)'],
 earrun:[-13,-10],ear4:[-54,-50],arm:ARM,armw:[[54,44],[50,41]],shoulders:SHOULDERS,numlean:.55,leg:LEGS,give:.4,sits:SITS,room:{w:600,h:400,x:300,y:356},
 col:{O,D,C,W:'#fdf8f0',B:O,N:D,Y:V,R:C,K:'#2f2723',RF:'#d9d0c4',NF:D,BD:C,CAP:C,SOLE:C,STR:O}, fold:F,
 points:{size:BIG,neck:[745,1262],eye:px(502,311),lens:430,far:px(584,304),ear:px(345,300),hat:[px(314,292),px(573,264)]},
 paw,legs,tail,
 shirt:({num,now})=>{const S=shirtNow(now),f=now&&now.four||0,[ax,ay,aw,ah]=S.arm,[nx,ny,nw,nh]=S.neck,q=6;
  if(f)num=plate(now,S.nr,f);
  const throat=f?blob([[430,425,20+26*f,...now.seat,16+18*f]],8):'';
  return [f?[throat,O]:[`M${nx-21} ${ny-40}L${nx+21} ${ny-40}C${nx+23} ${ny-22} ${nx+27} ${ny-8} ${nx+27} ${ny+6}L${nx+27} ${ny+20}L${nx-27} ${ny+20}L${nx-27} ${ny+6}C${nx-27} ${ny-8} ${nx-23} ${ny-22} ${nx-21} ${ny-40}Z`,O],[S.d,V],[S.band,VD,S.d],[ell(ax,ay,aw,ah),VT,S.d],[ell(ax,ay,aw-q,ah-q),'#8497a4',S.d],
  [ell(nx,ny,nw,nh),VT,S.d],...(f?(d=>[[d,C,S.d],[d,C,throat]])(ell(nx+3*f,ny-20*f,nw-q+5*f,nh-q+18*f)):[[ell(nx,ny,nw-q,nh-q),C,'M300 340L600 340L600 600L300 600Z']]),[digit(S.nr[0]+1.4,S.nr[1]+2.4),'rgba(90,34,10,.42)',S.d,12.6,num],[digit(...S.nr),'#ffedd2',S.d,11,num]];},
 at:{stand:seat(STAND)},pose:{stand:{rim:[3,8],rig:[0,0],back:1}},face:{stand:'froh'}
};
})();
}
if(id==='frog'){
(()=>{
const SMALL=1, HEAD=1.2, BIG=HEAD/SMALL, O='#7db053',D='#588a43',DF='#52823d', C='#efd06a', V='#f3bc34',VG='#2f8b4d',VS='#f0c94c',VN='#8bab45', NECK=[454,428], m=225/1138*1.518/HEAD, px=(x,y)=>[745+(x-NECK[0])/m,1262+(y-NECK[1])/m];
const r=v=>Math.round(v*10)/10, RAD=Math.PI/180, F=['rgba(120,110,100,.16)','rgba(105,96,88,.28)','#8f877d'], FG=['rgba(44,62,12,.16)','rgba(36,52,8,.26)','rgba(46,70,22,.85)'];
const ell=(x,y,a,b)=>`M${r(x-a)} ${r(y)}A${a} ${b} 0 1 0 ${r(x+a)} ${r(y)}A${a} ${b} 0 1 0 ${r(x-a)} ${r(y)}Z`, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), soft01=(u,a,b)=>{const x=clamp((u-a)/(b-a));return x*x*(3-2*x);};
const herm=(u,h,v0,m0,v1,m1)=>{const q=u*u;return v0*(1-3*q+2*q*u)+h*m0*(u-2*q+q*u)+v1*(3*q-2*q*u)+h*m1*(q*u-q);};
const loop=(K,c,t0)=>{const n=K.length,t=((t0%1)+1)%1;let i=n-1;while(i>0&&K[i][0]>t)i--;const at=j=>{const q=Math.floor(j/n),k=K[j-q*n];return [k[0]+q,k[c]];},[a,b,d,e]=[-1,0,1,2].map(j=>at(i+j)),h=d[0]-b[0];return herm((t-b[0])/h,h,b[1],(d[1]-a[1])/(d[0]-a[0]),d[1],(e[1]-b[1])/(e[0]-b[0]));};
const way=(K,t,m0,m1)=>{const n=K.length-1;let i=n-1;while(i>0&&K[i][0]>t)i--;const m=j=>j===0?m0:j===n?m1:(K[j+1][1]-K[j-1][1])/(K[j+1][0]-K[j-1][0]),h=K[i+1][0]-K[i][0];return herm((t-K[i][0])/h,h,K[i][1],m(i),K[i+1][1],m(i+1));};
const blob=(parts,k0=16,st=3)=>{const Q=parts.map(({p,k=k0})=>{if(p.length===6){const [x,y,a,X,Y,b]=p,dx=X-x,dy=Y-y,l=dx*dx+dy*dy||1;return [(u,v)=>{const t=clamp(((u-x)*dx+(v-y)*dy)/l);return Math.hypot(u-x-t*dx,v-y-t*dy)-a-(b-a)*t;},k];}
  const [x,y,a,b,g=0]=p,c=Math.cos(g*RAD),n=Math.sin(g*RAD);return [(u,v)=>{const X=(c*(u-x)+n*(v-y)),Y=(-n*(u-x)+c*(v-y)),q=Math.hypot(X/a,Y/b),w=Math.hypot(X/a/a,Y/b/b)||1e-6;return q*(q-1)/w;},k];});
 const f=(u,v)=>{let d=1e9;for(const [q,k] of Q){const e=q(u,v),h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k/4;}return d;};
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const {p} of parts)for(const [x,y,a] of p.length===6?[p.slice(0,3),p.slice(3)]:[[p[0],p[1],Math.max(p[2],p[3])]]){x0=Math.min(x0,x-a);y0=Math.min(y0,y-a);x1=Math.max(x1,x+a);y1=Math.max(y1,y+a);}
 x0-=k0;y0-=k0;const W=Math.ceil((x1+k0-x0)/st)+1,H=Math.ceil((y1+k0-y0)/st)+1,G=new Float64Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++)G[j*W+i]=f(x0+i*st,y0+j*st);
 const next=new Map(),P=new Map(),cut=(i,j,e)=>{const K=e?`v${i},${j}`:`h${i},${j}`;if(!P.has(K)){const a=G[j*W+i],b=e?G[(j+1)*W+i]:G[j*W+i+1],t=a/(a-b);P.set(K,[x0+(i+(e?0:t))*st,y0+(j+(e?t:0))*st]);}return K;};
 for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){const a=G[j*W+i]<0,b=G[j*W+i+1]<0,c=G[(j+1)*W+i+1]<0,d=G[(j+1)*W+i]<0,E=[];if(a===b&&b===c&&c===d)continue;
  const T=()=>cut(i,j,0),R=()=>cut(i+1,j,1),B=()=>cut(i,j+1,0),L=()=>cut(i,j,1),n=a*8+b*4+c*2+d*1;
  ({1:()=>E.push([B,L]),2:()=>E.push([R,B]),3:()=>E.push([R,L]),4:()=>E.push([T,R]),5:()=>E.push([T,R],[B,L]),6:()=>E.push([T,B]),7:()=>E.push([T,L]),8:()=>E.push([L,T]),9:()=>E.push([B,T]),10:()=>E.push([L,T],[R,B]),11:()=>E.push([R,T]),12:()=>E.push([L,R]),13:()=>E.push([B,R]),14:()=>E.push([L,B])})[n]();
  for(const [p,q] of E)next.set(p(),q());}
 let best=[];const seen=new Set();for(const s of next.keys()){if(seen.has(s))continue;const l=[];let c=s;while(c&&!seen.has(c)){seen.add(c);l.push(P.get(c));c=next.get(c);}if(l.length>best.length)best=l;}
 const S=best.filter((_,i)=>i%2===0),M=S.map((p,i)=>{const q=S[(i+1)%S.length];return [(p[0]+q[0])/2,(p[1]+q[1])/2];});
 return {d:'M'+M[M.length-1].map(r).join(' ')+S.map((p,i)=>'Q'+p.map(r).join(' ')+' '+M[i].map(r).join(' ')).join('')+'Z',S};};
const SHIRT={d:(x,y)=>`M${r(395+x*.5)} ${r(408+y*.5)}L${r(486+x)} ${r(412.6+y)}Q${r(500+x)} ${r(413.6+y)} ${r(502+x)} ${r(427+y)}C${r(505+x*.4)} ${r(456+y*.4)} 503 490 495 524Q490 543 471 545C424 546 376 534 340 516Q323 506 328 490C333 472 346 455 356 440Z`,arm:[376,434,38,41],neck:[461,404,34,38],
 back:'M290 330L372 330L380 434C396 456 404 480 396 506C392 522 388 536 384 552L290 560Z',stripe:'M377 462L392 468C388 488 380 510 371 540L353 536C363 512 372 488 377 462Z',nr:[455,494]}, SHOULDERS=[[376,432],[478,438]];
const eight=(x,y)=>{const o=(dy,a,b)=>`M${r(x-a)} ${r(y+dy)}A${a} ${b} 0 1 0 ${r(x+a)} ${r(y+dy)}A${a} ${b} 0 1 0 ${r(x-a)} ${r(y+dy)}`;return o(-15.4,11,11.4)+o(13.4,13.4,14.6);};
const BALL=[52,36], FOOT=[[[-9,14,15.5,0,2,16.5],[-7,10,14.5,0,3,16]],[[-4,13,15.5,40,31,18],[-2,9,15,56,11,22.5]],
 [[42,20,11,104,17,8.6],[52,-4,10.6,110,-21,7.6]],[[117,17.4,13.4,11.8,0],[123,-25,14,12.6,-16]],[[44,33,12,100,38.6,9],[56,10,11.4,126,10,8]],[[113,40,13.4,12,6],[140,10,14.4,13,0]],[[34,40,13,70,53.6,10],[52,25,10.6,111,42,7.8]],[[82,57,13.4,12,14],[125,46.6,14.2,12.8,18]]],
 LINES=[[[56,26],[76,28],[103,28.6],[62,1],[74,-.6],[86,-5]],[[42,37.6],[60,45],[88,48.6],[62,19.4],[74,22],[87,27]]], WEB=[[44,22],[104,19],[90,30],[98,39],[70,46],[66,51],[36,40],[52,-4],[112,-20],[100,-4],[114,10],[100,24],[112,41],[50,25]];
const AXIS=10, placed=([ax,ay],deg,k,bend,side,mid=0)=>{const c=Math.cos(deg*RAD)*k,n=Math.sin(deg*RAD)*k,cb=Math.cos(bend*RAD),nb=Math.sin(bend*RAD);return (x,y,toe)=>{if(toe){const u=x-BALL[0],v=y-BALL[1];x=BALL[0]+u*cb+v*nb;y=BALL[1]-u*nb+v*cb;}x*=side;y-=AXIS*mid;return [ax+x*c-y*n,ay+x*n+y*c];};};
const footParts=(a,deg,k,sp=0,bend=0,side=1,mid=0)=>{const W=placed(a,deg,k,bend,side,mid);
 return FOOT.map(([a,b],i)=>{const t=i>1,p=a.map((v,j)=>v+(b[j]-v)*sp),q=p.length===6?[...W(p[0],p[1],t),p[2]*k,...W(p[3],p[4],t),p[5]*k]:[...W(p[0],p[1],t),p[2]*k*Math.max(.8,Math.abs(side)),p[3]*k,(p[4]-(t?bend:0))*side+deg];return {p:q,k:i<2?9:2.4};});};
const toeLines=(a,deg,k,sp,bend,side,mid)=>{const W=placed(a,deg,k,bend,side,mid);return LINES.map(L=>{const [p,q,e]=[0,1,2].map(i=>W(...L[i].map((v,j)=>v+(L[i+3][j]-v)*sp),1).map(r).join(' '));return `M${p}Q${q} ${e}`;});};
const webOf=(a,deg,k,sp,bend,side,mid)=>{const W=placed(a,deg,k,bend,side,mid),P=WEB.slice(0,7).map((v,i)=>W(...v.map((x,j)=>x+(WEB[i+7][j]-x)*sp),1).map(r).join(' '));return `M${P[0]}L${P[1]}Q${P[2]} ${P[3]}Q${P[4]} ${P[5]}L${P[6]}Z`;};
const bent=deg=>deg<=0?0:deg<26?deg:26+.38*(deg-26), solePoints=deg=>{const P=[];for(const {p} of footParts([0,0],deg,1,0,bent(deg)))for(const [x,y,a,b] of p.length===6?[[p[0],p[1],p[2],p[2]],[p[3],p[4],p[5],p[5]]]:[[p[0],p[1],p[2],p[3]]]){const g=p.length===6?0:p[4]*RAD,c=Math.cos(g),n=Math.sin(g);for(let j=0;j<48;j++){const u=j/48*Math.PI*2+(p.length===6?0:-g);P.push([x+a*Math.cos(u)*c-b*Math.sin(u)*n,y+a*Math.cos(u)*n+b*Math.sin(u)*c]);}}return P;};
const ROLL=(()=>{const T=new Map(),low=P=>P.reduce((b,p,j)=>p[1]>P[b][1]?j:b,0);for(const dir of [1,-1]){let P=solePoints(0),x=0;T.set(0,[0,P[low(P)][1]]);for(let d=1;d<=(dir>0?130:40);d++){const Q=solePoints(d*dir),a=low(P),b=low(Q);x-=((Q[a][0]-P[a][0])+(Q[b][0]-P[b][0]))/2;T.set(d*dir,[x,Q[b][1]]);P=Q;}}return T;})();
const planted=deg=>{const d=clamp(deg,-40,130),i=Math.floor(d),a=ROLL.get(i),b=ROLL.get(Math.min(130,i+1)),q=d-i;return [a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q];}, FLAT=planted(0)[1];
const under=(deg,sp=0,bend=0)=>Math.max(...footParts([0,0],deg,1,sp,bend).map(({p})=>p.length===6?Math.max(p[1]+p[2],p[4]+p[5]):p[1]+Math.max(p[2],p[3])));
const LEGS=[96,92], THICK=[[48,27.5,19.5],[45,26,18.5]];
const foldOf=(h,a,len=1)=>soft01(Math.hypot(a[0]-h[0],a[1]-h[1]),150,84)*clamp((len-.74)/.2);
const legLen=(h,a,len=1)=>{if(Array.isArray(len))return len;const c=foldOf(h,a,len);return [LEGS[0]*(1+.1*c)*len,LEGS[1]*(1+.55*c)*len,c];};
const kneeAt=(h,a,bow=1,len=1)=>{const [hx,hy]=h,dx=a[0]-hx,dy=a[1]-hy,d=Math.hypot(dx,dy)||1,[A0,B0]=legLen(h,a,len),k=Math.max(1,d/(A0+B0-1.5)),A=A0*k,B=B0*k,u=(A*A-B*B+d*d)/2/d,p=Math.sqrt(Math.max(0,A*A-u*u))*bow;return [hx+dx/d*u+dy/d*p,hy+dy/d*u-dx/d*p];};
const legs=({near:N,far:Z,on,s})=>{const [[a],[b]]=s.shoe,P=on(...s.hip.slice(0,2)),B=on(...s.belly.slice(0,2)),hips=blob([{p:[...P,s.hip[2],s.hip[3],s.lean]}],1).d;
 const one=(q,i,k,col,skin)=>{const [A,K0,E]=THICK[i],len=(s.len||[1,1])[i],c=legLen(q.h,q.a,len)[2],K=K0+8*c,kn=kneeAt(q.h,q.a,(i?s.far:s.near)[3],len),f=[q.a,q.sh,k,(s.spread||[0,0])[i],(s.bend||[0,0])[i],(s.side||[1,1])[i],(s.mid||[0,0])[i]],
  d=blob([{p:[...q.h,A,...kn,K]},{p:[...kn,K,...q.a,E],k:9},...footParts(...f)],9,2.5).d, press=(l,w=1)=>[[l,FG[0],d,9*w],[l,FG[1],d,5.4*w],[l,FG[2],d,2.6*w]];
  const u=[q.h[0]-kn[0],q.h[1]-kn[1]],v=[q.a[0]-kn[0],q.a[1]-kn[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),su=Math.atan2(u[1],u[0]),w=((Math.atan2(v[1],v[0])-su+3*Math.PI)%(2*Math.PI))-Math.PI,sn=Math.min(.8*lv,30/Math.sin(Math.max(.2,Math.abs(w)/2))),g=soft01(sn,54,72),at=(l,q)=>{const e=su+w*q;return [kn[0]+l*Math.cos(e),kn[1]+l*Math.sin(e)].map(r).join(' ');};
  const fold=g>.04?press(`M${at(sn*.3,.5)}Q${at(sn*.66,.56)} ${at(sn*1.06,.64)}`,g):[], web=f[3]>.04&&webOf(...f);
  return [...(web?[[web,skin,web,0,0,0]]:[]),[d,col,0,0,0,0],...fold,...toeLines(...f).flatMap(l=>press(l,.92))];};
 return {far:s.solo?[]:one(Z,1,b,D,'#c9a75c'),near:[[hips,O,0,0,0,0],[blob([{p:[...B,s.belly[2],s.belly[3],s.lean+s.belly[4]]}],1).d,C,hips],...one(N,0,a,O,'#ecca78')]};};
const STRIDE=.68, OFF=.38, LAG=.03, UNIT=1.518/SMALL, pass=g=>(520+430*g)*UNIT*STRIDE*(1-.2*g), GR=717, ARM=[45,43], SITS=[456,396], COLLAR=.76;   // COLLAR: how far the collar goes along with the head when the neck stretches   // pass: how far the track moves during one leap: the same speed for every animal
const sitsAt=lean=>{const f=soft01(lean,8,36),c=Math.cos(lean*RAD),n=Math.sin(lean*RAD),[x,y]=SHOULDERS[0];return [x+(1-f)*(SITS[0]-x)+f*(130*c-22*n),y+(1-f)*(SITS[1]-y)-f*(130*n+22*c)];};
const three=(L,f)=>g=>{const [a,b]=g<.5?[0,1]:[1,2],q=g<.5?g*2:g*2-1,x=f(L[a]);return x+(f(L[b])-x)*q;}, keyed=(L,c)=>(t,g)=>three(L,K=>loop(K,c,t))(g);
const LEAN=[[[0,10],[.12,16],[.23,24],[.35,34],[.47,37],[.58,34],[.72,27],[.84,18],[.94,11]],[[0,16],[.12,23],[.23,34],[.35,47],[.47,54],[.58,54],[.72,45],[.84,30],[.94,18]],[[0,22],[.12,30],[.23,43],[.35,58],[.47,66],[.58,67],[.72,58],[.84,40],[.94,25]]],
 HX=[[0,488],[.14,489],[.35,499],[.54,501],[.74,494],[.91,488]], HY=[[410,428,388,26],[408,430,376,40],[410,434,376,37]], NOD=[[0,3],[.14,5],[.35,-3],[.54,-5],[.74,-2],[.91,2]], SINK=[[0,2],[.14,5],[.35,-2],[.54,-3],[.77,-1]],
 TURN=[[[0,-6],[.03,0],[.15,0],[.22,6],[.3,26],[.38,58],[.45,80],[.53,100],[.63,104],[.74,78],[.85,24],[.94,-6]],[[0,-8],[.03,0],[.14,0],[.21,10],[.29,36],[.38,74],[.45,100],[.53,124],[.63,130],[.74,98],[.85,30],[.94,-8]],[[0,-8],[.03,0],[.13,0],[.21,14],[.29,44],[.38,80],[.45,108],[.53,132],[.63,138],[.74,106],[.85,36],[.94,-8]]],
 AIR=[[[.44,-92,104],[.53,-118,80],[.63,-108,72],[.74,-48,84],[.85,10,96],[.94,36,102]],[[.44,-132,78],[.53,-162,40],[.63,-158,28],[.74,-94,58],[.85,0,92],[.94,38,100]],[[.44,-140,66],[.53,-172,24],[.63,-168,12],[.74,-108,46],[.85,-6,88],[.94,42,98]]], FARLEG=[[56,58,60,74,84,84],[6,8,8,2,-4,-4]], FROM=[394,398,402];
const NARM=[[[0,40,64],[.09,12,42],[.205,-34,4],[.315,-66,-30],[.395,-42,2],[.465,10,48],[.55,46,72],[.645,54,76],[.8,52,74],[.92,46,70]],[[0,48,72],[.08,16,48],[.185,-46,-14],[.275,-98,-66],[.345,-106,-72],[.415,-54,-12],[.475,16,46],[.55,60,76],[.635,72,82],[.77,68,80],[.9,58,76]],[[0,52,76],[.08,18,50],[.185,-52,-20],[.275,-106,-72],[.345,-114,-78],[.415,-58,-14],[.475,18,48],[.54,68,78],[.625,78,84],[.77,74,82],[.9,62,80]]],
 FARM=[[[0,50,80],[.09,24,54],[.205,-22,14],[.315,-50,-16],[.395,-28,14],[.465,30,66],[.55,66,84],[.645,74,90],[.8,70,86],[.92,58,82]],[[0,62,86],[.08,30,60],[.185,-34,-2],[.275,-84,-52],[.345,-92,-58],[.415,-40,2],[.475,36,66],[.55,88,96],[.635,98,102],[.77,92,98],[.9,74,90]],[[0,66,88],[.08,32,62],[.185,-40,-8],[.275,-92,-58],[.345,-100,-64],[.415,-44,0],[.475,38,68],[.54,94,98],[.625,104,104],[.77,98,100],[.9,80,92]]];
const onBody=w=>{const a=w.lean*RAD,c=Math.cos(a),n=Math.sin(a),ex=w.x+410-410*c+530*n,ey=w.y+530-530*c-410*n;return {on:(X,Y)=>[c*X-n*Y+ex,n*X+c*Y+ey],off:(x,y)=>[c*(x-ex)+n*(y-ey),-n*(x-ex)+c*(y-ey)]};};
const hang=(hx,hy,lean)=>{const seat=sitsAt(lean),[x,y]=onBody({lean,x:0,y:0}).on(...seat);return {x:hx-x,y:hy-y,lean,seat};};
const HIPN=[384,529], HIPF=[424,533], HIP=[430,524,68,46], BELLY=[462,540,44,33,-6];
const trunk=(t0,g)=>{const t=((t0%1)+1)%1,[a,low,b,h]=[0,1,2,3].map(i=>three(HY,k=>k[i])(g)),T=1-OFF,s=(t-OFF)/T,v0=((a-b)-4*h)/T,v1=((a-b)+4*h)/T,L=.145,y=t>=OFF?b+(a-b)*s-4*h*s*(1-s):t<L?herm(t/L,L,a,v1,low,0):herm((t-L)/(OFF-L),OFF-L,low,0,b,v0);return hang(loop(HX,1,t),y,keyed(LEAN,1)(t,g));};
const foot=(t0,g,k,home,far)=>{const t=((t0%1)+1)%1,turn=q=>keyed(TURN,1)(q,g),hip=q=>onBody(trunk(q+(far?LAG:0),g)).on(...(far?HIPF:HIPN)),
  on=q=>{const [x,y]=planted(turn(q));return [three(FROM,x=>x)(g)+home-pass(g)*q+k*(x-planted(turn(0))[0]),GR-y*k];};
 if(t<=OFF)return [...on(t),turn(t),bent(turn(t)),0];
 const e=.004,a=on(OFF),b=on(OFF-e),c=on(0),d=on(e),sp=soft01(t,OFF,OFF+.12)*(1-soft01(t,.8,.97)),bd=bent(turn(OFF))*(1-soft01(t,OFF,OFF+.1)),K=i=>[[OFF,a[i]],...AIR[0].map((p,j)=>[p[0],hip(p[0])[i]+three(AIR,A=>A[j][i+1])(g)+(far?FARLEG[i][j]:0)]),[1,c[i]]];
 return [way(K(0),t,(a[0]-b[0])/e,(d[0]-c[0])/e),Math.min(way(K(1),t,(a[1]-b[1])/e,200),GR-(under(turn(t),sp,bd)+2*soft01(t,OFF,OFF+.05)*(1-soft01(t,.95,1)))*k),turn(t),bd,sp];};
const run=(t,g=0)=>{const w=trunk(t,g),B=onBody(w),n=foot(t,g,1,0,0),f=foot(t-LAG,g,.95,84,1),back=soft01(((t%1)+1)%1,.14,.26)*(1-soft01(((t%1)+1)%1,.32,.42)),air=soft01(((t%1)+1)%1,.37,.5)*(1-soft01(((t%1)+1)%1,.72,.93));
 const [ux,uy]=[0,1].map(i=>(w.seat[i]-SITS[i])*COLLAR);
 return {...w,nod:loop(NOD,1,t)*(.6+.8*g),sits:loop(SINK,1,t),hips:[B.on(...HIPN),B.on(...HIPF)],near:[n[0],n[1],n[2],1],far:[f[0],f[1],f[2],1],bend:[n[3],f[3]],spread:[n[4],f[4]],shoulders:[SHOULDERS[0],[SHOULDERS[1][0]+ux,SHOULDERS[1][1]+uy]],arms:{near:[keyed(NARM,1)(t,g),keyed(NARM,2)(t,g)],far:[keyed(FARM,1)(t-.02,g),keyed(FARM,2)(t-.02,g)]},long:[1+.1*air+.14*back,1+.12*air],len:[1,1-.2*air],
  twist:[4,4],wag:0,hip:HIP,belly:BELLY,shoe:[[1,1],[.95,.95]],grip:.94};};
const STAND={x:-2,y:1,lean:-3,nod:-4,sits:3,seat:SITS,hips:[[386,536],[446,534]],near:[322,GR-4-FLAT*.96,0,-1],far:[484,GR-6-FLAT*.95,0,1],side:[-.96,1],len:[.69,.76],shoulders:SHOULDERS,arms:{near:[-30,-10],far:[34,44]},long:[1,1],twist:[4,4],wag:0,hip:[418,532,64,44],belly:[426,548,46,33,0],shoe:[[.96,.96],[.95,.95]],grip:.9};
const gait=(t,g=0,still=0)=>!still?run(t,g):still.bones||STAND;
const seat=w=>{const [x,y]=onBody(w).on(...(w.seat||SITS));return [(x-379.5)/UNIT,(y+w.sits-713.5)/UNIT,w.nod];};
TIER=window.TIER={px,signs:{staunt:[142,-206],denkt:[143,-207],jubelt:[70,-131],pustet:[-126,-90]},gr:GR,run,gait,still:STAND,onBody,hang,under,bent,pass,seat,off:OFF,lag:LAG,sitsAt,planted,ball:BALL,hipn:HIPN,hipf:HIPF,hip:HIP,belly:BELLY,shirt0:SHIRT,blob,fr:24,stride:STRIDE,smooth:2,id:'frog',name:'Finn',neck:NECK,fine:72,paper:9,noears:1,
 body:SMALL,glove:1,edge:['rgba(24,52,10,.24)','rgba(34,46,10,.58)','rgba(24,34,6,.62)','rgba(34,48,12,.3)'],
 arm:ARM,armw:[[53,41],[49,38]],shoulders:SHOULDERS,numlean:.55,leg:94,give:.4,knee:kneeAt,parts:footParts,legLen,collar:COLLAR,sits:SITS,room:{w:600,h:440,x:300,y:400},
 col:{O,D,C:'#f6f2ec',W:'#fdf8f0',B:O,N:D,Y:V,R:C,K:'#2f2723',RF:DF,NF:D,BD:'#efe9e0',CAP:C,SOLE:C,STR:O}, fold:F,
 points:{size:BIG,neck:[745,1262],eye:px(431,260),lens:430,far:px(543,253),ear:px(345,300),hat:[px(322,292),px(552,222)],hats:{witch:{k:1.04,u:0},wizard:{k:1.04,u:0},crown:{k:1,ears:0},party:{k:1,u:48},santa:{k:1},pirate:{k:1},jester:{k:.84}}},
 legs,tail:()=>[],
 shirt:({num,now})=>{const S=SHIRT,[sx,sy]=now&&now.seat||SITS,ux=(sx-SITS[0])*COLLAR,uy=(sy-SITS[1])*COLLAR,D0=S.d(ux,uy),[ax,ay,aw,ah]=S.arm,nx=S.neck[0]+ux,ny=S.neck[1]+uy,[,,nw,nh]=S.neck,q=6.5;
  return [[blob([{p:[nx-2,ny+10,29,sx-6,sy-22,25]}],1).d,O],[D0,V],[S.back,VG,D0],[S.stripe,VS,D0],[ell(ax,ay,aw,ah),VS,D0],[ell(ax,ay,aw-q,ah-q),'#5f8a42',D0],
  [ell(nx,ny,nw,nh),VN,D0],[ell(nx,ny,nw-q,nh-q),'#ecca62','M300 240L640 240L640 600L300 600Z'],[eight(...S.nr),'#f0e2a0',D0,17,num],[eight(...S.nr),'#2b7f45',D0,10.4,num]];},
 at:{stand:seat(STAND)},pose:{stand:{rim:[3,8],rig:[0,0],back:1}},face:{stand:'froh'}
};
})();
}
if(id==='penguin'){
(()=>{
const HEAD=.936, UNIT=1.518, O='#2d3b58',D='#293550', C='#f8f6f1', V='#e27d92',VD='#ad4767',VT='#f0a8b5', FOOTN='#ffab37',FOOTF='#f79727', NECK=[430,392], m=225/1138*1.518/HEAD, px=(x,y)=>[745+(x-NECK[0])/m,1262+(y-NECK[1])/m];
const r=v=>Math.round(v*10)/10, RAD=Math.PI/180;
const ell=(x,y,a,b)=>`M${r(x-a)} ${r(y)}A${r(a)} ${r(b)} 0 1 0 ${r(x+a)} ${r(y)}A${r(a)} ${r(b)} 0 1 0 ${r(x-a)} ${r(y)}Z`, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), soft01=(u,a,b)=>{const x=clamp((u-a)/(b-a));return x*x*(3-2*x);};
const herm=(u,h,v0,m0,v1,m1)=>{const q=u*u;return v0*(1-3*q+2*q*u)+h*m0*(u-2*q+q*u)+v1*(3*q-2*q*u)+h*m1*(q*u-q);};
const loop=(K,c,t0)=>{const n=K.length,t=((t0%1)+1)%1;let i=n-1;while(i>0&&K[i][0]>t)i--;const at=j=>{const q=Math.floor(j/n),k=K[j-q*n];return [k[0]+q,k[c]];},[a,b,d,e]=[-1,0,1,2].map(j=>at(i+j)),h=d[0]-b[0];return herm((t-b[0])/h,h,b[1],(d[1]-a[1])/(d[0]-a[0]),d[1],(e[1]-b[1])/(e[0]-b[0]));};
const way=(K,t,m0,m1)=>{const n=K.length-1;let i=n-1;while(i>0&&K[i][0]>t)i--;const m=j=>j===0?m0:j===n?m1:(K[j+1][1]-K[j-1][1])/(K[j+1][0]-K[j-1][0]),h=K[i+1][0]-K[i][0];return herm((t-K[i][0])/h,h,K[i][1],m(i),K[i+1][1],m(i+1));};
const blob=(parts,k0=16,st=3)=>{const Q=parts.map(({p,k=k0})=>{if(p.length===6){const [x,y,a,X,Y,b]=p,dx=X-x,dy=Y-y,l=dx*dx+dy*dy||1;return [(u,v)=>{const t=clamp(((u-x)*dx+(v-y)*dy)/l);return Math.hypot(u-x-t*dx,v-y-t*dy)-a-(b-a)*t;},k];}
  const [x,y,a,b,g=0]=p,c=Math.cos(g*RAD),n=Math.sin(g*RAD);return [(u,v)=>{const X=(c*(u-x)+n*(v-y)),Y=(-n*(u-x)+c*(v-y)),q=Math.hypot(X/a,Y/b),w=Math.hypot(X/a/a,Y/b/b)||1e-6;return q*(q-1)/w;},k];});
 const f=(u,v)=>{let d=1e9;for(const [q,k] of Q){const e=q(u,v),h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k/4;}return d;};
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const {p} of parts)for(const [x,y,a] of p.length===6?[p.slice(0,3),p.slice(3)]:[[p[0],p[1],Math.max(p[2],p[3])]]){x0=Math.min(x0,x-a);y0=Math.min(y0,y-a);x1=Math.max(x1,x+a);y1=Math.max(y1,y+a);}
 x0-=k0;y0-=k0;const W=Math.ceil((x1+k0-x0)/st)+1,H=Math.ceil((y1+k0-y0)/st)+1,G=new Float64Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++)G[j*W+i]=f(x0+i*st,y0+j*st);
 const next=new Map(),P=new Map(),cut=(i,j,e)=>{const K=e?`v${i},${j}`:`h${i},${j}`;if(!P.has(K)){const a=G[j*W+i],b=e?G[(j+1)*W+i]:G[j*W+i+1],t=a/(a-b);P.set(K,[x0+(i+(e?0:t))*st,y0+(j+(e?t:0))*st]);}return K;};
 for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){const a=G[j*W+i]<0,b=G[j*W+i+1]<0,c=G[(j+1)*W+i+1]<0,d=G[(j+1)*W+i]<0,E=[];if(a===b&&b===c&&c===d)continue;
  const T=()=>cut(i,j,0),R=()=>cut(i+1,j,1),B=()=>cut(i,j+1,0),L=()=>cut(i,j,1),n=a*8+b*4+c*2+d*1;
  ({1:()=>E.push([B,L]),2:()=>E.push([R,B]),3:()=>E.push([R,L]),4:()=>E.push([T,R]),5:()=>E.push([T,R],[B,L]),6:()=>E.push([T,B]),7:()=>E.push([T,L]),8:()=>E.push([L,T]),9:()=>E.push([B,T]),10:()=>E.push([L,T],[R,B]),11:()=>E.push([R,T]),12:()=>E.push([L,R]),13:()=>E.push([B,R]),14:()=>E.push([L,B])})[n]();
  for(const [p,q] of E)next.set(p(),q());}
 let best=[];const seen=new Set();for(const s of next.keys()){if(seen.has(s))continue;const l=[];let c=s;while(c&&!seen.has(c)){seen.add(c);l.push(P.get(c));c=next.get(c);}if(l.length>best.length)best=l;}
 const S=best.filter((_,i)=>i%2===0),M=S.map((p,i)=>{const q=S[(i+1)%S.length];return [(p[0]+q[0])/2,(p[1]+q[1])/2];});
 return {d:'M'+M[M.length-1].map(r).join(' ')+S.map((p,i)=>'Q'+p.map(r).join(' ')+' '+M[i].map(r).join(' ')).join('')+'Z',S};};
const MID=413, LOW=671, EGG='M412 424C350 424 312 446 296 480C283 510 274 546 275 584C276 634 322 671 414 671C504 671 556 632 559 584C561 546 551 508 536 474C520 442 480 424 412 424Z', BELLY=[470,575,88,86],
 SHIRT={d:'M322 411L508 411Q530 412 538 430C551 462 559 505 561 547C561.6 562 560.6 575 558.6 585Q557 591 549 592.4C470 604 378 601 285 578Q268 573.6 268.4 561C270 526 280 478 296 440Q306 412 322 411Z',arm:[340,470,56,55],neck:[475,430,57,56],band:'M250 517C340 541 480 543 585 516L585 556C480 578 350 576 250 551Z',nr:[496,549]},
 SHOULDERS=[[340,466],[520,466]], HIPN=[386,630], HIPF=[450,630], TAIL='M236 585C243 594 254 597 264 592C271 588 276 580 280 568L336 590L330 644C294 645 263 633 248 612C239 602 233 594 236 585Z', TROOT=[300,608];
const fit=(w,X,Y)=>[MID+(X-MID)*(w.sx||1),LOW+(Y-LOW)*(w.sy||1)], sized=(d,w)=>w&&(w.sx||w.sy)?d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,a,b)=>fit(w,+a,+b).map(r).join(' ')):d, oval=(p,w={})=>ell(...fit(w,p[0],p[1]),p[2]*(w.sx||1),p[3]*(w.sy||1));
const TURNED=34, aside=w=>TURNED*soft01(w.lean||0,45,78);
const two=(x,y)=>`M${x-16.5} ${y-16}C${x-15} ${y-35} ${x+17} ${y-36} ${x+16.6} ${y-14}C${x+16} ${y+3} ${x-11} ${y+13} ${x-17.6} ${y+27}L${x+18.6} ${y+27}`;
const ARM=[66,66], WIDE=[[0,41],[.22,43.5],[.45,41],[.65,34],[.82,25.5],[1,15.5]], broad=u=>{let i=WIDE.length-2;while(i>0&&WIDE[i][0]>u)i--;const [a,b]=WIDE[i],[c,d]=WIDE[i+1],q=(u-a)/(c-a);return b+(d-b)*q;};
const flipper=(s,e,w,k=1)=>{const c=[0,1].map(i=>2*e[i]-(s[i]+w[i])/2),at=t=>{const u=1-t,x=u*u*s[0]+2*u*t*c[0]+t*t*w[0],y=u*u*s[1]+2*u*t*c[1]+t*t*w[1],a=u*(c[0]-s[0])+t*(w[0]-c[0]),b=u*(c[1]-s[1])+t*(w[1]-c[1]),l=Math.hypot(a,b)||1;return {x,y,a:a/l,b:b/l};};
 const A=[],B=[],N=16,cap=(p,q,sg)=>{const L=[];for(let j=1;j<9;j++){const g=Math.PI*j/9,h=[-p.b*Math.cos(g)*sg+p.a*Math.sin(g)*sg,p.a*Math.cos(g)*sg+p.b*Math.sin(g)*sg];L.push([p.x+q*h[0],p.y+q*h[1]]);}return L;};
 for(let i=0;i<=N;i++){const t=i/N,p=at(t),q=broad(t)*k;A.push([p.x-p.b*q,p.y+p.a*q]);B.unshift([p.x+p.b*q,p.y-p.a*q]);}
 const S=[...A,...cap(at(1),broad(1)*k,1),...B,...cap(at(0),broad(0)*k,-1)],M=S.map((p,i)=>{const q=S[(i+1)%S.length];return [(p[0]+q[0])/2,(p[1]+q[1])/2];});
 return 'M'+M[M.length-1].map(r).join(' ')+S.map((p,i)=>'Q'+p.map(r).join(' ')+' '+M[i].map(r).join(' ')).join('')+'Z';};
const SIDE=[[-11,13,15,30,14.5,16.5],[24,9,12.5,80,8.4,9.4],[24,16,12.5,71,21.6,9.4],[12,20,12,52,31,9]], SOLE=[[-4,5,22,36,5,29],[30,-7,20,85,-17,12.2],[30,5,21,92,5.6,12.6],[30,17,20,84,28,12.2]];
const footParts=([ax,ay],deg,k)=>{const c=Math.cos(deg*RAD)*k,n=Math.sin(deg*RAD)*k,W=(x,y)=>[ax+x*c-y*n,ay+x*n+y*c],q=deg>0?soft01(deg,8,46):soft01(-deg,8,32);return SIDE.map((a,i)=>{const p=a.map((v,j)=>v+(SOLE[i][j]-v)*q);return {p:[...W(p[0],p[1]),p[2]*k,...W(p[3],p[4]),p[5]*k],k:i?2.5:10};});};
const solePoints=deg=>{const P=[];for(const {p} of footParts([0,0],deg,1))for(const [x,y,a] of [p.slice(0,3),p.slice(3)])for(let j=0;j<48;j++){const u=j/48*Math.PI*2;P.push([x+a*Math.cos(u),y+a*Math.sin(u)]);}return P;};
const ROLL=(()=>{const T=new Map(),low=P=>P.reduce((b,p,j)=>p[1]>P[b][1]?j:b,0);for(const dir of [1,-1]){let P=solePoints(0),x=0;T.set(0,[0,P[low(P)][1]]);for(let d=1;d<=(dir>0?130:60);d++){const Q=solePoints(d*dir),a=low(P),b=low(Q);x-=((Q[a][0]-P[a][0])+(Q[b][0]-P[b][0]))/2;T.set(d*dir,[x,Q[b][1]]);P=Q;}}return T;})();
const planted=deg=>{const d=clamp(deg,-60,130),i=Math.floor(d),a=ROLL.get(i),b=ROLL.get(Math.min(130,i+1)),q=d-i;return [a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q];}, FLAT=planted(0)[1];
const legs=({near:N,far:Z,on,s})=>{const [[a],[b]]=s.shoe,[F,G]=s.front||[0,0],at=(X,Y)=>on(...fit(s,X,Y)),one=(q,k,col,fr)=>[blob([...(fr?[]:[{p:[...q.h,18*k,...q.a,16*k]}]),...footParts(q.a,q.sh,k)],11,2.5).d,col,0,0,0,0,.8];
 const turn=d=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,x,y)=>at(+x,+y).map(r).join(' ')),egg=turn(EGG),[bx,by]=at(BELLY[0]+aside(s)*1.5,BELLY[1]),belly=blob([{p:[bx,by,BELLY[2]*(s.sx||1),BELLY[3]*(s.sy||1),s.lean]}],1).d;
 if(s.solo)return {far:[],near:[[egg,O,0,0,0,s.lean],[belly,C,egg,0,0,s.lean,.7]]};   // in the saddle: only the near foot is seen, in front of his belly
 return {far:G?[]:[one(Z,b,FOOTF)],near:[...(F?[]:[one(N,a,FOOTN)]),[egg,O,0,0,0,s.lean],[belly,C,egg,0,0,s.lean,.7],...(G===1?[one(Z,b,FOOTF,1)]:[]),...(F===1?[one(N,a,FOOTN,1)]:[])]};};
const below=deg=>1-.27*soft01(-deg,35,75), soles=s=>{const B=onBody(s),back=d=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,x,y)=>B.off(+x,+y).map(r).join(' '));return [1,0].filter(i=>(s.front||[])[i]===2&&!(i&&s.solo)).map(i=>[back(blob(footParts(i?s.far:s.near,(i?s.far:s.near)[2],s.shoe[i][0]*below((i?s.far:s.near)[2])),11,2.5).d),i?FOOTF:FOOTN,0,0,0,0,.8]);};
const STRIDE=.4, OFF=.25, GR=717, SITS=[461,424], pass=g=>(520+430*g)*UNIT*STRIDE*(1-.2*g);   // pass: how far the track moves during one stride: the same speed for every animal
const sitsAt=lean=>{const f=soft01(lean,20,78);return [SITS[0]+23*f,SITS[1]-58*f];};
const TURN=[[0,-10],[.035,-2],[.08,0],[.14,2],[.19,14],[.25,40],[.33,64],[.44,66],[.56,38],[.67,2],[.77,-36],[.88,-34]], AIR=[[.33,-70,607],[.43,-76,594],[.55,-36,608],[.67,26,632],[.79,80,638],[.9,84,658]], FROM=56,
 SPRING=[[0,-5],[.13,5],[.26,11],[.38,8],[.5,-3],[.62,-14],[.74,-20],[.86,-18],[.95,-11]];
const cos=(t,lag=0)=>Math.cos((t-lag)*2*Math.PI);
const onBody=w=>{const a=w.lean*RAD,c=Math.cos(a),n=Math.sin(a),ex=w.x+410-410*c+530*n,ey=w.y+530-530*c-410*n;return {on:(X,Y)=>[c*X-n*Y+ex,n*X+c*Y+ey],off:(x,y)=>[c*(x-ex)+n*(y-ey),-n*(x-ex)+c*(y-ey)]};};
const hang=(hx,hy,lean,sx=1,sy=1)=>{const seat=fit({sx,sy},...sitsAt(lean)),[x,y]=onBody({lean,x:0,y:0}).on(...seat);return {x:hx-x,y:hy-y,lean,seat,...(sx===1&&sy===1?{}:{sx,sy})};};
const foot=(t0,g,k,home)=>{const t=((t0%1)+1)%1,turn=q=>loop(TURN,1,q)*(1+.2*(g-.5)),on=q=>{const [x,y]=planted(turn(q));return [home+FROM+10*(g-.5)-pass(g)*q+k*(x-planted(turn(0))[0]),GR-y*k];};
 if(t<=OFF)return [...on(t),turn(t)];
 const e=.004,a=on(OFF),b=on(OFF-e),c=on(0),d=on(e),wide=1+.3*(g-.5),K=i=>[[OFF,a[i]],...AIR.map(p=>[p[0],i?p[2]-10*(g-.5):home+p[1]*wide]),[1,c[i]]];
 return [way(K(0),t,(a[0]-b[0])/e,(d[0]-c[0])/e),Math.min(way(K(1),t,(a[1]-b[1])/e,150),GR-planted(turn(t))[1]*k-2*soft01(t,OFF,OFF+.05)*(1-soft01(t,.95,1))),turn(t)];};
const run=(t,g=0)=>{const spring=loop(SPRING,1,(t*2)%1),rock=-cos(t,.13),n=foot(t,g,1,398),f=foot(t+.5,g,.94,424),lean=3+8*g*g+5*rock, press=clamp(spring/11,-1,1),sx=1+.022*press,sy=1-.026*press;
 const w={lean,sx,sy,seat:fit({sx,sy},...SITS)},B=onBody({lean,x:0,y:0}),still=B.on(...SITS),mean=onBody({lean:3+8*g*g,x:0,y:0}).on(...SITS);
 w.x=(mean[0]-still[0])*.62;w.y=spring+4;
 const at=(X,Y)=>onBody(w).on(...fit(w,X,Y));
 return {...w,nod:.6*cos(2*t,.4)+1.6*rock,sits:-.2*spring,hips:[at(...HIPN),at(...HIPF)],near:[n[0],n[1],n[2],1],far:[f[0],f[1],f[2],1],shoulders:SHOULDERS.map(p=>fit(w,...p)),
  arms:{near:[-79-11*cos(t,.2)-24*g*g,-86-17*cos(t,.27)-24*g*g],far:[79-11*cos(t,.2),86-17*cos(t,.27)]},long:[1,1],wag:5*cos(t,.35),shoe:[[1,1],[.94,.94]],grip:1,front:[t,t+.5].map(v=>{const u=((v%1)+1)%1;return u>.72&&u<.92?1:0;})};};
const STAND={x:0,y:8,lean:0,nod:0,sits:0,seat:SITS,hips:[HIPN,HIPF],near:[378,GR-FLAT,0,1],far:[460,GR-5-FLAT*.94,0,1],shoulders:SHOULDERS,arms:{near:[-7,0],far:[9,2]},long:[1,1],wag:0,shoe:[[1,1],[.94,.94]],grip:1};
let NOW=STAND; const gait=(t,g=0,still=0)=>NOW=!still?run(t,g):still.bones||STAND;
const seat=w=>{const [x,y]=onBody(w).on(...(w.seat||SITS));return [(x-379.5)/UNIT,(y+w.sits-713.5)/UNIT,w.nod];};
TIER=window.TIER={px,egg:EGG,signs:{staunt:[116,-184],denkt:[118,-186],jubelt:[50,-122],pustet:[-132,-88]},gr:GR,run,gait,still:STAND,onBody,hang,fit,aside,below,pass,seat,off:OFF,sitsAt,planted,hipn:HIPN,hipf:HIPF,shirt0:SHIRT,blob,fr:20,stride:STRIDE,smooth:2,id:'penguin',name:'Pip',neck:NECK,fine:72,paper:9,noears:1,
 body:1,glove:1,edge:['rgba(36,26,40,.24)','rgba(34,24,38,.56)','rgba(22,18,34,.6)','rgba(40,22,40,.3)'],
 arm:ARM,armw:[[34,22],[34,22]],shoulders:SHOULDERS,numlean:.55,leg:60,give:.4,parts:footParts,sits:SITS,room:{w:560,h:420,x:280,y:372},
 col:{O,D,C,W:'#fdf8f0',B:O,N:D,Y:V,R:C,K:'#2f2723',RF:FOOTF,NF:D,BD:C,CAP:C,SOLE:C,STR:O},
 points:{size:HEAD,neck:[745,1262],eye:px(400,271),lens:430,far:px(545,261),ear:px(245,300),hat:[px(230,227),px(586,180)],hats:{witch:{k:1},wizard:{k:1},jester:{f:'huete/jestert.webp?3',b:[.275,.91],v:[.785,.77],q:.97,k:.88},crown:{f:'huete/crownt.webp?2',b:[.21,.99],v:[.945,.80],q:.9,k:.92},party:{k:.98}}},
 legs,
 paw:(m,near)=>{const w=NOW,i=near?0:1,[u,f]=i?w.arms.far:w.arms.near,k=w.long?w.long[i]:1,W=[m[4],m[5]],e=[W[0]-ARM[1]*k*Math.sin(f*RAD),W[1]-ARM[1]*k*Math.cos(f*RAD)],s=[e[0]-ARM[0]*k*Math.sin(u*RAD),e[1]-ARM[0]*k*Math.cos(u*RAD)];return [[flipper(s,e,W,(i?.94:1)*(1-.06*Math.max(0,k-1))),i?D:O,0,0,0,f<0?-90-f:90-f,.8]];},
 tail:(body,wag=0,s={})=>{const a=wag*RAD,inn=Math.max(0,-wag-8)*.45,   // turned far to the back it also goes a little into the body, so its root does not look out
  c=Math.cos(a),n=Math.sin(a),[tx,ty]=TROOT;return [[TAIL.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,x,y)=>{const u=x-tx,v=y-ty,[X,Y]=fit(s,tx+c*u-n*v+inn,ty+n*u+c*v);return r(body[0]*X+body[2]*Y+body[4])+' '+r(body[1]*X+body[3]*Y+body[5]);}),D,0,0,0,0]];},
 shirt:({num,now})=>{const w=now||{},d=sized(SHIRT.d,w),q=8.5,to=aside(w),N=[SHIRT.neck[0]+to,...SHIRT.neck.slice(1)],A=[SHIRT.arm[0]+to,...SHIRT.arm.slice(1)],nr=fit(w,SHIRT.nr[0]+to*.8,SHIRT.nr[1]);
  return [[d,V],[sized(SHIRT.band,w),VD,d],[oval(A,w),VT,d],[oval([A[0],A[1],A[2]-q,A[3]-q],w),'#273350',d],[oval(N,w),VT,d],[oval([N[0],N[1],N[2]-q,N[3]-q],w),C,d,0,0,0,.6],
   [two(nr[0]+1.6,nr[1]+2.4),'rgba(96,20,50,.4)',d,14.6,num],[two(...nr),'#fffaf4',d,13,num],...(w.near?soles(w):[])];},
 at:{stand:seat(STAND)},pose:{stand:{rim:[3,8],rig:[0,0],back:1}},face:{stand:'froh'}
};
})();
}
(()=>{
const TIER=window.TIER||{}, {O,D,C,W,B,N,Y,R,K,RF,NF}={O:'#fb8327',D:'#ec7117',C:'#f6d8b0',W:'#f8efe0',B:'#2f7cbd',N:'#1f5c94',Y:'#fcc229',R:'#dc3a30',K:'#553224',RF:'#c4332a',NF:'#286ca9',...TIER.col}, BD=TIER.col&&TIER.col.BD||B, CAP=TIER.col&&TIER.col.CAP||C, SOLE=TIER.col&&TIER.col.SOLE||W, STR=TIER.col&&TIER.col.STR||W, FOLD=TIER.fold||['rgba(150,84,36,.18)','rgba(140,76,32,.3)','#8f5a34'];
const EDGE=TIER.edge||['rgba(90,30,0,.22)','rgba(70,24,4,.55)','rgba(50,15,0,.7)','rgba(60,20,0,.3)'];
const TAIL='M137 302C150 302 150 320 168 336C195 357 225 357 250 370C275 382 300 405 330 425L362 440L345 545C320 562 270 568 225 562C165 550 125 510 108 455C97 410 102 360 120 325C126 312 130 302 137 302Z';
const HEAD='M453 160C500 158 545 175 565 205C590 240 588 275 597 295C605 310 620 316 632 322C636 330 626 350 617 365C590 405 520 420 460 418C400 415 340 390 307 355L312 345L296 320C305 316 320 314 336 311C338 250 370 195 420 179C416 163 408 147 396 133C401 128 406 124 409 117C424 130 438 146 453 160Z';
const EAR='M341 69C325 68 306 130 305 185C305 235 320 265 342 285L450 165C425 125 370 78 341 69Z', EAR2='M460 164C475 130 505 90 532 82C545 90 560 140 562 208L480 195Z';
const SHIRT='M395 408L500 415C500 450 502 500 487 545C440 548 370 535 325 505C330 480 345 455 355 440Z';
const BSHOE='M250 538L300 562C314 572 316 590 306 602C302 612 298 614 292 618C290 627 275 632 265 640L240 660L214 661C198 660 193 650 196 636C205 600 230 552 250 538Z';
const FSHOE='M512 602C535 600 545 608 556 598C575 583 598 585 614 604C616 610 612 616 608 620L522 710C515 714 508 711 504 704C488 690 478 672 475 655C478 645 500 640 510 625C505 612 505 605 512 602Z';
const T2='M143 383C150 392 155 402 168 412C185 425 205 430 225 430C262 428 285 436 312 452L372 470L356 565C330 590 290 612 250 610C200 606 160 575 140 535C125 505 118 465 123 430C126 410 134 393 143 383Z',
H2='M370 430L516 440C520 470 523 500 521 525C515 540 490 547 460 546C420 543 375 532 348 512C350 490 360 478 370 465Z',
S2N='M350 602C360 598 372 598 380 594L400 620C412 630 425 634 435 641C432 652 424 662 424 668C420 680 417 690 411 698C400 708 388 712 378 711C365 705 352 680 349 655C347 635 347 615 350 602Z',
S2F='M452 612C470 616 495 621 506 625C508 632 500 645 496 650C494 665 492 675 489 682C484 692 478 697 470 699C455 700 440 688 430 668L424 645L440 625Z',
T3='M181 360C195 375 215 390 240 400C270 408 300 415 320 435C335 448 345 460 365 475L356 560L329 575C310 585 290 586 275 583C240 578 210 560 195 535C175 510 160 470 161 430C162 400 168 375 181 360Z',
H3='M358 500L372 448L465 456C475 475 476 500 476 530C474 550 470 558 462 562C420 563 370 552 333 535C338 520 348 508 358 500Z',
S3N='M262 604C272 596 295 590 315 591L330 636C340 645 345 650 343 656C336 664 331 666 331 672C332 680 330 690 325 700C320 710 312 718 304 718C292 714 284 700 278 685C268 660 260 630 262 604Z',
S3F='M465 643C478 638 490 632 492 620C494 610 510 604 518 612C522 620 538 620 550 618C568 614 590 628 592 642C588 652 570 660 555 670C535 680 510 696 495 698C480 699 474 690 472 680C466 668 464 655 465 643Z',
EYE='M505 261C522 261 533 279 533 300C533 322 522 339 505 339C488 339 477 322 477 300C477 279 488 261 505 261Z';
const BODY={run1:[[TAIL,D,0,0,0,-38],['M90 290L250 290L229 362Q215 385 203 400Q190 386 180 388Q176 418 163 438Q150 424 141 426Q138 450 124 466L80 470Z',C,TAIL,0,0,-38],
['M300 572C330 556 360 575 370 610C350 630 315 635 288 622C286 600 288 582 300 572Z',D],['M330 540L317 565C325 590 345 615 365 627L398 600L385 540Z',N],
[BSHOE,R,0,0,'s1',30],['M246 530L263 543C246 556 229 582 217 606C232 612 240 634 240 654L232 670L190 670L185 630Z',C,BSHOE,0,'s1',30],['M296 550L322 570L304 628L284 626C274 602 280 574 296 550Z',C,BSHOE,0,'s1',30],
['M496 422C520 442 550 445 575 440L593 490C560 505 525 503 496 488Z',D],['M590 415C598 400 610 402 616 394C640 385 662 402 668 430C672 455 655 478 625 480C605 475 588 450 588 430Z',C,0,0,'h1',20],['M609 410C602 428 612 440 624 432','#b98552',0,5,'h1'],
['M585 422L569 437C568 455 580 480 593 491L619 480C600 468 590 445 587 422Z',B,0,0,'b1',20],
['M436 612L474 566C493 578 506 590 514 606L482 652C465 642 448 628 436 612ZM500 590L530 606L500 660L476 655Z',O],[FSHOE,R,0,0,'s2',-45],['M640 590L520 722L494 700C508 698 516 690 523 682L578 627C568 618 566 602 574 586L600 575Z',C,FSHOE,0,'s2',-45],['M500 594L524 600C522 630 504 652 486 666L466 660C476 646 498 640 506 625Z',C,FSHOE,0,'s2',-45],
['M328 505C320 560 360 602 415 628L478 568L482 540Z',B],[SHIRT,Y],['M320 510L355 435L400 400L428 400C434 460 422 510 409 545L330 530Z',B,SHIRT],['M434 400C442 452 480 452 489 400Z',D,SHIRT],['M446 474L474 477L458 517',B,0,10],
['M296 403C330 392 365 393 395 402C416 412 412 442 395 450C370 460 335 450 308 460L278 418Z',O],
['M255 434C225 436 208 460 212 480C216 505 240 522 262 516C285 518 298 500 296 478C290 455 275 436 255 434Z',C,0,0,'h2',-20],['M276 494C266 499 263 506 268 515','#b98552',0,5,'h2'],
['M283 411C268 411 255 420 251 433C270 440 285 460 294 476C308 475 313 465 314 455C305 435 296 420 283 411Z',B,0,0,'b2',-30]],
run2:[[T2,D,0,0,0,-30],['M100 370L232 370L231 431Q228 446 218 447Q222 462 218 473Q200 468 190 470Q194 495 191 518Q172 508 157 500Q160 520 157 540L100 540Z',C,T2,0,0,-30],
['M506 466C525 468 535 468 545 468L560 522C545 525 525 526 506 526Z',D],['M563 450C572 441 582 446 590 442C600 434 615 440 625 455C633 475 632 498 618 510C605 520 590 518 580 512C568 490 558 470 563 450Z',C,0,0,'h1',10],['M586 458C580 474 590 486 602 478','#b98552',0,5,'h1'],
['M562 462C552 464 545 468 541 469C540 490 546 512 560 522C570 522 578 516 584 514C572 498 562 480 562 462Z',B,0,0,'b1',10],
['M474 588C500 580 530 575 536 578C546 592 536 612 524 624C515 634 504 638 494 636L468 612Z',D],[S2F,R,0,0,'s2',15],['M418 640L437 640C441 658 447 668 452 673L498 673L495 710L435 710Z',C,S2F,0,'s2',15],['M450 606L476 606C484 616 496 620 510 620L508 634C490 638 470 634 456 622Z',C,S2F,0,'s2',15],
['M470 555L512 543C522 555 533 566 538 573L476 603Z',N],
['M400 600C415 585 445 575 462 582C474 595 474 612 466 624C456 636 440 642 430 640C420 634 404 630 398 618Z',O],[S2N,R,0,0,'s1',12],['M340 590L361 590C358 620 360 650 368 677L420 684L420 720L340 720Z',C,S2N,0,'s1',12],['M376 590L396 606C400 618 412 626 436 632L434 648C414 648 390 636 376 612Z',C,S2N,0,'s1',12],
['M348 520C346 550 350 565 360 575C375 590 388 604 396 611C404 598 420 590 440 584C455 580 468 578 475 578L514 543L500 525Z',B,0,0,0,-8],
[H2,Y],['M330 540L340 415L433 415C437 460 432 510 423 552L330 545Z',B,H2],['M428 425C438 466 500 466 510 425Z',D,H2],['M470 484L498 487L482 527',B,0,10],
['M394 432C380 422 365 420 355 424C335 434 315 445 300 462L280 484L334 506C345 495 360 485 380 480C400 474 410 455 408 445C406 438 400 434 394 432Z',O,0,0,0,25],
['M283 490C270 503 264 525 267 545C272 560 285 568 300 571C312 572 322 566 326 557C336 556 344 548 343 535C342 522 336 512 332 508Z',C,0,0,'h2',-10],['M327 557C318 550 319 541 325 536','#b98552',0,5,'h2'],
['M298 470C320 470 340 480 348 490C342 500 340 510 336 518C320 505 300 498 279 496C282 484 290 474 298 470Z',B,0,0,'b2',20]],
run3:[[T3,D,0,0,0,-38],['M140 350L266 350L267 408Q272 420 280 428Q262 428 249 427Q252 440 254 456Q236 452 221 450Q223 464 219 477Q202 470 187 464Q190 482 188 500L140 500Z',C,T3,0,0,-38],
['M444 600L483 572C497 584 507 598 514 614L472 648C462 630 450 614 444 600Z',D],[S3F,R,0,0,'s2',-25],['M610 600L615 660L490 715L464 692C500 678 528 664 541 652C542 636 548 624 558 612Z',C,S3F,0,'s2',-25],['M458 634L490 612L500 632C488 644 476 650 462 654Z',C,S3F,0,'s2',-25],
['M405 600L460 558C472 566 480 570 485 574C470 585 455 605 440 628C428 624 415 614 405 600Z',N],
['M325 596L345 620L382 632C372 648 355 656 342 657C334 647 326 640 322 632Z',D],[S3N,R,0,0,'s1',18],['M250 585L277 585C274 620 281 655 294 682L336 690L332 725L250 725Z',C,S3N,0,'s1',18],['M306 585L326 585L336 640C340 646 346 648 348 652L336 662C318 645 306 615 306 585Z',C,S3N,0,'s1',18],
['M335 530C332 560 326 585 323 602C338 618 365 636 390 637C400 622 400 610 406 602C425 592 445 580 462 560L440 535Z',B,0,0,0,8],
[H3,Y],['M315 565L340 480L400 470C404 510 398 540 388 570Z',B,H3],['M408 448C420 482 450 480 464 452Z',D,H3],
['M382 448C362 448 348 462 350 485C352 505 385 520 405 530C425 543 445 546 464 545L462 486C440 485 410 470 382 448Z',O,0,0,0,-65],
['M478 480C485 465 500 462 515 461C535 465 548 480 550 500C550 520 540 535 525 540C510 543 498 541 486 540C478 520 476 500 478 480Z',C,0,0,'h2',0],['M522 494C512 506 520 520 533 512','#b98552',0,5,'h2'],
['M481 479C470 480 460 481 457 486C454 505 458 530 468 545C478 545 485 541 492 540C483 520 479 500 481 479Z',B,0,0,'b2',5]]};
const E1='M356 112C342 135 338 180 342 205C345 225 350 240 354 240C370 215 395 192 420 180C412 155 385 125 356 112Z', E2='M530 122C515 135 508 155 505 185L548 200C547 170 541 140 530 122Z', EK='#5d3d31';
const NOSE='M602 313C608 306 626 305 634 311C641 317 638 328 629 332C619 336 608 332 603 325C600 320 600 316 602 313Z', F='#4d2f24';   // F: the one dark paper all features are cut from
const hollow=E=>[[E,'rgba(110,50,20,.16)',E,20],[E,'rgba(100,40,15,.2)',E,11],[E,'rgba(90,35,10,.28)',E,4]];
const HEADL=[[EAR2,D],['M440 60L600 60L564 166Q548 150 536 148Q520 128 496 142L470 150Z',EK,EAR2],[E2,C,EAR2],...hollow(E2),
['M314 235L307 315L345 315L350 265Z','#cf5a0d'],[EAR,O],['M280 40L470 40L428 128L396 152L366 132L330 176Q318 190 303 214Z',EK,EAR],[E1,C,EAR],...hollow(E1),
[HEAD,O,0,0,0,0],['M338 384C365 368 385 335 430 330C465 326 490 350 520 346C555 340 568 317 602 319L650 310L650 440L300 440Z',C,HEAD],
[HEAD,[606,322,74,'rgba(255,216,166,.8)','rgba(255,200,140,0)'],'M440 100L680 100L680 312L602 319C568 317 555 340 520 346C490 350 465 326 430 330Z',-1],
[NOSE,F,1],['M612 314.5Q619 311.5 626 314.5','rgba(255,235,215,.38)',0,4]];
const EARS=13;   // the first pieces of the head are the ears; a hat that hides them leaves these out
const cut=(a,c,b,w=4,t=4)=>{const f=d=>`M${a[0]} ${a[1]+d}Q${c[0]} ${c[1]+w+d} ${b[0]} ${b[1]+d}Q${c[0]} ${c[1]-w*.7+d} ${a[0]} ${a[1]+d}Z`;return [[f(1.8),'rgba(120,55,15,.28)',0,t+2.5],[f(0),F,0,-1],[f(0),F,0,t]];};
const open=(d,t)=>[[d,'rgba(120,55,15,.25)',0,6],[d,'#8a3029',HEAD,-1],...(t?[[t,'#e5806f',d,-1]]:[]),[d,'rgba(60,12,10,.35)',d,7],[d,F,0,3.6]];
const ball=(E,h)=>[[E,F,1],[E,[486,266,524,336,'rgba(38,18,12,.5)','rgba(140,88,52,.42)'],E,-1],...h.map(p=>[p,'#fff6ea',0,-1])];
const eye=ball(EYE,['M513 271C519 271 523 276 523 283C523 290 519 296 513 296C507 296 503 290 503 283C503 276 507 271 513 271Z']), shut=cut([481,313],[505,274],[529,315],4,5);
const FACES={
 froh:[cut([553,345],[577,381],[609,357],4.5,4.8),eye],
 lacht:[open('M553 345Q580 361 609 354C609 378 599 393 583 393C566 393 555 372 553 345Z','M556 398C560 376 584 372 604 386L600 402Z'),eye],
 grinst:[[['M554 346Q581 361 609 354C607 372 597 381 583 381C568 381 557 367 554 346Z','rgba(120,55,15,.25)',0,6],['M554 346Q581 361 609 354C607 372 597 381 583 381C568 381 557 367 554 346Z','#fff6ea',HEAD,-1],['M554 346Q581 361 609 354','rgba(120,60,30,.3)','M554 346Q581 361 609 354C607 372 597 381 583 381C568 381 557 367 554 346Z',7],['M554 346Q581 361 609 354C607 372 597 381 583 381C568 381 557 367 554 346Z',F,0,3.6]],eye],
 pustet:[open('M581 352C590 351 599 355 600 362C600 371 592 377 584 376C576 375 571 368 572 361C573 355 576 353 581 352Z'),eye],
 staunt:[open('M586 348C597 348 604 357 604 369C604 382 596 390 586 390C575 390 568 381 568 369C568 357 575 348 586 348Z','M566 396C570 378 598 376 606 392Z'),
  ball('M505 251C525 251 537 272 537 298C537 325 525 345 505 345C485 345 473 325 473 298C473 272 485 251 505 251Z',['M515 263C522 263 527 270 527 278C527 286 522 292 515 292C508 292 503 286 503 278C503 270 508 263 515 263Z','M493 314a5.5 6 0 1 0 .01 0Z'])],
 ehrgeizig:[cut([558,360],[584,378],[609,351],4,4.4),ball('M476 285Q506 290 534 309C531 327 520 339 505 339C488 339 477 322 476 300Z',['M514 304C519 305 523 307 526 310C526 315 521 319 516 319C511 318 509 313 510 309C511 306 512 305 514 304Z'])],
 autsch:[open('M557 379C559 361 570 353 584 353C598 353 606 362 605 375Q582 367 557 379Z'),[...cut([482,282],[506,291],[527,304],2.5,6),...cut([527,304],[506,316],[483,327],2.5,6)]],
 muede:[cut([568,373],[586,356],[605,369],3.4),cut([480,300],[505,334],[530,302],4,5)] };
const CLOSED={autsch:1,muede:1,ehrgeizig:1};
const GROW={h1:[598,458,'hand',26,58],b1:[594,460,'band',40,40],b2:[284,444,'band'],h2:[286,446,'hand'],s1:[300,588,'shoe',-10,30],s2:[498,628,'shoe']};
let tile;const card=()=>{ if(tile) return tile; let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647, c=document.createElement('canvas'),n=512;c.width=c.height=n;const g=c.getContext('2d'),I=g.createImageData(n,n),d=I.data;
  const amp=Array.from({length:32},()=>.65+r()*.6), wob=[r()*6,r()*6], low=Array.from({length:17*17},()=>r()); for(let i=0;i<17;i++){low[i*17+16]=low[i*17];low[16*17+i]=low[i];}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){ const u=x+1.6*Math.sin(y/n*Math.PI*4+wob[0]), p=((u/16)%32+32)%32, a=amp[p|0], w=Math.cos((p%1)*2*Math.PI);           // ridge every 16 px
    const fx=x/32,fy=y/32,ix=fx|0,iy=fy|0,tx=fx-ix,ty=fy-iy, L=(low[iy*17+ix]*(1-tx)+low[iy*17+ix+1]*tx)*(1-ty)+(low[(iy+1)*17+ix]*(1-tx)+low[(iy+1)*17+ix+1]*tx)*ty;
    let v=128+a*(w>0?3*w:5.5*w)+(L-.5)*16+(r()-.5)*9; if(r()<.005) v-=9; const i=(y*n+x)*4;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255; }
  g.putImageData(I,0,0);c.keep=1;return tile=c; };
const S=800,ox=20,oy=20, paint=(L,o={})=>{ const z=o.z||1.5, X0=o.box?-o.box[0]:ox, Y0=o.box?-o.box[1]:oy, mk=()=>{const c=document.createElement('canvas');c.width=(o.box?o.box[2]:S)*z;c.height=(o.box?o.box[3]:S)*z;return c;};
 let S2;const a=mk(),g=a.getContext('2d'),t=mk(),h=t.getContext('2d');
 const all=o.all||[-50,-50,900,900], place=(c,part)=>{c.setTransform(z,0,0,z,X0*z,Y0*z);if(Array.isArray(part))c.transform(...part);const G=GROW[part];if(G){const k=G[2]==='band'?1+((o.hand||1)-1)*.6:o[G[2]]||1;c.translate(G[0]+(k-1)*(G[3]||0),G[1]+(k-1)*(G[4]||0));c.scale(k,k);c.translate(-G[0],-G[1]);}c.lineCap=c.lineJoin='round';};
 const stamp=(c,dx,dy)=>{c.setTransform(1,0,0,1,0,0);c.drawImage(t,dx*z,dy*z);};
 for(const [d,col,clip,w,part,ang,ridge=1] of L){ const p=new Path2D(d), inside=typeof clip==='string';
  h.setTransform(1,0,0,1,0,0);h.globalCompositeOperation='source-over';h.clearRect(0,0,t.width,t.height);h.save();place(h,part);if(inside)h.clip(new Path2D(clip));h.fillStyle=h.strokeStyle=Array.isArray(col)?(col.length===5?(q=>{q.addColorStop(0,col[3]);q.addColorStop(1,col[4]);return q;})(h.createRadialGradient(col[0],col[1],0,col[0],col[1],col[2])):(q=>{q.addColorStop(0,col[4]);q.addColorStop(1,col[5]);return q;})(h.createLinearGradient(col[0],col[1],col[2],col[3]))):col;if(w>0){h.lineWidth=w;h.stroke(p);}else h.fill(p);   // w -1: plain fill without ridges or shadow
 h.restore();
  if(!w){ h.save();h.globalCompositeOperation='source-atop';place(h,part);
    const l=h.createLinearGradient(...(o.light||[150,60,520,700]));l.addColorStop(0,'rgba(255,240,200,.16)');l.addColorStop(.5,'rgba(255,240,200,0)');l.addColorStop(1,'rgba(80,20,0,.08)');h.save();h.setTransform(z,0,0,z,X0*z,Y0*z);h.fillStyle=l;h.fillRect(...all);h.restore();
    h.globalCompositeOperation='hard-light';h.globalAlpha=(Array.isArray(part)&&ang===0?.6:.95)*ridge;const f=h.createPattern(card(),'repeat');h.clip(p);if(inside)h.clip(new Path2D(clip));f.setTransform(new DOMMatrix().rotate(ang||0).scale(.98));h.fillStyle=f;h.fillRect(...all);h.globalAlpha=1;
    h.globalCompositeOperation='source-atop';const soft=(c,b,dx,dy,w)=>{h.save();h.setTransform(z,0,0,z,(X0-3000)*z,Y0*z);if(Array.isArray(part))h.transform(...part);h.shadowColor=c;h.shadowBlur=b*z;h.shadowOffsetX=(3000+dx)*z;h.shadowOffsetY=dy*z;h.strokeStyle='#000';h.lineWidth=w;h.stroke(p);h.restore();};
    if(typeof col==='string'&&col[0]==='#'){ const [R0,G0,B0]=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)),blue=B0>R0, plain=Math.max(R0,G0,B0)-Math.min(R0,G0,B0)<(TIER.plain||16);   // shade: darker and warmer, blue and green stay as they are, white gets a soft grey brown
      const dark=a=>plain?`rgba(${R0*.6|0},${G0*.53|0},${B0*.46|0},${a*.8})`:blue?`rgba(${R0*.3|0},${G0*.42|0},${B0*.6|0},${a})`:`rgba(${R0*.66|0},${G0*.4|0},${B0*.2|0},${a})`, light=a=>`rgba(${[R0,G0,B0].map(v=>Math.round(v+(255-v)*.6)).join()},${a})`, small=Array.isArray(part)&&ang===0;
      if(inside)soft(dark(.38),7,2,-2.5,3); else if(small){soft(dark(.42),13,3,-4,8);soft(light(.4),8,-2,3,3);} else {soft(dark(.5),24,5,-7,14);soft(light(.45),13,-4,5,6);} }
    h.globalCompositeOperation='source-atop';h.lineWidth=3;h.strokeStyle='rgba(255,236,200,.3)';h.save();h.translate(1.2,1.4);h.stroke(p);h.restore();h.strokeStyle=EDGE[0];h.save();h.translate(-.9,-1.1);h.lineWidth=2.4;h.setLineDash([]);h.globalAlpha=.55;h.stroke(p);h.restore();h.restore(); }
  if(!w){ g.save();g.globalCompositeOperation='source-atop';if(inside){place(g,part);g.clip(new Path2D(clip));} g.shadowColor=inside?EDGE[3]:EDGE[2];g.shadowBlur=(inside?4:15)*z;g.shadowOffsetX=(inside?0:-2)*z;g.shadowOffsetY=(inside?1.5:8)*z;stamp(g,0,0);g.restore();
    if(!inside){ const s=S2||(S2=mk()),q=s.getContext('2d');q.globalCompositeOperation='copy';q.drawImage(t,0,0);q.globalCompositeOperation='source-atop';q.fillStyle=EDGE[1];q.fillRect(0,0,s.width,s.height);g.setTransform(1,0,0,1,0,0);for(let i=4;i>0;i--)g.drawImage(s,-i*.7*z,i*.75*z); } }
  g.save();stamp(g,0,0);g.restore(); }
 return a; };
const faceOf=(f,only)=>{const b=f.endsWith('*'),n=b?f.slice(0,-1):f,F=FACES[n]||FACES.froh;return [...(only?[]:F[0]),...(b&&!CLOSED[n]?shut:F[1])];};
const FR=TIER.fr||16, r1=v=>Math.round(v*10)/10, TAU=Math.PI*2, wave=(t,lag=0)=>Math.cos((t-lag)*TAU);
const STEP=TIER.step||[[452,648,-12],[408,652,0],[362,647,12],[320,628,46],[294,596,80],[306,570,100],[370,578,80],[440,590,34],[500,602,-12],[498,628,-24]];
const RUSH=TIER.sprint||[[458,650,-10],[402,652,2],[350,646,18],[300,622,56],[268,580,92],[288,546,116],[372,560,84],[456,568,24],[518,584,-16],[512,622,-24]];
const mixK=(A,B,g)=>A.map((p,i)=>p.map((v,c)=>v+(B[i][c]-v)*g));
const along=(K,t)=>{const n=K.length,u=((t%1)+1)%1*n,i=u|0,f=u-i,p=[-1,0,1,2].map(d=>K[(i+d+n)%n]);return p[1].map((_,c)=>{const [a,b,d,e]=p.map(q=>q[c]);return b+.5*f*(d-a+f*(2*a-5*b+4*d-e+f*(3*(b-d)+e-a)));});};
const mat=(x,y,deg,sx=1,sy=1)=>{const a=deg*Math.PI/180,c=Math.cos(a),n=Math.sin(a);return [c*sx,n*sx,-n*sy,c*sy,x,y];};
const SM=TIER.smooth||1, tube=(p,q,e,w0,w1,from=0)=>{const c=[2*q[0]-(p[0]+e[0])/2,2*q[1]-(p[1]+e[1])/2].map((v,i)=>v*.86+(p[i]+e[i])/2*.14),at=t=>{const u=1-t,x=u*u*p[0]+2*u*t*c[0]+t*t*e[0],y=u*u*p[1]+2*u*t*c[1]+t*t*e[1],a=2*u*(c[0]-p[0])+2*t*(e[0]-c[0]),b=2*u*(c[1]-p[1])+2*t*(e[1]-c[1]),l=Math.hypot(a,b)||1;return {x,y,nx:b/l,ny:-a/l};};
 const A=[],B=[];if(!from){const k=at(0),w=w0/2;for(let j=0;j<=8*SM;j++){const g=Math.PI*(j/8/SM),X=-k.nx*Math.cos(g),Y=-k.ny*Math.cos(g),bx=k.ny,by=-k.nx;A.push([k.x+w*(X+bx*Math.sin(g)*1),k.y+w*(Y+by*Math.sin(g)*1)]);}}
 for(let i=0;i<=14*SM;i++){const t=from+(1-from)*i/14/SM,k=at(t),w=(w0+(w1-w0)*t)/2;A.push([k.x+k.nx*w,k.y+k.ny*w]);B.unshift([k.x-k.nx*w,k.y-k.ny*w]);}
 const inside=TIER.smooth?(()=>{const M=Array.from({length:41},(_,i)=>{const t=from+(1-from)*i/40,k=at(t);return [k.x,k.y,(w0+(w1-w0)*t)/2];});return v=>M.some(m=>Math.hypot(v[0]-m[0],v[1]-m[1])<m[2]-.6);})():0,O2=inside?[...A,...B].filter(v=>!inside(v)):[...A,...B];
 return {at,d:'M'+O2.map(v=>v.map(r1).join(' ')).join('L')+'Z'};};
const SHOE='M-35 -12C-20 -18 8 -18 22 -12C29 1 42 9 56 13C80 17 95 30 97 45C98 57 93 64 82 64L-27 64C-40 64 -45 53 -43 38C-41 20 -41 2 -35 -12Z';
const FIST='M-2 -29C6 -38 17 -43 28 -42C34 -42 38 -40 40 -36C47 -44 60 -44 69 -37C82 -27 87 -8 83 10C79 28 66 40 50 41C32 43 14 38 -2 29C-8 12 -8 -12 -2 -29Z', CURL='M41 -37C27 -35 25 -18 46 -16C28 -16 26 4 47 4C31 5 31 22 50 22',
  FISTN='M-2 -29C8 -38 24 -43 40 -42C57 -42 71 -37 74 -27C76 -20 73 -14 67 -12C76 -11 83 -3 84 7C85 23 72 37 54 40C34 44 14 38 -2 29C-8 12 -8 -12 -2 -29Z', CURLN='M69 -12C59 -5 48 -8 45 -19', BAND='M-16 -26C-8 -31 2 -34 9 -33C4 -12 4 12 9 33C1 34 -8 31 -16 26C-20 10 -20 -10 -16 -26Z';
const INK='rgba(120,62,24,.6)';
const shoe=(m,c,a)=>[[SHOE,c,0,0,m,a],['M62 0C52 18 53 36 61 52L120 52L120 -10Z',CAP,SHOE,0,m,a],['M-70 47C-10 51 50 51 120 46L120 90L-70 90Z',SOLE,SHOE,0,m,a],['M-46 47.5C-10 51 50 51 98 47',INK,SHOE,2.4,m],['M-50 -28L38 -28L25 -5C8 3 -16 3 -44 -3Z',CAP,SHOE,0,m,a],
 ['M33 7L20 23M47 14L35 31','rgba(90,10,0,.35)',SHOE,9,m],['M34 5L21 21M48 12L36 29',W,SHOE,6.5,m]];
const small=m=>TIER.glove?m.map((v,i)=>i<4?v*TIER.glove:v):m;   // smaller gloves for animals with small hands
const hand=(m0,near)=>{if(TIER.paw)return TIER.paw(small(m0),near);const m=small(m0),f=near?FISTN:FIST,l=near?CURLN:TIER.curl||CURL;return [[f,C,0,0,m,0],[l,FOLD[0],f,12,m],[l,FOLD[1],f,7,m],[l,FOLD[2],f,2.8,m],...(TIER.fingers&&near?TIER.fingers.flatMap(d=>[[d,FOLD[0],f,9,m],[d,FOLD[1],f,5,m],[d,FOLD[2],f,2.4,m]]):[]),[BAND,BD,0,0,m,0]];};
const [HOP,HOPG,SINK]=TIER.hop||[26,8,5], air=(t,g=0)=>-(HOP+HOPG*g)*Math.pow(Math.max(0,wave(2*t,.8)),1.3), bob=(t,g=0)=>SINK*wave(2*t,.3)+air(t,g);
const DROP=TIER.drop==null?14:TIER.drop, LEG=TIER.leg||57, GIVE=TIER.give||0, PUMP=TIER.pump||0, [NOD,NODG]=TIER.nod||[3,5], [UP,FORE]=TIER.arm||[45,43];   // the body sits lower on shorter legs; upper arm and forearm
const DASH=TIER.dash, dash=g=>{const u=DASH?Math.min(1,Math.max(0,g*2-1)):0;return u*u*(3-2*u);};
const LEAN=TIER.lean||11, RUSHLEAN=TIER.rush||30,
 GAIT=TIER.gait, sway=GAIT||((t,g=0)=>{const d=dash(g),lean=LEAN+(RUSHLEAN-LEAN)*g+(d&&d*DASH.lean),a=lean*Math.PI/180,b=11*Math.PI/180;return {y:.5*bob(t,g)+1+DROP+5*g+134*(Math.cos(b)-Math.cos(a)), x:20+134*(Math.sin(a)-Math.sin(b)), nod:NOD+NODG*g+(d&&d*DASH.nod)+(.8+1.2*g)*wave(2*t,.45), lean:lean+1.2*wave(2*t,.3),...(d&&{long:[1+(DASH.long-1)*d,1+(DASH.long-1)*d],seat:TIER.sits.map((v,i)=>v+DASH.seat[i]*d),...(d>.6&&DASH.hands?{hands:DASH.hands}:{})})};});
const kneeOf=(hx,hy,ax,ay,sh,bow=1)=>{const dx=ax-hx,dy=ay-hy,L=LEG+GIVE*Math.max(0,Math.hypot(dx,dy)-2*LEG+14),d=Math.min(Math.hypot(dx,dy),L*2-.5),h=bow*Math.sqrt(L*L-d*d/4),l=Math.hypot(dx,dy)||1;return {h:[hx,hy],k:[(hx+ax)/2+dy/l*h,(hy+ay)/2-dx/l*h],a:[ax,ay],sh};},
 legOf=(t,hx,hy,g=0,K=STEP)=>{const [ax,y0,sh]=along(K,t);return kneeOf(hx,hy,ax,y0+air(t,g),sh);};
const armOf=(t,sx,sy,u,f,o,k=1)=>{const q=o?o[2]:0,a=((u[0]+u[1]*wave(t+PUMP))*(1-q)+(q&&o[0]*q))*Math.PI/180,b=((f[0]+f[1]*wave(t+PUMP,.03))*(1-q)+(q&&o[1]*q))*Math.PI/180,e=[sx+UP*k*Math.sin(a),sy+UP*k*Math.cos(a)],w=[e[0]+FORE*k*Math.sin(b),e[1]+FORE*k*Math.cos(b)];return {s:[sx,sy],e,w,deg:90-b*180/Math.PI};};
const TAILR='M137 302C150 302 150 320 168 336C195 357 225 357 250 370C282 384 306 416 334 446C352 464 384 474 396 492C404 510 392 528 368 531C330 536 290 566 225 562C165 550 125 510 108 455C97 410 102 360 120 325C126 312 130 302 137 302Z';
const SHIRTR='M395 408L486 414Q500 415 500 428C500 462 501 496 493 526Q488 544 470 545C424 545 374 533 338 514Q321 504 326 489C331 472 345 455 355 440Z';
const hull=P=>{P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const X=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),half=Q=>{const h=[];for(const p of Q){while(h.length>1&&X(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p);}h.pop();return h;};return 'M'+[...half(P),...half(P.slice().reverse())].map(v=>v.map(r1).join(' ')).join('L')+'Z';};
const bend=(d,m,deg)=>d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g,(_,a,b)=>{const x=+a,y=+b,q=Math.min(1.25,Math.max(0,(350-x)/240)),w=deg*q*q*Math.PI/180,c=Math.cos(w),n=Math.sin(w),X=350-c*(350-x)-n*(y-500),Y=500-n*(350-x)+c*(y-500);return r1(m[0]*X+m[2]*Y+m[4])+' '+r1(m[1]*X+m[3]*Y+m[5]);});
const ring=(x,y,a,b=a,n0=36)=>{const n=n0*SM;return Array.from({length:n},(_,i)=>[x+a*Math.cos(i/n*TAU),y+b*Math.sin(i/n*TAU)]);};
const HIPS=TIER.hips||[405,515,77,37], shorts=(T,h,on,hip=HIPS,to=.6)=>{const o=T.at(to),dx=o.x-h[0],dy=o.y-h[1]+10,l=Math.hypot(dx,dy)||1,u=dx/l,v=dy/l,w=24,c=[o.x-u*3,o.y-v*3];
 return hull([...ring(...hip).map(p=>on(...p)),...ring(c[0]-v*w,c[1]+u*w,15,15,20),...ring(c[0]+v*w,c[1]-u*w,15,15,20),...ring(c[0]+u*1,c[1]+v*1,19,19,20)]);};
const torso=(t,g=0,still)=>{const w=sway(t,g,still),y=GAIT?w.y:r1(bob(t,g)+DROP+5*g),q=w.lean*Math.PI/180,co=Math.cos(q),si=Math.sin(q);return [co,si,-si,co,(GAIT?w.x:0)+410-410*co+530*si,y+530-530*co-410*si];};
const shirt=(body,lean,cut,now)=>{const nr=lean*(TIER.numlean||.3)*Math.PI/180,nc=Math.cos(nr),ns=Math.sin(nr),nx=body[0]*461+body[2]*491+body[4],ny=body[1]*461+body[3]*491+body[5], num=[nc,ns,-ns,nc,nx-nc*461+ns*491,ny-ns*461-nc*491];
 return {num,S1:(TIER.shirt?TIER.shirt({SHIRTR,num,cut,now}):[[SHIRTR,Y],['M290 570L290 400L400 380L430 400C436 460 424 510 408 570Z',B,SHIRTR],['M345 440C356 470 372 478 394 478C392 505 386 530 378 560L334 550L322 500Z',W,SHIRTR],['M322 480L346 455C340 480 337 500 336 530L318 520Z',B,SHIRTR],
  ['M376 392a39 42 0 1 0 .01 0Z',C,SHIRTR],['M376 399a32 35 0 1 0 .01 0Z',D,SHIRTR],['M430 396C440 456 484 456 493 396Z',C,SHIRTR],['M437 396C446 446 478 446 486 396Z',D,SHIRTR],
  ['M461 466a24 25 0 1 0 .01 0Z',W,SHIRTR],['M451 480L472 480L458 505',B,0,7.5,num]]).map(l=>[l[0],l[1],l[2]||0,l[3]||0,l[4]||body,0])};};
const stripe=(T,sh,on,at,dx=-5)=>{const e=T.at(.68),p=on(...(at||TIER.strip||[362,498])),c=[(p[0]+e.x)/2-7,(p[1]+e.y)/2-2];if(TIER.stripto&&e.x-p[0]>TIER.stripto)return ['M0 0Z',STR,sh,0,0,0];return [tube(p,c,[e.x+dx,e.y+3],13,13,.01).d,STR,sh,0,0,0];};
const [SHN,SHF]=TIER.shoulders||[[376,432],[478,438]], [WN,WF]=TIER.armw||[[56,46],[52,44]];
const ARMS=TIER.arms||{near:[[-30,-10,66,12],[42,-4,74,8]],far:[[-8,-14,62,10],[68,-4,60,10]]}, at2=(p,g)=>[p[0]+p[1]*g,p[2]+p[3]*g], swings=(w,j,g)=>{const a=at2(ARMS[w][j],g),d=dash(g);return d?a.map((v,i)=>v+(DASH[w][j*2+i]-v)*d):a;};
const runFrame=(i,g=0,x={})=>{ const t=i/FR,s=sway(t,g,x.still),y=r1(bob(t,g)+DROP+5*g),K=mixK(STEP,RUSH,g),body=torso(t,g,x.still),[co,si]=body, on=(X,Y)=>[co*X-si*Y+body[4],si*X+co*Y+body[5]];   // the upper body leans forward around the hip
 const N1=GAIT?kneeOf(...s.hips[0],...s.near):legOf(t,408,536+y,g,K),F1=GAIT?kneeOf(...s.hips[1],...s.far):legOf(t+.5,424,536+y,g,K.map((p,n)=>[p[0],p[1]+(n>3&&n<7?14*g+6:0),p[2]-(n>3&&n<7?14*g:0)])),A=GAIT?armOf(t,...on(...s.shoulders[0]),...s.arms.near.map(v=>[v,0]),x.near,s.long&&s.long[0]):armOf(t+.5,...on(...SHN),swings('near',0,g),swings('near',1,g),x.near,s.long&&s.long[0]),Z=GAIT?armOf(t,...on(...s.shoulders[1]),...s.arms.far.map(v=>[v,0]),x.far,s.long&&s.long[1]):armOf(t,...on(...(DASH?SHF.map((v,i)=>v+DASH.back[i]*dash(g)):SHF)),swings('far',0,g),swings('far',1,g),x.far,s.long&&s.long[1]);
 const tn=tube(N1.h,N1.k,N1.a,64,52,.42),tf=tube(F1.h,F1.k,F1.a,62,50,.42),an=tube(A.s,A.e,A.w,...WN),af=tube(Z.s,Z.e,Z.w,...WF);
 const w=-3-2*g+(4.5+2.5*g)*wave(2*t,.55), a=w*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),px=345,py=515,tail=[ca,sa,-sa,ca,px-ca*px+sa*py,py-sa*px-ca*py+y];
 const TB=(6+3*g)*wave(2*t,.85)-2*g, TL=bend(TAILR,tail,TB);
 const {S1,num}=shirt(body,s.lean,0,GAIT&&s);
 const TW=s.twist||[0,0], HL=s.heel, at4=(p,deg,h)=>[p[0]+h*Math.cos(deg*Math.PI/180),p[1]+h*Math.sin(deg*Math.PI/180)], palm=(n,m)=>s.hands&&s.hands[n]?window.POSEN.glove(s.hands[n],m,n?0:1):hand(m,n?s.palm:1);
 const [RN,RF2]=s.ring||[], SF=shorts(tf,F1.h,on,RF2,s.to), SN=shorts(tn,N1.h,on,RN,s.to), [sn,sf]=s.shoe||[[1.02,1.02],[.98,.98]], gk=s.grip||1, arm=[[an.d,O],...palm(0,mat(...(HL?at4(A.w,A.deg+TW[0],HL[0]):A.w),A.deg+TW[0]))], fist=palm(1,mat(...(HL?at4(Z.w,Z.deg+TW[1],HL[1]):Z.w),Z.deg+TW[1],gk,gk));
 const LG=TIER.legs&&TIER.legs({near:N1,far:F1,on,s});   // an animal without shorts and shoes brings its own legs
 const out=[
  ...(s.over===2?[]:[[af.d,D]]),...(s.over?[]:fist),
  ...(LG?LG.far:[[tf.d,D],...shoe(mat(...F1.a,F1.sh,...sf),RF,0),[SF,N,0,0,0,6]]),
  ...(s.over===2?[[af.d,D]]:[]),   // s.over 2: the whole far arm lies in front of the far leg
  ...(TIER.tail?TIER.tail(body,GAIT?s.wag:TB,s):[[TL,D,0,0,0,-38],[bend(BODY.run1[1][0],tail,TB),C,TL,0,0,-38]]),   // the tail lies between the two legs
  ...(LG?LG.near:[[tn.d,O],...shoe(mat(...N1.a,N1.sh,...sn),R,0),[SN,B,0,0,0,0],stripe(tn,SN,on,s.strip,s.stripx)]),...S1,...(s.over?fist:[]),
  ...arm]; out.grip=arm; out.on=on; out.first=1+(s.over?0:fist.length); out.second=(s.over===2?0:1)+(s.over?0:fist.length)+(LG?LG.far.length:0); out.k={body,num,tail,TB,far:15,N1,F1,A,Z}; return out; };
const done={}, once=(k,f)=>done[k]||(done[k]=f());
PAPPE=window.PAPPE={FR,raw:{tube,mat,shoe,hand,small,shorts,shirt,stripe,hull,ring,r1,TAILR,TIP:BODY.run1[1][0],BAND,INK,runFrame,HEADL,EARS,bend,faceOf,paint,card,EYE,HEAD,F,FOLD,SHIRTR,col:{O,D,C,W,B,N,Y,R,RF,NF,BD,CAP,SOLE,STR}},torso,eyes:f=>once('e'+f,()=>paint(faceOf(f,1))),step:TIER.stride||.47,sway,air,bob,run:(i,g=0,x)=>g||x?paint(runFrame(i,g,x)):once('r'+i,()=>paint(runFrame(i))),runOnce:(i,g,x)=>paint(runFrame(i,g,x)),faces:Object.keys(FACES),S,ox,oy,unit:1.518/(TIER.body||1),mid:379.5,ground:713.5,neck:TIER.neck||[453,396.2],poses:Object.keys(BODY),has:p=>!!BODY[p],
 body:p=>once('b'+p,()=>paint(BODY[p])), head:(f,bare)=>once('h'+f+(bare?'-':''),()=>paint([...(bare?HEADL.slice(EARS):HEADL),...faceOf(f)]))};
})();
(()=>{
const {HEADL,EARS,paint,EYE,HEAD,F}=PAPPE.raw, r=v=>Math.round(v*10)/10, P=p=>r(p[0])+' '+r(p[1]), BOX=[270,24,392,430], RAD=Math.PI/180, one=[1,0,0,1,0,0];
const down=(d,y,x=0)=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,a,b)=>r(+a+x)+' '+r(+b+y));
const oval=(x,y,a,b)=>`M${r(x-a)} ${r(y)}C${r(x-a)} ${r(y-b*.56)} ${r(x-a*.56)} ${r(y-b)} ${r(x)} ${r(y-b)}C${r(x+a*.56)} ${r(y-b)} ${r(x+a)} ${r(y-b*.56)} ${r(x+a)} ${r(y)}C${r(x+a)} ${r(y+b*.56)} ${r(x+a*.56)} ${r(y+b)} ${r(x)} ${r(y+b)}C${r(x-a*.56)} ${r(y+b)} ${r(x-a)} ${r(y+b*.56)} ${r(x-a)} ${r(y)}Z`;
const line=(K,w0=6.8,w1=4.6,H=HEAD)=>{const n=K.length,Q=[];for(let i=0;i<n-1;i++){const p=[-1,0,1,2].map(d=>K[Math.max(0,Math.min(n-1,i+d))]);for(let j=0;j<6;j++){const f=j/6;Q.push([0,1].map(c=>{const [a,b,d,e]=p.map(q=>q[c]);return b+.5*f*(d-a+f*(2*a-5*b+4*d-e+f*(3*(b-d)+e-a)));}));}}Q.push(K[n-1]);
 const A=[],B=[],m=Q.length;Q.forEach((q,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(m-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(b[1]-a[1])/l,y=-(b[0]-a[0])/l,w=(w0+(w1-w0)*i/(m-1))/2;A.push([q[0]+x*w,q[1]+y*w]);B.unshift([q[0]-x*w,q[1]-y*w]);});
 const ends=(p,q)=>{const a=(q[0]-p[0])*.66,b=(q[1]-p[1])*.66;return 'C'+P([p[0]+b,p[1]-a])+' '+P([q[0]+b,q[1]-a])+' '+P(q);};   // round caps
 const d='M'+A.map(P).join('L')+ends(A[m-1],B[0])+'L'+B.map(P).join('L')+ends(B[m-1],A[0])+'Z';return [[down(d,1.7),'rgba(255,243,222,.5)',H,-1],[d,'#5a3320',H,-1]];};
const hole=(d,t,b,[x,y,a,c])=>[[down(d,.7,.3),'rgba(255,241,216,.42)',0,2.6],[d,[x,t,x,b,'#520c0b','#86201a'],0,-1],[oval(x,y,a,c),[x,y-c,x,b,'#df6c58','#d05242'],d,-1],[down(d,2.6),'rgba(35,4,4,.4)',d,6.5]];
const LACHT=hole('M544.4 346.6C555 352 574 355.4 591.6 354.2C595.6 353.9 597.2 355.8 596 359.6C590.8 375.6 578 392 561 392C547.4 392 540.6 374 540 352.6C539.8 347.2 541.4 345 544.4 346.6Z',346,392,[553,393,23,21]);
const eye=(E,...h)=>[[E,F,0,0,one,0],[E,[488,262,522,338,'rgba(38,18,12,.55)','rgba(146,92,54,.5)'],E,-1],...h.map(p=>[p,'#fff6ea',0,-1])], arc=(d,w=8)=>[[d,'rgba(120,55,15,.25)',0,w+2.5],[d,F,0,w]];
const EYES={ auf:eye(EYE,oval(513,283,9.5,12.5)), gross:eye(oval(505,298,32,46),oval(516,277,11.5,14.5),oval(493,320,5,6)), froh:arc('M479 314C484 286 526 286 531 314',8.5), zu:arc('M480 300C486 318 524 318 530 300'),
 vor:eye(EYE,oval(518,287,9.5,12.5)), autsch:arc('M482 283L526 303L483 326',8.5), hoch:eye(EYE,oval(516,277,9.5,12.5)) };
const SMILE=line([[579,365.2],[583.8,368],[590.8,370.2],[600.4,370.8],[611.4,369],[626,364.8]],6.2,4.4);
const PUFF=hole('M580 357C587.6 357 592.4 362.4 592.4 369.4C592.4 377 587 382.6 579.6 382.6C572 382.6 567 377 567 369.8C567 362.6 572.4 357 580 357Z',357,383,[578.6,384,11.5,11.5]);
const M={
 froh:{mouth:SMILE,eye:'auf'}, zufrieden:{mouth:SMILE,eye:'froh'},
 lacht:{mouth:LACHT,eye:'auf',ears:[2,3]}, jubelt:{mouth:LACHT,eye:'froh',ears:[2,3]},
 staunt:{mouth:hole('M575 348.5C584.5 348.5 590.4 357 591.8 369C593.2 382 586.5 393 575 393C563.5 393 556.8 382 558.2 369C559.6 357 565.5 348.5 575 348.5Z',348,393,[574,393,16.5,20.5]),eye:'gross',ears:[4,6]},
 pustet:{mouth:PUFF,eye:'auf',ears:[-6,-5]},
 autsch:{mouth:hole('M521 380.5C518.6 359 540 344 561.4 344.6C581.6 345.2 592.4 358.6 591 375.4C590 385.6 583 390 572.6 387C557.2 382.6 542.6 382.8 531.2 387.2C525 389.4 521.4 386.4 521 380.5Z',344,389,[541,392,31,25]),eye:'autsch',ears:[-15,-12]},
 ehrgeizig:{mouth:SMILE,eye:'vor',ears:[-17,-14]},
 muede:{mouth:hole('M580.1 353.8C589.6 353.8 595.6 360.5 595.6 369.3C595.6 378.8 588.8 385.8 579.6 385.8C570.1 385.8 563.8 378.8 563.8 369.8C563.8 360.8 570.6 353.8 580.1 353.8Z',354,386,[578.3,387.5,14.4,14.4]),eye:'zu',ears:[-17,-14]},
 denkt:{mouth:line([[580,366.8],[586,369.4],[595,370],[607,367.4]],6,4.6),eye:'hoch',ears:[0,5]} };
const turnD=(d,x,y,deg)=>{const a=deg*RAD,c=Math.cos(a),n=Math.sin(a);return d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g,(_,p,q)=>P([x+c*(p-x)-n*(q-y),y+n*(p-x)+c*(q-y)]));};
const turned=(L,x,y,deg)=>deg?L.map(l=>[turnD(l[0],x,y,deg),l[1],typeof l[2]==='string'?turnD(l[2],x,y,deg):l[2],...l.slice(3)]):L;
const HAIR='C416 163 408 147 396 133C401 128 406 124 409 117C424 130 438 146 453 160Z', JOIN=HEADL[6][0], bend=(p,a)=>turnD(p,425,172,a);
if(!HEAD.endsWith(HAIR)||JOIN!=='M314 235L307 315L345 315L350 265Z')throw new Error('gesicht.js: the outline of the head has changed');
const hair=a=>a?HEAD.slice(0,-HAIR.length)+`C${bend('416 163',a*.4)} ${bend('408 147',a)} ${bend('396 133',a)}C${bend('401 128',a)} ${bend('406 124',a)} ${bend('409 117',a)}C${bend('424 130',a)} ${bend('438 146',a*.5)} 453 160Z`:HEAD;
const join=a=>a<0?`M${bend('314 235',a)}Q${bend('311 275',a*.55)} 307 315L345 315L${bend('350 265',a)}Z`:JOIN;
const near=(d,x,y,s)=>d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g,(_,a,b)=>P([x+(a-x)*s,y+(b-y)*s])), NOSE=HEADL.slice(-2).map((l,i)=>[near(l[0],612,316,.84),i?'rgba(255,235,215,.2)':l[1],l[2],i?3:l[3],...l.slice(4)]);
const STILL=/froh|zu|autsch/, eyesOf=(f,blink)=>{const m=M[f]||M.froh;return blink&&!STILL.test(m.eye)?EYES.zu:EYES[m.eye];};
const BAND='M321 271C352 247 396 229 440 219C486 209.6 534 207 571 212.6C577 221 582 236 586 253C583 257 576 255.6 568 254.4C530 248.6 494 249.4 455 257.6C408 268 364 287 329.6 309C322 303 317.6 281 321 271Z';
const layers=(f,blink,bare,band)=>{const m=M[f]||M.froh,e=m.ears||[0,0],H=HEADL,O=hair(e[0]);return [...(bare?[]:[...turned(H.slice(0,6),e[1]<0?556:470,e[1]<0?196:172,e[1]),[join(e[0]),...H[6].slice(1)],...turned(H.slice(7,EARS),425,172,e[0])]),...H.slice(EARS,-2).map(l=>l.map(v=>v===HEAD?O:v)),...(band===2?blue(BAND):[]),...NOSE,...m.mouth,...eyesOf(f,blink)];};
const done={},once=(k,f)=>done[k]||(done[k]=f()),boxed=c=>(c.box=BOX,c), old={head:PAPPE.head,eyes:PAPPE.eyes}, plain=n=>n.replace(/[*!~#]/g,''), pick=(n,f,g)=>n.startsWith('alt:')?f(n.slice(4)):once(n,()=>g(plain(n),n.includes('*')));
const along=B=>{const p=new Path2D(B),g=document.createElement('canvas').getContext('2d'),n=B.match(/-?[\d.]+/g).map(Number),X=n.filter((_,i)=>i%2===0),Y=n.filter((_,i)=>i%2),a=Math.min(...X),b=Math.max(...X),t=Math.min(...Y),u=Math.max(...Y),A=[];
 for(let i=0;i<=28;i++){const x=a+(b-a)*(.03+.94*i/28);let lo=0,hi=0;for(let y=t-4;y<u+4;y+=.5)if(g.isPointInPath(p,x,y)){lo=lo||y;hi=y;}if(lo)A.push([x,(lo+hi)/2,hi-lo]);}return A;};
const blue=B=>{const A=along(B),q=A.slice(3,-3),h=q.reduce((s,p)=>s+p[2],0)/q.length*.17,f=q[0],e=q.at(-1),M=[[f[0]-60,f[1]-60*(q[2][1]-f[1])/(q[2][0]-f[0])],...q,[e[0]+60,e[1]+60*(e[1]-q.at(-3)[1])/(e[0]-q.at(-3)[0])]];
 return [[B,'#2a9fd8',0,0,0,80],['M'+M.map(p=>P([p[0],p[1]-h])).join('L')+'L'+M.reverse().map(p=>P([p[0],p[1]+h])).join('L')+'Z','#f3f0e8',B,0,0,80]];};
GESICHT=window.GESICHT={raw:{line,hole,oval,arc,down,turned,turnD,along,blue},BAND,HEAD,moods:Object.keys(M),M,line,layers,box:BOX,blinks:f=>!STILL.test(M[f]?.eye||''),
 on(){PAPPE.head=(n,bare)=>n.startsWith('alt:')?old.head(n.slice(4),bare):once(n.replace(/[!~]/g,'')+(bare?'-':''),()=>boxed(paint(layers(plain(n),n.includes('*'),bare,n.includes('#')?2:1),{box:BOX})));const e=(f,b)=>boxed(paint(eyesOf(f,b),{box:BOX}));PAPPE.eyes=n=>n.startsWith('alt:')?old.eyes(n.slice(4)):once('e'+n,()=>e(plain(n),n.includes('*')));}};
})();
(()=>{
const {tube,mat,shoe,hand,small,shirt,stripe,hull,ring,bend,TAILR,TIP,BAND,INK,FOLD,paint,r1,col:{O,D,C,W,B,N,Y,R,RF,NF,BD,CAP,SOLE,STR}}=PAPPE.raw, RAD=Math.PI/180, TIER=window.TIER||{};
const OPEN=F=>{const c=[36,0],R=35,all=[...F,[180,40,56]],at=th=>{let m=R;for(const [a,l,w] of all){const d=(th-a)*RAD,h=w/2,q=l-h,co=Math.cos(d),si=Math.abs(Math.sin(d));if(co<=0)continue;const side=si>1e-6?h/si:1e9;let r=side*co<=q?side:(()=>{const k=h*h-q*q*si*si;return k<0?0:q*co+Math.sqrt(k);})();m=Math.max(m,r);}return m;};
 const S=[];for(let t=0;t<360;t+=4){let v=0,n=0;for(let k=-4;k<=4;k++){v+=at(t+k*1.3);n++;}S.push([c[0]+v/n*Math.cos(t*RAD),c[1]+v/n*Math.sin(t*RAD)]);}
 const M=S.map((p,i)=>{const q=S[(i+1)%S.length];return [(p[0]+q[0])/2,(p[1]+q[1])/2];});return 'M'+M[M.length-1].map(r1).join(' ')+S.map((p,i)=>'Q'+p.map(r1).join(' ')+' '+M[i].map(r1).join(' ')).join('')+'Z';};
const FAR=OPEN([[-82,60,27],[-30,67,28],[2,70,28],[34,66,28]]), NEAR=OPEN([[82,60,27],[30,67,28],[-2,70,28],[-34,66,28]]);
const FLATH='M4 -27C10 -31 15 -36 18 -42C22 -53 40 -56 45 -45C48 -38 45 -32 43 -28C53 -32 66 -34 76 -33C91 -32 94 -16 82 -12C97 -11 99 9 85 12C94 15 91 32 76 34C60 37 42 36 28 33C18 31 9 29 4 27C0 10 0 -10 4 -27Z', FLATL=['M83 -12C75 -10 65 -9 57 -10','M86 12C78 12 67 12 58 11','M43 -28C40 -24 36 -21 32 -19'];
const MITT='M2 -26C9 -29 15 -35 20 -43C27 -54 43 -55 47 -46C50 -40 47 -34 43 -30C60 -32 79 -28 89 -18C98 -8 98 7 89 15C78 25 61 28 44 29C28 30 14 29 3 27C-1 10 -2 -10 2 -26Z', MITTL=['M44 -29C41 -24 37 -21 32 -19','M93 -3C86 -4 79 -4 72 -3'];
const BALL='M-1 27C-6 10 -5 -12 0 -27C10 -37 24 -43 40 -44C58 -45 76 -40 87 -29C95 -21 98 -10 97 1C100 8 99 18 93 24C92 34 85 43 74 46C64 51 52 51 44 48C28 48 10 40 -1 27Z';
const mirror=d=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,a,b)=>a+' '+(-b));
const LEAN='M386 640C386 658 383 676 379 692C378 702 386 708 393 707C399 712 408 712 414 709C421 713 431 710 436 703C441 701 445 696 449 691C456 696 467 695 471 687C473 675 463 663 455 653C450 646 449 642 447 636Z', LEANF=['M410 660C410 676 407 690 402 702','M426 660C429 676 428 690 423 703','M447 657C453 668 452 680 448 689'];
const FLAT='M480 638C484 654 486 668 484 680C484 688 491 689 497 686C506 682 511 675 516 669C528 678 546 684 562 684C574 683 577 670 569 659C557 645 544 637 532 624Z', FLATF=['M514 652C532 657 550 666 566 674'];
const LAY='M-25 -2C-26 10 -23 22 -18 31C-14 40 -8 48 -1 56C3 63 9 69 16 67C22 66 25 61 24 55C27 62 33 67 40 66C48 65 53 60 51 52C55 57 62 59 67 55C73 51 72 44 67 39C73 39 76 33 73 27C69 18 57 10 46 5C38 1 32 -3 27 -6Z', LAYL=['M14 32C19 40 23 48 24.6 56','M36 27C43 35 49 44 51.4 53','M47 18C55 24 62 31 67 39'],
 LAYF='M-23 -2C-25 10 -24 21 -20 30C-18 41 -16 50 -11 55C-5 60 4 58 7 50C9 43 9 36 8 31C15 40 24 48 33 54C40 59 49 59 52 51C57 54 65 52 68 45C74 43 76 36 72 29C66 19 53 11 42 5C35 1 30 -3 26 -6Z', LAYFL=['M34 31C42 36 48 43 52 51','M48 22C56 28 63 36 68 45'];
const fold=(d,m,c)=>[[d,FOLD[0],c,11,m],[d,FOLD[1],c,6.5,m],[d,FOLD[2],c,2.6,m]];
const ONE=[1,0,0,1,0,0], glove=(kind,m0,near)=>{ const m=small(m0); if(kind==='open'){const f=near?NEAR:FAR,q=near?1:-1;return [[f,C,0,0,m,0],...[`M20 ${22*q}C27 ${12*q} 36 ${9*q} 44 ${11*q}`,`M86 ${17*q}C79 ${15*q} 72 ${13*q} 66 ${11*q}`,`M85 ${-20*q}C78 ${-17*q} 72 ${-14*q} 66 ${-11*q}`].flatMap(d=>fold(d,m,f)),[BAND,BD,0,0,m,0]];}
 if(kind==='flat')return [[FLATH,C,0,0,m,0],...FLATL.flatMap(d=>fold(d,m,FLATH)),[BAND,BD,0,0,m,0]];
 if(kind.startsWith('mitt')){const g=kind[4]?mirror:d=>d,f=g(MITT);return [[f,C,0,0,m,0],...MITTL.flatMap(d=>fold(g(d),m,f)),[BAND,BD,0,0,m,0]];}
 if(kind==='ground')return [[near?LEAN:FLAT,C,0,0,ONE,0],...(near?LEANF:FLATF).flatMap(d=>fold(d,ONE,near?LEAN:FLAT)),[BAND,BD,0,0,m,0]];
 if(kind==='lay'){const q=[near?1:.95,0,0,near?1:.95,m0[4],m0[5]],f=near?LAY:LAYF;return [[f,C,0,0,q,0],...(near?LAYL:LAYFL).flatMap(d=>fold(d,q,f)),[BAND,BD,0,0,m,0]];}
 if(kind==='down'){const q=[1,0,0,1,m0[4]-(near?412:501),m0[5]-(near?634:628)];return [[near?LEAN:FLAT,C,0,0,q,0],...(near?LEANF:FLATF).flatMap(d=>fold(d,q,near?LEAN:FLAT)),[BAND,BD,0,0,m,0]];}   // on the ground like 'ground', but wherever the wrist is
 if(kind[0]==='r'){const g=kind[1]?mirror:d=>d,f=g(BALL);return [[f,C,0,0,m,0],...['M30 47C26 30 34 19 47 19C60 20 68 32 66 49','M96 -14C85 -17 75 -17 65 -14','M97 8C89 5 81 5 73 7'].flatMap(d=>fold(g(d),m,f)),[BAND,BD,0,0,m,0]];}
 return hand(m0,kind==='thumb'); };
POSEN=window.POSEN={glove};
})();
(()=>{
const DIGIT={2:'M-16.5 -16C-15 -35 17 -36 16.6 -14C16 3 -11 13 -17.6 27L18.6 27',3:'M-17 -17C-11 -27 14 -28 14 -13C14 -3.5 4 -1.3 -4 -1.3C5 -1.3 17 1.8 17 13.6C17 30 -10 31 -18 17.6',4:'M5.6 -26.5L-16 7.8L18.4 7.8M5.6 -26.5L5.6 26.5',5:'M11.5 -23L-9.6 -23L-12 -2.6C-7.7 -7 -3 -8.9 1.5 -8.9C11 -8.9 15.8 -1.9 15.8 7.4C15.8 18.5 8.5 25 -1.5 25C-8 25 -13 23 -16 18.5',
 8:'M-10.6 -14.6C-10.6 -29 10.6 -29 10.6 -14.6C10.6 0 -10.6 0 -10.6 -14.6ZM-13 13.4C-13 -5 13 -5 13 13.4C13 32 -13 32 -13 13.4Z'};
const kit=(a,m)=>{const {map,flip,both,ov,up,L,H,arc,hollow,K,M,one}=a,o=M-m,s=d=>map(d,(x,y)=>[x+o,y]),u=d=>up(s(d));
 const k={o,s,u,sym:(x0,y0,S)=>both(x0+o,y0,S.map(v=>v.map((n,i)=>i%2?n:n+o))),ov:(x,y,p,q)=>ov(x+o,y,p,q),right:(d,r)=>up(r?s(d):flip(s(d))),line:(P,p,q)=>L(P.map(v=>[v[0]+o,v[1]]),p,q),hole:(d,t,b,[x,y,w,h])=>H(s(d),t,b,[x+o,y,w,h]),arc:(d,w)=>arc(s(d),w),
  num:(n,x,y,q,w,c,sh)=>{const p=(e,f)=>map(DIGIT[n],(g,h)=>[(x+o+g*q)*K+e,(y+h*q)*K+f]);return [...(sh?[[p(1.6,2.4),sh,0,w+1.6,one]]:[]),[p(0,0),c,0,w,one]];},
  turn:(d,deg,at)=>map(d,(x,y)=>{const r=deg*Math.PI/180,c=Math.cos(r),n=Math.sin(r);return [at[0]+c*(x-at[0])-n*(y-at[1]),at[1]+n*(x-at[0])+c*(y-at[1])];}),
  tooth:(x,y,w,h)=>[u(`M${x} ${y}L${x+w} ${y}L${x+w} ${y+h-2}C${x+w} ${y+h+.6} ${x} ${y+h+.6} ${x} ${y+h-2}Z`),'#fffaf0',0,-1],
  two:(m1,e,f)=>[...f(m1-e,-1),...f(m1+e,1)]};return k;};
const plainEye=(k,c,g)=>(x,y,a,b,h)=>{const E=k.ov(x,y,a,b),K=2,o=k.o;return [[E,c,0,0,[1,0,0,1,0,0],0],[E,[(x+o-8)*K,(y-13)*K,(x+o+8)*K,(y+13)*K,...g],E,-1],...h.map(q=>[k.ov(x+q[0],y+q[1],q[2],q[3]),'#fff6ea',0,-1])];};
VORNTIER=window.VORNTIER={
hare:{M:106.5,F:'#54301d',make(a){const m=66,k=kit(a,m),{u,sym,right,line,hole}=k,{up,O,D,C}=a,PINK='#f6aaa4',G='#2f9753',S1='#2c8f4e',WH='#fffdf9';
 const HEAD=up(sym(m,73,[[84,73,100,78,107,86],[112,96,115,110,115.6,126.4],[119.6,126.6,123,129,124.8,132.6],[121.4,136.4],[124.2,140],[116,159,92,172.4,m,172.4]]));
 const TUFT=u('M52 78C56 70 63 65 71.4 64.2C70.8 66 70.4 67.4 70.2 69C73 68 76 67.8 78.6 68.6C77.2 71 77.4 74 80 78Z');
 const SNOUT=up(sym(m,128.6,[[74,128.6,79,135.6,87,135.6],[95,135.6,100,127.4,112,127.2],[120,127.2,126,130,130,134],[130,182],[m,182]]));
 const BAND=up(sym(m,79.6,[[82,79.6,97,82.6,106.6,88],[109.6,92.6,111,98,111.8,104],[98,98.4,82,95.4,m,95.4]]));
 const deep=I=>[[I,'rgba(120,40,30,.13)',I,11],[I,'rgba(110,35,25,.24)',I,4]];
 const EAR='M82 80C81 56 88 30 100 15.4C106 8 113 4.8 118.4 6.4C125 9 126.6 22 125 35C122.6 53 114 71 101 86L86 92Z', IN='M91 82C90.6 63 96 45 103.6 32C107 25.6 111.6 21.4 113.6 22.2C116.8 30 115.8 42 113 52C109.4 64 103 74 95.6 83Z';
 const ear=(r,deg)=>{const t=d=>right(k.turn(d,deg,[93,82]),r),E=t(EAR),I=t(IN);return [[E,O,0,0,0,r?16:-16],[I,PINK,E],...deep(I)];};
 const sad=r=>{const t=d=>right(a.map(d,(x,y)=>[(120-x)/1.39+m,(y-156)/1.39+172]),r),E=t('M108 30C92 12 66 18 50 33C26 58 8 98 8 126C9 146 14 158 26 159C40 158 54 140 62 122L84 60Z'),I=t('M76 38C56 52 32 86 23.6 112C20.6 126 28 141 37 138C50 128 58 110 60 96L70 66Z');return [[E,O,0,0,0,r?-24:24],[I,PINK,E],...deep(I)];};
 const bent=r=>{const t=d=>right(a.map(d,(x,y)=>[x-91+m,y+16]),r),E=t('M107 70C108 44 116 20 127.4 6C130 5.4 132 6 133 8L150 46C145 54 138 62 129 72Z'),I=t('M118 68C117 50 122 34 131 22L147 44C141 52 133 60 125 68Z');return [[E,O,0,0,0,r?16:-16],[I,PINK,E],...deep(I),[t('M127.4 6C143 7.6 157 11.6 163 18.4C171 29 175.6 43 176.4 53C175 59.4 168 59.4 162 56C146 47 131 26 127.4 6Z'),O,0,0,0,r?-50:50]];};
 const eye=plainEye(k,'#54301d',['rgba(38,18,12,.55)','rgba(146,92,54,.45)']), at=(p,q,h,dx=0,dy=0)=>k.two(m,23,x=>eye(x+dx,123+dy,p,q,h));
 const EY={auf:(x,y)=>at(9.4,12.8,[[2.4,-5.6,3.5,4.4]],x,y),hoch:(x,y)=>at(9.4,12.8,[[2.8,-6.4,3.5,4.4]],x,y),gross:()=>at(10.8,14.8,[[2.8,-6.4,4,5.2],[-4,7.4,1.8,2.2]],0,-1),traurig:()=>at(9.4,12.4,[[2.2,-5,3.4,4.2],[-3.4,6,1.6,2]],0,1),
  froh:()=>k.two(m,23,x=>k.arc(`M${x-9.6} 125C${x-8} 113 ${x+8} 113 ${x+9.6} 125`,8))};
 const stem=line([[m,140],[m,146.6]],4.6,4.6), teeth=(y,h)=>[k.tooth(m-6.6,y,6.3,h),k.tooth(m+.3,y,6.3,h)];
 const MO={smile:[...stem,...line([[50,144.4],[54.5,147.6],[60,149.4],[m,150],[72,149.4],[77.5,147.6],[82,144.4]],6,6)],
  offen:[...stem,...hole('M50.4 145.4C55.6 147.8 61 148.6 66 148.6C71 148.6 76.4 147.8 81.6 145.4C83 144.8 84 145.6 83.6 147.2C82 157 75 163.4 66 163.4C57 163.4 50 157 48.4 147.2C48 145.6 49 144.8 50.4 145.4Z',145,163,[m,164,11,7.6]),...teeth(148.4,6.8)],
  jubel:[...stem,...hole('M49 144.4C55 147 60.6 148 66 148C71.4 148 77 147 83 144.4C84.6 143.8 85.6 144.6 85.2 146.4C83.6 158 76 165 66 165C56 165 48.4 158 46.8 146.4C46.4 144.6 47.4 143.8 49 144.4Z',144,165,[m,165.4,12,8.6]),...teeth(147.8,7.2)],
  o:hole('M66 145.6C71 145.6 73.6 149.6 73.6 155C73.6 160.4 70.6 164 66 164C61.4 164 58.4 160.4 58.4 155C58.4 149.6 61 145.6 66 145.6Z',145,164,[m,164.6,6.2,7]),
  denkt:line([[66,151.6],[70,149.8],[74.4,149.2],[79,150]],5.8,4.8),schief:[...stem,...line([[58,149.4],[63.4,150.4],[69.4,149.8],[75.4,147.6],[80,144.4]],5,6)],traurig:line([[57,153],[61,150.8],[m,150],[71,150.8],[75,153]])};
 const SH=up(sym(m,160,[[88,160],[88,174,88.6,188,94.6,199],[97.6,205,99,209,99.4,216],[m,216]]));
 return {pivot:165,sizes:[48,40],tail:0,shift:{point:{s:[-2,12],h:[7,15],e:[0,-17]},think:{s:[-8,10],h:[-2,15]},shrug:{s:[-2,13],h:[10,11],e:[2,-15]},wave:{s:[-4,17],h:[13,32]},cheer:{s:[-4,17],h:[9,25]}},
  head:(p,{mouth,eyes,x,y,w={}})=>w.part?EY[eyes](x,y):[...(w.bare?[]:p.sad?[...sad(0),...sad(1)]:p===0||mouth==='denkt'?[...bent(0),...bent(1)]:[...ear(0,(p.ears||[0])[0]),...ear(1,(p.ears||[0,0])[1])]),...(w.bare?[]:[[TUFT,O,0,0,0,0]]),[HEAD,O,0,0,0,0],[SNOUT,'#eed0a6',HEAD],...(w.noband?[]:[[BAND,G,0,0,0,0]]),
   [u('M57 134.8C57.4 132 60 131.2 66 131.2C72 131.2 74.6 132 75 134.8C75.4 138.6 70.6 141.6 66 141.6C61.4 141.6 56.6 138.6 57 134.8Z'),'#f0a09c',1],[u('M61.4 133.6Q66 132.4 70.6 133.6'),'rgba(255,245,235,.35)',0,3],...MO[mouth],...EY[eyes](x,y)],
  shirt:()=>[[SH,S1],[u('M88 158C88 174 88.6 188 96.4 202'),WH,SH,9,a.one],[u('M44 158C44 174 43.4 188 35.6 202'),WH,SH,9,a.one],[k.ov(m,171,17.6,17.4),WH,SH],[k.ov(m,171,14,13.8),D,SH],...k.num(3,m,199.6,.36,8.6,WH)],
  rest:r=>[[right('M86 168C98 171 107 185 111.6 197C113.8 203 115.2 208 116 214L97 214L84 186Z',r),O,0,0,0,r?-16:16]]};}},
panda:{M:106.5,F:'#46332a',make(a){const m=87.5,k=kit(a,m),{u,sym,right,line,hole}=k,{up,O,D,hollow}=a,W='#efe6d9',P='#4a413b',PD='#3b332e',LIGHT='#f7eee0';
 const HEAD=up(sym(m,17,[[112,17,136,27,147,44],[153,55,157.6,71,159.6,86],[163,89.6,165,93,166.4,97],[162.8,100.6],[165,106.4],[153,134,122,151.6,m,151.6]]));
 const TUFT=u('M70 22C74 16 80 12.6 86 11.4C85.6 13 85.8 14.2 86.4 15.2C91 14 97 16 101 21L100 26L70 26Z');
 const BAND=up(sym(m,32.4,[[108,32.4,132,35.6,149,42.6],[153,50,155.4,57,156.8,65.4],[136,56.6,112,52.4,m,52.4]]));
 const ear=(r,deg)=>{const t=d=>right(k.turn(d,deg,[138,46]),r),c=(x,y,q)=>`M${x-q} ${y}C${x-q} ${y-q*.56} ${x-q*.56} ${y-q} ${x} ${y-q}C${x+q*.56} ${y-q} ${x+q} ${y-q*.56} ${x+q} ${y}C${x+q} ${y+q*.56} ${x+q*.56} ${y+q} ${x} ${y+q}C${x-q*.56} ${y+q} ${x-q} ${y+q*.56} ${x-q} ${y}Z`,E=t(c(145.4,30,23)),I=t(c(144.4,32,12));return [[E,P,0,0,0,r?14:-14],[I,PD,E],[I,'rgba(12,8,6,.3)',I,10]];};
 const PATCH='M102 88C101 75.6 108 66 119 66C133 66 147.4 82 147.4 97C147.4 107.4 138 112.6 128 112.6C113.4 112.6 103 101.4 102 88Z', patch=[0,1].map(r=>[right(PATCH,r),P,HEAD]);
 const X=33, ring=(q=1)=>k.two(m,X,x=>[[k.ov(x,90,13.8*q,14.2*q),LIGHT,HEAD]]), eye=plainEye(k,'#46332a',['rgba(30,18,14,.6)','rgba(120,82,60,.4)']), at=(p,q,h,dx=0,dy=0)=>[...ring(p>10.6?1.1:1),...k.two(m,X,(x,s)=>eye(x-s*1.8+dx,90.6+dy,p,q,h))];
 const bow=(d,w=8)=>[[d,'#f1e8da',0,w]];
 const EY={auf:(x,y)=>at(10.2,11.4,[[3,-4.8,3.1,3.3]],x,y),hoch:(x,y)=>at(9.4,10.4,[[2.8,-4.4,3,3.2]],x,y*1.1),gross:()=>at(10.8,12.4,[[3.2,-5,3.6,3.9],[-3.8,5.8,1.7,1.9]],0,-.6),traurig:()=>at(10.2,11,[[2.8,-4.2,3.1,3.3],[-3.4,5,1.6,1.8]],0,1),
  froh:()=>k.two(m,X,x=>bow(u(`M${x-10.4} 94.4C${x-8.6} 81 ${x+8.6} 81 ${x+10.4} 94.4`)))};
 const MO={smile:line([[71,121],[76,125],[81.6,127.2],[m,127.9],[93.4,127.2],[99,125],[104,121]]),
  offen:hole('M71 120.4C76.6 122.6 82 123.4 87.5 123.4C93 123.4 98.4 122.6 104 120.4C105.6 119.8 106.6 120.6 106.2 122.4C104.6 132.6 97 139.4 87.5 139.4C78 139.4 70.4 132.6 68.8 122.4C68.4 120.6 69.4 119.8 71 120.4Z',120,139,[m,139.8,12,8.6]),
  jubel:hole('M69.6 119C75.6 121.4 81.6 122.4 87.5 122.4C93.4 122.4 99.4 121.4 105.4 119C107 118.4 108 119.2 107.6 121C106 133.6 98 141 87.5 141C77 141 69 133.6 67.4 121C67 119.2 68 118.4 69.6 119Z',119,141,[m,141.4,13,10]),
  o:hole('M87.5 119.6C93 119.6 95.8 124 95.8 130C95.8 136 92.6 140.4 87.5 140.4C82.4 140.4 79.2 136 79.2 130C79.2 124 82 119.6 87.5 119.6Z',119,140,[m,141,7,8]),
  denkt:line([[90,127.4],[94,125.8],[98.4,125.2],[103,126]],5.8,4.8),schief:line([[79,126.4],[84.6,127.4],[91,126.8],[97,124.4],[101.6,121]],5.2,6.2),traurig:line([[78.6,128],[82.6,125.8],[m,125],[92.4,125.8],[96.4,128]])};
 const SH=up(sym(m,138,[[119,138],[119.4,160,121,174,127.6,186],[131,196,133,204,133.8,216],[m,216]])),low=up(sym(m,192,[[150,192],[150,220],[m,220]]));
 return {pivot:145,sizes:[60,45],tail:0,shift:{point:{s:[-4,0],h:[-6,1]},think:{s:[4,0],h:[0,-6]},shrug:{s:[-4,0],h:[-4,-5]},wave:{s:[-6,2],h:[-4,3]},cheer:{s:[-6,2],h:[-6,3]}},
  head:(p,{mouth,eyes,x,y,w={}})=>{const e=p.ears||[0,0],q=p.sad?[14,14]:e;if(w.part)return EY[eyes](x,y);return [...(w.bare?[]:[...ear(0,q[0]),...ear(1,q[1]),[TUFT,W,0,0,0,0]]),[HEAD,W,0,0,0,0],...(w.noband?[]:[[BAND,'#8f56aa',0,0,0,0]]),...patch,[u('M76.6 105.6C77 102 80.4 100.8 87.5 100.8C94.6 100.8 98 102 98.4 105.6C98.8 110 92.6 113.8 87.5 113.8C82.4 113.8 76.2 110 76.6 105.6Z'),'#3a3430',1],[u('M86 104Q91 102.8 95 104.4'),'rgba(255,250,240,.45)',0,3.6],...MO[mouth],...EY[eyes](x,y)];},
  shirt:()=>[[SH,'#b288c4'],[low,'#6d3d93',SH],[u('M119 136C119.4 160 121 174 129 188'),'#6d3d93',SH,14,a.one],[u('M56 136C55.6 160 54 174 46 188'),'#6d3d93',SH,14,a.one],[k.ov(m,150,21,20.6),'#d3b1dc',SH],[k.ov(m,150,16.8,16.4),D,SH],...k.num(5,m,192,.5,11.6,'#fffaf4','rgba(50,16,76,.35)')],
  rest:r=>[[right('M116 146C134 148 151 178 157.6 214L130 214L117 176Z',r),O,0,0,0,r?-16:16]]};}},
cat:{M:106.5,F:'#29261f',nocuff:1,make(a){const m=88,k=kit(a,m),{u,sym,right,line,hole}=k,{up,O,D,C,hollow}=a,V='#e98b39',S='#5f7480',W='#ece7df',PINK='#e29aa0',INK='#47403b';
 const HEAD=up(sym(m,33,[[104,33,122,36,134,45],[146,53,153,66,155.4,82],[156.4,95,160,103,167.4,110],[157.6,118.4],[162.6,121],[148,142,120,158.6,m,158.6]]));
 const BAND=up(sym(m,46,[[112,46,138,51,150,62],[153,68,154.8,76,156,84],[136,71.6,112,65.4,m,65.4]]));
 const SNOUT=up(sym(m,107,[[97,107,101,114,108.6,117.6],[117,121.4,130,117,134.6,126],[138.6,135,131,146,124,152],[116,170],[m,170]]));
 const EAR='M108 42C120 23 138 9 151.6 6C156 5.4 157.6 9 158.6 14C161.4 31 160 52 153.6 72L118 60Z', IN='M151 16.6C155 28 155 47 149.6 63C143.6 53 135 45.6 123.6 40.4C131 29.6 140 21 149 16.4C150 15.8 150.6 15.8 151 16.6Z';
 const ear=(r,deg)=>{const t=d=>right(k.turn(d,deg,[132,56]),r),E=t(EAR),I=t(IN);return [[E,O,0,0,0,r?20:-20],[I,PINK,E],...hollow(I)];};
 const sad=r=>{const t=d=>right(a.map(d,(x,y)=>[(x-134)/1.185+m,(y-149)/1.185+158.6]),r),E=t('M160 20C182 8 206 9 224 20C242 30 254 42 262.4 54C258 62 248 62.6 236 64.4L205 68L172 60Z'),I=t('M192 33C214 33 236 44 249.6 54.4C236 57.6 222 58.4 204 58.4Z');return [[E,O,0,0,0,r?66:-66],[I,PINK,E],...hollow(I)];};
 const mark=['M67 28L77.6 28L78 50L69 50Z','M81.6 28L94.4 28L93 50L83 50Z','M98.4 28L109 28L107 50L98 50Z','M71.6 62L79 62L78.4 77Q74 71 71.6 62Z','M82.6 62L93.4 62Q92 74 88 83.6Q84 74 82.6 62Z','M97 62L104.4 62Q102 71 97.6 77Z'].map(d=>[u(d),S,HEAD]);
 const cheek=[0,1].flatMap(r=>['M172 88.6C162 87.6 152 90 142.6 95C152 98.6 162 99.6 172 98.4Z','M176 122C164 122.6 154 119.6 146.4 113.4C156 111.6 166 110.4 178 110Z'].map(d=>[right(d,r),S,HEAD]));
 const wh=[0,1].flatMap(r=>['M122 122.6L142 120','M122 128.4L141 132.6'].map(d=>[right(d,r),'#b7a996',0,5.4]));
 const RIM='M102.6 107C101.4 95 107 84.2 119.4 84.2C130 84.2 136.8 91.4 136.8 100.4C136.8 110 129.4 116.4 119 116.4C110.6 116.4 102.8 114.4 102.6 107Z', X=31.5;
 const eye=(pp,ph,dx,dy,h,q=1)=>[0,1].flatMap(r=>{const n=g=>a.map(RIM,(x,y)=>[120+(x-120)*g,100.6+(y-100.6)*g]),E=right(n(q),r),I=right(n(q*.82),r),s=r?1:-1,x=m+s*(X-4.2)+dx,y=101.2+dy;
  return [[E,'rgba(24,30,38,.22)',HEAD,5],[E,'#333d2f',HEAD,-1],[I,[0,172,0,230,'#7fbc4d','#a5dc68'],0,-1],[k.ov(x,y,pp,ph),'#29261f',I,-1],...h.map(v=>[k.ov(x+v[0],y+v[1],v[2],v[3]),'#fffaf0',I,-1]),[I,'rgba(28,50,18,.34)',I,3.4]];});
 const EY={auf:(x=0,y=0)=>eye(6.9,11.6,x,y,[[2.6,-5.6,3,3.4]]),hoch:()=>eye(6.9,11,2.6,-3.4,[[2.6,-4.8,3,3.4]]),gross:()=>eye(6,9.6,0,0,[[2.2,-4.6,2.8,3.2]],1.1),traurig:()=>eye(8.6,11.8,0,1.2,[[2.8,-5.2,3.1,3.5],[-3,5.4,1.6,1.8]]),
  froh:()=>k.two(m,X,x=>k.arc(`M${x-13} 104C${x-10.6} 88.4 ${x+10.6} 88.4 ${x+13} 104`,8.6))};
 const lip=line([[68.6,130],[72.6,134.4],[78,136],[83.6,134.4],[m,129.4]],5.2,4.4),lip2=line([[m,129.4],[92.4,134.4],[98,136],[103.4,134.4],[108,129.4]],4.4,5.6),stem=line([[m,123],[m,130]],4,4);
 const open=(b,w)=>[...hole(`M${m-w} 133C${m-w*.7} 136 ${m-w*.3} 135.6 88 131.6C${m+w*.3} 135.6 ${m+w*.7} 136 ${m+w} 133C${m+w+1.6} 133 ${m+w+1.4} 134.6 ${m+w+1} 136C${m+w-2} ${b-5} ${m+w*.55} ${b} 88 ${b}C${m-w*.55} ${b} ${m-w+2} ${b-5} ${m-w-1} 136C${m-w-1.4} 134.6 ${m-w-1.6} 133 ${m-w} 133Z`,132,b,[m,b+.4,w*.72,8]),...lip,...lip2,...stem];
 const MO={smile:[...lip,...lip2,...stem],offen:open(150.4,14.6),jubel:open(152.4,16),
  o:hole('M88 129.6C93 129.6 95.8 133.8 95.8 139.6C95.8 145.4 92.8 149.4 88 149.4C83.2 149.4 80.2 145.4 80.2 139.6C80.2 133.8 83 129.6 88 129.6Z',129,149,[m,150,6.6,7.6]),
  denkt:line([[89,136.4],[93,134.8],[97.4,134.2],[102,135]],5.8,4.8),schief:[...stem,...line([[79,135],[84.6,136],[91,135.4],[97.4,133],[102.4,129]],5,6)],traurig:[...stem,...line([[78,137.4],[82.4,134.4],[m,133.2],[93.6,134.4],[98,137.4]])]};
 const SH=up(sym(m,144,[[120,144],[120.6,166,123,180,129.4,191],[132,199,133.6,206,134,216],[m,216]])),low=up(sym(m,191,[[150,191],[150,207],[m,207]]));
 return {pivot:150,sizes:[52,41],tail:0,shift:{point:{s:[-4,2],h:[-10,5]},think:{s:[2,2],h:[0,1]},shrug:{s:[-4,2],h:[-6,-2]},wave:{s:[-5,3],h:[-4,-4]},cheer:{s:[-5,3],h:[-6,-6]}},
  head:(p,{mouth,eyes,x,y,w={}})=>{const e=p.ears||[0,0];if(w.part)return EY[eyes](x,y);return [...(w.bare?[]:p.sad?[...sad(0),...sad(1)]:[...ear(0,e[0]),...ear(1,e[1])]),[HEAD,O,0,0,0,0],...mark,...cheek,[SNOUT,W,HEAD],...(w.noband?[]:[[BAND,V,0,0,0,0]]),...wh,[u('M77.8 115.6C79 113.2 83 113.4 88 113.4C93 113.4 97 113.2 98.2 115.6C99 118 94.8 120.4 92.2 122.6C90.6 124.2 89.4 124.8 88 124.8C86.6 124.8 85.4 124.2 83.8 122.6C81.2 120.4 77 118 77.8 115.6Z'),'#e0909a',1],[u('M83 115.8Q88 114.6 93 115.8'),'rgba(255,245,240,.35)',0,3.2],...MO[mouth].map(l=>l[1]==='#5a3320'?[l[0],INK,...l.slice(2)]:l),...EY[eyes](x,y)];},
  shirt:()=>[[SH,'#e78730'],[low,'#b4532a',SH],[u('M120 142C120.6 166 123 180 131.4 194'),'#f3a65c',SH,8,a.one],[u('M56 142C55.4 166 53 180 44.6 194'),'#f3a65c',SH,8,a.one],[k.ov(m,157.4,20.4,20),'#f3a65c',SH],[k.ov(m,157.4,17,16.6),C,SH],...k.num(4,m,198,.4,9.4,'#ffedd2','rgba(90,34,10,.42)')],
  rest:r=>[[right('M117 150C133 154 146 184 149 214L131 214L118 178Z',r),O,0,0,0,r?-14:14]]};}},
frog:{M:106.5,F:'#4b2a12',make(a){const m=90,k=kit(a,m),{u,sym,right,line,hole}=k,{up,O,D}=a,G='#7db053',B='#efd06a',WHITE='#f3e7d1',INK='#4a3c12';
 const HEAD=up(sym(m,25.6,[[102,25.6,110,28,118,32],[146,38,162,52,168,68],[170.8,76,171.4,84,170.8,91],[168,112,150,131,130,139],[117,144,104,146.4,m,146.4]]));
 const BAND=up(sym(m,36,[[118,36,152,42,176,58],[176,75.6],[150,62.6,118,56.4,m,56.4]]));
 const wide=y=>sym(m,y+12,[[110,y+12,125,y+8.4,137.6,y],[146.4,y+9,149,y+21,147.8,y+33],[146,y+43,140,y+51,132,y+61],[m,170]]), dome=(y,w)=>sym(m,y,[[m+w*.55,y,m+w*.86,y+9,m+w,y+22],[m+w+12,y+34,150,y+46,146,y+60],[m,172]]);
 const BE={smile:wide(89),schief:wide(89),offen:wide(88),jubel:wide(86),o:dome(84,40),denkt:sym(m,95.6,[[106,95.6,119,99,127,108],[137,119,141,132,142,150],[m,172]]),traurig:dome(90,46)};
 const bump=[0,1].map(r=>[right('M103.4 38C103.4 21.4 116.4 8 133 8C149.6 8 162.6 21.4 162.6 38C162.6 54.6 149.6 67.4 133 67.4C116.4 67.4 103.4 54.6 103.4 38Z',r),G,0,0,0,0]);
 const X=43, open=(r,dx,dy,hi=4.6)=>k.two(m,X,(x,s)=>{const E=k.ov(x,38.4,21.6,21.6),I=k.ov(x-s*1.6+dx,39+dy,r,r),o=k.o;return [[E,WHITE,0,0,a.one,0],[I,[(x+o)*2,(39-r)*2,(x+o)*2,(39+r)*2,'#5a3014','#7a4620'],E,-1],[k.ov(x-s*1.6+dx+r*.36,39+dy-r*.44,hi,hi),'#fff6ea',0,-1]];});
 const lid=k.two(m,X,x=>[[k.ov(x,38.4,21.6,21.6),'#75a64c',0,0,a.one,0]]);
 const EY={auf:(x=0,y=0)=>open(15.6,x,y),hoch:()=>open(14.6,3,-5),gross:()=>open(8.4,0,0,2.6),
  traurig:()=>[...open(14.6,0,4,4),...[0,1].flatMap(r=>[[right('M108 22C118 6 148 6 158 22L160 44C148 33 128 25.6 110 24.6Z',r),'#75a64c',k.ov(m+(r?X:-X),38.4,21.8,21.8)],[right('M111.6 25.4C128 26.6 146 33.6 155 43.4',r),INK,k.ov(m+(r?X:-X),38.4,21.8,21.8),5]])],
  froh:()=>[...lid,...k.two(m,X,x=>[[u(`M${x-12.6} 44C${x-10.4} 27 ${x+10.4} 27 ${x+12.6} 44`),INK,0,8.6]])]};
 const big=(t,b,w)=>hole(`M${m-w} ${t}C${m-w*.66} ${t+6.4} ${m-w*.3} ${t+8} ${m} ${t+8}C${m+w*.3} ${t+8} ${m+w*.66} ${t+6.4} ${m+w} ${t}C${m+w+2} ${t-.8} ${m+w+3} ${t+.4} ${m+w+2.4} ${t+2.4}C${m+w-3} ${b-10} ${m+w*.6} ${b} ${m} ${b}C${m-w*.6} ${b} ${m-w+3} ${b-10} ${m-w-2.4} ${t+2.4}C${m-w-3} ${t+.4} ${m-w-2} ${t-.8} ${m-w} ${t}Z`,t,b,[m,b+1,w*.6,14]);
 const MO={smile:line([[44,90.4],[58,97],[74,100.4],[m,101.2],[106,100.4],[122,97],[136,90.4]],6.6,6.6),offen:big(90,122,37),jubel:big(88,125,40),
  o:hole('M90 95C97.6 95 101.4 101 101.4 109.4C101.4 117.8 97 123.6 90 123.6C83 123.6 78.6 117.8 78.6 109.4C78.6 101 82.4 95 90 95Z',95,123,[m,124.4,9.6,11]),
  denkt:line([[70,100.6],[80,96.8],[92,95.4],[104,96.4],[113,99.6]],6.4,5),schief:line([[58,97.4],[74,100.8],[92,101],[110,98.4],[126,92.6],[134,87]],5.2,6.8),traurig:line([[52,106],[64,97],[78,91.6],[m,90.4],[102,91.6],[116,97],[128,106]],6.4,6.4)};
 const SH=up(sym(m,132,[[121,132],[121,154,124,168,130.6,179],[135.6,189,137.6,199,138.2,216],[m,216]]));
 return {eyesOver:1,pivot:138,sizes:[48,40],tail:0,shift:{point:{s:[-4,-3],h:[-8,-2]},think:{s:[2,-4],h:[0,-11]},shrug:{s:[-4,-3],h:[-8,-10]},wave:{s:[-5,-3],h:[-10,-6]},cheer:{s:[-5,-3],h:[-12,-10]}},
  head:(p,{mouth,eyes,x,y,w={}})=>w.part?[...(w.part==='vorn'?bump:[]),...EY[eyes](x,y)]:[[HEAD,G,0,0,0,0],[up(BE[mouth]),B,HEAD],...(w.noband?[]:[[BAND,'#ffd43a',HEAD]]),...bump,...[0,1].map(r=>[right('M97.6 80C98.6 76.6 101.6 74.4 103.8 75.4C105.6 76.6 104 80.4 101.4 82C99 83.2 97 82.4 97.6 80Z',r),INK,0,-1]),...MO[mouth],...EY[eyes](x,y)],
  shirt:()=>[[SH,'#f3bc34'],[u('M130 170L142 170L142 220L129.4 220Z'),'#2f8b4d',SH],[u('M50 170L38 170L38 220L50.6 220Z'),'#2f8b4d',SH],[u('M121 130C121 154 124 168 132 181'),'#8bab45',SH,11,a.one],[u('M59 130C59 154 56 168 48 181'),'#8bab45',SH,11,a.one],[k.ov(m,145,20.6,20.4),'#8bab45',SH],[k.ov(m,145,16.2,16),'#ecca62',SH],...k.num(8,m,190,.52,16.4,'#f0e2a0').slice(-1),...k.num(8,m,190,.52,9.8,'#2b7f45')],
  rest:r=>[[right('M118 140C136 144 152 174 158.6 214L139 214L120 176Z',r),O,0,0,0,r?-16:16]]};}},
penguin:{M:106.5,F:'#262d44',make(a){const m=90,k=kit(a,m),{u,sym,right,line,hole}=k,{up,O,D,C,fold}=a,V='#e27d92',BEAK='#f39c34',LOW='#dd8527',LINE='#5b2c12';
 const HEAD=up(sym(m,7.6,[[126,7.6,152,28,162.6,56],[172,82,172,106,160.6,126],[148,148,120,159.4,m,159.4]]));
 const FACE=up(sym(m,113,[[94,109,97.4,103,97.4,94],[97.4,74,109,58.6,126,58.6],[146,58.6,158.6,78,158.6,99],[158.6,132,126,157.4,m,157.4]]));
 const BAND=up(sym(m,27,[[116,27,142,32,160,40],[163.6,47,166,55,167.4,63.6],[142,53.8,116,49,m,49]]));
 const X=32.5, eye=plainEye(k,'#262d44',['rgba(16,20,36,.6)','rgba(84,102,150,.4)']), at=(p,q,h,dx=0,dy=0)=>k.two(m,X,x=>eye(x+dx,94+dy,p,q,h));
 const EY={auf:(x,y)=>at(12.2,14.2,[[4.6,-5.4,3.8,4]],x,y),hoch:(x,y)=>at(12,13.8,[[4.4,-6,3.8,4]],x,y*1.6),gross:()=>at(13.8,16.6,[[4.8,-6.2,4.6,5],[-4.4,7.6,2,2.2]],0,-1),traurig:()=>at(12,13.4,[[4,-5,3.7,3.9],[-4,6,1.8,2]],0,2),
  froh:()=>k.two(m,X,x=>[[u(`M${x-11.6} 97C${x-9.6} 82 ${x+9.6} 82 ${x+11.6} 97`),'#2d3b58',0,8.8]])};
 const seam=d=>[[u(d),LINE,0,5.2]];
 const shut=[[u('M71 115.6C77 125.6 83 131.4 90 131.4C97 131.4 103 125.6 109 115.6Z'),LOW,0,0,a.one,0],[u('M67.4 114C75 110 82 102.2 90 102.2C98 102.2 105 110 112.6 114C106 119.4 98 121.6 90 121.6C82 121.6 74 119.4 67.4 114Z'),BEAK,0,0,a.one,0],...seam('M67.8 114.4C74 119.4 82 121.8 90 121.8C98 121.8 106 119.4 112.2 114.4')];
 const open=(b,w)=>[[u(`M${m-w} 114C${m-w+3} ${b-14} ${m-9} ${b} ${m} ${b}C${m+9} ${b} ${m+w-3} ${b-14} ${m+w} 114Z`),LOW,0,0,a.one,0],...hole(`M${m-w+3.4} 112C${m-w+7} ${b-16} ${m-7} ${b-4.6} ${m} ${b-4.6}C${m+7} ${b-4.6} ${m+w-7} ${b-16} ${m+w-3.4} 112Z`,112,b,[m,b-4,w*.5,8.4]),[u(`M${m-w-1.6} 114.6C${m-w*.6} 109 ${m-8} 100 ${m} 100C${m+8} 100 ${m+w*.6} 109 ${m+w+1.6} 114.6C${m+w*.6} 113.4 ${m+w*.3} 112.4 ${m} 112.4C${m-w*.3} 112.4 ${m-w*.6} 113.4 ${m-w-1.6} 114.6Z`),BEAK,0,0,a.one,0]];
 const frown=[[u('M72 119.6C78 116.6 84 115.6 90 115.6C96 115.6 102 116.6 108 119.6C103 125.6 97 127.6 90 127.6C83 127.6 77 125.6 72 119.6Z'),LOW,0,0,a.one,0],[u('M68.6 121C73.6 111 81 102.4 90 102.4C99 102.4 106.4 111 111.4 121C104.6 117.4 97.4 115.8 90 115.8C82.6 115.8 75.4 117.4 68.6 121Z'),BEAK,0,0,a.one,0],...seam('M69 121C75.6 117.6 82.6 116 90 116C97.4 116 104.4 117.6 111 121')];
 const MO={smile:shut,offen:open(137,18.6),jubel:open(139,19.6),schief:open(131.6,17),denkt:frown,traurig:frown,o:[[u('M90 100C99.6 100 105 110 105 120C105 131 99 140 90 140C81 140 75 131 75 120C75 110 80.4 100 90 100Z'),BEAK,0,0,a.one,0],...hole('M90 108C96 108 99.4 114 99.4 121.4C99.4 129 96 134.6 90 134.6C84 134.6 80.6 129 80.6 121.4C80.6 114 84 108 90 108Z',108,134,[m,135,7.8,9])]};
 const SH=up(sym(m,140,[[133,140],[133,162,137,179,147.6,190.6],[149.6,198,150.4,206,150.8,216],[m,216]])),low=u('M20 194C60 199.6 120 199.6 160 194L160 222L20 222Z');
 const wing=(d,mid,r,deg,folds=[],dy=0)=>{const t=e=>right(a.map(e,(x,y)=>[mid-x+m,y+dy]),r),E=t(d);return [[E,O,0,0,0,r?-deg:deg],...folds.flatMap(f=>[[t(f),'rgba(12,16,30,.5)',E,5],[a.map(t(f),(x,y)=>[x+1,y+2.4]),'rgba(150,170,215,.28)',E,2.4]])];};
 const UP='M78 176C50 160 20 124 9 92C5 76 8 61 16 60C25 60 37 78 47 98L86 142Z', SHR='M88 152C92 170 84 188 64 193C45 195 31 180 28 159C18 157.6 7 152 7.4 146.6C11 140.6 21 140.4 30 142.6C25.6 136.6 26 130 30.6 131C39 136 46.6 149 58 161C62 156 68 151 76 149Z';
 return {pivot:150,tail:0,shift:{},pose:{point:{mouth:'offen'},wave:{tilt:4}},
  arms:{point:{left:wing('M96 152C74 152 58 151 51.6 143C46.6 136 49 128.6 46 123.6C44 120 41.6 119 39.4 118.4C38 108 34.6 96 30.6 92C26 89.6 22.8 95 22.8 102C23 109 22.4 113.6 18.4 115.8C8 120 5.6 132 11 140C17 149 19 160 28 172C38 185.6 56 189 74 187L96 187Z',129,0,20,['M41 119C33 118.4 26.4 121 27 126.4C28 131 36 132 41 133.6','M12.6 140.4C20 142.4 28 140.4 31.6 134.6'])},
   think:{front:wing('M101 138C96 135 84 138 74 144C70 146.4 68 146 67 142C66 136 60 135 58 139C56 146.4 58 156 49 165L46 152C34 160 24.6 176 26 192C29 204 43 208 56 202C74 193 84 184 88 172C91 164 88.6 158 90 152C96 148.6 104 144 101 138Z',90,1,30,['M74 144C71 148.6 69 153 68 158'],3)},
   shrug:{left:wing(SHR,131,0,24,['M28.6 158.6C34 159.4 38 158 41.6 155']),right:wing(SHR,131,1,24,['M28.6 158.6C34 159.4 38 158 41.6 155'])},
   wave:{left:wing(UP,110,0,-30)},cheer:{left:wing(UP,113,0,-30),right:wing(UP,113,1,-30)}},
  head:(p,{mouth,eyes,x,y,w={}})=>w.part?EY[eyes](x,y):[[HEAD,O,0,0,0,0],[FACE,'#f8f6f1',HEAD],...(w.noband?[]:[[BAND,V,0,0,0,0]]),...EY[eyes](x,y),...MO[mouth]],
  shirt:()=>[[SH,V],[low,'#ad4767',SH],[u('M133 138C133 162 137 179 149.6 192.6'),'#f0a8b5',SH,12,a.one],[u('M47 138C47 162 43 179 30.4 192.6'),'#f0a8b5',SH,12,a.one],[k.ov(m,155,30,29),'#f0a8b5',SH],[k.ov(m,155,25.6,24.6),C,SH],...k.num(2,m,197,.38,9.8,'#fffaf4','rgba(96,20,50,.4)')],
  rest:r=>[[right('M130 146C148 156 165 184 173 214L148 214L133 182Z',r),O,0,0,0,r?-22:22]]};}}
};
})();
(()=>{
const WHO=(window.TIER||{}).id||'fox', M=106.5, RAD=Math.PI/180;
const PICS={cap:'vcap',party:'vparty',pirate:'vpirate',wizard:'vwizard',crown:'vcrown',jester:'vjester',santa:'vsanta',witch:'vwitch',bow:'vbow',bowtie:'vbowtie',scarf:'vscarf',stache:'stachef',nerd:'nerd',shades:'shades',starg:'starg',heartg:'heartg'}, IMG={};
const load=(names=[])=>Promise.all(names.filter(k=>PICS[k]&&!IMG[k]).map(k=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>{IMG[k]=i;ok();};i.onerror=()=>no(new Error(k));i.src='img/fig/v_'+k+'.webp?v=1cc6266d';})));
const HATS={cap:{x:.5,y:.9,o:.93,k:1.04},party:{x:.5,y:.965,o:.94,k:.88},pirate:{x:.5,y:.83,o:.61,k:.92},wizard:{x:.5,y:.775,o:.565,k:1},crown:{x:.5,y:.93,o:.745,k:1.07,h:.94},jester:{x:.503,y:.91,o:.655,k:1.1},santa:{x:.595,y:.59,o:.8,k:1.02},witch:{x:.503,y:.86,o:.535,k:1}};
const AT={
 fox:{brim:[86,134],band:[64,80,66,17],eye:[31,103],glass:1.12,mask:{r:[15,18.5],tip:[74,76],nose:108},stache:[126,74],bow:[27,56,52,12],bunny:{skull:[[0,42],[10,42.5],[20,44],[30,47],[40,51.5],[50,59.5],[55,66],[60,74],[65,87],[67,93]],foot:23,lean:9,long:98},neck:[157,86],tie:[169,54]},
 hare:{brim:[106,96],band:[87.5,97,45,15],eye:[23,123],glass:1.18,mask:{r:[12.4,16],tip:[52,100],nose:130},stache:[146,66],bow:[20,82,44,12],bunny:{skull:[[0,73],[10,73.5],[20,75],[30,78.5],[37,82.5],[42,88],[45,97]],foot:14,lean:5,long:88,turn:15},neck:[170,72],tie:[183,50]},
 panda:{brim:[68,140],band:[42,54,68,19],eye:[33,90],glass:1.12,mask:{r:[17,17.5],tip:[78,60],nose:98},stache:[117,76],bow:[27,38,52,12],bunny:{skull:[[0,17],[10,17.5],[20,19],[30,22],[40,26.5],[50,33.5],[60,45.5],[65,57]],foot:24,lean:11,long:98},own:{wizard:[0,0,.92],witch:[0,0,.92],jester:[0,0,.95]},neck:[151,86],tie:[160,52]},
 cat:{brim:[82,136],band:[56,72,67,18],eye:[31.5,100.6],glass:1.16,mask:{r:[18.5,18],tip:[77,72],nose:111},stache:[128,72],bow:[27,50,52,12],bunny:{skull:[[0,33],[10,33.5],[20,34.5],[30,37],[40,41.5],[50,48],[60,60.5],[65,72.5]],foot:21,lean:7,long:96},neck:[158,86],tie:[166,52]},
 frog:{brim:[66,150],band:[46,65,76,20],eye:[43,38.4],glass:1.06,mask:{r:[22.5,22.5],tip:[88,8],nose:50},stache:[90,92],bow:[0,13,64,0],bunny:{skull:[[0,25.5],[20,26.5],[35,31],[50,40]],foot:15,lean:9,long:100,egg:0},own:{crown:[0,0,.95],wizard:[0,0,.84],witch:[0,0,.84],jester:[0,0,.9],party:[0,0,.92]},neck:[146,84],tie:[155,54]},
 penguin:{brim:[74,156],band:[38,51,73,20],eye:[32.5,94],glass:1.14,mask:{r:[17,19],tip:[78,60],nose:100},stache:[107,88],bow:[28,30,54,12],bunny:{skull:[[0,7.5],[10,8],[20,10],[30,13],[40,17.5],[50,24.5],[60,34.5],[65,41.5],[70,50.5]],foot:27,lean:12,long:104},own:{crown:[0,0,.95],wizard:[0,0,1.02,.94],witch:[0,0,.92],jester:[0,0,1],party:[0,2,1.17,.88]},tuck:{wizard:68,witch:66,party:66},neck:[159,104],tie:[170,64]}
}[WHO];
const BARE={cap:1,witch:1,wizard:1,party:1,santa:1,pirate:1,jester:1}, plan=w=>({on:1,bare:!!BARE[w.hat],noband:!!w.hat&&w.hat!=='bow'&&w.hat!=='bunny',turn:w.hat==='bunny'&&AT.bunny.turn||0});
const laid=(g,n,x,y,w,deg=0,ax=.5,ay=.5,high=1)=>{const i=IMG[n],h=w*i.height/i.width*high;g.save();g.translate(x,y);g.rotate(deg*RAD);g.drawImage(i,-ax*w,-ay*h,w,h);g.restore();};
const one=[1,0,0,1,0,0], card=(g,L,z)=>{const B=[-200,-220,840,710],c=VORN.paint(L,{z,box:B,light:[80,20,360,440],all:[-300,-300,1100,1100]});g.drawImage(c,B[0]/2,B[1]/2,B[2]/2,B[3]/2);};
const r=v=>Math.round(v*10)/10, line=t=>{const [a,b,w]=AT.band;return [M+t*w,a+(b-a)*t*t];};
const band=(g,z)=>{const [a,b,w,h]=AT.band,s=(u,d,q=1)=>{const p=t=>line(t),A=[];for(let i=-20;i<=20;i++){const [x,y]=p(i/20*q);A.push([x,y+u]);}for(let i=20;i>=-20;i--){const [x,y]=p(i/20*q);A.push([x,y+d]);}return 'M'+A.map(v=>r(v[0]*2)+' '+r(v[1]*2)).join('L')+'Z';},E=s(-h/2-.6,h/2+.6);card(g,[[E,'#2a9ed8',0,0,0,0],[s(-h*.17,h*.17,1.02),'#fbf8f0',E]],z);};
const oval=(x,y,a,b)=>{const k=.5523;return `M${r(x-a)} ${r(y)}C${r(x-a)} ${r(y-b*k)} ${r(x-a*k)} ${r(y-b)} ${r(x)} ${r(y-b)}C${r(x+a*k)} ${r(y-b)} ${r(x+a)} ${r(y-b*k)} ${r(x+a)} ${r(y)}C${r(x+a)} ${r(y+b*k)} ${r(x+a*k)} ${r(y+b)} ${r(x)} ${r(y+b)}C${r(x-a*k)} ${r(y+b)} ${r(x-a)} ${r(y+b*k)} ${r(x-a)} ${r(y)}Z`;};
const petals=(x,y,R,rot=0,sx=1)=>{let d='';for(let i=0;i<70;i++){const a=i/70*2*Math.PI,q=R*(.47+.53*Math.pow(Math.abs(Math.cos(2.5*a)),.62)),b=a+rot*RAD;d+=(i?'L':'M')+r(x+Math.cos(b)*q*sx)+' '+r(y+Math.sin(b)*q);}return d+'Z';};
const leaf=(x,y,l,deg,w=.3)=>{const c=Math.cos(deg*RAD),s=Math.sin(deg*RAD),P=(a,b)=>r(x+a*c-b*s)+' '+r(y+a*s+b*c);return `M${P(0,0)}C${P(l*.3,-l*w)} ${P(l*.7,-l*w)} ${P(l,0)}C${P(l*.7,l*w)} ${P(l*.3,l*w)} ${P(0,0)}Z`;};
const FL=[[-.9,1,.6,'#df566c','#f6b62e',20,.8],[-.6,-1,.74,'#f7f2e7','#f6b62e',50,1],[-.25,1,.86,'#ec6490','#f6b62e',10,1],[.13,-1,.92,'#fcc632','#f7f2e7',40,1],[.5,1,.84,'#f497b6','#f6b62e',18,1],[.82,-1,.68,'#df566c','#f6b62e',60,.86]], LV=[[-.78,.95,-118],[-.76,.8,108],[-.43,.95,-100],[-.42,.9,100],[-.05,1.05,-84],[-.05,.9,82],[.32,1.05,-76],[.32,.95,84],[.67,.95,-62],[.68,.85,74]];
const flowers=(g,z)=>{const H=Math.min(AT.band[3]*1.42,AT.band[2]*.37)*2,P=t=>line(t).map(v=>v*2);card(g,[...LV.map(([t,l,d])=>[leaf(...P(t),H*l*.86,d),d<0?'#456a4b':'#3a5a41',0,0,one,0]),...FL.flatMap(([t,dy,R,c,m,rot,sx])=>{const [x,y]=P(t),q=H*R*.72;return [[petals(x,y+dy*2,q,rot,sx),c,0,0,one,0],[oval(x,y+dy*2,q*.34*sx,q*.34),m,0,0,one,0]];})],z);};
const EAR='M-12 4C-15 -20 -22.5 -44 -21.5 -66C-20.5 -86 -11 -100 0 -100C11 -100 20.5 -86 21.5 -66C22.5 -44 15 -20 12 4Z', PINK='M-5.5 4C-7 -18 -12.6 -40 -12 -58C-11.4 -72 -6 -81 0 -81C6 -81 11.4 -72 12 -58C12.6 -40 7 -18 5.5 4Z';
const set=(d,f)=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,a,b)=>f(+a,+b).map(v=>r(v*2)).join(' '));
const bunny=(g,z)=>{const {skull:S,foot,lean,long,egg:EX=foot+5}=AT.bunny,top=x=>{const a=Math.min(Math.abs(x),S.at(-1)[0]);let i=1;while(S[i][0]<a)i++;const [p,q]=[S[i-1],S[i]];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0]);};
 const E=S.at(-1)[0],P=[];for(let i=-60;i<=60;i++){const x=E*Math.sin(i/60*Math.PI/2);let y=0;for(let j=-4;j<=4;j++)y+=top(x+j*1.2)/9;P.push([M+x,y]);}
 const at=i=>{const a=P[Math.max(0,i-1)],b=P[Math.min(120,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [...P[i],-(b[1]-a[1])/l,(b[0]-a[0])/l];},th=i=>{const e=(60-Math.abs(i-60))/7;return (3.6+3*Math.cos((i-60)/60*1.45))*(e<1?Math.sqrt(1-(1-e)**2):1);},side=(q,k)=>P.map((_,i)=>{const [x,y,nx,ny]=at(i),d=1.6+k*q*th(i);return r((x+nx*d)*2)+' '+r((y+ny*d)*2);}),
  strip=(a,b)=>'M'+[...side(-1,a),...side(1,b).reverse()].join('L')+'Z',BAND=strip(1,1);
 const k=long/100,ear=s=>{const y=top(foot)+3,a=s*lean*RAD,c=Math.cos(a),n=Math.sin(a),f=(u,v)=>[M+s*foot+(u*c-v*n)*k,y+(u*n+v*c)*k],e=set(EAR,f),p=set(PINK,f);return [[e,'#f4efe6',0,0,0,s*lean],[p,'#f0a3ad',e,0,0,s*lean],...[[20,.14],[11,.16],[4,.22]].map(([w,o])=>[p,`rgba(140,50,60,${o})`,p,w])];};
 let q=7;const rnd=()=>(q=(q*16807)%2147483647)/2147483647,dots=(n,R)=>{let d='';for(let i=0;i<n;i++){const [x,y,nx,ny]=at(Math.floor(rnd()*121)),t=th(60)*(rnd()*2-1);d+=oval((x+nx*(1.6+t))*2,(y+ny*(1.6+t))*2,R*(.6+rnd()*.8),R*(.6+rnd()*.8));}return d;};
 const ex=EX,ey=top(ex)+3,egg=(a,b,x=0,y=0)=>set(oval(x,y,a,b),(u,v)=>{const w=14*RAD;return [M+ex+u*Math.cos(w)-v*Math.sin(w),ey+u*Math.sin(w)+v*Math.cos(w)];}),EGG=egg(8.4,10.6),str=(y,w)=>{const f=(u,v)=>{const t=14*RAD;return [M+ex+u*Math.cos(t)-v*Math.sin(t),ey+u*Math.sin(t)+v*Math.cos(t)];};return [set(`M-10 ${y}C-4 ${y+2.6} 4 ${y+2.6} 10 ${y}`,f),'#8a5a1c',EGG,w];};
 g.save();const [a,b,w,h]=AT.band;if(WHO!=='fox'){g.beginPath();g.moveTo(-100,-110);g.lineTo(320,-110);for(let i=30;i>=-30;i--){const [x,y]=line(i/20);g.lineTo(x,y-h/2);}g.closePath();g.clip();}
 card(g,[...ear(-1),...ear(1)],z);g.shadowColor='rgba(60,30,10,.5)';g.shadowBlur=3*z;g.shadowOffsetY=1.2*z;
 card(g,[[BAND,'#d9a72c',0,0,0,0],[dots(210,1.7),'#a87416',BAND,-1],[dots(230,1.6),'#f6d86a',BAND,-1],[dots(60,1.3),'#fff6c8',BAND,-1]],z);g.restore();g.save();g.shadowColor='rgba(60,30,10,.5)';g.shadowBlur=3*z;g.shadowOffsetY=1.2*z;card(g,[[EGG,'#f2c744',0,0,one,0],str(-4.6,2.6),str(4,2.6),...[-4.6,0,4.6].map(x=>[egg(1.25,1.25,x,.8),'#8a5a1c',EGG,-1])],z);g.restore();};
const hat=(g,n,z)=>{if(n==='band')return band(g,z);if(n==='flowers')return flowers(g,z);if(n==='bow'){const [x,y,w,d]=AT.bow;return laid(g,'bow',M+x,y,w,d);}
 if(n==='bunny')return bunny(g,z);
 const h=HATS[n],[y,b]=AT.brim,[dx,dy,k,q=1]=(AT.own||{})[n]||[0,0,1];laid(g,n,M+dx,y+dy,b/h.o*h.k*k,0,h.x,h.y,(h.h||1)*q);};
const hole=(x,y,a,b)=>{const k=.5523;return `M${r(x-a)} ${r(y)}C${r(x-a)} ${r(y+b*k)} ${r(x-a*k)} ${r(y+b)} ${r(x)} ${r(y+b)}C${r(x+a*k)} ${r(y+b)} ${r(x+a)} ${r(y+b*k)} ${r(x+a)} ${r(y)}C${r(x+a)} ${r(y-b*k)} ${r(x+a*k)} ${r(y-b)} ${r(x)} ${r(y-b)}C${r(x-a*k)} ${r(y-b)} ${r(x-a)} ${r(y-b*k)} ${r(x-a)} ${r(y)}Z`;};
const mask=(g,z)=>{const {r:[a,b],tip:[tx,ty],nose}=AT.mask,[ex,ey]=AT.eye,V=VORN,X=v=>M+v,d=V.both(M,ey-b*.62,[[X(ex*.35),ey-b*.66,X(ex*.6),ey-b-8,X(ex+a*.4),ey-b-8],[X(ex+a+6),ey-b-8,X(tx-8),ty+9,X(tx),ty],[X(tx+1),ty+16,X(ex+a+14),ey+b*.7,X(ex+a*.6),ey+b+5],[X(ex-a*.2),ey+b+9.5,X(ex-a-1),ey+b*.8,M,nose]]);
 card(g,[[V.up(d)+hole(X(-ex)*2,ey*2,a*2,b*2)+hole(X(ex)*2,ey*2,a*2,b*2),'#cc3a33',0,0,0,0]],z);};
const BIG={starg:1.14,heartg:1.08}, SEE={nerd:.95,starg:.6,heartg:.6,shades:.42}, wide=n=>AT.eye[0]*2/.53*AT.glass*(BIG[n]||1), MID={nerd:.5,shades:.48,starg:.52,heartg:.45};
const face=(g,n,z)=>{if(n==='mask')return mask(g,z);if(n==='stache')return laid(g,'stache',M,AT.stache[0],AT.stache[1],0,.5,.42);laid(g,n,M,AT.eye[1],wide(n),0,.5,MID[n]);};
const GLASS={nerd:'M.235 .13C.327 .13 .402 .295 .402 .5C.402 .705 .327 .87 .235 .87C.143 .87 .068 .705 .068 .5C.068 .295 .143 .13 .235 .13Z',shades:'M.09 .26C.12 .10 .36 .10 .40 .25C.43 .55 .36 .86 .25 .86C.12 .86 .07 .62 .09 .26Z',starg:'M.243 .115L.313 .345L.43 .39L.345 .565L.36 .835L.243 .735L.13 .83L.15 .57L.058 .395L.178 .345Z',heartg:'M.235 .245C.27 .12 .40 .08 .405 .34C.405 .55 .31 .73 .235 .85C.15 .73 .058 .55 .06 .34C.065 .09 .2 .12 .235 .245Z'};
const through=(g,n,eyes,box,a)=>{const w=wide(n),h=w*IMG[n].height/IMG[n].width,[ex,ey]=AT.eye;for(const s of [-1,1]){g.save();const T=g.getTransform();g.translate(M,ey-MID[n]*h);g.scale(-s,1);g.translate(-w/2,0);g.scale(w,h);g.clip(new Path2D(GLASS[n]));g.setTransform(T);g.globalAlpha=a;const x=M+s*ex;g.beginPath();g.rect(s<0?M-200:M,-200,200,600);g.clip();g.translate(x,ey);g.scale(.88,.88);g.translate(-x,-ey);g.drawImage(eyes,...box);g.restore();}};
const neck=(g,n)=>{if(n==='bowtie'){const [y,w]=AT.tie;return laid(g,'bowtie',M,y,w);}const [y,w]=AT.neck;laid(g,'scarf',M,y-9,w*160/144,0,.45,0);};
VORNKLEID=window.VORNKLEID={WIDE:{witch:1,wizard:1,pirate:1,jester:1},load,plan,hat,face,neck,through,see:n=>SEE[n]||0,tuck:n=>(AT.tuck||{})[n],AT,HATS,ALL:['cap','band','bow','party','flowers','pirate','wizard','crown','jester','bunny','witch','santa','stache','shades','nerd','heartg','starg','mask','bowtie','scarf'],slot:n=>/^(stache|shades|nerd|heartg|starg|mask)$/.test(n)?'face':/^(bowtie|scarf)$/.test(n)?'neck':'hat'};
})();
(()=>{
const {tube,mat,paint,r1,FOLD,BAND,col:{O,D,C,W,B,N,Y,BD}}=PAPPE.raw,{hole,oval,line,turnD}=GESICHT.raw,{glove}=POSEN, T0=window.TIER&&window.VORNTIER&&VORNTIER[TIER.id], K=2, M=T0?T0.M:106.5, F=T0&&T0.F||'#4d2f24', EK='#5d3d31', RAD=Math.PI/180, one=[1,0,0,1,0,0];
const map=(d,f)=>d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g,(_,a,b)=>{const p=f(+a,+b);return r1(p[0])+' '+r1(p[1]);}), up=d=>map(d,(x,y)=>[x*K,y*K]), flip=d=>map(d,(x,y)=>[2*M-x,y]);
const both=(x0,y0,S)=>{const P=[[x0,y0]],f=v=>2*M-v;let d=`M${x0} ${y0}`;for(const s of S){d+=s.length===2?`L${s.join(' ')}`:`C${s[0]} ${s[1]} ${s[2]} ${s[3]} ${s[4]} ${s[5]}`;P.push(s.slice(-2));}
 for(let i=S.length-1;i>=0;i--){const s=S[i],e=P[i];d+=s.length===2?`L${f(e[0])} ${e[1]}`:`C${f(s[2])} ${s[3]} ${f(s[0])} ${s[1]} ${f(e[0])} ${e[1]}`;}return d+'Z';};
const HEAD=both(M,42,[[127,42,144,47,156,59],[167.5,70.5,173.5,87,174.5,105.4],[189.2,108.8],[190.8,109.2,191.2,110.4,190.2,111.6],[188,115,185,118.4,181.6,121.4],[184.4,123],[185.8,123.8,185.8,125,184.8,126.2],[169,145.5,141,157,M,157]]);
const MUZZLE=both(M,108.6,[[118,108.6,122,118.6,136,118.6],[145,118.6,149.5,114.4,157,115.4],[166,116.6,173,123,178.5,132.5],[200,170],[M,175]]);
const EAR='M124 46C129 34 146 15 165.5 7.8C169.5 6.4 172.4 7.6 174 11C181 25 184 41 183.5 53C183 69 178.5 83 172 95L150 80Z', INNER='M164 25.5C166.6 33 169.6 44 169.8 55C169.8 63 168.6 70 166.6 77L150 72L139 50.5C146 44 155.5 33.5 162.4 25.2C163.2 24.4 163.7 24.6 164 25.5Z',
 DARK='M120 27.5L138.4 28.4Q142 27.2 145 28.6Q145 31.4 146.4 33.4Q147.4 31.8 148.8 30.8Q150.6 31.6 152 33L164 21L171.4 52.5Q176 61 180.5 71.5L200 72L200 -10L120 -10Z';
const hollow=E=>[[E,'rgba(110,50,20,.16)',E,20],[E,'rgba(100,40,15,.2)',E,11],[E,'rgba(90,35,10,.28)',E,4]];
const ear=(right,deg=0,at=[152,62])=>{const s=d=>{let e=map(d,(x,y)=>{const a=deg*RAD,c=Math.cos(a),n=Math.sin(a);return [at[0]+c*(x-at[0])-n*(y-at[1]),at[1]+n*(x-at[0])+c*(y-at[1])];});return up(right?e:flip(e));},E=s(EAR),I=s(INNER);return [[E,O,0,0,0,right?12:-12],[s(DARK),EK,E],[I,C,E],...hollow(I)];};
const sadEar=right=>{const s=d=>{const e=map(d,(x,y)=>[(x-129)/1.153+M,(y-147)/1.153+157]);return up(right?e:flip(e));},E=s('M146 24C156 12 176 6 194 8.4C222 13 240 38 250.6 59C252.6 63.4 250.8 66.6 246.6 67.4C232 70 216 70.6 200 68.6L170 60Z'),I=s('M174 27.6C196 28.6 216 40 228.4 53.4C229.4 54.8 228.8 55.8 227 56C218 57.4 209 57.4 200 56.4L180 50Z');
 return [[E,O,0,0,0,right?70:-70],[s('M220.6 16Q221.4 22.6 224.6 31.4Q221.6 31.6 218.6 31Q219 36.6 217.4 41L229 56L204 58Q205.6 60.6 208 61.4Q206 62.6 206.4 66L206 80L262 80L262 10Z'),EK,E],[I,C,E],...hollow(I)];};
const ov=(x,y,a,b)=>oval(x*K,y*K,a*K,b*K), eyeAt=(x,y,a=10.6,b=14.8,h=[[2.7,-6.6,4,5.1]])=>{const E=ov(x,y,a,b);return [[E,F,0,0,one,0],[E,[(x-8)*K,(y-13)*K,(x+8)*K,(y+13)*K,'rgba(38,18,12,.55)','rgba(146,92,54,.5)'],E,-1],...h.map(q=>[ov(x+q[0],y+q[1],q[2],q[3]),'#fff6ea',0,-1])];};
const EX=31, two=f=>[...f(M-EX,103),...f(M+EX,103)], arc=(d,w=8.5)=>[[up(d),'rgba(120,55,15,.25)',0,w+2.5],[up(d),F,0,w]];
const EYES={auf:(x=0,y=0)=>two((a,b)=>eyeAt(a+x,b+y)), hoch:(x=0,y=0)=>two((a,b)=>eyeAt(a+x,b+y,10.6,14.8,[[3.4,-8,4,5.1]])), gross:()=>two((a,b)=>eyeAt(a,b-1,12.2,17,[[3.4,-7.6,4.6,6],[-4.4,8.4,2,2.4]])),
 traurig:()=>two((a,b)=>eyeAt(a,b+1,10.6,14,[[2.4,-6,3.8,4.8],[-3.6,6.8,1.8,2.2]])), froh:()=>two((a,b)=>arc(`M${a-11} ${b+1.5}C${a-9} ${b-12.5} ${a+9} ${b-12.5} ${a+11} ${b+1.5}`)), zu:()=>two((a,b)=>arc(`M${a-10.5} ${b-1}C${a-8} ${b+7.5} ${a+8} ${b+7.5} ${a+10.5} ${b-1}`,8))};
const NOSE='M97.6 113.2C98 110.9 100.6 110.2 106.5 110.2C112.4 110.2 115 110.9 115.4 113.2C115.8 117.4 111.6 120.6 106.5 120.6C101.4 120.6 97.2 117.4 97.6 113.2Z', SHINE='M101.6 112.7Q106.5 111.4 111.4 112.7';
const L=(P,a=6.4,b=6.4)=>line(P.map(p=>p.map(v=>v*K)),a,b,up(HEAD)), H=(d,t,b,g)=>hole(up(d),t*K,b*K,g.map(v=>v*K));
const MOUTH={
 smile:L([[91,128.2],[95.5,131.2],[100.6,133],[M,133.6],[112.4,133],[117.5,131.2],[122,128.2]]),
 offen:H('M89.6 126.6C95 128.7 100.6 129.7 106.5 129.7C112.4 129.7 118 128.7 123.4 126.6C124.9 126 125.8 126.8 125.6 128.4C124.4 138.6 116.6 146 106.5 146C96.4 146 88.6 138.6 87.4 128.4C87.2 126.8 88.1 126 89.6 126.6Z',126,146,[M,146.2,12.4,9.4]),
 jubel:H('M88.4 124.6C94 126.9 100 128 106.5 128C113 128 119 126.9 124.6 124.6C126.2 124 127.1 124.8 126.9 126.6C125.8 139.4 117.6 148 106.5 148C95.4 148 87.2 139.4 86.1 126.6C85.9 124.8 86.8 124 88.4 124.6Z',124,148,[M,148.2,13.4,11]),
 o:H('M106.5 126C112 126 115 130.6 115 136.8C115 143 111.8 147.4 106.5 147.4C101.2 147.4 98 143 98 136.8C98 130.6 101 126 106.5 126Z',126,147,[M,148,7.2,8.4]),
 denkt:L([[108.6,133.4],[112.6,131.6],[117,131],[121.6,131.8]],6,5),
 schief:L([[98.6,132.6],[104,133.6],[110,133],[116,130.6],[120.6,127.4]],5.4,6.4),
 traurig:L([[97.8,134.2],[101.6,132.2],[M,131.5],[111.4,132.2],[115.2,134.2]])};
const END=212, SHIRT=both(M,150,[[137.6,150],[138.6,158],[138.8,166,140.2,176,143.6,186],[147,195,148.4,203,148.8,END],[M,END]]), YELLOW=both(M,140,[[131.4,140],[131.6,160],[132,176,134,190,140.6,220],[M,220]]);
const shirt=()=>[[SHIRT,B],[YELLOW,Y,SHIRT],[ov(M,154,20.4,18.8),C,SHIRT],[ov(M,153.4,16.6,15.6),D,SHIRT],[ov(M,190,15,15),W,SHIRT],['M99.6 183.6L113 183.6L104.6 199',B,0,9.4]].map(l=>[typeof l[0]==='string'&&(l[0]===SHIRT||l[0]===YELLOW||l[3])?up(l[0]):l[0],l[1],l[2]?up(SHIRT):0,l[3]||0,l[3]?one:0,0]);
const ARM='M134 154C146 157 157 171 163.4 187C166.8 195.6 169.2 204 170.4 212L140 212L132 170Z', rest=right=>[[up(right?ARM:flip(ARM)),O,0,0,0,right?-14:14]];
const TAIL='M19.6 132.4C20.6 131 21.8 131.2 22.6 132.6C28 142.4 38 147.6 47 153.4C60 161 72 172 78 186L84 212L17.6 212C10.6 199.6 6 186 6.2 171C6.6 156 12.4 143 19.6 132.4Z', TIP='M-4 184L8.4 183.4Q11.4 185.6 13.4 187.4Q14 180 15.6 174Q21 179 26.4 183.2Q27.4 174.6 28.6 166.4Q35 168.4 41.6 169.2Q41.6 164 41.4 159.4Q46 160.2 52 160L60 120L-4 120Z';
const tail=()=>[[up(TAIL),D,0,0,0,-24],[up(TIP),C,up(TAIL),0,0,-24]];
const limb=(p,q,e,w0,w1)=>{const c=[0,1].map(i=>2*q[i]-(p[i]+e[i])/2),at=t=>{const u=1-t,a=2*u*(c[0]-p[0])+2*t*(e[0]-c[0]),b=2*u*(c[1]-p[1])+2*t*(e[1]-c[1]),l=Math.hypot(a,b)||1;return [u*u*p[0]+2*u*t*c[0]+t*t*e[0],u*u*p[1]+2*u*t*c[1]+t*t*e[1],b/l,-a/l,(w0+(w1-w0)*t)/2];},
  Q=Array.from({length:61},(_,i)=>at(i/60)),out=v=>!Q.some(m=>Math.hypot(v[0]-m[0],v[1]-m[1])<m[4]-.5),A=Q.map(m=>[m[0]+m[2]*m[4],m[1]+m[3]*m[4]]),B=Q.map(m=>[m[0]-m[2]*m[4],m[1]-m[3]*m[4]]).reverse();
 const m=Q[0],R=Array.from({length:11},(_,i)=>{const t=(i+1)/12*Math.PI,c=Math.cos(t),n=Math.sin(t);return [m[0]-m[4]*(c*m[2]-n*m[3]),m[1]-m[4]*(c*m[3]+n*m[2])];});
 return 'M'+[...A.filter(out),...B.filter(out),...R].map(v=>v.map(r1).join(' ')).join('L')+'Z';};
const lift=(s,e,w,[kind,deg,size=1,flipped])=>{const T={d:limb(...[s,e,w].map(p=>p.map(v=>v*K)),...A.sizes)},q=flipped?-1:1;return [[T.d,O,0,0,0,Math.atan2(w[1]-s[1],w[0]-s[0])/RAD+90],...(typeof kind==='string'?glove(kind,mat(w[0]*K,w[1]*K,deg,size,size*q),false):kind(mat(w[0]*K,w[1]*K,deg,size,size*q)))];};
const mx=p=>[2*M-p[0],p[1]];
const fold=(d,m,c)=>[[d,FOLD[0],c,11,m],[d,FOLD[1],c,6.5,m],[d,FOLD[2],c,2.6,m]];
const cuff=m=>T0&&T0.nocuff?[]:[[BAND,BD,0,0,m,0]];
const HANDS={
 offen:['M31 122.4C24 117 14 110 8.4 102.6C4.6 97 9 92 14.6 94.6C17.6 96 20 98 22.6 99.4C19 94.6 15.6 89.6 14.2 85.6C12.4 79.6 18 76.8 22.2 81C25.6 84.6 28.4 88 31.4 91C29.6 86.6 28 82 27.6 78.4C27.2 72.4 33.6 70.6 36.8 75.4C40.8 81.6 43.6 87 46.2 92.2C48.4 89.4 51 86.6 53.6 84.8C58.4 82 62 86 60.6 91C58.6 97.6 56 104.6 50.6 111.6C45 118 38 121.6 31 122.4Z',['M31.4 91C30.4 88.6 29.4 85.8 28.6 83','M22.6 99.4C20 96.6 17.6 93 16 90','M46.2 92.2C41 97 38.6 102 39.4 108'],24.5],
 faust:['M27 118C18 114 9 106 8 98C7.4 90 11 85 16 82C20 79.4 24 79.6 26 78.6C30 75.6 38 75.6 41 79.6C43 82 42.6 84 43 85.4C48 86 51.6 90 51.4 96C51.2 104 46 110 40 113.6C36 116 31 118 27 118Z',['M43.4 85.6C35 85 30.6 88.6 31 93.6C31.4 98.6 36 101 44 100.2','M31.6 100C27.6 102 25.4 104.8 22 106.4C18.4 108 14.6 106.6 12.4 104','M34 86.6C32.6 84.8 31.8 83.4 31.4 81.6'],14.5],
 zeigen:['M27 169C20 168 10 158 8 150C6.6 143 12 137.6 18 134.8C20.6 133.4 22.6 132.6 24 131.8C22 126.6 20.6 121 20.4 117C20.4 110.6 27.6 110 30.6 114C34 119 36.6 128 38 135C44 136.4 48 141 47.6 147C47.4 155 43.6 161.4 38 165C34.6 167 31 168.6 27 169Z',['M38 135.4C30 135 25.4 139 26 144C26.6 148.6 32 150.6 39 149.2','M27.4 149C24.4 152.6 22 155.4 18.6 156C15.4 156.4 12.6 155 11 152.4','M24 132C23.2 130 22.6 128 22 125.6'],16.5],
 kinn:['M131 188C122 184 116 180 115 175C112.6 171 113 166 116 164C116 160 119 156.4 123 155.6C118 155 114.6 151.6 116.4 147.6C118 143.6 126 144 132 146C136 147.4 139 149.6 141 151.6C142.6 148.6 145.6 147 149.6 147.4C150 152 149.4 156 149 160C150 168 149.4 172 147 176C143 182 138 186 131 188Z',['M122 155.6C126.6 154.8 131.6 155.2 136 156.6','M116 164.4C119 165 122 164.4 124.6 162.8','M141 151.8C142 153.2 142.6 154.8 142.8 157'],1.5],
 finger:['M87.6 144C91 140 98 143.6 104 148C108.6 151.4 112 153.6 114.6 153C115.6 147 119.6 142.6 123.6 145.6C127 149.4 124.6 156 123.6 162C128.6 170 128 179 121.6 184C112 190 98 186.6 92.4 178.6C88 172 89.6 165.6 94 161.6C92 158.4 93 155.4 96 154.4C91.6 151.6 84.8 148 87.6 144Z',['M94.2 161.8C98.6 159.4 103.6 159.6 107.6 162'],-15.5]};
if(T0&&T0.nocuff)for(const [k,a,b] of [['offen','C45 118 38 121.6 31 122.4Z','C53 118 49 127.6 41.6 129C36 129.6 33 126.4 31 122.4Z'],['faust','C51.2 104 46 110 40 113.6C36 116 31 118 27 118Z','C51.2 106 51.6 115 45 120C39 124.4 31 123 27 118Z'],['zeigen','C47.4 155 43.6 161.4 38 165C34.6 167 31 168.6 27 169Z','C47.6 156 48.6 166 42.4 171C37 175 30 174 27 169Z'],['finger','C128.6 170 128 179 121.6 184C112 190 98 186.6 92.4 178.6','C130 170 133 182 126 187.4C116 193.6 98 188 92.4 178.6']]){if(!HANDS[k][0].includes(a))throw new Error('vorn.js: hand '+k+' has changed');HANDS[k][0]=HANDS[k][0].replace(a,b);}
const NOW={h:[0,0]},traced=(k,out=0,right)=>m=>{const [d,l,o]=HANDS[k],g=v=>{const e=map(v,(x,y)=>[x-106.5+M-o-out+NOW.h[0],y+NOW.h[1]]);return up(right?flip(e):e);},D=g(d);return [[D,C,0,0,one,0],...l.flatMap(v=>fold(g(v),one,D)),...cuff(m)];};
const PALM=(T0&&T0.nocuff?'M0 26C-15 18 -15 -18 0 -26':'M0 26C-5 10 -5 -10 0 -26')+'C10 -31 18 -34 24 -42C31 -55 47 -55 50 -44C52 -37 48 -30 44 -25C62 -27 84 -25 96 -16C106 -8 105 7 95 14C80 24 60 27 42 28C26 29 10 29 0 26Z', palm=m=>[[PALM,C,0,0,m,0],...['M44 -25C40 -21 35 -18 29 -17','M100 -2C90 -4 80 -4 70 -2'].flatMap(d=>fold(d,m,PALM)),...cuff(m)];
const POSE={
 smile:{mouth:'smile',eyes:'auf'},
 point:{gap:5,holes:1,mouth:'offen',eyes:'auf',arms:'point',left:[[86,168],[45,196],[17.5,168],[traced('zeigen',3),-117,.92]]},
 think:{mouth:'denkt',eyes:['hoch',3,-3],tilt:-7,ears:[8,0],arms:'think',front:[[166,234],[158,212],[T0?138:141.5,T0?184:186],[traced(T0?'finger':'kinn'),-128,.92]]},
 shrug:{gap:5,holes:1,mouth:'schief',eyes:'auf',tilt:3,arms:'shrug',left:[[84,166],[55,194],[28,171],[palm,-164,.8,1]],right:[[84,166],[55,194],[28,171],[palm,-16,.8]]},
 wow:{mouth:'o',eyes:'gross',ears:[-3,-3]},
 sad:{mouth:'traurig',eyes:'traurig',sad:1,low:3},
 wave:{gap:5,mouth:'offen',eyes:'auf',tilt:3,arms:'wave',left:[[90,164],[45,156],[17.5,121],[traced('offen',4),-119,.92]]},
 cheer:{gap:5,by:[7,17],in:5,mouth:'jubel',eyes:'froh',arms:'cheer',left:[[90,164],[42,157],[17,118],[traced('faust',5),-113,.92]],right:[[90,164],[42,157],[17,118],[traced('faust',5,1),-67,.92]]}
};
const Z=2.4, PLAIN=[-120,-70,680,560], WIDE=[-200,-220,840,710];let BOX=PLAIN;const pic=(l,z)=>paint(l,{z,box:BOX,light:[80,20,360,440],all:[-100,-100,800,800]});
const put=(g,c,z)=>g.drawImage(c,0,0), blank=z=>{const c=document.createElement('canvas');c.width=BOX[2]*z;c.height=BOX[3]*z;return c;};
const shadow=(g,c,z)=>{g.save();g.globalCompositeOperation='source-atop';g.shadowColor='rgba(50,15,0,.6)';g.shadowBlur=15*z;g.shadowOffsetX=-2*z;g.shadowOffsetY=8*z;g.drawImage(c,0,0);g.restore();g.drawImage(c,0,0);};
const A={M,END,ink:F,sizes:[62,45],
 head(p,{mouth,eyes,x,y,w={}}){const e=p.ears||[0,0],h=up(HEAD);if(w.part)return EYES[eyes](x,y);return [...(w.bare?[]:p.sad?[...sadEar(0),...sadEar(1)]:[...ear(0,e[0]),...ear(1,e[1])]),[h,O,0,0,0,0],[up(MUZZLE),C,h],[up(NOSE),F,1],[up(SHINE),'rgba(255,235,215,.22)',0,3.4],...MOUTH[mouth],...EYES[eyes](x,y)];},
 shirt,rest,tail,shift:{shrug:{h:[-6,8]},cheer:{h:[-3,-2]}},...(T0?T0.make({up,map,flip,both,ov,L,H,arc,hollow,fold,O,D,C,W,B,N,Y,FOLD,K,M,F,one,paint,HANDS,limb}):{})};
const headOf=(p,z,w={})=>{const [n,x=0,y=0]=[].concat(p.eyes),[l,q]=p.ears||[0,0];return pic(A.head(w.turn?{...p,ears:[l+w.turn,q+w.turn]}:p,{mouth:p.mouth,eyes:n,x,y,w}),z);};
const gild=im=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d'),coat=(op,col,a)=>{g.globalCompositeOperation=op;g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,c.width,c.height);};g.drawImage(im,0,0);coat('color','#e0a024',1);coat('color-burn','#e0c070',.45);coat('overlay','#e8b030',.3);g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.drawImage(im,0,0);g.globalCompositeOperation='source-over';return c;};
const dressed=(p,z,o)=>{const W=o.wear||{},Q=window.VORNKLEID,w=Q&&(W.hat||W.face)?Q.plan(W):{},m=o.gold?gild:c=>c,h=m(headOf(p,z,w));if(!w.on)return h;const g=h.getContext('2d'),on=f=>{const c=blank(z),k=c.getContext('2d');k.imageSmoothingQuality='high';k.setTransform(z*K,0,0,z*K,-BOX[0]*z,-BOX[1]*z);f(k);return c;};
 const T=W.hat&&Q.tuck(W.hat);if(T){const H=on(k=>{Q.hat(k,W.hat,z);k.fillRect(M-42,-10,84,T+10);});g.save();g.beginPath();g.rect(0,0,h.width,(T*K-BOX[1])*z);g.clip();g.globalCompositeOperation='destination-in';g.drawImage(H,0,0);g.restore();}
 if(W.hat&&!o.nohat)shadow(g,on(k=>Q.hat(k,W.hat,z)),z);if(W.hat&&A.eyesOver)shadow(g,m(headOf(p,z,{part:'vorn'})),z);if(W.face){shadow(g,on(k=>Q.face(k,W.face,z)),z);const e=Q.see(W.face);if(e)g.drawImage(on(k=>Q.through(k,W.face,m(headOf(p,z,{part:'augen'})),[BOX[0]/K,BOX[1]/K,BOX[2]/K,BOX[3]/K],e)),0,0);}return h;};
const placed=(p,k)=>{const [s,e,w,q]=p[k],S=A.shift[p.arms]||{},a=S.s||[0,0],h=(S.h||[0,0]).map((v,i)=>v+(p.by||[0,0])[i]),o=M-106.5,mv=(v,d)=>[v[0]+o+d[0],v[1]+d[1]],l=[mv(s,a),mv(e,[(a[0]+h[0])/2+(S.e||[0,0])[0]+(p.in||0),(a[1]+h[1])/2+(S.e||[0,0])[1]]),mv(w,h)];NOW.h=h;return lift(...(k==='right'?l.map(mx):l),q);};
function draw(name,o={}){BOX=o.wear&&o.wear.hat?WIDE:PLAIN;const z=o.z||Z,gold=o.gold?gild:c=>c,p={...POSE[name],...(A.pose&&A.pose[name])},a=blank(z),g=a.getContext('2d'),own=A.arms&&A.arms[name];
 const arms=[...(own&&own.left?own.left:p.left?placed(p,'left'):A.rest(0)),...(own&&own.right?own.right:p.right?placed(p,'right'):A.rest(1))],layers=[...(A.tail?A.tail(p):[]),...arms,...A.shirt(p)];
 put(g,gold(pic(layers,z)));if(o.wear&&o.wear.neck){const n=blank(z),k=n.getContext('2d');k.imageSmoothingQuality='high';k.setTransform(z*K,0,0,z*K,-BOX[0]*z,-BOX[1]*z);VORNKLEID.neck(k,o.wear.neck);shadow(g,n,z);}g.globalCompositeOperation='destination-in';g.fillRect(0,0,a.width,(A.END*K-BOX[1])*z);g.globalCompositeOperation='source-over';
 const t=(p.tilt||0)*RAD,cx=(M*K-BOX[0])*z,cy=((A.pivot||150)*K-BOX[1])*z;turned=c=>{const h=blank(z),q=h.getContext('2d');q.imageSmoothingQuality='high';q.translate(cx,cy+(p.low||0)*K*z);q.rotate(t);q.translate(-cx,-cy);q.drawImage(c,0,0);return h;};
 shadow(g,turned(dressed(p,z,o)),z);
 if(o.wear&&window.VORNKLEID&&VORNKLEID.WIDE[o.wear.hat]&&(p.left||p.right)){const f=blank(z),k=f.getContext('2d'),H=blank(z),m=H.getContext('2d');shadow(k,gold(pic(arms,z)),z);m.setTransform(z*K,0,0,z*K,-BOX[0]*z,-BOX[1]*z);VORNKLEID.hat(m,o.wear.hat,z);const hd=turned(dressed(p,z,{...o,nohat:1})),w=blank(z),d=w.getContext('2d'),T=turned(H);for(let i=0;i<24;i++)d.drawImage(T,Math.cos(i*Math.PI/12)*24*z,Math.sin(i*Math.PI/12)*24*z);d.drawImage(T,0,0);shadow(k,hd,z);k.globalCompositeOperation='destination-in';k.drawImage(w,0,0);k.drawImage(pic(arms,z),0,0);k.globalCompositeOperation='destination-out';k.drawImage(hd,0,0);g.drawImage(f,0,0);}
 if(p.front){const f=blank(z),k=f.getContext('2d');k.drawImage(gold(pic(own&&own.front?own.front:placed(p,'front'),z)),0,0);k.globalCompositeOperation='destination-in';k.fillRect(0,0,f.width,(A.END*K-BOX[1])*z);shadow(g,f,z);}
 return a;}
const dist=(on,w,h)=>{const I=1e9,d=new Float32Array(w*h);for(let i=0;i<w*h;i++)d[i]=on[i]?0:I;const n=Math.max(w,h),f=new Float32Array(n),v=new Int32Array(n),z=new Float32Array(n+1);
 const row=(o,st,m)=>{for(let q=0;q<m;q++)f[q]=d[o+q*st];let k=0;v[0]=0;z[0]=-I;z[1]=I;for(let q=1;q<m;q++){let s;do{const r=v[k];s=(f[q]+q*q-f[r]-r*r)/(2*q-2*r);}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=I;}k=0;for(let q=0;q<m;q++){while(z[k+1]<q)k++;d[o+q*st]=(q-v[k])**2+f[v[k]];}};
 for(let x=0;x<w;x++)row(x,w,h);for(let y=0;y<h;y++)row(y*w,1,w);return d.map(Math.sqrt);};
const around=(A,W,H,room)=>{let l=W,t=H,r=0,b=0;for(let y=0,i=3;y<H;y++)for(let x=0;x<W;x++,i+=4)if(A[i]>8){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;b=y;}l=Math.max(0,l-room);t=Math.max(0,t-room);return [l,t,Math.min(W,r+1+room)-l,Math.min(H,b+1+room)-t];};
const HOLE=40;
function edged(name,o={}){const z=o.z||Z,a=o.drawn||draw(name,o),R=(o.edge==null?14:o.edge)*z,E=(POSE[name].gap||16)*z,c=blank(z),g=c.getContext('2d'),F0=a.getContext('2d').getImageData(0,0,a.width,a.height).data,[X0,Y0,w,h]=around(F0,a.width,a.height,Math.ceil(R+E)+4),A=a.getContext('2d').getImageData(X0,Y0,w,h).data,on=new Uint8Array(w*h);
 for(let i=0;i<w*h;i++)on[i]=A[i*4+3]>127;const big=dist(on,w,h),out=new Uint8Array(w*h),st=[0];
 out[0]=1;while(st.length){const i=st.pop(),x=i%w;for(const j of [x&&i-1,x<w-1&&i+1,i-w,i+w])if(j!==false&&j>=0&&j<w*h&&!out[j]&&big[j]>R+E){out[j]=1;st.push(j);}}
 const seen=new Uint8Array(w*h);for(let s=0;s<w*h&&POSE[name].holes;s++)if(!out[s]&&!seen[s]&&big[s]>R+E){const l=[s];seen[s]=1;for(let n=0;n<l.length;n++){const i=l[n];for(const j of [i-1,i+1,i-w,i+w])if(!out[j]&&!seen[j]&&big[j]>R+E){seen[j]=1;l.push(j);}}if(l.length>HOLE*z*z)for(const i of l)out[i]=1;}
 const back=dist(out,w,h),I=g.createImageData(w,h);for(let i=0;i<w*h;i++){const v=Math.min(1,Math.max(0,back[i]-E+.5));I.data[i*4]=253;I.data[i*4+1]=252;I.data[i*4+2]=248;I.data[i*4+3]=v*255;}g.putImageData(I,X0,Y0);
 g.globalCompositeOperation='source-atop';g.shadowColor='rgba(60,40,20,.28)';g.shadowBlur=9*z;g.shadowOffsetX=-1.5*z;g.shadowOffsetY=3*z;g.drawImage(a,0,0);g.shadowColor='transparent';g.globalCompositeOperation='source-over';g.drawImage(a,0,0);return c;}
const first=(name,q=2,o={})=>draw(name,{...o,z:q/K*1.5});
function cropped(name,q=2,o={}){const a=edged(name,{...o,z:q/K*1.5}),W=a.width,h=a.height,d=a.getContext('2d').getImageData(0,0,W,h).data;let l=W,t=h,r=0,b=0;for(let y=0;y<h;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>8){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}
 const w=(r-l+1)/1.5/q,H=(b-t+1)/1.5/q,c=document.createElement('canvas');c.width=Math.round(w*q);c.height=Math.round(H*q);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(a,l,t,r-l+1,b-t+1,0,0,c.width,c.height);return {c,w:Math.round(w),h:Math.round(H),x:l/1.5/q+BOX[0]/K-M,y:t/1.5/q+BOX[1]/K-END};}
VORN=window.VORN={cropped,first,A,POSE,ids:Object.keys(POSE),draw,edged,BOX:PLAIN,both,up,map,ov,paint,K,M,Z,EYES,MOUTH};
})();
// free(): gives the memory of all working sheets back (old iPads only have a little for canvases)
return {VORN,KLEID:VORNKLEID,free:()=>{for(const c of POOL.splice(0))if(!c.keep)c.width=c.height=0;}};};return id=>made[id]||(made[id]=make(id));})();
