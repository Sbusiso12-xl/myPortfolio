/* ============================================================
   SBUSISO — Portfolio Script 2026
   ============================================================ */

/* ===== TOUCH DETECTION ===== */
const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
if (!isTouch) document.body.classList.add('desktop');

/* ===== GREETING ===== */
const greetingEl = document.getElementById('loaderGreeting');
if (greetingEl) {
  const h = new Date().getHours();
  greetingEl.textContent = h < 12 ? "GOOD MORNING, WELCOME 👋" : h < 17 ? "GOOD AFTERNOON, WELCOME 👋" : "GOOD EVENING, WELCOME 👋";
}

/* ===== LOADER ===== */
const loader = document.getElementById('loader');
const fill = document.getElementById('loaderFill');
const pctEl = document.getElementById('loaderPct');
let p = 0;
const tick = setInterval(() => {
  p += Math.random() * 11 + 4;
  if (p >= 100) { p = 100; clearInterval(tick); finishLoad(); }
  fill.style.width = p + '%';
  pctEl.textContent = Math.floor(p);
}, 140);

function finishLoad() {
  setTimeout(() => {
    loader.classList.add('hidden');
    setTimeout(() => { loader.remove(); runIntro(); }, 1100);
  }, 350);
}

/* ===== DESKTOP CURSOR ===== */
if (!isTouch) {
  const cur = document.getElementById('cursor');
  const dot = document.getElementById('cursorDot');
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });
  (function loop() {
    cx += (mx - cx) * .17; cy += (my - cy) * .17;
    cur.style.left = cx + 'px'; cur.style.top = cy + 'px';
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a,button,.skill-card,.project,.stat,.contact-card,.drop-card,.live-btn').forEach(el => {
    el.addEventListener('mouseenter', () => cur.classList.add('hover'));
    el.addEventListener('mouseleave', () => cur.classList.remove('hover'));
  });
}

/* =============================================================
   COLOURFUL FLOATING CODE BACKGROUND
   - Soft, pastel-ish code snippets drift upward
   - Mix of real-looking code: variables, functions, JSX, SQL, C#
   - Not too dense, gentle opacity so content stays readable
   ============================================================= */
const codeCanvas = document.getElementById('code-canvas');
const cc = codeCanvas.getContext('2d');

function resizeCc() { codeCanvas.width = innerWidth; codeCanvas.height = innerHeight; }
resizeCc();
addEventListener('resize', resizeCc);

const CODE_SNIPPETS = [
  // C# / .NET
  'await mediator.Send(cmd);',
  '[Authorize(Roles="Admin")]',
  'var token = jwt.Generate();',
  'services.AddScoped<ILeave>();',
  'builder.HasKey(x => x.Id);',
  '.UseAuthentication()',
  'IFormFile file',
  'context.SaveChangesAsync()',
  'app.MapCarter();',
  '[HttpPost("submit")]',
  'new LeaveRequest()',
  'EF Core · PostgreSQL',
  'appsettings.json',
  'IMediator mediator',
  // React / JS
  'const [data, setData]',
  'useEffect(() => {}, [])',
  'export default function App()',
  '<NavLink to="/home">',
  'fetch("/api/leave")',
  'useState(false)',
  'props.children',
  'React.StrictMode',
  'map((item) => <Card />)',
  '.then(res => res.json())',
  'async/await',
  // SQL / DB
  'SELECT * FROM Leave',
  'WHERE status = "Approved"',
  'JOIN Users ON u.Id',
  'CREATE INDEX idx_user',
  'INNER JOIN Departments',
  'ORDER BY createdAt DESC',
  // Docker / DevOps
  'docker build -t app .',
  'docker-compose up -d',
  'FROM mcr.microsoft.com/dotnet',
  'EXPOSE 8080',
  'git push origin main',
  'npm run build',
  // Generic
  '{ }', '=>', '// TODO', '/**', '*/', '===',
  'true', 'false', 'null', 'async',
];

const PALETTE = [
  '#ff5da288', '#ffd23f99', '#3a86ff88', '#2ec4b688',
  '#ff784988', '#8a4fff88', '#ff5da255', '#3a86ff55',
];

class CodeParticle {
  constructor(randomY = false) {
    this.reset(randomY);
  }
  reset(randomY = false) {
    this.text = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];
    this.x = Math.random() * (innerWidth + 200) - 100;
    this.y = randomY ? Math.random() * innerHeight : innerHeight + 40;
    this.vy = -(0.18 + Math.random() * 0.28); // drift upward, slow
    this.vx = (Math.random() - 0.5) * 0.12;
    this.fontSize = isTouch
      ? (10 + Math.random() * 8)
      : (11 + Math.random() * 10);
    this.alpha = 0.13 + Math.random() * 0.18; // subtle — never opaque
    this.color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    this.life = 1;
    this.fadeEdge = 80; // px from top to fade out
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    // fade out near top
    if (this.y < this.fadeEdge) {
      this.life = Math.max(0, this.y / this.fadeEdge);
    }
    if (this.y < -30) this.reset(false);
  }
  draw() {
    cc.save();
    cc.font = `${this.fontSize}px 'JetBrains Mono', monospace`;
    cc.globalAlpha = this.alpha * this.life;
    cc.fillStyle = this.color;
    cc.fillText(this.text, this.x, this.y);
    cc.restore();
  }
}

