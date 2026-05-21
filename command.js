/* =============================================================
   command.js — CINEMATIC COMMAND-CENTER LAYER
   Boot · HUD · tactical globe · ticker · DEFCON · ambient audio ·
   AI assistant · emergency simulator · command widgets
   Layers on top of script.js + fx.js without breaking them.
   ============================================================= */
(function(){
  'use strict';
  const $  = (s,r=document)=>r.querySelector(s);
  const $$ = (s,r=document)=>Array.from(r.querySelectorAll(s));
  const rand=(a,b)=>Math.random()*(b-a)+a;
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  /* ========== 1 · CINEMATIC BOOT SEQUENCE ========== */
  function boot(){
    if($('#cc-boot'))return;
    const el=document.createElement('div');
    el.id='cc-boot';
    el.innerHTML=`
      <div class="cc-boot-emblem">🛡️</div>
      <div class="cc-boot-title">DIGITAL <b>SURVIVAL</b> COMPANION</div>
      <div class="cc-boot-log" id="cc-boot-log"></div>
      <div class="cc-boot-bar"><i id="cc-boot-bar"></i></div>
      <button class="cc-boot-skip" id="cc-boot-skip">SKIP ▶</button>`;
    document.body.appendChild(el);
    const log=$('#cc-boot-log'), bar=$('#cc-boot-bar');
    const lines=[
      ['> INITIALIZING SURVIVAL NETWORK','cy'],
      ['  ███████ booting kernel modules ... ','warn'],
      ['> CONNECTING TO EMERGENCY SATELLITES','cy'],
      ['  uplink 47 birds acquired ... [OK]','ok'],
      ['> ESTABLISHING SECURE CONNECTION','cy'],
      ['  AES-256 handshake ... SECURE CONNECTION ESTABLISHED [OK]','ok'],
      ['> SYNCING REAL-TIME DISASTER FEEDS (USGS · RELIEFWEB)','cy'],
      ['  data streams online ... [OK]','ok'],
      ['> MONITORING 194 REGIONS','cy'],
      ['> THREAT DETECTION ACTIVE','warn'],
      ['> SYSTEM ONLINE — WELCOME, OPERATOR','ok'],
    ];
    let done=false;
    function finish(){
      if(done)return; done=true;
      el.classList.add('glitch-out');
      setTimeout(()=>{ el.classList.add('gone'); },480);
      setTimeout(()=>{ el.remove(); document.body.classList.add('cc-ready'); },1100);
    }
    $('#cc-boot-skip').addEventListener('click',finish);
    // Fail-safe: never trap the user
    const hardStop=setTimeout(finish,7000);
    let i=0;
    function next(){
      if(i>=lines.length){ clearTimeout(hardStop); setTimeout(finish,650); return; }
      const [txt,cls]=lines[i];
      const div=document.createElement('div');
      div.className='ln '+cls;
      log.appendChild(div);
      requestAnimationFrame(()=>div.classList.add('show'));
      // typewriter
      let c=0;
      (function type(){
        div.innerHTML=esc(txt.slice(0,c))+'<span class="cur"></span>';
        if(c<txt.length){ c++; setTimeout(type, txt.length>40?9:22); }
        else{ div.textContent=txt; i++; bar.style.width=Math.min(100,(i/lines.length)*100)+'%';
          // keep log scrolled
          log.scrollTop=log.scrollHeight;
          setTimeout(next, rand(120,300)); }
      })();
    }
    next();
  }

  /* ========== 2 · HUD OVERLAY + CURSOR ========== */
  function hud(){
    if($('#cc-hud'))return;
    const hud=document.createElement('div');
    hud.id='cc-hud';
    hud.innerHTML=`<div class="corner tl"></div><div class="corner tr"></div>
      <div class="corner bl"></div><div class="corner br"></div>
      <div class="scan"></div><div class="vig"></div>
      <div class="edge-tag left">DSC · TACTICAL OPS</div>
      <div class="edge-tag right">SECURE · LIVE</div>`;
    document.body.appendChild(hud);

    if(!matchMedia('(hover:none)').matches){
      const cur=document.createElement('div');
      cur.id='cc-cursor'; cur.innerHTML='<div class="ring"></div>';
      document.body.appendChild(cur);
      document.body.classList.add('cc-cursor-on');
      let tx=0,ty=0,x=0,y=0;
      addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;});
      (function loop(){ x+=(tx-x)*.18; y+=(ty-y)*.18;
        cur.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;
        requestAnimationFrame(loop); })();
    }
  }

  /* ========== 3 · HERO TACTICAL GLOBE CANVAS ========== */
  function heroGlobe(){
    const hero=$('#page-home .hero-section');
    if(!hero||hero.querySelector('.cc-hero-canvas'))return;
    const cv=document.createElement('canvas');
    cv.className='cc-hero-canvas';
    hero.insertBefore(cv,hero.firstChild);
    const ctx=cv.getContext('2d');
    const dpr=Math.min(2,window.devicePixelRatio||1);
    let W=0,H=0,cx=0,cy=0,R=0;
    const stars=[], sats=[], pulses=[];
    function resize(){
      const r=hero.getBoundingClientRect();
      W=r.width; H=r.height; cv.width=W*dpr; cv.height=H*dpr;
      cv.style.width=W+'px'; cv.style.height=H+'px';
      ctx.setTransform(dpr,0,0,dpr,0,0);
      cx=W*0.72; cy=H*0.5; R=Math.min(W,H)*0.34;
      stars.length=0;
      for(let i=0;i<90;i++) stars.push({x:rand(0,W),y:rand(0,H),r:rand(.4,1.6),a:rand(.2,.8),tw:rand(0,Math.PI*2)});
      sats.length=0;
      for(let i=0;i<5;i++) sats.push({rad:R*rand(1.15,1.7),sp:rand(.15,.4)*(Math.random()<.5?1:-1),ph:rand(0,Math.PI*2),tilt:rand(-.5,.5),col:[ '#00e5ff','#18ff8e','#ff6b00','#2f81ff','#ffb020'][i%5]});
    }
    function blip(){ pulses.push({x:cx+rand(-R,R)*.8,y:cy+rand(-R,R)*.8,r:2,max:rand(34,70),col:['#18ff8e','#ff6b00','#ff2d55'][Math.floor(rand(0,3))],a:1}); }
    let t=0, lastBlip=0;
    function frame(ts){
      t+=0.01;
      ctx.clearRect(0,0,W,H);
      // stars
      stars.forEach(s=>{ const a=s.a*(0.6+0.4*Math.sin(t*2+s.tw));
        ctx.fillStyle=`rgba(180,220,255,${a})`; ctx.fillRect(s.x,s.y,s.r,s.r); });
      // faint grid
      ctx.strokeStyle='rgba(60,120,180,.06)'; ctx.lineWidth=1;
      for(let gx=0;gx<W;gx+=44){ ctx.beginPath();ctx.moveTo(gx,0);ctx.lineTo(gx,H);ctx.stroke(); }
      for(let gy=0;gy<H;gy+=44){ ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(W,gy);ctx.stroke(); }
      // globe outer glow
      const g=ctx.createRadialGradient(cx,cy,R*.2,cx,cy,R*1.3);
      g.addColorStop(0,'rgba(0,229,255,.10)'); g.addColorStop(1,'rgba(0,229,255,0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,cy,R*1.3,0,7); ctx.fill();
      // sphere outline
      ctx.strokeStyle='rgba(0,229,255,.4)'; ctx.lineWidth=1.4;
      ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.stroke();
      // parallels
      ctx.strokeStyle='rgba(0,229,255,.16)'; ctx.lineWidth=1;
      for(let k=-3;k<=3;k++){ const ry=R*Math.cos(k*0.42); const yy=cy+R*Math.sin(k*0.42);
        ctx.beginPath(); ctx.ellipse(cx,yy,Math.abs(ry),Math.abs(ry)*.18,0,0,Math.PI*2); ctx.stroke(); }
      // meridians (rotating)
      for(let m=0;m<6;m++){ const ph=t*0.5+m*Math.PI/6; const rx=Math.abs(R*Math.cos(ph));
        ctx.strokeStyle=`rgba(0,229,255,${0.05+0.12*Math.abs(Math.sin(ph))})`;
        ctx.beginPath(); ctx.ellipse(cx,cy,rx,R,0,0,Math.PI*2); ctx.stroke(); }
      // radar sweep
      ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.clip();
      const sweep=ctx.createConicGradient ? ctx.createConicGradient(t*1.4,cx,cy):null;
      if(sweep){ sweep.addColorStop(0,'rgba(24,255,142,.28)'); sweep.addColorStop(.12,'rgba(24,255,142,0)'); sweep.addColorStop(1,'rgba(24,255,142,0)');
        ctx.fillStyle=sweep; ctx.fillRect(cx-R,cy-R,R*2,R*2);
      } else { ctx.save(); ctx.translate(cx,cy); ctx.rotate(t*1.4);
        const lg=ctx.createLinearGradient(0,0,R,0); lg.addColorStop(0,'rgba(24,255,142,.28)'); lg.addColorStop(1,'rgba(24,255,142,0)');
        ctx.fillStyle=lg; ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,R,-.5,0); ctx.closePath(); ctx.fill(); ctx.restore(); }
      ctx.restore();
      // sweep line
      ctx.save(); ctx.translate(cx,cy); ctx.rotate(t*1.4);
      ctx.strokeStyle='rgba(24,255,142,.6)'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(R,0); ctx.stroke(); ctx.restore();
      // pulses
      if(ts-lastBlip>1400){ blip(); lastBlip=ts; }
      for(let i=pulses.length-1;i>=0;i--){ const p=pulses[i]; p.r+=0.8; p.a=1-p.r/p.max;
        if(p.a<=0){ pulses.splice(i,1); continue; }
        ctx.strokeStyle=p.col.replace(')',`,${p.a})`).replace('rgb','rgba');
        ctx.strokeStyle=hexA(p.col,p.a); ctx.lineWidth=1.5;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.stroke();
        ctx.fillStyle=hexA(p.col,Math.min(1,p.a+.2)); ctx.beginPath(); ctx.arc(p.x,p.y,2,0,7); ctx.fill(); }
      // satellites
      sats.forEach(s=>{ s.ph+=s.sp*0.02; const ang=s.ph;
        const px=cx+Math.cos(ang)*s.rad; const py=cy+Math.sin(ang)*s.rad*0.45+Math.sin(ang)*s.tilt*20;
        // trail
        for(let k=1;k<=6;k++){ const a2=ang-k*0.05*Math.sign(s.sp);
          const tx=cx+Math.cos(a2)*s.rad, ty=cy+Math.sin(a2)*s.rad*0.45+Math.sin(a2)*s.tilt*20;
          ctx.fillStyle=hexA(s.col,0.12*(1-k/6)); ctx.beginPath(); ctx.arc(tx,ty,1.6,0,7); ctx.fill(); }
        ctx.fillStyle=s.col; ctx.shadowColor=s.col; ctx.shadowBlur=10;
        ctx.beginPath(); ctx.arc(px,py,2.4,0,7); ctx.fill(); ctx.shadowBlur=0; });
      // scan line down whole hero
      const sy=(t*60)%H;
      ctx.fillStyle='rgba(0,229,255,.05)'; ctx.fillRect(0,sy,W,2);
      requestAnimationFrame(frame);
    }
    function hexA(hex,a){ const h=hex.replace('#',''); const n=parseInt(h,16);
      return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${Math.max(0,Math.min(1,a))})`; }
    new ResizeObserver(resize).observe(hero);
    resize(); requestAnimationFrame(frame);

    // Hero readout chips
    const ht=$('#page-home .hero-text');
    if(ht&&!ht.querySelector('.cc-hero-readout')){
      const ro=document.createElement('div');
      ro.className='cc-hero-readout';
      ro.innerHTML=`
        <span class="cc-chip"><span class="d"></span> SYSTEM ONLINE</span>
        <span class="cc-chip"><span class="d"></span> 194 REGIONS MONITORED</span>
        <span class="cc-chip warn"><span class="d"></span> THREAT DETECTION ACTIVE</span>
        <span class="cc-chip red"><span class="d"></span> <span id="cc-quake-chip">SCANNING…</span></span>`;
      const desc=ht.querySelector('.hero-desc');
      (desc||ht).insertAdjacentElement(desc?'afterend':'beforeend',ro);
    }
  }

  /* ========== 4 · GLOBAL EVENTS TICKER (real USGS) ========== */
  async function ticker(){
    const home=$('#page-home .h-page-inner');
    if(!home||$('.cc-ticker'))return;
    const box=document.createElement('div');
    box.className='cc-ticker';
    box.innerHTML='<div class="cc-ticker-track" id="cc-ticker-track"></div>';
    const heroSec=$('#page-home .hero-section');
    if(heroSec) heroSec.insertAdjacentElement('afterend',box); else home.insertBefore(box,home.firstChild);
    const track=$('#cc-ticker-track');
    const status=[
      ['#18ff8e','SATELLITE UPLINK STABLE'],['#00e5ff','MONITORING 194 REGIONS'],
      ['#ffb020','EMERGENCY GRID: NOMINAL'],['#2f81ff','DATA FEEDS SYNCHRONIZED'],
      ['#18ff8e','SECURE CHANNEL ACTIVE'],
    ];
    function render(items){
      const all=items.concat(items);
      track.innerHTML=all.map(it=>`<span class="cc-ticker-item"><span class="dot" style="background:${it[0]};box-shadow:0 0 8px ${it[0]}"></span>${esc(it[1])}</span>`).join('');
    }
    render(status);
    try{
      const r=await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson',{cache:'no-store'});
      const j=await r.json();
      const feats=(j.features||[]).slice(0,12);
      const quakeItems=feats.map(f=>{ const p=f.properties||{}; const mag=p.mag; const col=mag>=6?'#ff2d55':mag>=4.5?'#ff6b00':'#ffb020';
        const ago=timeAgo(p.time); return [col,`M${mag!=null?mag.toFixed(1):'?'} · ${p.place||'event'} · ${ago}`]; });
      const max=feats.reduce((m,f)=>Math.max(m,(f.properties&&f.properties.mag)||0),0);
      const chip=$('#cc-quake-chip'); if(chip) chip.textContent=`LIVE: ${feats.length} QUAKES / 24H · MAX M${max.toFixed(1)}`;
      if(quakeItems.length) render(interleave(status,quakeItems));
    }catch(_e){ const chip=$('#cc-quake-chip'); if(chip) chip.textContent='FEED OFFLINE · RETRYING'; }
  }
  function interleave(a,b){ const out=[],n=Math.max(a.length,b.length); for(let i=0;i<n;i++){ if(b[i])out.push(b[i]); if(a[i])out.push(a[i]); } return out; }
  function timeAgo(ms){ const s=Math.floor((Date.now()-ms)/1000); if(s<60)return'just now'; const m=(s/60)|0; if(m<60)return m+'m ago'; const h=(m/60)|0; if(h<24)return h+'h ago'; return ((h/24)|0)+'d ago'; }

  /* ========== 5 · DEFCON RISK METER ========== */
  function defcon(){
    const old=$('#threat-card');
    const host=old?old.closest('.container'):($('#page-home .h-page-inner'));
    if(!host||$('.cc-defcon'))return;
    if(old) old.style.display='none';
    const wrap=document.createElement('div');
    wrap.className='cc-defcon cc-holo';
    wrap.innerHTML=`
      <div class="dial"><svg width="120" height="120" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="8"/>
        <circle id="cc-dial-arc" cx="60" cy="60" r="52" fill="none" stroke="#ff6b00" stroke-width="8"
          stroke-linecap="round" stroke-dasharray="327" stroke-dashoffset="327" transform="rotate(-90 60 60)"/>
      </svg><div class="lv" id="cc-defcon-lv">3</div><div class="lb">DEFCON</div></div>
      <div class="meta">
        <div class="t">Global Emergency Posture · auto-assessed</div>
        <div class="h" id="cc-defcon-name">ELEVATED</div>
        <div class="desc" id="cc-defcon-desc">Heightened watch — monitor feeds and review your readiness.</div>
        <div class="scale" id="cc-defcon-scale"></div>
      </div>`;
    const cont=document.createElement('div'); cont.className='container'; cont.style.marginTop='8px';
    cont.appendChild(wrap);
    host.insertAdjacentElement('afterend',cont);
    const arc=$('#cc-dial-arc');
    const levels=[
      {n:5,name:'LOW',col:'#18ff8e',off:300,desc:'All systems calm. Routine monitoring across all regions.'},
      {n:4,name:'GUARDED',col:'#2f81ff',off:235,desc:'Minor activity detected. No action required — stay informed.'},
      {n:3,name:'ELEVATED',col:'#ffb020',off:170,desc:'Heightened watch — monitor feeds and review your readiness.'},
      {n:2,name:'HIGH',col:'#ff6b00',off:95,desc:'Significant risk. Prepare your go-bag and confirm evacuation routes.'},
      {n:1,name:'SEVERE',col:'#ff2d55',off:30,desc:'Critical conditions. Follow official instructions immediately.'},
    ];
    const scale=$('#cc-defcon-scale');
    scale.innerHTML=levels.map(()=>'<span></span>').join('');
    let i=2;
    function paint(){
      const L=levels[i%levels.length];
      $('#cc-defcon-lv').textContent=L.n; $('#cc-defcon-lv').style.color=L.col;
      $('#cc-defcon-name').textContent=L.name;
      $('#cc-defcon-desc').textContent=L.desc;
      arc.style.transition='stroke-dashoffset .8s ease, stroke .8s'; arc.style.stroke=L.col; arc.style.strokeDashoffset=L.off;
      $$('#cc-defcon-scale span').forEach((s,idx)=>{ s.style.background= idx<=(levels.length-1-(i%levels.length))? L.col : 'rgba(255,255,255,.08)'; });
      wrap.style.boxShadow=`0 8px 30px rgba(0,0,0,.5), 0 0 26px ${hexA2(L.col,.2)}`;
      i++;
    }
    paint(); setInterval(paint,5200);
  }
  function hexA2(hex,a){ const n=parseInt(hex.replace('#',''),16); return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${a})`; }

  /* ========== 6 · AMBIENT AUDIO (Web Audio synth) ========== */
  const Audio2={ ctx:null, on:false, hum:null, humG:null, ping:null };
  function initAudio(){
    const actions=$('.nav-actions'); if(!actions||$('#cc-sound'))return;
    const btn=document.createElement('button');
    btn.id='cc-sound'; btn.title='Toggle ambient sound'; btn.textContent='🔈';
    actions.insertBefore(btn,actions.firstChild);
    btn.addEventListener('click',()=>{ Audio2.on?stopAudio():startAudio(); btn.classList.toggle('on',Audio2.on); btn.textContent=Audio2.on?'🔊':'🔈'; });
  }
  function startAudio(){
    try{
      Audio2.ctx=Audio2.ctx||new (window.AudioContext||window.webkitAudioContext)();
      const c=Audio2.ctx; if(c.state==='suspended')c.resume();
      // low hum
      Audio2.hum=c.createOscillator(); Audio2.humG=c.createGain();
      Audio2.hum.type='sine'; Audio2.hum.frequency.value=58;
      Audio2.humG.gain.value=0.0; Audio2.hum.connect(Audio2.humG).connect(c.destination); Audio2.hum.start();
      Audio2.humG.gain.linearRampToValueAtTime(0.04,c.currentTime+1.5);
      // periodic radar ping
      Audio2.ping=setInterval(()=>pingTone(),6000);
      Audio2.on=true;
    }catch(_e){}
  }
  function stopAudio(){
    try{ if(Audio2.humG)Audio2.humG.gain.linearRampToValueAtTime(0,Audio2.ctx.currentTime+.4);
      if(Audio2.hum)setTimeout(()=>{try{Audio2.hum.stop();}catch(_e){}},500);
      clearInterval(Audio2.ping); Audio2.on=false; }catch(_e){}
  }
  function pingTone(){ if(!Audio2.ctx)return; const c=Audio2.ctx; const o=c.createOscillator(),g=c.createGain();
    o.type='sine'; o.frequency.value=880; g.gain.value=0; o.connect(g).connect(c.destination); o.start();
    g.gain.linearRampToValueAtTime(0.05,c.currentTime+.02); g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+.5);
    o.frequency.exponentialRampToValueAtTime(440,c.currentTime+.5); o.stop(c.currentTime+.55); }
  function clickTone(){ if(!Audio2.on||!Audio2.ctx)return; const c=Audio2.ctx; const o=c.createOscillator(),g=c.createGain();
    o.type='square'; o.frequency.value=320; g.gain.value=0.0; o.connect(g).connect(c.destination); o.start();
    g.gain.linearRampToValueAtTime(0.03,c.currentTime+.01); g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+.12); o.stop(c.currentTime+.13); }

  /* ========== 7 · AI SURVIVAL ASSISTANT ========== */
  const AI_KB=[
    {k:['earthquake','quake','shaking','tremor'],a:'🌍 EARTHQUAKE: DROP to hands & knees, take COVER under a sturdy table, HOLD ON until shaking stops. Stay away from windows. After: expect aftershocks, check for gas leaks, evacuate if the building is damaged.'},
    {k:['flood','flooding','water rising'],a:'🌊 FLOOD: Move to higher ground immediately. NEVER walk or drive through floodwater — 15 cm can knock you down, 30 cm floats a car. Turn off electricity at the mains if safe. Keep your go-bag and documents sealed in waterproof bags.'},
    {k:['fire','smoke','burning'],a:'🔥 FIRE: Get low under the smoke and get out fast. Feel doors with the back of your hand — if hot, use another exit. Never use lifts. If clothes catch fire: STOP, DROP, ROLL. Once out, stay out and call 101.'},
    {k:['cpr','heart','not breathing','cardiac'],a:'❤️ CPR: Call 102. Push hard & fast in the centre of the chest, 100–120/min, ~5 cm deep, let it fully recoil. 30 compressions : 2 breaths if trained. Don’t stop until help arrives or they respond.'},
    {k:['bleed','blood','wound','cut'],a:'🩸 SEVERE BLEEDING: Apply firm direct pressure with a clean cloth. Don’t remove a soaked pad — add more on top. Elevate the limb. As a last resort, a tourniquet 5–7 cm above the wound. Call 102.'},
    {k:['water','thirst','drink','hydration'],a:'💧 WATER: Store 4 L per person per day (more in heat). Purify by rolling boil for 1 min, or purification tablets. Avoid open wells after floods. Use the Tools page water calculator to size your supply.'},
    {k:['food','eat','hungry','ration'],a:'🥫 FOOD: Pack non-perishables — energy bars, canned food, dry fruit, ORS. Plan ~2,100 kcal/person/day. Rotate stock yearly. The Tools page has a food-energy planner.'},
    {k:['kit','go-bag','gobag','bag','supplies','prepare'],a:'🎒 GO-BAG: Water, 72h food, torch, power bank, first-aid kit, meds, whistle, cash in small notes, copies of IDs, sturdy shoes, dust mask, multi-tool. Keep it by the door. Build it on the Tools page checklist.'},
    {k:['power','blackout','electricity','outage'],a:'🔌 BLACKOUT: Keep a charged power bank and torch (not candles — fire risk). Unplug sensitive electronics. Keep the fridge shut. Know how to manually open electric gates/doors. Conserve phone battery for emergencies.'},
    {k:['cyclone','storm','hurricane','typhoon'],a:'🌀 CYCLONE: Secure loose outdoor items, stock supplies, charge devices. Shelter in an interior room away from windows. Beware the calm "eye" — the wind returns from the opposite direction. Evacuate if authorities order it.'},
    {k:['snake','bite'],a:'🐍 SNAKE BITE: Keep the person calm and still, keep the bite below heart level. Remove rings/tight items. Do NOT cut, suck, or apply ice/tourniquet. Note the snake’s look if safe. Get to a hospital fast — call 102.'},
    {k:['heat','heatstroke','sun'],a:'🌡️ HEATSTROKE: Move to shade, remove excess clothing, cool with water and fanning, sip water if conscious. It’s a medical emergency — call 102.'},
    {k:['gas','leak','smell gas'],a:'⛽ GAS LEAK: Don’t switch anything on/off (no sparks). Open windows, leave immediately, shut the main valve if safe, and call your gas emergency line from outside.'},
    {k:['evacuate','evacuation','leave','route'],a:'🚸 EVACUATION: Know two routes out. Keep your go-bag ready. Take essentials only. Help neighbours who need it. Use the Tools map to find the nearest shelter, then mark your route.'},
  ];
  function aiAnswer(q){
    const s=q.toLowerCase();
    if(/\b(hi|hello|hey|namaste)\b/.test(s)) return 'Hello, Operator. I’m ARIA — your survival assistant. Ask me about any emergency: earthquake, flood, fire, first aid, go-bag, blackout… or tap a quick question below.';
    if(/thank/.test(s)) return 'Stay safe out there. I’m here 24/7 — that’s what I’m built for. 🛡️';
    let best=null,score=0;
    AI_KB.forEach(e=>{ let m=0; e.k.forEach(k=>{ if(s.includes(k))m++; }); if(m>score){score=m;best=e;} });
    if(best&&score>0) return best.a;
    return 'I can guide you through earthquakes, floods, fire, medical emergencies, water & food planning, go-bags, blackouts, cyclones and more. Try: “what do I do in a flood?” or tap a quick question.';
  }
  function aiAssistant(){
    if($('#cc-ai-orb'))return;
    const orb=document.createElement('button');
    orb.id='cc-ai-orb'; orb.setAttribute('aria-label','Open AI survival assistant');
    orb.innerHTML='<div class="core"></div>';
    document.body.appendChild(orb);
    const panel=document.createElement('div');
    panel.id='cc-ai-panel';
    panel.innerHTML=`
      <div class="cc-ai-head"><div class="av"></div>
        <div><div class="nm">ARIA</div><div class="st">● ONLINE · SURVIVAL AI</div></div>
        <button class="x" id="cc-ai-x" aria-label="Close">✕</button></div>
      <div class="cc-ai-body" id="cc-ai-body"></div>
      <div class="cc-ai-chips" id="cc-ai-chips">
        <span class="cc-ai-chip" data-q="What do I do in an earthquake?">Earthquake</span>
        <span class="cc-ai-chip" data-q="How do I survive a flood?">Flood</span>
        <span class="cc-ai-chip" data-q="Fire escape steps?">Fire</span>
        <span class="cc-ai-chip" data-q="How to do CPR?">CPR</span>
        <span class="cc-ai-chip" data-q="What goes in a go-bag?">Go-bag</span>
        <span class="cc-ai-chip" data-q="Blackout tips?">Blackout</span>
      </div>
      <form class="cc-ai-form" id="cc-ai-form"><input id="cc-ai-input" placeholder="Ask ARIA anything…" autocomplete="off"><button type="submit">➤</button></form>`;
    document.body.appendChild(panel);
    const body=$('#cc-ai-body');
    function add(text,who){ const m=document.createElement('div'); m.className='cc-msg '+who; m.innerHTML=esc(text); body.appendChild(m); body.scrollTop=body.scrollHeight; return m; }
    function aiReply(q){
      const typing=document.createElement('div'); typing.className='cc-msg ai'; typing.innerHTML='<span class="cc-typing"><i></i><i></i><i></i></span>';
      body.appendChild(typing); body.scrollTop=body.scrollHeight;
      const ans=aiAnswer(q);
      setTimeout(()=>{ typing.remove(); add(ans,'ai'); if(Audio2.on)pingTone(); }, rand(650,1200));
    }
    let opened=false;
    function open(){ panel.classList.add('open'); if(!opened){ opened=true;
        add('I’m ARIA — your AI survival assistant. If you were facing an emergency right now, which one would it be? Ask me, or tap a button below. 🛡️','ai'); } }
    function close(){ panel.classList.remove('open'); }
    orb.addEventListener('click',()=>{ clickTone(); panel.classList.contains('open')?close():open(); });
    $('#cc-ai-x').addEventListener('click',close);
    $$('#cc-ai-chips .cc-ai-chip').forEach(c=>c.addEventListener('click',()=>{ const q=c.dataset.q; add(q,'me'); aiReply(q); }));
    $('#cc-ai-form').addEventListener('submit',e=>{ e.preventDefault(); const inp=$('#cc-ai-input'); const q=inp.value.trim(); if(!q)return; add(q,'me'); inp.value=''; aiReply(q); });
  }

  /* ========== 8 · EMERGENCY SIMULATOR ========== */
  const SIM={
    earthquake:{ icon:'🌍', title:'Earthquake', start:'a',
      nodes:{
        a:{text:'You’re on the 3rd floor of an office when the ground starts violently shaking. Shelves rattle. What do you do?',
          choices:[{t:'Run for the stairs immediately',hp:-30,next:'b'},{t:'DROP, COVER under a desk, HOLD ON',hp:+5,next:'c'},{t:'Stand in a doorway',hp:-10,next:'c'}]},
        b:{text:'You bolt for the stairs mid-shake. Debris is falling and the floor lurches — you stumble. Bad idea during shaking.',
          choices:[{t:'Get under the nearest desk now',hp:+5,next:'c'},{t:'Keep running',hp:-25,next:'c'}]},
        c:{text:'The shaking stops after 40 seconds. You smell a faint odour of gas. The building creaks.',
          choices:[{t:'Flick the lights to see better',hp:-35,next:'end'},{t:'Don’t touch switches — evacuate via stairs',hp:+10,next:'d'},{t:'Take the lift down quickly',hp:-30,next:'end'}]},
        d:{text:'You reach the street safely. Aftershock warning issued. Your phone has 12% battery.',
          choices:[{t:'Move to an open area away from buildings',hp:+10,next:'end'},{t:'Go back in for your laptop',hp:-40,next:'end'},{t:'Stand next to the glass facade',hp:-20,next:'end'}]},
        end:{end:true}
      }},
    fire:{ icon:'🔥', title:'Building Fire', start:'a',
      nodes:{
        a:{text:'A fire alarm blares. You open your office door and the corridor is filling with smoke near the ceiling.',
          choices:[{t:'Crawl low under the smoke toward the exit',hp:+10,next:'b'},{t:'Walk upright quickly',hp:-25,next:'b'},{t:'Go back and open a window',hp:-10,next:'c'}]},
        b:{text:'You reach a closed stairwell door. It feels warm to the back of your hand.',
          choices:[{t:'Open it anyway',hp:-35,next:'end'},{t:'Use the alternate exit',hp:+10,next:'c'}]},
        c:{text:'Smoke is thickening. You have a bottle of water and a cloth.',
          choices:[{t:'Wet the cloth and cover your nose/mouth',hp:+10,next:'d'},{t:'Hold your breath and sprint blindly',hp:-20,next:'d'}]},
        d:{text:'You find a clear exit to the assembly point.',
          choices:[{t:'Exit and report to the warden',hp:+10,next:'end'},{t:'Run back for a colleague’s bag',hp:-30,next:'end'}]},
        end:{end:true}
      }},
    flood:{ icon:'🌊', title:'Flash Flood', start:'a',
      nodes:{
        a:{text:'Heavy rain. Water is rising fast in your ground-floor flat — already ankle deep.',
          choices:[{t:'Grab go-bag & move to upper floor/roof',hp:+10,next:'b'},{t:'Wait and watch the water',hp:-25,next:'b'},{t:'Drive to a relative’s house',hp:-30,next:'end'}]},
        b:{text:'Water is now knee-high in the street. A neighbour shouts that the road is a torrent.',
          choices:[{t:'Stay high and signal for help',hp:+10,next:'end'},{t:'Wade across to higher ground',hp:-35,next:'end'}]},
        end:{end:true}
      }},
    blackout:{ icon:'⚡', title:'City Blackout', start:'a',
      nodes:{
        a:{text:'A cyber-attack knocks out the power grid at night. Your area goes dark. Phone at 40%.',
          choices:[{t:'Switch to torch, dim phone, conserve battery',hp:+10,next:'b'},{t:'Light candles everywhere',hp:-20,next:'b'},{t:'Stream news at full brightness',hp:-15,next:'b'}]},
        b:{text:'Reports of looting nearby. Water pressure is dropping.',
          choices:[{t:'Fill containers with water, lock up, stay put',hp:+10,next:'end'},{t:'Go out to investigate',hp:-25,next:'end'}]},
        end:{end:true}
      }}
  };
  function simulator(){
    if($('#cc-sim'))return;
    const modal=document.createElement('div'); modal.id='cc-sim';
    modal.innerHTML='<div class="cc-sim-box" id="cc-sim-box"></div>';
    document.body.appendChild(modal);
    modal.addEventListener('click',e=>{ if(e.target===modal) modal.classList.remove('open'); });
    const box=$('#cc-sim-box');
    function home(){
      box.innerHTML=`
        <h2>EMERGENCY <span>SIMULATOR</span></h2>
        <div class="cc-sim-sub">Train your instincts. Choose a scenario — your decisions change the outcome. Powered by real survival protocols.</div>
        <div class="cc-sim-scenarios">
          ${Object.entries(SIM).map(([k,s])=>`<button class="cc-scn" data-scn="${k}"><div class="ico">${s.icon}</div><h4>${s.title}</h4><p>Interactive decision drill</p></button>`).join('')}
        </div>
        <div class="cc-sim-foot"><button class="btn btn-outline btn-sm" id="cc-sim-close">✕ Close</button></div>`;
      $('#cc-sim-close').addEventListener('click',()=>modal.classList.remove('open'));
      $$('.cc-scn').forEach(b=>b.addEventListener('click',()=>{ clickTone(); run(b.dataset.scn); }));
    }
    function run(key){
      const scn=SIM[key]; let node=scn.start; let hp=100;
      function step(){
        const n=scn.nodes[node];
        if(n.end){ return finish(); }
        box.innerHTML=`
          <h2>${scn.icon} ${scn.title.toUpperCase()}</h2>
          <div class="cc-sim-hp">SURVIVAL <div class="bar"><i style="width:${hp}%"></i></div> ${hp}%</div>
          <div class="cc-sim-scene">${esc(n.text)}</div>
          <div class="cc-sim-choices">${n.choices.map((c,idx)=>`<button class="cc-choice" data-i="${idx}">${esc(c.t)}</button>`).join('')}</div>
          <div class="cc-sim-foot"><button class="btn btn-outline btn-sm" id="cc-sim-abort">✕ Abort drill</button></div>`;
        $('#cc-sim-abort').addEventListener('click',home);
        $$('.cc-choice').forEach(b=>b.addEventListener('click',()=>{ const c=n.choices[+b.dataset.i];
          hp=Math.max(0,Math.min(100,hp+(c.hp||0))); clickTone(); node=c.next; step(); }));
      }
      function finish(){
        let grade,col,msg;
        if(hp>=85){ grade='S'; col='#18ff8e'; msg='Outstanding. Textbook survival decisions — you’d very likely make it out safely.'; }
        else if(hp>=65){ grade='A'; col='#00e5ff'; msg='Strong work. A couple of risky moments, but solid instincts.'; }
        else if(hp>=45){ grade='B'; col='#ffb020'; msg='You survived — but some choices put you in danger. Review the guides.'; }
        else if(hp>=20){ grade='C'; col='#ff6b00'; msg='Close call. Several decisions seriously reduced your odds. Train again.'; }
        else { grade='F'; col='#ff2d55'; msg='Critical. These choices would likely be fatal in a real event. Study the protocols and retry.'; }
        if(Audio2.on)pingTone();
        box.innerHTML=`
          <div class="cc-sim-result">
            <h2>DRILL <span>COMPLETE</span></h2>
            <div class="grade" style="color:${col}">${grade}</div>
            <div class="cc-sim-hp" style="justify-content:center">FINAL SURVIVAL <div class="bar" style="max-width:220px"><i style="width:${hp}%"></i></div> ${hp}%</div>
            <p style="color:#c4d4e6;max-width:460px;margin:12px auto 0;line-height:1.6">${msg}</p>
            <div class="cc-sim-foot" style="justify-content:center">
              <button class="btn btn-primary btn-sm" id="cc-sim-retry">↻ Run again</button>
              <button class="btn btn-outline btn-sm" id="cc-sim-menu">⌂ Scenarios</button>
            </div>
          </div>`;
        $('#cc-sim-retry').addEventListener('click',()=>run(key));
        $('#cc-sim-menu').addEventListener('click',home);
      }
      step();
    }
    home();
    // open trigger button in nav
    const actions=$('.nav-actions');
    if(actions&&!$('#cc-sim-open')){
      const b=document.createElement('button');
      b.id='cc-sim-open'; b.className='preset-btn'; b.style.cssText='border-color:rgba(0,229,255,.4);color:#bfe9ff;';
      b.textContent='🎮 SIMULATOR';
      actions.insertBefore(b,actions.firstChild);
      b.addEventListener('click',()=>{ clickTone(); modal.classList.add('open'); });
    }
    window.openSimulator=()=>modal.classList.add('open');
  }

  /* ========== 9 · COMMAND-CENTER WIDGETS (tools page) ========== */
  function commandDeck(){
    const host=$('#emergency-tools .container');
    if(!host||$('.cc-deck'))return;
    const deck=document.createElement('div');
    deck.className='cc-deck';
    deck.innerHTML=`
      <div class="cc-widget cc-holo"><div class="wh"><span class="wt">Network Activity</span><span class="dot-live">LIVE</span></div>
        <canvas class="cc-netgraph" id="cc-netgraph"></canvas></div>
      <div class="cc-widget"><div class="wh"><span class="wt">Encrypted Transmissions</span><span class="dot-live">SECURE</span></div>
        <div class="cc-feed" id="cc-feed"></div></div>
      <div class="cc-widget"><div class="wh"><span class="wt">System Vitals</span><span class="dot-live">NOMINAL</span></div>
        <div class="cc-vitals" id="cc-vitals">
          <div class="cc-vital c1"><div class="vl"><span>CPU LOAD</span><span class="v">—</span></div><div class="vbar"><i></i></div></div>
          <div class="cc-vital c2"><div class="vl"><span>SIGNAL</span><span class="v">—</span></div><div class="vbar"><i></i></div></div>
          <div class="cc-vital c3"><div class="vl"><span>SAT UPLINK</span><span class="v">—</span></div><div class="vbar"><i></i></div></div>
        </div></div>`;
    // insert right after the section heading block
    const firstChild=host.querySelector('.reveal-up')||host.firstElementChild;
    if(firstChild) firstChild.insertAdjacentElement('afterend',deck); else host.appendChild(deck);

    // network graph
    const cv=$('#cc-netgraph'), ctx=cv.getContext('2d'); const dpr=Math.min(2,devicePixelRatio||1);
    let w,h,data=[];
    function rs(){ const r=cv.getBoundingClientRect(); w=r.width; h=r.height||120; cv.width=w*dpr; cv.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); if(!data.length){ for(let i=0;i<60;i++)data.push(rand(.3,.7)); } }
    new ResizeObserver(rs).observe(cv); rs();
    let tt=0;
    (function ng(){ tt+=.05; data.push(0.5+0.32*Math.sin(tt)+rand(-.12,.12)); if(data.length>70)data.shift();
      ctx.clearRect(0,0,w,h);
      ctx.strokeStyle='rgba(0,229,255,.10)'; for(let gy=0;gy<h;gy+=h/4){ ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(w,gy);ctx.stroke(); }
      const step=w/(data.length-1);
      const grad=ctx.createLinearGradient(0,0,0,h); grad.addColorStop(0,'rgba(0,229,255,.5)'); grad.addColorStop(1,'rgba(0,229,255,0)');
      ctx.beginPath(); data.forEach((v,i)=>{ const x=i*step,y=h-v*h; i?ctx.lineTo(x,y):ctx.moveTo(x,y); });
      ctx.lineTo(w,h); ctx.lineTo(0,h); ctx.closePath(); ctx.fillStyle=grad; ctx.fill();
      ctx.beginPath(); data.forEach((v,i)=>{ const x=i*step,y=h-v*h; i?ctx.lineTo(x,y):ctx.moveTo(x,y); });
      ctx.strokeStyle='#00e5ff'; ctx.lineWidth=1.6; ctx.stroke();
      requestAnimationFrame(ng); })();

    // encrypted transmissions
    const feed=$('#cc-feed');
    const MSGS=['NODE handshake verified','sat-link packet relayed','region scan complete','threat vector nominal','feed sync OK','keys rotated','uplink heartbeat','sensor grid pinged','anomaly cleared','buffer flushed','geo-fence updated','telemetry stored'];
    function hex(n){ let s=''; for(let i=0;i<n;i++)s+='0123456789ABCDEF'[(Math.random()*16)|0]; return s; }
    function pushRow(){ const row=document.createElement('div'); row.className='row';
      const d=new Date(); const ts=`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}:${String(d.getSeconds()).padStart(2,'0')}`;
      row.innerHTML=`<span class="ts">[${ts}]</span> <span class="id">0x${hex(6)}</span> ${MSGS[(Math.random()*MSGS.length)|0]}`;
      feed.insertBefore(row,feed.firstChild); while(feed.childNodes.length>9)feed.removeChild(feed.lastChild); }
    for(let i=0;i<7;i++)pushRow(); setInterval(pushRow,2200);

    // vitals
    const vs=$$('#cc-vitals .cc-vital');
    function upd(){ vs.forEach((v,idx)=>{ const base=[ [40,80],[70,99],[55,95] ][idx]; const val=Math.round(rand(base[0],base[1]));
      v.querySelector('.v').textContent=val+(idx===0?'%':idx===1?'%':'%'); v.querySelector('i').style.width=val+'%'; }); }
    upd(); setInterval(upd,2100);
  }

  /* ========== 10 · PAGE TRANSITION FLASH ========== */
  function pageFlash(){
    if($('#cc-flash'))return;
    const f=document.createElement('div'); f.id='cc-flash'; document.body.appendChild(f);
    document.addEventListener('click',e=>{ if(e.target.closest('[data-page]')){ f.classList.add('show'); clickTone(); setTimeout(()=>f.classList.remove('show'),240); } });
  }

  /* ========== BOOT ALL ========== */
  function start(){
    boot();
    hud();
    heroGlobe();
    ticker();
    defcon();
    initAudio();
    aiAssistant();
    simulator();
    commandDeck();
    pageFlash();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start);
  else start();
})();
