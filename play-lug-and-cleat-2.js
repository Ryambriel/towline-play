(() => {
'use strict';
const T=window.Towline, {ROUND}=T, $=id=>document.getElementById(id), canvas=$('water'), ctx=canvas.getContext('2d');
const art=document.createElement('canvas'), paper=art.getContext('2d');
let map=T.MAPS.gale,viewW=map.w,viewH=map.h,cameraX=0,cameraY=0;
function resizeView(){
 const box=canvas.getBoundingClientRect(),w=Math.max(1,box.width),h=Math.max(1,box.height);
 const scale=Math.max(w/map.w,h/map.h,map.expedition?Math.max(w/1040,h/650):(map.id==='cutwater'&&w<h?h/T.MAPS.gale.h:0));
 const dpr=Math.min(2,window.devicePixelRatio||1);
 viewW=w/scale;viewH=h/scale;
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 ctx.setTransform(canvas.width/viewW,0,0,canvas.height/viewH,0,0);
}
resizeView();
new ResizeObserver(resizeView).observe(canvas);
const cream='#fce9b4',foam='#a5c3a3',rust='#ec8652',shadow='#1b3532',water='#164c4b';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const storeKey='towline-gale-point-v1', helmKey='towline-first-helm-v1';
// A first-time skipper can learn the controls at the mooring. Never enable
// the hold after a voyage has started moving or on a competitive replay.
let helmSeen=false,moored=false,steeringBeats=0;
try{helmSeen=localStorage.getItem(helmKey)==='1';}catch{}
function noteHelm(){helmSeen=true;try{localStorage.setItem(helmKey,'1');}catch{}}
function moorLabel(on){
 moored=on;steeringBeats=0;
 $('tideLabel').textContent=on?'MOORED':'TIDE IN';
}
function steerToLeave(){
 const v=input();
 // Positioning a finger, tapping a crate or holding Brake is not casting off.
 steeringBeats=(!v.brake&&Math.hypot(v.x,v.y)>.22)?steeringBeats+1:0;
 if(steeringBeats<6)return false;
 moorLabel(false);noteHelm();
 show('Under way. Sail alongside a crate to hook it.',3);
 return true;
}
let progress=T.loadProgress(null), audio=null, departure=null;
try{progress=T.loadProgress(localStorage.getItem(storeKey));}catch{}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(progress));}catch{}}
function sound(pitch=330,len=.15,button=false){
 if(!progress.sound&&!button)return;
 try {
  if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume().catch(()=>{});
  const v=audio.createOscillator(), gain=audio.createGain(), at=audio.currentTime;
  v.type='triangle';v.frequency.setValueAtTime(pitch,at);v.frequency.exponentialRampToValueAtTime(pitch*(pitch<200?.61:1.33),at+len);
  gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(.105,at+.013);gain.gain.exponentialRampToValueAtTime(.0001,at+len);
  v.connect(gain);gain.connect(audio.destination);v.start(at);v.stop(at+len+.02);
 }catch{}
}
function polygon(c,pts,fill,stroke,width=1.8){
 c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
 if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
function line(c,pts,fill,width=1){
 c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=fill;c.lineWidth=width;c.stroke();
}
function ellipse(c,x,y,rx,ry,fill,stroke,width=1){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
let rng=17301;
function rand(){rng=(Math.imul(1103515245,rng)+12345)>>>0;return rng/4294967296;}
function lettering(c,t,x,y,opts={}){
 c.save();c.font=opts.font||'700 14px ui-monospace,monospace';c.textAlign=opts.align||'left';c.textBaseline='middle';
 if(opts.stroke){c.lineWidth=opts.width||4;c.strokeStyle=opts.stroke;c.strokeText(t,x,y);}
 c.fillStyle=opts.fill||cream;c.fillText(t,x,y);c.restore();
}
function rock(x,y,r,i){
 const c=paper;
 ellipse(c,x,y+4,r*1.19,r*.97,'#27615d','#8cb398a8',2);
 const pts=Array.from({length:9},(_,j)=>{const a=(j/9)*Math.PI*2, v=r*(.85+rand()*.20);return[x+Math.cos(a)*v,y+Math.sin(a)*v];});
 polygon(c,pts,'#747d62','#193d3c',3.6);
 const [a,b,d,e,f,g,h,k,j]=pts, p=[x+r*.15,y-r*.23],q=[x-r*.30,y+r*.18];
 polygon(c,[a,b,d,p],'#4c6255');
 polygon(c,[d,e,f,q,p],'#697665');
 polygon(c,[f,g,h,q],'#9ca387');
 polygon(c,[h,k,j,p,q],'#b2b49a');
 polygon(c,[j,a,p],'#87947b');
 line(c,[g,q,p,j],'#d4c6a477',1.3);line(c,[p,d],'#2949419a',1.4);
 for(let j=0;j<4;j++){const a=(i+j*.42)*.88;line(c,[[x+Math.cos(a)*r*1.25,y+Math.sin(a)*r],[x+Math.cos(a+.15)*r*1.28,y+Math.sin(a+.15)*r*1.02],[x+Math.cos(a+.31)*r*1.25,y+Math.sin(a+.31)*r]],'#b5cbae94',1.8);}
}
function buoy(x,y){
 const c=paper;
 ellipse(c,x,y+5,14,8,'#35766e','#a7ba9b88');
 polygon(c,[[x-11,y+4],[x+11,y+4],[x+8,y+10],[x-8,y+10]],'#9f422b',shadow);
 polygon(c,[[x-8,y+4],[x-4,y-15],[x+4,y-15],[x+8,y+4]],rust,shadow);
 line(c,[[x-7,y-2],[x+6,y-2]],cream,2);
 ellipse(c,x,y-16,5,3,rust,shadow);
}
function dock(d){
 const c=paper,{x,y,r}=d, east=d.side==='east';
 ellipse(c,x,y,r,r,'#759f7931',null);
 c.setLineDash([7,6]);ellipse(c,x,y,r,r,null,'#e3cb89',1.6);c.setLineDash([]);
 c.save();
 if(east){c.translate(map.w,0);c.scale(-1,1);}
 polygon(c,[[0,y-86],[69,y-86],[87,y-68],[87,y+53],[70,y+73],[0,y+73]],'#203831','#aabb8d88',5);
 polygon(c,[[0,y-79],[66,y-79],[80,y-62],[80,y+50],[66,y+66],[0,y+66]],'#a98761','#625b48',3);
 for(let py=y-69;py<y+63;py+=12)line(c,[[1,py],[py<y-62||py>y+51?65:78,py]],'#765d47',1.2);
 for(const py of [y-63,y+55])for(const px of [12,71]){ellipse(c,px,py+4,6,6,'#4e493d');ellipse(c,px,py,5,5,'#d4ae78',shadow);}
 line(c,[[76,y-48],[76,y+38]],'#eecb7a',3);
 c.restore();
 const tx=east?map.w-34:34,px=east?map.w-82:82;
 lettering(c,d.plate[0],tx,y-10,{font:'900 17px ui-monospace,monospace',align:'center',fill:'#2f3b31'});
 lettering(c,d.plate[1],tx,y+10,{font:'900 17px ui-monospace,monospace',align:'center',fill:'#2f3b31'});
 const pins=[y-42,y-12,y+16,y+36];for(const py of pins){ellipse(c,px,py,4.2,6,'#55473e','#2a4238');}
}
// A carved mill and a stripped boom rack sit on charted rock (no invisible walls).
// Keep the two islands visually distinct even when the paper is zoomed out.
function logWorks(c,x,y,house){
 c.save();c.translate(x,y);
 if(house){
  polygon(c,[[-20,-12],[7,-24],[28,-9],[4,2]],'#9a573e','#2c3833',2);
  polygon(c,[[-20,-12],[4,2],[4,16],[-20,3]],'#d1ae78','#3b4438',1.7);
  polygon(c,[[4,2],[28,-9],[28,4],[4,16]],'#967651','#3b4438',1.7);
  for(const k of [-12,-6,0])line(c,[[k,-7+(k+12)*.5],[k,4+(k+12)*.5]],'#8a7050',1);
  polygon(c,[[-24,-13],[-1,-27],[11,-24],[-12,-10]],'#bd7853','#48443a',1.5);
  line(c,[[-1,-26],[11,-24],[31,-9]],'#dfac77',2.2);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;line(c,[[17,8],[17+Math.cos(a)*8,8+Math.sin(a)*8]],'#493f30',2.2);}
  ellipse(c,17,8,8,8,null,'#674a34',2.8);ellipse(c,17,8,2.4,2.4,'#e3b16f');
 }else{
  for(let k=-2;k<=2;k++){
   const dx=k*5,dy=-k*2;line(c,[[dx-12,dy-7],[dx+12,dy+7]],'#544232',4);
   line(c,[[dx-12,dy-8],[dx+11,dy+6]],'#c09b6d',2.5);
  }
  for(const dx of [-7,7])line(c,[[dx-9,dx*.55+5],[dx+9,dx*.55-4]],'#49433a',2);
 }
 c.restore();
}
function chart(){
 const c=paper,{w:W,h:H,rocks}=map,gale=map.id==='gale',oldReach=map.id==='cutwater';
 art.width=W;art.height=H;rng=gale?17301:oldReach?39621:(map.id.charCodeAt(0)*437+W);
 c.fillStyle=gale?water:oldReach?'#204f54':map.water||'#23534e';c.fillRect(0,0,W,H);
 for(let x=11;x<W;x+=26)line(c,[[x,0],[x,H]],'#93b5a512',1);
 for(let y=11;y<H;y+=26)line(c,[[0,y],[W,y]],'#93b5a512',1);
 for(let i=0;i<520;i++){
   const x=rand()*W,y=rand()*H,len=rand()*34+5;
   line(c,[[x,y],[x+len*.31,y-2],[x+len*.62,y-1],[x+len,y-4]],i%4?'#98b99c13':'#b3c3a92b',1.4);
 }
 if(map.expedition){
  // A broken telegraph cable in the Sound; lit sector marks in the Narrows.
  // These are faded chart annotations, not obstacles or buyers.
  if(map.id==='cable'){
   const cable=[[496,720],[626,673],[796,616],[931,549],[1090,470],[1215,382],[1431,279],[1623,201]];
   c.setLineDash([10,8,2,8]);line(c,cable,'#9cc2ad75',1.8);c.setLineDash([]);
   for(const i of [1,4,6]){const [x,y]=cable[i];ellipse(c,x,y,7,7,null,'#e1c591a6',1.2);line(c,[[x-5,y+5],[x+5,y-5]],'#e1c591ad',1.3);}
  }else if(map.pan){
   const p=map.pan;
   ellipse(c,p.x,p.y,p.rx,p.ry,'#adb48236','#d9d9a190',2);
   c.setLineDash([7,9]);ellipse(c,p.x,p.y,p.rx-17,p.ry-10,null,'#c1cca58c',1.6);c.setLineDash([]);
   for(let j=-3;j<=3;j++){const y=p.y+31*j,w=p.rx*Math.sqrt(1-((31*j)/p.ry)**2)-52;
    for(let x=p.x-w+9*(j+3)%25;x<p.x+w-20;x+=48){line(c,[[x,y],[x+8,y-3],[x+17,y-2]],'#ead6a73f',1.7);}
   }
   // Striped sounding staffs at the pan entrances and a salt kiln ashore.
   for(const x of [p.x-p.rx+15,p.x+p.rx-15]){line(c,[[x,p.y+33],[x,p.y+2]],'#183f3d',5);for(let dy=2;dy<28;dy+=8)line(c,[[x,p.y+dy],[x,p.y+dy+4]],'#e5cc91',3);}
  }else if(map.eddies){
   for(const e of map.eddies){
    c.setLineDash([4,8]);ellipse(c,e.x,e.y,e.rx,e.ry,null,'#d8cf9a80',1.7);c.setLineDash([]);
    for(const t of [.65,2.42,3.75,5.50]){
      const x=e.x+e.rx*Math.cos(t),y=e.y+e.ry*Math.sin(t),a=Math.atan2(e.sign*e.ry*Math.cos(t),-e.sign*e.rx*Math.sin(t));
      c.save();c.translate(x,y);c.rotate(a);line(c,[[-7,-4],[1,0],[-7,4]],'#ead6a8aa',2);c.restore();
    }
   }
  }else{
   for(const [x,y,ang] of [[615,585,.35],[878,636,3.45],[400,285,.95]]){
    c.beginPath();c.moveTo(x,y);c.arc(x,y,145,ang-.22,ang+.22);c.closePath();c.fillStyle='#dcc99b20';c.fill();
    ellipse(c,x,y,9,9,'#e1ca8c','#354344',2);ellipse(c,x,y,3,3,'#fff1b4');
   }
  }
 }
 const paths=gale?[[0,258,80,246,170,263,270,238],[479,82,509,65,624,61,749,32],[434,583,508,563,638,565,800,545],[775,160,738,225,702,239,692,331]]
  :oldReach?[[936,681,863,549,885,392,942,303],[942,303,969,253,1000,219,1050,177]]:[];
 for(let i=0;i<paths.length;i++){
   const p=paths[i];c.beginPath();c.moveTo(p[0],p[1]);c.bezierCurveTo(...p.slice(2));c.setLineDash([4,8]);c.strokeStyle='#a5c5a353';c.lineWidth=1;c.stroke();c.setLineDash([]);
 }
 const soundings=gale?[[196,288],[480,321],[622,337],[657,188],[498,478],[754,195],[160,89],[248,534]]
  :oldReach?[[84,461],[310,219],[408,550],[822,630],[884,165],[1044,295],[713,693],[156,660]]:[];
 for(const [x,y] of soundings)lettering(c,'+',x,y,{font:'11px ui-monospace,monospace',fill:'#a5c5a367'});
 rocks.forEach(([x,y,r],i)=>rock(x,y,r,i));
 if(map.pan){const x=1293,y=154;
  for(const dx of [-15,4,22]){polygon(c,[[x+dx-4,y+6],[x+dx-3,y-19],[x+dx+3,y-19],[x+dx+5,y+7]],'#a66b4e','#473e35',1.4);line(c,[[x+dx-4,y-17],[x+dx+4,y-17]],'#e4c598',2);}
 }
 if(map.eddies){logWorks(c,582,458,true);logWorks(c,1191,312,false);}
 const buoys=gale?[[319,288],[480,327],[605,442],[720,419],[502,243],[184,495],[164,405]]
  :oldReach?[[522,396],[620,395],[527,295],[616,291],[874,400],[965,367],[1001,250],[176,581]]:(map.buoys||[]);
 for(const p of buoys)buoy(...p);
 map.docks.forEach(dock);
 if(map.sling){
  const {post,orbit,gate,colour}=map.sling,ink=colour||'#edca7a';
  if(post){c.setLineDash([5,8]);ellipse(c,post.x,post.y,orbit||40,orbit||40,null,ink+'77',1.2);c.setLineDash([]);ellipse(c,post.x,post.y,7,7,'#163c39',ink,2);}
  if(gate){
   const tx=-gate.ny*gate.half,ty=gate.nx*gate.half;
   line(c,[[gate.x-tx,gate.y-ty],[gate.x+tx,gate.y+ty]],ink,3);
   for(const sign of [-1,1])ellipse(c,gate.x+sign*tx,gate.y+sign*ty,5,5,'#163c39',ink,2);
   lettering(c,'RECEIVER',gate.x,gate.y-35,{align:'center',font:'800 14px ui-monospace,monospace',stroke:'#173e3a',fill:ink});
  }
 }
 const names=gale?[['THE BREAKERS',408,172],['SOUTH REEF',677,550]]
  :oldReach?[['THE BREAKWATER',331,274],['CENTRAL CUT',574,409],['RAIL CHANNEL',945,331]]:(map.labels||[]);
 for(const [name,x,y] of names)lettering(c,name,x,y,{align:'center',fill:'#dae1bc',stroke:water,font:'800 15px ui-monospace,monospace'});
 if(gale)lettering(c,'DEEP WATER',635,315,{align:'center',fill:'#b5c7a784',font:'700 13px ui-monospace,monospace'});
 lettering(c,map.name.toUpperCase(),20,H-32,{fill:'#b5c7a790',font:'700 15px ui-monospace,monospace'});
 const x=W-64,y=53;
 ellipse(c,x,y,25,25,null,'#c6cc9b85');
 polygon(c,[[x,y-18],[x-5,y+4],[x,y+1],[x+5,y+4]],'#f4de9d');line(c,[[x-15,y],[x+15,y]],'#f4de9d8c');
 lettering(c,'N',x,y+14,{align:'center',font:'700 10px ui-monospace,monospace'});
 c.strokeStyle='#d7d2a475';c.lineWidth=2;c.strokeRect(6,6,W-12,H-12);
 c.strokeStyle='#d7d2a437';c.lineWidth=1;c.strokeRect(11,11,W-22,H-22);
}
// The wake is an impression left in the water, not a V painted onto the hull.
// Fourteen stern positions cover a hard-over turn. Reuse them, even on long runs.
const wash=Array.from({length:14},()=>({})),washLife=.82;
let washBoat=null,washHead=0,washCount=0,washAt=-10,washX=0,washY=0;
function keelWash(s){
 const c=ctx,b=s.b,t=s.t;
 if(washBoat!==b||s.phase!=='run'||reduced.matches){
   washBoat=b;washHead=0;washCount=0;washAt=-10;washX=b.x;washY=b.y;
   if(s.phase!=='run'||reduced.matches)return;
 }
 const nx=-Math.sin(b.a),ny=Math.cos(b.a);
 if(b.speed>12&&t-washAt>=.058&&Math.hypot(b.x-washX,b.y-washY)>=1.6){
   washHead=(washHead+1)%wash.length;washCount=Math.min(washCount+1,wash.length);
   const p=wash[washHead];
   p.t=t;p.x=b.x-16*ny;p.y=b.y+16*nx;p.nx=nx;p.ny=ny;p.power=Math.min(1,b.speed/120);
   washAt=t;washX=b.x;washY=b.y;
 }
 const size=wash.length;
 while(washCount&&t-wash[(washHead-washCount+1+size)%size].t>=washLife)washCount--;
 if(washCount<2)return;
 for(let i=0;i<washCount;i++){
   const p=wash[(washHead-i+size)%size],age=(t-p.t)/washLife;
   p.spread=8+age*(8+10*p.power);
   p.ink=(.50+.77*p.power)*(1-age)*(1-age);
 }
 const join=b.speed>12&&t-washAt<.09,sternX=b.x-15*ny,sternY=b.y+15*nx;
 c.save();c.globalAlpha=.74;c.fillStyle=foam;
 for(let side=-1;side<=1;side+=2){
   c.beginPath();
   if(join)c.moveTo(sternX+side*9*nx,sternY+side*9*ny);
   for(let i=0;i<2*washCount;i++){
     const outer=i<washCount,j=outer?i:2*washCount-1-i,p=wash[(washHead-j+size)%size];
     const w=side*(p.spread+(outer?p.ink:-p.ink)),x=p.x+w*p.nx,y=p.y+w*p.ny;
     if(!join&&!i)c.moveTo(x,y);else c.lineTo(x,y);
   }
   if(join)c.lineTo(sternX+side*7*nx,sternY+side*7*ny);
   c.closePath();c.fill();
 }
 c.restore();
}
function hawser(s){
 const c=ctx,b=s.b,hx=Math.cos(b.a),hy=Math.sin(b.a);
 if(s.hipSide&&s.cargo[0]){
  const o=s.cargo[0],dx=o.x-b.x,dy=o.y-b.y,len=Math.hypot(dx,dy)||1,
    sx=s.quarterWork?dx/len:-hy*s.hipSide,sy=s.quarterWork?dy/len:hx*s.hipSide;
  // Spring lines at both bitts describe the rigid side load at a glance.
  for(const f of [-1,1]){const ax=b.x+12*f*hx+sx*7,ay=b.y+12*f*hy+sy*7;
   const bx=o.x-6*f*hx-sx*o.r*.54,by=o.y-6*f*hy-sy*o.r*.54;
   line(c,[[ax,ay],[bx,by]],'#1a3935',4);line(c,[[ax,ay],[bx,by]],'#f9d58e',1.9);}
  return;
 }
 if((s.pushFork||s.forkWork)&&s.cargo.length===1){
  const o=s.cargo[0],a=b.a,v=[-Math.sin(a),Math.cos(a)];
  const start={x:b.x+13*Math.cos(a),y:b.y+13*Math.sin(a)};
  for(const p of [-4,4])line(c,[[start.x+v[0]*p,start.y+v[1]*p],[o.x+v[0]*p,o.y+v[1]*p]],'#edcd8f',2.4);return;
 }
 if((s.crossbeam||s.beamWork)&&s.cargo.length===2){
  const [u,v]=s.cargo,x=(u.x+v.x)/2,y=(u.y+v.y)/2,bit=[b.x-21*hx,b.y-21*hy],ink=u.warned||v.warned?'#fa9167':'#efca80';
  line(c,[bit,[x,y]],'#213631',4);line(c,[bit,[x,y]],ink,1.8);
  line(c,[[u.x,u.y],[v.x,v.y]],'#243735',5.5);line(c,[[u.x,u.y],[v.x,v.y]],ink,2);
  ellipse(c,x,y,4,4,ink,'#29463a',1.3);return;
 }
 let x=b.x-21*hx,y=b.y-21*hy,lead=0;
 if(s.snatchBlock){const pin=s.snatchBlock;
  line(c,[[x,y],[pin.x,pin.y]],'#243d36',3.5);line(c,[[x,y],[pin.x,pin.y]],'#e9cc94',1.7);
  ellipse(c,pin.x,pin.y,5.3,4,'#dca763','#34443b',1.7);x=pin.x;y=pin.y;}
 c.save();c.lineCap='round';
 for(let i=0;i<s.cargo.length;i++){
   const o=s.cargo[i];if(o.cradled)continue;
   const first=lead===0,dx=o.x-x,dy=o.y-y,d=Math.hypot(dx,dy),rest=(s.longLead||s.cargo[0]?.cradled)?T.towRest(s,lead,o):first?34:27+o.r*.22;
   lead++;
   // The game measures the first link six units inside the visible stern bitt.
   const pull=(first?Math.hypot(dx-6*hx,dy-6*hy):d)-rest,snag=o.snag>.14;
   if(d>1){
     const bow=snag?0:Math.min(10,d*.30,Math.max(0,-pull)*.72);
     c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+o.x)/2-dy/d*bow,(y+o.y)/2+dx/d*bow,o.x,o.y);
     c.strokeStyle='#203c37';c.lineWidth=4;c.stroke();
     c.strokeStyle=snag?'#fa9167':first&&s.longLead?'#a9ddd1':'#efd093';c.lineWidth=2;c.stroke();
     // Only the tail cuts its own little furrow, and only while the line is pulling.
     if(i===s.cargo.length-1&&pull>1.5&&!snag&&!reduced.matches&&s.phase==='run'){
       const p=Math.min(1,(pull-1.5)/6),r=o.r;
       c.save();c.translate(o.x,o.y);c.rotate(Math.atan2(-dy,-dx));
       c.globalAlpha=.18+p*.39;c.strokeStyle=foam;c.lineWidth=1.35;c.beginPath();
       for(let side=-1;side<=1;side+=2){
         c.moveTo(3,side*r*.67);c.quadraticCurveTo(-r*.6,side*r*.92,-r*(.9+p*.55),side*(r+2));
       }
       c.stroke();c.restore();
     }
   }
   x=o.x;y=o.y;
 }
 c.restore();
}
function item(o,now,floating){
 const c=ctx, bob=floating&&!reduced.matches?Math.sin(now*3+o.id)*.8:0;
 const x=o.x,y=o.y+bob,course=o.a||0;
 // Never scale a wrapped heading: crossing due west used to flip the load in a frame.
 const staysUpright=o.kind==='bell'||o.kind==='sack';
 const a=o.eddy?course:floating ? Math.sin(o.id*2.7)*.38 : (staysUpright ? .18*Math.sin(course)+.10 : course+.12);
 if(floating){ellipse(c,x,y+3,19,14,null,o.cool?'#e5a07a80':'#ddd69065',1.4);}
 else if(o.snag>.14)ellipse(c,x,y,19,16,null,'#ffbb7b',2.5);
 c.save();c.translate(x,y);c.rotate(a);
 if(o.eddy){
  // The feather trails the logs. The head points along the actual current.
  line(c,[[-31,-4],[-22,-3],[-17,-5]],'#b7c5a79c',1.5);
  line(c,[[-28,5],[-21,4],[-17,6]],'#b7c5a79c',1.3);
 }
 if(o.timber){
  for(const [dy,len,ink] of [[-6,28,'#b58d60'],[0,33,'#cda576'],[6,26,'#a57950']]){
   const x=-len/2;polygon(c,[[x,dy-3],[x+len-1,dy-3],[x+len,dy+2],[x+1,dy+3]],ink,shadow,1.6);
   line(c,[[x+4,dy],[x+len-5,dy-1]],'#815c40',1);
  }
  for(const bx of [-8,7])line(c,[[bx,-9],[bx+1,9]],'#414336',2.25);
 }else switch(o.kind){
 case 'crate':
  polygon(c,[[-11,-10],[8,-12],[12,7],[-8,11]],'#d89e59',shadow,2);
  polygon(c,[[-9,-8],[6,-10],[9,5],[-7,8]],'#ad743f','#f4c378');
  line(c,[[-8,-8],[9,6]],'#f4c378',2);
  break;
 case 'bell':
  if(o.frameCeiling)c.scale(o.r/16,o.r/16);
  // A verdigris lip and casting loop distinguish the brass bells even at phone scale.
  ellipse(c,0,-11,3.6,4.2,null,'#513e28',2.8);
  ellipse(c,0,9,3.2,3.7,'#d89a49',shadow,1.6);
  c.beginPath();c.moveTo(-12,7);c.quadraticCurveTo(-6,1,-6,-5);
  c.bezierCurveTo(-5,-12,5,-12,6,-5);c.quadraticCurveTo(6,1,12,7);c.closePath();
  c.fillStyle='#edbd61';c.fill();c.lineWidth=2;c.strokeStyle=shadow;c.stroke();
  line(c,[[-12,7],[0,9],[12,7]],o.frameCeiling?'#415a46':'#785d30',3.2);line(c,[[-3,-6],[-5,1]],'#fff0b5',2);
  break;
 case 'sack':
  ellipse(c,0,1,11,10,'#c2b78c',shadow,2);
  polygon(c,[[0,-4],[-7,-11],[6,-12]],'#c2b78c',shadow);
  line(c,[[-4,-5],[4,-5]],'#725a49',1.5);
  break;
 case 'drum':
  polygon(c,[[-12,-10],[10,-10],[14,0],[10,10],[-12,10]],'#a96044',shadow,2);
  ellipse(c,-11,0,4.7,10,'#d18c57','#6e5441');
  for(const x of [-3,6])line(c,[[x,-9],[x+2,9]],'#e5b477',2.5);
  break;
 case 'motor':
  polygon(c,[[-15,-8],[8,-10],[14,-3],[12,7],[-10,10],[-15,4]],'#a9b29a',shadow,2);
  polygon(c,[[-6,-6],[7,-7],[9,5],[-6,6]],'#e1cf9e','#6e715b');
  for(const x of [-2,3,7])line(c,[[x,-3],[x,3]],'#526f64',1.5);
  break;
 }
 c.restore();
 if(floating&&o.marked){
   const glow=map.sling.colour||'#f1ce7e';
   c.setLineDash([3,5]);ellipse(c,x,y,22,17,null,glow,2.2);c.setLineDash([]);
   lettering(c,'CAST FREIGHT',x,y+26,{align:'center',font:'800 12px ui-monospace,monospace',stroke:'#173e3a',fill:glow});
 }
 if(floating)lettering(c,'$'+o.v,x,y-25,{align:'center',font:'bold '+(canvas.clientWidth<550?24:18)+'px ui-monospace,monospace',stroke:'#164746',width:5,fill:o.cool?'#dfba9a':cream});
 if(floating&&o.staged){
  // Price lives above every loose parcel. Put the little orange pick-up flag
  // on its starboard edge and its claim word below: no lettering over the bill.
  const fx=x+o.r+4,fy=y+3;line(c,[[fx,fy+8],[fx,fy-9]],'#ffe6b3',2);
  polygon(c,[[fx,fy-9],[fx+11,fy-6],[fx,fy-2]],'#d77c47','#284839',1);
  lettering(c,'STAGED',x,y+25,{font:'bold 9px ui-monospace,monospace',align:'center',fill:'#ffe0ac',stroke:'#264439',width:2.5});
 }
}
function tug(o,s){
 const c=ctx; c.save();c.translate(o.x,o.y);c.rotate(o.a);
 if(s.cool>0&&!reduced.matches)c.globalAlpha=Math.sin(s.cool*27)>0?.5:1;
 polygon(c,[[26,0],[13,-13],[-13,-14],[-22,-8],[-23,8],[-13,14],[13,13]],rust,shadow,2.8);
 polygon(c,[[20,0],[11,-9],[-12,-10],[-18,-6],[-18,6],[-12,10],[11,9]],'#f2c491','#8b5138',1.3);
 polygon(c,[[12,-7],[-1,-8],[-6,-5],[-6,5],[-1,8],[12,7]],cream,shadow,1.5);
 polygon(c,[[12,-5],[7,-4],[7,4],[12,5]],'#446f62','#283e37',1);
 line(c,[[-4,-6],[6,-6]],'#788e7a',2);line(c,[[-4,6],[6,6]],'#788e7a',2);
 ellipse(c,-10,1,3.7,4,'#646955',shadow,1.3);
 for(const y of [-13,13])for(const x of [-10,1,11])ellipse(c,x,y,3,1.8,shadow);
 ellipse(c,-21,0,3.4,3.4,'#f5e0b2',shadow,1.6);
 c.restore();
}
function overview(c,s,call) {
 const gale=s.map.id==='gale',{w:W,h:H,rocks,docks}=s.map;
 const w=Math.min(gale?92:116,viewW*(gale?.23:.30)),m=5;
 const h=gale?w*.75:(w-2*m)*H/W+2*m,x=viewW-w-8,y=Math.min(viewH*.27,94),kx=(w-2*m)/W,ky=(h-2*m)/H;
 c.fillStyle='#103937';c.fillRect(x,y,w,h);c.strokeStyle='#92aa8d';c.lineWidth=1.5;c.strokeRect(x,y,w,h);
 const mapX=v=>x+m+v*kx,mapY=v=>y+m+v*ky;
 if(s.map.pan){const p=s.map.pan,g=T.panSounding(s);ellipse(c,mapX(p.x),mapY(p.y),p.rx*kx,p.ry*ky,g.high?'#648f872d':'#b4a66c70',g.high?'#a7c3b4':'#e2c886',1.1);}
 if(s.map.sling){const {post,gate,colour}=s.map.sling;ellipse(c,mapX(post.x),mapY(post.y),3,3,null,colour,1.3);ellipse(c,mapX(gate.x),mapY(gate.y),2.7,2.7,colour);}
 for(const [a,b,r] of rocks)ellipse(c,mapX(a),mapY(b),r*kx,r*ky,'#6f826c');
 for(const d of docks){
   const dx=mapX(d.x),dy=mapY(d.y),chosen=!gale&&s.cargo.length>0&&call.target===d;
   ellipse(c,dx,dy,d.r*kx,d.r*ky,null,chosen?'#fff7d2':'#f2d598',chosen?2.25:1.5);
   if(!gale){
     // Keep the nearest-berth bearing honest; mark the optional buyer on the chart instead.
     const order=d.id==='ferry'&&s.cargo.some(o=>o.kind==='drum');
     lettering(c,s.map.expedition?'HOME':order?'W +$'+T.FERRY_FUEL:d.side==='west'?'W':'E',order?dx-3:dx,dy+(d.side==='west'?-10:10),
       {align:order?'left':'center',font:'900 9px ui-monospace,monospace',stroke:'#103937',width:3});
   }
 }
 if(s.map.expedition){
  const wire=T.ferryChart(s);if(wire)line(c,[[mapX(wire.x),mapY(wire.y)],[mapX(wire.ex),mapY(wire.ey)]],'#e1c992',1);
  const pilot=T.packetPose(s,true);if(pilot){const x=mapX(pilot.x),y=mapY(pilot.y);line(c,[[x-2,y+1],[x+2,y+1],[x+3,y-1],[x-2,y-1]],pilot.off?'#c8c6a2':'#ffe6a7',1.4);}
  const lead=T.soundingMarks(s);
  if(lead&&!s.soundingFiled&&!s.soundingReceipt){const mark=lead[s.soundingRun?s.soundingRun.n+1:0],x=mapX(mark[0]),y=mapY(mark[1]);line(c,[[x-2.5,y+2.5],[x-2.5,y-4],[x+2,y-3],[x-2.5,y-1]],'#f8d7a0',1.3);}
  for(const pin of s.outboundPins||[])ellipse(c,mapX(pin.x),mapY(pin.y),1.6,1.6,null,'#e4a88b',1);
  for(const o of s.floats){
   const px=mapX(o.x),py=mapY(o.y);
   if(o.staged){c.strokeStyle='#ffdeac';c.lineWidth=1.6;c.strokeRect(px-3.2,py-3.2,6.4,6.4);}
   else if(o.v>=100){polygon(c,[[px,py-2.7],[px+2.7,py],[px,py+2.7],[px-2.7,py]],'#f2cd74');}
   else ellipse(c,px,py,1.35,1.35,'#a3b9a6');
  }
 }
 if(s.mooredTow){
  const m=s.mooredTow,x=mapX(m.buoy.x),y=mapY(m.buoy.y);
  c.strokeStyle='#f7d69a';c.lineWidth=1.45;c.strokeRect(x-3.3,y-3.3,6.6,6.6);
 }
 for(const o of s.floats)if(!s.map.expedition&&o.kind==='bell'){
   const bx=mapX(o.x),by=mapY(o.y);
   polygon(c,[[bx,by-3],[bx+3,by],[bx,by+3],[bx-3,by]],'#edbd61','#403826',1);
 }
 c.strokeStyle='#e9e0a64d';c.strokeRect(mapX(cameraX),mapY(cameraY),viewW*kx,viewH*ky);
 ellipse(c,mapX(s.b.x),mapY(s.b.y),3.8,3.8,rust,'#ffe3a4');
}
// A chart bearing, not a marked route: point only to the same receiving quay
// as the bank control. Leave gaps, shoals, and fuel-contract decisions to the skipper.
function quayBearing(c,s,call){
 if(call.ready||(!s.cargo.length&&!s.tickets?.length))return;
 const q=call.target;if(!q)return;
 const qx=q.x-cameraX,qy=q.y-cameraY;
 // Stop as soon as any part of the actual mooring ring is visible.
 if(Math.hypot(qx-Math.max(0,Math.min(viewW,qx)),qy-Math.max(0,Math.min(viewH,qy)))<=q.r)return;
 const bx=s.b.x-cameraX,by=s.b.y-cameraY,dx=q.x-s.b.x,dy=q.y-s.b.y,len=Math.hypot(dx,dy);
 if(len<1)return;
 const ux=dx/len,uy=dy/len,px=-uy,py=ux,x=bx+ux*53,y=by+uy*53;
 // A split pennant next to the tug, small and stationary when the boat stops.
 c.save();c.lineJoin='round';
 polygon(c,[[x+ux*11,y+uy*11],[x-ux*6+px*6,y-uy*6+py*6],[x-ux*2,y-uy*2],[x-ux*6-px*6,y-uy*6-py*6]],'#f7e2a8','#163a37',2);
 lettering(c,'QUAY',x,y+14,{font:'800 9px ui-monospace,monospace',align:'center',fill:'#ffedc3',stroke:'#163a37',width:3});
 c.restore();
}
// Two horizontal floats on the existing staffs mark the waterline. When a
// heavy tow grounds, print a pair of silt ridges alongside only the bodies
// still on the shoal. No flash, animation loop or second collision model.
function printPan(c,s,g){
 const p=s.map.pan;
 if(p.x+p.rx+25<cameraX||p.x-p.rx-25>cameraX+viewW||p.y+p.ry+25<cameraY||p.y-p.ry-25>cameraY+viewH)return;
 if(!g.high){
  c.save();c.beginPath();c.ellipse(p.x,p.y,p.rx,p.ry,0,0,Math.PI*2);c.clip();
  // Sparse, deliberately uneven cross-beds; leave lettering and freight legible.
  for(let row=-4;row<=4;row++)for(let col=-4;col<=4;col++){
   const x=p.x+col*84+(Math.abs(row)%2)*29,y=p.y+row*34+(col*col+1)%9;
   line(c,[[x-14,y+4],[x-6,y+1],[x+7,y],[x+15,y-2]],'#d1b98369',1.6);
  }c.restore();
 }
 for(const x of [p.x-p.rx+15,p.x+p.rx-15]){
  const y=p.y+(g.high?8:26);
  line(c,[[x-8,y],[x+8,y]],'#183831',5.5);line(c,[[x-8,y],[x+8,y]],g.high?'#cce0c8':'#ecd195',2.5);
 }
 if(!g.held)return;
 function ridges(o){
  if(!T.sitsOnPan(p,o))return;
  c.save();c.translate(o.x,o.y);c.rotate(o.a||0);
  for(const side of [-1,1]){
   const near=side*(o===s.b?19:16);
   const trace=[[-17,near+side*3],[-7,near],[4,near],[11,near-side*2]];
   line(c,trace,'#504c39',4.3);line(c,trace,'#eaca8a',1.9);
  }c.restore();
 }
 ridges(s.b);for(const o of s.cargo)if(!o.cradled)ridges(o);
}

