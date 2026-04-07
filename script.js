/* ════════════════════════════════════════
   SONI HAWWWW TURNS 21 — script.js
   ════════════════════════════════════════ */

// ═══════════════════════════════
// CURSOR
// ═══════════════════════════════
const cur = document.getElementById('cur');
document.addEventListener('mousemove', e => {
  cur.style.left = e.clientX + 'px';
  cur.style.top  = e.clientY + 'px';
});
document.querySelectorAll('button,a,.tcard,.quiz-opt,.mm-btn,.order-card').forEach(el => {
  el.addEventListener('mouseenter', () => cur.classList.add('big'));
  el.addEventListener('mouseleave', () => cur.classList.remove('big'));
});

// ═══════════════════════════════
// SCROLL PROGRESS
// ═══════════════════════════════
window.addEventListener('scroll', () => {
  const total = document.body.scrollHeight - window.innerHeight;
  document.getElementById('progress').style.width = (window.scrollY / total * 100) + '%';
});

// ═══════════════════════════════
// CONFETTI
// ═══════════════════════════════
const canvas = document.getElementById('confCanvas');
const ctx    = canvas.getContext('2d');
let pieces   = [];
const COLS   = ['#FFE135','#FF8FAB','#52D9A4','#74C0FC','#FF6B6B','#FFEAA7','#FFB347'];

function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function spawnConf(n = 80, x, y) {
  for (let i = 0; i < n; i++) pieces.push({
    x: x ?? Math.random() * canvas.width,
    y: y ?? -20,
    w: 8 + Math.random() * 10,
    h: 5 + Math.random() * 7,
    color: COLS[Math.floor(Math.random() * COLS.length)],
    vx: (Math.random() - .5) * 6,
    vy: 2 + Math.random() * 5,
    rot: Math.random() * 360,
    rotV: (Math.random() - .5) * 10
  });
}
function animConf() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces = pieces.filter(p => p.y < canvas.height + 60);
  pieces.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .07; p.rot += p.rotV;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
    ctx.fillStyle = p.color; ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
    ctx.restore();
  });
  requestAnimationFrame(animConf);
}
animConf();

// ═══════════════════════════════
// TOAST
// ═══════════════════════════════
let toastTimer;
function showToast(msg, dur = 2800) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), dur);
}

// ═══════════════════════════════
// HERO SETUP
// ═══════════════════════════════
// Fringe on awning
const fringeG = document.getElementById('fringe');
if (fringeG) {
  for (let i = 0; i < 14; i++) {
    const x = 46 + i * 31;
    const col = i % 2 === 0 ? '#FF8FAB' : '#FFE135';
    fringeG.innerHTML += `<ellipse cx="${x+12}" cy="95" rx="12" ry="10" fill="${col}" stroke="#1A1A2E" stroke-width="2"/>`;
  }
}

// Clouds
(function() {
  const cl = document.getElementById('cloudLayer');
  if (!cl) return;
  const style = document.createElement('style');
  style.textContent = `@keyframes driftCloud{from{transform:translateX(calc(-100vw - 300px))}to{transform:translateX(100vw)}}`;
  document.head.appendChild(style);
  [[10,130,40,22],[18,90,30,28],[5,160,50,18]].forEach(([top, w, h, dur]) => {
    const d = document.createElement('div');
    d.style.cssText = `position:absolute;top:${top}%;left:-${w+40}px;width:${w}px;height:${h}px;background:rgba(255,255,255,.85);border-radius:50px;animation:driftCloud ${dur}s linear infinite`;
    cl.appendChild(d);
  });
})();

// Floating emojis
(function() {
  const floats = document.getElementById('heroFloats');
  if (!floats) return;
  '🍋🌸✨🎉🎂💛🌟🎈💕🍊'.split('').forEach((em, i) => {
    floats.innerHTML += `<div class="hf" style="left:${5+i*9}%;animation-duration:${9+i*1.3}s;animation-delay:${i*.8}s;font-size:${18+Math.random()*16}px">${em}</div>`;
  });
})();

// ═══════════════════════════════
// POUR LEMONADE (hero)
// ═══════════════════════════════
const pourMsgs = [
  '🍋 Lemonade poured! Happy 21st!!',
  '💛 Cheers to the queen herself!',
  '🎉 *confetti explodes*',
  '✨ Soni Hawwww approved!',
  '🌸 21 never looked this iconic!',
  '🚗 Driving into 21 like a boss!',
  '📸 Documenting this pour for the gram'
];
let pourI = 0;
function pourLemonade() {
  spawnConf(160);
  showToast(pourMsgs[pourI++ % pourMsgs.length]);
  const btn = document.getElementById('pourBtn');
  btn.textContent = '🍋🍋🍋 POUR!! 🍋🍋🍋';
  setTimeout(() => btn.textContent = '🍋 Pour the Lemonade! 🍋', 1500);
}
setTimeout(() => spawnConf(100), 600);

