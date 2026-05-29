// ---------- INTRO ----------
const intro = document.getElementById('intro');
document.getElementById('enter-btn').addEventListener('click', () => {
  intro.classList.add('hide');
  burst(window.innerWidth/2, window.innerHeight/2, 30);
  setTimeout(() => { intro.style.display = 'none'; }, 950);
});

// ---------- REVEAL ON SCROLL ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      if (e.target.classList.contains('numbers')) startCounters();
      if (e.target.classList.contains('who')) fillBars();
      if (e.target.classList.contains('chart-sec')) drawBars();
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.18 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
['numbers','who','chart-sec'].forEach(c => {
  const s = document.querySelector('.' + c);
  if (s) io.observe(s);
});

// ---------- COUNTERS ----------
let countersDone = false;
function startCounters() {
  if (countersDone) return; countersDone = true;
  document.querySelectorAll('.num').forEach(el => {
    const target = +el.dataset.target;
    const dur = 1600; const t0 = performance.now();
    function step(now) {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target).toLocaleString('ru-RU');
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('ru-RU');
    }
    requestAnimationFrame(step);
  });
}

// ---------- WHO BARS ----------
let barsDone = false;
function fillBars() {
  if (barsDone) return; barsDone = true;
  document.querySelectorAll('.who-fill').forEach(b => {
    setTimeout(() => { b.style.width = b.dataset.w + '%'; }, 120);
  });
}

// ---------- DAILY CHART ----------
const daily = [
  ['9',763],['10',371],['11',391],['12',666],['13',396],['14',197],['15',203],
  ['16',310],['17',210],['18',193],['19',305],['20',128],['21',302],['22',165],
  ['23',134],['24',574],['25',286],['26',148],['27',253],['28',825],['29',609]
];
const chart = document.getElementById('chart');
const maxV = Math.max(...daily.map(d => d[1]));
daily.forEach(([day, v]) => {
  const bar = document.createElement('div');
  bar.className = 'bar';
  bar.dataset.h = (v / maxV * 100);
  bar.innerHTML = `<span class="tip">${day} мая · ${v}</span><span class="day">${day}</span>`;
  chart.appendChild(bar);
});
let chartDone = false;
function drawBars() {
  if (chartDone) return; chartDone = true;
  document.querySelectorAll('.bar').forEach((b, i) => {
    setTimeout(() => { b.style.height = b.dataset.h + '%'; }, i * 45);
  });
}

// ---------- QUOTES ----------
const quotes = [
  ['люблю тебя 🤍🤍🤍', 'Лися · 11 мая, 01:14 — первое'],
  ['И я тебя люблю ❤️❤️', 'morne · 11 мая, 03:55'],
  ['твой голос такой глубокий и завлекающий… и ваще мне всё в тебе нравится', 'Лися · 16 мая'],
  ['рядом с тобой сложно держать голову холодной)', 'morne · 21 мая'],
  ['ты же моя сладость… хочется тискать, любить и оберегать 🥺', 'morne · 24 мая'],
  ['не встречал такую замечательную девушку, честно)', 'morne · 24 мая'],
  ['я тоже не встречала такого ахуенного и замечательного парня)', 'Лися · 24 мая'],
  ['Доброе утро, лися 💕 Люблю тебя очееень 💕💕💕', 'morne · 27 мая'],
  ['бля как я тебя люблю 🤍🤍🤍', 'Лися · 29 мая'],
  ['ну я тебя люблю капец', 'morne · 29 мая']
];
const qText = document.getElementById('quote-text');
const qMeta = document.getElementById('quote-meta');
const qDots = document.getElementById('quote-dots');
let qi = 0, qTimer;
quotes.forEach((_, i) => {
  const d = document.createElement('span');
  d.addEventListener('click', () => { showQuote(i); resetTimer(); });
  qDots.appendChild(d);
});
function showQuote(i) {
  qi = i;
  qText.style.opacity = 0; qMeta.style.opacity = 0;
  setTimeout(() => {
    qText.textContent = '«' + quotes[i][0] + '»';
    qMeta.textContent = quotes[i][1];
    qText.style.opacity = 1; qMeta.style.opacity = 1;
  }, 320);
  [...qDots.children].forEach((d, j) => d.classList.toggle('active', j === i));
}
function resetTimer() {
  clearInterval(qTimer);
  qTimer = setInterval(() => showQuote((qi + 1) % quotes.length), 4500);
}
showQuote(0); resetTimer();

// ---------- HEARTS BACKGROUND ----------
const cv = document.getElementById('hearts-bg');
const ctx = cv.getContext('2d');
let W, H, floaters = [];
function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
resize(); addEventListener('resize', resize);
const SYM = ['🤍', '💕', '💗', '🩷', '♡'];
function makeFloater() {
  return {
    x: Math.random() * W, y: H + 30 + Math.random() * H,
    s: 12 + Math.random() * 22, sp: 0.3 + Math.random() * 0.9,
    sw: Math.random() * 2 - 1, a: 0.25 + Math.random() * 0.5,
    sym: SYM[(Math.random() * SYM.length) | 0], ph: Math.random() * 6.28
  };
}
for (let i = 0; i < 26; i++) { const f = makeFloater(); f.y = Math.random() * H; floaters.push(f); }
let burstParts = [];
function burst(x, y, n) {
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * 6.28, v = 2 + Math.random() * 6;
    burstParts.push({
      x, y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v - 2,
      s: 14 + Math.random() * 20, a: 1, sym: SYM[(Math.random() * SYM.length) | 0]
    });
  }
}
function loop() {
  ctx.clearRect(0, 0, W, H);
  floaters.forEach(f => {
    f.y -= f.sp; f.x += Math.sin(f.y / 60 + f.ph) * 0.6 + f.sw * 0.2;
    if (f.y < -40) Object.assign(f, makeFloater());
    ctx.globalAlpha = f.a; ctx.font = f.s + 'px serif';
    ctx.fillText(f.sym, f.x, f.y);
  });
  burstParts.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.12; p.a -= 0.012;
    ctx.globalAlpha = Math.max(p.a, 0); ctx.font = p.s + 'px serif';
    ctx.fillText(p.sym, p.x, p.y);
  });
  burstParts = burstParts.filter(p => p.a > 0);
  ctx.globalAlpha = 1;
  requestAnimationFrame(loop);
}
loop();

// ---------- BOOM BUTTON ----------
document.getElementById('boom-btn').addEventListener('click', (e) => {
  const r = e.target.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 40);
});