function drawRigging(c,s){
 for(const o of s.outboundPins||[]){
  line(c,[[o.x-4,o.y+4],[o.x,o.y],[o.x+4,o.y+4]],'#dcc9a8',1.8);
  if(distanceOnScreen(o,s.b)>65)lettering(c,String(o.n),o.x+6,o.y-3,{font:'bold 9px ui-monospace,monospace',fill:'#f4dbb8',stroke:'#28463e',width:2});
 }
 for(const {horizon,arc} of T.boomReading(s)){
  c.save();c.setLineDash([4,5]);line(c,arc.map(q=>[q.x,q.y]),'#d9d9a5',1.55);c.restore();
  // Later ranks add a longer reading without removing the shorter intercepts.
  for(let sec=2;sec<horizon;sec+=2){
   const j=sec*3,p=arc[j],a=arc[j-1],b=arc[j+1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;
   line(c,[[p.x-4*nx,p.y-4*ny],[p.x+4*nx,p.y+4*ny]],'#eddab0',1.35);
   lettering(c,'+'+sec,p.x+11*nx,p.y+11*ny,{font:'bold 8px ui-monospace,monospace',align:'center',fill:'#efd9af',stroke:'#284e44',width:2});
  }
  const o=arc.at(-1);ellipse(c,o.x,o.y,7,5,null,'#f9e0a8',1.65);
  lettering(c,'+'+horizon+'s',o.x,o.y-12,{font:'bold 10px ui-monospace,monospace',align:'center',fill:'#ffe5b4',stroke:'#27473d',width:2.5});
 }
 for(const mark of T.plottedIntercepts(s)){
  c.save();c.setLineDash([3,2]);ellipse(c,mark.x,mark.y,6,5,null,'#f1d69c',1.35);c.restore();
  lettering(c,mark.left+'s',mark.x,mark.y-10,{font:'bold 9px ui-monospace,monospace',align:'center',fill:'#f7deaa',stroke:'#28483d',width:2.4});
 }
}
// Pencil lane, numbered sounding stamps and a single oar blade. They are
// chart marks, not steering arrows or a "correct" route through the world.
function leadStation(c,p){
 const [x,y]=p;line(c,[[x-6,y+5],[x-6,y-9],[x+4,y-7],[x-6,y-4]],'#ead3a0',1.7);
}
function drawPilotWork(c,s){
 const marks=T.soundingMarks(s),w=s.soundingRun;
 if(marks&&!s.soundingFiled&&!s.soundingReceipt){
  if(!w){leadStation(c,marks[0]);lettering(c,'LEAD',marks[0][0],marks[0][1]+14,{align:'center',font:'bold 9px ui-monospace,monospace',stroke:'#284a48',width:2.5});}
  else{
   const a=marks[w.n],b=marks[w.n+1],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
   c.save();c.setLineDash([4,6]);for(const side of [-1,1])line(c,[[a[0]+nx*30*side,a[1]+ny*30*side],[b[0]+nx*30*side,b[1]+ny*30*side]],'#f4dba9a8',1.25);c.restore();
   for(let i=0;i<=w.n;i++)ellipse(c,...marks[i],3,3,'#efd7a8','#384638',1.1);
   const [x,y]=b;ellipse(c,x,y,18,18,null,'#efdaa6c9',1.1);line(c,[[x-6,y],[x+6,y]],'#fae1ae',1.6);line(c,[[x,y-6],[x,y+6]],'#fae1ae',1.6);
   if(w.hold){c.beginPath();c.arc(x,y,19,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,w.hold/.65));c.strokeStyle='#f9d17a';c.lineWidth=2.5;c.stroke();}
   lettering(c,'STOP '+(w.n+1),x,y-24,{align:'center',font:'bold 10px ui-monospace,monospace',stroke:'#293f3d',width:3});
  }
 }
 if(s.soundingReceipt){const cargo=s.cargo.find(c=>c.id===s.soundingReceipt.id);if(cargo){
  const x=cargo.x+10,y=cargo.y-13;polygon(c,[[x-3,y-4],[x+4,y-4],[x+4,y+4],[x-3,y+4]],'#d8c191','#37473d',1);
 }}
 if(s.sweepRun){const o=s.cargo.at(-1),t=s.sweepRun;if(o){
  c.save();c.translate(o.x,o.y);c.rotate(t.a);const side=t.blade,angle=.15+side*.95;
  c.beginPath();c.moveTo(2,0);c.lineTo(-18*Math.cos(angle),-18*Math.sin(angle));c.strokeStyle='#253b36';c.lineWidth=3;c.stroke();
  line(c,[[-11*Math.cos(angle),-11*Math.sin(angle)],[-22*Math.cos(angle),-22*Math.sin(angle)]],'#f1b572',3.4);
  c.restore();ellipse(c,o.x,o.y,19,17,null,'#edc789',1.25);
 }}
}
function drawPilotLaunch(c,s){
 const p=T.packetPose(s,true);
 if(p){
  c.save();c.translate(p.x,p.y);c.rotate(p.a);const wash=Math.sin(s.t*6);
  for(const sign of [-1,1])line(c,[[-15,sign*6],[-24,sign*(8.8+wash)],[-30,sign*11]],'#ccd9c795',1.2);
  polygon(c,[[-16,-6],[-8,-8],[8,-6],[18,0],[8,6],[-8,8],[-16,6]],'#d4d1ae','#283a35',1.8);
  polygon(c,[[-13,-4],[1,-5],[6,0],[1,5],[-13,4]],'#855148','#36413a',1.35);
  line(c,[[2,5],[7,4],[11,2]],'#f2cf7c',3.3);for(const x of [3,7])line(c,[[x,4],[x+1.4,5.8]],'#33433e',1.5);
  if(!p.off&&!p.bend){c.setLineDash([3.2,4]);line(c,[[-22,30],[19,30]],'#f8d888',2);c.setLineDash([]);line(c,[[-10,28],[-10,32],[-6,32]],'#f2d8a0',1.2);line(c,[[10,28],[10,32],[6,32]],'#f2d8a0',1.2);}
  c.restore();
  if(!p.off&&!s.packetOrder&&Math.hypot(s.b.x-p.x,s.b.y-p.y)<180)
   lettering(c,'PILOT',p.x,p.y-18,{align:'center',font:'bold 9px ui-monospace,monospace',stroke:'#294341',width:2.5});
  if(s.packetOrder){const frac=s.packetOrder.hold/(s.skillEffects.pilotladder||1);
   const b=s.b,dx=b.x-p.x,dy=b.y-p.y,along=dx*Math.cos(p.a)+dy*Math.sin(p.a),side=-dx*Math.sin(p.a)+dy*Math.cos(p.a),a=Math.atan2(Math.sin(b.a-p.a),Math.cos(b.a-p.a));
   const flag=p.bend?'LADDER IN':side<19||side>43?'STRIPED SIDE':along>26?'FALL BACK':along<-26?'CLOSE UP':Math.abs(a)>.315?'RUN PARALLEL':b.speed>p.rate+11?'EASE ENGINE':b.speed<p.rate-11?'MORE WAY':'HOLD STATION';
   lettering(c,flag,p.x,p.y-22,{align:'center',font:'bold 9px ui-monospace,monospace',stroke:'#294341',width:2.5});
   if(frac){line(c,[[p.x-13,p.y-17],[p.x+13,p.y-17]],'#243e3e',2.6);line(c,[[p.x-13,p.y-17],[p.x-13+26*frac,p.y-17]],'#f4cf7a',2.6);}
  }
 }
 if(s.turnRun){const q=s.turnRun,b=s.b;line(c,[[q.x,q.y],[b.x,b.y]],'#263c39',3);line(c,[[q.x,q.y],[b.x,b.y]],'#ead593',1.4);
  c.save();c.setLineDash([3,5]);c.beginPath();c.arc(q.x,q.y,q.r,q.a,q.a+q.side*Math.min(q.left,.65),q.side<0);c.strokeStyle='#e7d3a18c';c.lineWidth=1.1;c.stroke();c.restore();
 }
}

