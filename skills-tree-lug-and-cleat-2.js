/* Towline · boatyard rigging chart. Progress and prices belong to the engine. */
(function (scope) {
  'use strict';
  const ns='http://www.w3.org/2000/svg', money=n=>'$'+Number(n||0).toLocaleString('en-US'),
    rank=n=>['–','I','II','III','IV','V'][n]||String(n);
  const icons={
    brake:'M4 15h13l3-7M7 15v3m7-3v3M6 11l9-5m-2 0h4v4',
    snub:'M6 6h12M6 18h12M8 6v12m8-12v12M8 9l8 2m-8 1 8 2m-8 1 8 2',
    helm:'M3 17h9l4-5 4 2-4 5H5M15 12V5l4 1-4 3',
    pilot:'M12 12C8 10 8 5 10 3c4 0 5 7 2 9Zm0 0c4-2 8 0 9 3-1 4-8 2-9-3Zm0 0c0 5-4 8-7 7-3-3 2-7 7-7Z',
    hook:'M9 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm2 2v8c0 5 7 6 9 1l1-5-4 3',
    clutch:'M3 8h6v8H3m18-8h-6v8h6M9 10h6m-6 4h6M4 5v14m16-14v14',
    rack:'M3 17h18M5 17l1 3h12l2-3M4 16V9h7v7m2 0V9h7v7M6 12h3m6 0h3',
    bond:'M6 3h10l3 3v14H6ZM9 8h6m-6 3h4m0 4 2 2 4-5',
    fender:'M9 4h6l1 4 2 3v6l-3 3H9l-3-3v-6l2-3Zm-3 8h12m-12 3h12',
    screw:'M12 4v16m-3-12 3-4 3 4M5 10l-2 2 2 2m14-4 2 2-2 2M3 12h18',
    recovery:'M9 8a4 4 0 1 1 0 8H6a3 3 0 0 1 0-6h2m13 3-3 3-3-3m3 3v-6',
    chalk:'M4 6v12m16-12v12M4 8h16M4 16h16m-8-6v4m-2-2h4',
    manifest:'M5 3h11l3 4v14H5Zm3 6h2m3 0h3m-8 4h2m3 0h3m-8 4h2m3 0h3',
    berth:'M3 17h18M5 13l2 3h10l4-5h-7L9 8H6v5m12-8v4m-2-2 2 2 2-2',
    backhaul:'M3 8h16m-3-3 3 3-3 3M21 16H5m3-3-3 3 3 3',
    hawser:'M3 7h4l10 10h4M3 17h4L17 7h4M7 9v6m10-6v6',
    slack:'M3 6h4c4 0 1 10 5 10h2c4 0 1-10 5-10h2M9 20h6',
    feather:'M5 18 16 7m-4 12 5-5c3-3 2-7 2-10-4 0-8 2-9 5l-1 4m-3 5h5',
    pansling:'M3 19h18M5 15h14M6 6h4v6H6Zm8 2h4v4h-4ZM3 5l2 10M21 5l-2 10',
    hip:'M3 9h10l3 4-3 4H3l-1-4Zm3-5h9l3 3-2 2M5 8l4 4m4-4-3 4',
    leads:'M3 18l4-5 3 3m2-6 3-4 3 2m-3 9 4-4 2 2M6 8v1m4 2v1',
    laybuoy:'M9 18h7l-2-5h-3Zm3-5V3l7 3-7 3M3 20l3-1 3 1m7 0 3-1 2 1',
    almanac:'M3 18c2-6 5-9 10-10m3-1 3-1-1 3M4 16l5 3m-4-6 6 3m4-3 5 2m-3-4 4 1',
    lugrig:'M4 19h14l3-3H5ZM11 4v12m-5-2 5-10 8 3-3 7H6m5-10 5 10',
    rockstrop:'M4 16l3-7 6-3 5 4 2 7H4Zm0-4c-2-6 6-9 10-8m2 1 3 1-1-3M8 19l-2 2m11-2 2 2',
    ferrybridle:'M3 18 21 7M4 19v-6m15-4V3m0 1 3 2-3 1M8 13l4 2 4-2-4-2-4 2Zm4-2 2-5',
    checkguy:'M3 17h8l3-3H5ZM9 14l7-7m-2 1 4-3m-1 3 2-1m-2-3 1-2m-4 2 1-2M18 10l3 4',
    buoyturn:'M4 15l5 3 4-3-3-2-6 2Zm6-2 4-6m1-3v6m-3-4h7m-1 8a6 6 0 0 1-3 5m1-3-1 3 3-1',
    pilotladder:'M2 16l6 2 3-3H4Zm13-8 5 1 2-3-5-1-2 3Zm-5 7 6-8m-3 9 6-8m-7 5 3 2m-1-5 3 2',
    sweepoar:'M3 17h13l4-5h-6l-2-3H6l-3 8Zm5-7L18 3m-2 1 3-2 2 2-3 3',
    soundlead:'M6 4c4-3 6 1 4 4l-2 4-2 6h5l-2-6M14 7h6m-6 4h4m-4 4h6m-6 4h4',
    block:'M4 7h6l3-3 5 5-3 4v4m-10-3 3-2 2-4m5 7 4 5m-8-8a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    backwind:'M5 16a7 7 0 1 1 12 1m-4-1 5 2 2-5M9 9l3 4 3-4',
    quarter:'M5 6h10l4 3-4 3H5ZM5 9c-5 5 1 12 7 10m1-3 4 2-3 4',
    sternway:'M19 7H7l4-4M7 7l4 4m7 6H5l4-4m-4 4 4 4',
    kedge:'M3 6h8m-7 4h6m-4-6v8m4-8v8m-2 0v4q0 4 4 4h3q4 0 4-4v-4m-3 3 3-3 3 3',
    chafe:'M2 17c3-5 5-6 8-4s4 1 6-2m-9 1 1 4m3-4 1 3m3-8 3-4 3 5m-3 1v1',
    sorting:'M3 5h18M6 5v11q1 3 3 0v-2m4-9v8q1 3 3 0v-2m3-6v5m-5 10h7m-3-3 3 3-3 3',
    cooper:'M3 16h18m-16 0v5m14-5v5M5 14l5-6 3 2-4 4m2-8 2-2 5 4-2 2Zm3 8h5',
    grapnel:'M3 19C4 11 10 9 15 8m0 0 5 2-1-5m-4 3 2 6 4-3',
    cradle:'M3 12h18l-2 6H6Zm3 5v2h6v-5H6Zm4-3 1-2 1 2m2 2h4',
    drumline:'M3 12h4m10 0h4M8 7v10m8-10v10m-6-9 4 2m-4 0 4 2m-4 0 4 2m-4 0 4 2',
    keeper:'M12 3v7m-3-5h6m-3 5v4a4 4 0 0 0 8 0v-2m-3 1v-3h4',
    tongs:'M5 3l14 18M19 3 5 21m3-14-3 3m11-3 3 3m-7 0v6',
    shunt:'M3 8h5c3 0 5 8 8 8h5m-3-3 3 3-3 3M3 16h5m3-4c2-4 4-4 5-4h5m-3-3 3 3-3 3',
    crossbeam:'M3 10h18m-14 0V5H4v12h3v-7m10 0V5h3v12h-3v-7M12 10v11',
    handoff:'M3 18h18M8 18v-6h8v6m-4-6V3m-3 4 3 3 3-3M5 4H3v8h2m14-8h2v8h-2',
    collar:'M6 3v5m12-5v5M6 8H4v4a8 8 0 0 0 16 0V8h-2M9 12a3 3 0 0 0 6 0',
    warrant:'M6 4h12v15l-3-2-3 2-3-2-3 2Zm3 4h6m-6 3h6',
    pushfork:'M4 12h9m0-5v10m4-12v14m-4-7h3m3 0h3',
    cutcleat:'M4 17 9 12m4-4 5-5M4 7l4 4m5 3 5 5m-9-2 6-9',
    patch:'M5 6h14v12H5ZM8 9l2 2m4-2 2 2m-8 2 2 2m4-2 2 2'
  };
  function el(t,c,word){const e=document.createElement(t); if(c)e.className=c;if(word!==undefined)e.textContent=word;return e;}
  function svg(t,attributes={}){const e=document.createElementNS(ns,t);for(const [k,v] of Object.entries(attributes))e.setAttribute(k,v);return e;}
  function icon(id){const e=svg('svg',{viewBox:'0 0 24 24','aria-hidden':'true',focusable:'false'});e.append(svg('path',{d:icons[id]||'M4 12h16m-8-8v16',fill:'none',stroke:'currentColor','stroke-width':'1.65','stroke-linecap':'round','stroke-linejoin':'round'}));return e;}
  function button(c,label){const e=el('button',c,label);e.type='button';return e;}
  // Leaves receive equal chart width; each parent sits over its descendants.
  function layout(rows){
    const byId=new Map(rows.map(r=>[r.id,r])), coords=new Map(),children=new Map();
    for(const r of rows){if(byId.has(r.needs)){const arr=children.get(r.needs)||[];arr.push(r);children.set(r.needs,arr);}}
    let leaves=0, maxD=0;
    function walk(r,d){const k=children.get(r.id)||[];let x;
      if(!k.length)x=leaves++ +.5;
      else {const xs=k.map(c=>walk(c,d+1));x=(xs[0]+xs[xs.length-1])/2;}
      maxD=Math.max(maxD,d);coords.set(r.id,{x,d});return x;}
    rows.filter(r=>!byId.has(r.needs)).forEach(r=>walk(r,0));
    for(const pt of coords.values())pt.x=pt.x*100/leaves;
    return {coords,levels:maxD+1,leaves};
  }
  const state=r=>r.active?(r.rank===r.maxRank?'Mastered':'Active'):r.lockedReason?'Locked':r.canBuy?'Trainable':'Save up';
  function create({mount=document.body,getRows,getBalance,buy,onChange}){
    const dlg=el('dialog','tl-tree'), wrap=el('div','tl-tree-wrap');
    dlg.setAttribute('aria-label','Rigging chart: skill tree');
    const top=el('header','tl-tree-head'), identity=el('div','tl-tree-id');
    identity.append(el('p','tl-tree-kicker','TOWLINE  /  BOAT SHED'),el('h2','','Rigging chart'));
    const back=button('tl-tree-back','‹  Boat shed'); back.setAttribute('aria-label','Back to Boat Shed');
    const funds=el('div','tl-tree-purse');funds.append(el('small','','PURSE'));
    const val=el('b');funds.append(val);top.append(back,identity,funds);
    const body=el('div','tl-tree-body'),pane=el('div','tl-tree-map'),sw=el('div','tl-tree-switches');
    sw.setAttribute('role','group');sw.setAttribute('aria-label','Choose a branch');
    const chart=el('div','tl-tree-chart');chart.setAttribute('role','group');
    const detail=el('section','tl-tree-detail'), status=el('div','tl-tree-status');
    status.setAttribute('role','status');status.setAttribute('aria-live','polite');
    const note=el('p','tl-tree-note');
    pane.append(sw,chart);body.append(pane,detail);wrap.append(top,note,body,status);dlg.append(wrap);mount.append(dlg);
    let section='',selected='',opener=null,rows=[],buttons=new Map();
    const get=()=>{const a=getRows();return Array.isArray(a)?a:a.rows||[];};
    function render(){
      rows=get(); const branches=[...new Set(rows.map(r=>r.branch))];
      if(!branches.includes(section))section=(rows.find(r=>r.active)||rows[0])?.branch;
      const visible=rows.filter(r=>r.branch===section);
      const r=visible.find(r=>r.id===selected)||visible.find(r=>r.active)||visible[0];
      selected=r?.id;val.textContent=money(getBalance());
      const activeCount=rows.filter(r=>r.active).length;
      note.textContent='All trained skills work together. '+activeCount+' of '+rows.length+' active.';
      sw.replaceChildren();branches.forEach((s,i)=>{const b=button('tl-tree-switch');b.append(el('small','','0'+(i+1)),document.createTextNode(s));
        b.setAttribute('aria-pressed',String(s===section));
        b.addEventListener('click',()=>{if(s!==section){section=s;selected=null;render();sw.children[i].focus({preventScroll:true});}});sw.append(b);});
      chart.replaceChildren();buttons=new Map(); if(!r){detail.replaceChildren(el('h3','','No skills available'));return;}
      const {coords,levels,leaves}=layout(visible);
      chart.style.setProperty('--tiers',levels);
      chart.style.setProperty('--lane',(100/leaves)+'%');
      chart.setAttribute('aria-label',section+' skill connections');
      const wires=svg('svg',{'aria-hidden':'true',viewBox:'0 0 100 '+levels*100,preserveAspectRatio:'none',class:'tl-tree-wires'});
      for(const q of visible){const from=coords.get(q.needs),to=coords.get(q.id);if(!from||!to)continue;
        const y=from.d*100+43,z=to.d*100+43,mid=(y+z)/2+18;
        const path=svg('path',{d:'M'+from.x+' '+y+'V'+mid+'H'+to.x+'V'+z,fill:'none','vector-effect':'non-scaling-stroke',class:q.lockedReason?'':'tl-tree-wire-live'});
        wires.append(path);}
      chart.append(wires);
      for(const q of visible){const p=coords.get(q.id);if(!p)continue;
        const b=button('tl-tree-node');b.style.left=p.x+'%';b.style.top=((p.d+.43)*100/levels)+'%';
        b.dataset.skillNode=q.id;b.dataset.state=state(q);b.setAttribute('aria-pressed',String(q.id===selected));
        b.setAttribute('aria-label',q.name+', '+state(q)+', rank '+q.rank+' of '+q.maxRank);
        const mark=el('span','tl-tree-mark');mark.append(icon(q.id));
        b.append(mark,el('strong','',q.name),el('span','tl-tree-node-state',state(q)+(q.rank?' · '+rank(q.rank):'')));
        const select=ev=>{selected=q.id;for(const [id,node] of buttons)node.setAttribute('aria-pressed',String(id===selected));drawDetails(q);if(ev.detail>0&&matchMedia('(max-width:680px)').matches)detail.scrollIntoView({block:'start',behavior:'instant'});};
        b.addEventListener('click',select);
        b.addEventListener('keydown',ev=>{const list=visible.map(a=>a.id),i=list.indexOf(q.id);
          const dest=ev.key==='ArrowLeft'||ev.key==='ArrowUp'?list[i-1]:ev.key==='ArrowRight'||ev.key==='ArrowDown'?list[i+1]:null;
          if(dest){ev.preventDefault();buttons.get(dest).focus();buttons.get(dest).click();}});
        buttons.set(q.id,b);chart.append(b);}
      drawDetails(r);
    }
    function drawDetails(r){
      detail.replaceChildren();detail.setAttribute('aria-label',r.name+' skill details');
      const id=el('p','tl-tree-kicker',r.branch.toUpperCase()+'  /  SKILL '+String(rows.indexOf(r)+1).padStart(2,'0'));
      const title=el('h3','',r.name), stamp=el('div','tl-tree-ranks');
      stamp.append(el('strong','',state(r)),document.createTextNode('Rank '+r.rank+' of '+r.maxRank));
      detail.append(id,title,stamp);
      const line=(label,txt)=>{if(!txt)return;const a=el('p','tl-tree-line');a.append(el('span','',label),document.createTextNode(txt));detail.append(a);};
      if(r.currentEffect)line(r.active?'On your boat':'At your rank',r.currentEffect);
      if(r.nextEffect)line('Rank '+rank(r.rank+1),r.nextEffect);
      if(r.lockedReason)line('To unlock',r.lockedReason.replace(/^Needs /,''));
      else if(r.requirements)line('Prerequisites met',r.requirements);
      if(!r.lockedReason&&r.shortfall>0)line('Still needed',money(r.shortfall)+' in banked freight.');
      const mapLink=button('tl-tree-map-link','↑ Back to fitting on chart');
      mapLink.addEventListener('click',()=>{const b=buttons.get(r.id);b?.scrollIntoView({block:'center',behavior:'instant'});b?.focus({preventScroll:true});});
      detail.append(mapLink);
      const actions=el('div','tl-tree-actions');detail.append(actions);
      const act=(s,name,fn,dis=false)=>{
        const b=button('tl-tree-action',s);b.dataset.stage=name;b.disabled=dis;
        b.addEventListener('click',()=>{if(!fn())return;onChange?.();render();
          const fresh=rows.find(a=>a.id===r.id);
          status.textContent='Trained '+r.name+' to rank '+rank(fresh.rank)+'. It’s active.';
          const next=detail.querySelector('[data-stage="'+name+'"]:not(:disabled)')||detail.querySelector('button:not(:disabled)')||buttons.get(r.id);next?.focus({preventScroll:true});
        });actions.append(b);};
      if(r.nextPrice!==null&&r.nextPrice!==undefined)act(r.lockedReason?'Locked · '+money(r.nextPrice):((r.rank?'Train rank '+rank(r.rank+1):'Train rank I')+' · '+money(r.nextPrice)),'train',()=>buy(r.id),!r.canBuy);
    }
    back.onclick=()=>dlg.close();
    dlg.addEventListener('close',()=>{if(opener?.isConnected)opener.focus({preventScroll:true});});
    return {open(trigger){if(dlg.open)return;opener=trigger||document.activeElement;status.textContent='';
      render();dlg.showModal();dlg.scrollTop=0;back.focus({preventScroll:true});},
      close(){if(dlg.open)dlg.close();},isOpen(){return dlg.open;},refresh(){if(dlg.open)render();}};
  }
  scope.TowlineSkillTree=Object.freeze({create});
})(typeof window==='undefined'?globalThis:window);