// Spawn particles — fewer on mobile
const PARTICLE_COUNT = isTouch ? 28 : 55;
const particles = Array.from({ length: PARTICLE_COUNT }, () => new CodeParticle(true));

// Stagger initial y so it doesn't all spawn at once
particles.forEach((p, i) => {
  p.y = Math.random() * innerHeight;
});

(function animateCode() {
  cc.clearRect(0, 0, codeCanvas.width, codeCanvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateCode);
})();

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('[data-link]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id && id.startsWith('#')) {
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===== NAV HIDE IN HERO ===== */
const mainNav = document.getElementById('mainNav');
const heroEl = document.getElementById('top');
function updateNav() {
  mainNav.classList.toggle('hidden', heroEl.getBoundingClientRect().bottom > 100);
}
addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ===== LANYARD CARD ===== */
const dropCard = document.getElementById('dropCard');

if (dropCard && !isTouch) {
  dropCard.addEventListener('mousemove', e => {
    const r = dropCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    dropCard.style.animation = 'none';
    dropCard.style.transform = `perspective(700px) rotateY(${x * 18}deg) rotateX(${-y * 14}deg) scale(1.03)`;
  });
  dropCard.addEventListener('mouseleave', () => {
    dropCard.style.transform = '';
    dropCard.style.animation = '';
  });
}

if (dropCard && isTouch) {
  let startX = 0, currentRot = 0, isDragging = false, velX = 0, lastX = 0, raf;

  dropCard.addEventListener('touchstart', e => {
    isDragging = true;
    dropCard.classList.add('dragging');
    startX = e.touches[0].clientX;
    lastX = startX;
    cancelAnimationFrame(raf);
  }, { passive: true });

  dropCard.addEventListener('touchmove', e => {
    if (!isDragging) return;
    const dx = e.touches[0].clientX - startX;
    velX = e.touches[0].clientX - lastX;
    lastX = e.touches[0].clientX;
    currentRot = Math.max(-38, Math.min(38, dx * 0.22));
    dropCard.style.transform = `rotate(${currentRot}deg)`;
  }, { passive: true });

  dropCard.addEventListener('touchend', () => {
    isDragging = false;
    dropCard.classList.remove('dragging');
    function spring() {
      velX *= 0.86;
      currentRot += velX * 0.14;
      currentRot *= 0.90;
      dropCard.style.transform = `rotate(${currentRot}deg)`;
      if (Math.abs(currentRot) > 0.25 || Math.abs(velX) > 0.25) {
        raf = requestAnimationFrame(spring);
      } else {
        dropCard.style.transform = '';
      }
    }
    raf = requestAnimationFrame(spring);
  });
}

/* ===== GSAP ANIMATIONS ===== */
function runIntro() {
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.nav', { y: -80, opacity: 0, duration: .8, ease: 'power3.out' });
  gsap.from('.kicker', { y: 28, opacity: 0, duration: .7, delay: .2 });
  gsap.from('.big-title .line', { y: 120, opacity: 0, duration: 1, stagger: .12, delay: .3, ease: 'power4.out' });
  gsap.from('.hero-actions .btn', { y: 26, opacity: 0, duration: .6, stagger: .09, delay: 1 });
  gsap.from('.linkedin-headline', { y: 16, opacity: 0, duration: .6, delay: 1.2 });
  gsap.from('.ticker', { opacity: 0, duration: .8, delay: 1.4 });
  gsap.from('.lanyard-wrap', { y: -80, opacity: 0, duration: 1.5, delay: .35, ease: 'elastic.out(1, 0.5)' });

  gsap.utils.toArray('.section-head').forEach(el => {
    gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 87%' }, y: 50, opacity: 0, duration: .8, ease: 'power3.out' });
  });
  gsap.utils.toArray('.skill-card,.contact-card,.stat,.about-lead p,.facts li').forEach((el, i) => {
    gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 92%' }, y: 40, opacity: 0, duration: .6, delay: (i % 5) * .055, ease: 'power3.out' });
  });
  gsap.utils.toArray('.project').forEach((el, i) => {
    gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 90%' }, y: 50, opacity: 0, duration: .7, delay: (i % 2) * .1, ease: 'power3.out' });
  });
  document.querySelectorAll('.stat .num').forEach(n => {
    const end = +n.dataset.count, suf = n.dataset.suffix || '';
    gsap.to({ v: 0 }, { v: end, duration: 1.4, scrollTrigger: { trigger: n, start: 'top 92%' },
      onUpdate() { n.textContent = Math.round(this.targets()[0].v) + suf; } });
  });
}