function drawYard(c,s){
 const w=s.kedgeLine,b=s.b,j=s.chafeNear,task=s.benchWork;
 if(w){line(c,[[b.x,b.y],[w.x,w.y]],'#203936',3);line(c,[[b.x,b.y],[w.x,w.y]],'#e4c488',1.35);}
 if(j){
  const piece=s.cargo.find(v=>v.id===j.id);if(piece){c.save();c.setLineDash([3,3]);ellipse(c,piece.x,piece.y,16,13,null,'#ffd492',1.8);c.restore();
   line(c,[[j.x-4,j.y-5],[j.x,j.y],[j.x+4,j.y-5]],'#f4c17e',2);
   line(c,[[piece.x-2,piece.y-21],[piece.x-6,piece.y-26]],'#ffdda0',2);
   line(c,[[piece.x+1,piece.y-23],[piece.x+1,piece.y-30]],'#ffdda0',2);}
 }
 if(task){const o=s.cargo.find(v=>v.id===task.donor);if(o){c.save();c.strokeStyle='#f4d59a';c.lineWidth=2.2;c.beginPath();
   c.arc(o.x,o.y,15,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-task.left/2.5));c.stroke();c.restore();}}
}
function drawFittingWork(c,s){
 const active=s.handWork, target=s.handHooks&&(active?s.floats.find(o=>o.id===active.id):T.handTarget(s));
 const tongs=s.tongsWork,bell=tongs&&s.cargo.find(o=>o.id===tongs.id), o=target||bell;
 if(!o)return;
 const pct=active?1-active.left/active.seconds:bell?1-tongs.left/2:1,r=o.r+5;
 c.save();c.strokeStyle='#f6dda2';c.lineWidth=1.7;
 if(!active&&!bell)c.setLineDash([5,3]);
 c.beginPath();c.arc(o.x,o.y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*pct);c.stroke();c.restore();
}
// Show the physical work at the tail, not a button animation untethered from the cargo.
function drawMooredTrain(c,s,now){
 const m=s.mooredTow;if(!m||s.phase!=='run')return;
 const linePts=[m.buoy,...m.pieces].map(o=>[o.x,o.y]);
 c.save();c.setLineDash([5,4]);line(c,linePts,'#203933',4.5);line(c,linePts,'#e9c787',2);c.restore();
 for(const o of m.pieces)item(o,now,false);
 for(const [i,end] of [m.pieces[0],m.pieces.at(-1)].entries()){
  ellipse(c,end.x,end.y,end.r+5,end.r+5,null,m.cleared?'#f0d498':'#9aa78b',1.5);
  const near=m.pieces[i?m.pieces.length-2:1],dx=end.x-near.x,dy=end.y-near.y,len=Math.hypot(dx,dy)||1;
  lettering(c,(i?'B':'A'),end.x+dx/len*(end.r+12),end.y+dy/len*(end.r+12)+4,{align:'center',font:'bold 11px ui-monospace,monospace',stroke:'#27443a',width:3,fill:'#f9dda0'});
 }
 const a=m.pieces[0],away=a.x>m.buoy.x?-1:1;
 lettering(c,'MOORED · UNPAID',m.buoy.x+away*13,m.buoy.y-11,{align:away<0?'right':'left',font:'bold 10px ui-monospace,monospace',stroke:'#29453c',width:3,fill:'#eed495'});
}
function drawSalvageWork(c,s){
 const sh=s.shuntWork,j=s.collarJob;
 if(sh){
  const pair=s.cargo.slice(-2),q=sh.elapsed/sh.seconds;
  c.save();c.setLineDash([3,6]);ellipse(c,sh.x,sh.y,Math.hypot(sh.dx,sh.dy),Math.hypot(sh.dx,sh.dy),null,'#dfbd796e',1.5);c.restore();
  for(const o of pair){c.save();c.beginPath();c.arc(o.x,o.y,o.r+5,-Math.PI/2,-Math.PI/2+Math.PI*2*q);c.strokeStyle='#ffd899';c.lineWidth=2.2;c.stroke();c.restore();}
 }
 if(j){
  const c0=s.cargo[0],p=s.map.sling.post;line(c,[[c0.x,c0.y],[p.x,p.y]],'#ebc58f',1.7);
  c.save();c.beginPath();c.arc(c0.x,c0.y,c0.r+6,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-j.left/j.seconds));c.strokeStyle='#f9daa0';c.lineWidth=2;c.stroke();c.restore();
 }else if(s.skillEffects?.collar){
  const o=T.collarCargo(s);if(!o)return;
  c.save();c.setLineDash([2,5]);ellipse(c,o.x,o.y,o.r+5,o.r+8,null,'#e0d992',1.6);c.restore();
  if(s.cargo.length===1&&s.cargo[0]===o){
   const p=s.map.sling.post,r=s.map.sling.orbit;c.save();c.setLineDash([3,5]);ellipse(c,p.x,p.y,r,r,null,'#edda9bc9',1.2);c.restore();
   lettering(c,'COLLAR RING',p.x,p.y-r-8,{align:'center',font:'bold 9px ui-monospace,monospace',stroke:'#26463b',width:3,fill:'#e7daa3'});
  }
  lettering(c,'SECOND CAST',o.x,o.y+27,{align:'center',font:'bold 10px ui-monospace,monospace',stroke:'#26463b',width:3,fill:'#e7daa3'});
 }
}
function drawFreightGear(c,s){
 const b=s.b,cargo=s.cargo.find(o=>o.cradled),task=s.cradleWork;
 if(cargo){
  c.save();c.translate(b.x,b.y);c.rotate(b.a);
  const x=-6;
  c.fillStyle='#6c5432';c.fillRect(x-4,-4,8,8);c.fillStyle='#dfb35e';c.fillRect(x-3,-3,6,6);
  c.strokeStyle='#ffe0ac';c.lineWidth=1;c.beginPath();c.moveTo(x-4,-2);c.lineTo(x+4,2);c.moveTo(x-4,2);c.lineTo(x+4,-2);c.stroke();c.restore();
 }
 if(task||s.drumWork){
  const ratio=task?task.elapsed/task.seconds:1-s.drumWork.left/1.2;
  c.save();c.strokeStyle='#e2dd97';c.lineWidth=1.8;c.beginPath();
  c.arc(b.x,b.y,18,-Math.PI/2,-Math.PI/2+Math.PI*2*ratio);c.stroke();c.restore();
 }
}
function drawGrapnel(c,s){
 const x=s.b.x+17*Math.cos(s.b.a),y=s.b.y+17*Math.sin(s.b.a),g=s.grapnelLine;
 const f=g?s.floats.find(o=>o.id===g.id):T.grapnelTarget(s);
 if(!f)return;
 c.save();c.strokeStyle=g?'#f6dda2':'rgba(255,224,164,.70)';c.lineWidth=g?1.6:1.25;
 c.setLineDash(g?[]:[3,4]);
 const q=g&&g.windup>0?1-g.windup/.32:1;
 c.beginPath();c.moveTo(x,y);c.lineTo(x+(f.x-x)*q,y+(f.y-y)*q);c.stroke();
 c.setLineDash([]);c.beginPath();c.arc(f.x,f.y,f.r+5,Math.PI*.15,Math.PI*.85);c.stroke();
 c.beginPath();c.arc(f.x,f.y,f.r+5,Math.PI*1.15,Math.PI*1.85);c.stroke();c.restore();
}
function drawWarrant(c,s){
 if(!s.warrant)return;
 const w=T.warrantStatus(s);
 if(!w||w.failed||w.paid)return;
 const id=w.ids[w.step],p=s.floats.find(o=>o.id===id)||s.cargo.find(o=>o.id===id);if(!p)return;
 const r=p.r+10;
 c.save();c.strokeStyle='#fff0ba';c.fillStyle='#fff0ba';c.lineWidth=1.6;
 c.beginPath();c.moveTo(p.x-r,p.y-6);c.lineTo(p.x-r,p.y-r);c.lineTo(p.x-6,p.y-r);
 c.moveTo(p.x+6,p.y-r);c.lineTo(p.x+r,p.y-r);c.lineTo(p.x+r,p.y-6);
 c.moveTo(p.x-r,p.y+6);c.lineTo(p.x-r,p.y+r);c.lineTo(p.x-6,p.y+r);
 c.moveTo(p.x+6,p.y+r);c.lineTo(p.x+r,p.y+r);c.lineTo(p.x+r,p.y+6);c.stroke();
 c.font='bold 13px monospace';c.textAlign='center';c.fillText(w.step+1,p.x,p.y-r-5);c.restore();
}
function distanceOnScreen(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
// The ferryman painted the wire ends, not a racing line. One rag hangs in the
// actual downstream direction; there is deliberately no suggested helm arrow.
function paintLug(c,s){
 const sail=T.lugGuide(s);if(!sail?.up)return;
 const b=s.b,a=b.a,px=-Math.sin(a),py=Math.cos(a),fx=Math.cos(a),fy=Math.sin(a),side=sail.side;
 const pt=(x,y)=>[b.x+fx*x+px*y,b.y+fy*x+py*y];const belly=side*(3+8*sail.fill);
 c.save();
 // The little tanbark sail bellies away from the weather; it folds along
 // the spar in irons. One seam, two reef points, and a red fly at the mast.
 const peak=pt(6,-1),yard=pt(4,belly),clew=pt(-12,belly*.74),tack=pt(-5,0);
 polygon(c,[peak,yard,clew,tack],'#e6b783','#614532',.9);line(c,[pt(2,0),pt(-2,belly*.92)],'#9e6d4c',.8);
 line(c,[pt(7,0),pt(-13,belly*.75)],'#594534',1.25);
 // Shape the pennant across the wind, not across the screen. On a
 // due-north wind the old screen-space base became a single vertical hairline.
 const x=b.x,y=b.y-28,dx=Math.cos(sail.down),dy=Math.sin(sail.down);
 const fly=(along,across)=>[x+along*dx-across*dy,y+along*dy+across*dx];
 line(c,[[x,y+9],[x,y]],'#463e32',2.8);line(c,[[x,y+9],[x,y]],'#f4e2b7',1.3);
 polygon(c,[fly(0,-3.7),fly(15,0),fly(6.5,2.2),fly(0,3.7)],'#ef8c6b','#f6dfaa',.85);
 line(c,[fly(2.7,-2.7),fly(2.7,2.7)],'#7a513e',.85);c.restore();
}
function paintStrop(c,s){
 const p=s.stropOn,load=s.cargo[0];if(!p||!load)return;
 c.save();const r=p.r-3;c.setLineDash([2,4]);c.beginPath();c.arc(p.x,p.y,r,p.a-.48,p.a+.48);c.strokeStyle='#ffe1a4';c.lineWidth=2.1;c.stroke();c.setLineDash([]);
 const end=f=>[p.x+r*Math.cos(p.a+f),p.y+r*Math.sin(p.a+f)];for(const d of [-1,1])line(c,[end(.37*d),end(.50*d),[end(.47*d)[0]+3*Math.cos(p.a),end(.47*d)[1]+3*Math.sin(p.a)]],'#efcb7d',1.5);
 ellipse(c,load.x,load.y,load.r+2,load.r+2,null,'#f4d690',1.3);c.restore();
}

function paintFerry(c,s,k){
 if(!k)return;const a={x:k.x,y:k.y},b={x:k.ex,y:k.ey};
 c.save();c.setLineDash([4,10]);line(c,[[a.x,a.y],[b.x,b.y]],'rgba(205,222,189,.43)',1.4);c.setLineDash([]);
 for(const p of [a,b]){
  ellipse(c,p.x+1,p.y+3,6.7,3.8,'#253e37');
  line(c,[[p.x,p.y+1],[p.x,p.y-12]],'#e3bc75',3);
  line(c,[[p.x,p.y-7],[p.x,p.y-9]],'#263f38',3);
  ellipse(c,p.x,p.y-12,2,1.3,'#efcf92');
  const d=7+6*k.flow,h=5.8*k.flow;
  const x=p.x,y=p.y-12,fx=x+k.cx*d,fy=y+k.cy*d-h;
  polygon(c,[[x,y],[fx,fy],[fx-k.cx*3,fy+4.6],[x,y+2.6]],'#db9360','#584838',.7);
 }
 if(s.ferryRun){
  const t=s.ferryRun,x=k.x+t.u*k.ux,y=k.y+t.u*k.uy;
  line(c,[[x,y],[s.b.x,s.b.y]],'#f0c785',2);
  ellipse(c,x,y,3,3,'#354d45','#ffe1a8',1.4);
  if(k.flow>.1){const bx=s.b.x+26,by=s.b.y-25,ex=bx+k.cx*19*k.flow,ey=by+k.cy*19*k.flow;
   line(c,[[bx,by],[ex,ey],[ex-k.cx*5+k.cy*3,ey-k.cy*5-k.cx*3]],'#f4d9a4',1.6);}
 }
 c.restore();
}
function paintGuy(c,s){
 const f=s.flights?.find(f=>f.check),q=f?.check||s.guyFast,body=f||s.spring?.c;
 if(!q||!body)return;
 const slack=f?Math.max(0,q.rest-Math.hypot(q.x-body.x,q.y-body.y)):7;
 c.save();c.beginPath();c.moveTo(q.x,q.y);c.quadraticCurveTo((q.x+body.x)/2,(q.y+body.y)/2+Math.min(9,slack*.4),body.x,body.y);
 c.lineWidth=2;c.strokeStyle='#eac38a';c.stroke();c.restore();
}

function paint(s,now){
 const c=ctx,{w:W,h:H}=s.map,berth=T.bankBerth(s);
 const destination=Math.max(0,Math.min(W-viewW,s.b.x-viewW*.5));
 cameraX=viewW===W?0:reduced.matches?destination:cameraX+(destination-cameraX)*.16;
 const targetY=Math.max(0,Math.min(H-viewH,s.b.y-viewH*.53));
 cameraY=reduced.matches?targetY:cameraY+(targetY-cameraY)*.16;
 c.save();c.translate(-cameraX,-cameraY); c.drawImage(art,0,0);
 if(s.map.pan&&s.phase==='run')printPan(c,s,T.panSounding(s));
 if(s.skillEffects?.ferrybridle)paintFerry(c,s,T.ferryChart(s));
 if(s.guyFast||s.flights?.some(f=>f.check))paintGuy(c,s);
 keelWash(s);
 if(s.phase==='run'&&(s.chafeNear||s.kedgeLine||s.benchWork))drawYard(c,s);
 if(s.phase==='run'&&(s.skillEffects?.leads||s.skillEffects?.laybuoy||s.skillEffects?.almanac))drawRigging(c,s);
 if(berth){c.setLineDash([5,5]);ellipse(c,berth.x,berth.y,berth.r,berth.r,null,'#fee097',3.2);c.setLineDash([]);}
 s.floats.forEach(o=>item(o,now,true));
 if(s.mooredTow)drawMooredTrain(c,s,now);
 if(s.phase==='run'&&s.skillEffects?.grapnel)drawGrapnel(c,s);
 if(s.phase==='run'&&s.warrant)drawWarrant(c,s);
 hawser(s);
 for(const o of s.cargo)if(!o.cradled)item(o,now,false);
 if(s.phase==='run'&&(s.turnRun||s.packetWatch))drawPilotLaunch(c,s);
 if(s.phase==='run'&&(s.sweepRun||s.skillEffects?.soundlead))drawPilotWork(c,s);
 if(s.spring){const p=s.map.sling.post,o=s.spring.c;line(c,[[p.x,p.y],[o.x,o.y]],s.map.sling.colour,2.3);item(o,now,false);}
 for(const o of s.flights||[])item(o,now,false);
 if(s.map.sling&&s.phase==='run'){
  const g=T.castGuide?.(s),ink=s.map.sling.colour||'#f1ce7e';
  const from=g?.from,to=g?.to;
  if(from&&to){
   const p=Array.isArray(from)?from:[from.x,from.y],q=Array.isArray(to)?to:[to.x,to.y];
   if(p.concat(q).every(Number.isFinite)){
    c.setLineDash([6,6]);line(c,[p,q],g.ready?ink:'#e8e0ab77',g.ready?2.7:1.6);c.setLineDash([]);
    ellipse(c,q[0],q[1],5,5,null,g.ready?ink:'#e8e0ab77',1.6);
   }
  }
 }
 tug(s.b,s);if(s.lugUp)paintLug(c,s);if(s.stropOn)paintStrop(c,s);
 if(s.cradleWork||s.drumWork||s.cargo[0]?.cradled)drawFreightGear(c,s);
 if(s.handHooks||s.tongsWork)drawFittingWork(c,s);
 if(s.phase==='run'&&(s.shuntWork||s.skillEffects?.collar))drawSalvageWork(c,s);
 if(s.phase==='run'&&s.t>7&&s.cargo.length===0){
   const nearest=s.floats.filter(f=>!s.passKinds?.includes(f.kind)).reduce((a,b)=>!a||Math.hypot(s.b.x-b.x,s.b.y-b.y)<Math.hypot(s.b.x-a.x,s.b.y-a.y)?b:a,null);
   if(nearest)ellipse(c,nearest.x,nearest.y,19,16,null,'#f5d48d',1.7);
 }
 if(cursor&&cursor.mode==='chart'&&s.phase==='run'){
   const x=cursor.x+cameraX,y=cursor.y+cameraY,d=Math.hypot(x-s.b.x,y-s.b.y);
   if(d>36){ellipse(c,x,y,7,7,null,'#fae6b286',1.7);line(c,[[x-11,y],[x-6,y]],'#fae6b286',1);line(c,[[x+6,y],[x+11,y]],'#fae6b286',1);}
 }
 c.restore();
 if((viewW<W-2||viewH<H-2)&&s.phase==='run'){const call=T.dockCall(s);overview(c,s,call);quayBearing(c,s,call);}
}
const voyage=()=>{const run=T.newRun(progress.equipped,progress.port);return T.applySkills?T.applySkills(run,progress):run;};
let s=voyage(), keys=new Set(), cursor=null, braking=false, noticeUntil=0, dockNotice=false, result=false;
function mountMap(){
 map=s.map;
 chart();resizeView();
 cameraX=Math.max(0,Math.min(map.w-viewW,s.b.x-viewW*.5));
 cameraY=Math.max(0,Math.min(map.h-viewH,s.b.y-viewH*.53));
}
let oldTime=performance.now(), acc=0, uiAt=0, now=0;
const settingsDialog=$('settingsDialog'), settingsButton=$('settings');
const shed=$('shedDialog'), shedButton=$('shed'), kitButtons=shed.querySelectorAll('[data-kit]');
const harbourSelect=$('harbourSelect'), slingButton=$('slingCast');
// One bounded trace of this shift, separate from the save and the payout engine.
const logDlg=$('logDialog'), logLink=$('routeLog'), watchDlg=$('watchDialog');
// Snapshot the actual tow at pause; nothing here advances or serializes the voyage.
const freightLabels={crate:'Crates',sack:'Sacks',drum:'Drums',bell:'Bells',motor:'Motors'};
function yardSlip(){
 const special=!!(s.lugUp||s.stropOn||s.stropArmed!==undefined||s.sweepRun||s.soundingRun||s.turnRun||s.packetOrder||s.ferryRun||s.guyFast||s.flights?.some(f=>f.check)),sort=!special&&T.sortingStatus(s),w=!special&&T.kedgeOrder(s),b=!special&&T.benchOrder(s),el=$('yardOrders'),warrant=!special&&T.warrantStatus(s);
 // Off-duty orders never clutter a stock skipper's pause sheet.
 const astern=!special&&T.sternGuide(s);$('startAstern').hidden=!astern;if(astern)$('startAstern').textContent='Dead slow astern · '+astern.range+' units';
 const qt=!special&&T.quarterGuide(s),qc=$('shiftQuarter');qc.hidden=!qt;if(qt){qc.disabled=!qt.ready;qc.textContent=qt.ready?'Walk load to '+(qt.side<0?'port':'starboard')+' · '+qt.seconds+'s':'Need clear water around the stern';qc.title='Helm stays still while the load crosses.';}
 const block=!special&&T.blockGuide(s),pawl=!special&&T.pawlGuide(s);
 $('runBlock').hidden=!block;if(block)$('runBlock').textContent=block.on?'Slip the running line':'Lead tow through this buoy';
 $('changePawl').hidden=!pawl;if(pawl)$('changePawl').textContent='Reverse the spring swing · '+pawl.seconds+'s';
 const cradle=!special&&T.cradleGuide(s),cr=$('startCradle');cr.hidden=!cradle;
 if(cradle){cr.disabled=!cradle.ready;cr.textContent=cradle.ready?'Hoist $'+cradle.value+' '+cradle.kind+' · '+cradle.seconds+'s':cradle.detail;cr.title='Sail back to unload; weight and slots stay the same.';}
 const drum=!special&&T.drumGuide(s),dr=$('setDrumline');dr.hidden=!drum;
 if(drum){dr.disabled=!drum.ready;dr.textContent=drum.ready?(drum.long?'Wind the long rope in':'Pay out '+drum.reach+' extra units')+' · '+drum.seconds+'s':drum.detail;dr.title=drum.detail;}
 const lg=T.lugGuide(s),rg=T.stropGuide(s),lgBtn=$('lugSail'),rgBtn=$('rockStrop');
 lgBtn.hidden=$('lugNote').hidden=!lg;rgBtn.hidden=$('stropNote').hidden=!rg;
 if(lg){lgBtn.textContent=lg.up?'Lower the lug sail':'Raise the lug sail';const wind=['E','SE','S','SW','W','NW','N','NE'][(Math.round(lg.down/(Math.PI/4))+8)%8];$('lugNote').textContent='Wind blows '+wind+'. '+(lg.up?lg.word+'. Brake drops the sail.':'Sail across it for speed. Sail diagonally to climb upwind; point straight into it and the sail flaps. The motor stays off until you lower it.');}
 if(rg){rgBtn.textContent=rg.mode==='offer'?'Rig rock strop':rg.mode==='armed'?'Stow rock strop':'Release rock strop';$('stropNote').textContent=rg.mode==='working'?'Tug held. Release the helm, then steer left or right to walk the cargo around the rock. '+rg.left.toFixed(1)+'s left; Brake releases.':rg.mode==='armed'?'The next snag on this piece makes the line fast. Other pickups are off until you stow it.':'Protect this one piece before a tight corner. When it sticks, choose which way around the rock. One catch this trip; other pickups close while armed.';}
 const wire=T.ferryGuide(s),guy=T.guyGuide(s),fb=$('ferryWire'),gb=$('checkGuy'),fn=$('ferryNote'),gn=$('guyNote');
 fb.hidden=fn.hidden=!wire;
 if(wire){fn.textContent=wire.detail;fb.disabled=wire.mode!=='on'&&!wire.ready;fb.textContent=wire.mode==='on'?'Slip ferry wire':wire.ready?'Clip onto ferry wire':'Stop by the ferry post';}
 gb.hidden=gn.hidden=!guy;
 if(guy){gn.textContent=guy.detail;gb.disabled=!guy.ready;gb.textContent=guy.mode==='flight'?'Slip check guy':guy.mode==='fast'?'Unbelay the tug':guy.ready?'Belay check guy to your tug':'Park beside the post';}
 const turn=T.springTurnGuide(s),packet=T.packetGuide(s),bt=$('springTurn'),pl=$('pilotLaunch'),pn=$('pilotNote'),bn=$('turnNote');
 const pilotKey=matchMedia('(pointer: coarse)').matches?'':' Press L to ring from the helm.';
 bt.hidden=bn.hidden=!turn;
 if(turn){bt.disabled=turn.mode==='near'&&!turn.ready;bt.textContent=turn.mode==='turn'?'Slip spring · leave on this heading':turn.ready?'Catch the turning buoy':'Breast spring · line not ready';bn.textContent=turn.mode==='turn'?turn.deg+'° of line left. Slip now to choose your exit.':turn.detail;}
 pl.hidden=!packet||packet.mode==='aboard';pn.hidden=!packet;
 if(packet){pl.disabled=packet.mode==='near'&&!packet.ready;
  pl.textContent=packet.mode==='call'?'Call the pilot launch':packet.mode==='meet'?'Ring off half-ahead':packet.mode==='near'?'Ring half-ahead · work the ladder':'Pilot aboard';
  pn.textContent=packet.mode==='call'?'Red-roofed launch. Take a paying tow alongside its striped right side; bring the pilot home for $68.':packet.mode==='aboard'?'Pilot aboard. $68 on your next unload if you avoid a hull hit. Keep the deck clear.':packet.mode==='meet'?(packet.detail||'Hold this position for the transfer.')+' Release to match speed. Steer to close; Brake to fall back.':packet.detail;
  if(packet.mode!=='aboard')pn.textContent+=pilotKey;}
 const sweep=T.sweepGuide(s),book=T.soundingGuide(s),sb=$('tailOar'),lb=$('leadBook'),ln=$('leadNote');
 sb.hidden=!sweep;if(sweep){sb.textContent=sweep.active?'Take back the tug’s helm':'Steer the tail · tug holds course';sb.title='Left/right sweep the tail to port/starboard. No pickups at the oar. Brake takes the helm back.';}
 lb.hidden=!book||book.mode==='receipt';ln.hidden=!book;
 if(book){const load=s.cargo.find(c=>c.id===book.id),cargo=load?'$'+load.v+' '+load.kind:'tagged piece';
  if(book.mode==='receipt')ln.textContent='Survey slip: $'+book.fee+' when the '+cargo+' unloads at home.';
  if(book.mode==='work'){lb.disabled=false;lb.textContent=book.n?'Seal '+book.n+' '+(book.n===1?'reading':'readings')+' · $'+book.fee+' at home':'Haul in the lead · abandon this survey';ln.textContent=book.n?'Seal now, or keep sounding for a larger fee. Leave the lane before sealing and the whole book is void.':'Steer between the pencil lines. Stop on the numbered cross for one beat.';}
  if(book.mode==='offer'){lb.disabled=!book.ready;lb.textContent=book.late?'Tide too short to start':book.ready?'Lower lead · start sounding':'Stop at the lead flag';ln.textContent='Sound the chalk lane at half ahead. Bring the '+cargo+' home with the sealed slip to collect.';}
 }
 const keeper=T.keeperStatus(s),hk=$('setKeeper');hk.hidden=!keeper;
 if(keeper){hk.disabled=!keeper.ready;hk.textContent=keeper.closed?'Open automatic hooks':keeper.ready?'Set hand hooks for this trip':'Stop before setting hand hooks';hk.title='Hand hooks take only the piece you choose. Grapnel stays off.';}
 const tongs=T.tongsGuide(s),tg=$('startTongs');tg.hidden=!tongs;
 if(tongs){tg.disabled=!tongs.ready;tg.textContent=tongs.ready?'Strip bell frame · −$'+tongs.fee+' · 2s':tongs.detail;tg.title=tongs.detail;}
 const shunt=T.shuntGuide(s),sh=$('startShunt');sh.hidden=!shunt;
 if(shunt){sh.disabled=!shunt.ready;sh.textContent=shunt.ready?'Move the '+shunt.head+' to the tail · '+shunt.seconds+'s':shunt.detail;sh.title=shunt.detail;}
 const collar=T.collarGuide(s),cj=$('startCollar');cj.hidden=!collar;
 if(collar){cj.disabled=!collar.ready;cj.textContent=collar.ready?'Fit '+collar.kind+' collar · '+collar.seconds+'s · $'+collar.value+' if landed':collar.detail;cj.title=collar.detail;}
 const beam=T.crossbeamGuide(s),beamBtn=$('startCrossbeam');beamBtn.hidden=!beam;
 if(beam){beamBtn.disabled=!beam.ready;beamBtn.textContent=beam.ready?(beam.stowing?'Put pieces back in line':'Fit crossbeam')+' · '+beam.seconds+'s':beam.detail;beamBtn.title=beam.detail;}
 const moor=T.handoffGuide(s),moorBtn=$('startHandoff');moorBtn.hidden=!moor;
 if(moor){moorBtn.disabled=!moor.ready;moorBtn.textContent=moor.ready?(moor.mode==='park'?'Moor all '+moor.count+' pieces':'Rehook end '+(moor.end?'B · reverse':'A')+' · '+moor.count+' pieces')+' · '+moor.seconds+'s':moor.detail;moorBtn.title=moor.detail;}
 const fork=T.pushForkGuide(s),forkBtn=$('startPushFork');forkBtn.hidden=!fork;
 if(fork){forkBtn.disabled=!fork.ready;forkBtn.textContent=fork.ready?(fork.stowing?'Stow pusher fork':'Fit pusher fork on '+fork.kind)+' · '+fork.seconds+'s':fork.detail;forkBtn.title=fork.detail;}
 const cut=T.cutawayGuide(s);$('cutAwayOptions').hidden=!cut;
 for(let n=1;n<=3;n++){const a=cut?.choices.find(c=>c.n===n),button=$('cutAway'+n);button.hidden=!a;
  if(a){button.textContent='Slip '+(n===1?'last piece':'last '+n+' pieces')+' · $'+a.total+' off tow, $'+a.damage+' damage';button.title=a.kinds.join(', ')+' lose $'+a.damage+' before recovery.';}}
 el.hidden=!(fork||cut||sort||w||b||warrant||astern||qt||cradle||drum||block||pawl||keeper||tongs||sweep||book||turn||packet||shunt||collar||beam||moor||wire||guy||lg||rg);if(el.hidden){el.open=false;return;}
 const warr=$('yardWarrant');warr.hidden=!warrant;
 if(warrant){
  $('warrantPicks').hidden=!warrant.editable;
  const shortDate=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
  $('warrantTerms').textContent=warrant.editable?'Bring each marked piece back alone, in order, with all hull points. Finish before the tide timer reaches the number on the slip.':warrant.paid?'Warrant paid. Any other freight still sells.':warrant.failed?'Warrant void. Freight still sells at its normal value.':warrant.name+' warrant '+(warrant.step+1)+'/2: '+warrant.cargo[warrant.step].kind+' $'+warrant.cargo[warrant.step].v+' alone. Unload before '+shortDate((s.map.round||ROUND)-warrant.due)+' remains.';
  if(warrant.editable)for(const [i,id] of ['warrantShort','warrantDeep'].entries()){
   const t=warrant.terms[i], names=t.cargo.map(q=>q.kind+' $'+q.v);
   $(id).textContent=t.name+' +$'+t.fee+' · '+names.join(' → ')+' · by '+shortDate((s.map.round||ROUND)-t.due)+' left';
  }
 }
 $('yardSorting').hidden=!sort;
 if(sort){
  $('yardCount').textContent=!sort.editable?'Your hooks are set for this leg. Return to your home quay empty to change them.':'Pass up to '+sort.limit+' freight '+(sort.limit===1?'type':'types')+' this leg. All other freight hooks normally.';
  for(const v of $('yardKinds').children){const k=v.dataset.kind,off=sort.passed.includes(k);v.setAttribute('aria-pressed',String(off));v.disabled=!sort.editable||(!off&&sort.passed.length>=sort.limit);v.textContent=(off?'Pass: ':'Hook: ')+freightLabels[k];}
 }
 const wad=$('startWarp');wad.hidden=!w;if(w){wad.disabled=!w.ready;wad.textContent=w.ready?'Warp to buoy · '+Math.round(w.d)+' units':'Stop to warp to buoy';wad.title='Keeps your bow heading. Steer or brake to cast loose.';}
 const cw=$('startBench');cw.hidden=!b;if(b){cw.disabled=!b.ready;cw.textContent=(b.ready?'Break up $'+b.donorValue+' crate':'Stop with a clear line')+' · '+(b.net>0?'gain $'+b.net:b.net<0?'lose $'+(-b.net):'no change')+' on bill';cw.title='2.5 seconds at the buoy. Restores $'+b.restored+' to the remaining freight; never repairs the hull.';}
 $('yardBenchNote').hidden=!b;if(b)$('yardBenchNote').textContent='Cooper’s bench: 2.5s to mend $'+b.restored+' of dents. The crate is used up, and the hull stays as it is.';
}
function watchSlip(){
 yardSlip();
 const call=T.dockCall(s), load=s.cargo.length, tickets=s.tickets||[];
 const aboard=T.payout(s).total, shift=Boolean(s.map.expedition);
 const kinds={crate:'crate',sack:'sack',drum:'drum',bell:'bell',motor:'motor'};
 const items=new Map();
 for(const c of s.cargo){
  const name=c.timber?'timber bundle':kinds[c.kind]||'freight';
  items.set(name,(items.get(name)||0)+1);
 }
 const line=[...items].map(([word,n])=>n+' '+word+(n>1&&word!=='freight'?'s':''));
 const carried=s.cargo.find(c=>c.cradled);
 if(carried)line.push(carried.kind+' secured on deck');
 if(tickets.length)line.push(tickets.length+' cast ticket'+(tickets.length===1?'':'s'));
 if(s.crossbeam)line.push('crossbeam set');
 if(s.pushFork)line.push('pusher fork forward · slow ahead');
 if(s.mooredTow)line.push(s.mooredTow.pieces.length+' moored, unpaid');
 $('watchTow').textContent=line.length?line.join(' · '):'Nothing hooked';
 $('watchValue').textContent='$'+aboard+' aboard'+(shift?' · $'+s.deposited+' unloaded':'');
 // At a berth, use the engine’s actual quote (including conditional premiums).
 $('watchNext').textContent=load||tickets.length?call.detail:
  s.mooredTow?(s.mooredTow.cleared?'Stop with either marked end behind you. Rehook A to keep the order or B to reverse it.':'Sail clear of both ends, then return with an empty hook.'):
  s.map.sling?call.detail:'Sail alongside freight to hook it. Steer the boat inside the dashed circle at '+call.target.name+'.';
 $('watchRule').textContent=shift?'Unload before the tide turns to get paid. Leaving early forfeits this whole shift.':'Bank to finish this voyage and get paid. Leaving early forfeits this voyage.';
 const touch=matchMedia('(pointer: coarse)').matches;
 $('watchHelm').textContent=(touch?'Drag the pad or hold the water to steer. Hold Brake to slow. Tap the dock button inside the circle.':'Steer with WASD or arrows. Hold Space to brake. Click the dock button or press Enter inside the circle.')+(s.map.sling?(touch?' Tap Cast to release marked freight.':' Press E to cast marked freight.'):'');
}
let heldAt=0;
function exitPanel(open,focus=true){
 $('watchMain').hidden=open;
 $('watchExitPanel').hidden=!open;
 watchDlg.setAttribute('aria-labelledby',open?'watchExitTitle':'watchTitle');
 watchDlg.setAttribute('aria-describedby',open?'watchExitCopy':'watchCopy');
 if(open){
  const shift=Boolean(s.map.expedition), aboard=T.payout(s).total;
  const loss=shift?'You lose $'+s.deposited+' unloaded and $'+aboard+' aboard. ':aboard?'You lose $'+aboard+' aboard. ':'';
  $('watchExitCopy').textContent=loss+'Nothing from this run will count. Earlier runs are kept.';
  if(focus)$('keepWatch').focus({preventScroll:true});
 }else if(focus)$('askExitWatch').focus({preventScroll:true});
}
function holdWatch(){
 if(s.phase!=='run'||watchDlg.open)return;
 heldAt=performance.now()/1000;resetInput();
 $('watchPort').textContent=s.map.name.toUpperCase()+' · '+$('timer').textContent+' REMAINING';
 exitPanel(false,false);$('yardOrders').open=false;watchSlip();watchDlg.showModal();$('resumeWatch').focus({preventScroll:true});
}
function resumeWatch(){
 if(!watchDlg.open)return;
 // Do not burn the current notice or catch up physics after a long interruption.
 noticeUntil+=Math.max(0,performance.now()/1000-heldAt);
 resetInput();$('yardOrders').open=false;watchDlg.close();canvas.focus({preventScroll:true});
}
for(const [kind,label] of Object.entries(freightLabels)){
 const v=document.createElement('button');v.type='button';v.dataset.kind=kind;v.textContent=label;
 v.addEventListener('click',()=>{if(watchDlg.open&&T.toggleSort(s,kind))yardSlip();});$('yardKinds').append(v);
}
for(const [pick,id] of ['warrantShort','warrantDeep'].entries())$(id).addEventListener('click',()=>{
 if(!watchDlg.open||!T.signWarrant(s,pick))return;resumeWatch();events();update();
});
$('yardCall').addEventListener('click',()=>{
 const label=$('yardCall').textContent;holdWatch();
 if(!watchDlg.open||$('yardOrders').hidden)return;
 $('yardOrders').open=true;
 const id=/lug|wind|reach|luff/i.test(label)?'lugSail':/strop|free snag/i.test(label)?'rockStrop':/ferry|^slip wire/i.test(label)?'ferryWire':/check guy/i.test(label)?'checkGuy':/crossbeam/i.test(label)?'startCrossbeam':/whole line|moored line/i.test(label)?'startHandoff':/pusher fork/i.test(label)?'startPushFork':/^cutaway/i.test(label)?[1,2,3].map(n=>'cutAway'+n).find(k=>!$(k).hidden):null;
 const action=id&&$(id);if(action&&!action.hidden){if(/^cutAway/.test(id))$('cutAwayOptions').scrollIntoView({block:'center',behavior:'instant'});else action.scrollIntoView({block:'nearest',behavior:'instant'});if(!action.disabled){action.focus({preventScroll:true});return;}}
 $('yardSummary').focus({preventScroll:true});
});
// A phone may rotate while the focused deck order is open. Keep that existing
// control visible in the changed sheet without moving focus or reordering it.
let deckResizeRAF=0;
window.addEventListener('resize',()=>{
 if(!watchDlg.open||!$('yardOrders').open)return;
 const el=document.activeElement;if(!el?.matches('#yardOrders button')||el.hidden)return;
 cancelAnimationFrame(deckResizeRAF);deckResizeRAF=requestAnimationFrame(()=>{
  if(watchDlg.open&&$('yardOrders').open&&document.activeElement===el&&!el.hidden)el.scrollIntoView({block:'nearest',behavior:'instant'});
 });
});
for(const [id,order] of [['lugSail','lugSail'],['rockStrop','rockStrop'],['ferryWire','ferryWire'],['checkGuy','checkGuy'],['springTurn','breastSpring'],['pilotLaunch','pilotLadder'],['tailOar','tailOar'],['leadBook','leadBook'],['runBlock','block'],['changePawl','pawl'],['startWarp','warp'],['startBench','bench'],['startAstern','astern'],['shiftQuarter','quarters'],['startCradle','cradle'],['setDrumline','drumline'],['setKeeper','keeper'],['startTongs','tongs'],['startShunt','shunt'],['startCollar','collar'],['startCrossbeam','crossbeam'],['startHandoff','handoff'],['startPushFork','pushFork'],['cutAway1','cutAway1'],['cutAway2','cutAway2'],['cutAway3','cutAway3']])$(id).addEventListener('click',()=>{
 if(!watchDlg.open||!T.requestYard(s,order))return;resumeWatch();events();update();
});
$('pauseWatch').addEventListener('click',holdWatch);
$('resumeWatch').addEventListener('click',resumeWatch);
$('askExitWatch').addEventListener('click',()=>exitPanel(true));
$('keepWatch').addEventListener('click',()=>exitPanel(false));
$('confirmExitWatch').addEventListener('click',()=>{
 if(!watchDlg.open||$('watchExitPanel').hidden||s.phase!=='run')return;
 if(departure===null)return;
 // Normal unload checkpoints still protect against accidental interruptions. An
 // explicit forfeit unwinds all of this run's rewards, but not player settings.
 const currentSound=progress.sound;
 progress=JSON.parse(departure);progress.sound=currentSound;departure=null;
 save();readyDock();
 exitPanel(false,false);
 watchDlg.close('harbour');
 $('launch').focus({preventScroll:true});
});
watchDlg.addEventListener('cancel',e=>{e.preventDefault();if(!$('watchExitPanel').hidden)exitPanel(false);else resumeWatch();});
let journal=null;
const point=()=>[Math.round(s.b.x),Math.round(s.b.y)];
const ledgerTime=t=>{const sec=Math.floor(t+1e-5);return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');};
function sampleLog(force=false){
 if(!journal)return;
 const p=point(),pts=journal.points,last=pts.at(-1);
 if(!last||((force||s.t-journal.sampled>=.30)&&Math.hypot(p[0]-last[0],p[1]-last[1])>=1)){
   pts.push(p);journal.sampled=s.t;
 }
}
function enterLog(amount,count,end=false){
 if(!journal)return;
 sampleLog(true);journal.legs.push({points:journal.points,at:s.t,amount,count,end});
 journal.points=[point()];journal.sampled=s.t;
}
function showLog(){
 if(!journal||s.phase!=='over'||!s.map.expedition)return;
 const plot=$('logMap'),rows=$('logRows'),legs=journal.legs,mode=s.reason==='wreck'?'Hull lost':'Tide turned';
 const xy=(pts)=>pts.map(p=>p.join(',')).join(' ');
 const add=(tag,attrs)=>{const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
   for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);plot.append(node);return node;};
 $('logKicker').textContent=s.map.name.toUpperCase()+' · SALVAGE SERVICE';
 $('logSummary').textContent='$'+s.deposited+' unloaded · $'+s.forfeit+' left on the line';
 const w=s.map.w,h=s.map.h;plot.setAttribute('viewBox','0 0 '+w+' '+h);
 const draw=(selected=-1)=>{
   plot.replaceChildren();
   for(const [x,y,r] of s.map.rocks)add('circle',{cx:x,cy:y,r,fill:'#506b61',stroke:'#749485','stroke-width':3});
   // Draw the chosen trip last. Endpoints use shapes as well as colour.
   const ordered=legs.map((leg,i)=>[leg,i]).sort((a,b)=>Number(a[1]===selected)-Number(b[1]===selected));
   for(const [leg,i] of ordered){
     const opacity=selected<0||selected===i?1:.13,stroke=leg.end?'#ffa16f':'#f6e4ad';
     add('polyline',{points:xy(leg.points),fill:'none',stroke,'stroke-width':selected===i?12:8,'stroke-linecap':'round','stroke-linejoin':'round',opacity,...(leg.end?{'stroke-dasharray':'15 15'}:{})});
     if(leg.end){const [x,y]=leg.points.at(-1);add('path',{d:'M'+(x-12)+' '+(y-12)+'l24 24m0 -24l-24 24',stroke,'stroke-width':7,opacity});}
   }
   const home=s.map.docks[0];add('rect',{x:home.x-12,y:home.y-12,width:24,height:24,fill:'#eef0c7',stroke:'#203d3a','stroke-width':5});
   rows.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(selected===i-1)));
   plot.setAttribute('aria-label',(selected<0?'All trips':legs[selected].end?'Final trip':'Unload '+(selected+1))+' on '+s.map.name);
 };
 rows.replaceChildren();
 const choices=['Whole shift',...legs.map((l,i)=>ledgerTime(l.at)+' · '+(l.end?mode:'Unload '+(i+1))+' · '+(l.end?(l.amount?'$'+l.amount+' unbanked':'empty line'):l.count+' '+(l.count===1?'piece':'pieces')+' / $'+l.amount))];
 choices.forEach((txt,i)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;b.onclick=()=>draw(i-1);rows.append(b);});
 draw();logDlg.showModal();$('closeLog').focus({preventScroll:true});
}
logLink.onclick=showLog;
$('closeLog').onclick=()=>logDlg.close('close');
$('logReplay').onclick=()=>{logDlg.close('replay');begin();};
logDlg.addEventListener('close',()=>{if(s.phase==='over')logLink.focus({preventScroll:true});});
const JOB_NAMES={bells:'Bell Recovery',motors:'East Motors'};
const railSeconds=tenths=>(tenths/10).toFixed(1)+'s';
const railRule='Bank 4+ pieces at Rail Quay without taking damage or losing cargo.';
function railNote(){
 if(s.railTime)return 'Rail Express: '+railSeconds(s.railTime)+(s.railRecord?' · Personal best':' · Best: '+railSeconds(progress.railBest));
 if(s.berth?.id==='rail'){
  const why=s.cashCount<4?'Bring at least four pieces.':s.hull<3?'Finish with all three hull points.':'Keep every piece on the line.';
  return 'Rail Express did not qualify. '+why+(progress.railBest?' Best: '+railSeconds(progress.railBest)+'.':'');
 }
 return (progress.railBest?'Rail Express best: '+railSeconds(progress.railBest)+'.':'Set your Rail Express best time.')+' '+railRule;
}
const openingLabels=Object.fromEntries(['sheetKicker','sheetTitle','sheetCopy','launch','status'].map(id=>[id,$(id).textContent]));
const STOP=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD','Space','Enter','KeyR','KeyE'];
const input=()=>{
 let x=(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0);
 let y=(keys.has('ArrowDown')||keys.has('KeyS')?1:0)-(keys.has('ArrowUp')||keys.has('KeyW')?1:0);
 if(cursor){if(cursor.mode==='chart'){x=(cursor.x+cameraX-s.b.x)/40;y=(cursor.y+cameraY-s.b.y)/40;}else {x=cursor.x;y=cursor.y;}}
 return {x,y,brake:braking||keys.has('Space')};
};
function show(text,seconds=2.8,isDockNotice=false){
 dockNotice=isDockNotice;
 $('status').textContent=text;$('chartNotice').textContent=text;$('chartNotice').hidden=false;noticeUntil=now+seconds;
}
function markNames(ids){return ids.map(id=>T.MARKS.find(m=>m.id===id)?.name).filter(Boolean).join(' · ');}
function receiptMarks(){
 const names=markNames(s.newMarks||[]),line=$('markSlip');line.hidden=!names;
 line.textContent=names?'Earned: '+names+' · Filed in Boat shed.':'';
}
function drawMarks(){
 const list=$('marksList');list.replaceChildren();
 let earned=0;
 for(const {id,name,goal,rule} of T.MARKS){
  const n=progress.marks?.[id]||0,done=n>=goal;
  if(done)earned++;const li=document.createElement('li'),label=document.createElement('strong'),small=document.createElement('small'),copy=document.createElement('p');
  label.textContent=name;small.textContent=done?'Stamped':n+' / '+goal;copy.textContent=rule;
  li.dataset.earned=String(done);li.append(label,small,copy);list.append(li);
 }
 $('marksSummary').textContent='Achievements · '+earned+' / '+T.MARKS.length;
}
function begin(){
 if(s.phase==='run'||settingsDialog.open||shed.open)return;
 // Keep a deep copy of career progress as it stood at cast-off. Only explicit abandonment rolls it back.
 departure=JSON.stringify(progress);
 document.body.dataset.voyage='active';s=voyage();T.start(s);logLink.hidden=true; journal=s.map.expedition?{legs:[],points:[point()],sampled:0,opened:[]}:null;result=false;cursor=null;braking=false;acc=0;keys.clear();resetThumb();
 $('sheet').hidden=true;
 $('runCredit').textContent='';
 moorLabel(!helmSeen&&s.map.id==='gale'&&!progress.best&&!progress.purse&&!progress.owned?.length&&!progress.contracts?.length);
 if(moored){
  show(matchMedia('(pointer: coarse)').matches?'Hold the water toward a crate, or drag the round pad. The tide waits until you steer.':'Hold the water toward a crate, or steer with WASD or the arrows. The tide waits for you.',Infinity);
 }else show(s.map.eddies?'Watch the dotted currents. Cut ahead of a drifting timber bundle and tow it home.':s.map.expedition?'90 seconds. Hook freight and unload at '+s.map.docks[0].name+' as often as you like.':s.map.sling?'Swing the marked freight toward the receiver, then press Cast.':'Hook the first crate just off '+s.map.docks[0].name+'.',4);
 update();sound(285,.19);
 $('launch').blur();
}
// Route awards belong to this watch. Read the engine's real access gates on
// either side of each paid unload, not a second copy of their price rules.
function chartSlip(ids){
 if(!ids.length)return '';
 return (ids.length===1?'New chart: ':'New charts: ')+ids.map(id=>T.MAPS[id].name).join(' and ')+'.';
}
const bankButton=$('bank');
let bankPress=null, handledBankAt=-Infinity;
function bank(){
 if(watchDlg.open||s.phase!=='run')return;
 if(!T.finish(s,'bank')){
  show(T.dockCall(s).detail,2.5,true);
  update();
  return;
 }
 events();update();
}
function resultSheet(){
 departure=null; // A completed run is final, not an abandonment.
 if(result)return; result=true;document.body.dataset.voyage='result';
 $('chartNotice').hidden=true;
 const credit=T.creditBank(progress,s);
 if(credit)save();receiptMarks();
 if(s.map.expedition){
  enterLog(s.forfeit,0,true);logLink.hidden=!journal;
  $('sheetKicker').textContent=s.reason==='time'?'END OF WATCH · 90-SECOND SHIFT':'HULL LOST · SHIFT CLOSED';
  $('sheetTitle').textContent='$'+s.deposited+' unloaded';
  $('sheetCopy').textContent=(s.wreckSource==='pushfork'?'Your bow load caught the bank. ':'')+s.delivered+(s.delivered===1?' piece':' pieces')+' across '+s.trips+' unload'+(s.trips===1?'':'s')+'. '+(s.forfeit?'$'+s.forfeit+' still on the line was lost.':'No unpaid cargo on the line.')+' Your unloaded pay is safe.';
  $('status').textContent=$('sheetCopy').textContent;$('runCredit').textContent='· $'+s.deposited+' this shift';
  const newSlip=chartSlip(journal?.opened||[]);
  const note=newSlip?newSlip+' Choose your next chart under Harbour.':s.map.id==='cable'?(T.canSailPort(progress,'lantern')?'Lantern Narrows is open.':'Unload $300 in one Cable Sound shift to open Lantern Narrows.'):s.map.id==='boom'?(T.canSailPort(progress,'needle')?'Needle Pass is open.':'Unload $250 in one Boomtown shift to open Needle Pass.'):'';
  $('contractNote').hidden=!note;$('contractNote').textContent=note;
  $('launch').textContent='Start next shift';$('sheet').hidden=false;dockTitle();dockLabels();sound(s.deposited?440:130,.3);
  if(window.matchMedia('(pointer: fine)').matches)$('launch').focus({preventScroll:true});return;
 }
 const last=s.reason==='bank';
 $('sheetKicker').textContent=last?s.berth.name.toUpperCase()+' · TOW RECEIPT':s.reason==='time'?'TIDE WINDOW CLOSED':'COAST GUARD REPORT';
 $('sheetTitle').textContent=last?'Banked $'+s.score:s.reason==='time'?'Tide turned':'Hull lost';
 const ticket=(s.tickets||[]).reduce((sum,t)=>sum+t.value,0);
 const bonus=(ticket?' Cast ticket +$'+ticket+'.':'')+(s.pairBonus?' Bell pair +$'+s.pairBonus+'.':'')+(s.bonus?' Long tow +$'+s.bonus+'.':'')+(s.fuelBonus?' Ferry fuel +$'+s.fuelBonus+'.':'');
 const jobHint=last&&s.map.id==='gale'&&!s.pairBonus&&!s.stamp?' Next run: both brass bells together pay an extra $'+T.BELL_PAIR+'.':'';
 const wreckCopy=s.wreckSource==='tow'?'Your own tow took the last hull point. Give trailing cargo room when you turn.':'The rocks took the hull. Leave room on turns for the boat and its trailing cargo.';
 $('sheetCopy').textContent=last?s.cashCount+(s.cashCount===1?' piece':' pieces')+' delivered.'+bonus+' '+Math.ceil((s.map.round||ROUND)-s.t)+' seconds to spare.'+jobHint:s.reason==='time'?'An unbanked tow earns nothing. Try turning home before the last ten seconds.':wreckCopy;
 $('status').textContent=last?'Banked $'+s.score+'. Purse: $'+progress.purse+'.':s.reason==='time'?'Tide turned. Nothing banked.':'Hull lost. Nothing banked.';
 $('runCredit').textContent=credit?'· +$'+credit+' this run':'· Nothing banked';
 const slingNote=s.slingStamp==='slingwater'?'Fiddler’s Elbow is open in the harbour picker.':s.slingStamp==='fiddler'?'Fiddler’s Elbow cast completed.':s.map.sling&&ticket?(last?'Cast ticket paid at '+s.berth.name+'.':'Cast ticket lost before banking.') : '';
 const note=slingNote||(s.map.id==='cutwater'?railNote():s.stamp?JOB_NAMES[s.stamp]+' complete. '+(T.canSailReach(progress)?'Cutwater Reach is open below.':'1 of 2 harbour contracts. Check the Boat shed.'):'');
 $('contractNote').hidden=!note;$('contractNote').textContent=note;
 if(note)$('status').textContent+=' '+note;
 $('launch').textContent='Cast off again';$('sheet').hidden=false;
 dockTitle();dockLabels();sound(last?440:130,.42);
 if(window.matchMedia('(pointer: fine)').matches)$('launch').focus({preventScroll:true});
}
const deckTips=new Set();
function events(){
 for(const e of s.events.splice(0)){
  if(e.type==='deposit'){
   enterLog(e.amount,e.count);
   const closed=Object.keys(T.MAPS).filter(id=>!T.canSailPort(progress,id));
   const prev=s.newMarks?.length||0;if(T.creditDeposit(progress,s))save();
   const opened=closed.filter(id=>T.canSailPort(progress,id));
   if(journal)journal.opened.push(...opened);
   const chartNews=chartSlip(opened);
   const names=markNames((s.newMarks||[]).slice(prev));
   const premiums=[e.pilotFare?'pilot fare +$'+e.pilotFare:'',e.bonus?'bond +$'+e.bonus:'',e.manifestBonus?'manifest +$'+e.manifestBonus:'',e.berthBonus?'soft berth +$'+e.berthBonus:'',e.backhaulBonus?'backhaul +$'+e.backhaulBonus:'',e.warrantBonus?'warrant +$'+e.warrantBonus:'',e.soundingBonus?'soundings +$'+e.soundingBonus:''].filter(Boolean);
   const repair=T.patchGuide?.(s),patchNote=repair&&!repair.late?'Hold Brake '+repair.duration+'s to patch.':'';
   show('Unloaded $'+e.amount+(premiums.length?' ('+premiums.join(', ')+')':'')+'. $'+s.deposited+' unloaded this shift. '+([chartNews,names?'Earned: '+names+'.':'',e.warrantNote,patchNote].filter(Boolean).join(' ')||'Head out again.'),(names||chartNews||patchNote||e.warrantNote)?5:3.5);sound(560,.19);
  }
  if(e.type==='warrantStart')show(e.label+' warrant signed. Follow the numbered freight marks and unload each alone.',3.1);
  if(e.type==='keeperSet')show(e.closed?'Hand hooks set. Stop by your chosen piece and use Hook.':'Automatic hooks open.',3.4);
  if(e.type==='handStart'){show('Making fast by hand. Helm held for '+e.seconds+'s.',1.5);sound(305,.1);}
  if(e.type==='handMiss')show('Freight moved out of reach. Hand hooks are still set.',2.1);
  if(e.type==='tongsStart'){show('Taking the bell frame off. Helm held for 2 seconds.',2);sound(281,.13);}
  if(e.type==='tongsCancel')show('Line no longer clear. The bell frame stays on.',2.5);
  if(e.type==='tongsDone'){show('Bell stripped: '+e.inset+' units narrower, −$'+e.fee+' on its bill.',3.4);sound(427,.16);}
  if(e.type==='shuntStart'){show('The last two pieces are trading places. Helm held for '+e.seconds+'s.',2.5);sound(283,.13);}
  if(e.type==='shuntDone'){show('$'+e.amount+' '+e.kind+' is now at the tail. Same tow bill.',2.5);sound(414,.14);}
  if(e.type==='forkWorking'){show((e.stowing?'Stowing':'Fitting')+' the pusher fork · '+e.seconds+'s.',2.4);sound(284,.1);}
  if(e.type==='forkSet'){show('Fork ahead. The '+e.kind+' now leads every turn.',3.4);sound(360,.12);}
  if(e.type==='forkStow'){show('Ordinary towline restored.',2.2);}
  if(e.type==='forkBlocked'){show('Fork stopped. Make room at the bow.',3);}
  if(e.type==='cutaway'){show(e.count+' released · $'+e.loss+' lost from that freight. Sail clear before recovery.',3.8);sound(238,.12);}
  if(e.type==='beamStart'){show((e.stowing?'Stowing':'Fitting')+' the crossbeam · helm held '+e.seconds+'s.',2.6);sound(284,.12);}
  if(e.type==='beamSet'){show('Crossbeam set. Your tow is shorter, now wider. Other hooks closed.',3.2);sound(406,.14);}
  if(e.type==='beamStowed'){show('Pieces in line again. Automatic hooks resume unless set to hand only.',3.2);sound(397,.13);}
  if(e.type==='beamRefused')show('Keep clear of the bank before re-rigging.',2.6);
  if(e.type==='handoffWork'){show((e.mode==='park'?'Making the tow fast':'Taking the end')+' · helm held '+e.seconds+'s.',2);sound(290,.11);}
  if(e.type==='handoffParked'){show(e.count+' pieces moored, no pay yet. Sail clear; return to either end.',4);sound(355,.13);}
  if(e.type==='handoffJoined'){show(e.count+' pieces rehooked'+(e.back?' in reverse order':'')+'. Still needs the quay.',3.8);sound(423,.13);}
  if(e.type==='collarStart'){show('Fitting the heavy collar. Helm held for '+e.seconds+'s.',2.6);sound(265,.15);}
  if(e.type==='collarSet'){show('The '+e.kind+' swings. This heavy cast travels less far; one attempt.',3.2);sound(376,.14);}
  if(e.type==='collarMiss')show('Heavy cast missed. Rehook the '+e.kind+' at −$'+e.loss+'. Your first ticket is safe.',3.8);
  if(e.type==='cradleStart'){show('Hoisting the freight. Helm held for '+e.seconds+' seconds.',2);sound(281,.12);}
  if(e.type==='cradled'){show('Made fast on deck. Bank it as usual; it still takes a slot.',3);sound(423,.16);}
  if(e.type==='drumStart'){show(e.out?'Paying out the towline…':'Winding in the towline…',1.4);sound(315,.12);}
  if(e.type==='drumDone')show(e.reach?'First line longer by '+e.reach+' units. Leave room behind.':'First line wound in.',2.5);
  if(e.type==='grapnelOut'){show('Line out. Hold still to reel in; steer or brake to let go.',2.2);sound(312,.12);}
  if(e.type==='grapnelSlack')show('Grapnel loose. The cargo stays where the line left it.',1.8);
  if(e.type==='kedgeStart'){show('Hauling to the buoy. Steer or brake to cast loose.',2.45);sound(308,.12);}
  if(e.type==='blockOn'){show('Lead set. Steer away: your tow will round the buoy.',2.5);sound(262,.14);}
  if(e.type==='blockOff'){const what=e.why==='through'?'Lead piece through. ':e.why==='slipped'?'Block slipped. ':'Lead came free. ';show(what+(e.hauling?'Taking in spare line.':'Towing direct.'),2.1);}
  if(e.type==='turnBite'){show('Spring caught. Slip or Brake for the heading you want.',2.3);sound(284,.13);}
  if(e.type==='turnSlipped')show(e.why==='ground'?'Spring slipped at the bank.':e.why==='rope'?'Spring fouled the bank; line slipped.':'Spring slipped. You have the helm.',1.8);
  if(e.type==='lugUp')show('Lug sail up. The red pennant points downwind. Steer across it to make speed; Brake lowers sail.',3.7);
  if(e.type==='lugDown')show(e.why==='ground'||e.why==='tow'?'Lug down after contact. Motor back on.':'Lug down. Motor back on.',2);
  if(e.type==='stropArmed')show('Rock strop rigged. If this piece sticks, the tug holds and you work the winch.',2.6);
  if(e.type==='stropTight')show('Tow caught! Release steering, then left or right walks the cargo around the rock. Brake lets go.',4.7);
  if(e.type==='stropJammed')show('No room on that side. Try winding the other way.',2.1);
  if(e.type==='stropOff')show(e.why==='clear'?'Clear lead. Tug helm restored.':e.why==='spent'?'End of strop. Steer away before the tow parts.':'Rock strop stowed. Tug helm restored.',2);
  if(e.type==='ferryClip')show('Ferry wire on. Aim diagonally against the copper pennant toward the landing you want. Brake holds.',4);
  if(e.type==='ferryLoose')show(e.why==='landing'?'Opposite ferry ring. Helm free.':e.why==='line'?'Wire fouled on the bank. Helm free.':e.why==='ground'||e.why==='tow'?'Ferry bridle parted on impact.':'Ferry wire slipped. Helm free.',2.3);
  if(e.type==='guyFast')show('Guy belayed to your tug. Cast to launch. Cast again to slip it.',3);
  if(e.type==='guyOff')show(e.why==='parted'?'The check guy parted. Freight is running free.':'Check guy slipped.',2);
  if(e.type==='packetCalled')show('Pilot launch under way. Meet the red roof with freight in tow.',3);
  if(e.type==='packetNear')show('Pilot speed set. Steer to close, release to match speed; Brake falls back.',3.2);
  if(e.type==='packetAway')show(e.why==='fenders'?'Too close. The launch will try again on its next straight.':'Pilot ladder in. Full helm restored.',2.6);
  if(e.type==='pilotAboard'){show('Pilot aboard · $68 at your next safe unload.',3);sound(437,.16);}
  if(e.type==='pilotUnpaid')show('Hull hit. The launch will not pay this fare.',2.4);
  if(e.type==='sweepOn'){show('You have the tail. Left / right work the oar. Brake returns to the helm.',3);sound(315,.12);}
  if(e.type==='sweepOff')show(e.why==='tow'?'Tow changed. Back at the helm.':e.why==='bank'?'Tug struck the bank. Back at the helm.':'Back at the tug’s helm.',1.7);
  if(e.type==='leadLowered'){show('Lead down. Follow the chalk lane. Stop on the numbered cross.',3.3);sound(328,.13);}
  if(e.type==='leadReading'){show('Reading '+e.n+' in. Seal for $'+e.fee+' at home, or try the next cross.',3.1);sound(404,.14);}
  if(e.type==='leadSealed'){show('Book sealed for $'+e.fee+'. Bring the tagged freight home.',3.1);sound(445,.15);}
  if(e.type==='leadSpoiled'){show(e.why==='lane'?'Outside the sounding lane. No survey fee; your freight still sells.':e.why==='freight'?'Tagged freight lost. Survey slip void.':'Lead taken in. No survey filed.',2.8);}
  if(e.type==='pawl'){show('Changing hand. The cast is held until the pawl seats.',2.4);sound(284,.14);}
  if(e.type==='pawlDone')show('Opposite swing. Pick your release point.',2.0);
  if(e.type==='quarters'){show('Walking the load around the stern. Helm held.',2.35);sound(291,.12);}
  if(e.type==='quartered')show('Made fast on the '+(e.side<0?'port':'starboard')+' side.',2.0);
  if(e.type==='astern'){show('Dead slow astern. Steer or brake to stop.',1.9);sound(245,.11);}
  if(e.type==='benchStart'){show('Mending freight. Hold still for 2.5 seconds.',2);sound(305,.12);}
  if(e.type==='benchCancel')show('Tools stowed. No crate spent.',1.65);
  if(e.type==='benchDone'){show('Crate used. $'+e.restored+' of dents mended; '+(e.net>0?'$'+e.net+' gained':e.net<0?'$'+(-e.net)+' lost':'no change')+' on the tow bill.',3.25);sound(398,.13);}
  if(e.type==='chafe'){show('Tow close to rock. Give the marked piece room.',1.35);sound(580,.11);}
  if(e.type==='lash'){show('Lashed '+(e.side>0?'starboard (right)':'port (left)')+'. One piece only; leave room on that side.',3.5);sound(406,.12);}
  if(e.type==='unlash'){show('Back on the towline. Other freight can be hooked again.',2.5);sound(348,.12);}
  if(e.type==='stage'){show('Tail staged at the flag. No payment yet; come back for it.',3.25);sound(315,.15);}
  if(e.type==='boomFix'){show('Timber sighted. The time marks stay put when you move; meet the bundle there.',3.3);}
  if(e.type==='patch'){show('Hull patched. One point restored; the tide is still running.',3.2);sound(445,.2);}
  if(e.type==='hook'&&e.kind==='bell'){
   const paired=T.payout(s).pairBonus>0;
   show(paired?'Both bells aboard. Bank them together for +$'+T.BELL_PAIR+'.':'One brass bell aboard. Bank it for $'+e.amount+' or tow its mate for +$'+T.BELL_PAIR+'.',3.3);
   sound(paired?590:475,.23);
  }else if(e.type==='hook'&&e.kind==='drum'&&s.map.id==='cutwater'){
   show('Fuel drum aboard. Ferry Slip pays +$'+T.FERRY_FUEL+' per tow.',3.3);sound(470,.19);
  }else if(e.type==='hook'&&e.timber){show('Timber secured · $'+e.amount+'. Tow it back to Sawpit Slip.',3);sound(470,.18);
  }else if(e.type==='hook'){show(s.cargo.length===1?'Hooked $'+e.amount+'. Follow the dock arrow to cash out, or tow more.':'Hooked $'+e.amount+' in salvage.');sound(430,.16);}
  if(e.type==='hook'){
   const opt=T.deckGuide(s);if(opt&&(opt.id==='lash'||opt.id==='stage')&&!deckTips.has(opt.id)){
    deckTips.add(opt.id);show(opt.id==='lash'?'One piece hooked. Stop for Lash to carry it alongside, or keep towing.':'Stop for Stage tail to leave one piece at a buoy, or keep your whole tow.',3.4);
   }
  }
  if(e.type==='spring'){show('Spring post caught '+e.name+'. '+(s.map.sling.ax?'Brake and lead left of the jaws.':'Brake, then cast at the receiver.'),4.2);sound(370,.18);}
  if(e.type==='castLand'){show((e.precision?'Dead-centre cast: +$'+e.precision+'.':'Made the receiver.')+' Bank the $'+e.amount+' ticket at either dock.',4);sound(550,.18);}
  if(e.type==='castMiss')show('Missed the receiver. Hook the loose freight and try again.',3);
  if(e.type==='bump'){show(e.source==='pushfork'?'Bow load hit the bank. Hull hit'+(e.damage?'; tow −$'+e.damage:'')+'.':e.damage&&e.source==='hip'?'Lashed cargo hit the bank. Hull hit; tow −$'+e.damage+'.':e.damage?'Cargo dented: −$'+e.damage+' off this tow. No damage to unloaded cargo.':e.source==='hip'?'Side load struck the bank. Give the lashed side more room.':e.source==='tow'?'Hull hit by your own tow. Take wider turns.':'Hull hit. Give the rocks a wider berth.');sound(122,.2);}
  if(e.type==='snag'){if(!s.stropOn)show('Tow snagged. Swing away from the rocks.',1.6);sound(184,.14);}
  if(e.type==='lost'){show(e.pairSplit?'Bell pair lost. Rehook the loose bells to earn the pair bonus.':'Tow broke! Loose salvage can be hooked again.');sound(152,.31);}
  if(e.type==='result')resultSheet();
 }
}
function update(){
 const left=Math.max(0,Math.ceil((s.map.round||ROUND)-s.t)), tim=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
 const patch=T.patchGuide?.(s),deck=T.deckGuide(s);
 const yard=$('yardCall'),sort=T.sortingStatus(s),warp=T.kedgeOrder(s),bench=T.benchOrder(s),warrant=T.warrantStatus(s),cradle=T.cradleGuide(s),drum=T.drumGuide(s);
 const keeper=T.keeperStatus(s),tongs=T.tongsGuide(s),shunt=T.shuntGuide(s),collar=T.collarGuide(s),beam=T.crossbeamGuide(s),moor=T.handoffGuide(s),fork=T.pushForkGuide(s),cut=T.cutawayGuide(s);
 const bg=T.blockGuide(s),sw=T.sweepGuide(s),bk=T.soundingGuide(s);const turn=T.springTurnGuide(s),packet=T.packetGuide(s);const helm7=turn?.mode==='turn'?'Slip spring':packet?.mode==='meet'?'Pilot ladder':packet?.mode==='near'&&packet.ready?'Meet pilot'+(matchMedia('(pointer: coarse)').matches?'':' · L'):turn?.ready?'Catch buoy':'';const wire=T.ferryGuide(s),guy=T.guyGuide(s);const lg=T.lugGuide(s),rg=T.stropGuide(s);const order=rg?.mode==='working'?'Free snag · '+Math.ceil(rg.left)+'s':rg?.mode==='armed'?'Stow strop':lg?.up?'Lug · '+lg.word:wire?.mode==='on'?(wire.flow<.16?'Slip wire · slack':'Slip wire · tide '+wire.compass):guy?.mode==='fast'?'Check guy fast':guy?.mode==='flight'?'Check guy':guy?.ready?'Rig check guy':wire?.ready?'Board ferry wire':helm7?helm7:sw?.active?'Back to helm':bk?.mode==='work'?(bk.n?'Seal $'+bk.fee+' slip':'Sounding lead'):bk?.mode==='offer'&&bk.ready?'Sounding station':bg?.on?'Slip running line':bg?'Rig at buoy':T.pawlGuide(s)?'Spring orders':warrant?.editable?'Freight orders':fork?.ready?(fork.stowing?'Stow pusher fork':'Fit pusher fork'):cut?'Cutaway cleat':beam?.ready?(beam.stowing?'Stow crossbeam':'Rig crossbeam'):moor?.ready?(moor.mode==='park'?'Moor whole line':'Rehook moored line'):keeper?.ready?'Hook orders':collar?.ready?'Chute collar':shunt?.ready?'Exchange tail pieces':tongs?.ready?'Bell frame':cradle?.ready?'Deck cradle':bench?.ready||warp?.ready?'Buoy orders':drum?.ready?'Towline drum':T.quarterGuide(s)?.ready?'Shift alongside':sw?'Tail oar':rg?.mode==='offer'?'Rig rock strop':T.sternGuide(s)?'Helm orders':warrant&&!warrant.failed&&!warrant.paid?'Warrant '+(warrant.step+1)+'/2':sort?.editable?'Choose freight':packet?.mode==='call'?'Pilot launch':turn?.mode==='near'?'Turning buoy':moor?.mode==='take'?'Moored line':s.crossbeam&&beam?'Crossbeam':fork?'Pusher fork':wire?'Ferry landing':guy?'Check guy':lg?'Raise lug sail':'';
 yard.hidden=!order;if(order&&yard.textContent!==order)yard.textContent=order;
 document.body.toggleAttribute('data-deck-action',!!deck);
 if(slingButton){
  const enabled=Boolean(s.map.sling&&s.phase==='run'),guide=enabled&&T.castGuide?.(s);
  slingButton.hidden=!(enabled||deck);slingButton.disabled=deck?!deck.ready:!enabled||!!s.spring?.pawl||!!s.collarJob;
  const guyFlight=guy?.mode==='flight';const action=guyFlight?'Slip guy':deck?deck.label:s.collarJob?'Fitting…':s.spring?.pawl?'Changing hand':'Cast';if(slingButton.textContent!==action)slingButton.textContent=action;
  if(deck){slingButton.setAttribute('aria-label',deck.label+'. '+deck.detail);slingButton.title=deck.detail;}
  else slingButton.removeAttribute('title');
  slingButton.dataset.ready=String(Boolean(guyFlight|| (deck?deck.ready:guide?.ready)));
  const status=$('slingStatus');if(status){status.hidden=!(enabled||patch||s.map.pan&&s.phase==='run');if(enabled){
   const tickets=(s.tickets||[]).reduce((sum,t)=>sum+t.value,0);
   const centre=guide?.precisionBonus?' · Centre +$'+guide.precisionBonus:'';
   const heavy=T.collarCargo(s);
   const message=guyFlight?'Check guy running · Cast (E) slips the line':s.guyFast?'Check guy belayed to this tug · Cast to launch':guide?.collared?'Heavy cast · shorter throw · one attempt':s.collarJob?'Fitting the heavy collar…':
    tickets?'Ticket $'+tickets+(heavy?' · optional '+heavy.kind+' cast at the post':' · bank at either dock'):
    guide?.ready?(s.map.sling.ax?'Brake to slow · Cast (E) left of the jaws':'Brake to slow · Cast (E) at the receiver')+centre:guide?.detail||'Hook marked freight';
   if(status.textContent!==message)status.textContent=message;
  }}
  if(guide)slingButton.setAttribute('aria-label',guyFlight?'Slip the check guy and release the freight.':'Cast freight. '+(guide.detail||'Release the slingshot freight.'));
 }
 if(s.map.pan&&s.phase==='run'&&!patch){
  const g=T.panSounding(s),status=$('slingStatus');status.hidden=false;
  const p=s.map.pan;let witness='';
  if(g.held){
   const inside=s.cargo.reduce((n,o)=>n+Number(T.sitsOnPan(p,o)),0);
   witness=T.sitsOnPan(p,s.b)?'Tow dragging · tug on mud':'Tow dragging · '+inside+(inside===1?' crate':' crates')+' still in pan';
  }else if(!g.high&&g.inPan&&s.cargo.length)witness='Light tow clears';
  const clock=(g.high?'High water':'Low water')+' · '+g.seconds+'s to '+(g.high?'low':'high');
  // Keep the cargo count with its noun on a phone instead of stranding “2” on line one.
  if(status.textContent!==clock+witness){status.replaceChildren(clock);if(witness)status.append(document.createElement('br'),witness);}
 }
 if(patch){
  const status=$('slingStatus'),brake=matchMedia('(pointer: coarse)').matches?'Brake':'Space';
  const copy=patch.late?'Too late to patch the hull.':patch.working?'Patching hull · '+patch.left+'s left':'Hold '+brake+' '+patch.duration+'s to patch.';
  status.hidden=false;if(status.textContent!==copy)status.textContent=copy;
 }
 $('timer').textContent=tim;$('timer').classList.toggle('warning',left<=10);
 $('load').textContent=s.cargo.length+'/'+T.towLimit(s);$('value').textContent='$'+T.payout(s).total;
 $('shiftMeter').hidden=!s.map.expedition;if(s.map.expedition)$('shiftPaid').textContent='$'+s.deposited;
 $('hull').textContent='◆'.repeat(s.hull)+'◇'.repeat(3-s.hull);$('hull').setAttribute('aria-label',s.hull+' hull remaining');
 const call=T.dockCall(s), newlyDocked=call.ready&&bankButton.disabled;
 const disabled=!call.ready&&bankPress===null;
 if(bankButton.disabled!==disabled)bankButton.disabled=disabled;
 if(bankButton.textContent!==call.label)bankButton.textContent=call.label;
 // On a single voyage Banking is final. On shifts it is not. Say which
 // before the player commits, without adding a second confirmation to a timed run.
 const dockDetail=call.ready&&!s.map.expedition?call.detail+' Banking ends this voyage.':call.detail;
 const bankLabel=call.ready?call.label+'. '+dockDetail:dockDetail;
 if(bankButton.getAttribute('aria-label')!==bankLabel)bankButton.setAttribute('aria-label',bankLabel);
 if(newlyDocked)show(dockDetail,3,true);
 else if(dockNotice&&!call.ready&&s.phase==='run')show(call.detail,2);
 dockLabels();
 if(s.phase==='run'&&now>noticeUntil)$('chartNotice').hidden=true;
}
let workedDeckAt=-Infinity;
function castTow(){
 if(s.phase!=='run'||watchDlg.open)return;
 if(s.flights?.some(f=>f.check)){if(T.slipGuy(s,'hand')){events();update();}return;}
 const deck=T.deckGuide(s);
 if(deck){if(performance.now()-workedDeckAt<340)return;
  if(T.workDeck(s)){workedDeckAt=performance.now();events();update();}else show(deck.detail,2.4);return;}
 if(!s.map.sling||!T.castOff)return;
 const guidance=T.castGuide?.(s);
 if(guidance&&!guidance.ready){show(guidance.detail||'Swing the freight first.',2.8);return;}
 if(T.castOff(s)){events();update();sound(320,.14);}
}
slingButton?.addEventListener('click',castTow);
// A fold-out harbour survey, available ashore only. All marks use the
// same coordinates as the voyage. No extra clock, save or steering state.
const soundingBook={
 brine:[['Pan Road',831,454,'The marked oval dries at low water. One or two pieces cross freely; a longer line drags until its last piece clears the pan or high water returns.'],['Deep Leat',817,187,'The channel north of the salt pan keeps its depth. Take a full line around the pan without waiting, then bank it at Salt Steps.']],
 needle:[['Mending Yard',401,565,'The yard sits west of both training walls. Small local loads can return without crossing them.'],['The Foundry',1277,294,'The inner and outer gaps sit at different latitudes. A long line can snag the second wall even after the tug clears it. The south end leaves more room.']],
 cable:[['Buoy line',438,558,'The first crate and sack sit in open water near Spool Quay. Short hauls leave time to sail again.'],['Cut Ends',1486,500,'West of the outer shoals, drums and motors pay more. Leave time for the long tow back to Spool Quay.']],
 lantern:[['Lower reach',467,946,'Small stores lie south of the island chain, on the same side as Wick Landing.'],['Bell Water',824,207,'The priciest freight is north of the islands. The narrow cut is short; the eastern passage is wider. Both lead back to Wick Landing.']],
 boom:[['Shore Lane',415,671,'The marked freight near Sawpit Slip stays put. Short runs leave room for another trip.'],['Upper Boom',1210,322,'The outer timber circles the mill island. Its dotted orbit shows where it can be, not where to aim. Return to Sawpit Slip to sell.']]
};
const survey=$('surveyDialog'),surveyButton=$('surveyChart');
function foldChart(){
 if(s.phase==='run'||!map.expedition||!soundingBook[map.id]||survey.open)return;
 const notes=soundingBook[map.id],svg=$('surveyMap'),mark=(kind,attrs,parent=svg)=>{
   const node=document.createElementNS('http://www.w3.org/2000/svg',kind);
   for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
   parent.append(node);return node;
 };
 svg.replaceChildren();svg.setAttribute('viewBox','0 0 '+map.w+' '+map.h);
 svg.setAttribute('aria-label',map.name+' survey with '+map.docks[0].name+' at the west and two freight grounds.');
 $('surveyTitle').textContent=map.name;
 $('surveyHome').textContent='Unload at '+map.docks[0].name+'.';
 for(let x=0;x<map.w;x+=160)mark('path',{d:'M'+x+' 0v'+map.h,stroke:'#63827a','stroke-width':1.8});
 for(let y=0;y<map.h;y+=160)mark('path',{d:'M0 '+y+'h'+map.w,stroke:'#63827a','stroke-width':1.8});
 for(const [x,y,r] of map.rocks)mark('circle',{cx:x,cy:y,r,fill:'#dbc49a',stroke:'#384946','stroke-width':4});
 if(map.pan){const p=map.pan;mark('ellipse',{cx:p.x,cy:p.y,rx:p.rx,ry:p.ry,fill:'#9fab7133',stroke:'#e7d2a2','stroke-width':5,'stroke-dasharray':'18 10'});}
 for(const ed of map.eddies||[])mark('ellipse',{cx:ed.x,cy:ed.y,rx:ed.rx,ry:ed.ry,fill:'none',stroke:'#f8e8bd','stroke-width':6,'stroke-dasharray':'12 13'});
 const drifting=new Set((map.eddies||[]).map(e=>e.id));
 map.salvage.forEach(([x,y,v],id)=>{
  if(drifting.has(id))return;
  if(v>=100)mark('path',{d:'M'+x+' '+(y-14)+'l14 14 -14 14 -14 -14z',fill:'#f7ca65',stroke:'#2c3934','stroke-width':4});
  else mark('circle',{cx:x,cy:y,r:8,fill:'#efeacd',stroke:'#2c3934','stroke-width':3});
 });
 const dock=map.docks[0];mark('rect',{x:dock.x-16,y:dock.y-16,width:32,height:32,fill:'#fff8d9',stroke:'#173a37','stroke-width':6});
 const ring=mark('circle',{r:65,fill:'none',stroke:'#fff9d5','stroke-width':5,'stroke-dasharray':'17 9'});
 const badge=mark('g',{});mark('circle',{cx:0,cy:0,r:27,fill:'#243f3c',stroke:'#fbdfaf','stroke-width':4},badge);
 const index=mark('text',{x:0,y:2,'text-anchor':'middle','dominant-baseline':'middle','font-size':32,'font-family':'monospace','font-weight':'bold',fill:'#fff4d0'},badge);
 function select(n){
  const [,x,y,note]=notes[n];ring.setAttribute('cx',x);ring.setAttribute('cy',y);
  badge.setAttribute('transform','translate('+(x+51)+' '+(y-46)+')');index.textContent=String(n+1);
  $('surveyNote').textContent=note;
  [...$('surveyTabs').children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===n)));
 }
 [...$('surveyTabs').children].forEach((button,i)=>{button.textContent=(i+1)+'. '+notes[i][0];button.onclick=()=>select(i);});
 select(0);survey.showModal();$('surveyClose').focus({preventScroll:true});
}
surveyButton.addEventListener('click',foldChart);
$('surveyClose').addEventListener('click',()=>survey.close());
survey.addEventListener('close',()=>surveyButton.focus({preventScroll:true}));
function dockLabels(){
 $('record').textContent='$'+(T.portBest?T.portBest(progress,s.map.id):s.map.id==='gale'?progress.best:progress.reachBest);
 $('purse').textContent='$'+progress.purse;
}
function dockTitle(){
 $('recordLabel').textContent=map.id==='gale'?'DOCK RECORD':map.id==='cutwater'?'REACH RECORD':'HARBOUR RECORD';
 $('portName').textContent=map.docks[0].name.toUpperCase()+' · '+map.name.toUpperCase();
 $('harbourPicker').hidden=false;
 if(T.canSailPort&&harbourSelect.options){
  for(const option of harbourSelect.options){
   if(!T.MAPS[option.value]){option.hidden=true;option.disabled=true;continue;}
   const can=T.canSailPort(progress,option.value);
   option.hidden=false;option.disabled=!can;option.textContent=T.MAPS[option.value].name+(can?'':option.value==='brine'?' · $150 in Cable or Boomtown':option.value==='needle'?' · $250 Boomtown shift':option.value==='lantern'?' · $300 Cable shift':' · Locked');
  }
 }
 if(s.map.expedition)document.body.dataset.shift='true';else delete document.body.dataset.shift;
 if(s.map.sling)document.body.dataset.sling='true';else delete document.body.dataset.sling;
 harbourSelect.value=progress.port;
}
function readyDock(){
 $('markSlip').hidden=true;
 moorLabel(false);s=voyage();journal=null;logLink.hidden=true;result=false;noticeUntil=0;resetInput();
 if(s.map!==map)mountMap();
 delete document.body.dataset.voyage;
 for(const [id,label] of Object.entries(openingLabels))$(id).textContent=label;
 if(map.sling){
  $('sheetKicker').textContent=map.name.toUpperCase()+' · SLING CONTRACT';
  $('sheetCopy').textContent=map.summary||'Ordinary salvage banks as usual. Swing marked freight toward its receiver and press Cast to send it in. Bank the ticket from the receiving dock.';
 }
 if(map.expedition){
  $('sheetKicker').textContent=map.name.toUpperCase()+' · 90-SECOND SHIFT';
  $('sheetTitle').textContent=map.name;$('launch').textContent='Start shift';
  $('sheetCopy').textContent=map.summary;
  $('status').textContent='90 seconds · hits dent cargo · finish the shift to keep your pay';
 }
 if(map.id==='cutwater'){
  $('sheetKicker').textContent='CUTWATER REACH · SALVAGE SERVICE';
  $('sheetCopy').textContent='Either dock buys all salvage. Bring a fuel drum to Ferry Slip for an extra $'+T.FERRY_FUEL+' per tow.';
 }
 $('runCredit').textContent='';
 const destinations=map.eddies?'90 seconds · one home slip · timber counts as crated freight. Arrows show the current, not a route you have to follow.':map.expedition?'Unload at home, then go out again. '+T.towLimit(s)+' tow slots. Gold diamonds on the chart mark $100+ freight.':map.sling?map.sling.freight+' ticket · $'+map.sling.price+'. Return to either dock to collect.':map.id==='cutwater'?railNote()+(T.MAPS.slingwater?(T.canSailPort(progress,'slingwater')?' Slingwater Mill is open.':' Bank any tow here to unlock Slingwater Mill.'):''):'';
 $('contractNote').textContent=destinations;
 $('contractNote').hidden=!destinations;
 $('chartNotice').hidden=true;$('sheet').hidden=false;
 dockTitle();update();paint(s,now);
}
harbourSelect.addEventListener('change',()=>{
 if(s.phase==='run'||settingsDialog.open||shed.open)return;
 const next=harbourSelect.value;
 if(!(T.canSailPort?T.canSailPort(progress,next):['gale','cutwater'].includes(next))||next===progress.port)return;
 progress.port=next;save();readyDock();
});
function pos(e){
 const r=canvas.getBoundingClientRect();
 return {x:(e.clientX-r.left)*viewW/r.width,y:(e.clientY-r.top)*viewH/r.height};
}
function setThumb(x,y){$('thumb').style.transform='translate(-50%,-50%) translate('+Math.round(x)+'px,'+Math.round(y)+'px)';}
function resetThumb(){setThumb(0,0);}
function stickPos(e){
 const r=$('stick').getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2, len=Math.hypot(x,y), scale=len>0?Math.min(1,30/len):1;
 setThumb(x*scale,y*scale);
 return {x:x*scale/30,y:y*scale/30};
}
function register(el,mode,where){
 el.addEventListener('pointerdown',e=>{
   if(s.phase!=='run'||cursor)return;
   e.preventDefault();cursor={mode,id:e.pointerId,...where(e)};el.setPointerCapture(e.pointerId);
 });
 el.addEventListener('pointermove',e=>{if(cursor?.id===e.pointerId&&cursor.mode===mode){e.preventDefault();Object.assign(cursor,where(e));}});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,e=>{
   if(cursor?.id===e.pointerId&&cursor.mode===mode){cursor=null;resetThumb();}
 });
}
register(canvas,'chart',pos);register($('stick'),'stick',stickPos);
$('brake').addEventListener('pointerdown',e=>{e.preventDefault();braking=true;$('brake').setPointerCapture(e.pointerId);});
for(const e of ['pointerup','pointercancel','lostpointercapture'])$('brake').addEventListener(e,()=>{braking=false;});
$('brake').addEventListener('keydown',e=>{if(e.key==='Enter')braking=true;});$('brake').addEventListener('keyup',e=>{if(e.key==='Enter')braking=false;});
$('launch').addEventListener('click',begin);
const full=$('full');if(!document.fullscreenEnabled)full.hidden=true;
full.addEventListener('click',()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen().catch(()=>{});});
document.addEventListener('fullscreenchange',()=>{full.textContent=document.fullscreenElement?'Window':'Full screen';});

