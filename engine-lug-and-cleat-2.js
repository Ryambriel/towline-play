/* Towline / harbour physics. A fixed chart makes every attempt comparable. */
(function(g){
'use strict';
const W=800,H=600,ROUND=60, TAU=Math.PI*2;
const DOCK={id:'west',name:'West Dock',x:117,y:468,r:58,side:'west',plate:['WEST','DOCK']};
const ROCKS=[
  [345,230,37],[390,207,42],[439,225,32],[467,267,43],[425,275,32],
  [670,457,37],[703,485,44],[739,462,35],[647,495,27],
  [80,117,40],[113,94,30],[65,155,28],[575,79,24],[597,54,31]
];
const SALVAGE=[
  [225,415,20,'crate'],[279,321,25,'sack'],[525,394,38,'bell'],[565,182,45,'bell'],
  [671,279,62,'motor'],[405,118,49,'motor'],[712,113,40,'crate'],[386,491,30,'sack'],
  [532,532,43,'drum'],[735,370,65,'motor'],[198,188,35,'crate'],[263,112,45,'sack'],
];
const freezeMap=data=>Object.freeze({...data,spawn:Object.freeze(data.spawn),
 docks:Object.freeze(data.docks.map(d=>Object.freeze({...d,plate:Object.freeze(d.plate)}))),
 rocks:Object.freeze(data.rocks.map(Object.freeze)),salvage:Object.freeze(data.salvage.map(Object.freeze)),
 crossings:Object.freeze((data.crossings||[]).map(Object.freeze))});
const MAPS=Object.freeze({
 gale:freezeMap({id:'gale',name:'Gale Point',w:W,h:H,spawn:{x:132,y:456,a:-.47},docks:[DOCK],rocks:ROCKS,salvage:SALVAGE}),
 cutwater:freezeMap({id:'cutwater',name:'Cutwater Reach',w:1160,h:720,spawn:{x:130,y:538,a:-.14},
  docks:[
   {id:'ferry',name:'Ferry Slip',x:110,y:540,r:58,side:'west',plate:['FERRY','SLIP']},
   {id:'rail',name:'Rail Quay',x:1050,y:177,r:62,side:'east',plate:['RAIL','QUAY']}
  ],
  rocks:[[215,323,49],[307,350,49],[392,337,52],[483,349,47],[658,343,47],[745,329,49],[828,351,45],
   [1000,417,51],[1090,403,55],[1107,490,45],[763,101,44],[843,115,35],[91,135,49],[176,103,47],
   [247,159,42],[457,610,44],[543,601,38]],
  salvage:[[229,520,26,'crate'],[339,464,34,'sack'],[584,492,52,'drum'],[739,506,65,'motor'],[930,470,79,'motor'],
   [888,241,51,'crate'],[771,211,57,'sack'],[547,175,74,'drum'],[406,204,57,'motor'],[949,570,42,'sack']],
  divide:350,crossings:[{x:138,y:350,loadPenalty:4},{x:571,y:350,loadPenalty:12},{x:931,y:350,loadPenalty:0}]
 }),
 slingwater:freezeMap({id:'slingwater',name:'Slingwater Mill',w:980,h:650,spawn:{x:127,y:421,a:-.08},
  summary:'The mill buys canvas bales by springline. Tow the striped bale past the brass post, then slip it between the two green fenders.',
  labels:[['SALT MARSH',254,145],['MILL RACE',715,263],['FLOUR STORES',830,518]],
  buoys:[[251,467],[385,463],[736,491]],water:'#365e55',
  docks:[{id:'steps',name:'Fish Steps',x:105,y:422,r:59,side:'west',plate:['FISH','STEPS']},
         {id:'stores',name:'Flour Stores',x:886,y:432,r:52,side:'east',plate:['FLOUR','STORES']}],
  rocks:[[85,143,51],[161,115,43],[240,95,36],[407,180,31],[468,150,50],[663,161,41],[837,170,39],
         [808,552,32],[745,572,45],[397,575,40],[303,548,30],[543,523,26],[642,278,23],[687,427,20]],
  salvage:[[233,410,47,'crate'],[227,319,28,'sack'],[498,320,49,'drum'],[553,453,55,'bell'],
           [780,342,61,'motor'],[676,508,53,'drum'],[360,241,46,'sack']],
  sling:rig('mill','Canvas bale','Mill chute','#cf9a43',455,409,41,667,367,1,0,50,168,1.04,1,0,0)
 }),
 fiddler:freezeMap({id:'fiddler',name:'Fiddler’s Elbow',w:1190,h:780,spawn:{x:131,y:574,a:-.18},
  summary:'A herring float and a crooked tide. Pass the Elbow post, feather the turn and cast north through the narrow jaws. The cross-ebb sets loose freight east.',
  labels:[['HOOK BANK',334,267],['THE ELBOW',681,546],['HERRING STAITH',843,215],['SALT HOUSE',923,650]],
  buoys:[[318,597],[447,502],[568,418],[885,477],[937,390]],water:'#284d64',
  docks:[{id:'net',name:'Net Wharf',x:103,y:576,r:58,side:'west',plate:['NET','WHARF']},
         {id:'ice',name:'Ice House',x:1090,y:301,r:52,side:'east',plate:['ICE','HOUSE']}],
  rocks:[[178,375,53],[261,349,52],[342,344,37],[414,358,33],[473,239,48],[547,230,32],[759,544,40],
         [820,568,42],[883,548,29],[922,382,42],[978,426,36],[785,293,22],[633,283,22],[647,135,40],
         [624,683,43],[470,657,46],[1011,131,36],[951,119,40]],
  salvage:[[251,552,67,'drum'],[340,452,49,'crate'],[485,551,62,'bell'],[618,421,73,'motor'],
           [875,310,83,'sack'],[839,176,91,'motor'],[1008,590,66,'crate'],[528,310,68,'sack']],
  sling:rig('elbow','Iced herring','Smokehouse jaws','#7cc3d9',681,482,45,708,260,0,-1,32,282,1.02,-1,52,0)
 }),
 cable:freezeMap({id:'cable',name:'Cable Sound',w:1760,h:940,round:90,expedition:true,water:'#294f53',
  spawn:{x:135,y:598,a:-.04},docks:[{id:'spool',name:'Spool Quay',x:110,y:600,r:60,side:'west',plate:['SPOOL','QUAY']}],
  summary:'One quay, two choices. Sweep the buoy line for easy freight or run east past the cable towers for heavier pay. Nothing sells out there. Bring it all back to Spool Quay.',
  labels:[['THE HOME LEAD',346,673],['NORTH OF THE CABLE',1070,297],['CUT ENDS',1486,500],['WIRE BANK',835,738]],
  buoys:[[340,650],[581,638],[734,525],[1124,490],[1320,585]],
  rocks:[[340,290,54],[424,267,48],[483,293,40],[510,337,31],[745,348,60],[813,327,50],[887,310,36],
   [726,735,52],[807,754,48],[897,743,42],[986,733,30],[1100,167,62],[1204,157,49],[1269,186,40],
   [1240,419,36],[1326,397,41],[1354,778,58],[1429,800,44],[1646,314,50],[1609,366,33],[305,839,43]],
  salvage:[[265,600,22,'crate'],[439,556,33,'sack'],[626,563,46,'drum'],[620,440,58,'bell'],[972,534,89,'crate'],
   [1105,365,119,'motor'],[1398,291,157,'motor'],[1505,547,174,'drum'],[1485,654,142,'bell'],[1134,668,96,'sack'],
   [943,188,108,'crate'],[529,796,57,'sack'],[1573,150,186,'motor'],[982,867,94,'crate']]
 }),
 lantern:freezeMap({id:'lantern',name:'Lantern Narrows',w:1590,h:1310,round:90,expedition:true,water:'#364f60',
  spawn:{x:143,y:1061,a:-.25},docks:[{id:'wick',name:'Wick Landing',x:110,y:1070,r:65,side:'west',plate:['WICK','LANDING']}],
  summary:'The lower reach carries cheap stores. Thread the central narrows for the bell cargo above the islands, or tow the long way round their eastern tip. Wick Landing is the only buyer.',
  labels:[['LOWER REACH',455,1122],['THE NARROWS',730,695],['EAST ABOUT',1400,829],['BELL WATER',911,235],['LAMP BLACK',295,370]],
  buoys:[[499,972],[615,829],[747,652],[775,506],[1284,698],[1397,568],[492,387]],
  rocks:[[175,771,51],[265,721,58],[363,690,61],[472,670,59],[578,650,54],[618,587,35],
   [874,633,56],[965,653,57],[1060,674,54],[1147,713,51],[1208,737,37],
   [314,333,63],[397,288,46],[574,305,55],[625,261,33],[996,361,45],[1092,380,53],[1166,411,36],
   [1190,974,68],[1280,1004,51],[831,1115,53],[897,1138,39],[805,78,45],[1250,141,48],[1432,358,48]],
  salvage:[[280,1040,25,'sack'],[467,946,38,'crate'],[626,896,52,'drum'],[514,810,67,'sack'],[720,600,98,'motor'],
   [796,442,128,'drum'],[646,385,153,'bell'],[824,207,212,'motor'],[1123,200,221,'bell'],[1324,493,178,'crate'],
   [1410,810,114,'motor'],[1110,874,85,'sack'],[658,1205,68,'crate'],[219,470,133,'drum'],[415,159,197,'motor']]
 }),
 boom:freezeMap({id:'boom',name:'Boomtown Reach',w:1680,h:1000,round:90,expedition:true,water:'#425b55',
  spawn:{x:137,y:710,a:0},docks:[{id:'saw',name:'Sawpit Slip',x:107,y:710,r:60,side:'west',plate:['SAWPIT','SLIP']}],
  summary:'The log booms broke. Two timber bundles circle the mill islands. Aim ahead of a bundle to intercept it, or work the anchored freight in Shore Lane. Bring every load to Sawpit Slip.',
  labels:[['SHORE LANE',383,794],['SAWPIT EDDY',583,400],['UPPER BOOM',1205,275],['OLD MILL CUT',906,677],['RACK WATER',1215,837]],
  buoys:[[349,633],[417,478],[811,554],[904,451],[1447,482],[1027,649]],
  rocks:[[261,417,44],[324,378,37],[397,351,28],[582,461,43],[642,463,32],[850,255,51],[907,192,46],
         [1182,315,57],[1258,326,38],[1512,174,51],[1556,235,41],[805,702,42],[870,738,34],
         [943,824,54],[1034,838,39],[1355,696,53],[1430,667,53],[1567,707,32],[366,925,47]],
  salvage:[[268,710,23,'crate'],[415,671,35,'sack'],[577,647,47,'bell'],[429,811,42,'drum'],
           [805,468,105,'crate'],[1484,322,162,'crate'],[883,498,68,'sack'],[972,609,78,'motor'],
           [1279,514,102,'bell'],[1467,856,147,'motor'],[1131,739,84,'drum'],[512,240,65,'sack'],[1501,114,139,'crate']],
  // Each log boom circles an island. Positions are analytic and bounded: dropped
  // cargo never snaps back upstream and the same watch always starts on the same tide.
  eddies:Object.freeze([
   Object.freeze({id:4,x:595,y:468,rx:210,ry:104,period:27,phase:0,sign:1}),
   Object.freeze({id:5,x:1210,y:322,rx:274,ry:132,period:31,phase:0,sign:-1})
  ])
 }),
 brine:freezeMap({id:'brine',name:'Brine Kilns',w:1640,h:920,round:90,expedition:true,water:'#315c5c',
  spawn:{x:141,y:480,a:-.05},docks:[{id:'saltsteps',name:'Salt Steps',x:108,y:482,r:62,side:'west',plate:['SALT','STEPS']}],
  summary:'Cross the marked salt pan with one or two pieces at any tide. At low water, three or more drag in the mud. Catch high water with a long tow, or take the deep channel north. Salt Steps buys every load.',
  labels:[['PAN ROAD',824,450],['DEEP LEAT',825,183],['KILN LANDING',1390,358],['BRINE YARD',275,555]],
  buoys:[[480,449],[916,298],[1213,447],[528,247],[812,211],[1090,233]],
  rocks:[[267,246,53],[327,221,42],[420,201,28],[638,62,53],[722,71,44],[984,78,47],[1039,107,37],
         [1290,153,55],[1365,161,44],[1450,126,34],[1540,574,43],[1469,611,38],[414,710,49],
         [583,688,57],[680,707,58],[793,688,59],[911,697,60],[1020,693,52],[1142,700,49],[1270,770,49]],
  salvage:[[276,480,27,'sack'],[407,429,43,'crate'],[341,562,49,'drum'],[729,450,69,'sack'],
           [1256,458,129,'motor'],[1360,425,158,'bell'],[1458,404,169,'drum'],[1148,254,91,'crate'],
           [817,187,73,'drum'],[592,264,49,'bell'],[1474,255,150,'motor'],[257,746,39,'crate'],[1065,526,198,'bell']],
  pan:Object.freeze({x:831,y:454,rx:374,ry:156,period:36,high:14,minLoad:3})
 }),
 needle:freezeMap({id:'needle',name:'Needle Pass',w:1620,h:960,round:90,expedition:true,water:'#355565',
  spawn:{x:116,y:635,a:-.18},docks:[{id:'eye',name:'Eyelet Quay',x:98,y:639,r:60,side:'west',plate:['EYELET','QUAY']}],
  summary:'Two broken training walls guard the foundry freight. Their gaps do not line up. Slip a short tow through the dogleg or take the wide southern end with a longer line. Only Eyelet Quay pays.',
  labels:[['MENDING YARD',355,741],['NEEDLE PASS',788,447],['THE FOUNDRY',1290,289],['SOUTH ABOUT',814,884]],
  buoys:[[555,595],[656,461],[765,481],[834,394],[950,372],[1007,516],[855,819]],
  rocks:[[676,103,74],[675,220,64],[680,323,57],[673,565,58],[667,653,54],[658,739,38],
         [924,87,67],[921,195,56],[926,257,31],[925,471,66],[920,568,51],[930,653,48],[933,735,40],
         [314,382,43],[356,341,36],[431,181,50],[503,143,42],[1248,520,47],[1332,540,53],[1424,523,47],
         [1276,780,43],[1371,767,60],[1504,124,46],[1464,169,31],[222,839,42]],
  salvage:[[247,610,22,'crate'],[401,565,36,'sack'],[426,690,43,'drum'],[570,422,59,'bell'],[785,408,77,'crate'],
           [1109,344,126,'motor'],[1277,294,161,'drum'],[1460,376,188,'bell'],[1220,633,103,'crate'],
           [1439,679,136,'motor'],[1018,846,63,'sack'],[486,791,47,'sack'],[1155,168,96,'bell']]
 }),
});
const JOBS=Object.freeze(['bells','motors']);
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const angleTo=(x,y)=>Math.atan2(y,x);
const deltaAngle=(a,b)=>((a-b+Math.PI*3)%TAU)-Math.PI;
const CARGO={crate:14,sack:13,drum:16,motor:17,bell:16};
const BELL_PAIR=45, FERRY_FUEL=50;
const TUG_RADIUS=11, TOW_IMPACT_SPEED=32;
const KIT=Object.freeze({
 stock:Object.freeze({name:'Stock',price:0,speed:1,speedDrag:.16,turnDrag:.20,slowTurn:0}),
 rudder:Object.freeze({name:'Harbour Rudder',price:150,speed:.90,speedDrag:.16,turnDrag:.20,slowTurn:.30}),
 haul:Object.freeze({name:'Haul Gear',price:260,speed:1,speedDrag:.105,turnDrag:.26,slowTurn:0})
});
const EXTRAS=Object.freeze(['rudder','haul']);
// Optional post-and-slip contracts. Only the two marked charts instantiate a rig.
function rig(id,freight,name,colour,px,py,orbit,gx,gy,nx,ny,half,price,rate,sign,ax,ay){
 return Object.freeze({id,freight,name,colour,post:Object.freeze({x:px,y:py}),orbit,
  gate:Object.freeze({x:gx,y:gy,nx,ny,half}),markedId:0,price,rate,sign,ax,ay,
  capture:orbit+15,releaseSpeed:id==='mill'?225:245,unlock:id==='mill'?'Bank any tow in Cutwater Reach.':'Land the mill cast and bank its ticket.'});
}
const isSlingId=id=>id==='slingwater'||id==='fiddler';
function canSailPort(p,id){
 if(id==='gale')return true;
 if(id==='cable'||id==='boom')return true;
 if(id==='brine')return Math.max(p.surveyBest?.boom||0,p.surveyBest?.cable||0)>=150;
 if(id==='needle')return (p.surveyBest?.boom||0)>=250;
 if(id==='lantern')return (p.surveyBest?.cable||0)>=300;
 if(!canSailReach(p))return false;
 if(id==='cutwater')return true;
 if(!(p.reachBest>0))return false;
 if(id==='slingwater')return true;
 return id==='fiddler'&&p.slingStamps?.includes('slingwater')===true;
}
function loadSlingProgress(p,data){
 // Keep legacy saves byte-shape compatible until the skipper uses this district.
 if(!canSailPort(p,'slingwater'))return p;
 p.slingStamps=[];p.slingBest={slingwater:0,fiddler:0};
 for(const id of ['slingwater','fiddler']){
  if(!canSailPort(p,id))continue;
  p.slingBest[id]=cash(data.slingBest?.[id]);
  if(Array.isArray(data.slingStamps)&&data.slingStamps.includes(id)&&p.slingBest[id]>=MAPS[id].sling.price)p.slingStamps.push(id);
 }
 if(isSlingId(data.port)&&canSailPort(p,data.port))p.port=data.port;
 if(!p.slingStamps.length&&!p.slingBest.slingwater&&!p.slingBest.fiddler){delete p.slingStamps;delete p.slingBest;}
 return p;
}
function restoreSurvey(p,data){
 const cable=cash(data.surveyBest?.cable);
 if(cable)p.surveyBest={cable,lantern:cable>=300?cash(data.surveyBest?.lantern):0};
 const boom=cash(data.surveyBest?.boom);if(boom){p.surveyBest||={cable:0,lantern:0};p.surveyBest.boom=boom;}
 const needle=cash(data.surveyBest?.needle);if(needle&&canSailPort(p,'needle'))p.surveyBest.needle=needle;
 const brine=cash(data.surveyBest?.brine);if(brine&&canSailPort(p,'brine'))p.surveyBest.brine=brine;
 if((data.port==='brine'||data.port==='needle'||data.port==='cable'||data.port==='lantern'||data.port==='boom')&&canSailPort(p,data.port))p.port=data.port;
 return p;
}
function portBest(p,id){if(MAPS[id]?.expedition)return p.surveyBest?.[id]||0;return isSlingId(id)?p.slingBest?.[id]||0:id==='cutwater'?p.reachBest:p.best;}
function awardSling(s,p){
 const id=s.map.id;p.slingBest||={slingwater:0,fiddler:0};p.slingStamps||=[];
 p.slingBest[id]=Math.max(p.slingBest[id]||0,s.score);
 if(s.tickets.length&&!p.slingStamps.includes(id)){p.slingStamps.push(id);s.slingStamp=id;}
}
function setupSling(s){
 if(s.map.eddies)for(const e of s.map.eddies){const o=s.floats[e.id];o.timber=true;o.eddy=e;driftLog(o,0);}
 if(!s.map.sling)return s;
 s.flights=[];s.spring=null;s.tickets=[];s.slingStamp='';
 s.floats[s.map.sling.markedId].marked=true;
 return s;
}
const receiptTotal=s=>s.tickets?.reduce((n,t)=>n+t.value,0)||0;
// A post catches a passing marked freight at the outside of its swing. This
// is an optional berth, not aim assist: the jaw tests a loose body's crossing.
function springPulse(s,dt,input){
 const r=s.map.sling;if(!r)return;
 if(s.collarJob){advanceCollar(s,dt);return;}
 if(!s.spring&&!s.flights.length){
  const idx=s.cargo.findIndex(c=>c.marked&&distance(c,r.post)<=r.capture);
  if(idx>=0){
   const c=s.cargo.splice(idx,1)[0],dx=c.x-r.post.x,dy=c.y-r.post.y,d=Math.hypot(dx,dy);
   s.spring={c,angle:Math.atan2(dy,dx),radius:Math.max(5,d),rate:r.rate,t:0};
   signal(s,'spring',{kind:c.kind,name:r.freight});
  }
 }
 const z=s.spring;
 if(z){
  z.t+=dt;
  // Holding brake feathers the fixed capstan, it does not freeze time.
  z.rate+=(r.rate*(input.brake?.46:1)-z.rate)*Math.min(1,dt*5);
  if(z.pawl){
   // Speed goes through zero before the other ratchet takes the load.
   const q=z.pawl, signed=2*Math.max(0,q.left-dt*.5)/q.seconds-1;
   z.angle+=z.rate*r.sign*signed*dt;q.left-=dt;
   if(q.left<=1e-7){delete z.pawl;z.backwind=true;signal(s,'pawlDone');}
  }else z.angle+=z.rate*r.sign*(z.backwind?-1:1)*dt;
  z.radius+=(r.orbit-z.radius)*Math.min(1,dt*4);
  z.c.x=r.post.x+Math.cos(z.angle)*z.radius;z.c.y=r.post.y+Math.sin(z.angle)*z.radius;
  z.c.a=z.angle+Math.PI*.5*r.sign*(z.backwind||(z.pawl&&z.pawl.left<=z.pawl.seconds*.5)?-1:1);
 }
 for(let i=s.flights.length-1;i>=0;i--){
  const f=s.flights[i],c=f.c,ox=f.x,oy=f.y,old={x:ox,y:oy};
  // Linear drag with constant cross-ebb acceleration; analytic path is
  // invariant to substepping. Sweep every rock, fender and gate each frame.
  const drag=.35,k=Math.exp(-drag*dt),t=(1-k)/drag;
  const pull=f.check&&guyPull(s,f,old),ax=pull?r.ax+pull.x:r.ax,ay=pull?r.ay+pull.y:r.ay;
  const nx=ox+f.vx*t+ax*(dt-t)/drag,ny=oy+f.vy*t+ay*(dt-t)/drag;
  f.vx=f.vx*k+ax*t;f.vy=f.vy*k+ay*t;
  const end={x:nx,y:ny},gate=r.gate,pad=c.r*.48;
  let stop=2;
  for(const [x,y,rr] of s.map.rocks)stop=Math.min(stop,sweepCircle(old,end,x,y,rr+pad));
  // Fender tips printed just outside the clear width are physical.
  for(const side of [-1,1]){
   const off=(gate.half+5)*side;
   stop=Math.min(stop,sweepCircle(old,end,gate.x-gate.ny*off,gate.y+gate.nx*off,5+pad));
  }
  for(const [o,n,lo,hi] of [[ox,nx,18,s.map.w-18],[oy,ny,18,s.map.h-18]]){
   if(n<lo&&n!==o)stop=Math.min(stop,(lo-o)/(n-o));
   if(n>hi&&n!==o)stop=Math.min(stop,(hi-o)/(n-o));
  }
  const along=p=>(p.x-gate.x)*gate.nx+(p.y-gate.y)*gate.ny, a=along(old),b=along(end);
  let hit=2, cross=Infinity;
  if(a<0&&b>=0){
   const t=-a/(b-a),x=ox+(nx-ox)*t,y=oy+(ny-oy)*t;
   cross=Math.abs(-(x-gate.x)*gate.ny+(y-gate.y)*gate.nx);
   if(cross<=gate.half-pad)hit=t;
  }
  f.x=nx;f.y=ny;f.a=Math.atan2(f.vy,f.vx);f.age+=dt;
  if(hit<=1&&hit<stop){
   const precision=!f.collared&&cross<=(gate.half-pad)*.24?fitValue(s,'chalk'):0;
   const value=f.collared?collarValue(c):r.price+precision,name=f.collared?'Chute '+c.kind:r.freight;
   s.tickets.push({id:c.id,value,name,...(precision?{precision}:{}),...(f.collared?{collared:true}:{})});s.flights.splice(i,1);
   signal(s,'castLand',{amount:value,name:r.name,...(precision?{precision}:{}),...(f.collared?{collared:true}:{})});continue;
  }
  if(stop<=1||f.age>=2.15){
   const t=Math.max(0,Math.min(1,stop)-.005);
   c.x=clamp(ox+(nx-ox)*t,20,s.map.w-20);c.y=clamp(oy+(ny-oy)*t,20,s.map.h-20);
   // A grounded crate floats just outside the obstacle and can be re-hitched.
   for(let j=0;j<4;j++){const rock=colliding(s.map,c,c.r+1);if(!rock)break;
    const dx=c.x-rock[0],dy=c.y-rock[1],d=Math.hypot(dx,dy)||1;
    c.x=clamp(rock[0]+dx/d*(rock[2]+c.r+2),20,s.map.w-20);
    c.y=clamp(rock[1]+dy/d*(rock[2]+c.r+2),20,s.map.h-20);}
   c.cool=.8;c.snag=0;c.warned=false;c.impactReady=false;s.floats.push(c);s.flights.splice(i,1);
   if(f.collared){
    const old=c.v;c.v=Math.max(1,c.v-Math.max(1,Math.ceil(c.v*.22)));
    signal(s,'collarMiss',{loss:old-c.v,kind:c.kind});
   }else signal(s,'castMiss',{name:r.freight});continue;
  }
 }
}
function sweepCircle(p,q,x,y,r){
 const a=p.x-x,b=p.y-y,dx=q.x-p.x,dy=q.y-p.y,A=dx*dx+dy*dy,C=a*a+b*b-r*r;
 if(C<=0)return 0;if(!A)return 2;
 const B=a*dx+b*dy,D=B*B-A*C;if(D<0)return 2;
 const t=(-B-Math.sqrt(D))/A;return t>=0&&t<=1?t:2;
}
// Braking already slows the spring. A trained sheave uses that input to
// feather the launch as well; letting the spring spin up restores full throw.
function featherCut(s){
 const r=s.map.sling,z=s.spring;
 return z.rate<=r.rate*.64?fitValue(s,'feather'):0;
}
function castVector(s){
 const r=s.map.sling,z=s.spring,speed=r.releaseSpeed*(z.collared?(r.id==='mill'?.84:.88):1)*(1-featherCut(s)/100);
 const hand=z.backwind?-r.sign:r.sign;return {vx:-Math.sin(z.angle)*hand*speed,vy:Math.cos(z.angle)*hand*speed};
}
function castGuide(s){
 const r=s.map.sling;if(!r)return {ready:false,label:'Cast off',detail:''};
 if(s.spring?.pawl&&s.phase==='run')return {ready:false,label:'Changing hand',detail:'Changing hand · '+Math.ceil(s.spring.pawl.left)+'s until the pawl seats.'};
 if(s.spring&&s.phase==='run'){
  const z=s.spring,{vx,vy}=castVector(s),from={x:z.c.x,y:z.c.y};
  const feather=featherCut(s);
  return {ready:true,label:'Cast off',detail:z.collared?'Heavy cast. Aim at '+r.name+'. One try; let the spring spin up for more reach.':
   'Brake to slow the swing. Slip the line toward '+r.name+'.'+(feather?' Feather cast: '+feather+'% less launch power.':''),
   from,to:{x:from.x+vx*.32,y:from.y+vy*.32},precisionBonus:z.collared?0:fitValue(s,'chalk'),
   ...(z.collared?{collared:true}:{}),...(feather?{feather}:{})};
 }
 const detail=s.collarJob?'Fitting the heavy collar.':s.flights?.some(f=>f.collared)?'The heavy piece is running free.':s.tickets?.length?'Ticket aboard. Bank at either dock.':s.flights?.length?'Freight is running free.':s.cargo.some(c=>c.marked)?'Tow the striped freight past the spring post.':'Hook the striped '+r.freight.toLowerCase()+'.';
 return {ready:false,label:s.tickets?.length?'Ticket aboard':'Cast off',detail};
}
function castOff(s){
 if(s.phase!=='run'||!s.map.sling||!s.spring||s.spring.pawl)return false;
 const z=s.spring,c=z.c,{vx,vy}=castVector(s);
 s.flights.push({c,x:c.x,y:c.y,vx,vy,age:0,a:Math.atan2(vy,vx),r:c.r,kind:c.kind,marked:true,...(z.collared?{collared:true}:{})});
 if(s.guyFast){const q=s.guyFast;delete s.guyFast;
  if(!z.collared){const f=s.flights.at(-1);f.check={...q,rest:Math.min(q.reach-8,distance(q,c)+8)};}}
 s.spring=null;signal(s,'castOff',{name:s.map.sling.freight});return true;
}

const isKit=id=>typeof id==='string'&&Object.hasOwn(KIT,id);
const cash=value=>(typeof value==='number'||typeof value==='string')&&Number.isSafeInteger(Number(value))?Math.max(0,Number(value)):0;
const canSailReach=progress=>JOBS.every(id=>progress.contracts.includes(id));
// Dockmaster's book: only a posted delivery writes an entry. These marks pay no cash.
const MARKS=Object.freeze([
 ['first','First Pay','Bring any paying tow back to a dock.',1],
 ['clean','Steady Hand','Bank three pieces together with your hull intact and no cargo lost that voyage.',3],
 ['bells','Change Ringers','Bring the two Gale Point bells home in the same tow.',2],
 ['turns','Round Tripper','Make three paid unloads before one 90-second tide turns.',3],
 ['needle','Through the Eye','Tow foundry freight home through both narrow gaps in Needle Pass, east gap first.',2]
].map(([id,name,rule,goal])=>Object.freeze({id,name,rule,goal})));
function readMarks(raw){
 const marks={};for(const {id,goal} of MARKS){const n=raw?.[id];if(Number.isSafeInteger(n)&&n>0)marks[id]=Math.min(n,goal);}
 return Object.keys(marks).length?{marks}:{};
}
function noteDelivery(p,s,lot){
 const scores={first:1,clean:s.hull===3&&!s.dropped?lot.count:0,bells:lot.bells,turns:s.trips||0,needle:lot.needle};
 for(const {id,goal} of MARKS){
  const old=p.marks?.[id]||0,next=Math.min(goal,scores[id]||0);if(next<=old)continue;
  (p.marks||={})[id]=next;if(next===goal)(s.newMarks||=[]).push(id);
 }
}
function deliveryLot(s){
 return {count:s.cargo.length,bells:s.map.id==='gale'?s.cargo.filter(c=>c.kind==='bell').length:0,
  needle:s.map.id==='needle'?s.cargo.reduce((n,c)=>Math.max(n,c.eyeLeg||0),0):0};
}
// Use the freight's own track, not the tug's. Going back through a wall
// invalidates that leg. A snapped/re-hooked line must earn its crossings again.
function threadEye(c,ox,oy){
 const homeCross=x=>ox>=x&&c.x<x,awayCross=x=>ox<x&&c.x>=x;
 const gateY=x=>oy+(c.y-oy)*(x-ox)/(c.x-ox);
 if(awayCross(925))c.eyeLeg=0;
 if(awayCross(675)&&c.eyeLeg===2)c.eyeLeg=1;
 if(homeCross(925)){const y=gateY(925);c.eyeLeg=y>288&&y<405?1:0;}
 if(homeCross(675)&&c.eyeLeg===1){const y=gateY(675);c.eyeLeg=y>380&&y<507?2:0;}
}
function loadProgress(raw){
 let data={};
 try{data=JSON.parse(raw)||{};}catch{}
 const owned=EXTRAS.filter(id=>Array.isArray(data.owned)&&data.owned.includes(id));
 const contracts=JOBS.filter(id=>Array.isArray(data.contracts)&&data.contracts.includes(id));
 const unlocked=JOBS.every(id=>contracts.includes(id));
 const railBest=cash(data.railBest);
 return restoreSurvey(loadSlingProgress({...readMarks(data.marks),...readTraining(data),best:cash(data.best),reachBest:unlocked?cash(data.reachBest):0,sound:data.sound===true,purse:cash(data.purse),owned,
  equipped:owned.includes(data.equipped)?data.equipped:'stock',contracts,port:unlocked&&data.port==='cutwater'?'cutwater':'gale',
  railBest:unlocked&&railBest<=ROUND*10?railBest:0},data),data);
}
function restartProgress(progress){return {...loadProgress('{}'),sound:progress.sound};}
// Boat shed: every trained rank contributes alongside the selected hull kit.
const FITTINGS=Object.freeze([
 {id:'brake',name:'Band Brake',branch:'Pilotage',prices:[95,230,525],values:[20,35,50],
  effect:v=>'Brake '+v+'% harder while holding Brake.'},
 {id:'snub',name:'Snubbing Drum',branch:'Pilotage',prices:[390,690,1120],values:[12,23,35],
  needs:'brake',kit:'rudder',effect:v=>'Recover a snag for '+(v/100).toFixed(2)+'s longer before the line parts.'},
 {id:'helm',name:'Hinge Rudder',branch:'Pilotage',prices:[420,730,1160],values:[30,55,85],needs:'brake',kit:'rudder',
  effect:v=>'With cargo, turn '+v+'% faster while holding Brake. Release to drive normally.'},
 {id:'pilot',name:'Homewater Prop',branch:'Pilotage',prices:[890,1540,2490],values:[12,20,30],needs:'helm',kit:'rudder',
  effect:v=>'Tow toward your departure quay for +'+v+'% speed. The boost cuts out on a cross-heading.'},
 {id:'fender',name:'Cork Fenders',branch:'Pilotage',prices:[660,1180,1960],values:[1,2,3],needs:'snub',kit:'rudder',
  effect:v=>'On timed expeditions, collisions dock '+(10-v)+'% of each crate’s value instead of 10%. Hull damage is unchanged.'},
 {id:'screw',name:'Light Screw',branch:'Pilotage',prices:[1260,2180,3550],values:[10,17,25],needs:'pilot',kit:'rudder',
  effect:v=>'With an empty line, accelerate '+v+'% faster. Top speed is unchanged.'},
 {id:'chalk',name:'Chalk Line',branch:'Pilotage',prices:[650,1050,1690],values:[20,35,55],needs:'fender',kit:'rudder',
  effect:v=>'Land a slingshot cast through the middle quarter of the receiver’s clear opening to add $'+v+' to the ticket. Bank it to get paid.'},
 {id:'hook',name:'Gathering Hook',branch:'Salvage',prices:[115,265,550],values:[4,7,10],
  effect:v=>'Pick up floating cargo from '+v+' more chart units away.'},
 {id:'clutch',name:'Tow Clutch',branch:'Salvage',prices:[450,790,1250],values:[12,22,32],
  needs:'hook',kit:'haul',effect:v=>'With 2+ pieces, cut the speed penalty from tow weight by '+v+'%.'},
 {id:'rack',name:'Tandem Rack',branch:'Salvage',prices:[490,820,1330],values:[1,2,3],needs:'hook',kit:'haul',
  effect:v=>'Add '+v+' tow slot'+(v>1?'s':'')+' (shift: '+(8+v)+', sprint: '+(5+v)+'). Long tows still steer wide.'},
 {id:'bond',name:'Survey Bond',branch:'Salvage',prices:[820,1480,2320],values:[15,25,40],needs:'rack',kit:'haul',
  effect:v=>'On single-quay expeditions, bank $100+ pieces with an undamaged hull for '+v+'% extra on those pieces.'},
 {id:'recovery',name:'Recovery Reel',branch:'Salvage',prices:[680,1260,2040],values:[25,45,65],needs:'clutch',kit:'haul',
  effect:v=>'Rehook dropped cargo '+(v/100).toFixed(2)+'s sooner. You still have to sail back for it.'},
 {id:'hawser',name:'Short Hawser',branch:'Salvage',prices:[1310,2260,3680],values:[4,8,12],needs:'bond',kit:'haul',
  effect:v=>'Shorten each length of towline by '+v+'%. Cargo still swings and can snag.'},
 {id:'manifest',name:'Mixed Manifest',branch:'Salvage',prices:[940,1540,2300],values:[40,70,105],needs:'recovery',kit:'haul',
  effect:v=>'Earn $'+v+' once per timed shift by unloading all five cargo types together with full hull.'}
 ,{id:'berth',name:'Soft Berth',branch:'Pilotage',prices:[850,1460,2310],values:[15,28,44],needs:'helm',kit:'rudder',
  effect:v=>'Earn $'+v+' per shift unload with at least three pieces, full hull and the tug almost stopped inside the quay. Brake before unloading.'}
 ,{id:'backhaul',name:'Backhaul Bill',branch:'Salvage',prices:[1090,1770,2710],values:[34,58,84],needs:'manifest',kit:'haul',
  effect:v=>'Once per shift, earn $'+v+' by unloading two different cargo types absent from your previous load. That previous load must also have held at least two types.'}
 ,{id:'slack',name:'Slack Line',branch:'Pilotage',prices:[820,1370,2190],values:[35,50,65],needs:'snub',kit:'rudder',
  effect:v=>'When the line snags, hold Brake and steer toward the stuck freight at low speed. Tension builds '+v+'% slower while you line up a way out.'}
 ,{id:'feather',name:'Feather Sheave',branch:'Pilotage',prices:[1050,1810,2860],values:[10,16,22],needs:'chalk',kit:'rudder',
  effect:v=>'On spring-post charts, hold Brake until the swing slows for a '+v+'% gentler cast. Change where the ebb takes your freight. Let the spring speed up again for full power.'}
 ,{id:'pansling',name:'Pan Slings',branch:'Salvage',prices:[1120,1920,3100],values:[1,2,3],needs:'hawser',kit:'haul',
  effect:v=>'At Brine Kilns, cross the low-water shortcut with up to '+(2+v)+' pieces if every piece is a crate or sack. Heavy types still use the normal two-piece limit.'}
 ,{id:'patch',name:'Dockside Patch',branch:'Pilotage',prices:[930,1570,2470],values:[5,4,3],needs:'fender',kit:'rudder',
  effect:v=>'Once per 90-second shift, if you’re down to one hull point, unload at home and hold Brake without steering for '+v+'s to regain one hull point. The tide keeps running.'}
 ,{id:'hip',name:'Hip Tow',branch:'Pilotage',prices:[790,1390,2270],values:[1,2,3],needs:'berth',kit:'rudder',
  effect:v=>'On a shift, stop with a single '+(['crate or sack','crate, sack, drum or bell','piece of any weight'][v-1])+'. Lash carries it alongside: no swing, but a wider boat and no other pickups. Stop and Unlash to tow normally. Timber bundles are too long.'}
 ,{id:'leads',name:'Outbound Leads',branch:'Pilotage',prices:[490,810,1330],values:[3,5,8],needs:'slack',kit:'rudder',
  effect:v=>'On shifts, lay a numbered mark after each outward leg of about 100 chart units. Your last '+v+' marks stay visible until you unload. They record where you sailed, not a safe path for the tow.'}
 ,{id:'laybuoy',name:'Lay Buoy',branch:'Salvage',prices:[660,1110,1790],values:[1,2,3],needs:'rack',kit:'haul',
  effect:v=>'On a shift, stop away from the quay with two or more pieces. Choose Stage tail to leave the last piece at a buoy. Keep up to '+v+' '+(v===1?'buoy':'buoys')+' at once. Sail clear, then return for it; staged cargo earns nothing.'}
 ,{id:'almanac',name:'Boom Almanac',branch:'Salvage',prices:[540,890,1470],values:[2,4,6],needs:'hook',kit:'haul',
  effect:v=>'In Boomtown Reach, stop within sight of a circling timber bundle. Read its drift '+v+'s ahead. When you move, the last sighted marks stay put and count down. You still have to intercept it.'}

 ,{id:'kedge',name:'Kedge Windlass',branch:'Pilotage',prices:[680,1080,1680],values:[65,90,120],needs:'hip',kit:'rudder',
  effect:v=>'On a shift, stop within '+v+' chart units of a marked buoy and choose Warp. The winch draws you toward it without turning your bow. Steer or brake to cast loose; rocks and your own tow still hurt.'}
 ,{id:'chafe',name:'Chafe Bell',branch:'Pilotage',prices:[240,430,670],values:[35,55,80],needs:'leads',kit:'rudder',
  effect:v=>'A closing tow gets a warning up to '+(v/100).toFixed(2)+'s when a piece is on course to come too close to rock. Give the marked piece room. A stopped or opening gap stays silent.'}
 ,{id:'sternway',name:'Sternway Gear',branch:'Pilotage',prices:[570,940,1460],values:[30,48,66],needs:'chafe',kit:'rudder',
  effect:v=>'On a shift, stop and order Astern to back straight up to '+v+' chart units without swinging your bow. Steer or brake to stop early. Check behind you: rocks and your own tow still hurt.'}
 ,{id:'quarter',name:'Quarter Tackles',branch:'Pilotage',prices:[730,1220,1850],values:[4,3.1,2.4],needs:'kedge',kit:'rudder',
  effect:v=>'Stop outside the quay with one piece lashed alongside and clear water behind you. In '+v+'s the tackle walks it around your stern to the other side. The helm is held until it is made fast. Your boat is still just as wide.'}
 ,{id:'block',name:'Snatch Block',branch:'Pilotage',prices:[710,1140,1750],values:[28,40,52],needs:'quarter',kit:'rudder',
  effect:v=>'Stop with a trailing tow within '+v+' units of a chart buoy. Lead the rope through it, then steer away: the lead piece goes to the buoy instead of cutting straight across your turn. The block opens as it arrives. You can slip the line early. Wind in the long lead before rigging.'}
 ,{id:'backwind',name:'Backwind Pawl',branch:'Pilotage',prices:[730,1190,1830],values:[4.2,3.2,2.3],needs:'feather',kit:'rudder',
  effect:v=>'On spring-post charts, stay near the post and order a change of hand. In '+v+'s the swing runs the other way. The opposite tangent opens a different cast; the tide, jaws and cross-ebb stay the same. Once per catch.'}
 ,{id:'sweepoar',name:'Sweep Oar',branch:'Pilotage',prices:[510,850,1320],values:[23,34,45],needs:'sternway',kit:'rudder',
  effect:v=>'On a shift, get two or more pieces under way. Take the tail oar: your tug keeps its heading at half ahead for up to 5s. Left and right sweep the last piece up to '+v+'° to port or starboard. While you work the oar, loose freight passes unhooked. Brake takes back the helm.'}
 ,{id:'soundlead',name:'Sounding Lead',branch:'Pilotage',prices:[360,650,1040],values:[1,2,3],needs:'screw',kit:'rudder',
  effect:v=>'Bring a tow to the striped lead station on a shift. Lower the lead, follow the chalk lane, and stop at each cross. Take up to '+v+' '+(v===1?'reading':'readings')+' for a $'+[26,54,86][v-1]+' survey slip. Get the tagged freight home to collect; leaving the lane spoils an open book. One paid book per shift.'}
 ,{id:'buoyturn',name:'Breast Spring',branch:'Pilotage',prices:[655,1040,1610],values:[55,90,125],needs:'block',kit:'rudder',
  effect:v=>'On a shift, pass a buoy across your beam, one or two boat lengths off. Catch the spring to swing your tug up to '+v+'° around it. Slip when your bow points down the new reach; rocks, mud and your own tow still count.'}
 ,{id:'pilotladder',name:'Pilot Ladder',branch:'Pilotage',prices:[780,1260,1940],values:[3,2.3,1.7],needs:'soundlead',kit:'rudder',
  effect:v=>'Call the pilot launch before your first trip. With a paying tow and a clear deck, ring half-ahead and hold its striped right side for '+v+'s on a straight. Bring the pilot to your next home unload without a hit: one $68 fare per shift.'}
 ,{id:'ferrybridle',name:'Ferry Bridle',branch:'Pilotage',prices:[620,990,1530],values:[58,75,92],needs:'sweepoar',kit:'rudder',
  effect:v=>'Stop beside a striped ferry post on a shift and clip onto its wire. Aim diagonally against the current to slide sideways, up to '+v+' units/s in full stream. Brake holds the ring; slip anywhere. No pickups while clipped. A long tow still snags.'}
 ,{id:'checkguy',name:'Check Guy',branch:'Pilotage',prices:[540,865,1330],values:[150,185,220],needs:'backwind',kit:'rudder',
  effect:v=>'At the spring post, park to one side and belay the striped freight to your tug. A taut cast bends toward you but loses reach. Cast again to slip the guy; at '+v+' units it parts. No effect on a heavy collar cast.'}
 ,{id:'lugrig',name:'Standing Lug',branch:'Pilotage',prices:[645,1040,1610],values:[145,160,177],needs:'ferrybridle',kit:'rudder',
  effect:v=>'On a shift, stop and raise the tan sail. Across the wind it can drive a light tug at '+v+' chart units/s. Point into the wind and it flaps; sail diagonally to work to windward. The motor is off and the wind can set you onto rocks. Brake lowers it.'}
 ,{id:'rockstrop',name:'Rock Strop',branch:'Pilotage',prices:[490,815,1280],values:[75,105,140],needs:'buoyturn',kit:'rudder',
  effect:v=>'Rig one trailing piece before a tight bend. No new pickups while rigged. If it snags, the tug holds still: steer left or right to walk the piece around the rock, up to '+v+'°. Find the clear side in 6.5s or the rope can still break. One caught snag per trip.'}
 ,{id:'sorting',name:'Sorting Dogs',branch:'Salvage',prices:[330,580,900],values:[1,2,3],needs:'almanac',kit:'haul',
  effect:v=>'At your home quay with an empty line, set up to '+v+' freight '+(v===1?'type':'types')+' to pass without hooking. This leg only. No extra slots, values or reach. Unload to reopen every hook.'}
 ,{id:'cooper',name:'Cooper’s Bench',branch:'Salvage',prices:[570,970,1530],values:[26,54,86],needs:'laybuoy',kit:'haul',
  effect:v=>'Stop beside a chart buoy with a plain crate and other dented freight. Break up the cheapest crate to restore at most $'+v+' of lost freight value. Takes 2.5s; the hull stays dented. Read the net change first.'}

 ,{id:'grapnel',name:'Grapnel Cast',branch:'Salvage',prices:[520,875,1375],values:[59,74,91],needs:'sorting',kit:'haul',
  effect:v=>'On a shift, stop in open water with an empty line. Point the bow at plain floating freight within '+v+' chart units and cast. Stay still to reel it to your hook. Rock, mud, wharf, and rejected freight stop a cast; timber and marked freight are hand-hooked.'}

 ,{id:'warrant',name:'Salvage Warrant',branch:'Salvage',prices:[690,1180,1880],values:[35,52,72],needs:'bond',kit:'haul',
  effect:v=>'At the empty home quay at the start of a shift, choose the short or deep warrant. Bring its two marked pieces home alone, one at a time in order, without hull damage. Earn $'+v+' or $'+(v+35)+' on the second signed unload. The slip lists both deadlines.'}

 ,{id:'cradle',name:'Deck Cradle',branch:'Salvage',prices:[620,1000,1560],values:[3.6,2.9,2.2],needs:'cooper',kit:'haul',
  effect:v=>'Stop beside a chart buoy with just one crate or sack. In '+v+'s, move it onto your deck so it no longer trails. It still counts toward tow weight, slots and dents. Bring it back to unload.'}
 ,{id:'drumline',name:'Pay-out Drum',branch:'Salvage',prices:[480,810,1250],values:[18,27,36],needs:'pansling',kit:'haul',
  effect:v=>'Stop with cargo in open water. In 1.2s, pay out '+v+' extra units on the first rope, or take them back in. The long lead lets you turn away before the cargo moves, but needs more clearance on the return. Unloading resets it.'}

 ,{id:'keeper',name:'Hook Keeper',branch:'Salvage',prices:[590,980,1510],values:[1.25,.95,.65],needs:'grapnel',kit:'haul',
  effect:v=>'At the quay with an empty tow, choose hand hooks for this trip. Automatic grabs and Grapnel stay off. Stop by one piece to hook it in '+v+'s at normal range. Unloading opens the hooks again.'}
 ,{id:'tongs',name:'Frame Tongs',branch:'Salvage',prices:[690,1180,1790],values:[3,4,5],needs:'cradle',kit:'haul',
  effect:v=>'Stop beside a chart buoy with a bell on your line. Take 2s to strip its outer frame for '+v+' more units of side clearance. The buyer deducts 20% of the stamped price; same weight and tow slot. The bench cannot put the frame back.'}
 ,{id:'shunt',name:'Shunting Tackle',branch:'Salvage',prices:[450,745,1170],values:[3.6,2.8,2],needs:'drumline',kit:'haul',
  effect:v=>'At a chart buoy, stop with two clear trailing pieces. Take '+v+'s to walk the last two past each other. Put a chosen piece last without releasing it. If you know Lay Buoy, you can stage it there. Both keep their weight, value and tow slot.'}
 ,{id:'collar',name:'Chute Collar',branch:'Salvage',prices:[580,920,1440],values:[3.1,2.4,1.7],needs:'keeper',kit:'haul',
  effect:v=>'At the mill or the Elbow, land the marked cast first. Bring the indicated heavy piece alone to the spring post and stop. Fit its collar in '+v+'s for one shorter cast. Hit the receiver for a second ticket; miss and the loose freight loses 22% of its value, rounded up. Tickets still need a dock.'}
 ,{id:'crossbeam',name:'Crossbeam',branch:'Salvage',prices:[590,930,1410],values:[3.25,2.45,1.75],needs:'shunt',kit:'haul',
  effect:v=>'Stop by a chart buoy with two plain crates or sacks. Take '+v+'s to tow them abreast. The load is shorter but wider, and hooks stay shut. In clear water, stop to put them back in line.'}
 ,{id:'handoff',name:'Buoy Handoff',branch:'Salvage',prices:[670,1070,1680],values:[2,3,4],needs:'tongs',kit:'haul',
  effect:v=>'Once per shift, moor a clear '+(v===2?'two-piece':'two-to-'+v+'-piece')+' tow beside a chart buoy. Sail well clear, come back empty and rehook either end. Taking the far end reverses the order. No money until you bring it home.'}
 ,{id:'pushfork',name:'Pusher Fork',branch:'Salvage',prices:[580,975,1480],values:[2.65,1.95,1.25],needs:'crossbeam',kit:'haul',
  effect:v=>'With an empty line, stop just short of a loose drum, bell or motor ahead of the bow. Or fit it to one already there. Fit the fork in '+v+'s. Push ahead slowly with no trailing swing; the freight leads every turn, can hit the bank, and keeps the other hooks shut. Stop to put it back on the line.'}
 ,{id:'cutcleat',name:'Cutaway Cleat',branch:'Salvage',prices:[495,825,1290],values:[1,2,3],needs:'handoff',kit:'haul',
  effect:v=>'Once per shift, slip up to '+v+' rear '+(v===1?'piece':'pieces')+' from a strained line in open water. Keep the leading freight. Each released piece loses 15% of its value, rounded up, stays where it was, and must be picked up again after you sail clear.'}
].map(f=>Object.freeze({...f,prices:Object.freeze(f.prices),values:Object.freeze(f.values)})));
const fitting=id=>FITTINGS.find(f=>f.id===id);
const rankOf=(p,f)=>{const n=p?.skills?.[f.id];return Number.isInteger(n)&&n>=1&&n<=f.values.length?n:0;};
function readTraining(data){
 // Leave legacy and new untaught boats byte-for-byte equivalent on load.
 const skills={};
 for(const f of FITTINGS){
  const rank=rankOf(data,f);
  if(!rank)continue;
  if(f.needs&&(!(skills[f.needs]>=2)||!Array.isArray(data.owned)||!data.owned.includes(f.kit)))continue;
  skills[f.id]=rank;
 }
 if(!Object.keys(skills).length)return {};
 // Old saves may name one fitted skill; all saved ranks now work together.
 return {skills};
}
function skillBoard(progress){
 const funds=cash(progress?.purse);
 return Object.freeze(FITTINGS.map(f=>{
  const rank=rankOf(progress,f),maxRank=f.prices.length,nextPrice=f.prices[rank]??null;
  const requirements=f.needs?fitting(f.needs).name+' II + '+KIT[f.kit].name:'';
  const missing=[];
  if(f.needs&&rankOf(progress,fitting(f.needs))<2)missing.push(fitting(f.needs).name+' II');
  if(f.kit&&!progress?.owned?.includes(f.kit))missing.push(KIT[f.kit].name);
  const lockedReason=missing.length?'Needs '+missing.join(' + ')+'.':'';
  return Object.freeze({id:f.id,name:f.name,branch:f.branch,rank,maxRank,nextPrice,
   needs:f.needs||null,active:rank>0,requirements,lockedReason,
   canBuy:nextPrice!==null&&!lockedReason&&funds>=nextPrice,
   shortfall:nextPrice!==null?Math.max(0,nextPrice-funds):0,
   currentEffect:rank?f.effect(f.values[rank-1]):'',nextEffect:rank<maxRank?f.effect(f.values[rank]):''});
 }));
}
function buySkill(progress,id){
 const row=skillBoard(progress).find(r=>r.id===id);
 if(!row?.canBuy||!Number.isSafeInteger(progress.purse))return false;
 progress.purse-=row.nextPrice;
 progress.skills={...progress.skills,[id]:row.rank+1};
 return true;
}
function applySkills(s,progress){
 // Snapshot every rank at launch; never alter physics in an active tow.
 if(s.phase!=='ready')return s;
 const effects={};
 for(const f of FITTINGS){const rank=rankOf(progress,f);if(rank)effects[f.id]=f.values[rank-1];}
 if(Object.keys(effects).length)s.skillEffects=Object.freeze(effects);
 else delete s.skillEffects;
 return s;
}

// The auxiliary lug has no throttle: the points of sail and the leeway matter.
// Each shift has a stable prevailing wind. No random turn can spoil a plotted tack.
const LUG_WIND=Object.freeze({cable:-Math.PI/2,boom:-2.65,brine:-.35,needle:.95,lantern:2.15});
function lugPolar(s){
 const down=LUG_WIND[s.map.id],off=Math.abs(deltaAngle(s.b.a,down+Math.PI)),deg=off*180/Math.PI;
 const knots=[[0,.015],[33,.025],[51,.39],[68,.80],[92,1],[117,.93],[147,.69],[180,.52]];
 let i=1;while(i<knots.length-1&&deg>knots[i][0])i++;const [da,va]=knots[i-1],[db,vb]=knots[i];
 const fill=va+(vb-va)*clamp((deg-da)/(db-da),0,1);
 return {down,off,deg,fill,word:deg<37?'Luffing':deg<66?'Close hauled':deg<135?'On a reach':'Running downwind',
  // Wind pushes the boat to leeward even when the sail is luffing.
  drift:4+7*Math.sin(off)**2,side:Math.sin(down-s.b.a)>=0?1:-1};
}
function lugGuide(s){
 const pace=fitValue(s,'lugrig');if(!pace||!s.map.expedition||s.phase!=='run')return null;
 if(s.lugUp)return{up:true,pace,...lugPolar(s)};
 if(s.stropArmed!==undefined||s.stropOn||s.sweepRun||s.soundingRun||pilotWorks(s)||s.packetOrder||s.turnRun||s.t+2>=s.map.round||
    s.b.speed>7||s.cargo.some(c=>c.cradled||c.warned||(c.snag||0)>.02))return null;
 return{up:false,pace,...lugPolar(s)};
}
function dropLug(s,why){if(!s.lugUp)return false;delete s.lugUp;signal(s,'lugDown',{why});return true;}
// A rock strop is rigged BEFORE the bend. It only arrests a real jam in a
// single trailing load; it cannot prevent a hit or make another chain vanish.
function stropGuide(s){
 const degrees=fitValue(s,'rockstrop');if(!degrees||s.phase!=='run'||!s.map.expedition)return null;
 if(s.stropOn)return{mode:'working',degrees,left:s.stropOn.left,arc:s.stropOn.arc};
 if(s.stropArmed!==undefined)return{mode:'armed',degrees};
 const c=s.cargo[0];if(s.stropSpent||s.lugUp||s.sweepRun||s.soundingRun||s.turnRun||s.packetOrder||pilotWorks(s)||
  s.cargo.length!==1||c.warned||c.cradled||c.marked||c.timber||s.map.docks.some(d=>distance(s.b,d)<=d.r+8))return null;
 return{mode:'offer',degrees};
}
function endStrop(s,why){
 if(s.stropArmed===undefined&&!s.stropOn)return false;
 const c=s.cargo[0],on=s.stropOn;if(on&&c?.id===on.id){c.snag=why==='clear'?0:Math.max(c.snag||0,.23);c.warned=why!=='clear';}
 delete s.stropOn;delete s.stropArmed;signal(s,'stropOff',{why});return true;
}
function tensionStrop(s,c,wall,ox,oy){
 if(s.stropArmed!==c.id||!Array.isArray(wall)||s.cargo.length!==1)return false;
 const [x,y,r]=wall,rr=Math.hypot(ox-x,oy-y);
 // A long, violently overstretched rope is not in reach of the winch.
 if(rr<r+c.r*.77-.05||rr>r+c.r*.77+8||distance(s.b,{x:ox,y:oy})>144)return false;
 const a=Math.atan2(oy-y,ox-x);s.stropOn={id:c.id,x,y,r:rr,neutral:false,rock:s.map.rocks.indexOf(wall),a,arc:fitValue(s,'rockstrop')*Math.PI/180,left:6.5};
 s.stropSpent=true;delete s.stropArmed;s.b.speed=0;c.x=ox;c.y=oy;signal(s,'stropTight');return true;
}
function walkStrop(s,dt,input){
 const t=s.stropOn,c=s.cargo[0];if(!t)return false;
 if(!c||c.id!==t.id){endStrop(s,'lost');return false;}
 if(input.brake){endStrop(s,'hand');return false;}
 t.left-=dt;s.b.speed=0;
 if(t.left<=0||t.arc<1e-7){endStrop(s,'spent');return false;}
 const pull=clamp(Number(input.x)||0,-1,1);
 if(Math.abs(pull)<.18){t.neutral=true;return true;}
 // Carrying a held helm through the snag isn't a choice of winch direction.
 if(!t.neutral)return true;
 const da=Math.sign(pull)*Math.min(t.arc,dt*47/t.r*Math.abs(pull)),a=t.a+da;
 const next={x:t.x+t.r*Math.cos(a),y:t.y+t.r*Math.sin(a)};
 const blocked=!insideWater(s.map,next,c.r*.77)||s.map.rocks.some(([x,y,r],i)=>i!==t.rock&&sweepCircle(c,next,x,y,r+c.r*.77+.2)<=1)
  ||sweepCircle(c,next,s.b.x,s.b.y,TUG_RADIUS+c.r*.85)<=1;
 // The small chord of a circular step is bounded by the sagitta. Real
 // neighboring rocks and the tug stop the handle; no hopping the blocked arc.
 if(blocked){if(!t.blocked){t.blocked=true;signal(s,'stropJammed');}return true;}
 delete t.blocked;t.arc-=Math.abs(da);t.a=a;c.x=next.x;c.y=next.y;c.a=a+Math.sign(da)*Math.PI/2;
 const stern=pilotStern(s);
 // Require the regular towing path to clear by a small margin, not just a
 // tick with the cargo exactly on a tangent. No ticket, repair or magic rehook.
 const len=distance(c,stern),ux=(stern.x-c.x)/(len||1),uy=(stern.y-c.y)/(len||1);
 if(len>1&&clearMove(s.map,{x:c.x+ux*1.6,y:c.y+uy*1.6},stern,c.r*.77+.13))endStrop(s,'clear');
 return true;
}

// One context action per situation, in the same place as Cast, never Bank.
// The spring-post charts keep their original button and capture physics.
// Working buoys: no new physics state for an unfitted skipper. Hook orders are
// leg-local; neither the cash save nor the hull snapshot contains these controls.
const freightWork=s=>s.cradleWork||s.drumWork||s.handWork||s.tongsWork||s.shuntWork||s.collarJob||s.beamWork||s.handoffWork||s.forkWork;
function sortingStatus(s){
 if(pilot7Busy(s))return null;
 const limit=fitValue(s,'sorting');if(freightWork(s)||s.snatchBlock||s.quarterWork||s.sternLeft||!limit||!s.map.expedition||s.phase!=='run')return null;
 const set=s.passKinds||[],atHome=distance(s.b,s.map.docks[0])<s.map.docks[0].r;
 return {limit,passed:set.slice(),editable:atHome&&!s.cargo.length&&s.b.speed<=7};
}
function toggleSort(s,kind){
 const a=sortingStatus(s);if(!a?.editable||!manifestKinds.includes(kind))return false;
 const ix=a.passed.indexOf(kind);
 if(ix>=0)a.passed.splice(ix,1);else if(a.passed.length<a.limit)a.passed.push(kind);else return false;
 if(a.passed.length)s.passKinds=a.passed;else delete s.passKinds;
 return true;
}
// A warrant is an optional promise at cast-off, not a passive type bonus.
const warrantPairs={cable:[[0,1],[2,4]],boom:[[0,1],[2,7]],brine:[[0,1],[2,7]],needle:[[0,1],[3,5]],lantern:[[0,1],[2,5]]};
function warrantStatus(s){
 const fee=fitValue(s,'warrant'),list=warrantPairs[s.map.id];
 if(!fee||!list||s.phase!=='run')return null;
 const terms=list.map((ids,i)=>({ids,name:i?'Deep':'Short',fee:fee+i*35,
  due:(i?48:28)+(fee===72?10:fee===52?5:0),
  cargo:ids.map(id=>{const [x,y,v,kind]=s.map.salvage[id];return{id,x,y,v,kind};})}));
 const w=s.warrant,editable=s.t<9&&!freightWork(s)&&!s.sternLeft&&!s.quarterWork&&!s.kedgeLine&&!s.benchWork&&!s.grapnelLine&&!w&&!s.trips&&s.hull===3&&!s.cargo.length&&s.b.speed<=7
   &&distance(s.b,s.map.docks[0])<s.map.docks[0].r;
 if(!w)return editable?{terms,editable}:null;
 const plan=terms[w.pick];
 return{...plan,step:w.stage,editable:false,failed:w.failed||s.hull<3||s.t>=plan.due,paid:w.stage===2};
}
function signWarrant(s,pick){
 const w=warrantStatus(s);
 if(!w?.editable||pick!==0&&pick!==1||!w.terms[pick].ids.every(id=>s.floats.some(c=>c.id===id)))return false;
 s.warrant={pick,stage:0};signal(s,'warrantStart',{label:w.terms[pick].name});return true;
}
function warrantQuote(s,berth){
 if(!s.warrant||s.warrant.stage!==1||berth!==s.map.docks[0])return 0;
 const w=warrantStatus(s);
 return w&&!w.failed&&s.cargo.length===1&&s.cargo[0].id===w.ids[1]?w.fee:0;
}
function fileWarrant(s){
 const row=warrantStatus(s),w=s.warrant;
 if(!w||!row||w.stage>=2||w.failed)return;
 if(row.failed||s.cargo.length!==1||s.cargo[0].id!==row.ids[w.stage]){
  w.failed=true;return'Warrant void. This unload still pays normally.';
 }
 w.stage++;
 if(w.stage===1)return row.name+' warrant: first receipt filed. Find freight marked 2.';
}
function nearestBuoy(s){
 if(!s.map.expedition||s.phase!=='run')return null;
 let near=null;for(const [x,y] of s.map.buoys||[]){
  const d=Math.hypot(s.b.x-x,s.b.y-y);if(!near||d<near.d)near={x,y,d};
 }return near;
}
function kedgeOrder(s){
 if(s.crossbeam)return null;
 if(pilot7Busy(s))return null;
 if(s.sweepRun||s.soundingRun)return null;
 const range=fitValue(s,'kedge');if(freightWork(s)||s.snatchBlock||s.quarterWork||s.sternLeft||!range||s.phase!=='run'||!s.map.expedition)return null;
 const p=nearestBuoy(s);if(!p||p.d>range||p.d<17)return null;
 return {...p,range,ready:s.b.speed<=7&&!s.benchWork&&!s.kedgeLine&&!s.sternLeft&&!s.grapnelLine&&!s.quarterWork};
}
function benchOrder(s){
 if(s.crossbeam)return null;
 if(pilot7Busy(s))return null;
 if(s.sweepRun||s.soundingRun)return null;
 const cap=fitValue(s,'cooper');
 if(freightWork(s)||s.snatchBlock||s.quarterWork||s.sternLeft||!cap||s.phase!=='run'||!s.map.expedition||s.cargo.length<2||s.hipSide)return null;
 const p=nearestBuoy(s);if(!p||p.d>75)return null;
 const donors=s.cargo.filter(c=>c.kind==='crate'&&!c.timber&&!c.marked&&!c.cradled).sort((a,b)=>a.v-b.v||a.id-b.id);
 if(!donors.length)return null;
 const donor=donors[0],repairs=[],remaining=s.cargo.filter(c=>c!==donor);
 // Never restore above stamped launch value, never turn a repair into hull health.
 let left=cap;
 for(const c of [...remaining].sort((a,b)=>b.v-a.v||a.id-b.id)){
  const original=Math.min(c.frameCeiling??Infinity,s.map.salvage[c.id]?.[2]||c.v),amt=Math.min(left,Math.max(0,original-c.v));
  if(amt){repairs.push({id:c.id,amt});left-=amt;}
 }
 if(!repairs.length)return null;
 const amended=remaining.map(c=>({...c,v:c.v+(repairs.find(q=>q.id===c.id)?.amt||0)}));
 return{cap,donor:donor.id,donorValue:donor.v,restored:cap-left,repairs,
  net:payout({...s,cargo:amended}).total-payout(s).total,
  ready:s.b.speed<=7&&!s.benchWork&&!s.kedgeLine&&!s.sternLeft&&!s.grapnelLine&&!s.quarterWork&&s.cargo.every(c=>(c.snag||0)<.02)};
}
function sternGuide(s){
 if(s.crossbeam)return null;
 if(pilot7Busy(s))return null;
 if(s.sweepRun||s.soundingRun)return null;
 const range=fitValue(s,'sternway');
 if(!range||freightWork(s)||s.snatchBlock||s.phase!=='run'||!s.map.expedition||s.t<.05||s.quarterWork||s.sternLeft||s.b.speed>7||s.kedgeLine||s.benchWork||s.grapnelLine)return null;
 return {range};
}
// The tackle sweeps a physical half-circle around the stern. Check the path,
 // not just its destination: a masked rock astern must still block the order.
function quarterPoint(s,c,q){
 const w=11+c.r*.83+2,u=-2-w*Math.sin(q*Math.PI),v=s.hipSide*w*Math.cos(q*Math.PI),a=s.b.a;
 return {x:s.b.x+u*Math.cos(a)-v*Math.sin(a),y:s.b.y+u*Math.sin(a)+v*Math.cos(a)};
}
function quarterGuide(s){
 if(s.crossbeam)return null;
 if(pilot7Busy(s))return null;
 if(s.sweepRun||s.soundingRun)return null;
 const seconds=fitValue(s,'quarter');if(freightWork(s)||!seconds||s.phase!=='run'||!s.map.expedition||!s.hipSide||s.cargo.length!==1||s.b.speed>7||s.sternLeft||s.kedgeLine||s.benchWork||s.grapnelLine||s.quarterWork||s.map.docks.some(d=>distance(s.b,d)<d.r+12))return null;
 const c=s.cargo[0];let from=c;
 for(let i=1;i<=24;i++){
  const to=quarterPoint(s,c,i/24);
  if(!clearMove(s.map,from,to,c.r*.8+.45))return {seconds,ready:false};
  from=to;
 }
 return {seconds,side:-s.hipSide,ready:true};
}
// The two legs of an actual running line: no teleport and no turning aid.
function pilotStern(s){return{x:s.b.x-15*Math.cos(s.b.a),y:s.b.y-15*Math.sin(s.b.a)};}
function blockGuide(s){
 if(s.crossbeam)return null;
 if(pilot7Busy(s))return null;
 if(s.sweepRun||s.soundingRun)return null;
 if(!fitValue(s,'block')||s.phase!=='run'||!s.map.expedition)return null;
 if(s.snatchBlock)return{on:true};
 if(s.blockHaul||freightWork(s)||s.longLead||s.cargo.some(c=>c.cradled)||s.b.speed>7||s.hipSide||!s.cargo.length||s.quarterWork||s.sternLeft||s.kedgeLine||s.grapnelLine||s.benchWork)return null;
 const c=s.cargo[0],p=nearestBuoy(s),a=pilotStern(s);
 if(!p||p.d>fitValue(s,'block')||c.warned||c.snag>.02||distance(c,p)<17||distance(a,c)<12||
   !clearMove(s.map,a,p,2)||!clearMove(s.map,p,c,c.r*.77+.3))return null;
 return{x:p.x,y:p.y,id:c.id,length:distance(a,p)+distance(p,c),on:false};
}
function slipBlock(s,why){
 if(!s.snatchBlock)return;
 const c=s.cargo[0],extraLength=c&&c.id===s.snatchBlock.id?distance(pilotStern(s),c):0;
 delete s.snatchBlock;
 // Opening the block straightens the rope, it does not shorten it. Take
 // spare line back on the drum at a finite rate while the tug remains free.
 if(c&&extraLength>towRest(s,0,c)+.5)s.blockHaul={id:c.id,length:extraLength};
 signal(s,'blockOff',{why,hauling:!!s.blockHaul});
}
function pawlGuide(s){
 const seconds=fitValue(s,'backwind'),r=s.map.sling,z=s.spring;
 if(s.guyFast||!seconds||!r||s.phase!=='run'||!z||z.backwind||z.pawl||(s.map.round||ROUND)-s.t<=seconds+1e-6||distance(s.b,r.post)>108)return null;
 return{seconds};
}
const hookWorkOpen=s=>!s.crossbeam&&!pilot7Busy(s)&&!s.sweepRun&&!s.soundingRun&&s.phase==='run'&&s.map.expedition&&!s.blockHaul&&!s.snatchBlock&&!s.hipSide&&!s.sternLeft&&!s.quarterWork&&!s.grapnelLine&&!s.benchWork&&!s.kedgeLine&&!freightWork(s);
function cradleGuide(s){
 const seconds=fitValue(s,'cradle'),c=s.cargo[0];
 if(s.packetWatch?.aboard||!seconds||!hookWorkOpen(s)||s.cargo.length!==1||c.cradled||c.marked||c.timber||!['crate','sack'].includes(c.kind))return null;
 const p=nearestBuoy(s);
 if(!p||p.d>63||s.map.docks.some(d=>distance(s.b,d)<=d.r+12))return null;
 const clear=distance(c,s.b)<=67&&!c.warned&&(c.snag||0)<.02&&clearMove(s.map,c,s.b,c.r*.8);
 const late=s.t+seconds>=s.map.round-1e-6;
 return{seconds,id:c.id,kind:c.kind,value:c.v,ready:clear&&!late&&s.b.speed<=7,detail:late?'Too late to hoist before the tide turns.':!clear?'Bring the whole piece clear and close to the tug.':s.b.speed>7?'Stop beside the buoy.':'The deck carries its full weight.'};
}
const drumSeconds=1.2;
function drumGuide(s){
 const reach=fitValue(s,'drumline'),c=s.cargo.find(o=>!o.cradled);
 if(!reach||!hookWorkOpen(s)||!c||s.map.docks.some(d=>distance(s.b,d)<=d.r+12))return null;
 const clear=s.cargo.every(o=>o.cradled||(!o.warned&&(o.snag||0)<.02));
 const late=s.t+drumSeconds>=s.map.round-1e-6;
 return {reach,seconds:drumSeconds,long:!!s.longLead,ready:clear&&!late&&s.b.speed<=7,detail:late?'Too late to rig before the tide turns.':!clear?'Clear the snag first.':s.b.speed>7?'Stop before working the drum.':s.longLead?'Wind in before tighter water.':'Keep more room behind you.'};
}
// The sweep steers the LAST body, never the tug. Boarding it is a decision:
 // the tug holds her heading while the person at the oar sees both ends move.
const pilotWorks=s=>s.pushFork||s.lugUp||s.stropOn||s.stropArmed!==undefined||s.ferryRun||s.crossbeam||s.ferryWash||freightWork(s)||s.snatchBlock||s.blockHaul||s.kedgeLine||s.quarterWork||s.sternLeft||s.grapnelLine||s.benchWork||s.hipSide;
function sweepGuide(s){
 if(s.crossbeam)return null;
 if(pilot7Busy(s))return null;
 const angle=fitValue(s,'sweepoar');if(!angle||s.phase!=='run'||!s.map.expedition)return null;
 if(s.sweepRun)return{active:true,angle};
 if(s.soundingRun||pilotWorks(s)||s.cargo.length<2||s.cargo.at(-1).cradled||
   s.b.speed<22||s.map.docks.some(d=>distance(d,s.b)<d.r+8)||s.t+1>=s.map.round||
   s.cargo.some(c=>c.warned||(c.snag||0)>.02))return null;
 return{angle,active:false};
}
function sweepOff(s,why){if(s.sweepRun){delete s.sweepRun;signal(s,'sweepOff',{why});}}
function steerSweepTail(s,c,prev,dt){
 const t=s.sweepRun;if(!t||t.id!==c.id||s.cargo.at(-1)!==c||s.b.speed<4||dt<=0)return;
 const x=c.x-prev.x,y=c.y-prev.y,r=Math.hypot(x,y);if(r<12)return;
 // Swing a taut link about its actual predecessor. Apply the same swept path
 // check and snag rules as a normal tow: the blade cannot pass through rock.
 const a=Math.atan2(y,x),aim=t.a+Math.PI-t.blade*fitValue(s,'sweepoar')*Math.PI/180;
 const next=a+clamp(deltaAngle(aim,a),-dt*1.9,dt*1.9);
 c.x=prev.x+r*Math.cos(next);c.y=prev.y+r*Math.sin(next);
}
// Four inked marks per chart. This is our hand-authored set of soundings, not
// a shortest route or an inferred "safe" course for boats or trailing cargo.
const LEAD_STATIONS=Object.freeze({
 cable:[[340,650],[414,691],[493,639],[544,674]],
 boom:[[349,633],[415,591],[468,615],[515,562]],
 lantern:[[499,972],[548,937],[607,961],[650,908]],
 brine:[[480,449],[559,410],[616,452],[674,404]],
 needle:[[555,595],[579,535],[568,475],[630,437]]
});
const soundingMarks=s=>fitValue(s,'soundlead')&&s.phase==='run'?LEAD_STATIONS[s.map.id]||null:null;
const leadFee=n=>[0,26,54,86][n]||0;
const leadDistance=(b,p)=>Math.hypot(b.x-p[0],b.y-p[1]);
function soundingGuide(s){
 if(s.crossbeam)return null;
 if(pilot7Busy(s))return null;
 const rank=fitValue(s,'soundlead'),marks=LEAD_STATIONS[s.map.id];if(!rank||!marks||s.phase!=='run'||s.soundingFiled)return null;
 const work=s.soundingRun,receipt=s.soundingReceipt;
 if(receipt)return {mode:'receipt',fee:receipt.fee,id:receipt.id};
 if(work)return {mode:'work',rank,n:work.n,fee:leadFee(work.n),id:work.id,marks,hold:work.hold};
 if(!s.cargo.length||s.sweepRun||pilotWorks(s)||leadDistance(s.b,marks[0])>32)return null;
 const loose=s.cargo.find(c=>!c.cradled);if(!loose)return null;
 const late=s.map.round-s.t < 2.3;
 return {mode:'offer',marks,rank,ready:!late&&s.b.speed<=7&&!s.cargo.some(c=>c.warned),late,id:loose.id};
}
function sealSounding(s){
 const w=s.soundingRun;if(!w||!w.n)return false;
 s.soundingReceipt={id:w.id,fee:leadFee(w.n)};
 delete s.soundingRun;signal(s,'leadSealed',{fee:s.soundingReceipt.fee});return true;
}
function spoilSounding(s,why){
 if(!s.soundingRun&&!s.soundingReceipt)return false;
 delete s.soundingRun;delete s.soundingReceipt;signal(s,'leadSpoiled',{why});return true;
}
function advanceSounding(s,dt){
 const w=s.soundingRun,z=w||s.soundingReceipt;if(!z)return;
 if(!s.cargo.some(c=>c.id===z.id)){spoilSounding(s,'freight');return;}
 if(!w)return;
 const marks=LEAD_STATIONS[s.map.id],a=marks[w.n],b=marks[w.n+1],dx=b[0]-a[0],dy=b[1]-a[1];
 const q=clamp(((s.b.x-a[0])*dx+(s.b.y-a[1])*dy)/(dx*dx+dy*dy),0,1);
 if(Math.hypot(s.b.x-a[0]-q*dx,s.b.y-a[1]-q*dy)>32.01){spoilSounding(s,'lane');return;}
 if(leadDistance(s.b,b)>20||s.b.speed>7){w.hold=0;return;}w.hold+=dt;
 if(w.hold<.65-1e-6)return;
 w.hold=0;w.n++;
 if(w.n>=fitValue(s,'soundlead'))sealSounding(s);
 else signal(s,'leadReading',{n:w.n,fee:leadFee(w.n)});
}
// A reaction ferry runs along one wire; the heading, not the telegraph, turns
// water pressure into motion. Aft, beam-on and pointing dead upstream all stall.
const CROSSING_WIRES=Object.freeze({
 cable:[330,609,608,496,3],boom:[327,699,519,511,5],brine:[427,467,902,312,0],
 lantern:[457,982,667,760,6],needle:[534,509,799,411,1]
});
function ferryChart(s){
 const max=fitValue(s,'ferrybridle'),v=CROSSING_WIRES[s.map.id];if(!max||!v||s.phase!=='run')return null;
 const [x,y,ex,ey,p]=v,dx=ex-x,dy=ey-y,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
 // Brine's cable shares the actual salt-pan tide. At the other landings
 // slack, flood and ebb follow one reproducible chart clock of their own.
 const flow=s.map.pan?Math.sin(2*Math.PI*(s.t+2)/s.map.pan.period):Math.sin((s.t+p)*Math.PI/14);
 const sign=flow<0?-1:1;
 const cx=-uy*sign,cy=ux*sign,compass=['E','SE','S','SW','W','NW','N','NE'][(Math.round(Math.atan2(cy,cx)*4/Math.PI)+8)%8];
 return{x,y,ex,ey,ux,uy,len,cx,cy,flow:Math.abs(flow),compass,max};
}
function ferryGuide(s){
 const k=ferryChart(s);if(!k)return null;
 if(s.ferryRun)return{mode:'on',...k,along:s.ferryRun.u,detail:k.flow<.16?'Slack water. Wait for the pennant to fill, or slip the wire.':'Current sets '+k.compass+'. Aim diagonally upstream, toward either landing. Brake holds the ring. Turning back into your tow can dent it.'};
 if(s.ferryWash||s.turnRun||s.packetOrder||pilotWorks(s)||s.sweepRun||s.soundingRun||s.cargo.some(c=>c.warned||(c.snag||0)>.02))return null;
 const home={x:k.x,y:k.y},far={x:k.ex,y:k.ey},at=distance(s.b,home)<distance(s.b,far)?home:far,d=distance(s.b,at);
 if(d>99)return null;
 const near=d<=34,clear=clearMove(s.map,s.b,at,3)&&clearMove(s.map,s.b,s.b,TUG_RADIUS+.2);
 return{mode:'offer',...k,near,far:at===far,ready:near&&clear&&s.b.speed<=7,detail:!near?'Stop within one boat length of a striped ferry post.':!clear?'Bring the ring clear of the bank.':s.b.speed>7?'Stop beside the striped ferry post.':'Clip on, then point the bow diagonally upstream toward the other landing. You can slip at any point.'};
}
function slipFerry(s,why){
 const q=s.ferryRun;if(!q)return false;
 if(why==='hand'&&Math.abs(q.speed)>8){const k=ferryChart(s);s.ferryWash={speed:q.speed,x:k.ux,y:k.uy};}
 delete s.ferryRun;s.b.speed=0;signal(s,'ferryLoose',{why});return true;
}
// Slipping a moving wire does not erase sideways momentum. Water drag slows
// the slide within a hull length; the usual hazard sweeps still see the hull.
function coastFerry(s,dt,brake){
 const q=s.ferryWash,drag=brake?165:105,old=q.speed,sgn=Math.sign(old);
 const t=Math.min(dt,Math.abs(old)/drag),len=old*t-sgn*.5*drag*t*t;
 const to={x:s.b.x+q.x*len,y:s.b.y+q.y*len};
 if(!clearMove(s.map,s.b,to,TUG_RADIUS+.2)){delete s.ferryWash;bump(s,'rock');return;}
 s.b.x=to.x;s.b.y=to.y;q.speed=old-sgn*drag*t;
 if(Math.abs(q.speed)<.01)delete s.ferryWash;
}
function moveFerry(s,dt,input,floor){
 const w=s.ferryRun,k=ferryChart(s);if(!w||!k)return false;
 const fx=Math.cos(s.b.a),fy=Math.sin(s.b.a),along=fx*k.ux+fy*k.uy,up=Math.max(0,-fx*k.cx-fy*k.cy);
 const raw=input.brake?0:2*along*up*k.flow*k.max*floor/(1+.10*s.cargo.length);
 const away=raw>0?k.len-w.u:w.u;const goal=Math.sign(raw)*Math.min(Math.abs(raw),Math.sqrt(2*46*Math.max(0,away)));
 w.speed+=clamp(goal-w.speed,-dt*(input.brake?130:46),dt*(input.brake?130:46));
 const n=clamp(w.u+w.speed*dt,0,k.len),to={x:k.x+n*k.ux+w.ox,y:k.y+n*k.uy+w.oy},p={x:k.x+n*k.ux,y:k.y+n*k.uy};
 if(!clearMove(s.map,s.b,to,TUG_RADIUS+.20)){slipFerry(s,'ground');bump(s,'rock');return true;}
 if(!clearMove(s.map,to,p,2.4)){slipFerry(s,'line');return true;}
 const travelled=n-w.u;s.b.x=to.x;s.b.y=to.y;s.b.speed=dt?Math.abs(travelled)/dt:0;
 if(n>2&&n<k.len-2)w.leftPost=true;
 w.u=n;
 if(n<=1e-6||n>=k.len-1e-6){w.speed=0;if(w.leftPost)slipFerry(s,'landing');}
 return true;
}
// The check guy runs from the stopped tug to its cast. While taut it pulls
// only toward that tug. No gate position, target correction or inverse aim.
function guyGuide(s){
 const reach=fitValue(s,'checkguy'),rig=s.map.sling;if(!reach||!rig||s.phase!=='run')return null;
 const flight=s.flights?.find(f=>f.check);
 if(flight)return{mode:'flight',ready:true,reach,detail:'Slip the guy now to send the freight free on its present course.'};
 if(s.guyFast)return{mode:'fast',ready:true,reach,detail:'Helm held. Cast from this angle, or take the guy off to move the tug.'};
 if(!s.spring||s.spring.pawl||s.spring.collared||distance(s.b,rig.post)>153)return null;
 const d=distance(s.b,rig.post),near=d>=42&&d<=115,clear=clearMove(s.map,s.b,s.b,TUG_RADIUS+.2)&&clearMove(s.map,s.b,s.spring.c,2.4);
 return{mode:'offer',reach,ready:near&&clear&&s.b.speed<=7,detail:!near?'Park one to four boat lengths to the side of the post.':!clear?'Put the tug where you have an open lead to the striped freight.':s.b.speed>7?'Stop on the side you want to check the freight toward.':'Belay to the tug. The line bends a taut cast toward you and costs reach. Press Cast again to slip it.'};
}
function slipGuy(s,why){
 const f=s.flights?.find(f=>f.check);if(!s.guyFast&&!f)return false;
 if(f)delete f.check;delete s.guyFast;signal(s,'guyOff',{why});return true;
}
function guyPull(s,f,old){
 const q=f.check;if(!q)return null;
 const dx=q.x-old.x,dy=q.y-old.y,l=Math.hypot(dx,dy);
 if(l>q.reach||!clearMove(s.map,old,q,1.6)||sweepCircle(old,q,s.map.sling.post.x,s.map.sling.post.y,6)<1){
   slipGuy(s,'parted');return null;
 }
 // Paid-out line has real slack. Once made taut, radial tension both bends
 // the trajectory and takes energy out of it. A slipped guy never reattaches.
 if(l<=q.rest||l<1e-7)return null;
 const away=-(dx*f.vx+dy*f.vy)/l,force=clamp((l-q.rest)*4.2+.32*Math.max(0,away),0,230);
 return{x:dx/l*force,y:dy/l*force};
}

// A breast spring turns the tug on a physical bollard. Catch it abeam: a head-on
// approach cannot turn a taut rope into a snap-to-position steering aid.
const pilot7Busy=s=>s.pushFork||s.lugUp||s.stropOn||s.stropArmed!==undefined||s.turnRun||s.packetOrder||s.ferryRun||s.ferryWash;
function springTurnGuide(s){
 const degrees=fitValue(s,'buoyturn');if(!degrees||!s.map.expedition||s.phase!=='run')return null;
 if(s.turnRun)return{mode:'turn',deg:Math.max(0,Math.ceil(s.turnRun.left*180/Math.PI)),x:s.turnRun.x,y:s.turnRun.y};
 if(s.packetOrder||s.sweepRun||s.soundingRun||pilotWorks(s)||s.cargo.some(c=>c.warned||(c.snag||0)>.02))return null;
 const p=nearestBuoy(s);if(!p||p.d>100||s.map.docks.some(d=>distance(s.b,d)<d.r+15))return null;
 if(s.turnCleat&&s.turnCleat.x===p.x&&s.turnCleat.y===p.y)return null;
 const r=p.d||1,ux=(s.b.x-p.x)/r,uy=(s.b.y-p.y)/r,fx=Math.cos(s.b.a),fy=Math.sin(s.b.a);
 const cross=ux*fy-uy*fx,dot=ux*fx+uy*fy,side=cross>0?1:-1;
 const clear=clearMove(s.map,s.b,p,2.5)&&clearMove(s.map,s.b,s.b,TUG_RADIUS+.2),ready=r>=27&&r<=62&&Math.abs(dot)<.43&&s.b.speed>=22&&clear;
 return{mode:'near',ready,x:p.x,y:p.y,r,side,degrees,detail:!clear?'The spring cannot pass through the bank.':r<27?'Leave a boat length between the tug and buoy.':r>62?'Pass the buoy one or two boat lengths off your beam.':s.b.speed<22?'Get under way with the buoy beside you.':!ready?'Pass across the buoy, not straight at it.':'Catch the buoy on your '+(side>0?'starboard':'port')+' side. Brake or slip to leave on the tangent.'};
}
function endSpringTurn(s,why){
 if(!s.turnRun)return false;s.turnCleat={x:s.turnRun.x,y:s.turnRun.y};delete s.turnRun;signal(s,'turnSlipped',{why});return true;
}
function roundSpring(s,dt,floor){
 const t=s.turnRun,b=s.b;if(!t)return false;
 const travel=Math.min(t.left,Math.min(t.speed,70/(1+s.cargo.length*.06))*floor*dt/t.r);
 const angle=t.a+t.side*travel,point={x:t.x+t.r*Math.cos(angle),y:t.y+t.r*Math.sin(angle)};
 if(!clearMove(s.map,b,point,TUG_RADIUS+.20)){b.speed=Math.min(b.speed,18);endSpringTurn(s,'ground');bump(s,'rock');return true;}
 // Test the entire hull chord against its own armed freight, not just the end of this arc.
 for(const c of s.cargo){
  if(!c.impactReady||c.cradled)continue;const sep=TUG_RADIUS+.85*c.r;
  const vx=point.x-b.x,vy=point.y-b.y,cx=c.x-b.x,cy=c.y-b.y;
  if(Math.hypot(cx,cy)>=sep&&(vx*cx+vy*cy)>0&&sweepCircle(b,point,c.x,c.y,sep)<=1){
   b.speed=Math.min(b.speed,18);endSpringTurn(s,'tow');bump(s,'tow');return true;
  }
 }
 if(!clearMove(s.map,point,t,2.5)){endSpringTurn(s,'rope');return true;}
 b.x=point.x;b.y=point.y;b.a=deltaAngle(b.a+clamp(deltaAngle(angle+t.side*Math.PI*.5,b.a),-dt*4,dt*4),0);
 b.speed=dt?travel*t.r/dt:b.speed;t.a=angle;t.left-=travel;
 if(t.left<=1e-7)endSpringTurn(s,'bight');return true;
}
// A pilot launch keeps its own lap; it never teleports or turns to meet the tug.
// Straight runs are joined by real semicircles; the ladder closes on the bends.
const PACKET_LAPS=Object.freeze({cable:[320,624,656,25],boom:[355,697,596,26],brine:[341,636,503,25],needle:[266,563,577,25],lantern:[377,688,906,25]});
const packetPace=63,packetFee=68,packetRingGrace=.9;
function packetPose(s,alsoOffDuty=false){
 const v=s.packetWatch,k=PACKET_LAPS[s.map.id];
 if(!v||!k||!alsoOffDuty&&(v.done||v.aboard)||s.phase!=='run')return null;
 const [x1,x2,y,r]=k,L=x2-x1,S=Math.PI*r,circ=2*L+2*S;
 const alongLap=((s.t-v.at)*packetPace%circ+circ)%circ;let d=alongLap,x,a,yy,bend=false;
 if(d<L){x=x1+d;yy=y-r;a=0;}
 else if((d-=L)<S){const n=d/r-Math.PI/2;x=x2+r*Math.cos(n);yy=y+r*Math.sin(n);a=n+Math.PI/2;bend=true;}
 else if((d-=S)<L){x=x2-d;yy=y+r;a=Math.PI;}
 else{d-=L;const n=Math.PI/2+d/r;x=x1+r*Math.cos(n);yy=y+r*Math.sin(n);a=n+Math.PI/2;bend=true;}
 return{x,y:yy,a:deltaAngle(a,0),bend,rate:packetPace,off:!!(v.aboard||v.done),nextStraight:(alongLap<L+S?L+S-alongLap:circ-alongLap)/packetPace,lx:x-Math.sin(a)*30,ly:yy+Math.cos(a)*30};
}
function packetFit(s,p){
 const dx=s.b.x-p.x,dy=s.b.y-p.y,along=dx*Math.cos(p.a)+dy*Math.sin(p.a),side=-dx*Math.sin(p.a)+dy*Math.cos(p.a);
 if(p.bend)return'Wait for the straight reach.';
 if(side<19||side>43||Math.abs(along)>26)return'Come alongside the striped right side.';
 if(Math.abs(deltaAngle(s.b.a,p.a))>Math.PI/10)return'Match the launch’s heading.';
 if(Math.abs(s.b.speed-p.rate)>11)return'Match the launch’s speed.';
 return '';
}
function packetGuide(s){
 const sec=fitValue(s,'pilotladder'),v=s.packetWatch;
 if(!sec||!PACKET_LAPS[s.map.id]||s.phase!=='run'||v?.done)return null;
 if(v?.aboard)return{mode:'aboard',fee:packetFee};
 if(!v){const at=distance(s.b,s.map.docks[0])<s.map.docks[0].r;
  return at&&s.b.speed<=7&&!s.cargo.length&&!s.trips&&!pilotWorks(s)&&!s.turnRun&&!s.sweepRun&&!s.soundingRun?{mode:'call',fee:packetFee}:null;}
 const p=packetPose(s),d=distance(s.b,p);
 if(s.packetOrder)return{mode:'meet',p,sec,hold:s.packetOrder.hold,detail:packetFit(s,p)};
 if(d>150||s.turnRun||s.sweepRun||s.soundingRun||pilotWorks(s))return null;
 if(v.standDownUntil>s.t)return{mode:'near',p,sec,ready:false,detail:'Too close last pass. The launch will reopen the ladder on its next straight.'};
 const cargo=s.cargo.some(c=>!c.cradled),deckFree=!s.cargo.some(c=>c.cradled);
 const underway=s.b.speed>10,coasting=v.ringUntil>s.t;
 return{mode:'near',p,sec,ready:cargo&&deckFree&&(underway||coasting),
  detail:!cargo?'Hook a paying tow first.':!deckFree?'The pilot needs the clear deck.':!underway&&!coasting?'Get under way before ringing half-ahead.':'Ring the telegraph: steer to close, release to match speed, Brake to fall back. Hold the striped side on a straight.'};
}
function rememberPacketApproach(s){
 // Lifting a finger or mouse button to ring must not consume the chance to
 // give the order. Readiness for the actual crossing is still checked live.
 const v=s.packetWatch;
 if(s.b.speed>10&&packetGuide(s)?.ready)v.ringUntil=s.t+packetRingGrace;
 else if(!(v.ringUntil>s.t))delete v.ringUntil;
}
function endPacketOrder(s,why){
 if(!s.packetOrder)return false;delete s.packetOrder;signal(s,'packetAway',{why});return true;
}
function updatePacket(s,dt){
 const v=s.packetWatch,q=s.packetOrder;if(!v||!q)return;
 if(s.hull!==q.hull||!s.cargo.length||s.cargo.some(c=>c.cradled)){endPacketOrder(s,'broken');return;}
 const p=packetPose(s);if(!p||distance(s.b,p)>180){endPacketOrder(s,'far');return;}
 const dx=s.b.x-p.x,dy=s.b.y-p.y,fx=Math.cos(p.a),fy=Math.sin(p.a);
 if(((dx*fx+dy*fy)/28)**2+((-dx*fy+dy*fx)/16)**2<1){
  v.standDownUntil=s.t+p.nextStraight;endPacketOrder(s,'fenders');return;
 }
 if(packetFit(s,p)){q.hold=0;return;}
 q.hold+=dt;if(q.hold+1e-7<fitValue(s,'pilotladder'))return;
 v.aboard=true;v.hull=s.hull;delete s.packetOrder;signal(s,'pilotAboard');
}

// A new mode must be chosen while empty at the quay, never used just to
// skip one bad pickup and immediately restore automatic grabs offshore.
function keeperStatus(s){
 const seconds=fitValue(s,'keeper'),d=s.map.docks[0];
 if(!seconds||!hookWorkOpen(s)||s.cargo.length||distance(s.b,d)>=d.r)return null;
 return{seconds,closed:!!s.handHooks,ready:s.b.speed<=7};
}
function handTarget(s){
 if(!s.handHooks||s.phase!=='run'||s.cargo.length>=towLimit(s))return null;
 let best=null,bestD=Infinity;
 for(const c of s.floats){
  const d=distance(s.b,c);
  if(d>=bestD||!handReach(s,c,d))continue;
  best=c;bestD=d;
 }
 return best;
}
function handReach(s,c,d=distance(s.b,c)){
 return c.cool<=0&&!c.cutAway&&(!c.staged||c.clearedBuoy)&&!s.passKinds?.includes(c.kind)
  &&d<=c.r+19+fitValue(s,'hook')
  &&clearMove(s.map,s.b,c,c.r*.65);
}
const tongsSeconds=2;
function tongsGuide(s){
 const inset=fitValue(s,'tongs');
 if(!inset||!hookWorkOpen(s)||!s.cargo.length)return null;
 const buoy=nearestBuoy(s);
 if(!buoy||buoy.d>68||s.map.docks.some(d=>distance(s.b,d)<=d.r+12))return null;
 const target=s.cargo.find(c=>c.kind==='bell'&&!c.frameCeiling&&!c.marked&&!c.timber);
 if(!target)return null;
 const original=s.map.salvage[target.id][2],fee=Math.ceil(original*.2);
 // Work only where the bell's whole width can follow the ropes while
 // the tug holds still. A visible thin rope isn't proof of clearance.
 const chain=[target,...s.cargo.slice(0,s.cargo.indexOf(target)).filter(c=>!c.cradled).reverse(),pilotStern(s)];
 const good=distance(s.b,target)<=96&&!target.warned&&(target.snag||0)<.02
  &&chain.slice(0,-1).every((c,i)=>clearMove(s.map,c,chain[i+1],target.r*.77+.25));
 const late=s.t+tongsSeconds>=s.map.round-1e-6;
 return{inset,target:target.id,fee,from:target.v,seconds:tongsSeconds,ready:good&&!late&&target.v>fee&&s.b.speed<=7,
  detail:late?'Too little tide left to strip the bell.':target.v<=fee?'This bell is too dented to strip.':!good?'Bring the bell clear and close.':s.b.speed>7?'Stop beside the buoy.':'Keep the bell and its weight; sell it for less.'};
}
// The last two pieces trade positions through opposite arcs. The rope itself
// is being reeved: both swept cargo circles and the stationary train need room.
function shuntPoint(p,q,sign){
 const a=sign*Math.PI*q,h=Math.cos(a),j=Math.sin(a),dx=p.dx*h-p.dy*j,dy=p.dx*j+p.dy*h;
 return [{x:p.x+dx,y:p.y+dy},{x:p.x-dx,y:p.y-dy}];
}
function shuntGuide(s){
 const seconds=fitValue(s,'shunt');
 if(!seconds||!hookWorkOpen(s)||s.cargo.length<2||s.map.docks.some(d=>distance(s.b,d)<d.r+16))return null;
 const buoy=nearestBuoy(s);if(!buoy||buoy.d>64)return null;
 const pair=s.cargo.slice(-2),[a,b]=pair;
 if(pair.some(c=>c.cradled||c.marked||c.timber))return null;
 const short=s.map.round-s.t<=seconds+1e-6;
 const tag=s.soundingReceipt?.id,w=s.warrant,warrant=w&&w.stage<2&&!w.failed&&warrantStatus(s);
 const eligible=c=>!c.warned&&(c.snag||0)<.02&&distance(s.b,c)<142;
 const tagged=pair.some(c=>c.id===tag||(warrant&&!warrant.failed&&warrant.ids.includes(c.id)));
 const plan={x:(a.x+b.x)*.5,y:(a.y+b.y)*.5,dx:(a.x-b.x)*.5,dy:(a.y-b.y)*.5,ids:[a.id,b.id],seconds};
 const guide={seconds,ids:plan.ids,head:a.kind,tail:b.kind,ready:false};
 if(short||s.b.speed>7||tagged||!pair.every(eligible))return {...guide,detail:short?'Too little tide to change the tow.':tagged?'The pledged freight stays in its place.':s.b.speed>7?'Stop beside the buoy.':'Pull both pieces clear and settle the tow.'};
 const still=[{x:s.b.x,y:s.b.y,r:TUG_RADIUS},...s.cargo.slice(0,-2).filter(c=>!c.cradled).map(c=>({x:c.x,y:c.y,r:c.r*.77}))];
 const radii=pair.map(c=>c.r*.77+.5);
 if(distance(a,b)<=radii[0]+radii[1]+.5)return {...guide,detail:'Pull the ropes straight before exchanging the two pieces.'};
 for(const sign of [1,-1]){
  let from=pair,good=true;
  for(let i=1;i<=32&&good;i++){
   const to=shuntPoint(plan,i/32,sign);
   good=to.every((end,k)=>clearMove(s.map,from[k],end,radii[k])&&still.every(c=>sweepCircle(from[k],end,c.x,c.y,c.r+radii[k])>1));
   from=to;
  }
  if(good)return {...guide,plan:{...plan,sign},ready:true,detail:'Swap the last two. The helm is held while they cross.'};
 }
 return {...guide,detail:'Need open water on both sides of the tail.'};
}
function moveShunt(s,dt){
 const p=s.shuntWork;if(!p)return;
 const pair=s.cargo.slice(-2);
 if(pair[0]?.id!==p.ids[0]||pair[1]?.id!==p.ids[1]){delete s.shuntWork;return;}
 p.elapsed=Math.min(p.seconds,p.elapsed+dt);
 const v=p.elapsed/p.seconds,q=v*v*(3-2*v),to=shuntPoint(p,q,p.sign);
 for(const [i,c] of pair.entries()){
  const x=c.x,y=c.y;Object.assign(c,to[i]);
  if(s.map.id==='needle'&&s.map.salvage[c.id]?.[0]>1050)threadEye(c,x,y);
 }
 if(v>=1-1e-7){
  s.cargo.splice(-2,2,pair[1],pair[0]);delete s.shuntWork;
  signal(s,'shuntDone',{kind:pair[0].kind,amount:pair[0].v});
 }
}

// Only an ordinary heavy find on each spring chart can use the second collar.
// The first *landed* marked ticket is a prerequisite, not just its launch.
const collarValue=c=>c.v+Math.ceil(c.v*.6);
function collarCargo(s){
 const r=s.map.sling;
 if(!fitValue(s,'collar')||!r||!s.tickets?.some(t=>t.id===r.markedId&&!t.collared)||s.collarSpent||s.phase!=='run')return null;
 const id=r.id==='mill'?2:3;
 return s.floats.find(c=>c.id===id)||s.cargo.find(c=>c.id===id)||null;
}
function collarGuide(s){
 const r=s.map.sling,c=collarCargo(s),seconds=fitValue(s,'collar');
 if(!c||pilot7Busy(s)||freightWork(s)||s.spring||s.flights.length||s.cargo.length!==1||s.cargo[0]!==c||distance(s.b,r.post)>92)return null;
 const d=distance(c,r.post),tight=d<r.orbit-12||d>r.capture+5||distance(s.b,c)<=TUG_RADIUS+c.r+3;
 if(tight||s.b.speed>7||s.t+seconds+1>=(s.map.round||ROUND)||c.snag>.02||c.warned)return {ready:false,kind:c.kind,seconds,
  detail:s.t+seconds+1>=(s.map.round||ROUND)?'Too little tide left for the heavy cast.':s.b.speed>7?'Stop with the freight by the post.':'Put the freight itself in the clear ring by the post.'};
 const a=angleTo(c.x-r.post.x,c.y-r.post.y),aim={x:r.post.x+r.orbit*Math.cos(a),y:r.post.y+r.orbit*Math.sin(a)},radius=c.r*.77+.37;
 const clear=clearMove(s.map,c,aim,radius)&&sweepCircle(c,aim,s.b.x,s.b.y,TUG_RADIUS+radius)>1
   &&!s.map.rocks.some(([x,y,rr])=>Math.abs(distance(r.post,{x,y})-r.orbit)<=radius+rr);
 return {ready:clear,kind:c.kind,seconds,value:collarValue(c),aim,detail:clear?'A shorter throw. Miss and the freight dents; the first ticket is safe.':'Move the freight clear of the bank.'};
}
function advanceCollar(s,dt){
 const j=s.collarJob,c=s.cargo[0],r=s.map.sling;
 if(s.cargo.length!==1||c.id!==j.id){delete s.collarJob;return;}
 j.left=Math.max(0,j.left-dt);
 const f=1-j.left/j.seconds,m=f*f*(3-2*f);
 c.x=j.x+(j.aim.x-j.x)*m;c.y=j.y+(j.aim.y-j.y)*m;
 if(j.left<=1e-7){
  s.cargo.shift();
  s.spring={c,angle:angleTo(c.x-r.post.x,c.y-r.post.y),radius:distance(c,r.post),rate:r.rate,t:0,collared:true};
  s.collarSpent=true;delete s.collarJob;
  signal(s,'collarSet',{kind:c.kind});
 }
}
// W8 deck techniques: change the footprint of a real tow, or leave its
// existing footprint parked. No new freight, paid state, or automatic hooks.
const moorSeconds=2;
const yardClear = s=>!pilot7Busy(s)&&!s.sweepRun&&!s.soundingRun&&s.phase==='run'&&s.map.expedition
 &&!s.blockHaul&&!s.snatchBlock&&!s.hipSide&&!s.sternLeft&&!s.quarterWork&&!s.grapnelLine&&!s.benchWork&&!s.kedgeLine&&!freightWork(s);
const awayFromQuay=(s,point,pad=20)=>s.map.docks.every(d=>distance(d,point)>=d.r+pad);
function pledgedFreight(s,pieces){
 const w=s.warrant,warrant=w&&w.stage<2&&!w.failed&&warrantStatus(s);
 return pieces.some(c=>c.id===s.soundingReceipt?.id||(warrant&&!warrant.failed&&warrant.ids.includes(c.id)));
}
const workSized=c=>!c.warned&&(c.snag||0)<.02&&!c.cradled&&!c.marked&&!c.timber;
const sideRadius=c=>c.r*.77+.35;
const ortho=(angle)=>({x:Math.cos(angle),y:Math.sin(angle)});
function pairedPoints(f){
 const p=ortho(f.a);return [{x:f.x+p.x*f.half,y:f.y+p.y*f.half},{x:f.x-p.x*f.half,y:f.y-p.y*f.half}];
}
function safePairedStep(s,pair,from,to){
 for(let i=0;i<2;i++){
  const r=sideRadius(pair[i]);if(!clearMove(s.map,from[i],to[i],r)||sweepCircle(from[i],to[i],s.b.x,s.b.y,TUG_RADIUS+r)<=1)return false;
 }
 return distance(to[0],to[1])>=sideRadius(pair[0])+sideRadius(pair[1])+.7;
}
function crossbeamPlan(s,pair,stowing){
 const [a,b]=pair,c={x:(a.x+b.x)/2,y:(a.y+b.y)/2},along=angleTo(a.x-b.x,a.y-b.y),min=sideRadius(a)+sideRadius(b)+1.5;
 const from={...c,a:along,half:distance(a,b)/2};
 if(from.half*2<min)return null;
 const heading=Math.atan2(pilotStern(s).y-c.y,pilotStern(s).x-c.x);
 const half=stowing?Math.max(min/2,Math.min(18,from.half)):Math.max(17,from.half,min/2);
 const lines=stowing?[heading]:[heading+Math.PI/2,heading-Math.PI/2].sort((x,y)=>Math.abs(deltaAngle(x,along))-Math.abs(deltaAngle(y,along)));
 for(const a of lines){
  const turn=deltaAngle(a,along),end={...c,a,half};
  // Preflight the entire rotation. Live motion is still swept each tick.
  let old=pair,good=true;
  for(let i=1;i<=24&&good;i++){
   const q=i/24,to=pairedPoints({...c,a:along+q*turn,half:from.half+q*(half-from.half)});
   if(!safePairedStep(s,pair,old,to)||!clearMove(s.map,to[0],to[1],2)){good=false;break;}old=to;
  }
  if(good&&clearMove(s.map,pilotStern(s),end,2))return {from,end,turn,ids:pair.map(c=>c.id)};
 }
 return null;
}
function crossbeamGuide(s){
 const seconds=fitValue(s,'crossbeam'),pair=s.cargo,stowing=!!s.crossbeam;
 if(!seconds||!yardClear(s)||pair.length!==2||pair.some(c=>!['crate','sack'].includes(c.kind)||c.marked||c.cradled||c.timber)||!awayFromQuay(s,s.b,12))return null;
 const buoy=nearestBuoy(s);if(!stowing&&(!buoy||buoy.d>62))return null;
 if(s.longLead)return {stowing,ready:false,detail:'Wind in the pay-out drum to fit the crossbeam.'};
 const q={stowing,seconds,ready:false};
 if(s.t+seconds>=s.map.round-1e-6)return {...q,detail:'Not enough tide to re-rig these lines.'};
 if(s.b.speed>7)return {...q,detail:'Stop before working the crossbeam.'};
 if(pair.some(c=>!workSized(c))||pledgedFreight(s,pair))return {...q,detail:'Both pieces must be clear, unpledged and floating.'};
 if(pair.some(c=>distance(c,s.b)>105))return {...q,detail:'Bring both pieces close without crowding the tug.'};
 const plan=crossbeamPlan(s,pair,stowing);
 return {...q,plan,ready:!!plan,detail:plan?'Same freight, shorter but wider. No extra pickups while the beam is fitted.':'Need clear water on both sides of the tow.'};
}
function workCrossbeam(s,dt){
 const j=s.beamWork;if(!j)return;
 const pair=s.cargo;
 if(pair.length!==2||pair.some((c,i)=>c.id!==j.ids[i])){delete s.beamWork;return;}
 const x=j.from.x,y=j.from.y;
 j.elapsed=Math.min(j.seconds,j.elapsed+dt);
 const f=j.elapsed/j.seconds,p=f*f*(3-2*f),frame={x,y,a:j.from.a+j.turn*p,half:j.from.half+(j.end.half-j.from.half)*p};
 const out=pairedPoints(frame);
 if(!safePairedStep(s,pair,pair,out)){delete s.beamWork;signal(s,'beamRefused');return;}
 for(let i=0;i<2;i++){const c=pair[i],ox=c.x,oy=c.y;Object.assign(c,out[i],{a:s.b.a});if(s.map.id==='needle'&&s.map.salvage[c.id]?.[0]>1050)threadEye(c,ox,oy);}
 if(f>=1-1e-7){
  if(j.stowing)delete s.crossbeam;
  else s.crossbeam={...j.end,side:deltaAngle(j.end.a,angleTo(pilotStern(s).x-x,pilotStern(s).y-y))>0?1:-1,snag:0};
  delete s.beamWork;signal(s,j.stowing?'beamStowed':'beamSet');
 }
}
function sailCrossbeam(s,dt,input){
 const frame=s.crossbeam,pair=s.cargo;if(!frame)return;
 if(pair.length!==2){delete s.crossbeam;return;}
 const b=s.b,prev=pilotStern(s),dx=prev.x-frame.x,dy=prev.y-frame.y,len=Math.hypot(dx,dy);
 const rest=towRest(s,0,pair[0])+9,k=len>rest?(len-rest)/len*Math.min(1,dt*12):0;
 const aim=angleTo(dx,dy)+frame.side*Math.PI/2,da=clamp(deltaAngle(aim,frame.a),-2.9*dt,2.9*dt);
 const next={...frame,x:frame.x+dx*k,y:frame.y+dy*k,a:frame.a+da},out=pairedPoints(next);
 // The beam and its lead are physical too, not just two shrinking circles.
 const safe=safePairedStep(s,pair,pair,out)&&clearMove(s.map,out[0],out[1],2)&&clearMove(s.map,prev,next,2);
 if(safe){
  Object.assign(frame,next,{snag:Math.max(0,frame.snag-1.5*dt)});if(frame.snag<.02)frame.warned=false;
  for(let i=0;i<2;i++){
   const c=pair[i],ox=c.x,oy=c.y;const vx=out[i].x-b.x,vy=out[i].y-b.y;
   Object.assign(c,out[i],{a:frame.a-frame.side*Math.PI/2,snag:frame.snag,impactReady:c.impactReady||Math.hypot(vx,vy)>TUG_RADIUS+c.r+6&&vx*Math.cos(b.a)+vy*Math.sin(b.a)<-5});
   if(c.snag<.02)c.warned=false;
   if(s.map.id==='needle'&&s.map.salvage[c.id]?.[0]>1050)threadEye(c,ox,oy);
   if(s.skillEffects?.chafe)sampleChafe(s,c,ox,oy,dt);
  }
  return;
 }
 const bx=frame.x-b.x,by=frame.y-b.y,ix=+input.x||0,iy=+input.y||0,amount=Math.hypot(ix,iy);
 const slack=fitValue(s,'slack'),ease=slack&&frame.snag>.14&&input.brake&&b.speed<=26&&amount>.18&&ix*bx+iy*by>=.76*amount*Math.hypot(bx,by);
 frame.snag+=dt*(ease?1-slack/100:1);
 for(const c of pair){c.snag=frame.snag;if(frame.snag>.14)c.warned=true;}
 if(frame.snag>.14&&!frame.warned){frame.warned=true;signal(s,'snag');}
 if(frame.snag>.56+fitValue(s,'snub')/100){
  for(const c of s.cargo.splice(0)){c.cool=2.35-fitValue(s,'recovery')/100;c.impactReady=false;delete c.warned;delete c.snag;delete c.eyeLeg;s.floats.push(c);s.dropped++;}
  delete s.crossbeam;signal(s,'lost',{pairSplit:false});
 }
}
function handoffGuide(s){
 const cap=fitValue(s,'handoff');
 if(!cap||!yardClear(s)||s.crossbeam)return null;
 const m=s.mooredTow;
 if(m){
  const a=m.pieces[0],z=m.pieces.at(-1),ends=[a,z].map((c,i)=>({c,i,d:distance(c,s.b)})).sort((u,v)=>u.d-v.d),e=ends[0];
  if(e.d>110)return null;
  const q={mode:'take',count:m.pieces.length,ready:false,end:e.i,seconds:moorSeconds};
  if(!m.cleared)return {...q,detail:'Sail well clear of the whole line, then come back to either end.'};
  if(s.cargo.length)return {...q,detail:'Come back with an empty hook to take the whole line.'};
  if(s.t+moorSeconds>=s.map.round-1e-6)return {...q,detail:'The tide is too short to rehook the line.'};
  if(s.b.speed>7)return {...q,detail:'Stop with the chosen end behind the tug.'};
  const stern=pilotStern(s),near=({c,d})=>d>=TUG_RADIUS+c.r+4&&d<=52&&
    (c.x-s.b.x)*Math.cos(s.b.a)+(c.y-s.b.y)*Math.sin(s.b.a)<=-.72*d&&clearMove(s.map,stern,c,2)
    &&m.pieces.every(v=>v===c||distance(v,s.b)>TUG_RADIUS+v.r+4);
  const good=ends.find(near);
  return good?{...q,end:good.i,ready:true,detail:good.i?'Take the far end: the line runs in reverse.':'Take the near end: keep the existing order.'}
    :{...q,detail:'Put either end 30–52 units astern. Face away from the line.'};
 }
 if(s.handoffUsed||s.cargo.length<2||s.cargo.length>cap||s.longLead)return null;
 const b=nearestBuoy(s);if(!b||b.d>55||!awayFromQuay(s,s.b))return null;
 const q={mode:'park',count:s.cargo.length,ready:false,seconds:moorSeconds};
 if(s.t+moorSeconds>=s.map.round-1e-6)return {...q,detail:'The tide is too short to moor this line.'};
 if(s.b.speed>7)return {...q,detail:'Stop by the buoy before mooring the line.'};
 if(pledgedFreight(s,s.cargo))return {...q,detail:'The pledged freight must stay on your line.'};
 const [a,...tail]=s.cargo;
 const free=workSized(a)&&distance(a,b)<=91&&clearMove(s.map,b,a,2)&&s.cargo.every(c=>workSized(c)&&distance(c,s.b)<177&&
    awayFromQuay(s,c,10)&&insideWater(s.map,c,c.r)&&!colliding(s.map,c,sideRadius(c))&&distance(c,s.b)>TUG_RADIUS+c.r+3)
   &&tail.every((c,i)=>distance(c,s.cargo[i])>=sideRadius(c)+sideRadius(s.cargo[i])&&distance(c,s.cargo[i])<58&&clearMove(s.map,s.cargo[i],c,2));
 return {...q,buoy:{x:b.x,y:b.y},ready:free,detail:free?'Leave this exact line here, unpaid. Sail clear and return to either end.':'Stretch the line straight in clear water beside the buoy.'};
}
function advanceHandoff(s,dt){
 const j=s.handoffWork;if(!j)return;
 j.left=Math.max(0,j.left-dt);if(j.left>1e-7)return;
 delete s.handoffWork;
 if(j.mode==='park'&&s.cargo.length===j.count){
  s.mooredTow={buoy:j.buoy,pieces:s.cargo.splice(0),cleared:false};s.handoffUsed=true;
  signal(s,'handoffParked',{count:j.count});
 }else if(j.mode==='take'&&s.mooredTow?.pieces.length===j.count&&!s.cargo.length){
  const pieces=s.mooredTow.pieces;
  s.cargo=j.end?pieces.slice().reverse():pieces;
  for(const c of s.cargo){c.impactReady=true;c.snag=0;c.warned=false;delete c.eyeLeg;}
  delete s.mooredTow;signal(s,'handoffJoined',{back:!!j.end,count:j.count});
 }
}

const pushForkReach=c=>15+c.r*.85+4;
const pushForkPoint=(b,c)=>({x:b.x+Math.cos(b.a)*pushForkReach(c),y:b.y+Math.sin(b.a)*pushForkReach(c)});
const noseRadius=c=>c.r*.8+.35;
function pushForkGuide(s){
 const seconds=fitValue(s,'pushfork'),stowing=!!s.pushFork,b=s.b;
 if(!seconds||s.phase!=='run'||!s.map.expedition||s.cargo.length>1||s.crossbeam||
    (stowing?freightWork(s):!yardClear(s))||!awayFromQuay(s,b,12))return null;
 const heavy=c=>['drum','bell','motor'].includes(c.kind)&&workSized(c);
 const faces=c=>{
  const d=distance(b,c),dx=c.x-b.x,dy=c.y-b.y;
  return dx*Math.cos(b.a)+dy*Math.sin(b.a)>=.72*d;
 };
 const loose=!s.cargo.length;
 const c=loose?s.floats.filter(c=>heavy(c)&&c.cool<=0&&!c.cutAway&&!c.staged&&!c.eddy&&!s.passKinds?.includes(c.kind)
   &&distance(b,c)<=63&&distance(b,c)>TUG_RADIUS+noseRadius(c)+1&&faces(c)
   &&clearMove(s.map,c,pushForkPoint(b,c),noseRadius(c)))
  .reduce((best,c)=>!best||distance(b,c)<distance(b,best)?c:best,null):s.cargo[0];
 if(!c||!heavy(c))return null;
 const q={stowing,loose,seconds:stowing?.65:seconds,kind:c.kind,id:c.id,ready:false};
 if(s.t+q.seconds>=s.map.round-1e-6)return {...q,detail:'Not enough tide to work the bow fork.'};
 if(s.b.speed>7)return {...q,detail:'Stop before working the bow fork.'};
 if(stowing)return {...q,ready:true,detail:'Return this piece to the ordinary towline.'};
 if(s.longLead||pledgedFreight(s,[c]))return {...q,detail:'Use the ordinary short tow, with unpledged freight.'};
 const d=distance(b,c),r=noseRadius(c),end=pushForkPoint(b,c);
 if(d>63||d<=TUG_RADIUS+r+1||!faces(c))return {...q,detail:'Stop with this freight a short distance in front of the bow.'};
 if(!clearMove(s.map,c,end,r)||sweepCircle(c,end,b.x,b.y,TUG_RADIUS+r)<=1||!clearMove(s.map,b,end,1.5))
  return {...q,detail:'The bow and freight both need clear water.'};
 return {...q,ready:true,detail:'Push it ahead with no trailing swing. Take wide turns and watch the leading edge.',end};
}
function movePushFork(s,dt){
 const w=s.forkWork,c=s.cargo[0];if(!w||!c||c.id!==w.id||s.cargo.length!==1){delete s.forkWork;return;}
 w.left=Math.max(0,w.left-dt);
 if(!w.stowing){
  const q=1-w.left/w.seconds,e=q*q*(3-2*q),step={x:w.from.x+(w.to.x-w.from.x)*e,y:w.from.y+(w.to.y-w.from.y)*e};
  if(!clearMove(s.map,c,step,noseRadius(c))){delete s.forkWork;signal(s,'forkBlocked');return;}
  Object.assign(c,step,{a:s.b.a});
 }
 if(w.left<1e-7){
  delete s.forkWork;
  if(w.stowing){delete s.pushFork;delete s.forkContact;c.impactReady=false;signal(s,'forkStow');}
  else{s.pushFork={id:c.id};c.impactReady=false;signal(s,'forkSet',{kind:c.kind});}
 }
}
function sailPushFork(s,oldX,oldY,oldA){
 const c=s.cargo[0],b=s.b;if(s.cargo.length!==1||c.id!==s.pushFork.id){delete s.pushFork;return;}
 const q=pushForkPoint(b,c),r=noseRadius(c);
 if(!clearMove(s.map,c,q,r)||!clearMove(s.map,b,q,1.5)){
  const moving=distance(c,q)>1e-5;
  b.x=oldX;b.y=oldY;b.a=oldA;b.speed=Math.min(12,b.speed);
  if(moving&&!s.forkContact){s.forkContact=true;bump(s,'pushfork');}
  return;
 }
 if(s.forkContact&&insideWater(s.map,q,r+2)&&!colliding(s.map,q,r+2)&&distance(c,q)>.06)delete s.forkContact;
 const ox=c.x,oy=c.y;Object.assign(c,q,{a:b.a,impactReady:false});
 if(s.map.id==='needle'&&s.map.salvage[c.id]?.[0]>1050)threadEye(c,ox,oy);
}
const cutLoss=c=>Math.min(c.v-1,Math.ceil(c.v*.15));
function cutawayGuide(s,record=false){
 const cap=fitValue(s,'cutcleat');
 if(!cap||s.cutUsed||s.crossbeam||s.pushFork||!yardClear(s)||s.cargo.length<2||
    !awayFromQuay(s,s.b,15)||s.t+.1>=(s.map.round||ROUND)){
  if(record&&s.cutWindow)delete s.cutWindow;return null;
 }
 const count=Math.min(cap,s.cargo.length-1), choices=[], remembered=record?{}:null;
 for(let n=1;n<=count;n++){
  const at=s.cargo.length-n,pieces=s.cargo.slice(at),prev=s.cargo[at-1];
  // A genuine stretch or snag can be acted on for one short beat after letting
  // go of the helm. The same actual suffix and safe water are rechecked.
  const stretched=s.b.speed>=25&&distance(prev,pieces[0])>=towRest(s,at,pieces[0])+4;
  const snag=pieces.some(c=>(c.snag||0)>.06), key=prev.id+':'+pieces.map(c=>c.id).join(',');
  const until=stretched||snag?s.t+.9:s.cutWindow?.[key];
  if(!(until>s.t))continue;
  if(pieces.some(c=>c.cradled||c.marked||!awayFromQuay(s,c,10)||!insideWater(s.map,c,c.r)||colliding(s.map,c,noseRadius(c)))||pledgedFreight(s,pieces))continue;
  if(record)remembered[key]=until;
  choices.push({n,kinds:pieces.map(c=>c.kind),total:pieces.reduce((v,c)=>v+c.v,0),damage:pieces.reduce((v,c)=>v+cutLoss(c),0)});
 }
 if(record){if(choices.length)s.cutWindow=remembered;else if(s.cutWindow)delete s.cutWindow;}
 return choices.length?{choices,detail:'Make a deliberate cut or keep the line. Released freight stays here unpaid.'}:null;
}
function useCutaway(s,n){
 const q=cutawayGuide(s)?.choices.find(x=>x.n===n);if(!q)return false;
 for(const c of s.cargo.splice(-n)){
  c.v-=cutLoss(c);c.cool=2.5;c.cutAway=true;c.impactReady=false;delete c.warned;delete c.snag;delete c.eyeLeg;
  s.floats.push(c);s.dropped++;
 }
 s.cutUsed=true;delete s.cutWindow;signal(s,'cutaway',{count:n,loss:q.damage});return true;
}

function requestYard(s,order){
 if(order==='lugSail'){const g=lugGuide(s);if(!g)return false;if(g.up)return dropLug(s,'hand');s.lugUp=true;signal(s,'lugUp');return true;}
 if(order==='rockStrop'){const g=stropGuide(s);if(!g)return false;if(g.mode!=='offer')return endStrop(s,'hand');s.stropArmed=s.cargo[0].id;signal(s,'stropArmed');return true;}
 if(s.lugUp||s.stropOn||s.stropArmed!==undefined)return false;
 if(order==='ferryWire'){const q=ferryGuide(s);if(!q)return false;if(q.mode==='on')return slipFerry(s,'hand');if(!q.ready)return false;
  const u=q.far?q.len:0;s.ferryRun={u,ox:s.b.x-q.x-u*q.ux,oy:s.b.y-q.y-u*q.uy,speed:0,leftPost:false};s.b.speed=0;signal(s,'ferryClip');return true;}
 if(order==='checkGuy'){const q=guyGuide(s);if(!q||!q.ready)return false;if(q.mode!=='offer')return slipGuy(s,'hand');
  s.guyFast={x:s.b.x,y:s.b.y,reach:q.reach};s.b.speed=0;signal(s,'guyFast');return true;}
 if(s.ferryRun||s.guyFast||s.flights?.some(f=>f.check))return false;
 if(order==='breastSpring'){
  const q=springTurnGuide(s);if(!q)return false;if(q.mode==='turn')return endSpringTurn(s,'hand');
  if(!q.ready)return false;
  s.turnRun={x:q.x,y:q.y,r:q.r,a:Math.atan2(s.b.y-q.y,s.b.x-q.x),side:q.side,left:q.degrees*Math.PI/180,speed:s.b.speed};signal(s,'turnBite');return true;
 }
 if(order==='pilotLadder'){
  const q=packetGuide(s);if(!q)return false;
  if(q.mode==='call'){s.packetWatch={at:s.t};signal(s,'packetCalled');return true;}
  if(q.mode==='near'&&q.ready){delete s.packetWatch.ringUntil;s.packetOrder={hold:0,hull:s.hull};signal(s,'packetNear');return true;}
  if(q.mode==='meet')return endPacketOrder(s,'hand');return false;
 }
 if(order==='pushFork'){
  const q=pushForkGuide(s);if(!q?.ready)return false;
  const i=q.loose?s.floats.findIndex(c=>c.id===q.id):-1,c=q.loose?s.floats[i]:s.cargo[0];
  if(!c)return false;
  if(q.loose){s.floats.splice(i,1);c.impactReady=false;c.snag=0;c.warned=false;if(s.map.id==='needle')c.eyeLeg=0;s.cargo.push(c);}
  s.forkWork={id:c.id,seconds:q.seconds,left:q.seconds,stowing:q.stowing,from:{x:c.x,y:c.y},to:q.end};s.b.speed=0;
  signal(s,'forkWorking',{stowing:q.stowing,seconds:q.seconds});return true;
 }
 if(/^cutAway[123]$/.test(order))return useCutaway(s,Number(order.at(-1)));
 if(pilot7Busy(s))return false;
 if(s.phase!=='run'||s.quarterWork||freightWork(s))return false;
 if(order==='crossbeam'){
  const q=crossbeamGuide(s);if(!q?.ready)return false;
  s.beamWork={...q.plan,stowing:q.stowing,seconds:q.seconds,elapsed:0};s.b.speed=0;
  signal(s,'beamStart',{stowing:q.stowing,seconds:q.seconds});return true;
 }
 if(order==='handoff'){
  const q=handoffGuide(s);if(!q?.ready)return false;
  s.handoffWork={mode:q.mode,count:q.count,left:q.seconds,...(q.mode==='park'?{buoy:q.buoy}:{end:q.end})};s.b.speed=0;
  signal(s,'handoffWork',{mode:q.mode,seconds:q.seconds});return true;
 }
 if(s.crossbeam)return false;
 if(order==='tailOar'){
  const g=sweepGuide(s);if(!g)return false;if(g.active){sweepOff(s,'hand');return true;}
  s.sweepRun={id:s.cargo.at(-1).id,a:s.b.a,left:5,blade:0};signal(s,'sweepOn');return true;
 }
 if(order==='leadBook'){
  const g=soundingGuide(s);if(!g)return false;
  if(g.mode==='work'){if(g.n)return sealSounding(s);return spoilSounding(s,'hand');}
  if(g.mode!=='offer'||!g.ready)return false;
  s.soundingRun={id:g.id,n:0,hold:0};signal(s,'leadLowered');return true;
 }
 if(s.sweepRun||s.soundingRun)return false;
 if(order==='block'){
  const g=blockGuide(s);if(!g)return false;if(g.on){slipBlock(s,'slipped');return true;}
  s.snatchBlock={x:g.x,y:g.y,id:g.id,length:g.length};signal(s,'blockOn');return true;
 }
 if(s.snatchBlock)return false;
 if(order==='keeper'){const q=keeperStatus(s);if(!q?.ready)return false;
  if(q.closed)delete s.handHooks;else s.handHooks=true;
  s.b.speed=0;signal(s,'keeperSet',{closed:!q.closed});return true;}
 if(order==='tongs'){const q=tongsGuide(s);if(!q?.ready)return false;
  s.tongsWork={id:q.target,fee:q.fee,inset:q.inset,left:q.seconds};s.b.speed=0;signal(s,'tongsStart',{fee:q.fee});return true;}
 if(order==='shunt'){const q=shuntGuide(s);if(!q?.ready)return false;
  s.shuntWork={...q.plan,elapsed:0};s.b.speed=0;signal(s,'shuntStart',{seconds:q.seconds});return true;}
 if(order==='collar'){const q=collarGuide(s);if(!q?.ready)return false;
  const c=s.cargo[0];s.collarJob={id:c.id,x:c.x,y:c.y,aim:q.aim,left:q.seconds,seconds:q.seconds};s.b.speed=0;signal(s,'collarStart',{seconds:q.seconds});return true;}
 if(order==='pawl'){const g=pawlGuide(s);if(!g)return false;s.spring.pawl={seconds:g.seconds,left:g.seconds};signal(s,'pawl');return true;}
 if(order==='cradle'){const q=cradleGuide(s);if(!q?.ready)return false;
  const c=s.cargo[0];s.cradleWork={id:c.id,x:c.x,y:c.y,seconds:q.seconds,elapsed:0};s.b.speed=0;signal(s,'cradleStart',{seconds:q.seconds});return true;}
 if(order==='drumline'){const q=drumGuide(s);if(!q?.ready)return false;
  s.drumWork={left:drumSeconds,out:!q.long,reach:q.reach};s.b.speed=0;signal(s,'drumStart',{out:!q.long});return true;}
 if(order==='quarters'){const q=quarterGuide(s);if(!q?.ready)return false;
  s.quarterWork={seconds:q.seconds,elapsed:0};s.b.speed=0;signal(s,'quarters');return true;}
 if(order==='astern'){const q=sternGuide(s);if(!q)return false;s.sternLeft=q.range;s.b.speed=0;signal(s,'astern');return true;}
 if(order==='warp'&&!s.kedgeLine){const p=kedgeOrder(s);if(!p?.ready)return false;
  s.kedgeLine={x:p.x,y:p.y};s.b.speed=0;signal(s,'kedgeStart');return true;}
 if(order==='bench'&&!s.benchWork){const q=benchOrder(s);if(!q?.ready)return false;
  s.benchWork={donor:q.donor,left:2.5};s.b.speed=0;signal(s,'benchStart');return true;}
 return false;
}
// Keep the recorded freight identity, weight and value. One continuous lift
// from a swept, checked lane, never a second object or a sale at the buoy.
function workFreightGear(s,dt){
 if(s.handWork){
  s.handWork.left=Math.max(0,s.handWork.left-dt);
  if(s.handWork.left<=1e-7){
   const {id}=s.handWork;delete s.handWork;
   return id;
  }
 }
 const t=s.tongsWork;
 if(t){
  const c=s.cargo.find(o=>o.id===t.id);
  if(!c||c.warned||(c.snag||0)>=.02){delete s.tongsWork;signal(s,'tongsCancel');return;}
  t.left=Math.max(0,t.left-dt);
  if(t.left<=1e-7){
   c.r-=t.inset;c.v-=t.fee;c.frameCeiling=s.map.salvage[c.id][2]-t.fee;
   delete s.tongsWork;signal(s,'tongsDone',{fee:t.fee,inset:t.inset});
  }
 }
 const task=s.cradleWork;
 if(task){
  const c=s.cargo[0];
  if(c?.id!==task.id){delete s.cradleWork;return;}
  task.elapsed=Math.min(task.seconds,task.elapsed+dt);
  const p=task.elapsed/task.seconds,q=p*p*(3-2*p);
  c.x=task.x+(s.b.x-task.x)*q;c.y=task.y+(s.b.y-task.y)*q;
  if(p>=1-1e-7){
   c.cradled=true;c.impactReady=false;c.snag=0;c.warned=false;delete c.eyeLeg;
   delete s.cradleWork;signal(s,'cradled',{kind:c.kind});
  }
 }
 const drum=s.drumWork;
 if(drum){
  drum.left=Math.max(0,drum.left-dt);
  if(drum.left<=1e-7){
   delete s.drumWork;
   if(drum.out)s.longLead=drum.reach;else delete s.longLead;
   signal(s,'drumDone',{reach:s.longLead||0});
  }
 }
}
// Export to the canvas: physics and the visible rope use the same rest lengths
// for the new fittings. Existing unfitted drawing continues to use stock art.
function towRest(s,i,c){
 return (i===0?34:27+c.r*.22)*(1-fitValue(s,'hawser')/100)+(i===0?s.longLead||0:0);
}
function workBench(s,dt,input,amount){
 if(!s.benchWork)return;
 if(amount>.025||input.brake||s.b.speed>7){delete s.benchWork;signal(s,'benchCancel');return;}
 s.benchWork.left=Math.max(0,s.benchWork.left-dt);
 if(s.benchWork.left>1e-7)return;
 const id=s.benchWork.donor;delete s.benchWork;
 const q=benchOrder(s);if(!q?.ready||q.donor!==id){signal(s,'benchCancel');return;}
 // The witness quote and the actual transfer use the same plan.
 for(const c of s.cargo){const r=q.repairs.find(v=>v.id===c.id);if(r)c.v+=r.amt;}
 s.cargo=s.cargo.filter(c=>c.id!==id);signal(s,'benchDone',{restored:q.restored,net:q.net});
}
function kedgeMotion(s,dt,ix,iy,brake){
 const line=s.kedgeLine;if(!line)return false;
 if(brake||Math.hypot(ix,iy)>.025){delete s.kedgeLine;signal(s,'kedgeOff');return false;}
 const d=distance(s.b,line),len=Math.min(Math.max(0,d-13),dt*44/(1+.14*s.cargo.length));
 if(d>0){s.b.x+=(line.x-s.b.x)*len/d;s.b.y+=(line.y-s.b.y)*len/d;}
 if(d-len<=13.001){delete s.kedgeLine;signal(s,'kedgeOff');}
 return true;
}
function sampleChafe(s,c,ox,oy,dt){
 const window=fitValue(s,'chafe')/100;if(!window||!s.map.expedition||dt<=0||c.warned||!c.impactReady)return;
 const vx=(c.x-ox)/dt,vy=(c.y-oy)/dt;if(Math.hypot(vx,vy)<8)return;
 const end={x:c.x+vx*window,y:c.y+vy*window};
 for(const [x,y,r] of s.map.rocks){const actual=r+c.r*.77, rr=actual+10*window, dx=x-c.x,dy=y-c.y,len=Math.hypot(dx,dy);
  if(len<=actual+.6||dx*vx+dy*vy<=0)continue;
  const fraction=sweepCircle(c,end,x,y,rr);
  if(fraction<=1&&(!s.chafeNear||fraction*window<s.chafeNear.time)){
   s.chafeNear={id:c.id,x:x-dx*r/len,y:y-dy*r/len,time:fraction*window};
  }
 }
}

function hipPoint(b,c,side){const h=Math.cos(b.a),v=Math.sin(b.a),w=11+c.r*.83+2;
 return{x:b.x-2*h-side*v*w,y:b.y-2*v+side*h*w};}
function insideWater(m,p,r){return p.x>=r+4&&p.x<=m.w-r-4&&p.y>=r+4&&p.y<=m.h-r-4;}
function clearMove(m,from,to,r){return insideWater(m,to,r)&&!m.rocks.some(([x,y,rr])=>sweepCircle(from,to,x,y,rr+r)<=1);}
function hipSide(s,c){const x=c.x-s.b.x,y=c.y-s.b.y,side=(-Math.sin(s.b.a)*x+Math.cos(s.b.a)*y)<0?-1:1;
 for(const sign of [side,-side]){const end=hipPoint(s.b,c,sign);
  if(clearMove(s.map,c,end,c.r*.8))return sign;}return 0;}
function grapnelWater(s,c){
 const b=s.b, m=s.map, pan=m.pan;
 if(!clearMove(m,b,c,c.r*.8)||m.docks.some(d=>sweepCircle(b,c,d.x,d.y,d.r+12)<=1))return false;
 if(!pan)return true;
 const rx=pan.rx+c.r,ry=pan.ry+c.r;
 const p=o=>({x:(o.x-pan.x)/rx,y:(o.y-pan.y)/ry});
 return sweepCircle(p(b),p(c),0,0,1)>1;
}
function grapnelTarget(s){
 if(s.crossbeam)return null;
 if(pilot7Busy(s))return null;
 const range=fitValue(s,'grapnel');
 if(s.handHooks||freightWork(s)||!range||s.phase!=='run'||!s.map.expedition||s.cargo.length||s.hipSide||s.kedgeLine||s.benchWork||s.sternLeft||s.quarterWork||s.b.speed>7)return null;
 const b=s.b;let best=null,bestD=range+1;
 for(const c of s.floats){
  if(c.marked||c.timber||c.eddy||c.staged||c.cutAway||c.cool>0||s.passKinds?.includes(c.kind))continue;
  const d=distance(b,c);
  if(d>range||d>=bestD||d<=c.r+19+fitValue(s,'hook')+.5||Math.abs(deltaAngle(angleTo(c.x-b.x,c.y-b.y),b.a))>Math.PI/9||!grapnelWater(s,c))continue;
  best=c;bestD=d;
 }
 return best;
}
function reelGrapnel(s,dt,input,amount){
 const line=s.grapnelLine, c=s.floats.find(o=>o.id===line.id);
 if(amount>.025||input.brake||s.cargo.length||s.b.speed>7||s.kedgeLine||s.benchWork||!c||c.cutAway||!grapnelWater(s,c)){
  delete s.grapnelLine;signal(s,'grapnelSlack');return;
 }
 if(line.windup>0){line.windup-=dt;return;}
 const d=distance(s.b,c), pull=Math.min(dt*39,Math.max(0,d-(c.r+19+fitValue(s,'hook')-.25)));
 if(d>0&&pull){c.x+=(s.b.x-c.x)*pull/d;c.y+=(s.b.y-c.y)*pull/d;}
 if(distance(s.b,c)<=c.r+19+fitValue(s,'hook')){
  delete s.grapnelLine;signal(s,'grapnelIn');
 }
}
function deckGuide(s){
 if(s.crossbeam)return null;
 if(pilot7Busy(s))return null;
 if(s.phase!=='run'||!s.map.expedition||s.sternLeft||s.snatchBlock||s.sweepRun||s.soundingRun)return null;
 if(freightWork(s))return{id:'freightWorking',label:s.handWork?'Hooking…':s.shuntWork?'Changing tow…':s.tongsWork?'Stripping…':s.cradleWork?'Hoisting…':'Rigging…',ready:false,detail:'The helm is held while the deck crew works.'};
 if(s.handHooks&&hookWorkOpen(s)){
  const c=handTarget(s),seconds=fitValue(s,'keeper');
  if(c){
   const late=s.t+seconds>=s.map.round-1e-6;
   return{id:'handpick',target:c.id,seconds,label:'Hook '+c.kind+' $'+c.v,ready:s.b.speed<=7&&!late,
    detail:late?'Too little tide for a hand hook.':s.b.speed>7?'Stop to take this piece.':'Take only this piece. The hooks stay closed.'};
  }
  if(!s.cargo.length)return{id:'handIdle',label:'Hand hooks',ready:false,detail:'Approach one piece, then stop to hook.'};
 }
 if(s.grapnelLine)return{id:'grapnelWorking',label:'Reeling',ready:false,detail:'Stay still to reel. Steer or brake to let go.'};
 if(!s.cargo.length){
  const c=grapnelTarget(s);
  return c?{id:'grapnel',label:'Grapnel',ready:true,target:c.id,detail:'Reel the '+c.kind+' toward your hook. Steer or brake to let go.'}:null;
 }
 const stopped=s.b.speed<=7;
 if(s.quarterWork)return {id:'working',label:'Shifting…',ready:false,detail:'The line is being walked around the stern.'};
 if(s.hipSide)return {id:'unlash',label:'Unlash',ready:stopped,detail:stopped?'Put this piece back on the towline.':'Stop to unlash your side load.'};
 // At home, Bank is the only docking command. No shelving freight under the dock.
 if(s.map.docks.some(d=>distance(s.b,d)<d.r+12))return null;
 const last=s.cargo.at(-1);if(last.cradled)return null;
 if(s.cargo.length===1){
  const rank=fitValue(s,'hip'),weight=last.kind==='motor'?3:['drum','bell'].includes(last.kind)?2:1;
  if(rank<weight||last.marked||last.timber)return null;
  const side=stopped&&!last.warned&&(last.snag||0)<.02&&hipSide(s,last);
  return{id:'lash',label:'Lash',ready:!!side,side:side||0,detail:!stopped?'Stop to lash one load alongside.':!side?'Move the tug and freight clear of the bank.':'Lash alongside. The load becomes part of your beam.'};
 }
 const n=fitValue(s,'laybuoy');if(!n)return null;
 const slots=s.floats.filter(c=>c.staged).length;
 const shore=s.map.docks.some(d=>distance(last,d)<d.r+8);
 const ready=stopped&&slots<n&&!shore&&!last.warned&&(last.snag||0)<.02&&insideWater(s.map,last,last.r)&&!colliding(s.map,last,last.r*.80);
 return{id:'stage',label:'Stage tail',ready:!!ready,detail:slots>=n?'Recover a staged piece to free a buoy.':!stopped?'Stop outside the quay to stage the last piece.':shore?'Move the tail clear of the quay before staging.':!ready?'Pull the tail clear of the bank before staging.':'Leave only the last piece here. It is unpaid until it returns to the quay.'};
}
function workDeck(s){
 const a=deckGuide(s);if(!a||!a.ready)return false;
 if(a.id==='handpick'){
  s.handWork={id:a.target,left:a.seconds,seconds:a.seconds};s.b.speed=0;signal(s,'handStart',{seconds:a.seconds});return true;
 }
 if(a.id==='grapnel'){
  s.grapnelLine={id:a.target,windup:.32};s.b.speed=0;signal(s,'grapnelOut');return true;
 }
 const c=s.cargo.at(-1);
 if(a.id==='unlash'){
  delete s.hipSide;delete s.hipContact;c.impactReady=false;signal(s,'unlash');return true;
 }
 if(a.id==='lash'){
  s.hipSide=a.side;Object.assign(c,hipPoint(s.b,c,a.side),{a:s.b.a,impactReady:false});
  signal(s,'lash',{side:a.side});return true;
 }
 s.cargo.pop();c.staged=true;c.clearedBuoy=distance(s.b,c)>65;c.cool=.5;
 c.snag=0;c.warned=false;c.impactReady=false;delete c.eyeLeg;s.floats.push(c);
 signal(s,'stage',{kind:c.kind,amount:c.v});return true;
}
// Personal marks preserve the route actually taken. Don't invent a route home
// by joining the marks across islands; every pin is a real sampled boat position.
function noteOutbound(s){
 const cap=fitValue(s,'leads');if(!cap||!s.map.expedition)return;
 const d=distance(s.b,s.map.docks[0]),last=s.leadAnchor||s.map.spawn;
 if(d<(s.leadReach||0)+16||distance(last,s.b)<100)return;
 const pin={x:s.b.x,y:s.b.y,n:(s.leadNumber||0)+1};
 s.leadNumber=pin.n;s.leadAnchor=pin;s.leadReach=d;
 (s.outboundPins||=[]).push(pin);if(s.outboundPins.length>cap)s.outboundPins.shift();
}
function boomReading(s){
 const horizon=fitValue(s,'almanac');
 if(!horizon||s.phase!=='run'||!s.map.eddies||s.b.speed>8)return [];
 return s.floats.filter(o=>o.eddy&&distance(s.b,o)<=430).map(o=>{
  const arc=[];for(let n=0;n<=horizon*3;n++){const k={eddy:o.eddy};driftLog(k,s.t+n/3);arc.push({x:k.x,y:k.y});}
  return {id:o.id,horizon,arc};
 });
}
function noteBoomFix(s){
 // These are sightings, not tracking beacons. Once under way no new point
 // is written, and a landing or a missed appointment erases the mark.
 if(!s.map.eddies)return;
 if(s.b.speed<=8&&(!s.boomFix||s.t-s.boomFix.at>=.24)){
  const live=boomReading(s);
  if(live.length){
   const marks=[];
   for(const f of live)for(let sec=2;sec<=f.horizon;sec+=2){
    const p=f.arc[sec*3];marks.push({id:f.id,x:p.x,y:p.y,due:s.t+sec,horizon:sec});
   }
   s.boomFix={at:s.t,marks};
   if(!s.fixLearned){s.fixLearned=true;signal(s,'boomFix');}
  }
 }
 if(s.boomFix&&!s.boomFix.marks.some(o=>o.due>s.t&&s.floats.some(c=>c.eddy&&c.id===o.id)))delete s.boomFix;
}
function plottedIntercepts(s){
 if(s.phase!=='run'||!s.boomFix||s.b.speed<=8)return [];
 return s.boomFix.marks.filter(o=>o.due>s.t&&s.floats.some(c=>c.eddy&&c.id===o.id))
  .map(o=>({id:o.id,x:o.x,y:o.y,horizon:o.horizon,left:Math.max(1,Math.ceil(o.due-s.t))}));
}
const fitValue=(s,id)=>s.skillEffects?.[id]??0;
function outfit(progress,id){
 if(!isKit(id)||progress.equipped===id)return false;
 if(id!=='stock'&&!progress.owned.includes(id)){
  if(progress.purse<KIT[id].price)return false;
  progress.purse-=KIT[id].price;
  progress.owned.push(id);
 }
 progress.equipped=id;
 return true;
}
// Cash goes into the purse on the dock tap, not when the shift ends. posted
// is a per-voyage watermark: duplicate event dispatch never credits the lot twice.
function creditDeposit(p,s){
 if(!s.map.expedition||!canSailPort(p,s.map.id)||!Number.isSafeInteger(s.deposited)||s.deposited<=s.posted)return 0;
 const delta=s.deposited-s.posted;
 p.purse=Math.min(Number.MAX_SAFE_INTEGER,p.purse+delta);
 p.surveyBest||={cable:0,lantern:0};p.surveyBest[s.map.id]=Math.max(p.surveyBest[s.map.id]||0,s.deposited);
 s.posted=s.deposited;if(s.paidLot)noteDelivery(p,s,s.paidLot);return delta;
}
function creditBank(progress,s){
 if(s.map.expedition||s.phase!=='over'||s.reason!=='bank'||s.credited||s.score<=0||!canSailPort(progress,s.map.id))return 0;
 s.credited=true;
 progress.purse=Math.min(Number.MAX_SAFE_INTEGER,progress.purse+s.score);
 const key=s.map.id==='cutwater'?'reachBest':'best';
 if(isSlingId(s.map.id))awardSling(s,progress);else progress[key]=Math.max(progress[key],s.score);
 if(s.map.id==='cutwater'&&s.berth?.id==='rail'&&s.cashCount>=4&&s.hull===3&&s.dropped===0){
  // Round up to a tenth so a receipt never claims a faster time than the run.
  s.railTime=Math.max(1,Math.ceil(s.t*10-1e-9));
  s.railRecord=!progress.railBest||s.railTime<progress.railBest;
  if(s.railRecord)progress.railBest=s.railTime;
 }
 if(s.map.id==='gale'&&s.hull===3&&s.dropped===0){
  const jobs=[s.pairBonus>0,s.cargo.length>=4&&s.cargo.some(c=>c.id===4)&&s.cargo.some(c=>c.id===9)];
  const stamp=JOBS.find((id,i)=>jobs[i]&&!progress.contracts.includes(id));
  if(stamp){progress.contracts.push(stamp);progress.contracts.sort();s.stamp=stamp;}
 }
 noteDelivery(progress,s,deliveryLot(s));return s.score;
}
function driftLog(o,time){
 const e=o.eddy, t=e.phase+time*TAU/e.period*e.sign;
 o.x=e.x+e.rx*Math.cos(t);o.y=e.y+e.ry*Math.sin(t);
 o.a=Math.atan2(e.sign*e.ry*Math.cos(t),-e.sign*e.rx*Math.sin(t));
}
function newRun(kit='stock',port='gale'){
  const map=Object.hasOwn(MAPS,port)?MAPS[port]:MAPS.gale;
  return setupSling({map,phase:'ready',t:0,b:{...map.spawn,speed:0},cargo:[],
    floats:map.salvage.map(([x,y,v,kind],id)=>({x,y,v,kind,id,r:CARGO[kind],cool:0})),hull:3,cool:0,score:0,bonus:0,pairBonus:0,fuelBonus:0,
    events:[],dropped:0,reason:'',wreckSource:'',cashCount:0,kit:isKit(kit)?kit:'stock',credited:false,berth:null,stamp:'',
    railTime:0,railRecord:false,...(map.expedition?{deposited:0,delivered:0,trips:0,posted:0,forfeit:0}:{})});
}
function start(s){ if(s.phase==='ready')s.phase='run';return s; }
function signal(s,type,detail={}){s.events.push({type,...detail});}
const towLimit=s=>s.hipSide?1:(s.map.expedition?8:5)+fitValue(s,'rack');
const manifestKinds=['crate','sack','drum','bell','motor'];
function manifest(s){
 const rate=fitValue(s,'manifest');
 if(!rate||!s.map.expedition||s.manifestPaid||s.hull!==3)return null;
 const aboard=new Set(s.cargo.map(c=>c.kind)), count=manifestKinds.filter(k=>aboard.has(k)).length;
 return {count,bonus:count===manifestKinds.length?rate:0};
}
function payout(s,includeManifest=true){
 const amount=s.cargo.reduce((t,c)=>t+c.v,receiptTotal(s));
 const bonus=s.cargo.length>=3?10*(s.cargo.length-2):0;
 const pairBonus=s.cargo.filter(c=>c.kind==='bell').length===2?BELL_PAIR:0;
 const rate=s.map.expedition&&s.hull===3?fitValue(s,'bond'):0;
 const surveyBonus=rate?Math.floor(s.cargo.reduce((v,c)=>v+(c.v>=100?c.v:0),0)*rate/100):0;
 const manifestBonus=includeManifest?(manifest(s)?.bonus||0):0;
 return {amount,bonus,pairBonus,...(surveyBonus?{surveyBonus}:{}),...(manifestBonus?{manifestBonus}:{}),total:amount+bonus+pairBonus+surveyBonus+manifestBonus};
}
// A berth order is quoted on the current tow, not granted on hook or on arrival.
function quoteAt(s,berth){
 const p=payout(s);
 const pilotFare=s.packetWatch?.aboard&&!s.packetWatch.done&&s.hull===s.packetWatch.hull&&berth===s.map.docks[0]&&distance(s.b,berth)<berth.r&&s.cargo.length?packetFee:0;
 const fuelBonus=s.map.id==='cutwater'&&berth?.id==='ferry'&&s.cargo.some(c=>c.kind==='drum')?FERRY_FUEL:0;
 let berthBonus=0,backhaulBonus=0;
 if(s.map.expedition&&berth&&distance(s.b,berth)<berth.r){
  if(s.cargo.length>=3&&s.hull===3&&s.b.speed<=12)berthBonus=fitValue(s,'berth');
  if(!s.backhaulPaid&&s.lastKinds?.length>=2){
   const different=new Set(s.cargo.map(c=>c.kind).filter(k=>!s.lastKinds.includes(k)));
   if(different.size>=2)backhaulBonus=fitValue(s,'backhaul');
  }
 }
 const warrantBonus=warrantQuote(s,berth),slip=s.soundingReceipt;
 const soundingBonus=slip&&!s.soundingFiled&&s.map.expedition&&berth&&distance(s.b,berth)<berth.r&&s.cargo.some(c=>c.id===slip.id)?slip.fee:0;
 return {...p,fuelBonus,...(pilotFare?{pilotFare}:{}),...(soundingBonus?{soundingBonus}:{}),...(warrantBonus?{warrantBonus}:{}),...(berthBonus?{berthBonus}:{}),...(backhaulBonus?{backhaulBonus}:{}),total:p.total+fuelBonus+berthBonus+backhaulBonus+warrantBonus+soundingBonus+pilotFare};
}
function bankBerth(s){return s.phase==='run'&&!s.stropOn&&(s.cargo.length>0||s.tickets?.length)?s.map.docks.find(d=>distance(s.b,d)<d.r)||null:null;}
function canBank(s){return bankBerth(s)!==null;}
function targetBerth(s){
 const {b,map}=s;
 return bankBerth(s)||map.docks.reduce((best,d)=>{
  // Do not send a long tow across the breakwater just because the quay
  // appears closer on the other side. Compare approaches to chart openings.
  const sameSide=!map.crossings.length||(b.y>=map.divide)===(d.y>=map.divide);
  const cost=sameSide?distance(b,d):Math.min(...map.crossings.map(c=>distance(b,c)+distance(c,d)+c.loadPenalty*s.cargo.length));
  return cost<best.cost?{dock:d,cost}:best;
 },{dock:map.docks[0],cost:Infinity}).dock;
}
// Bearing refers to the chart, not the bow. Do not reveal a path around rocks.
function dockCall(s){
 const target=targetBerth(s);
 if(s.map.sling&&s.phase!=='over'&&!s.cargo.length&&!s.tickets.length)return {label:'Bank tow',detail:castGuide(s).detail,ready:false,target};
 if(s.phase!=='run'||(!s.cargo.length&&!s.tickets?.length))return {label:'Bank tow',detail:s.map.expedition?'Collect salvage. Only '+s.map.docks[0].name+' pays for it.':s.map.id==='gale'?'Collect salvage, then bring the tug to West Dock.':'Collect salvage, then bank at Ferry Slip or Rail Quay.',ready:false,target};
 const {total,fuelBonus,manifestBonus,berthBonus,backhaulBonus,warrantBonus,soundingBonus,pilotFare}=quoteAt(s,target),mix=manifest(s);
 const mixNote=manifestBonus?' Mixed Manifest +$'+manifestBonus+'.':mix?' Mixed Manifest: '+mix.count+'/5 cargo types.':'';
 if(canBank(s)&&s.map.expedition)return {label:'Unload $'+total,detail:'Unload $'+total+' at '+target.name+'. The clock keeps running.'+(berthBonus?' Soft berth +$'+berthBonus+'.':'')+(backhaulBonus?' Backhaul +$'+backhaulBonus+'.':'')+(warrantBonus?' Warrant +$'+warrantBonus+'.':'')+(pilotFare?' Pilot fare +$'+pilotFare+'.':'')+(soundingBonus?' Survey slip +$'+soundingBonus+'.':'')+mixNote,ready:true,target};
 if(canBank(s))return {label:'Bank $'+total,detail:fuelBonus?'At Ferry Slip. Bank $'+total+' including $'+fuelBonus+' for fuel.':'At '+target.name+'. Cash out $'+total+' now or sail for more.',ready:true,target};
 const sector=(Math.round(Math.atan2(target.y-s.b.y,target.x-s.b.x)/(Math.PI/4))+8)%8;
 const bearing=['east','southeast','south','southwest','west','northwest','north','northeast'][sector];
 return {label:(s.map.id==='gale'?'Dock':target.name)+' '+['→','↘','↓','↙','←','↖','↑','↗'][sector],detail:target.name+' is '+bearing+'. Enter its dashed circle to bank $'+total+'.'+mixNote,ready:false,target};
}
function finish(s,reason){
 if(s.phase!=='run')return false;
 if(reason==='bank'&&(s.beamWork||s.handoffWork||s.stropOn||s.forkWork))return false;
 if(reason==='bank'){
  const berth=bankBerth(s);
  if(!berth)return false;
  s.berth=berth;
  const p=quoteAt(s,berth);
  if(s.map.expedition){
   if(s.lugUp)dropLug(s,'quay');
   if(s.stropArmed!==undefined||s.stropOn)endStrop(s,'quay');
   if(s.stropSpent)delete s.stropSpent;
   const warrantNote=s.warrant&&fileWarrant(s);
   if(s.packetWatch?.aboard){s.packetWatch.done=true;delete s.packetWatch.aboard;}
   if(s.packetOrder)endPacketOrder(s,'quay');if(s.turnRun)endSpringTurn(s,'quay');
   if(p.soundingBonus)s.soundingFiled=true;
   if(s.soundingRun)delete s.soundingRun;if(s.soundingReceipt)delete s.soundingReceipt;
   if(s.sweepRun)delete s.sweepRun;
   if(s.blockHaul)delete s.blockHaul;
   if(s.snatchBlock)delete s.snatchBlock;
   if(s.passKinds)delete s.passKinds;
   if(s.handHooks)delete s.handHooks;
   if(s.longLead)delete s.longLead;
   if(fitValue(s,'backhaul'))s.lastKinds=[...new Set(s.cargo.map(c=>c.kind))];
   if(p.backhaulBonus)s.backhaulPaid=true;
   if(s.hipSide){delete s.hipSide;delete s.hipContact;}
   if(s.crossbeam)delete s.crossbeam;
   if(s.pushFork)delete s.pushFork;if(s.forkContact)delete s.forkContact;
   if(s.outboundPins){delete s.outboundPins;delete s.leadReach;delete s.leadAnchor;delete s.leadNumber;}
   s.paidLot=deliveryLot(s);const count=s.cargo.length;s.deposited+=p.total;s.trips++;s.delivered+=count;s.cargo=[];
   if(p.manifestBonus)s.manifestPaid=true;
   signal(s,'deposit',{amount:p.total,count,bonus:p.surveyBonus||0,...(p.pilotFare?{pilotFare:p.pilotFare}:{}),...(p.soundingBonus?{soundingBonus:p.soundingBonus}:{}),...(p.manifestBonus?{manifestBonus:p.manifestBonus}:{}),...(p.berthBonus?{berthBonus:p.berthBonus}:{}),...(p.backhaulBonus?{backhaulBonus:p.backhaulBonus}:{}),...(p.warrantBonus?{warrantBonus:p.warrantBonus}:{}),...(warrantNote?{warrantNote}:{})});return true;
  }
  s.fuelBonus=p.fuelBonus;if(p.surveyBonus)s.surveyBonus=p.surveyBonus;s.score=p.total;s.bonus=p.bonus;s.pairBonus=p.pairBonus;s.cashCount=s.cargo.length+(s.tickets?.length||0);
 }
 if(s.map.expedition){s.forfeit=payout(s,false).total;s.cargo=[];s.score=s.deposited;if(s.hipSide){delete s.hipSide;delete s.hipContact;}}
 if(s.cradleWork)delete s.cradleWork;if(s.drumWork)delete s.drumWork;if(s.longLead)delete s.longLead;if(s.snatchBlock)delete s.snatchBlock;
 if(s.blockHaul)delete s.blockHaul;
 if(s.soundingRun)delete s.soundingRun;if(s.soundingReceipt)delete s.soundingReceipt;if(s.sweepRun)delete s.sweepRun;
 if(s.handWork)delete s.handWork;if(s.handHooks)delete s.handHooks;if(s.tongsWork)delete s.tongsWork;
 if(s.lugUp)delete s.lugUp;if(s.stropArmed!==undefined)delete s.stropArmed;if(s.stropOn)delete s.stropOn;if(s.stropSpent)delete s.stropSpent;
 if(s.ferryRun)delete s.ferryRun;if(s.ferryWash)delete s.ferryWash;if(s.guyFast)delete s.guyFast;for(const f of s.flights||[])if(f.check)delete f.check;
 if(s.turnRun)delete s.turnRun;if(s.turnCleat)delete s.turnCleat;if(s.packetOrder)delete s.packetOrder;if(s.packetWatch)delete s.packetWatch;
 if(s.shuntWork)delete s.shuntWork;if(s.collarJob)delete s.collarJob;
 if(s.beamWork)delete s.beamWork;if(s.crossbeam)delete s.crossbeam;
 if(s.handoffWork)delete s.handoffWork;if(s.mooredTow)delete s.mooredTow;
 if(s.forkWork)delete s.forkWork;if(s.pushFork)delete s.pushFork;if(s.forkContact)delete s.forkContact;
 s.phase='over';s.reason=reason; signal(s,'result',{reason});return true;
}
function rack(s){
 const tail=s.cargo.at(-1),last=tail?.cradled?null:tail,b=s.b;
 return last?{x:last.x,y:last.y}:{x:b.x-Math.cos(b.a)*17,y:b.y-Math.sin(b.a)*17};
}
function colliding(map,p,r){return map.rocks.find(([x,y,rr])=>Math.hypot(p.x-x,p.y-y)<rr+r);}
function bump(s,source){
 if(s.cool>0)return;
 let damage=0;
 if(s.map.expedition){for(const c of s.cargo){const old=c.v;c.v=Math.max(1,old-Math.max(1,Math.round(old*(10-fitValue(s,'fender'))/100)));damage+=old-c.v;}}
 const pilotLost=!!s.packetWatch?.aboard;if(pilotLost){s.packetWatch.done=true;delete s.packetWatch.aboard;}
 s.hull--;s.cool=1.15;signal(s,'bump',{source,damage});if(pilotLost)signal(s,'pilotUnpaid');
 if(s.hull===0){s.wreckSource=source;finish(s,'wreck');}
}
function bumpTow(s,oldX,oldY,dt,warping=false){
 const b=s.b, vx=b.x-oldX,vy=b.y-oldY;
 const speed=warping?6:TOW_IMPACT_SPEED;
 if(dt<=0||Math.hypot(vx,vy)<speed*dt)return;
 for(const c of s.cargo){
   if(!c.impactReady||c.cradled)continue;
   const x=c.x-oldX,y=c.y-oldY,len=Math.hypot(x,y);
   const reach=TUG_RADIUS+c.r*.85;
   // Require a fresh, closing impact by the tug, not idle overlap or the rope
   // shifting the crate later in the step.
   if(len<reach||distance(b,c)>reach||(vx*x+vy*y)<speed*dt*len)continue;
   b.x=oldX;b.y=oldY;b.speed=Math.min(b.speed,19);
   bump(s,'tow');
   return true;
 }
}
// A drying pan resists the whole line. The last crate must clear the mud too.
function sitsOnPan(p,o){return ((o.x-p.x)/p.rx)**2+((o.y-p.y)/p.ry)**2<=1;}
function panSounding(s){
 const p=s.map.pan;if(!p)return null;
 const tick=(Math.max(0,s.t)*1000+1e-4)%(p.period*1000),high=tick<p.high*1000;
 const over=o=>sitsOnPan(p,o);
 const inPan=over(s.b)||s.cargo.some(over);
 // A light-freight allowance is all-or-nothing: one dense item defeats it.
 const allowance=fitValue(s,'pansling');
 const lightAllowance=allowance&&s.cargo.every(c=>c.kind==='crate'||c.kind==='sack')?allowance:0;
 const held=!high&&inPan&&s.cargo.length>=p.minLoad+lightAllowance;
 return {high,inPan,held,seconds:Math.ceil(((high?p.high:p.period)*1000-tick)/1000)};
}
// A patch is work done at the quay, not an extra hit in open water. It never
// restores a clean hull or a dented freight bill, and opening a shift gives no credit.
function patchDuration(s){
 const duration=fitValue(s,'patch');
 return duration&&s.phase==='run'&&s.map.expedition&&s.hull===1&&s.trips>0&&!s.cargo.length
  &&!s.patchUsed&&s.map.docks.some(d=>distance(s.b,d)<d.r)?duration:0;
}
function patchGuide(s){
 const duration=patchDuration(s);
 if(!duration)return null;
 const held=s.patchHold||0,left=duration-held;
 return {duration,left:Math.ceil(left-1e-8),working:held>0,late:s.map.round-s.t<=left+1e-6};
}
function tickPatch(s,dt,input,amount){
 const duration=patchDuration(s),held=s.patchHold||0;
 // The dock clock never stops. Releasing Brake, steering, or drifting out of
 // the berth puts the tarring iron down, so a repair cannot be banked in pieces.
 if(duration&&input.brake&&amount<=.025&&s.b.speed<=4&&s.map.round-s.t+dt>duration-held+1e-6){
  if(held+dt+1e-8>=duration){s.hull=2;s.patchUsed=true;delete s.patchHold;signal(s,'patch');}
  else if(dt>0)s.patchHold=held+dt;
 }else if(held)delete s.patchHold;
}
function step(s,dt,input={}){
 if(s.phase!=='run')return s;
 dt=clamp(dt,0,.05);
 s.t+=dt;s.cool=Math.max(0,s.cool-dt);
 const tide=s.map.round||ROUND;
 if(s.t>=tide-1e-6){s.t=tide;finish(s,'time');return s;}
 const b=s.b, n=s.cargo.length, kit=KIT[s.kit], map=s.map, {w:W,h:H}=map;
 const oldX=b.x,oldY=b.y,oldA=b.a;
 if(s.lugUp&&input.brake)dropLug(s,'brake');
 let stropHeld=false;
 if(s.stropOn){stropHeld=walkStrop(s,dt,input);if(stropHeld)input={};}
 if(s.guyFast||s.flights?.some(f=>f.check))input={...input,x:0,y:0};
 if(s.turnCleat&&distance(s.b,s.turnCleat)>110)delete s.turnCleat;
 if(s.turnRun&&input.brake)endSpringTurn(s,'brake');
 if(s.quarterWork||freightWork(s)||s.turnRun)input={};
 if(s.sweepRun){
  const t=s.sweepRun;const blocked=s.cargo.at(-1)?.id!==t.id||s.cargo.some(c=>c.warned);
  if(input.brake||blocked||t.left<=1e-7)sweepOff(s,input.brake?'brake':blocked?'tow':'watch');
  else{const blade=clamp(+input.x||0,-1,1);t.blade+=clamp(blade-t.blade,-3.5*dt,3.5*dt);t.left-=dt;
   input={x:.45*Math.cos(t.a),y:.45*Math.sin(t.a),bank:input.bank};}
 }
 const ix=+input.x||0, iy=+input.y||0, amount=clamp(Math.hypot(ix,iy),0,1);
 if(s.sternLeft&&(amount>.025||input.brake)){delete s.sternLeft;b.speed=0;}
 const backing=!!s.sternLeft;
 if(amount>.025){
   const slowTurn=1+kit.slowTurn*Math.max(0,1-b.speed/45);
   const sweep=n&&input.brake?1+fitValue(s,'helm')/100:1;
   const a=angleTo(ix,iy), turn=(3.95*slowTurn*sweep/(1+n*kit.turnDrag))*dt;
   b.a+=clamp(deltaAngle(a,b.a),-turn,turn); b.a=deltaAngle(b.a,0);
 }
 const towDrag=kit.speedDrag*(n>=2?1-fitValue(s,'clutch')/100:1);
 const home=map.docks[0],boost=n&&fitValue(s,'pilot')&&Math.abs(deltaAngle(b.a,angleTo(home.x-b.x,home.y-b.y)))<=Math.PI/4?1+fitValue(s,'pilot')/100:1;
 const floor=(map.pan && panSounding(s).held) ? .30 : 1;
 const commanded=input.brake?0:(amount>0.025? (124*kit.speed*boost*floor/(1+n*towDrag))*(.10+.90*amount) : 0);
 const sail=s.lugUp?lugPolar(s):null;
 const goal=sail?fitValue(s,'lugrig')*sail.fill*floor/(1+n*kit.speedDrag):s.soundingRun?Math.min(52,commanded):s.packetOrder?(input.brake?0:amount>.025?Math.min(packetPace+17,commanded):packetPace):s.pushFork?Math.min(48,commanded):commanded;
 const accel=sail?Math.max(42,74/(1+n*.12)):input.brake?390*(1+fitValue(s,'brake')/100):amount>0?244*(n?1:1+fitValue(s,'screw')/100)/(1+n*.10):112;
 const breast=!!s.turnRun,wire=!!s.ferryRun;
 if(wire){moveFerry(s,dt,input,floor);if(s.phase!=='run')return s;}else if(breast){roundSpring(s,dt,floor);if(s.phase!=='run')return s;}else if(backing){
   const distance=Math.min(s.sternLeft,dt*30*floor/(1+n*.16));
   const dx=Math.cos(b.a)*distance,dy=Math.sin(b.a)*distance;
   b.x=clamp(b.x-dx,19,W-19);b.y=clamp(b.y-dy,19,H-19);
   s.sternLeft-=distance;b.speed=dt?distance/dt:0;
   if(s.sternLeft<=1e-7||Math.hypot(b.x-oldX,b.y-oldY)+1e-4<distance){delete s.sternLeft;b.speed=0;}
 }else{
   b.speed+=clamp(goal-b.speed,-accel*dt,accel*dt);
   b.x=clamp(b.x+(Math.cos(b.a)*b.speed+(sail?sail.drift*Math.cos(sail.down):0))*dt,19,W-19);
   b.y=clamp(b.y+(Math.sin(b.a)*b.speed+(sail?sail.drift*Math.sin(sail.down):0))*dt,19,H-19);
 }
 const washing=!!s.ferryWash;
 if(washing){coastFerry(s,dt,!!input.brake);if(s.phase!=='run')return s;}
 const warping=kedgeMotion(s,dt,ix,iy,input.brake);
 const hit=colliding(map,b,TUG_RADIUS);
 if(hit){
   if(s.lugUp)dropLug(s,'ground');
   if(warping)delete s.kedgeLine;
   if(backing){delete s.sternLeft;b.speed=0;}
   const [x,y,r]=hit, len=Math.hypot(b.x-x,b.y-y)||1;
   const nx=(b.x-x)/len,ny=(b.y-y)/len;
   b.x=clamp(x+nx*(r+11.7),19,W-19);b.y=clamp(y+ny*(r+11.7),19,H-19);
   if(colliding(map,b,10)){b.x=oldX;b.y=oldY;}
   b.speed=Math.min(b.speed,24);
   bump(s,'rock');if(s.sweepRun)sweepOff(s,'bank');
 }else if(!s.hipSide&&!s.pushFork){const hitTow=bumpTow(s,oldX,oldY,dt,warping||backing||breast||wire||washing);if(s.lugUp&&hitTow)dropLug(s,'tow');if(washing&&hitTow)delete s.ferryWash;if(wire&&hitTow)slipFerry(s,'tow');if(breast&&hitTow)endSpringTurn(s,'tow');if(warping&&hitTow)delete s.kedgeLine;if(backing&&hitTow){delete s.sternLeft;b.speed=0;}}
 // Alongside really is additional beam. A sweep catches the outside of a turn
 // even if the tug's centre is clear. Revert rotation AND translation on contact.
 if(s.hipSide&&s.phase==='run'&&s.cargo.length===1){
  const c=s.cargo[0],q=s.quarterWork;
  if(q)q.elapsed=Math.min(q.seconds,q.elapsed+dt);
  const end=q?quarterPoint(s,c,q.elapsed/q.seconds):hipPoint(b,c,s.hipSide);
  if(!clearMove(map,c,end,c.r*.8)){
   b.x=oldX;b.y=oldY;b.a=oldA;b.speed=Math.min(b.speed,15);
   const moving=Math.hypot(c.x-end.x,c.y-end.y)>.001;
   // Holding the helm against the same immovable bank is a single scrape,
   // not three consecutive impacts from a tug that has stopped moving.
   if(warping)delete s.kedgeLine;
   if(backing){delete s.sternLeft;b.speed=0;}
   if(moving&&!s.hipContact){s.hipContact=true;bump(s,'hip');}
  }else{
   if(s.hipContact&&insideWater(map,end,c.r*.8+2)&&!colliding(map,end,c.r*.8+2))delete s.hipContact;
   const ox=c.x,oy=c.y;Object.assign(c,end,{a:b.a});
   if(q&&q.elapsed>=q.seconds-1e-7){s.hipSide=-s.hipSide;delete s.quarterWork;signal(s,'quartered',{side:s.hipSide});}
   if(map.id==='needle'&&map.salvage[c.id]?.[0]>1050)threadEye(c,ox,oy);}
 }
 if(s.phase!=='run')return s;
 if(s.grapnelLine)reelGrapnel(s,dt,input,amount);
 const lifting=s.cradleWork?.id,swapping=!!s.shuntWork||!!s.collarJob||!!s.beamWork||!!s.handoffWork||!!s.crossbeam||!!s.forkWork||!!s.pushFork;
 if(s.forkWork)movePushFork(s,dt);else if(s.pushFork)sailPushFork(s,oldX,oldY,oldA);
 if(s.phase!=='run')return s;
 if(s.mooredTow&&!s.mooredTow.cleared&&s.mooredTow.pieces.every(c=>distance(c,s.b)>68))s.mooredTow.cleared=true;
 if(s.beamWork)workCrossbeam(s,dt);else if(s.crossbeam)sailCrossbeam(s,dt,input);
 if(s.handoffWork)advanceHandoff(s,dt);
 if(s.shuntWork)moveShunt(s,dt);
 const stripping=!!s.tongsWork,hand=freightWork(s)?workFreightGear(s,dt):undefined;
 let hooked=false;
 if(s.chafeNear)delete s.chafeNear;
 let prev={x:b.x-Math.cos(b.a)*15,y:b.y-Math.sin(b.a)*15},ropeIndex=0;
 for(let i=0;!swapping&&!s.hipSide&&i<s.cargo.length;i++){
   const c=s.cargo[i], ox=c.x,oy=c.y;
   if(c.cradled){c.x=b.x;c.y=b.y;c.a=b.a;continue;}
   if(c.id===lifting)continue;
   if(stropHeld&&s.cargo.length===1)continue;
   let lineRest=null;
   if(i===0&&s.snatchBlock){
    const pin=s.snatchBlock,free=pin.length-distance(prev,pin);
    if(c.id!==pin.id||!clearMove(map,prev,pin,2)||free < -24)slipBlock(s,'released');
    else if(distance(c,pin)<=8)slipBlock(s,'through');
    else{prev=pin;lineRest=Math.max(0,free);}
   }
   let dx=prev.x-c.x,dy=prev.y-c.y,len=Math.hypot(dx,dy);
   const normalRest=towRest(s,ropeIndex++,c);
   if(i===0&&lineRest===null&&s.blockHaul?.id===c.id){
    const roll=s.blockHaul;roll.length=Math.max(normalRest,Math.min(roll.length,len)-dt*32);
    lineRest=roll.length;if(roll.length<=normalRest+1e-7)delete s.blockHaul;
   }
   const rest=lineRest??normalRest;
   if(len>rest&&len>0){const f=(len-rest)/len*Math.min(1,dt*13);c.x+=dx*f;c.y+=dy*f;}
   if(s.sweepRun&&s.sweepRun.id===c.id)steerSweepTail(s,c,prev,dt);
   c.a=deltaAngle(angleTo(dx,dy),0);
   const swept=s.sweepRun&&s.sweepRun.id===c.id&&!clearMove(map,{x:ox,y:oy},c,c.r*.77);
   const wall=colliding(map,c,c.r*.77)||swept;
   if(wall){
     // Don't reward idling at a wall, braking away from it, or barreling in.
     // With deliberate input back toward this snag, the skipper is feeding
     // the line rather than dragging the crate harder against the rock.
     const slack=fitValue(s,'slack'), backX=c.x-b.x, backY=c.y-b.y;
     const ease=slack&&c.snag>.14&&input.brake&&b.speed<=26&&amount>.18
       &&ix*backX+iy*backY>=.76*Math.hypot(ix,iy)*Math.hypot(backX,backY);
     c.snag=(c.snag||0)+dt*(ease?1-slack/100:1);
     if(c.snag>.14&&!c.warned){c.warned=true;signal(s,'snag');}
     if(c.warned&&s.stropArmed===c.id&&tensionStrop(s,c,wall,ox,oy)){prev=c;continue;}
     if(c.snag>.56+fitValue(s,'snub')/100){
       const wasPair=payout(s).pairBonus>0;
       for(const loose of s.cargo.splice(i)){
         loose.cool=2.35-fitValue(s,'recovery')/100; loose.x=clamp(loose.x,24,W-24);loose.y=clamp(loose.y,24,H-24);delete loose.snag;delete loose.warned;
         const rock=colliding(map,loose,loose.r);
         if(rock){ const a=angleTo(loose.x-rock[0],loose.y-rock[1]);loose.x=clamp(rock[0]+Math.cos(a)*(rock[2]+loose.r+7),20,W-20);loose.y=clamp(rock[1]+Math.sin(a)*(rock[2]+loose.r+7),20,H-20);}
         s.floats.push(loose);s.dropped++;
       }
       signal(s,'lost',{pairSplit:wasPair&&!payout(s).pairBonus});break;
     }
     c.x=ox;c.y=oy;
   }else{
     c.snag=Math.max(0,(c.snag||0)-dt*1.5);
     if(c.snag<.02)c.warned=false;
   }
   // Newly hooked salvage can still be in front of the bow. Arm impacts only
   // after it has actually cleared the hull and settled behind the tug.
   const bx=c.x-b.x,by=c.y-b.y,d=Math.hypot(bx,by);
   if(d>TUG_RADIUS+c.r+6&&bx*Math.cos(b.a)+by*Math.sin(b.a)<-.2*d)c.impactReady=true;
   if(map.id==='needle'&&map.salvage[c.id]?.[0]>1050)threadEye(c,ox,oy);
   if(s.skillEffects?.chafe)sampleChafe(s,c,ox,oy,dt);
   prev=c;
 }
 for(let i=s.floats.length-1;i>=0;i--){
   const c=s.floats[i];if(c.eddy)driftLog(c,s.t);c.cool=Math.max(0,c.cool-dt);
   if(c.cutAway){if(distance(b,c)>73)delete c.cutAway;else continue;}
   if(c.staged&&!c.clearedBuoy){if(distance(b,c)>65)c.clearedBuoy=true;else continue;}
   if(s.passKinds?.includes(c.kind))continue;
   if(stropHeld||s.stropOn||s.stropArmed!==undefined||swapping||stripping||s.sweepRun||s.turnRun||wire||s.handHooks&&c.id!==hand||hand!==undefined&&(c.id!==hand||!handReach(s,c)))continue;
   if(c.cool>0||s.hipSide||lifting!==undefined||s.cargo.length>=towLimit(s)||distance(b,c)>c.r+19+fitValue(s,'hook'))continue;
   if(hand!==undefined)hooked=true;
   if(c.staged){delete c.staged;delete c.clearedBuoy;signal(s,'buoyRecovered');}
   s.floats.splice(i,1);if(c.eddy)delete c.eddy;const tail=rack(s);
   const spread=Math.hypot(tail.x-c.x,tail.y-c.y);
   if(spread>57){c.x=tail.x-Math.cos(b.a)*45;c.y=tail.y-Math.sin(b.a)*45;}
   if(map.id==='needle')c.eyeLeg=0;
   c.a=b.a;c.snag=0;c.warned=false;c.impactReady=false;s.cargo.push(c);signal(s,'hook',{amount:c.v,kind:c.kind,...(c.timber?{timber:true}:{})});
 }
 if(hand!==undefined&&!hooked)signal(s,'handMiss');
 if(s.stropArmed!==undefined&&s.cargo[0]?.id!==s.stropArmed)endStrop(s,'lost');
 if(s.snatchBlock&&s.cargo[0]?.id!==s.snatchBlock.id)slipBlock(s,'released');
 if(s.blockHaul&&(s.hipSide||s.cargo[0]?.id!==s.blockHaul.id))delete s.blockHaul;
 if(s.skillEffects?.chafe){if(s.chafeNear){if(s.chafeMarked!==s.chafeNear.id&&s.t>=(s.chafeQuiet||0)){signal(s,'chafe',{id:s.chafeNear.id});s.chafeMarked=s.chafeNear.id;s.chafeQuiet=s.t+2;}}else if(s.chafeMarked!==undefined){delete s.chafeMarked;}}
 if(s.sweepRun&&(s.cargo.at(-1)?.id!==s.sweepRun.id||s.cargo.some(c=>c.warned)))sweepOff(s,'tow');
 if(s.soundingRun||s.soundingReceipt)advanceSounding(s,dt);
 if(s.packetOrder)updatePacket(s,dt);
 else if(s.packetWatch&&!s.packetWatch.done&&!s.packetWatch.aboard)rememberPacketApproach(s);
 if(s.benchWork)workBench(s,dt,input,amount);
 if(map.sling)springPulse(s,dt,input);
 if(s.skillEffects?.patch)tickPatch(s,dt,input,amount);
 if(s.skillEffects?.leads)noteOutbound(s);
 if(s.skillEffects?.almanac)noteBoomFix(s);
 if(fitValue(s,'cutcleat')&&!s.cutUsed)cutawayGuide(s,true);
 if(input.bank)finish(s,'bank');
 return s;
}
g.Towline={W,H,ROUND,MARKS,FERRY_FUEL,DOCK,ROCKS,SALVAGE,MAPS,BELL_PAIR,KIT,EXTRAS,JOBS,canSailReach,loadProgress,restartProgress,outfit,creditBank,creditDeposit,
 lugGuide,stropGuide,ferryChart,ferryGuide,guyGuide,slipGuy,springTurnGuide,packetGuide,packetPose,sweepGuide,soundingGuide,soundingMarks,blockGuide,pawlGuide,cradleGuide,drumGuide,keeperStatus,handTarget,tongsGuide,shuntGuide,collarGuide,collarCargo,crossbeamGuide,handoffGuide,pushForkGuide,cutawayGuide,towRest,quarterGuide,sternGuide,grapnelTarget,warrantStatus,signWarrant,sortingStatus,toggleSort,kedgeOrder,benchOrder,requestYard,deckGuide,workDeck,boomReading,plottedIntercepts,panSounding,sitsOnPan,towLimit,skillBoard,buySkill,applySkills,canSailPort,portBest,castGuide,castOff,patchGuide,newRun,start,step,canBank,bankBerth,dockCall,payout,finish};
if(typeof module==='object')module.exports=g.Towline;
})(typeof window==='object'?window:globalThis);
