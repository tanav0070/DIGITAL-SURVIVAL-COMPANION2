
  // =====================================================
  //  DATA — Survival Guides
  // =====================================================
  const GUIDES = {
    flood: [
      { title: '⚠️ Before a Flood', body: `<ol>
        <li><span class="step-badge">1</span> Monitor weather alerts and NDMA warnings on TV, radio, or this app.</li>
        <li><span class="step-badge">2</span> Prepare a go-bag with 72 hours of food, water (1 litre/person/day), medicines, ID documents, and cash.</li>
        <li><span class="step-badge">3</span> Move valuable items and electrical appliances to upper floors.</li>
        <li><span class="step-badge">4</span> Know your nearest evacuation route and shelter point.</li>
        <li><span class="step-badge">5</span> Keep phone fully charged; download offline maps.</li>
      </ol>` },
      { title: '🚨 During a Flood', body: `<ol>
        <li><span class="step-badge">1</span> <strong>DO NOT walk or drive through floodwater.</strong> 15 cm of water can knock you down; 30 cm can move a vehicle.</li>
        <li><span class="step-badge">2</span> Move to higher ground immediately if waters are rising.</li>
        <li><span class="step-badge">3</span> Turn off electricity at the mains if instructed by authorities.</li>
        <li><span class="step-badge">4</span> Stay off bridges over fast-moving water.</li>
        <li><span class="step-badge">5</span> Signal for help from the roof using bright cloth or light.</li>
      </ol>` },
      { title: '✅ After a Flood', body: `<ol>
        <li><span class="step-badge">1</span> Return home only when authorities declare it safe.</li>
        <li><span class="step-badge">2</span> Wear boots and gloves; floodwater is contaminated.</li>
        <li><span class="step-badge">3</span> Document damage with photos before cleaning for insurance.</li>
        <li><span class="step-badge">4</span> Discard any food that contacted floodwater.</li>
        <li><span class="step-badge">5</span> Boil drinking water until supply is declared safe.</li>
      </ol>` },
      { title: '💧 Water Safety', body: `<ul>
        <li>Use ORS (Oral Rehydration Salts) sachets if clean water is unavailable.</li>
        <li>Purification tablets or boiling are effective in emergencies.</li>
        <li>Avoid open wells after floods — they may be contaminated.</li>
        <li>Store water in clean, covered containers.</li>
      </ul>` },
    ],
    fire: [
      { title: '🚒 Immediate Response', body: `<ol>
        <li><span class="step-badge">1</span> Activate the nearest fire alarm immediately.</li>
        <li><span class="step-badge">2</span> Call 101 (Fire), then 112.</li>
        <li><span class="step-badge">3</span> If small fire: use a fire extinguisher (PASS — Pull, Aim, Squeeze, Sweep).</li>
        <li><span class="step-badge">4</span> If large fire: evacuate immediately. Do NOT use lifts.</li>
        <li><span class="step-badge">5</span> Close doors behind you to slow fire spread.</li>
      </ol>` },
      { title: '🏃 Evacuation Protocol', body: `<ol>
        <li><span class="step-badge">1</span> Feel a door with the back of your hand before opening — if hot, use another exit.</li>
        <li><span class="step-badge">2</span> Stay low to the floor — smoke rises; cleaner air is below.</li>
        <li><span class="step-badge">3</span> Cover nose and mouth with a wet cloth.</li>
        <li><span class="step-badge">4</span> If clothes catch fire: Stop, Drop, and Roll.</li>
        <li><span class="step-badge">5</span> Meet at the pre-designated assembly point outside.</li>
      </ol>` },
      { title: '🔒 If Trapped', body: `<ol>
        <li><span class="step-badge">1</span> Close doors and seal gaps with cloth to keep smoke out.</li>
        <li><span class="step-badge">2</span> Signal from a window with a bright cloth or light.</li>
        <li><span class="step-badge">3</span> Call emergency services and give your exact location.</li>
        <li><span class="step-badge">4</span> Stay near the floor under a window for fresh air.</li>
        <li><span class="step-badge">5</span> Do NOT jump unless instructed by firefighters.</li>
      </ol>` },
    ],
    earthquake: [
      { title: '⚡ During the Shaking — DROP, COVER, HOLD', body: `<ol>
        <li><span class="step-badge">1</span> DROP to your hands and knees immediately.</li>
        <li><span class="step-badge">2</span> Take COVER under a sturdy desk or table, or against an interior wall away from windows.</li>
        <li><span class="step-badge">3</span> HOLD ON until the shaking stops. Do NOT move.</li>
        <li><span class="step-badge">4</span> If outdoors: move away from buildings, trees, and power lines.</li>
        <li><span class="step-badge">5</span> If in a vehicle: pull over away from bridges and overpasses.</li>
      </ol>` },
      { title: '🏗️ After the Shaking Stops', body: `<ol>
        <li><span class="step-badge">1</span> Check for injuries on yourself and others. Apply first aid.</li>
        <li><span class="step-badge">2</span> Expect aftershocks — be prepared to Drop, Cover, Hold again.</li>
        <li><span class="step-badge">3</span> Check for gas leaks — if you smell gas, open windows and leave immediately.</li>
        <li><span class="step-badge">4</span> Do NOT use open flames, matches, or switches if gas leak suspected.</li>
        <li><span class="step-badge">5</span> Evacuate if building appears structurally damaged.</li>
      </ol>` },
      { title: '🌊 Tsunami Risk After Earthquake', body: `<ol>
        <li><span class="step-badge">1</span> If near the coast and strong shaking occurred, move inland immediately.</li>
        <li><span class="step-badge">2</span> A receding ocean is a tsunami warning sign.</li>
        <li><span class="step-badge">3</span> Go to high ground — at least 30 metres above sea level.</li>
        <li><span class="step-badge">4</span> Do NOT return until officials declare it safe.</li>
      </ol>` },
    ],
    medical: [
      { title: '❤️ Cardiac Arrest — CPR', body: `<ol>
        <li><span class="step-badge">1</span> Check responsiveness: tap and shout. Call 102.</li>
        <li><span class="step-badge">2</span> Position the person on a firm, flat surface.</li>
        <li><span class="step-badge">3</span> Place heel of hand on centre of chest; push hard and fast — 100-120 compressions per minute.</li>
        <li><span class="step-badge">4</span> Depth: at least 5 cm. Allow full recoil between compressions.</li>
        <li><span class="step-badge">5</span> If trained: give 2 rescue breaths after every 30 compressions (30:2 ratio).</li>
        <li><span class="step-badge">6</span> Continue until help arrives or the person responds.</li>
      </ol>` },
      { title: '🩸 Severe Bleeding', body: `<ol>
        <li><span class="step-badge">1</span> Apply firm, direct pressure with a clean cloth or bandage.</li>
        <li><span class="step-badge">2</span> Do not remove the cloth if it soaks through — add more on top.</li>
        <li><span class="step-badge">3</span> Elevate the injured limb above heart level if possible.</li>
        <li><span class="step-badge">4</span> For limb wounds: apply a tourniquet 5-7 cm above the wound as last resort.</li>
        <li><span class="step-badge">5</span> Call 102 immediately for severe bleeding.</li>
      </ol>` },
      { title: '🌡️ Heatstroke / Hypothermia', body: `<ol>
        <li><span class="step-badge">HEAT</span> Move to shade or cool area. Remove excess clothing. Apply cool (not ice-cold) water. Fan the person. Give sips of water if conscious.</li>
        <li><span class="step-badge">COLD</span> Move to warm area. Replace wet clothes with dry ones. Cover with blankets. Give warm drinks if conscious. Do NOT rub limbs.</li>
        <li><span class="step-badge">!</span> Both are medical emergencies — call 102.</li>
      </ol>` },
    ],
    cyclone: [
      { title: '🌀 Before a Cyclone', body: `<ol>
        <li><span class="step-badge">1</span> Monitor IMD alerts — know the cyclone category (1-5).</li>
        <li><span class="step-badge">2</span> Stock 72+ hours of food, water, medicines, and flashlights.</li>
        <li><span class="step-badge">3</span> Secure or bring indoors all loose outdoor items (furniture, signs).</li>
        <li><span class="step-badge">4</span> Reinforce doors and windows with boards or storm shutters.</li>
        <li><span class="step-badge">5</span> Evacuate coastal and low-lying areas immediately if ordered.</li>
      </ol>` },
      { title: '🏠 During a Cyclone', body: `<ol>
        <li><span class="step-badge">1</span> Stay indoors in the strongest room (bathroom or interior room).</li>
        <li><span class="step-badge">2</span> Stay away from windows and glass.</li>
        <li><span class="step-badge">3</span> If the eye passes overhead, do NOT go outside — the worst is not over.</li>
        <li><span class="step-badge">4</span> Keep emergency kit within reach.</li>
        <li><span class="step-badge">5</span> Listen to battery-powered radio for official updates.</li>
      </ol>` },
    ],
  };

  // =====================================================
  //  DATA — First Aid Steps
  // =====================================================
  const FIRST_AID = {
    cpr: [
      { title: 'Check & Call', text: 'Tap shoulders firmly. If no response, call 102 immediately or ask someone to call.' },
      { title: 'Position', text: 'Lay the person on their back on a hard surface. Kneel beside them.' },
      { title: 'Chest Compressions', text: 'Interlock hands, place on centre of chest. Push down 5-6 cm at 100-120 per minute.' },
      { title: 'Rescue Breaths', text: 'Tilt head, lift chin, pinch nose, give 2 breaths of 1 second each. Watch for chest rise.' },
      { title: 'Continue', text: 'Alternate 30 compressions with 2 breaths until emergency services arrive.' },
    ],
    choking: [
      { title: 'Encourage Coughing', text: 'If person can cough forcefully, encourage them to continue — do not interfere.' },
      { title: '5 Back Blows', text: 'Lean them forward, give 5 firm blows between shoulder blades with heel of hand.' },
      { title: '5 Abdominal Thrusts', text: 'Stand behind, wrap arms around waist, fist above navel, thrust inward and upward sharply.' },
      { title: 'Alternate', text: 'Alternate 5 back blows and 5 abdominal thrusts until object dislodges or help arrives.' },
      { title: 'Unconscious', text: 'If person loses consciousness, begin CPR immediately and call 102.' },
    ],
    bleeding: [
      { title: 'Protect Yourself', text: 'Use gloves or plastic bags to protect against bloodborne infections if available.' },
      { title: 'Apply Pressure', text: 'Press firmly with clean cloth or bandage. Maintain pressure for 10+ minutes without peeking.' },
      { title: 'Do Not Remove', text: 'If cloth soaks through, add more on top. Removing the cloth disrupts clotting.' },
      { title: 'Elevate', text: 'Raise the injured area above heart level to reduce blood pressure at the wound.' },
      { title: 'Call 102', text: 'For severe or uncontrolled bleeding, always seek emergency medical attention.' },
    ],
    burn: [
      { title: 'Cool the Burn', text: 'Run cool (not cold) water over the burn for 10-20 minutes. Do not use ice.' },
      { title: 'Remove Rings', text: 'Remove jewelry near the burn before swelling makes this impossible.' },
      { title: 'Cover Loosely', text: 'Cover with a non-fluffy sterile bandage or cling wrap. Do not use adhesive bandages.' },
      { title: 'Do NOT', text: 'Never apply butter, toothpaste, ice, or burst blisters. This worsens the injury.' },
      { title: 'Seek Help', text: 'Call 102 for burns larger than 3 cm, on face/hands/genitals, or chemical/electrical burns.' },
    ],
    fracture: [
      { title: 'Immobilize', text: 'Do not move the injured limb. Stabilize it in the position you find it.' },
      { title: 'Splint', text: 'Pad and splint the fracture using rolled newspaper, sticks, or a SAM splint extending beyond joints above and below.' },
      { title: 'Treat Shock', text: 'Keep person lying down, warm, and calm. Elevate legs slightly unless head/spine injured.' },
      { title: 'Ice & Elevate', text: 'Apply ice pack wrapped in cloth. Elevate the limb above heart level if possible.' },
      { title: 'Seek Help', text: 'Call 102 for open fractures, suspected spine/pelvic injury, or if limb is numb or cold.' },
    ],
  };

  // =====================================================
  //  DATA — Quiz Questions
  // =====================================================
  const QUIZ_QUESTIONS = [
    { q: 'What is the universal emergency number in India?', opts: ['100','101','112','108'], ans: 2 },
    { q: 'During an earthquake, you should DROP, COVER, and ___?', opts: ['Run outside','Hold On','Call for help','Stand still'], ans: 1 },
    { q: 'A correct CPR compression rate is approximately:', opts: ['40-60/min','60-80/min','80-100/min','100-120/min'], ans: 3 },
    { q: 'How much floodwater can knock an adult off their feet?', opts: ['5 cm','15 cm','30 cm','60 cm'], ans: 1 },
    { q: 'For burns, you should apply:', opts: ['Butter','Ice','Cool running water','Toothpaste'], ans: 2 },
    { q: 'The PASS technique is used for:', opts: ['CPR','Fire extinguishers','Evacuations','Fractures'], ans: 1 },
    { q: 'During a cyclone, which room is safest?', opts: ['Kitchen','Balcony','Interior room without windows','Attic'], ans: 2 },
    { q: 'A receding ocean along the coast signals:', opts: ['Low tide','Good fishing','Possible tsunami','Safe swimming'], ans: 2 },
  ];

  // =====================================================
  //  DATA — Hotlines
  // =====================================================
  const HOTLINES = [
    { icon: '🌐', name: 'National Emergency', num: '112', desc: 'All emergencies — Police, Fire, Medical', bg: 'rgba(229,62,62,.12)' },
    { icon: '🚑', name: 'Ambulance', num: '102', desc: 'Medical emergency & ambulance', bg: 'rgba(56,161,105,.12)' },
    { icon: '🔥', name: 'Fire Services', num: '101', desc: 'Fire brigade and rescue', bg: 'rgba(255,107,0,.12)' },
    { icon: '👮', name: 'Police', num: '100', desc: 'Law enforcement', bg: 'rgba(49,130,206,.12)' },
    { icon: '🌊', name: 'NDRF Helpline', num: '011-24363260', desc: 'National Disaster Response Force', bg: 'rgba(147,51,234,.12)' },
    { icon: '☎️', name: 'Disaster Mgmt', num: '1800-11-1363', desc: 'NDMA control room (toll free)', bg: 'rgba(255,170,0,.12)' },
    { icon: '💊', name: 'Poison Control', num: '1800-116-117', desc: 'Poisoning emergencies', bg: 'rgba(229,62,62,.12)' },
    { icon: '🧠', name: 'Mental Health', num: 'iCall 9152987821', desc: '24/7 crisis counselling', bg: 'rgba(56,161,105,.12)' },
  ];

  // =====================================================
  //  DATA — Safety Tips
  // =====================================================
  const SAFETY_TIPS = [
    { title: 'Build a 72-Hour Kit', text: 'Store food, water (4 litres per person per day), medicines, torch, batteries, and documents in a waterproof bag ready to grab.' },
    { title: 'Know Your Exits', text: 'In any building, identify at least two exits. Practice evacuation routes with your family twice a year.' },
    { title: 'Stay Informed', text: 'Enable emergency alerts on your phone. Bookmark official sources: NDMA, IMD, and your state disaster authority.' },
    { title: 'Save Offline Maps', text: 'Download offline maps (Google Maps or Maps.me) for your city so you can navigate without mobile data.' },
    { title: 'Learn Basic First Aid', text: 'Take a certified CPR and first aid course. Knowing how to act in the first 4 minutes saves lives.' },
    { title: 'Power Bank Always Ready', text: 'Keep a fully charged power bank. Communication is your lifeline during disasters. Charge it monthly.' },
  ];

  // =====================================================
  //  DATA — Downloads
  // =====================================================
  const DOWNLOADS = [
    { icon: '📄', name: 'Emergency Preparedness Guide', size: 'PDF · 2.4 MB' },
    { icon: '🗺️', name: 'Evacuation Planning Template', size: 'PDF · 1.1 MB' },
    { icon: '🩺', name: 'First Aid Quick Reference Card', size: 'PDF · 890 KB' },
    { icon: '📋', name: 'Emergency Contacts Sheet', size: 'PDF · 340 KB' },
  ];

  // =====================================================
  //  DATA — Live Alerts
  // =====================================================
  const ALERTS = [
    { level: 'danger', title: 'Cyclone Warning – Odisha Coast', body: 'Severe cyclonic storm expected to make landfall between 12-18 hrs. Coastal districts urged to evacuate.', time: '5 min ago' },
    { level: 'warn',   title: 'Flash Flood Watch – Kerala Ghats', body: 'IMD issues orange alert for Wayanad, Idukki, and Palakkad districts due to extremely heavy rainfall.', time: '23 min ago' },
    { level: 'info',   title: 'Earthquake – 4.2M Near Shimla', body: 'Minor tremor recorded at 4.2 magnitude. No damage reported. Citizens advised to stay alert.', time: '1 hr ago' },
    { level: 'warn',   title: 'Heat Wave Advisory – Rajasthan', body: 'Temperature expected to exceed 48°C in Barmer, Jaisalmer. Avoid outdoor activity between 11AM–4PM.', time: '2 hr ago' },
    { level: 'safe',   title: 'All Clear – Tamil Nadu Floods', body: 'State authorities confirm water levels have receded in Chennai. Normalcy expected to return by tomorrow.', time: '4 hr ago' },
  ];

  // =====================================================
  //  PAGE LIST FOR HORIZONTAL SCROLLING
  // =====================================================
  const PAGE_ORDER = ['home','guides','tools','resources','contact'];
  const PAGE_LABEL = {
    home: 'Home', guides: 'Guides', tools: 'Tools',
    resources: 'Resources', contact: 'Contact'
  };

  // =====================================================
  //  THEME TOGGLE
  // =====================================================
  const themeToggle = document.getElementById('theme-toggle');
  let theme = localStorage.getItem('dsc-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  if (themeToggle) themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';

  if (themeToggle) themeToggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
    localStorage.setItem('dsc-theme', theme);
    if (map) { map.invalidateSize(); }
  });

  // =====================================================
  //  HAMBURGER MENU
  // =====================================================
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('#mobile-menu a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // =====================================================
  //  HORIZONTAL PAGE NAVIGATION
  //  (Each nav link slides the scroller to its page.)
  // =====================================================
  const hScroller = document.getElementById('h-scroller');
  const hProgressFill = document.getElementById('h-progress-fill');
  const hPrev = document.getElementById('h-prev');
  const hNext = document.getElementById('h-next');

  function pageIndex(name) { return Math.max(0, PAGE_ORDER.indexOf(name)); }

  function goToPage(name, opts = {}) {
    if (!hScroller) return;
    const idx = pageIndex(name);
    const el  = document.getElementById('page-' + name);
    if (!el) return;
    hScroller.scrollTo({ left: idx * window.innerWidth, behavior: opts.instant ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#' + name);
    updateActiveNav(name);
    updateProgress(idx);
    // Speak page name if voice TTS is enabled
    if (opts.speak && voiceTTSEnabled) speak(`Opening ${PAGE_LABEL[name] || name}.`);
  }

  function currentPageName() {
    if (!hScroller) return 'home';
    const idx = Math.round(hScroller.scrollLeft / window.innerWidth);
    return PAGE_ORDER[idx] || 'home';
  }

  function updateActiveNav(name) {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelectorAll(`.nav-link[data-page="${name}"]`).forEach(l => l.classList.add('active'));
    if (hPrev) hPrev.disabled = pageIndex(name) === 0;
    if (hNext) hNext.disabled = pageIndex(name) === PAGE_ORDER.length - 1;
  }

  function updateProgress(idx) {
    if (!hProgressFill) return;
    const pct = ((idx + 1) / PAGE_ORDER.length) * 100;
    hProgressFill.style.width = pct + '%';
  }

  // Intercept ALL data-page anchor clicks
  document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      goToPage(link.getAttribute('data-page'));
    });
  });

  // Sync nav on horizontal scroll
  if (hScroller) {
    let scrollTimer = null;
    hScroller.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const name = currentPageName();
        updateActiveNav(name);
        updateProgress(pageIndex(name));
        history.replaceState(null, '', '#' + name);
      }, 80);
    });
  }

  // Arrow controls
  if (hPrev) hPrev.addEventListener('click', () => {
    const idx = pageIndex(currentPageName());
    if (idx > 0) goToPage(PAGE_ORDER[idx - 1]);
  });
  if (hNext) hNext.addEventListener('click', () => {
    const idx = pageIndex(currentPageName());
    if (idx < PAGE_ORDER.length - 1) goToPage(PAGE_ORDER[idx + 1]);
  });

  // Keyboard arrows (← →) to flip pages
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select')) return;
    if (e.key === 'ArrowRight') {
      const idx = pageIndex(currentPageName());
      if (idx < PAGE_ORDER.length - 1) { e.preventDefault(); goToPage(PAGE_ORDER[idx + 1]); }
    } else if (e.key === 'ArrowLeft') {
      const idx = pageIndex(currentPageName());
      if (idx > 0) { e.preventDefault(); goToPage(PAGE_ORDER[idx - 1]); }
    }
  });

  // Resync if window resizes (recompute scroll positions)
  window.addEventListener('resize', () => {
    const name = currentPageName();
    goToPage(name, { instant: true });
    if (map) map.invalidateSize();
  });

  // =====================================================
  //  SOS MODAL
  // =====================================================
  const sosModal = document.getElementById('sos-modal');
  function openSOSModal() { if (sosModal) { sosModal.classList.add('open'); document.body.style.overflow = 'hidden'; } }
  function closeSOSModal() { if (sosModal) { sosModal.classList.remove('open'); document.body.style.overflow = ''; } }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSOSModal(); });
  window.openSOSModal = openSOSModal;
  window.closeSOSModal = closeSOSModal;

  // =====================================================
  //  LIVE ALERTS RENDER
  // =====================================================
  const alertColors = { danger: '#e53e3e', warn: '#ffaa00', info: '#3182ce', safe: '#38a169' };
  function renderAlerts() {
    const container = document.getElementById('alerts-container');
    if (!container) return;
    container.innerHTML = ALERTS.map(a => `
      <article class="alert-item" aria-label="${a.level} alert: ${a.title}">
        <div class="alert-dot" style="background:${alertColors[a.level]};box-shadow:0 0 8px ${alertColors[a.level]}50;"></div>
        <div class="alert-text">
          <div class="alert-title">${a.title}</div>
          <div class="alert-body">${a.body}</div>
          <div class="alert-time">⏱ ${a.time}</div>
        </div>
        <span class="badge badge-${a.level === 'danger' ? 'danger' : a.level === 'warn' ? 'warn' : a.level === 'safe' ? 'safe' : 'info'}">${a.level.toUpperCase()}</span>
      </article>
    `).join('');
  }
  renderAlerts();

  // =====================================================
  //  SURVIVAL GUIDES — ACCORDIONS
  // =====================================================
  function buildAccordions(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = items.map((item, i) => `
      <div class="accordion-item">
        <button class="accordion-trigger" aria-expanded="false" aria-controls="acc-body-${containerId}-${i}" id="acc-btn-${containerId}-${i}">
          ${item.title}
          <span class="acc-icon" aria-hidden="true">+</span>
        </button>
        <div class="accordion-body" id="acc-body-${containerId}-${i}" role="region" aria-labelledby="acc-btn-${containerId}-${i}">
          <div class="accordion-content">${item.body}</div>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.accordion-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const body = document.getElementById(trigger.getAttribute('aria-controls'));
        const open = body.classList.toggle('open');
        trigger.classList.toggle('open', open);
        trigger.setAttribute('aria-expanded', String(open));
      });
    });
  }

  Object.keys(GUIDES).forEach(key => buildAccordions(`${key}-accordions`, GUIDES[key]));

  // Guide Tab switching
  function selectGuide(guide) {
    document.querySelectorAll('.guide-tab').forEach(t => {
      const match = t.dataset.guide === guide;
      t.classList.toggle('active', match);
      t.setAttribute('aria-selected', String(match));
    });
    document.querySelectorAll('.guide-panel').forEach(p => p.classList.remove('active'));
    const panel = document.getElementById(`guide-${guide}`);
    if (panel) panel.classList.add('active');
  }
  document.querySelectorAll('.guide-tab').forEach(tab => {
    tab.addEventListener('click', () => selectGuide(tab.dataset.guide));
  });

  // =====================================================
  //  EMERGENCY CHECKLIST
  // =====================================================
  const PRESETS = {
    gobag: ['Water (1L per person)','Non-perishable food (3 days)','First aid kit','Torch & batteries','Phone charger & power bank','Cash & documents (ID, insurance)','Medications (7-day supply)','Whistle & signal mirror','Change of clothes','Emergency blanket'],
    shelter: ['Water (4L per person per day)','Canned goods (2 weeks)','Manual can opener','Candles & matches','Battery radio','Dust masks (N95)','Plastic sheeting & tape','Wrench to shut off gas','Sanitation supplies','Local maps (offline/paper)'],
    medical: ['Bandages & gauze','Antiseptic wipes & cream','Paracetamol / Ibuprofen','Antihistamines','Digital thermometer','CPR face shield','Elastic bandages','Prescription medications','Medical gloves','Emergency contacts card'],
  };

  let checklist = JSON.parse(localStorage.getItem('dsc-checklist') || '[]');

  function saveChecklist() { localStorage.setItem('dsc-checklist', JSON.stringify(checklist)); }

  function renderChecklist() {
    const container = document.getElementById('checklist-items');
    if (!container) return;
    container.innerHTML = checklist.map((item, i) => `
      <div class="checklist-item ${item.done ? 'done' : ''}" role="listitem">
        <button class="item-check" aria-label="${item.done ? 'Mark incomplete' : 'Mark complete'}: ${item.text}" onclick="toggleItem(${i})">
          ${item.done ? '✓' : ''}
        </button>
        <span class="item-text">${item.text}</span>
        <button class="item-del" aria-label="Delete: ${item.text}" onclick="deleteItem(${i})">🗑</button>
      </div>
    `).join('') || '<p style="color:var(--clr-muted);font-size:.85rem;text-align:center;padding:12px;">No items yet. Add one above or load a preset.</p>';
    updateChecklistProgress();
  }

  function addChecklistItem(text) {
    const input = document.getElementById('checklist-input');
    const val = (text || (input ? input.value : '')).trim();
    if (!val) return;
    checklist.push({ text: val, done: false });
    if (input) input.value = '';
    saveChecklist(); renderChecklist();
  }
  window.addChecklistItem = addChecklistItem;

  function toggleItem(i) {
    checklist[i].done = !checklist[i].done;
    saveChecklist(); renderChecklist();
  }
  window.toggleItem = toggleItem;

  function deleteItem(i) {
    checklist.splice(i, 1);
    saveChecklist(); renderChecklist();
  }
  window.deleteItem = deleteItem;

  function loadPreset(key) {
    PRESETS[key].forEach(t => { if (!checklist.find(c => c.text === t)) checklist.push({ text: t, done: false }); });
    saveChecklist(); renderChecklist();
  }
  window.loadPreset = loadPreset;

  function clearChecklist() { checklist = []; saveChecklist(); renderChecklist(); }
  window.clearChecklist = clearChecklist;

  function updateChecklistProgress() {
    const fill = document.getElementById('progress-fill');
    if (!fill) return;
    const total = checklist.length, done = checklist.filter(c => c.done).length;
    const pct = total ? Math.round((done/total)*100) : 0;
    fill.style.width = pct + '%';
    const pt = document.getElementById('progress-text');
    const pw = document.getElementById('progress-bar-wrap');
    if (pt) pt.textContent = `${done} / ${total} items completed`;
    if (pw) pw.setAttribute('aria-valuenow', pct);
  }

  const chkInput = document.getElementById('checklist-input');
  if (chkInput) chkInput.addEventListener('keydown', e => { if (e.key === 'Enter') addChecklistItem(); });
  renderChecklist();

  // =====================================================
  //  FIRST AID GUIDE
  // =====================================================
  let currentFA = 'cpr';
  function renderFA(key) {
    currentFA = key;
    const steps = FIRST_AID[key];
    const faSteps = document.getElementById('fa-steps');
    if (!faSteps) return;
    faSteps.innerHTML = steps.map((s, i) => `
      <div class="fa-step">
        <div class="fa-step-num">${i+1}</div>
        <div class="fa-step-text"><strong>${s.title}</strong>${s.text}</div>
      </div>
    `).join('');
    document.querySelectorAll('.fa-tab').forEach(t => t.classList.toggle('active', t.dataset.fa === key));
  }
  document.querySelectorAll('.fa-tab').forEach(tab => {
    tab.addEventListener('click', () => renderFA(tab.dataset.fa));
  });
  renderFA('cpr');

  // =====================================================
  //  SURVIVAL QUIZ
  // =====================================================
  let quizIndex = 0, quizScore = 0, quizAnswered = false;
  const shuffledQ = [...QUIZ_QUESTIONS].sort(() => Math.random() - .5);

  function renderQuizQuestion() {
    const q = shuffledQ[quizIndex];
    const qNumEl = document.getElementById('quiz-q-num');
    if (!qNumEl) return;
    qNumEl.textContent = `Question ${quizIndex+1} of ${shuffledQ.length} · Survival Quiz`;
    document.getElementById('quiz-question').textContent = q.q;
    document.getElementById('quiz-feedback').textContent = '';
    document.getElementById('quiz-feedback').className = 'quiz-feedback';
    document.getElementById('quiz-score').textContent = `Score: ${quizScore}`;
    document.getElementById('quiz-next-btn').textContent = quizIndex < shuffledQ.length - 1 ? 'Next →' : 'Restart';
    quizAnswered = false;
    const optsEl = document.getElementById('quiz-options');
    optsEl.innerHTML = q.opts.map((opt, i) => `
      <button class="quiz-option" onclick="answerQuiz(${i})">${opt}</button>
    `).join('');
  }
  function answerQuiz(i) {
    if (quizAnswered) return;
    quizAnswered = true;
    const q = shuffledQ[quizIndex];
    const opts = document.querySelectorAll('.quiz-option');
    opts.forEach(o => o.disabled = true);
    opts[q.ans].classList.add('correct');
    const fb = document.getElementById('quiz-feedback');
    if (i === q.ans) {
      opts[i].classList.add('correct');
      quizScore++;
      fb.textContent = '✅ Correct! Well done.'; fb.className = 'quiz-feedback ok';
    } else {
      opts[i].classList.add('wrong');
      fb.textContent = `❌ Incorrect. The answer is: ${q.opts[q.ans]}`; fb.className = 'quiz-feedback bad';
    }
    document.getElementById('quiz-score').textContent = `Score: ${quizScore}`;
  }
  window.answerQuiz = answerQuiz;
  function nextQuizQuestion() {
    quizIndex++;
    if (quizIndex >= shuffledQ.length) {
      quizIndex = 0; quizScore = 0;
      shuffledQ.sort(() => Math.random() - .5);
    }
    renderQuizQuestion();
  }
  window.nextQuizQuestion = nextQuizQuestion;
  renderQuizQuestion();

  // =====================================================
  //  HOTLINES / TIPS / DOWNLOADS RENDER
  // =====================================================
  const hotlinesGrid = document.getElementById('hotlines-grid');
  if (hotlinesGrid) hotlinesGrid.innerHTML = HOTLINES.map(h => `
    <a href="tel:${h.num.replace(/[^0-9+]/g,'')}" class="hotline-card" aria-label="Call ${h.name}: ${h.num}">
      <div class="hotline-icon" style="background:${h.bg}">${h.icon}</div>
      <div class="hotline-info">
        <div class="hotline-name">${h.name}</div>
        <div class="hotline-num">${h.num}</div>
        <div class="hotline-desc">${h.desc}</div>
      </div>
    </a>
  `).join('');

  const tipsGrid = document.getElementById('tips-grid');
  if (tipsGrid) tipsGrid.innerHTML = SAFETY_TIPS.map((t, i) => `
    <div class="tip-card" role="article">
      <div class="tip-num" aria-hidden="true">${String(i+1).padStart(2,'0')}</div>
      <div class="tip-content">
        <h4>${t.title}</h4>
        <p>${t.text}</p>
      </div>
    </div>
  `).join('');

  const downloadsGrid = document.getElementById('downloads-grid');
  if (downloadsGrid) downloadsGrid.innerHTML = DOWNLOADS.map(d => `
    <div class="download-card" role="article" tabindex="0" aria-label="Download: ${d.name}">
      <div class="dl-icon" aria-hidden="true">${d.icon}</div>
      <div class="dl-info">
        <div class="dl-name">${d.name}</div>
        <div class="dl-size">${d.size}</div>
      </div>
      <button class="btn btn-outline btn-sm" onclick="alert('In a real deployment, this would download the PDF guide.')">↓ Download</button>
    </div>
  `).join('');

  // =====================================================
  //  WEATHER API (Open-Meteo — no key required)
  // =====================================================
  const WX_CODES = {
    0:'Clear ☀️', 1:'Mainly Clear 🌤️', 2:'Partly Cloudy ⛅', 3:'Overcast ☁️',
    45:'Foggy 🌫️', 48:'Icy Fog 🌫️', 51:'Light Drizzle 🌦️', 53:'Drizzle 🌦️',
    55:'Heavy Drizzle 🌧️', 61:'Light Rain 🌧️', 63:'Rain 🌧️', 65:'Heavy Rain 🌧️',
    71:'Light Snow 🌨️', 73:'Snow 🌨️', 80:'Showers 🌦️', 81:'Heavy Showers 🌧️',
    95:'Thunderstorm ⛈️', 96:'Thunderstorm with Hail ⛈️',
  };

  async function fetchWeather(lat, lon) {
    try {
      const wc = document.getElementById('weather-content');
      if (!wc) return;
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Weather API error');
      const data = await res.json();
      const c = data.current;
      const desc = WX_CODES[c.weather_code] || `Code ${c.weather_code}`;
      wc.innerHTML = `
        <div class="weather-main">
          <div class="weather-temp">${Math.round(c.temperature_2m)}°C</div>
          <div class="weather-details">
            <div class="weather-desc">${desc}</div>
            <div class="weather-meta">Feels like ${Math.round(c.apparent_temperature)}°C · Updated now</div>
          </div>
        </div>
        <div class="weather-extras">
          <div class="wx-item"><span class="wx-val">${c.relative_humidity_2m}%</span><span class="wx-lbl">Humidity</span></div>
          <div class="wx-item"><span class="wx-val">${Math.round(c.wind_speed_10m)} km/h</span><span class="wx-lbl">Wind</span></div>
          <div class="wx-item"><span class="wx-val">${desc.split(' ').pop()}</span><span class="wx-lbl">Condition</span></div>
        </div>
      `;
    } catch (err) {
      const wl = document.getElementById('weather-loading');
      if (wl) wl.textContent = '⚠️ Weather data unavailable. Enable location to retry.';
    }
  }

  // =====================================================
  //  LEAFLET MAP — now with live Overpass / OSM POI data
  // =====================================================
  let map = null;
  let userLat = 28.6139, userLon = 77.2090; // Default: New Delhi
  let userMarker = null;
  let allMarkers = [];        // {marker, type}
  let currentFilter = 'hospital';
  const POI_COLORS = {
    hospital: '#e53e3e',
    shelter:  '#3182ce',
    police:   '#3182ce',
    fire:     '#ff6b00',
  };
  const POI_ICONS = {
    hospital: '🏥', shelter: '🏠', police: '👮', fire: '🚒'
  };

  function setMapStatus(msg) {
    const el = document.getElementById('map-status');
    if (el) el.textContent = msg;
  }

  function initMap(lat, lon) {
    const mapEl = document.getElementById('leaflet-map');
    if (!mapEl) return;
    userLat = lat; userLon = lon;
    if (map) { map.remove(); map = null; }
    allMarkers = [];

    map = L.map('leaflet-map', { zoomControl: true, scrollWheelZoom: true }).setView([lat, lon], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors', maxZoom: 19
    }).addTo(map);

    userMarker = L.circleMarker([lat, lon], {
      radius: 10, fillColor: '#ff6b00', fillOpacity: 1, color: '#fff', weight: 2
    }).addTo(map).bindPopup('<strong>📍 You are here</strong>');

    // Fetch live POIs
    fetchPOIs(lat, lon);
  }

  // Build Overpass query for hospitals, police, fire stations, and shelters within ~5km
  async function fetchPOIs(lat, lon) {
    setMapStatus('🔄 Fetching nearby emergency centers from OpenStreetMap…');
    const radius = 5000; // metres
    const query = `
      [out:json][timeout:25];
      (
        node["amenity"="hospital"](around:${radius},${lat},${lon});
        way["amenity"="hospital"](around:${radius},${lat},${lon});
        node["amenity"="clinic"](around:${radius},${lat},${lon});
        node["amenity"="police"](around:${radius},${lat},${lon});
        node["amenity"="fire_station"](around:${radius},${lat},${lon});
        node["emergency"="shelter"](around:${radius},${lat},${lon});
        node["amenity"="shelter"](around:${radius},${lat},${lon});
      );
      out center 60;
    `;
    const endpoints = [
      'https://overpass-api.de/api/interpreter',
      'https://overpass.kumi.systems/api/interpreter',
    ];
    let data = null;
    for (const url of endpoints) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: 'data=' + encodeURIComponent(query),
        });
        if (res.ok) { data = await res.json(); break; }
      } catch (e) { /* try next */ }
    }
    if (!data || !data.elements) {
      setMapStatus('⚠️ Live POI fetch failed. Falling back to default markers.');
      addFallbackMarkers();
      return;
    }
    const pois = data.elements.map(el => {
      const lat2 = el.lat || (el.center && el.center.lat);
      const lon2 = el.lon || (el.center && el.center.lon);
      if (!lat2 || !lon2) return null;
      const tags = el.tags || {};
      let type = 'hospital';
      if (tags.amenity === 'police') type = 'police';
      else if (tags.amenity === 'fire_station') type = 'fire';
      else if (tags.amenity === 'shelter' || tags.emergency === 'shelter') type = 'shelter';
      else if (tags.amenity === 'hospital' || tags.amenity === 'clinic') type = 'hospital';
      const name = tags.name || tags['name:en'] || tags['operator'] || (type.charAt(0).toUpperCase() + type.slice(1));
      return { lat: lat2, lon: lon2, type, name };
    }).filter(Boolean);

    if (!pois.length) {
      setMapStatus('No emergency centers found within 5 km. Showing fallback markers.');
      addFallbackMarkers();
      return;
    }

    pois.forEach(p => addPOIMarker(p));
    applyFilter(currentFilter);
    const counts = pois.reduce((acc, p) => (acc[p.type] = (acc[p.type] || 0) + 1, acc), {});
    setMapStatus(
      `✅ Found near you — ${counts.hospital||0} hospitals · ${counts.shelter||0} shelters · ${counts.police||0} police · ${counts.fire||0} fire stations.`
    );
  }

  function addPOIMarker(p) {
    const color = POI_COLORS[p.type] || '#ff6b00';
    const icon  = POI_ICONS[p.type]  || '📍';
    const marker = L.marker([p.lat, p.lon], {
      icon: L.divIcon({
        html: `<div style="font-size:22px;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,.5));">${icon}</div>`,
        className: '', iconSize: [28, 28], iconAnchor: [14, 14],
      })
    }).bindPopup(`<strong>${icon} ${p.name}</strong><br/><em style="color:${color}">${p.type}</em><br/><a href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}" target="_blank" rel="noopener">🧭 Directions</a>`);
    marker.poiType = p.type;
    allMarkers.push(marker);
  }

  function addFallbackMarkers() {
    const fallback = [
      { type:'hospital', lat:userLat+0.012, lon:userLon+0.010, name:'Nearest Hospital (sample)' },
      { type:'hospital', lat:userLat-0.008, lon:userLon-0.011, name:'Community Hospital (sample)' },
      { type:'shelter',  lat:userLat+0.014, lon:userLon-0.008, name:'Community Shelter (sample)' },
      { type:'police',   lat:userLat+0.005, lon:userLon-0.012, name:'Police Station (sample)' },
      { type:'fire',     lat:userLat-0.011, lon:userLon+0.013, name:'Fire Station (sample)' },
    ];
    fallback.forEach(addPOIMarker);
    applyFilter(currentFilter);
  }

  function applyFilter(type) {
    if (!map) return;
    currentFilter = type;
    allMarkers.forEach(m => {
      if (m.poiType === type) { if (!map.hasLayer(m)) m.addTo(map); }
      else { if (map.hasLayer(m)) map.removeLayer(m); }
    });
  }

  function filterMapPins(type, btn) {
    document.querySelectorAll('.map-cat-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    applyFilter(type);
  }
  window.filterMapPins = filterMapPins;

  // "Locate Me" — re-request geolocation
  function locateMe() {
    if (!navigator.geolocation) { setMapStatus('⚠️ Geolocation not supported in this browser.'); return; }
    setMapStatus('📡 Detecting your location…');
    navigator.geolocation.getCurrentPosition(
      pos => {
        initMap(pos.coords.latitude, pos.coords.longitude);
        fetchWeather(pos.coords.latitude, pos.coords.longitude);
        const cfLoc = document.getElementById('cf-location');
        if (cfLoc) cfLoc.value = `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
      },
      err => { setMapStatus('⚠️ Location denied. Using default (New Delhi).'); }
    );
  }
  window.locateMe = locateMe;

  // Initial geolocation
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        initMap(pos.coords.latitude, pos.coords.longitude);
        fetchWeather(pos.coords.latitude, pos.coords.longitude);
        const cfLoc = document.getElementById('cf-location');
        if (cfLoc) cfLoc.value = `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
      },
      () => {
        initMap(userLat, userLon);
        fetchWeather(userLat, userLon);
        const wl = document.getElementById('weather-loading');
        if (wl) wl.textContent = '📡 Location denied — showing New Delhi weather';
        setMapStatus('Location denied — showing New Delhi.');
      },
      { timeout: 10000 }
    );
  } else {
    initMap(userLat, userLon);
    fetchWeather(userLat, userLon);
  }

  // Re-invalidate map size when tools page becomes visible
  if (hScroller) {
    hScroller.addEventListener('scroll', () => {
      if (currentPageName() === 'tools' && map) setTimeout(() => map.invalidateSize(), 200);
    });
  }

  // =====================================================
  //  CONTACT FORM VALIDATION
  // =====================================================
  const form = document.getElementById('contact-form');
  function setError(id, msg) {
    const el = document.getElementById(id);
    if (el) { el.textContent = msg; }
    const fieldId = id.replace('err-', 'cf-');
    const field = document.getElementById(fieldId);
    if (field) field.classList.toggle('error', !!msg);
  }
  function validateForm() {
    let valid = true;
    const name  = document.getElementById('cf-name').value.trim();
    const phone = document.getElementById('cf-phone').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const type  = document.getElementById('cf-type').value;
    const msg   = document.getElementById('cf-msg').value.trim();
    const consent = document.getElementById('cf-consent').checked;
    setError('err-name',    name  ? '' : 'Full name is required.');
    setError('err-phone',   /^[+0-9\s\-]{7,15}$/.test(phone) ? '' : 'Enter a valid phone number.');
    setError('err-email',   /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Enter a valid email address.');
    setError('err-type',    type  ? '' : 'Please select a request type.');
    setError('err-msg',     msg.length >= 10 ? '' : 'Message must be at least 10 characters.');
    setError('err-consent', consent ? '' : 'You must confirm the information is accurate.');
    if (!name || !/^[+0-9\s\-]{7,15}$/.test(phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !type || msg.length < 10 || !consent) valid = false;
    return valid;
  }
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateForm()) return;
    if (document.getElementById('cf-save').checked) {
      const contacts = JSON.parse(localStorage.getItem('dsc-contacts') || '[]');
      contacts.push({
        name:  document.getElementById('cf-name').value.trim(),
        phone: document.getElementById('cf-phone').value.trim(),
        email: document.getElementById('cf-email').value.trim(),
        saved: new Date().toLocaleDateString(),
      });
      localStorage.setItem('dsc-contacts', JSON.stringify(contacts));
      renderSavedContacts();
    }
    form.style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
    setTimeout(() => {
      form.reset(); form.style.display = 'block';
      document.getElementById('form-success').style.display = 'none';
    }, 5000);
  });
  function renderSavedContacts() {
    const contacts = JSON.parse(localStorage.getItem('dsc-contacts') || '[]');
    const sec = document.getElementById('saved-contacts-section');
    if (!sec) return;
    if (contacts.length === 0) { sec.innerHTML = ''; return; }
    sec.innerHTML = `
      <h4 style="font-size:.85rem;font-weight:700;color:var(--clr-heading);margin-bottom:12px;">💾 Saved Emergency Contacts</h4>
      ${contacts.map((c,i) => `
        <div style="background:var(--clr-surface);border:1px solid var(--clr-border);border-radius:var(--radius);padding:12px;margin-bottom:8px;font-size:.82rem;">
          <strong style="color:var(--clr-heading);">${c.name}</strong> · <span style="color:var(--clr-accent);">${c.phone}</span>
          <br/><span style="color:var(--clr-muted);">${c.email} · Saved ${c.saved}</span>
          <button onclick="deleteContact(${i})" style="float:right;background:none;border:none;color:var(--clr-danger);cursor:pointer;font-size:.8rem;">✕</button>
        </div>
      `).join('')}
    `;
  }
  function deleteContact(i) {
    const contacts = JSON.parse(localStorage.getItem('dsc-contacts') || '[]');
    contacts.splice(i, 1);
    localStorage.setItem('dsc-contacts', JSON.stringify(contacts));
    renderSavedContacts();
  }
  window.deleteContact = deleteContact;
  renderSavedContacts();

  // =====================================================
  //  VOICE ASSISTANT (improved)
  //  - Many more commands (page nav, guide selection, first aid, theme, SOS, locate)
  //  - Text-to-speech responses (when supported)
  //  - Persistent panel with clickable command chips
  //  - Continuous-listen toggle when wake word "assistant" / "hey survival" heard
  // =====================================================
  const voiceFab = document.getElementById('voice-fab');
  const voiceTooltip = document.getElementById('voice-tooltip');
  const voicePanel = document.getElementById('voice-panel');
  const voicePanelClose = document.getElementById('voice-panel-close');
  const voiceTranscript = document.getElementById('voice-transcript');
  const voiceCommandsList = document.getElementById('voice-commands-list');
  let recognition = null;
  let voiceTTSEnabled = true;

  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-IN';
      u.rate = 1.02;
      u.pitch = 1;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  // Command map — each entry has phrases + an action + a short description
  const VOICE_COMMANDS = [
    { phrases: ['sos','help me','emergency'],
      desc: 'Open SOS modal',
      action: () => { openSOSModal(); speak('Opening SOS. Choose the type of emergency.'); } },

    { phrases: ['call police','police number','dial 100'],
      desc: 'Call Police (100)',
      action: () => { speak('Dialing Police one hundred.'); window.location.href = 'tel:100'; } },
    { phrases: ['call ambulance','dial 102','ambulance'],
      desc: 'Call Ambulance (102)',
      action: () => { speak('Dialing ambulance one zero two.'); window.location.href = 'tel:102'; } },
    { phrases: ['call fire','fire brigade','dial 101'],
      desc: 'Call Fire (101)',
      action: () => { speak('Dialing fire one zero one.'); window.location.href = 'tel:101'; } },
    { phrases: ['call 112','call emergency','national emergency'],
      desc: 'Call 112',
      action: () => { speak('Dialing one one two.'); window.location.href = 'tel:112'; } },

    { phrases: ['go home','home page','open home'],
      desc: 'Go to Home page',
      action: () => goToPage('home', { speak: true }) },
    { phrases: ['go to guides','open guides','show guides','survival guides'],
      desc: 'Go to Guides page',
      action: () => goToPage('guides', { speak: true }) },
    { phrases: ['go to tools','open tools','show tools','emergency tools'],
      desc: 'Go to Tools page',
      action: () => goToPage('tools', { speak: true }) },
    { phrases: ['go to resources','open resources','show hotlines','resources'],
      desc: 'Go to Resources page',
      action: () => goToPage('resources', { speak: true }) },
    { phrases: ['go to contact','open contact','contact help','contact'],
      desc: 'Go to Contact page',
      action: () => goToPage('contact', { speak: true }) },

    { phrases: ['next page','next','swipe right'],
      desc: 'Next page',
      action: () => { hNext && hNext.click(); } },
    { phrases: ['previous page','previous','back','swipe left'],
      desc: 'Previous page',
      action: () => { hPrev && hPrev.click(); } },

    { phrases: ['flood','flood guide','flood protocol'],
      desc: 'Flood guide',
      action: () => { goToPage('guides'); setTimeout(()=>{ selectGuide('flood'); speak('Showing flood protocol.'); }, 250); } },
    { phrases: ['fire','fire guide'],
      desc: 'Fire guide',
      action: () => { goToPage('guides'); setTimeout(()=>{ selectGuide('fire'); speak('Showing fire protocol.'); }, 250); } },
    { phrases: ['earthquake','earthquake guide'],
      desc: 'Earthquake guide',
      action: () => { goToPage('guides'); setTimeout(()=>{ selectGuide('earthquake'); speak('Showing earthquake protocol.'); }, 250); } },
    { phrases: ['medical','medical guide'],
      desc: 'Medical guide',
      action: () => { goToPage('guides'); setTimeout(()=>{ selectGuide('medical'); speak('Showing medical protocol.'); }, 250); } },
    { phrases: ['cyclone','cyclone guide','hurricane'],
      desc: 'Cyclone guide',
      action: () => { goToPage('guides'); setTimeout(()=>{ selectGuide('cyclone'); speak('Showing cyclone protocol.'); }, 250); } },

    { phrases: ['cpr','show cpr'],
      desc: 'First-aid: CPR',
      action: () => { goToPage('tools'); setTimeout(()=>{ renderFA('cpr'); speak('Showing CPR steps.'); }, 250); } },
    { phrases: ['choking'],
      desc: 'First-aid: Choking',
      action: () => { goToPage('tools'); setTimeout(()=>{ renderFA('choking'); speak('Showing choking first aid.'); }, 250); } },
    { phrases: ['bleeding'],
      desc: 'First-aid: Bleeding',
      action: () => { goToPage('tools'); setTimeout(()=>{ renderFA('bleeding'); speak('Showing bleeding first aid.'); }, 250); } },
    { phrases: ['burn','burns'],
      desc: 'First-aid: Burns',
      action: () => { goToPage('tools'); setTimeout(()=>{ renderFA('burn'); speak('Showing burn first aid.'); }, 250); } },
    { phrases: ['fracture','broken bone'],
      desc: 'First-aid: Fracture',
      action: () => { goToPage('tools'); setTimeout(()=>{ renderFA('fracture'); speak('Showing fracture first aid.'); }, 250); } },

    { phrases: ['locate me','find hospitals','find nearby','where am i'],
      desc: 'Re-detect location',
      action: () => { goToPage('tools'); setTimeout(locateMe, 250); speak('Re-detecting your location.'); } },
    { phrases: ['show hospitals','hospitals'],
      desc: 'Show hospitals',
      action: () => { goToPage('tools'); setTimeout(()=>{ filterMapPins('hospital', document.querySelector('[data-cat="hospital"]')); speak('Showing nearby hospitals.'); }, 250); } },
    { phrases: ['show shelters','shelters'],
      desc: 'Show shelters',
      action: () => { goToPage('tools'); setTimeout(()=>{ filterMapPins('shelter', document.querySelector('[data-cat="shelter"]')); speak('Showing nearby shelters.'); }, 250); } },
    { phrases: ['show police'],
      desc: 'Show police stations',
      action: () => { goToPage('tools'); setTimeout(()=>{ filterMapPins('police', document.querySelector('[data-cat="police"]')); speak('Showing police stations.'); }, 250); } },
    { phrases: ['show fire stations'],
      desc: 'Show fire stations',
      action: () => { goToPage('tools'); setTimeout(()=>{ filterMapPins('fire', document.querySelector('[data-cat="fire"]')); speak('Showing fire stations.'); }, 250); } },

    { phrases: ['checklist','show checklist'],
      desc: 'Open checklist',
      action: () => { goToPage('tools'); speak('Opening your checklist.'); } },

    { phrases: ['dark mode','night mode'],
      desc: 'Dark mode',
      action: () => { if (theme === 'light' && themeToggle) themeToggle.click(); speak('Dark mode on.'); } },
    { phrases: ['light mode','day mode'],
      desc: 'Light mode',
      action: () => { if (theme === 'dark' && themeToggle) themeToggle.click(); speak('Light mode on.'); } },

    { phrases: ['mute','stop speaking','silence'],
      desc: 'Mute voice replies',
      action: () => { voiceTTSEnabled = false; showVoiceMsg('🔇 Voice replies muted.'); } },
    { phrases: ['unmute','speak'],
      desc: 'Unmute voice replies',
      action: () => { voiceTTSEnabled = true; speak('Voice replies on.'); } },

    { phrases: ['what can you do','help','commands'],
      desc: 'List commands',
      action: () => { if (voicePanel) voicePanel.classList.add('open'); speak('Here are some things I can do.'); } },
  ];

  // Render command chips into the panel
  if (voiceCommandsList) {
    voiceCommandsList.innerHTML = VOICE_COMMANDS.map(c => `
      <button class="voice-cmd-chip" data-cmd="${c.phrases[0]}">${c.desc}</button>
    `).join('');
    voiceCommandsList.querySelectorAll('.voice-cmd-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const cmd = VOICE_COMMANDS.find(c => c.phrases[0] === chip.dataset.cmd);
        if (cmd) cmd.action();
      });
    });
  }

  if (voicePanelClose) voicePanelClose.addEventListener('click', () => voicePanel.classList.remove('open'));

  function showVoiceMsg(msg, duration=3000) {
    if (voiceTooltip) {
      voiceTooltip.textContent = msg; voiceTooltip.classList.add('show');
      setTimeout(() => voiceTooltip.classList.remove('show'), duration);
    }
    if (voiceTranscript) voiceTranscript.textContent = msg;
  }

  function runVoiceCommand(transcript) {
    const t = transcript.toLowerCase();
    for (const cmd of VOICE_COMMANDS) {
      for (const phrase of cmd.phrases) {
        if (t.includes(phrase)) {
          cmd.action();
          return true;
        }
      }
    }
    return false;
  }

  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SR();
    recognition.lang = 'en-IN';
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 3;

    recognition.onresult = (event) => {
      let interim = '', final = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const r = event.results[i];
        if (r.isFinal) final += r[0].transcript;
        else interim += r[0].transcript;
      }
      const live = (final || interim).trim();
      if (live) {
        if (voiceTranscript) voiceTranscript.textContent = `🎙️ "${live}"`;
        showVoiceMsg(`🎙️ "${live}"`, 1500);
      }
      if (final) {
        const matched = runVoiceCommand(final);
        if (!matched) {
          showVoiceMsg(`❓ Command not recognised. Try the chips below.`, 4000);
          if (voiceTTSEnabled) speak("Sorry, I didn't catch that. Try saying SOS, go to tools, or show hospitals.");
          if (voicePanel) voicePanel.classList.add('open');
        }
      }
    };

    recognition.onerror = (e) => {
      showVoiceMsg('⚠️ Voice error: ' + e.error);
      if (voiceFab) voiceFab.classList.remove('listening');
    };

    recognition.onend = () => {
      if (voiceFab) voiceFab.classList.remove('listening');
    };

    if (voiceFab) voiceFab.addEventListener('click', () => {
      // Toggle the helper panel together with listening
      if (voicePanel) voicePanel.classList.add('open');
      if (voiceFab.classList.contains('listening')) {
        try { recognition.stop(); } catch (e) {}
        voiceFab.classList.remove('listening');
      } else {
        try { recognition.start(); } catch (e) {}
        voiceFab.classList.add('listening');
        showVoiceMsg('🎙️ Listening… try "go to tools", "SOS", or "dark mode"');
        if (voiceTTSEnabled) speak('Listening');
      }
    });
  } else if (voiceFab) {
    voiceFab.addEventListener('click', () => {
      if (voicePanel) voicePanel.classList.add('open');
      showVoiceMsg('⚠️ Voice recognition not supported in this browser. Use the buttons below.');
    });
  }

  // Alt+V to toggle voice
  document.addEventListener('keydown', e => {
    if (e.altKey && e.key.toLowerCase() === 'v') { e.preventDefault(); voiceFab && voiceFab.click(); }
  });

  // =====================================================
  //  PWA — SERVICE WORKER REGISTRATION (basic)
  // =====================================================
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      console.log('[DSC] PWA service worker ready for registration.');
    });
  }

  // =====================================================
  //  KEYBOARD SHORTCUTS
  // =====================================================
  document.addEventListener('keydown', e => {
    if (e.altKey) {
      if (e.key === 's') { e.preventDefault(); openSOSModal(); }
      if (e.key === 't') { e.preventDefault(); themeToggle && themeToggle.click(); }
    }
  });

  // =====================================================
  //  INITIAL PAGE OPEN — based on hash or DSC_INITIAL_PAGE
  // =====================================================
  function initialPageName() {
    const hash = (window.location.hash || '').replace('#','').trim();
    if (PAGE_ORDER.includes(hash)) return hash;
    if (PAGE_ORDER.includes(window.DSC_INITIAL_PAGE)) return window.DSC_INITIAL_PAGE;
    return 'home';
  }
  // Wait one tick so layout is ready
  setTimeout(() => {
    const start = initialPageName();
    goToPage(start, { instant: true });
    updateActiveNav(start);
    updateProgress(pageIndex(start));
  }, 50);

  // React to back/forward
  window.addEventListener('hashchange', () => {
    const name = initialPageName();
    goToPage(name);
  });

  console.log('%c🛡️ Digital Survival Companion · horizontal mode', 'font-size:20px;color:#ff6b00;font-weight:bold;');
  console.log('%cKeyboard: ← → flip pages · Alt+S = SOS · Alt+T = Theme · Alt+V = Voice', 'color:#6b7a99;');