// Pointer release is the primary physical activation; keyboard and assistive
// click still work, but the native post-release click must not pay twice.
bankButton.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||!T.canBank(s))return;
 bankPress=e.pointerId;handledBankAt=-Infinity;
});
window.addEventListener('pointerup',e=>{
 if(e.pointerId!==bankPress)return;
 bankPress=null;
 const r=bankButton.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom)return;
 handledBankAt=performance.now();
 bank();
},true);
window.addEventListener('pointercancel',e=>{if(e.pointerId===bankPress)bankPress=null;},true);
bankButton.addEventListener('click',e=>{
 if(e.detail>0&&performance.now()-handledBankAt<400)return;
 bank();
});
function toggle(){progress.sound=!progress.sound;save();soundLabel();if(progress.sound)sound(320,.2,true);}
function soundLabel(){$('sound').textContent=progress.sound?'Sound on':'Sound off';$('sound').setAttribute('aria-label',progress.sound?'Turn sound off':'Turn sound on');}
$('sound').addEventListener('click',toggle);

const treeScreen=window.TowlineSkillTree?.create({
 mount:document.body,getRows:()=>T.skillBoard(progress),getBalance:()=>progress.purse,
 buy:id=>s.phase!=='run'&&T.buySkill(progress,id),
 onChange:()=>{save();if(s.phase==='ready')readyDock();dockLabels();renderShed();}
});
if(treeScreen){
 const button=$('openSkills');button.hidden=false;button.addEventListener('click',()=>{if(shed.open&&s.phase!=='run')treeScreen.open(button);});
}
function drawSkills(){
 if(treeScreen){$('skillBook').hidden=true;return;}
 const book=$('skillBook'),list=$('skillRows');
 if(!book||!list||!T.skillBoard)return;
 book.hidden=false;
 // Replace only on purchases/open; the helm's fast render does not rebuild this menu.
 const board=T.skillBoard(progress),rows=Array.isArray(board)?board:board.rows||[];
 const make=(tag,text='')=>{const node=document.createElement(tag);node.textContent=text;return node;};
 const items=[];
 let prevBranch='';
 const addAction=(parent,label,description,id,fn,disabled=false)=>{
  const b=make('button',label);b.type='button';b.disabled=disabled;b.setAttribute('aria-label',description);
  if(id)b.setAttribute('data-skill',id);
  b.addEventListener('click',()=>{if(!shed.open||s.phase==='run')return;const feedback=fn();if(feedback){save();dockLabels();renderShed(feedback);if(id)list.querySelector?.('[data-skill="'+id+'"]:not(:disabled)')?.focus();}});
  parent.append(b);
 };
 const learned=rows.filter(r=>r.active).length;
 $('skillSummary').textContent='Skill tree · '+learned+' active';
 for(const r of rows){
  if(r.branch!==prevBranch){const branch=make('li',r.branch);branch.className='skill-branch';items.push(branch);prevBranch=r.branch;}
  const li=make('li'),copy=make('div'),actions=make('div');actions.className='skill-actions';
  li.dataset.ranked=String(r.rank>0);
  const name=make('h3',r.name),rank=make('span','Rank '+r.rank+'/'+r.maxRank+(r.active?' · Active':''));
  rank.className='rank-meter';name.append(rank);copy.append(name);
  const info=[r.nextEffect||r.currentEffect,r.lockedReason].filter(Boolean).join(' ');
  if(info)copy.append(make('p',info));
  if(r.nextPrice!==null&&r.nextPrice!==undefined){
   const label=r.lockedReason?'Locked':r.canBuy?(r.rank?'Rank up · $':'Train · $')+r.nextPrice:'Need $'+Math.max(0,r.nextPrice-progress.purse);
   addAction(actions,label,r.name+' rank '+(r.rank+1)+': '+label,r.id,()=>T.buySkill(progress,r.id)?'Trained '+r.name+'. ':'',!r.canBuy);
  }
  li.append(copy,actions);items.push(li);
 }
 list.replaceChildren(...items);
}
function renderShed(prefix=''){
 drawMarks();
 $('shedStatus').textContent=prefix+'Purse: $'+progress.purse+' · Fitted: '+T.KIT[progress.equipped].name;
 $('contractSummary').textContent='Gale Point contracts · '+progress.contracts.length+'/2';
 drawSkills();
 $('bellJob').textContent=progress.contracts.includes('bells')?'Complete':'Open';
 $('motorJob').textContent=progress.contracts.includes('motors')?'Complete':'Open';
 for(const button of kitButtons){
  const id=button.dataset.kit, kit=T.KIT[id], fitted=progress.equipped===id;
  const owned=id==='stock'||progress.owned.includes(id), short=owned?0:Math.max(0,kit.price-progress.purse);
  const label=fitted?'Fitted':owned?'Fit':short?'Need $'+short+' more':'Buy & fit';
  button.textContent=label;
  button.setAttribute('aria-label',kit.name+': '+label+(!owned&&!short?' for $'+kit.price:''));
  button.setAttribute('aria-disabled',String(fitted||short>0));
 }
}
shedButton.addEventListener('click',()=>{
 if(s.phase==='run'||shed.open||settingsDialog.open)return;
 renderShed();shed.showModal();$('closeShed').focus();
});
$('closeShed').addEventListener('click',()=>shed.close());
for(const button of kitButtons)button.addEventListener('click',()=>{
 if(!shed.open||s.phase==='run')return;
 const id=button.dataset.kit, buying=id!=='stock'&&!progress.owned.includes(id);
 if(!T.outfit(progress,id))return;
 save();dockLabels();renderShed(buying?'Bought and fitted for $'+T.KIT[id].price+'. ':'');
});
shed.addEventListener('close',()=>shedButton.focus({preventScroll:true}));