// ═══════════════════════════════
// SCROLL REVEAL
// ═══════════════════════════════
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ═══════════════════════════════
// TRAITS
// ═══════════════════════════════
const traits = [
  { e:'🚗', t:'Independent Queen',        d:'Drives herself everywhere, needs nobody (except she does)',          cl:'y' },
  { e:'🏛️', t:'MUN President',            d:'Runs the whole show, manages everything perfectly',                 cl:'s' },
  { e:'🎤', t:'Sings Beautifully',         d:'Her voice is genuinely amazing and she knows it',                   cl:'p' },
  { e:'📸', t:'Snap Addict',               d:'Has 1,847 photos from today alone. All of them are good.',          cl:'m' },
  { e:'💄', t:'Makeup Queen',              d:'Immaculate. Always. How does she do it. Impossible.',               cl:'p' },
  { e:'👗', t:'Fashion Icon',              d:'Every outfit is a mood. Every look is a statement.',                cl:'y' },
  { e:'🧠', t:'Problem Solver',            d:'Figures out anything — logistics, people, life, everything',        cl:'m' },
  { e:'🤔', t:'Overthink Expert',          d:'Has been thinking about that one story since Tuesday',              cl:'s' },
  { e:'✨', t:'Perfectionist',             d:'Everything must be JUST right. Light OCD, maximum results.',        cl:'y' },
  { e:'💝', t:'World-Class Matchmaker',    d:'Will ship you with every boy she sees. You have no say.',           cl:'p' },
  { e:'📖', t:'Life Lessons Teacher',      d:'Responsible, wise, gives advice that actually works',               cl:'m' },
  { e:'😅', t:'Professionally Clumsy',     d:'Drops 3 things, trips over air, still looks fabulous',             cl:'s' },
  { e:'👑', t:'Queen of the Room',         d:'Every room notices when Soni walks in',                            cl:'p' },
  { e:'🍋', t:'Lemonade Energy',           d:'Turns every lemon life throws into something sweet',               cl:'y' },
];
const tg = document.getElementById('traitsGrid');
if (tg) {
  traits.forEach((tr, i) => {
    const d = document.createElement('div');
    d.className = `tcard ${tr.cl}`;
    d.innerHTML = `<span class="tcard-emoji">${tr.e}</span><div class="tcard-title">${tr.t}</div><div class="tcard-desc">${tr.d}</div><div class="tcard-pop">${tr.e}</div>`;
    d.addEventListener('click', () => {
      d.classList.toggle('popped');
      spawnConf(20);
      showToast(tr.e + ' ' + tr.t + '!');
    });
    tg.appendChild(d);
  });
}

// ═══════════════════════════════════════════════════════════
// 🍋 LEMONADE STAND GAME
// ═══════════════════════════════════════════════════════════

const MENU = [
  { name:'Classic Lemonade',  size:8,  price:30,  extras:['ice','straw'],         emoji:'🍋' },
  { name:'Large Lemonade',    size:16, price:50,  extras:['ice','straw','slice'], emoji:'🍋🍋' },
  { name:'Mint Lemonade',     size:10, price:45,  extras:['ice','mint','straw'],  emoji:'🌿🍋' },
  { name:'Lemon Slushie',     size:12, price:55,  extras:['ice','straw'],         emoji:'🧊🍋' },
  { name:'Pink Lemonade',     size:8,  price:40,  extras:['ice','straw','slice'], emoji:'🌸🍋' },
  { name:'Mini Lemonade',     size:4,  price:20,  extras:['straw'],               emoji:'🍋' },
  { name:'Special Soni Mix',  size:14, price:65,  extras:['ice','mint','straw','slice'], emoji:'✨🍋' },
];

const CUSTOMER_NAMES = ['Aanya','Riya','Dev','Kabir','Priya','Arjun','Meera','Rohan','Nisha','Vikram','Pooja','Rahul','Sneha','Amit'];
const CUSTOMER_EMOJIS = ['👩','🧑','👦','👧','🧒','👴','👵','🧔','👩‍🦱','👨‍🦳'];

let standState = {
  running: false,
  cash: 0,
  served: 0,
  missed: 0,
  streak: 0,
  orders: [],
  activeOrderId: null,
  currentFill: 0,     // oz poured
  targetFill: 0,
  addedExtras: [],
  requiredExtras: [],
  pourInterval: null,
  timerInterval: null,
  spawnInterval: null,
  timeLeft: 120,
  difficulty: 'easy',
  orderId: 0,
};

