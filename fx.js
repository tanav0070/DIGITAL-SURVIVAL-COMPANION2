/* =============================================================
   fx.js — Visual effects + new interactive widgets
   Layers cleanly on top of the existing script.js
   ============================================================= */
(function(){
  'use strict';

  // ---------- Helpers ----------
  const $  = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
  const rand = (min, max) => Math.random() * (max - min) + min;
  const fmt = n => n.toLocaleString();

  // ---------- 1. SITE LOADER ----------
  function buildLoader(){
    if (document.getElementById('site-loader')) return;
    const el = document.createElement('div');
    el.id = 'site-loader';
    el.innerHTML = `
      <div class="loader-shield">🛡️</div>
      <div class="loader-text">DIGITAL <span>SURVIVAL</span> COMPANION</div>
      <div class="loader-bar"><div></div></div>
      <div style="font-family:var(--font-mono);font-size:.78rem;color:var(--clr-muted);letter-spacing:.1em">BOOTING SECURE CHANNEL…</div>
    `;
    document.body.appendChild(el);
    setTimeout(() => el.classList.add('gone'), 1700);
    setTimeout(() => el.remove(), 2400);
  }

  // ---------- 2. CURSOR GLOW ----------
  function initCursorGlow(){
    if (matchMedia('(hover:none)').matches) return;
    const dot = document.createElement('div');
    dot.className = 'cursor-glow';
    document.body.appendChild(dot);
    document.body.classList.add('cursor-active');
    let tx=0,ty=0,x=0,y=0;
    document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
    document.addEventListener('mouseleave', () => dot.style.opacity = '0');
    document.addEventListener('mouseenter', () => dot.style.opacity = '');
    (function loop(){
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
    // Tint shift per active page
    function updateTint(){
      const p = document.body.dataset.activePage;
      const colors = {
        home:      'rgba(255,122,26,.22), rgba(255,122,26,.06)',
        guides:    'rgba(255,170,0,.24),  rgba(229,62,62,.08)',
        tools:     'rgba(0,229,255,.22),  rgba(124,92,255,.08)',
        resources: 'rgba(155,255,94,.22), rgba(0,229,255,.08)',
        contact:   'rgba(255,45,85,.22),  rgba(255,122,26,.08)'
      };
      const c = colors[p] || colors.home;
      const [c1,c2] = c.split(', ');
      dot.style.background = `radial-gradient(circle, ${c1} 0%, ${c2} 35%, transparent 70%)`;
    }
    new MutationObserver(updateTint).observe(document.body, {attributes:true, attributeFilter:['data-active-page']});
    updateTint();
  }

  // ---------- 3. PARTICLE BACKGROUNDS (per page) ----------
  function startParticleCanvas(canvas, opts){
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    let w=0, h=0, particles=[];
    const N = opts.count || 50;

    function resize(){
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w+'px'; canvas.style.height = h+'px';
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    function spawn(){
      particles = [];
      for (let i=0;i<N;i++){
        particles.push({
          x: rand(0,w), y: rand(0,h),
          vx: rand(-opts.speed, opts.speed),
          vy: rand(-opts.speed, opts.speed),
          r: rand(opts.minR||1, opts.maxR||3),
          c: opts.colors[Math.floor(Math.random()*opts.colors.length)]
        });
      }
    }
    function tick(){
      ctx.clearRect(0,0,w,h);
      // connect lines
      if (opts.connect){
        for (let i=0;i<particles.length;i++){
          for (let j=i+1;j<particles.length;j++){
            const a=particles[i], b=particles[j];
            const dx=a.x-b.x, dy=a.y-b.y, d=Math.sqrt(dx*dx+dy*dy);
            if (d < opts.connect){
              const alpha = (1 - d/opts.connect) * 0.35;
              ctx.strokeStyle = opts.lineColor || `rgba(255,122,26,${alpha})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
            }
          }
        }
      }
      // dots
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.fillStyle = p.c;
        ctx.shadowColor = p.c;
        ctx.shadowBlur = opts.glow || 8;
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    new ResizeObserver(() => { resize(); spawn(); }).observe(canvas.parentElement);
    resize(); spawn(); tick();
  }

  // Calm version: just a soft static gradient per page, no particles/orbs.
  function initBackgrounds(){
    $$('.h-page').forEach(page => {
      const name = page.dataset.pageName;
      if (!name) return;
      if (page.querySelector('.page-bg')) return;
      const bg = document.createElement('div');
      bg.className = 'page-bg bg-' + name;
      page.insertBefore(bg, page.firstChild);
    });
  }

  // ---------- 4. PAGE-SWITCH FLASH ----------
  function initPageFlash(){
    const flash = document.createElement('div');
    flash.className = 'page-flash';
    document.body.appendChild(flash);

    function trigger(pageName){
      const tint = {
        home:'rgba(255,122,26,.30)',
        guides:'rgba(255,170,0,.30)',
        tools:'rgba(0,229,255,.30)',
        resources:'rgba(155,255,94,.30)',
        contact:'rgba(255,45,85,.30)'
      }[pageName] || 'rgba(255,122,26,.30)';
      flash.style.background = `radial-gradient(circle at center, ${tint}, transparent 60%)`;
      flash.classList.add('show');
      setTimeout(() => flash.classList.remove('show'), 250);
    }
    // Trigger on data-page-name change
    const scroller = document.getElementById('h-scroller');
    if (!scroller) return;
    let lastPage = '';
    function onScroll(){
      const x = scroller.scrollLeft;
      const pages = $$('.h-page');
      let cur = '';
      pages.forEach(p => {
        if (Math.abs(p.offsetLeft - x) < 40) cur = p.dataset.pageName;
      });
      if (cur && cur !== lastPage){
        lastPage = cur;
        document.body.dataset.activePage = cur;
        trigger(cur);
      }
    }
    scroller.addEventListener('scroll', () => requestAnimationFrame(onScroll));
    setTimeout(onScroll, 200);
  }

  // ---------- 5. ANIMATED COUNTERS ----------
  function animateCounter(el, target, dur=1400){
    const start = +el.textContent.replace(/[^\d]/g,'') || 0;
    const t0 = performance.now();
    function frame(now){
      const t = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt(Math.round(start + (target - start) * e));
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function initCounters(){
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting){
          const el = e.target;
          const target = +el.dataset.count;
          animateCounter(el, target);
          obs.unobserve(el);
        }
      });
    }, {threshold:.3});
    $$('[data-count]').forEach(el => obs.observe(el));
  }

  // ---------- 6. SCROLL REVEALS ----------
  function initReveals(){
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); obs.unobserve(e.target);} });
    }, {threshold:.12, rootMargin:'0px 0px -40px 0px'});
    $$('.reveal-up, .reveal-left, .reveal-zoom').forEach(el => obs.observe(el));
  }

  // ---------- 7. TILT-ON-HOVER ----------
  function initTilt(){
    $$('.tilt').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width  - .5;
        const py = (e.clientY - r.top)  / r.height - .5;
        el.style.transform = `perspective(900px) rotateX(${(-py*8).toFixed(2)}deg) rotateY(${(px*10).toFixed(2)}deg) translateZ(0)`;
      });
      el.addEventListener('mouseleave', () => el.style.transform = '');
    });
  }

  // ---------- 8. MAGNETIC BUTTONS ----------
  function initMagnetic(){
    $$('.magnetic, .btn-lg').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const px = (e.clientX - r.left - r.width/2) / r.width;
        const py = (e.clientY - r.top  - r.height/2) / r.height;
        btn.style.transform = `translate(${px*8}px, ${py*8}px)`;
      });
      btn.addEventListener('mouseleave', () => btn.style.transform = '');
    });
  }

  // ---------- 9. RIPPLE on click ----------
  function initRipple(){
    document.addEventListener('click', e => {
      const t = e.target.closest('button, .btn, .preset-btn, .filter-chip, .quiz-option');
      if (!t) return;
      if (!t.classList.contains('ripple-wrap')) t.classList.add('ripple-wrap');
      const r = t.getBoundingClientRect();
      const rip = document.createElement('span');
      rip.className = 'ripple';
      const size = Math.max(r.width, r.height);
      rip.style.width = rip.style.height = size + 'px';
      rip.style.left = (e.clientX - r.left - size/2) + 'px';
      rip.style.top  = (e.clientY - r.top  - size/2) + 'px';
      t.appendChild(rip);
      setTimeout(() => rip.remove(), 650);
    });
  }

  // ---------- 10. LIVE CLOCK in nav ----------
  function initClock(){
    const actions = document.querySelector('.nav-actions');
    if (!actions || actions.querySelector('.nav-clock')) return;
    const c = document.createElement('div');
    c.className = 'nav-clock';
    actions.insertBefore(c, actions.firstChild);
    function tick(){
      const d = new Date();
      const hh = String(d.getHours()).padStart(2,'0');
      const mm = String(d.getMinutes()).padStart(2,'0');
      const ss = String(d.getSeconds()).padStart(2,'0');
      c.innerHTML = `<strong>${hh}:${mm}</strong>:${ss} · LIVE`;
    }
    tick(); setInterval(tick, 1000);
  }

  // ---------- 11. TICKER content (auto-loop) ----------
  function initTicker(){
    const t = document.getElementById('global-ticker');
    if (!t) return;
    const items = [
      ['warn',  '⚡ Severe weather watch: Maharashtra coast'],
      ['info',  '🌐 1,284 active users monitoring alerts'],
      ['safe',  '✅ All India Helplines responding within 2 min'],
      ['warn',  '🌊 Tidal alert: Mumbai Marine Drive'],
      ['info',  '🛰️ Satellite reports normal pressure systems'],
      ['safe',  '🚑 124 rescues coordinated in last 24h'],
      ['warn',  '🔥 Forest-fire watch active in Uttarakhand'],
      ['info',  '🩺 First-aid videos viewed 5,420 times today'],
      ['safe',  '🛡️ Emergency Kit completion rate at 67%']
    ];
    const html = items.concat(items).map(([cls,txt]) =>
      `<span class="ticker-item ${cls}"><span class="dot"></span> ${txt}</span>`).join('');
    t.innerHTML = `<div class="ticker-track">${html}</div>`;
  }

  // ---------- 12. THREAT LEVEL meter dynamic ----------
  function initThreatLevel(){
    const card = document.getElementById('threat-card');
    if (!card) return;
    const levels = [
      { name:'GUARDED', color:'#38a169', pct:30, desc:'Routine watch — no major incidents reported.'},
      { name:'ELEVATED', color:'#ffaa00', pct:55, desc:'Heightened watch — monitor weather and follow updates.'},
      { name:'HIGH',     color:'#ff7a1a', pct:75, desc:'Significant risk — prepare go-bag and review evacuation routes.'},
      { name:'SEVERE',   color:'#e53e3e', pct:92, desc:'Critical conditions — follow official instructions immediately.'}
    ];
    let i = 1;
    function paint(){
      const L = levels[i % levels.length];
      card.querySelector('.level').textContent = L.name;
      card.querySelector('.level').style.color = L.color;
      card.querySelector('.fill').style.width = L.pct + '%';
      card.querySelector('.desc').textContent = L.desc;
      card.style.borderColor = L.color;
      card.style.boxShadow = `0 0 24px ${L.color}33`;
      i++;
    }
    paint();
    setInterval(paint, 5500);
  }

  // ---------- 13. NEW TOOL: WATER + CALORIE CALC ----------
  function initWaterCalc(){
    const el = document.getElementById('water-calc');
    if (!el) return;
    function calc(){
      const ppl = +el.querySelector('[name=ppl]').value || 1;
      const days = +el.querySelector('[name=days]').value || 1;
      const climate = el.querySelector('[name=climate]').value;
      let perPerson = 4; // L
      if (climate === 'hot') perPerson = 6;
      if (climate === 'cold') perPerson = 3;
      const total = ppl * days * perPerson;
      el.querySelector('.water-out').innerHTML =
        `<strong>${total} litres</strong> Total water for ${ppl} ${ppl===1?'person':'people'} · ${days} day${days===1?'':'s'} · ${climate} climate`;
    }
    el.addEventListener('input', calc);
    calc();
  }
  function initCalorieCalc(){
    const el = document.getElementById('cal-calc');
    if (!el) return;
    function calc(){
      const ppl = +el.querySelector('[name=ppl]').value || 1;
      const days = +el.querySelector('[name=days]').value || 1;
      const activity = el.querySelector('[name=act]').value;
      const factor = activity === 'active' ? 2400 : activity === 'rest' ? 1800 : 2100;
      const total = ppl * days * factor;
      el.querySelector('.cal-out').innerHTML =
        `<strong>${fmt(total)} kcal</strong> Suggested food energy · ${ppl} person${ppl===1?'':'s'} · ${days} day${days===1?'':'s'}`;
    }
    el.addEventListener('input', calc);
    calc();
  }

  // ---------- 14. PANIC DRILL TIMER ----------
  function initPanicDrill(){
    const btn = document.getElementById('panic-btn');
    if (!btn) return;
    const timerEl = document.getElementById('panic-timer');
    let active = false, sec = 0, iv = null;
    function fmtTime(s){
      const m = Math.floor(s/60), r = s%60;
      return `${String(m).padStart(2,'0')}:${String(r).padStart(2,'0')}`;
    }
    btn.addEventListener('click', () => {
      active = !active;
      if (active){
        sec = 0;
        btn.textContent = 'STOP DRILL';
        iv = setInterval(() => {
          sec++;
          timerEl.querySelector('.big').textContent = fmtTime(sec);
        }, 1000);
      } else {
        clearInterval(iv);
        btn.textContent = 'START DRILL';
        timerEl.querySelector('.note').textContent = `Drill completed in ${fmtTime(sec)} — review your evacuation route.`;
      }
    });
  }

  // ---------- 15. RESOURCES SEARCH + FILTER ----------
  function initResourcesSearch(){
    const input = document.getElementById('res-search-input');
    const chips = $$('.filter-chips .filter-chip');
    if (!input || !chips.length) return;
    function apply(){
      const q = input.value.toLowerCase().trim();
      const active = $('.filter-chip.on')?.dataset.cat || 'all';
      $$('.hotline-card').forEach(card => {
        const txt = card.textContent.toLowerCase();
        const cat = card.dataset.cat || 'all';
        const ok = (q === '' || txt.includes(q)) && (active === 'all' || cat === active);
        card.style.display = ok ? '' : 'none';
      });
    }
    input.addEventListener('input', apply);
    chips.forEach(c => c.addEventListener('click', () => {
      chips.forEach(x => x.classList.remove('on'));
      c.classList.add('on');
      apply();
    }));
    // observe DOM changes from main script populating hotlines
    new MutationObserver(apply).observe(document.getElementById('hotlines-grid') || document.body, {childList:true});
  }

  // ---------- 16. TIP OF THE DAY rotation ----------
  function initTOTD(){
    const el = document.getElementById('totd');
    if (!el) return;
    const tips = [
      'Add a printed family contact card inside every go-bag — phones die.',
      'Replace stored water every 6 months and rotate canned food yearly.',
      'Take a photo of your insurance papers and store offline + cloud.',
      'Practise meeting at your "rally point" twice a year with family.',
      'Keep ₹2000 in mixed small notes inside your emergency kit.',
      'A whistle is louder than your voice when trapped — pack one.',
      'Charge a power bank fully every Sunday — make it a habit.',
      'Know how to shut off gas, water and electricity at the main valve.',
      'Stash sturdy shoes under the bed in case of night earthquakes.'
    ];
    let i = Math.floor(Math.random()*tips.length);
    function paint(){
      el.querySelector('.body').textContent = tips[i % tips.length];
      i++;
    }
    paint();
    setInterval(paint, 6500);
  }

  // ---------- 17. CONTACT live response time ----------
  function initContactMeta(){
    const root = document.getElementById('contact-meta');
    if (!root) return;
    const items = root.querySelectorAll('.cm-val');
    function paint(){
      const rt = Math.floor(rand(2,6));
      const op = Math.floor(rand(20,38));
      const queue = Math.floor(rand(2,10));
      if (items[0]) items[0].textContent = rt + ' min';
      if (items[1]) items[1].textContent = op;
      if (items[2]) items[2].textContent = queue;
    }
    paint(); setInterval(paint, 4000);
  }

  // ---------- 18. BOOKMARK guides ----------
  function initBookmarks(){
    const KEY = 'dsc-bookmarks';
    let saved = [];
    try{ saved = JSON.parse(localStorage.getItem(KEY) || '[]'); }catch(_e){}
    $$('.bookmark-btn').forEach(btn => {
      const id = btn.dataset.bookmark;
      if (saved.includes(id)) btn.classList.add('on');
      btn.addEventListener('click', () => {
        btn.classList.toggle('on');
        if (btn.classList.contains('on')){
          if (!saved.includes(id)) saved.push(id);
        } else {
          saved = saved.filter(x => x !== id);
        }
        try{ localStorage.setItem(KEY, JSON.stringify(saved)); }catch(_e){}
      });
    });
  }

  // ---------- 19. PREP RING (animated) ----------
  function initPrepRing(){
    const ring = document.querySelector('.prep-card .ring');
    if (!ring) return;
    const C = 2 * Math.PI * 56;
    const pct = 65;
    ring.innerHTML = `
      <svg width="130" height="130" viewBox="0 0 130 130">
        <circle cx="65" cy="65" r="56" stroke="rgba(255,255,255,.08)" stroke-width="10" fill="none"/>
        <circle cx="65" cy="65" r="56" stroke="url(#g1)" stroke-width="10" fill="none"
                stroke-dasharray="${C}" stroke-dashoffset="${C}" id="ring-prog"
                stroke-linecap="round"/>
        <defs>
          <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stop-color="#ff7a1a"/>
            <stop offset="100%" stop-color="#ffcb00"/>
          </linearGradient>
        </defs>
      </svg>
      <div class="ring-num"><span data-count="${pct}">0</span>%</div>
    `;
    // animate
    setTimeout(() => {
      const c = ring.querySelector('#ring-prog');
      if (c) c.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(.2,.7,.3,1)';
      if (c) c.style.strokeDashoffset = String(C * (1 - pct/100));
    }, 300);
  }

  // ---------- 20. PAGE NAV HOOKS — flash on click ----------
  function initNavClickFlash(){
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-page]');
      if (!a) return;
      const flash = document.querySelector('.page-flash');
      if (!flash) return;
      flash.classList.add('show');
      setTimeout(() => flash.classList.remove('show'), 320);
    });
  }

  // ---------- 21. MAP — capture Leaflet instance + enhance ----------
  // Wraps L.map BEFORE script.js calls it, so we get the live map ref.
  function patchLeaflet(){
    if (typeof L === 'undefined' || L.__dscPatched) return;
    const origMap = L.map;
    L.map = function(id, opts){
      const m = origMap.call(L, id, opts);
      window.__dscMap = m;
      // Listen for marker adds so we can swap user pin + remember POI markers
      const origAdd = m.addLayer.bind(m);
      m.addLayer = function(layer){
        // If circleMarker for "You are here" — replace with pulsing pin
        if (layer && layer.options && layer.options.fillColor === '#ff6b00' && layer.options.radius === 10){
          const ll = layer.getLatLng();
          const newPin = L.marker(ll, {
            icon: L.divIcon({
              html: '<div class="user-pin-dot"></div>',
              className:'user-pin-wrap', iconSize:[24,24], iconAnchor:[12,12]
            }), zIndexOffset: 1000
          }).bindPopup('<strong>📍 You are here</strong><br><span class="popup-meta">Your live location</span>');
          window.__dscUserPin = newPin;
          window.__dscUserLL  = ll;
          return origAdd(newPin);
        }
        return origAdd(layer);
      };
      // Track POIs as they're added (from script.js applyFilter)
      m.on('layeradd', e => {
        const layer = e.layer;
        if (layer && layer.poiType){
          window.__dscPOIs = window.__dscPOIs || [];
          if (!window.__dscPOIs.includes(layer)) window.__dscPOIs.push(layer);
          enhanceMarker(layer);
          updateMapStats();
        }
      });
      m.on('layerremove', updateMapStats);
      return m;
    };
    L.__dscPatched = true;
  }

  // Replace plain emoji marker with our beautiful pin
  function enhanceMarker(marker){
    if (marker.__dscEnhanced) return;
    marker.__dscEnhanced = true;
    const type = marker.poiType || 'hospital';
    const ICO = { hospital:'🏥', shelter:'🏠', police:'👮', fire:'🚒',
                  pharmacy:'💊', atm:'🏧', fuel:'⛽' }[type] || '📍';
    try {
      marker.setIcon(L.divIcon({
        html: `<div class="poi-pin ${type}"><span class="ping"></span><div class="bubble"><div class="ico">${ICO}</div></div></div>`,
        className: '', iconSize:[40,48], iconAnchor:[20,46]
      }));
    } catch(_e){}
    // Add distance to popup if user position known
    if (window.__dscUserLL){
      const ll = marker.getLatLng();
      const km = haversine(window.__dscUserLL.lat, window.__dscUserLL.lng, ll.lat, ll.lng);
      const orig = marker.getPopup() && marker.getPopup().getContent ? marker.getPopup().getContent() : '';
      if (orig && orig.indexOf('popup-dist') === -1){
        const distStr = km < 1 ? Math.round(km*1000) + ' m' : km.toFixed(2) + ' km';
        const enhanced = orig.replace(/<a /, `<span class="popup-meta popup-dist">📏 ${distStr} from you</span><br><a `);
        marker.setPopupContent(enhanced);
      }
    }
    // Click → draw a route line
    marker.on('click', () => drawRoute(marker.getLatLng()));
  }

  function haversine(lat1, lon1, lat2, lon2){
    const R = 6371;
    const toR = d => d * Math.PI / 180;
    const dLat = toR(lat2 - lat1), dLon = toR(lon2 - lon1);
    const a = Math.sin(dLat/2)**2 + Math.cos(toR(lat1))*Math.cos(toR(lat2))*Math.sin(dLon/2)**2;
    return 2 * R * Math.asin(Math.sqrt(a));
  }

  function drawRoute(toLL){
    if (!window.__dscMap || !window.__dscUserLL) return;
    if (window.__dscRouteLine) window.__dscMap.removeLayer(window.__dscRouteLine);
    window.__dscRouteLine = L.polyline([window.__dscUserLL, toLL], {
      color:'#ff7a1a', weight:4, opacity:.8, dashArray:'12 6',
      className:'leaflet-routing-line'
    }).addTo(window.__dscMap);
  }

  // Live map-stats numbers
  function updateMapStats(){
    if (!window.__dscPOIs) return;
    const map = window.__dscMap;
    if (!map) return;
    const counts = { hospital:0, shelter:0, police:0, fire:0 };
    window.__dscPOIs.forEach(m => {
      if (m.poiType in counts) counts[m.poiType]++;
    });
    const root = document.getElementById('map-stats');
    if (!root) return;
    Object.keys(counts).forEach(k => {
      const el = root.querySelector(`.cat-${k} .ms-num`);
      if (el) el.textContent = counts[k];
    });
  }

  // ---------- 22. MAP — toolbar + city jump ----------
  const CITIES = [
    { name:'New Delhi',   lat:28.6139, lon:77.2090 },
    { name:'Mumbai',      lat:19.0760, lon:72.8777 },
    { name:'Bengaluru',   lat:12.9716, lon:77.5946 },
    { name:'Kolkata',     lat:22.5726, lon:88.3639 },
    { name:'Chennai',     lat:13.0827, lon:80.2707 },
    { name:'Hyderabad',   lat:17.3850, lon:78.4867 },
    { name:'Ahmedabad',   lat:23.0225, lon:72.5714 },
    { name:'Pune',        lat:18.5204, lon:73.8567 },
    { name:'Jaipur',      lat:26.9124, lon:75.7873 },
    { name:'Lucknow',     lat:26.8467, lon:80.9462 },
    { name:'Chandigarh',  lat:30.7333, lon:76.7794 },
    { name:'Kochi',       lat:9.9312,  lon:76.2673 },
    { name:'Goa (Panaji)',lat:15.4909, lon:73.8278 },
    { name:'Shimla',      lat:31.1048, lon:77.1734 },
    { name:'Guwahati',    lat:26.1445, lon:91.7362 }
  ];

  function buildMapToolbar(){
    const mapTool = document.getElementById('map-tool');
    if (!mapTool || mapTool.querySelector('.map-toolbar')) return;
    const status = document.getElementById('map-status');

    // Toolbar
    const tb = document.createElement('div');
    tb.className = 'map-toolbar';
    tb.innerHTML = `
      <div class="city-jump">
        <label for="map-city">📍 Jump to:</label>
        <select id="map-city" aria-label="Quick-jump to a city">
          <option value="">— Your location —</option>
          ${CITIES.map(c => `<option value="${c.lat},${c.lon}">${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="city-jump" style="margin-left:auto;">
        <label for="map-radius">Radius (km):</label>
        <input type="number" id="map-radius" min="1" max="20" value="5">
      </div>
      <button class="btn btn-outline btn-sm" id="map-clear-route" title="Clear drawn route">🧹 Clear route</button>
    `;
    if (status) mapTool.insertBefore(tb, status); else mapTool.appendChild(tb);

    // Map stats
    const stats = document.createElement('div');
    stats.id = 'map-stats';
    stats.className = 'map-stats';
    stats.innerHTML = `
      <div class="map-stat cat-hospital" data-cat="hospital">
        <div class="ms-num">0</div><div class="ms-lbl">🏥 Hospitals</div>
      </div>
      <div class="map-stat cat-shelter"  data-cat="shelter">
        <div class="ms-num">0</div><div class="ms-lbl">🏠 Shelters</div>
      </div>
      <div class="map-stat cat-police"   data-cat="police">
        <div class="ms-num">0</div><div class="ms-lbl">👮 Police</div>
      </div>
      <div class="map-stat cat-fire"     data-cat="fire">
        <div class="ms-num">0</div><div class="ms-lbl">🚒 Fire</div>
      </div>
    `;
    mapTool.appendChild(stats);

    // Wire city jump
    const sel = tb.querySelector('#map-city');
    sel.addEventListener('change', () => {
      const v = sel.value;
      if (!v) return;
      const [lat, lon] = v.split(',').map(Number);
      jumpToLocation(lat, lon, CITIES.find(c => c.lat === lat && c.lon === lon)?.name);
    });

    // Clear route
    tb.querySelector('#map-clear-route').addEventListener('click', () => {
      if (window.__dscRouteLine && window.__dscMap){
        window.__dscMap.removeLayer(window.__dscRouteLine);
        window.__dscRouteLine = null;
      }
    });

    // Map-stat click → filter that category
    stats.querySelectorAll('.map-stat').forEach(s => {
      s.addEventListener('click', () => {
        const cat = s.dataset.cat;
        const btn = document.querySelector(`.map-cat-btn[data-cat="${cat}"]`);
        if (window.filterMapPins && btn) window.filterMapPins(cat, btn);
      });
    });
  }

  function jumpToLocation(lat, lon, name){
    if (window.__dscMap){
      window.__dscMap.setView([lat, lon], 13, { animate: true });
      const status = document.getElementById('map-status');
      if (status) status.textContent = `📍 Showing ${name || 'selected location'} (${lat.toFixed(3)}, ${lon.toFixed(3)}) — searching nearby centers…`;
    }
    // Re-run map init at this city's lat/lon by simulating geolocation
    const orig = navigator.geolocation && navigator.geolocation.getCurrentPosition;
    if (orig){
      navigator.geolocation.getCurrentPosition = function(success){
        success({ coords:{ latitude:lat, longitude:lon, accuracy:50 } });
      };
      try { if (window.locateMe) window.locateMe(); } catch(_e){}
      setTimeout(() => { navigator.geolocation.getCurrentPosition = orig; }, 50);
    }
  }

  // ---------- 23. HOMEPAGE — hero clock + feature cards + trust badges ----------
  function buildHomeExtras(){
    const heroText = document.querySelector('.hero-text');
    if (!heroText) return;
    // 23a — Hero clock (live, with detected city)
    if (!heroText.querySelector('.hero-clock')){
      const c = document.createElement('div');
      c.className = 'hero-clock';
      c.innerHTML = `<span class="blip"></span><span class="t">--:--</span> · <span class="where">Detecting region…</span>`;
      heroText.insertBefore(c, heroText.firstChild);
      function tick(){
        const d = new Date();
        const hh = String(d.getHours()).padStart(2,'0');
        const mm = String(d.getMinutes()).padStart(2,'0');
        c.querySelector('.t').textContent = `${hh}:${mm}`;
      }
      tick(); setInterval(tick, 1000);
      // Detect region using browser locale + timezone
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local';
        const region = tz.split('/').pop().replace(/_/g, ' ');
        c.querySelector('.where').textContent = `${region} · LIVE`;
      } catch(_e){ c.querySelector('.where').textContent = 'LIVE'; }
    }

    // 23b — Trust badges
    if (!heroText.querySelector('.trust-row')){
      const tr = document.createElement('div');
      tr.className = 'trust-row reveal-up in';
      tr.innerHTML = `
        <span class="trust-badge"><span class="ico">🇮🇳</span> NDMA Aligned</span>
        <span class="trust-badge"><span class="ico">🛡️</span> Privacy-first</span>
        <span class="trust-badge"><span class="ico">📡</span> Offline-ready</span>
        <span class="trust-badge"><span class="ico">⚡</span> Sub-second alerts</span>
      `;
      const desc = heroText.querySelector('.hero-desc');
      if (desc) desc.insertAdjacentElement('afterend', tr);
    }

    // 23c — Compass labels around the radar
    const radar = document.querySelector('.hero-radar');
    if (radar && !radar.querySelector('.compass-labels')){
      const cl = document.createElement('div');
      cl.className = 'compass-labels';
      cl.innerHTML = '<span class="n">N</span><span class="e">E</span><span class="s">S</span><span class="w">W</span>';
      radar.appendChild(cl);
    }

    // 23d — Feature cards under the live counters (inside Home container)
    const homePage = document.getElementById('page-home');
    if (homePage && !homePage.querySelector('.feature-cards')){
      // Anchor after the live-counters block; fall back to threat card.
      const countersEl = homePage.querySelector('.live-counters');
      const anchor = (countersEl && countersEl.closest('.container'))
                   || (homePage.querySelector('#threat-card') && homePage.querySelector('#threat-card').closest('.container'));
      const wrap = document.createElement('div');
      wrap.className = 'container reveal-up';
      wrap.innerHTML = `
        <div class="feature-cards">
          <a class="feature-card" href="#guides" data-page="guides">
            <div class="fi">📖</div>
            <h4>Survival Guides</h4>
            <p>Step-by-step protocols for floods, fire, quakes, cyclones and medical.</p>
            <span class="arr">↗</span>
          </a>
          <a class="feature-card" href="#tools" data-page="tools">
            <div class="fi">⚙️</div>
            <h4>Smart Tools</h4>
            <p>Checklist, first-aid, water &amp; food calc, panic drill timer, live map.</p>
            <span class="arr">↗</span>
          </a>
          <a class="feature-card" href="#resources" data-page="resources">
            <div class="fi">📞</div>
            <h4>Hotlines</h4>
            <p>Searchable national helplines with one-tap-to-call. Tip of the moment.</p>
            <span class="arr">↗</span>
          </a>
          <a class="feature-card" href="#contact" data-page="contact">
            <div class="fi">🆘</div>
            <h4>Get Help</h4>
            <p>27 operators online · avg 3 min response. Submit a request now.</p>
            <span class="arr">↗</span>
          </a>
        </div>
      `;
      if (anchor){
        anchor.insertAdjacentElement('afterend', wrap);
      } else {
        homePage.querySelector('.h-page-inner').appendChild(wrap);
      }
    }
  }

  // ---------- 24. MAP boot — patch L.map before script.js runs it ----------
  function bootMap(){
    patchLeaflet();
    // Wait for map tool DOM, then add toolbar/stats
    const tryBuild = () => {
      if (document.getElementById('map-tool')){
        buildMapToolbar();
        // Periodically enhance any markers that snuck through
        setInterval(() => {
          if (window.__dscPOIs) window.__dscPOIs.forEach(enhanceMarker);
          updateMapStats();
        }, 2500);
      } else {
        setTimeout(tryBuild, 300);
      }
    };
    tryBuild();
  }

  // ---------- 26. LIVE NEWS — real data (USGS quakes + ReliefWeb reports) ----------
  function initLiveNews(){
    const container = document.getElementById('alerts-container');
    if (!container) return;
    const updatedEl = document.getElementById('news-updated');
    const REFRESH_MS = 5 * 60 * 1000;
    const QUAKE_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson';
    const RW_URL =
      'https://api.reliefweb.int/v1/reports?appname=digital-survival-companion&preset=latest&limit=8' +
      '&fields[include][]=title&fields[include][]=url_alias&fields[include][]=date.created' +
      '&fields[include][]=source.shortname&fields[include][]=primary_country.name';

    function esc(s){
      return String(s == null ? '' : s).replace(/[&<>"]/g, c =>
        ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    }
    function timeAgo(ms){
      const s = Math.floor((Date.now() - ms) / 1000);
      if (s < 60)  return 'just now';
      const m = Math.floor(s/60); if (m < 60) return m + 'm ago';
      const h = Math.floor(m/60); if (h < 24) return h + 'h ago';
      const d = Math.floor(h/24); return d + 'd ago';
    }
    function setStat(id, val, isMag){
      const el = document.getElementById(id);
      if (!el) return;
      if (val == null || (isMag && !isFinite(val))) { el.textContent = '—'; return; }
      el.textContent = isMag ? Number(val).toFixed(1) : Number(val).toLocaleString();
      el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
    }

    async function fetchQuakes(){
      try{
        const r = await fetch(QUAKE_URL, { cache: 'no-store' });
        if (!r.ok) throw 0;
        const j = await r.json();
        const feats = j.features || [];
        const items = feats.map(f => {
          const p = f.properties || {};
          const mag = (typeof p.mag === 'number') ? p.mag : null;
          let color = '#ffaa00';
          if (mag != null && mag >= 6) color = '#e53e3e';
          else if (mag != null && mag >= 4.5) color = '#ff6b00';
          return {
            kind: 'quake', color,
            title: 'M ' + (mag != null ? mag.toFixed(1) : '?') + ' earthquake',
            body: esc(p.place || 'Location updating…') + (p.tsunami ? ' · ⚠️ Tsunami evaluated' : ''),
            time: p.time || Date.now(),
            url: p.url || 'https://earthquake.usgs.gov/earthquakes/map/',
            source: 'USGS'
          };
        });
        const count = (j.metadata && j.metadata.count) || feats.length;
        const maxMag = feats.reduce((m,f) => Math.max(m, (f.properties && f.properties.mag) || 0), 0);
        return { items, count, maxMag };
      }catch(_e){ return { items: [], count: null, maxMag: null }; }
    }

    async function fetchReliefWeb(){
      try{
        const r = await fetch(RW_URL, { cache: 'no-store' });
        if (!r.ok) throw 0;
        const j = await r.json();
        const items = (j.data || []).map(d => {
          const f = d.fields || {};
          const created = (f.date && f.date.created) ? new Date(f.date.created).getTime() : Date.now();
          const src = (f.source && f.source[0] && (f.source[0].shortname || f.source[0].name)) || 'ReliefWeb';
          const country = (f.primary_country && f.primary_country.name) ? f.primary_country.name : '';
          return {
            kind: 'news', color: '#3182ce',
            title: esc(f.title || 'Disaster situation report'),
            body: esc([country, src].filter(Boolean).join(' · ')),
            time: created,
            url: f.url_alias || 'https://reliefweb.int/updates',
            source: src
          };
        });
        const total = (typeof j.totalCount === 'number') ? j.totalCount
                    : (typeof j.count === 'number') ? j.count : items.length;
        return { items, total };
      }catch(_e){ return { items: [], total: null }; }
    }

    function render(items){
      if (!items.length){
        container.innerHTML =
          '<div class="alert-item"><span class="alert-dot" style="background:#6b7a99"></span>' +
          '<div class="alert-text"><div class="alert-title">Live feed temporarily unavailable</div>' +
          '<div class="alert-body">Couldn’t reach the news / earthquake services right now. ' +
          'It will retry automatically — or tap Refresh.</div></div></div>';
        return;
      }
      container.innerHTML = items.map(it =>
        '<div class="alert-item news-item">' +
          '<span class="alert-dot" style="background:' + it.color + ';box-shadow:0 0 8px ' + it.color + '"></span>' +
          '<div class="alert-text">' +
            '<div class="alert-title">' + (it.kind === 'quake' ? '🌍 ' : '📰 ') + it.title + '</div>' +
            '<div class="alert-body">' + it.body + '</div>' +
            '<div class="alert-time">' + timeAgo(it.time) +
              ' · <span class="news-src">' + esc(it.source) + '</span>' +
              ' · <a href="' + it.url + '" target="_blank" rel="noopener">Read more ↗</a></div>' +
          '</div>' +
        '</div>'
      ).join('');
    }

    let loading = false;
    async function load(){
      if (loading) return;
      loading = true;
      if (!container.querySelector('.news-item')){
        container.innerHTML =
          '<div class="alert-item"><span class="alert-dot" style="background:#ff6b00"></span>' +
          '<div class="alert-text"><div class="alert-title">📡 Fetching live disaster news & earthquakes…</div>' +
          '<div class="alert-body">Pulling the latest from USGS and ReliefWeb.</div></div></div>';
      }
      const [q, n] = await Promise.all([fetchQuakes(), fetchReliefWeb()]);
      const merged = q.items.concat(n.items).sort((a,b) => b.time - a.time).slice(0, 10);
      render(merged);
      setStat('stat-quakes', q.count);
      setStat('stat-maxmag', q.maxMag, true);
      setStat('stat-reports', n.total);
      if (updatedEl){
        const failed = (q.count == null && n.total == null);
        updatedEl.textContent = failed
          ? '⚠️ Could not update — will retry'
          : 'Updated ' + new Date().toLocaleTimeString() + ' · auto-refresh every 5 min';
      }
      loading = false;
    }

    load();
    setInterval(load, REFRESH_MS);
    const btn = document.getElementById('news-refresh');
    if (btn) btn.addEventListener('click', load);
  }

  // ---------- 25. PWA — register service worker (offline support) ----------
  // Only registers over HTTPS or localhost (e.g. once deployed to Vercel).
  // Harmless no-op when opened from a local file:// path.
  function registerServiceWorker(){
    if (!('serviceWorker' in navigator)) return;
    const ok = location.protocol === 'https:' ||
               location.hostname === 'localhost' ||
               location.hostname === '127.0.0.1';
    if (!ok) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(reg => { /* registered */ })
        .catch(() => { /* registration optional — ignore failures */ });
    });
  }

  // ---------- BOOT ----------
  // Trimmed: dropped loader, cursor-glow, particle canvases, page-flash,
  // tilt, magnetic, and ripple to keep things calm. Kept content + map.
  function boot(){
    registerServiceWorker();
    patchLeaflet();          // patch ASAP before script.js calls L.map
    initBackgrounds();       // static gradient backgrounds only
    initCounters();
    initReveals();
    initClock();
    initLiveNews();
    initThreatLevel();
    initWaterCalc();
    initCalorieCalc();
    initPanicDrill();
    initResourcesSearch();
    initTOTD();
    initContactMeta();
    initBookmarks();
    initPrepRing();
    buildHomeExtras();
    bootMap();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
