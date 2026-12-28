// Shared scroll engine: [data-scroll] sections get --p (0..1) while pinned; [data-reveal] get .in once seen.
document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const scenes = [...document.querySelectorAll('[data-scroll]')];
const listeners = [];
window.onScrollFx = fn => { listeners.push(fn); fn(); }; // classic script so pages also work from file://

function tick() {
  const h = innerHeight;
  for (const s of scenes) {
    const r = s.getBoundingClientRect();
    const p = reduce ? 1 : Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - h)));
    s.style.setProperty('--p', p.toFixed(4));
    s._p = p;
  }
  const max = document.documentElement.scrollHeight - h;
  document.documentElement.style.setProperty('--page', (scrollY / Math.max(1, max)).toFixed(4));
  listeners.forEach(fn => fn());
}
let queued = false;
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; tick(); }); } }, { passive: true });
addEventListener('resize', tick);
tick();

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