function setDifficulty(level, btn) {
  standState.difficulty = level;
  document.querySelectorAll('.sg-diff-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function startStand() {
  standState.running    = true;
  standState.cash       = 0;
  standState.served     = 0;
  standState.missed     = 0;
  standState.streak     = 0;
  standState.orders     = [];
  standState.activeOrderId = null;
  standState.currentFill = 0;
  standState.timeLeft   = 120;
  standState.orderId    = 0;

  document.getElementById('sgStartArea').style.display = 'none';
  document.getElementById('sgTimerArea').style.display = 'block';
  document.getElementById('sgEnd').style.display = 'none';
  document.getElementById('orderList').innerHTML = '';
  document.getElementById('sgNoOrders').style.display = 'none';

  updateStandUI();

  // Spawn first order
  const delay = { easy: 3000, medium: 2200, hard: 1500 }[standState.difficulty];
  standState.spawnInterval = setInterval(spawnOrder, delay);
  spawnOrder(); // immediate first

  standState.timerInterval = setInterval(() => {
    standState.timeLeft--;
    document.getElementById('sgTimer').textContent = standState.timeLeft;
    if (standState.timeLeft <= 0) endStand();

    // Age timers on orders
    standState.orders.forEach(o => {
      if (o.status !== 'waiting') return;
      o.age++;
      const maxAge = { easy: 30, medium: 22, hard: 15 }[standState.difficulty];
      if (o.age >= maxAge) {
        expireOrder(o.id);
      } else {
        const pct = Math.max(0, 100 - (o.age / maxAge * 100));
        const fill = document.getElementById('otf_' + o.id);
        if (fill) fill.style.width = pct + '%';
      }
    });
  }, 1000);
}

function spawnOrder() {
  if (!standState.running) return;
  const menu = MENU[Math.floor(Math.random() * MENU.length)];
  const name = CUSTOMER_NAMES[Math.floor(Math.random() * CUSTOMER_NAMES.length)];
  const emoji = CUSTOMER_EMOJIS[Math.floor(Math.random() * CUSTOMER_EMOJIS.length)];
  const id = ++standState.orderId;
  // Pick a random subset of required extras from menu
  const numExtras = Math.min(menu.extras.length, Math.floor(Math.random() * (menu.extras.length + 1)));
  const reqExtras = [...menu.extras].sort(() => Math.random() - .5).slice(0, numExtras);

  const order = { id, name, emoji, menu, reqExtras, age: 0, status: 'waiting' };
  standState.orders.push(order);
  renderOrderCard(order);
  showToast(`${emoji} ${name} ordered a ${menu.name}!`);
}

function renderOrderCard(order) {
  const list = document.getElementById('orderList');
  const card = document.createElement('div');
  card.className = 'order-card';
  card.id = 'oc_' + order.id;
  const extrasStr = order.reqExtras.length ? order.reqExtras.map(e => ({ice:'🧊',straw:'🥤',slice:'🍋',mint:'🌿'}[e]||e)).join(' ') : 'Plain';
  card.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div>
        <div class="oc-name">${order.emoji} ${order.name}</div>
        <div class="oc-order">${order.menu.emoji} ${order.menu.name} (${order.menu.size} oz)</div>
        <div class="oc-extras">Extras: ${extrasStr}</div>
      </div>
      <div class="oc-price">₹${order.menu.price}</div>
    </div>
    <div class="oc-timer"><div class="oc-timer-fill" id="otf_${order.id}" style="width:100%"></div></div>
  `;
  card.onclick = () => selectOrder(order.id);
  list.appendChild(card);
}

function selectOrder(id) {
  if (!standState.running) return;
  const order = standState.orders.find(o => o.id === id);
  if (!order || order.status !== 'waiting') return;

  standState.activeOrderId = id;
  standState.currentFill   = 0;
  standState.addedExtras   = [];
  standState.targetFill    = order.menu.size;
  standState.requiredExtras = [...order.reqExtras];

  // Highlight card
  document.querySelectorAll('.order-card').forEach(c => c.classList.remove('selected'));
  const card = document.getElementById('oc_' + id);
  if (card) card.classList.add('selected');

  // Update active order display
  const extrasStr = order.reqExtras.length ? order.reqExtras.map(e => ({ice:'🧊 Ice',straw:'🥤 Straw',slice:'🍋 Slice',mint:'🌿 Mint'}[e]||e)).join(', ') : 'Nothing extra';
  document.getElementById('sgActiveOrder').innerHTML = `
    <div class="ao-name">${order.emoji} ${order.name}</div>
    <div class="ao-detail">${order.menu.emoji} ${order.menu.name} • ${order.menu.size} oz • ₹${order.menu.price}</div>
    <div class="ao-detail" style="font-size:13px;margin-top:2px">Needs: ${extrasStr}</div>
  `;

  // Reset cup
  updateCupFill(0, order.menu.size);

  // Enable controls
  document.getElementById('sgPourBtn').disabled = false;
  document.getElementById('sgServeBtn').disabled = true;
  document.querySelectorAll('.sg-extra').forEach(b => b.disabled = false);
  document.querySelectorAll('.sg-extra').forEach(b => b.classList.remove('added'));

  document.getElementById('sgFillMsg').textContent = '🍋 Hold the pour button to fill the cup!';
  document.getElementById('pourStream').style.height = '0';
}

function startPour() {
  if (!standState.activeOrderId || standState.currentFill >= standState.targetFill) return;
  document.getElementById('sgPourBtn').classList.add('pouring');
  document.getElementById('pourStream').style.height = '50px';

  standState.pourInterval = setInterval(() => {
    standState.currentFill = Math.min(standState.currentFill + 0.25, standState.targetFill);
    updateCupFill(standState.currentFill, standState.targetFill);

    if (standState.currentFill >= standState.targetFill) {
      stopPour();
      checkServeReady();
      document.getElementById('sgFillMsg').textContent = '✅ Cup filled! Add extras then serve!';
    }
  }, 80);
}

function stopPour() {
  clearInterval(standState.pourInterval);
  document.getElementById('sgPourBtn').classList.remove('pouring');
  document.getElementById('pourStream').style.height = '0';
}

function updateCupFill(current, target) {
  const pct = Math.min(current / target, 1);
  const cupHeight = 80; // svg cup interior height
  const fillHeight = Math.round(pct * cupHeight);
  const fillY = 85 - fillHeight;
  const fillEl = document.getElementById('cupFill');
  if (fillEl) {
    fillEl.setAttribute('y', fillY);
    fillEl.setAttribute('height', fillHeight);
    // Color transitions: empty → lemon yellow → filled
    const hue = 55 + pct * 10;
    fillEl.style.fill = `hsl(${hue}, 95%, 70%)`;
  }
  document.getElementById('cupLabel').textContent = `${current.toFixed(1)} / ${target} oz`;
}

function addExtra(type) {
  if (!standState.activeOrderId) return;
  if (standState.addedExtras.includes(type)) { showToast('Already added! 😄'); return; }
  standState.addedExtras.push(type);
  const btn = document.getElementById('ext' + type.charAt(0).toUpperCase() + type.slice(1));
  if (btn) btn.classList.add('added');
  const labels = { ice:'🧊 Ice added!', straw:'🥤 Straw in!', slice:'🍋 Slice on the rim!', mint:'🌿 Mint on top!' };
  showToast(labels[type] || 'Added!');
  checkServeReady();
}

function checkServeReady() {
  const filled = standState.currentFill >= standState.targetFill;
  const extrasOk = standState.requiredExtras.every(e => standState.addedExtras.includes(e));
  const serveBtn = document.getElementById('sgServeBtn');
  if (filled && extrasOk) {
    serveBtn.disabled = false;
    document.getElementById('sgFillMsg').textContent = '🎉 Ready to serve! Hit Serve it!';
  } else if (filled) {
    serveBtn.disabled = false; // allow serving even without all extras (with penalty)
    const missing = standState.requiredExtras.filter(e => !standState.addedExtras.includes(e));
    const labels = { ice:'Ice', straw:'Straw', slice:'Lemon slice', mint:'Mint' };
    document.getElementById('sgFillMsg').textContent = `⚠️ Still missing: ${missing.map(m => labels[m]).join(', ')}`;
  }
}

function serveOrder() {
  const id = standState.activeOrderId;
  if (!id) return;
  const order = standState.orders.find(o => o.id === id);
  if (!order) return;

  stopPour();

  const filled     = standState.currentFill >= standState.targetFill * 0.85; // 85% tolerance
  const extrasOk   = standState.requiredExtras.every(e => standState.addedExtras.includes(e));
  const overfilled = standState.currentFill > standState.targetFill * 1.05;
  const missing    = standState.requiredExtras.filter(e => !standState.addedExtras.includes(e));

  let earned = order.menu.price;
  let msg = '';

  if (!filled) {
    earned = Math.round(earned * 0.5);
    msg = `😬 Underfilled! ${order.name} got half price. -50%`;
    standState.streak = 0;
  } else if (overfilled) {
    earned = Math.round(earned * 0.8);
    msg = `💧 Spilled a bit! ${order.name} not thrilled. -20%`;
    standState.streak = 0;
  } else if (missing.length > 0) {
    earned = Math.round(earned * 0.75);
    const lbs = { ice:'ice', straw:'straw', slice:'lemon slice', mint:'mint' };
    msg = `😐 Missing ${missing.map(m => lbs[m]).join(' & ')}! ${order.name} disappointed. -25%`;
    standState.streak = 0;
  } else {
    standState.streak++;
    if (standState.streak >= 3) {
      earned = Math.round(earned * 1.2);
      msg = `🔥 ${standState.streak}x STREAK! ${order.name} loved it! +20% tip!`;
    } else {
      msg = `✅ Perfect! ${order.name} is thrilled! +₹${earned}`;
    }
    spawnConf(50);
  }

  standState.cash   += earned;
  standState.served++;
  order.status       = 'served';

  // Update card
  const card = document.getElementById('oc_' + id);
  if (card) { card.classList.add('served'); card.classList.remove('selected'); card.innerHTML += `<div style="text-align:center;font-family:'Caveat',cursive;font-size:13px;color:green;font-weight:700">✅ Served +₹${earned}</div>`; }

  updateStandUI();
  showToast(msg, 3000);

  // Receipt
  const extrasLabels = { ice:'🧊', straw:'🥤', slice:'🍋', mint:'🌿' };
  document.getElementById('sgReceiptBody').innerHTML = `
    <strong>${order.emoji} ${order.name}</strong><br>
    ${order.menu.emoji} ${order.menu.name}<br>
    Extras: ${standState.addedExtras.map(e => extrasLabels[e] || e).join(' ') || 'None'}<br>
    <strong style="color:var(--pink2)">₹${earned} earned</strong>
  `;

  // Reset
  standState.activeOrderId  = null;
  standState.currentFill    = 0;
  standState.addedExtras    = [];
  standState.requiredExtras = [];

  document.getElementById('sgActiveOrder').innerHTML = '<div class="ao-label">Select next order →</div>';
  document.getElementById('sgPourBtn').disabled  = true;
  document.getElementById('sgServeBtn').disabled = true;
  document.querySelectorAll('.sg-extra').forEach(b => { b.disabled = true; b.classList.remove('added'); });
  updateCupFill(0, 1);
  document.getElementById('cupLabel').textContent = '0 / 0 oz';
  document.getElementById('sgFillMsg').textContent = '💡 Select an order to get started!';
  document.getElementById('pourStream').style.height = '0';
}

function expireOrder(id) {
  const order = standState.orders.find(o => o.id === id);
  if (!order || order.status !== 'waiting') return;
  order.status = 'expired';
  standState.missed++;
  standState.streak = 0;
  updateStandUI();

  const card = document.getElementById('oc_' + id);
  if (card) {
    card.classList.add('expired');
    card.querySelector('.oc-timer-fill').style.width = '0%';
    card.innerHTML += `<div style="text-align:center;font-family:'Caveat',cursive;font-size:12px;color:red;font-weight:700">❌ Left without lemonade!</div>`;
  }
  if (standState.activeOrderId === id) {
    standState.activeOrderId = null;
    document.getElementById('sgActiveOrder').innerHTML = '<div class="ao-label">Order expired! Select another →</div>';
    document.getElementById('sgPourBtn').disabled  = true;
    document.getElementById('sgServeBtn').disabled = true;
    stopPour();
  }
  showToast(`😰 ${order.name} got tired of waiting and left!`);
}

function updateStandUI() {
  document.getElementById('sgCash').textContent   = '₹' + standState.cash.toFixed(2);
  document.getElementById('sgServed').textContent = standState.served;
  document.getElementById('sgMissed2').textContent = standState.missed;
  document.getElementById('sgStreak').textContent = standState.streak;
}

function endStand() {
  clearInterval(standState.timerInterval);
  clearInterval(standState.spawnInterval);
  stopPour();
  standState.running = false;

  const total   = standState.served + standState.missed;
  const rate    = total > 0 ? Math.round(standState.served / total * 100) : 0;
  let verdict   = '';
  if (standState.cash >= 500) verdict = '🏆 Lemonade Empire! Soni would hire you IMMEDIATELY!';
  else if (standState.cash >= 300) verdict = '🌟 Great shift! You ran a solid stand!';
  else if (standState.cash >= 150) verdict = '😊 Not bad! Soni says "you tried bestie"';
  else verdict = '😂 Soni would have done this in heels and still earned more';

  document.getElementById('sgEndBody').innerHTML = `
    Total earned: <strong>₹${standState.cash.toFixed(2)}</strong><br>
    Orders served: <strong>${standState.served}</strong><br>
    Orders missed: <strong>${standState.missed}</strong><br>
    Accuracy: <strong>${rate}%</strong><br>
    Best streak: <strong>${standState.streak}🔥</strong><br><br>
    ${verdict}
  `;
  document.getElementById('sgEnd').style.display = 'flex';
  spawnConf(120);
}

function resetStand() {
  document.getElementById('sgEnd').style.display = 'none';
  document.getElementById('sgTimerArea').style.display = 'none';
  document.getElementById('sgStartArea').style.display = 'block';
  document.getElementById('orderList').innerHTML = '';
  document.getElementById('sgNoOrders').style.display = 'none';
  document.getElementById('sgCash').textContent   = '₹0.00';
  document.getElementById('sgServed').textContent = '0';
  document.getElementById('sgMissed2').textContent = '0';
  document.getElementById('sgStreak').textContent = '0';
  document.getElementById('sgReceiptBody').textContent = '—';
  document.getElementById('sgActiveOrder').innerHTML = '<div class="ao-label">Select an order to fill →</div>';
  document.getElementById('sgTimer').textContent = '120';
  document.getElementById('sgFillMsg').textContent = '💡 Select an order to get started!';
  updateCupFill(0, 1);
  document.getElementById('cupLabel').textContent = '0 / 0 oz';
  document.getElementById('sgPourBtn').disabled  = true;
  document.getElementById('sgServeBtn').disabled = true;
  document.querySelectorAll('.sg-extra').forEach(b => { b.disabled = true; b.classList.remove('added'); });
}

// ═══════════════════════════════
// INSTA DILEMMA
// ═══════════════════════════════
const igPhotos      = ['🍋','🌸','✨','💛','🎉','📸','🌟','💕','🎂','🚗'];
const igFilterNames = ['No filter','Clarendon','Valencia','Juno','Gingham','Inkwell','Lark','Reyes','Sierra','Aden'];
const igFilterStyles= ['','saturate(1.8) contrast(1.1)','sepia(.4) contrast(1.1)','brightness(1.1) saturate(1.3)','contrast(.9) brightness(.9)','grayscale(1)','brightness(1.1)','sepia(.2)','brightness(1.05) contrast(1.1)','hue-rotate(15deg) brightness(1.05)'];
let igPhotoIdx = 0, igFilterIdx = 0, omLevel = 0, igPostAttempts = 0;

const fWrap = document.getElementById('igFilters');
if (fWrap) {
  igFilterNames.forEach((f, i) => {
    const b = document.createElement('button');
    b.className = 'ig-filter-btn' + (i === 0 ? ' active' : '');
    b.textContent = f;
    b.onclick = () => {
      igFilterIdx = i;
      document.querySelector('.ig-filter-btn.active')?.classList.remove('active');
      b.classList.add('active');
      document.getElementById('igPhoto').style.filter = igFilterStyles[i];
      raiseOverthink(8);
      showToast('Filter changed! But is this one better? 🤔');
    };
    fWrap.appendChild(b);
  });
}
function tapPhoto() {
  igPhotoIdx = (igPhotoIdx + 1) % igPhotos.length;
  document.getElementById('igEmoji').textContent = igPhotos[igPhotoIdx];
  raiseOverthink(12);
  showToast('New photo selected... but was the last one better? 😰');
}
function captionChanged() { raiseOverthink(3); }
function deleteCaption() {
  document.getElementById('igCaption').value = '';
  raiseOverthink(20);
  showToast('Caption deleted. Again. Start fresh 😭');
}
function raiseOverthink(n) {
  omLevel = Math.min(100, omLevel + n);
  document.getElementById('omFill').style.width  = omLevel + '%';
  document.getElementById('omVal').textContent   = omLevel + '%';
  if (omLevel >= 100) showToast('MAX OVERTHINK ACHIEVED 🚨 Soni energy unlocked!', 3500);
}
function tryPost() {
  igPostAttempts++;
  const result  = document.getElementById('igResult');
  const caption = document.getElementById('igCaption').value.trim();
  result.style.display = 'block';
  if (igPostAttempts <= 2 && omLevel < 80) {
    result.style.background = '#FFE4E4';
    result.innerHTML = '😬 Hmm... are you SURE? Maybe check the caption one more time...<br><small>(Soni would delete this and start over)</small>';
    raiseOverthink(15);
    showToast('Second thoughts? Classic Soni move 😅');
  } else if (igPostAttempts <= 3 && !caption) {
    result.style.background = '#FFF9C4';
    result.innerHTML = '✍️ Wait — you need a caption! And maybe some emojis?<br><small>At least 3 emojis minimum. That\'s the Soni rule.</small>';
    raiseOverthink(10);
  } else {
    result.style.background = '#E2FFF3';
    result.innerHTML = '🎉 IT\'S POSTED!! After ' + igPostAttempts + ' attempts!<br><strong>47 likes in the first 2 minutes.</strong><br>✅ Soni would be proud.';
    spawnConf(80);
    showToast('🎉 IT\'S LIVE!! The people have spoken!');
  }
}

// ═══════════════════════════════
// MATCHMAKER
// ═══════════════════════════════
const guys = [
  { e:'🤓', name:'Arjun',  desc:'Studies 24/7, probably smarter than both of you',       traits:['Smart','Boring','Nice','Never wrong'] },
  { e:'🏋️', name:'Kabir',  desc:'Gym bro, protein powder personality, heart of gold',    traits:['Gym rat','Loyal','Zero humour','Very buff'] },
  { e:'🎸', name:'Rohan',  desc:'Plays guitar, knows 2 songs, uses both constantly',     traits:['Artsy','Dramatic','Late to everything','Cute'] },
  { e:'📱', name:'Dev',    desc:'Constantly on his phone, probably a startup founder',   traits:['Rich maybe','Distracted','Ambitious','Never present'] },
  { e:'🧑‍🍳', name:'Nikhil', desc:'Can actually cook, owns multiple plants, very stable',  traits:['Husband material','Boring energy','Cooks well','Reliable'] },
  { e:'🎮', name:'Ayaan',  desc:'Gamer. Sweet. Absolutely no idea how to flirt.',        traits:['Gamer','Adorable','Confused','Kind'] },
  { e:'🌍', name:'Vihaan', desc:'Been to 6 countries, mentions it every 5 minutes',      traits:['Cultured','Travelling','Pretentious','Cool stories'] },
  { e:'🏄', name:'Krish',  desc:'Surfer vibes. Chills. Probably said "it is what it is".',traits:['Chill','No ambition','Fun','Mysteriously hot'] },
];
const soniQuotes = ['omg you two would be PERFECT','he\'s literally so your type','just talk to him!!','I\'m not even joking rn','you\'re both Geminis I checked','he asked about you btw 👀','okay hear me out...','the vibe is immaculate'];
let mmIdx = 0, mmScore = 0;

function startMatchmaker() {
  mmIdx = 0; mmScore = 0;
  document.getElementById('mmIntro').style.display = 'none';
  document.getElementById('mmResult').style.display = 'none';
  showGuy();
}
function showGuy() {
  const area = document.getElementById('guyCardArea');
  if (mmIdx >= guys.length) { endMatchmaker(); return; }
  const g    = guys[mmIdx];
  const q    = soniQuotes[Math.floor(Math.random() * soniQuotes.length)];
  area.innerHTML = `
    <div class="guy-card">
      <span class="guy-emoji">${g.e}</span>
      <div class="guy-name">${g.name}</div>
      <div class="guy-desc">${g.desc}</div>
      <div class="guy-traits">${g.traits.map(t => `<span class="guy-trait">${t}</span>`).join('')}</div>
      <div style="font-family:'Caveat',cursive;font-size:16px;text-align:center;margin-bottom:12px;opacity:.7">
        Soni says: <em>"${q}"</em>
      </div>
      <div class="mm-buttons">
        <button class="mm-btn no"  onclick="mmChoice(false)">❌ Hard No</button>
        <button class="mm-btn yes" onclick="mmChoice(true)">💝 Soni says YES</button>
      </div>
    </div>
  `;
  document.getElementById('mmScore').textContent = `Soni's matchmaking score: ${mmScore}/${mmIdx}`;
}
function mmChoice(yes) {
  if (yes) mmScore++;
  mmIdx++;
  spawnConf(yes ? 30 : 10);
  showToast(yes ? '💝 Soni is THRIVING!' : '❌ Soni is devastated. Absolutely gutted.');
  showGuy();
}
function endMatchmaker() {
  document.getElementById('guyCardArea').innerHTML = '';
  const result = document.getElementById('mmResult');
  result.style.display = 'block';
  const pct    = Math.round(mmScore / guys.length * 100);
  let verdict  = '';
  if (pct >= 75) verdict = '🏆 Perfect student. Soni is already planning the wedding.';
  else if (pct >= 50) verdict = '😅 Soni is mildly disappointed but has 12 more candidates lined up.';
  else if (pct >= 25) verdict = '😤 Soni says you\'re "too picky" and has threatened to make you a Hinge.';
  else verdict = '😂 Soni is calling you RIGHT NOW. This conversation is going to be a lot.';
  result.innerHTML = `<p>You said yes to <strong>${mmScore}/${guys.length}</strong> guys.<br><br>${verdict}</p>`;
  spawnConf(100);
}

// ═══════════════════════════════
// QUIZ
// ═══════════════════════════════
const questions = [
  { q:'What does everyone call Soniah?',            opts:['Sonya','Soni Hawwww','Sunny','Niah'],                   ans:1, exp:'It\'s always Soni Hawwww 🍋' },
  { q:'What position does Soni hold in MUN?',       opts:['Secretary','Treasurer','President','VP'],               ans:2, exp:'President! She runs the whole show 🏛️' },
  { q:'Soni is turning how old today?',             opts:['20','22','19','21'],                                    ans:3, exp:'21 glorious years of Soni Hawwww! 🎉' },
  { q:'What does Soni overthink the most?',         opts:['What to eat','Posting an Insta story','Driving','Her outfits'], ans:1, exp:'That one story has been pending for 3 days 📸' },
  { q:'What is Soni\'s signature vibe?',            opts:['Chaos but make it cute','Couch potato','Silent & deadly','Mysterious loner'], ans:0, exp:'Clumsy, chaotic, perfectly put together ✨' },
  { q:'Soni is known for doing this with guys:',    opts:['Ignoring them','Matchmaking her friends','Racing them','Debating them'], ans:1, exp:'She has shipped you with literally everyone 💝' },
  { q:'What kind of driver is Soni?',               opts:['Nervous learner','Doesn\'t drive','Independent & confident','Always needs GPS'], ans:2, exp:'Fully independent, drives herself everywhere 🚗' },
  { q:'Which best describes Soni?',                 opts:['Perfectly imperfect perfectionist','Laid-back','Super introverted','Avoids socials'], ans:0, exp:'She wants everything perfect but she\'s also chaotic and we love it ✨' },
];
let qIdx = 0, qScore = 0;

function loadQuestion() {
  const q = questions[qIdx];
  document.getElementById('quizQ').textContent = (qIdx + 1) + '. ' + q.q;
  document.getElementById('quizTotal').textContent = questions.length;
  const optsEl = document.getElementById('quizOpts');
  optsEl.innerHTML = '';
  q.opts.forEach((o, i) => {
    const b = document.createElement('button');
    b.className = 'quiz-opt'; b.textContent = o;
    b.onclick = () => answerQ(i);
    optsEl.appendChild(b);
  });
  document.getElementById('quizFeedback').style.display = 'none';
  document.getElementById('quizNext').style.display     = 'none';
}
function answerQ(i) {
  const q = questions[qIdx];
  document.querySelectorAll('.quiz-opt').forEach((b, idx) => {
    b.classList.add(idx === q.ans ? 'correct' : idx === i && i !== q.ans ? 'wrong' : 'disabled');
  });
  const fb = document.getElementById('quizFeedback');
  fb.style.display = 'block';
  if (i === q.ans) {
    qScore++;
    fb.style.background = '#E2FFF3';
    fb.innerHTML = '✅ Correct! ' + q.exp;
    spawnConf(40);
  } else {
    fb.style.background = '#FFE4E4';
    fb.innerHTML = '❌ Nope! ' + q.exp;
  }
  document.getElementById('quizScore').textContent = qScore;
  document.getElementById('quizNext').style.display = 'block';
}
function nextQuestion() {
  qIdx++;
  if (qIdx >= questions.length) {
    const pct = Math.round(qScore / questions.length * 100);
    document.getElementById('quizQ').textContent = 'Quiz complete! 🎉';
    document.getElementById('quizOpts').innerHTML = '';
    const fb = document.getElementById('quizFeedback');
    fb.style.display = 'block';
    fb.style.background = '#FFF9C4';
    let verdict = '';
    if (pct >= 88) verdict = 'You know Soni better than she knows herself 👑';
    else if (pct >= 63) verdict = 'Solid Soni knowledge. She would approve 🍋';
    else if (pct >= 38) verdict = 'You clearly haven\'t been paying enough attention 😅';
    else verdict = 'Do you even know her??? Call her right now 😭';
    fb.innerHTML = `🏆 ${qScore}/${questions.length} — ${pct}%<br>${verdict}`;
    document.getElementById('quizNext').style.display = 'none';
    spawnConf(120);
    return;
  }
  loadQuestion();
}
loadQuestion();

// ═══════════════════════════════
// CLUMSY GAME
// ═══════════════════════════════
const cItems    = ['💄','📱','🚗','☕','📚','🎤','👜','🍋','🌸','💅','👑','📸'];
const cMessages = ['Nice catch!!! 🎉','Soni would have dropped that 😂','Reflexes of a god! ✨','Even Soni couldn\'t do that! 🏆','On a roll! Keep going!','The stand is PROUD 🍋','Legendary move! 💛','You\'re better than Soni!!'];
let cScore2 = 0, cMissed2 = 0, cTimerVal = 30, cRunning = false, cInterval = null, cSpawnInt = null;

function startClumsy() {
  if (cRunning) return;
  cRunning = true; cScore2 = 0; cMissed2 = 0; cTimerVal = 30;
  document.getElementById('cScore').textContent   = 0;
  document.getElementById('cMissed').textContent  = 0;
  document.getElementById('clumsyStart').textContent = 'Running... ⏱';
  document.getElementById('clumsyStart').disabled = true;
  document.getElementById('clumsyArena').innerHTML = '';
  document.getElementById('clumsyMsg').textContent = 'Catch everything!';
  cInterval  = setInterval(() => {
    cTimerVal--;
    document.getElementById('cTimer').textContent = cTimerVal;
    if (cTimerVal <= 0) endClumsy();
  }, 1000);
  cSpawnInt  = setInterval(spawnClumsyItem, 700);
  spawnClumsyItem();
}
function spawnClumsyItem() {
  const arena = document.getElementById('clumsyArena');
  const item  = document.createElement('div');
  item.className = 'clumsy-item';
  item.textContent = cItems[Math.floor(Math.random() * cItems.length)];
  const x = Math.random() * (arena.offsetWidth - 50);
  item.style.left = x + 'px'; item.style.top = '-40px';
  let y = -40;
  const speed = 2 + Math.random() * 3;
  const fall  = setInterval(() => {
    y += speed; item.style.top = y + 'px';
    if (y > arena.offsetHeight) {
      clearInterval(fall);
      if (item.parentNode) { item.remove(); cMissed2++; document.getElementById('cMissed').textContent = cMissed2; }
    }
  }, 16);
  item.onclick = () => {
    clearInterval(fall); item.remove();
    cScore2++; document.getElementById('cScore').textContent = cScore2;
    document.getElementById('clumsyMsg').textContent = cMessages[Math.floor(Math.random() * cMessages.length)];
    spawnConf(8);
  };
  arena.appendChild(item);
}
function endClumsy() {
  clearInterval(cInterval); clearInterval(cSpawnInt);
  cRunning = false;
  document.getElementById('clumsyArena').innerHTML = '';
  const start = document.getElementById('clumsyStart');
  start.textContent = 'Play Again! 🎮'; start.disabled = false;
  document.getElementById('cTimer').textContent = '0';
  let verdict = '';
  if (cScore2 >= 25) verdict = 'LEGENDARY!! Way less clumsy than Soni! 🏆';
  else if (cScore2 >= 15) verdict = 'Pretty good! Soni would be impressed 🍋';
  else if (cScore2 >= 8) verdict = 'Acceptable! Soni drops that many in 10 seconds 😅';
  else verdict = 'You ARE Soni level clumsy 😂 we love you anyway';
  document.getElementById('clumsyMsg').textContent = `Caught ${cScore2}, dropped ${cMissed2}! ${verdict}`;
  spawnConf(80);
}

// ═══════════════════════════════
// SPIN WHEEL
// ═══════════════════════════════
const wheelSegments = [
  { label:'🚗 Drive mode',      color:'#FFE135' },
  { label:'📸 Snap 47 pics',    color:'#FF8FAB' },
  { label:'🎤 Sing it out',     color:'#A8EDD4' },
  { label:'💝 Matchmaking',     color:'#B8E4F9' },
  { label:'💄 Glam hour',       color:'#FFD6E7' },
  { label:'🤔 Overthinking',    color:'#FFEAA7' },
  { label:'🏛️ MUN mode',        color:'#C9F0E8' },
  { label:'😅 Clumsy chaos',    color:'#FFE4D6' },
  { label:'✨ Perfectionist',   color:'#E8E8FF' },
  { label:'👑 Queen mode',      color:'#FFD700' },
];
let spinning = false, currentAngle = 0;
const wCanvas = document.getElementById('wheelCanvas');
const wCtx    = wCanvas ? wCanvas.getContext('2d') : null;
const W = 320, R = W / 2 - 10;

function drawWheel(angle = 0) {
  if (!wCtx) return;
  wCtx.clearRect(0, 0, W, W);
  const n = wheelSegments.length, step = 2 * Math.PI / n;
  wheelSegments.forEach((seg, i) => {
    const start = angle + i * step, end = start + step;
    wCtx.beginPath(); wCtx.moveTo(W/2, W/2);
    wCtx.arc(W/2, W/2, R, start, end); wCtx.closePath();
    wCtx.fillStyle = seg.color; wCtx.fill();
    wCtx.strokeStyle = '#1A1A2E'; wCtx.lineWidth = 2.5; wCtx.stroke();
    wCtx.save(); wCtx.translate(W/2, W/2); wCtx.rotate(start + step/2);
    wCtx.textAlign = 'right'; wCtx.font = 'bold 11px Nunito,sans-serif'; wCtx.fillStyle = '#1A1A2E';
    const txt = seg.label.length > 14 ? seg.label.slice(0, 14) + '…' : seg.label;
    wCtx.fillText(txt, R - 8, 4); wCtx.restore();
  });
  wCtx.beginPath(); wCtx.arc(W/2, W/2, 22, 0, 2 * Math.PI);
  wCtx.fillStyle = 'white'; wCtx.fill();
  wCtx.strokeStyle = '#1A1A2E'; wCtx.lineWidth = 3; wCtx.stroke();
  wCtx.font = 'bold 20px Nunito'; wCtx.fillStyle = '#1A1A2E';
  wCtx.textAlign = 'center'; wCtx.fillText('🍋', W/2, W/2 + 7);
}
drawWheel();

function spinWheel() {
  if (spinning) return;
  spinning = true;
  document.getElementById('spinBtn').disabled = true;
  const totalAngle = currentAngle + (5 + Math.random() * 5) * 2 * Math.PI + Math.random() * 2 * Math.PI;
  const dur = 3000 + Math.random() * 1500, start = performance.now(), from = currentAngle;
  function frame(now) {
    const t = Math.min(1, (now - start) / dur);
    const ease = 1 - Math.pow(1 - t, 4);
    drawWheel(from + (totalAngle - from) * ease);
    if (t < 1) { requestAnimationFrame(frame); return; }
    currentAngle = totalAngle % (2 * Math.PI);
    spinning = false;
    document.getElementById('spinBtn').disabled = false;
    const n    = wheelSegments.length, step = 2 * Math.PI / n;
    const norm = (((-currentAngle) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    const idx  = Math.floor(norm / step) % n;
    const winner = wheelSegments[idx];
    document.getElementById('spinResult').innerHTML = `Today's Soni energy:<br><strong>${winner.label}</strong>`;
    spawnConf(80);
    showToast('Soni is in ' + winner.label + ' mode today! ✨', 3000);
  }
  requestAnimationFrame(frame);
}

// ═══════════════════════════════
// LETTER
// ═══════════════════════════════
const letterParagraphs = [
  `You are, without question, the most <span class="pop">independently dependent</span> person I have ever met. You drive yourself everywhere, run an entire MUN club, manage everything on your own — and somehow still find time to matchmake me with every guy who walks past within 10 metres.`,
  `You have this incredible ability to <span class="pop pink">figure everything out</span>. Problems, people, situations, life decisions — you just... know. You give life lessons like someone three times your age and you actually live by them. Which is honestly unfair.`,
  `And then, in the same breath, you will trip over absolutely nothing, drop your phone, your keys, and someone else's coffee, and still look <span class="pop">immaculate</span> while doing it. The fashion. The makeup. The complete and total disaster wrapped in a perfectly curated outfit. It's a gift.`,
  `The way you <span class="pop pink">overthink that one Instagram story</span> for four hours before posting and then deleting it... I feel that energy in my soul. Perfection takes time. We respect the process. The algorithm is not worthy of you.`,
  `You have more people who want to be around you than most people have on their contact list, and you have no idea how <span class="pop mint">effortlessly magnetic</span> you are. Every room changes when you walk in. You know that? You probably don't, because you're too busy teasing me about someone.`,
  `I am, admittedly, <span class="pop">absolutely dependent on you</span> and I would like to formally deny this while also confirming it. You are my emergency contact, my logic board, my "should I post this?" reviewer, and my unsolicited matchmaker.`,
  `Happy <span class="pop pink">21st birthday</span>, Soni Hawwww. You deserve a lemonade stand, a standing ovation, and a day where absolutely nothing falls out of your hands. You've spent 21 years turning every lemon into something sweeter — here's to the next 21 being even more <span class="pop">iconic</span>. 🍋`,
];
const lb = document.getElementById('letterBody');
if (lb) lb.innerHTML = letterParagraphs.map(p => `<p style="margin-bottom:14px">${p}</p>`).join('');

// ═══════════════════════════════
// AUTO TOASTS
// ═══════════════════════════════
const autoToasts = [
  '🍋 Happy 21st, Soni Hawwww!',
  '✨ 21 looks incredible on her!',
  '💛 The lemon queen is HERE!',
  '📸 *posts then deletes story*',
  '🚗 She drove herself to her own birthday',
  '💝 Soni ships you with the waiter'
];
let ati = 0;
setTimeout(() => {
  showToast(autoToasts[0]);
  setInterval(() => { ati = (ati + 1) % autoToasts.length; showToast(autoToasts[ati]); }, 6000);
}, 2000);