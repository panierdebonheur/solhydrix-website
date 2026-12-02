(() => {
  const scene = document.querySelector('.hero-slides');
  if (!scene) return;
  const slides = [...scene.querySelectorAll('.hero-slide')];
  const dots = [...document.querySelectorAll('.slide-dot')];
  const label = document.querySelector('.slide-label');
  const copy = document.querySelector('.hero-premium-copy');
  // Text for each slide (slide 0 = what's already in the page)
  const text = [
    {eyebrow: 'PROTECTIVE ROOF COATING', l1: 'Roof coating.', l2: 'Explore more life.',
     lead: 'Considering replacement? Start with a roof assessment.',
     wins: ['Protect your existing roof', 'Review coating options first'],
     btn: 'Get my free roof assessment', href: '#assessment', link: 'Learn how it works', linkHref: '#why-solhydrix', arrow: '↓',
     note: 'Find out if your roof is a candidate. No obligation.'},
    {eyebrow: 'SOLHYDRIX ENERGY DIVISION', l1: 'Solar power.', l2: 'Ready for any storm.',
     lead: 'Solar panels, battery backup and standby generators for Florida homes.',
     wins: ['Stay powered through outages', 'Installed by licensed subcontractors'],
     btn: 'Explore the Energy Division', href: 'energy.html', link: 'Get a free energy assessment', linkHref: 'energy.html#energy-assessment', arrow: '↗',
     note: 'Tell us what you need to keep running. No obligation.'}
  ];
  const q = sel => copy && copy.querySelector(sel);
  const parts = {
    eyebrow: q('.eyebrow'), h1: q('h1'), lead: q('.hero-lead'), wins: q('.hero-wins'),
    btn: q('.hero-actions .button'), link: q('.hero-actions .text-link'), note: q('.hero-cta-note')
  };
  Object.values(parts).forEach(el => el && el.classList.add('swap'));
  const setText = t => {
    if (parts.eyebrow) { const dot = parts.eyebrow.querySelector('.status-dot'); parts.eyebrow.textContent = ' ' + t.eyebrow; if (dot) parts.eyebrow.prepend(dot); }
    if (parts.h1) {
      const lines = parts.h1.querySelectorAll('.sh-line > span');
      if (lines.length === 2) { lines[0].textContent = t.l1; lines[1].textContent = t.l2; }
      else parts.h1.innerHTML = `${t.l1}<br/> <span>${t.l2}</span>`;
      parts.h1.setAttribute('aria-label', `${t.l1} ${t.l2}`);
    }
    if (parts.lead) parts.lead.textContent = t.lead;
    if (parts.wins) parts.wins.querySelectorAll('li').forEach((li, k) => { if (t.wins[k]) li.textContent = t.wins[k]; });
    if (parts.btn) { parts.btn.firstChild.textContent = t.btn + ' '; parts.btn.href = t.href; }
    if (parts.link) { parts.link.firstChild.textContent = t.link + ' '; parts.link.href = t.linkHref; const ar = parts.link.querySelector('span'); if (ar) ar.textContent = t.arrow; }
    if (parts.note) parts.note.textContent = t.note;
  };
  let i = 0, timer, shownDiv = 0;
  const show = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
    dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
    scene.dataset.slide = String(i);
    if (label) label.textContent = slides[i].dataset.label || '';
    const div = Number(slides[i].dataset.division || 0);
    if (copy && div !== shownDiv) { shownDiv = div; copy.classList.add('is-swapping'); setTimeout(() => { setText(text[div]); copy.classList.remove('is-swapping'); }, 350); }
  };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => show(i + 1), 4500); };
  dots.forEach(d => d.addEventListener('click', () => { show(Number(d.dataset.go)); start(); }));
  // Pause while someone is reading/hovering the hero text or the tab is hidden
  copy?.addEventListener('mouseenter', () => clearInterval(timer));
  copy?.addEventListener('mouseleave', start);
  document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(timer) : start());
  // First switch to solar ~3s after landing (right after the headline intro), then every 4.5s
  if (!reduce) setTimeout(() => { show(i + 1); start(); }, 3000);
})();
