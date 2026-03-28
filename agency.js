/* ── Layout / Nav / FAQ / Scroll reveal ── */
function adjustLayout() {
  const nav    = document.querySelector('.nav');
  const mobNav = document.getElementById('mobNav');
  if (!nav) return;
  document.body.style.paddingTop = '64px';
  nav.style.top = '0px';
  if (mobNav) mobNav.style.top = '64px';
}
adjustLayout();
window.addEventListener('resize', adjustLayout);

function toggleNav(){ document.getElementById('mobNav').classList.toggle('open'); }
function closeNav(){ document.getElementById('mobNav').classList.remove('open'); }

function fi(el){
  const item = el.parentElement;
  const was  = item.classList.contains('on');
  document.querySelectorAll('.fi').forEach(i => i.classList.remove('on'));
  if(!was) item.classList.add('on');
}

/* ── Stagger grid children BEFORE observer so delays are set ── */
['.ag-ben-grid','.tgrid','.ag-comparison-mini'].forEach(sel => {
  document.querySelectorAll(sel).forEach(g => {
    g.querySelectorAll('.rv').forEach((el,i) => { el.style.transitionDelay = i*75+'ms'; });
  });
});

/* ── Scroll reveal — aggressive settings so nothing stays hidden ── */
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting){ e.target.classList.add('in'); ro.unobserve(e.target); }
  });
}, { threshold: 0, rootMargin:'0px 0px 0px 0px' });

document.querySelectorAll('.rv').forEach(el => ro.observe(el));

/* ── Safety net: reveal anything still hidden after 2.5s ── */
setTimeout(() => {
  document.querySelectorAll('.rv:not(.in)').forEach(el => el.classList.add('in'));
}, 2500);

/* ── Sticky mobile bar ── */
const bar = document.getElementById('mobBar');
if (bar) {
  let shown = false;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > 400 && !shown) { shown = true; bar.classList.add('vis'); }
    else if (scrollY <= 400 && shown) { shown = false; bar.classList.remove('vis'); }
  });
}