function settingsStage(confirming){
 $('settingsTitle').textContent=confirming?'Are you sure?':'Settings';
 $('settingsCopy').textContent=confirming?'This erases your purse, equipment, skills, records, achievements, and harbour contracts. You can’t undo it. Your sound setting stays the same.':'Start over with an empty purse, no equipment or skills, and fresh dock records. Achievements and harbour contracts reset. Your sound setting won’t change.';
 $('settingsActions').hidden=confirming;$('restartActions').hidden=!confirming;
}
settingsButton.addEventListener('click',()=>{
 if(s.phase==='run'||settingsDialog.open||shed.open)return;
 settingsStage(false);settingsDialog.returnValue='';settingsDialog.showModal();$('closeSettings').focus();
});
$('closeSettings').addEventListener('click',()=>settingsDialog.close('cancel'));
$('requestRestart').addEventListener('click',()=>{
 settingsStage(true);$('cancelRestart').focus();
});
$('cancelRestart').addEventListener('click',()=>settingsDialog.close('cancel'));
settingsDialog.addEventListener('cancel',e=>{
 e.preventDefault();settingsDialog.close('cancel');
});
for(const dialog of [settingsDialog,shed])dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const {left,right,top,bottom}=dialog.getBoundingClientRect();
 if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)dialog.close('cancel');
});
$('confirmRestart').addEventListener('click',()=>{
 if(!settingsDialog.open||$('restartActions').hidden||s.phase==='run')return;
 helmSeen=false;try{localStorage.removeItem(helmKey);}catch{}
 progress=T.restartProgress(progress);save();readyDock();settingsDialog.close('restart');
});
settingsDialog.addEventListener('close',()=>{
 (settingsDialog.returnValue==='restart'?$('launch'):settingsButton).focus({preventScroll:true});
});

