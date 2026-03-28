/* ── Dynamic announcement bar offset ── */
function adjustLayout() {
  const annBar = document.getElementById('annBar');
  const nav    = document.querySelector('.nav');
  const mobNav = document.getElementById('mobNav');
  if (!annBar || !nav) return;
  const h = annBar.offsetHeight;
  document.body.style.paddingTop = (h) + 'px';
  nav.style.top = h + 'px';
  if (mobNav) mobNav.style.top = (h + 64) + 'px';
}
adjustLayout();
window.addEventListener('resize', adjustLayout);

/* ── Nav ── */
function toggleNav(){ document.getElementById('mobNav').classList.toggle('open'); }
function closeNav(){ document.getElementById('mobNav').classList.remove('open'); }

/* ── Video ── */
function playVid(){
  const v = document.getElementById('heroVid');
  const p = document.getElementById('vidPoster');
  if(v.readyState >= 1){ p.style.display='none'; v.style.display='block'; v.play(); }
}
const hv = document.getElementById('heroVid');
hv.addEventListener('loadeddata', () => {
  document.getElementById('vidPoster').style.display = 'none';
  hv.style.display = 'block';
  hv.play();
});

/* ── FAQ ── */
function fi(el){
  const item = el.parentElement;
  const was  = item.classList.contains('on');
  document.querySelectorAll('.fi').forEach(i => i.classList.remove('on'));
  if(!was) item.classList.add('on');
}

/* ── Scroll Reveal ── */
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting){ e.target.classList.add('in'); ro.unobserve(e.target); }
  });
}, { threshold: 0.08, rootMargin:'0px 0px -20px 0px' });
document.querySelectorAll('.rv').forEach(el => ro.observe(el));

/* Stagger grid children */
['.pain-metrics','.pain-grid','.steps','.price-grid','.tgrid'].forEach(sel => {
  document.querySelectorAll(sel).forEach(g => {
    g.querySelectorAll('.rv').forEach((el,i) => { el.style.transitionDelay = i*75+'ms'; });
  });
});

/* ══════════════════════════════════════
   DAILY SLOTS URGENCY SYSTEM
   - 5 slots/day, seeded by date so consistent per day
   - Countdown to midnight IST
   ══════════════════════════════════════ */
(function() {

  /* ── Seed slots from date so everyone on same day sees same count ── */
  function getTodaySeed() {
    const now = new Date();
    // IST = UTC+5:30
    const ist = new Date(now.getTime() + (5.5 * 3600000));
    return ist.getUTCFullYear() * 10000 + (ist.getUTCMonth()+1) * 100 + ist.getUTCDate();
  }
  // Pseudo-random but deterministic per day: seed → 1 or 2 slots remaining
  function getDailySlots() {
    const seed = getTodaySeed();
    const pseudo = ((seed * 1103515245 + 12345) >>> 0) % 2; // 0 or 1
    return pseudo === 0 ? 1 : 2; // always 1 or 2
  }

  const SLOTS = getDailySlots();

  /* ── Update all slot displays ── */
  const spotEls = [
    document.getElementById('spotsCount'),
    document.getElementById('heroSlots'),
    document.getElementById('mobSlots'),
    document.getElementById('annSlots'),
    document.getElementById('btnSlots'),
  ];
  spotEls.forEach(el => { if(el) el.textContent = SLOTS; });

  /* ── Countdown to midnight IST ── */
  function getMidnightIST() {
    const now = new Date();
    const ist = new Date(now.getTime() + (5.5 * 3600000));
    const midnight = new Date(Date.UTC(
      ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + 1,
      0, 0, 0
    ) - (5.5 * 3600000));
    return midnight.getTime();
  }

  function fmt(ms) {
    if (ms <= 0) return '00h 00m 00s';
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    return `${String(h).padStart(2,'0')}h ${String(m).padStart(2,'0')}m ${String(s).padStart(2,'0')}s`;
  }

  const deadline = getMidnightIST();

  function tick() {
    const diff = deadline - Date.now();
    const str = fmt(diff);

    const annSlotEl = document.getElementById('annSlots');
    if (annSlotEl) annSlotEl.textContent = SLOTS;

    const annEl = document.getElementById('annTimer');
    if (annEl) annEl.textContent = `We onboard only 5 new clients per day-manual review, capped for quality. ${str}`;

    const heroEl = document.getElementById('heroTimer');
    if (heroEl) heroEl.textContent = str;

    const mobEl = document.getElementById('mobTimer');
    if (mobEl) mobEl.textContent = str;

    const priceEl = document.getElementById('pricingTimer');
    if (priceEl) priceEl.textContent = str;
  }

  tick();
  setInterval(tick, 1000);

  /* ── Slots reset at midnight (reload page) ── */
  setTimeout(() => { location.reload(); }, deadline - Date.now() + 500);

})();
/* ── Sticky Mobile CTA Bar ── */
const bar = document.getElementById('mobBar');
if (bar) {
  let shown = false;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > 400 && !shown) {
      shown = true;
      bar.classList.add('vis');
    } else if (scrollY <= 400 && shown) {
      shown = false;
      bar.classList.remove('vis');
    }
  });
}