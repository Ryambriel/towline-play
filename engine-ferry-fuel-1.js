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
 })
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
const isKit=id=>typeof id==='string'&&Object.hasOwn(KIT,id);
const cash=value=>(typeof value==='number'||typeof value==='string')&&Number.isSafeInteger(Number(value))?Math.max(0,Number(value)):0;
const canSailReach=progress=>JOBS.every(id=>progress.contracts.includes(id));
function loadProgress(raw){
 let data={};
 try{data=JSON.parse(raw)||{};}catch{}
 const owned=EXTRAS.filter(id=>Array.isArray(data.owned)&&data.owned.includes(id));
 const contracts=JOBS.filter(id=>Array.isArray(data.contracts)&&data.contracts.includes(id));
 const unlocked=JOBS.every(id=>contracts.includes(id));
 const railBest=cash(data.railBest);
 return {best:cash(data.best),reachBest:unlocked?cash(data.reachBest):0,sound:data.sound===true,purse:cash(data.purse),owned,
  equipped:owned.includes(data.equipped)?data.equipped:'stock',contracts,port:unlocked&&data.port==='cutwater'?'cutwater':'gale',
  railBest:unlocked&&railBest<=ROUND*10?railBest:0};
}
function restartProgress(progress){return {...loadProgress('{}'),sound:progress.sound};}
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
function creditBank(progress,s){
 if(s.phase!=='over'||s.reason!=='bank'||s.credited||s.score<=0||(s.map.id==='cutwater'&&!canSailReach(progress)))return 0;
 s.credited=true;
 progress.purse=Math.min(Number.MAX_SAFE_INTEGER,progress.purse+s.score);
 const key=s.map.id==='cutwater'?'reachBest':'best';
 progress[key]=Math.max(progress[key],s.score);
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
 return s.score;
}
function newRun(kit='stock',port='gale'){
  const map=port==='cutwater'?MAPS.cutwater:MAPS.gale;
  return {map,phase:'ready',t:0,b:{...map.spawn,speed:0},cargo:[],
    floats:map.salvage.map(([x,y,v,kind],id)=>({x,y,v,kind,id,r:CARGO[kind],cool:0})),hull:3,cool:0,score:0,bonus:0,pairBonus:0,fuelBonus:0,
    events:[],dropped:0,reason:'',wreckSource:'',cashCount:0,kit:isKit(kit)?kit:'stock',credited:false,berth:null,stamp:'',
    railTime:0,railRecord:false};
}
function start(s){ if(s.phase==='ready')s.phase='run';return s; }
function signal(s,type,detail={}){s.events.push({type,...detail});}
function payout(s){
 const amount=s.cargo.reduce((t,c)=>t+c.v,0);
 const bonus=s.cargo.length>=3?10*(s.cargo.length-2):0;
 const pairBonus=s.cargo.filter(c=>c.kind==='bell').length===2?BELL_PAIR:0;
 return {amount,bonus,pairBonus,total:amount+bonus+pairBonus};
}
// A berth order is quoted on the current tow, not granted on hook or on arrival.
function quoteAt(s,berth){
 const p=payout(s);
 const fuelBonus=s.map.id==='cutwater'&&berth?.id==='ferry'&&s.cargo.some(c=>c.kind==='drum')?FERRY_FUEL:0;
 return {...p,fuelBonus,total:p.total+fuelBonus};
}
function bankBerth(s){return s.phase==='run'&&s.cargo.length>0?s.map.docks.find(d=>distance(s.b,d)<d.r)||null:null;}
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
 if(s.phase!=='run'||!s.cargo.length)return {label:'Bank tow',detail:s.map.id==='gale'?'Collect salvage, then bring the tug to West Dock.':'Collect salvage, then bank at Ferry Slip or Rail Quay.',ready:false,target};
 const {total,fuelBonus}=quoteAt(s,target);
 if(canBank(s))return {label:'Bank $'+total,detail:fuelBonus?'At Ferry Slip. Bank $'+total+' including $'+fuelBonus+' for fuel.':'At '+target.name+'. Cash out $'+total+' now or sail for more.',ready:true,target};
 const sector=(Math.round(Math.atan2(target.y-s.b.y,target.x-s.b.x)/(Math.PI/4))+8)%8;
 const bearing=['east','southeast','south','southwest','west','northwest','north','northeast'][sector];
 return {label:(s.map.id==='gale'?'Dock':target.name)+' '+['→','↘','↓','↙','←','↖','↑','↗'][sector],detail:target.name+' is '+bearing+'. Enter its dashed circle to bank $'+total+'.',ready:false,target};
}
function finish(s,reason){
 if(s.phase!=='run')return false;
 if(reason==='bank'){
  const berth=bankBerth(s);
  if(!berth)return false;
  s.berth=berth;
  const p=quoteAt(s,berth);s.fuelBonus=p.fuelBonus;s.score=p.total;s.bonus=p.bonus;s.pairBonus=p.pairBonus;s.cashCount=s.cargo.length;
 }
 s.phase='over';s.reason=reason; signal(s,'result',{reason});return true;
}
function rack(s){
 const last=s.cargo.at(-1), b=s.b;
 return last?{x:last.x,y:last.y}:{x:b.x-Math.cos(b.a)*17,y:b.y-Math.sin(b.a)*17};
}
function colliding(map,p,r){return map.rocks.find(([x,y,rr])=>Math.hypot(p.x-x,p.y-y)<rr+r);}
function bump(s,source){
 if(s.cool>0)return;
 s.hull--;s.cool=1.15;signal(s,'bump',{source});
 if(s.hull===0){s.wreckSource=source;finish(s,'wreck');}
}
function bumpTow(s,oldX,oldY,dt){
 const b=s.b, vx=b.x-oldX,vy=b.y-oldY;
 if(dt<=0||Math.hypot(vx,vy)<TOW_IMPACT_SPEED*dt)return;
 for(const c of s.cargo){
   if(!c.impactReady)continue;
   const x=c.x-oldX,y=c.y-oldY,len=Math.hypot(x,y);
   const reach=TUG_RADIUS+c.r*.85;
   // Require a fresh, closing impact by the tug, not idle overlap or the rope
   // shifting the crate later in the step.
   if(len<reach||distance(b,c)>reach||(vx*x+vy*y)<TOW_IMPACT_SPEED*dt*len)continue;
   b.x=oldX;b.y=oldY;b.speed=Math.min(b.speed,19);
   bump(s,'tow');
   return;
 }
}
function step(s,dt,input={}){
 if(s.phase!=='run')return s;
 dt=clamp(dt,0,.05);
 s.t+=dt;s.cool=Math.max(0,s.cool-dt);
 if(s.t>=ROUND-1e-6){s.t=ROUND;finish(s,'time');return s;}
 const b=s.b, n=s.cargo.length, kit=KIT[s.kit], map=s.map, {w:W,h:H}=map;
 const oldX=b.x,oldY=b.y;
 const ix=+input.x||0, iy=+input.y||0, amount=clamp(Math.hypot(ix,iy),0,1);
 if(amount>.025){
   const slowTurn=1+kit.slowTurn*Math.max(0,1-b.speed/45);
   const a=angleTo(ix,iy), turn=(3.95*slowTurn/(1+n*kit.turnDrag))*dt;
   b.a+=clamp(deltaAngle(a,b.a),-turn,turn); b.a=deltaAngle(b.a,0);
 }
 const goal=input.brake?0:(amount>0.025? (124*kit.speed/(1+n*kit.speedDrag))*(.10+.90*amount) : 0);
 const accel=input.brake?390:amount>0?244/(1+n*.10):112;
 b.speed+=clamp(goal-b.speed,-accel*dt,accel*dt);
 b.x=clamp(b.x+Math.cos(b.a)*b.speed*dt,19,W-19);
 b.y=clamp(b.y+Math.sin(b.a)*b.speed*dt,19,H-19);
 const hit=colliding(map,b,TUG_RADIUS);
 if(hit){
   const [x,y,r]=hit, len=Math.hypot(b.x-x,b.y-y)||1;
   const nx=(b.x-x)/len,ny=(b.y-y)/len;
   b.x=clamp(x+nx*(r+11.7),19,W-19);b.y=clamp(y+ny*(r+11.7),19,H-19);
   if(colliding(map,b,10)){b.x=oldX;b.y=oldY;}
   b.speed=Math.min(b.speed,24);
   bump(s,'rock');
 }else bumpTow(s,oldX,oldY,dt);
 if(s.phase!=='run')return s;
 let prev={x:b.x-Math.cos(b.a)*15,y:b.y-Math.sin(b.a)*15};
 for(let i=0;i<s.cargo.length;i++){
   const c=s.cargo[i], ox=c.x,oy=c.y;
   let dx=prev.x-c.x,dy=prev.y-c.y,len=Math.hypot(dx,dy);
   const rest=i===0?34:27+c.r*.22;
   if(len>rest&&len>0){const f=(len-rest)/len*Math.min(1,dt*13);c.x+=dx*f;c.y+=dy*f;}
   c.a=deltaAngle(angleTo(dx,dy),0);
   const wall=colliding(map,c,c.r*.77);
   if(wall){
     c.snag=(c.snag||0)+dt;
     if(c.snag>.14&&!c.warned){c.warned=true;signal(s,'snag');}
     if(c.snag>.56){
       const wasPair=payout(s).pairBonus>0;
       for(const loose of s.cargo.splice(i)){
         loose.cool=2.35; loose.x=clamp(loose.x,24,W-24);loose.y=clamp(loose.y,24,H-24);delete loose.snag;delete loose.warned;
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
   prev=c;
 }
 for(let i=s.floats.length-1;i>=0;i--){
   const c=s.floats[i];c.cool=Math.max(0,c.cool-dt);
   if(c.cool>0||s.cargo.length>=5||distance(b,c)>c.r+19)continue;
   s.floats.splice(i,1);const tail=rack(s);
   const spread=Math.hypot(tail.x-c.x,tail.y-c.y);
   if(spread>57){c.x=tail.x-Math.cos(b.a)*45;c.y=tail.y-Math.sin(b.a)*45;}
   c.a=b.a;c.snag=0;c.warned=false;c.impactReady=false;s.cargo.push(c);signal(s,'hook',{amount:c.v,kind:c.kind});
 }
 if(input.bank)finish(s,'bank');
 return s;
}
g.Towline={W,H,ROUND,FERRY_FUEL,DOCK,ROCKS,SALVAGE,MAPS,BELL_PAIR,KIT,EXTRAS,JOBS,canSailReach,loadProgress,restartProgress,outfit,creditBank,
 newRun,start,step,canBank,bankBerth,dockCall,payout,finish};
if(typeof module==='object')module.exports=g.Towline;
})(typeof window==='object'?window:globalThis);