window.addEventListener('keydown',e=>{
 if(watchDlg.open){
  if(e.code==='KeyP'&&!e.altKey&&!e.metaKey&&!e.ctrlKey){e.preventDefault();if(!e.repeat){if(!$('watchExitPanel').hidden)exitPanel(false);else resumeWatch();}}
  return;
 }
 if(s.phase==='run'&&(e.code==='Escape'||e.code==='KeyP')&&!e.altKey&&!e.metaKey&&!e.ctrlKey){
  e.preventDefault();if(!e.repeat)holdWatch();return;
 }
 if(survey.open||settingsDialog.open||shed.open||logDlg.open||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.target.closest?.('select,input,textarea,summary,[contenteditable]'))return;
 if(e.code==='KeyL'&&s.phase==='run'){
  const p=T.packetGuide(s);
  if(p&&(p.mode==='call'||p.mode==='meet'||p.ready)){
   e.preventDefault();
   if(!e.repeat&&T.requestYard(s,'pilotLadder')){events();update();}
  }
  return;
 }
 if(!STOP.includes(e.code))return;
 if(e.code==='Enter'&&e.target.closest?.('button,a')&&e.target!==$('launch')&&e.target!==$('bank'))return;
 if(e.code==='Space'&&e.target.closest?.('a,button')&&document.activeElement!==$('brake'))return;
 e.preventDefault();
 if(e.code==='Enter'){if(!e.repeat){if(s.phase==='run')bank();else begin();}return;}
 if(e.code==='KeyE'){if(!e.repeat)castTow();return;}
 if(e.code==='KeyR'){if(s.phase==='over'&&!e.repeat)begin();return;}
 if(!e.repeat)keys.add(e.code);
});
window.addEventListener('keyup',e=>keys.delete(e.code));
function resetInput(){keys.clear();cursor=null;braking=false;bankPress=null;acc=0;oldTime=performance.now();resetThumb();}
function interruptWatch(){if(s.phase==='run')holdWatch();else resetInput();}
window.addEventListener('blur',interruptWatch);
document.addEventListener('visibilitychange',()=>{if(document.hidden)interruptWatch();else resetInput();});
function frame(t){
 now=t/1000;
 if(!document.hidden&&!watchDlg.open){
  acc+=Math.min(.09,Math.max(0,(t-oldTime)/1000));
  while(acc>=1/60){if(!moored||steerToLeave())T.step(s,1/60,input());acc-=1/60;}
  if(s.phase==='run')sampleLog();
  events();paint(s,now);if(now>=uiAt){update();uiAt=now+.075;}
 }
 oldTime=t;requestAnimationFrame(frame);
}
mountMap();soundLabel();readyDock();requestAnimationFrame(frame);
})();
