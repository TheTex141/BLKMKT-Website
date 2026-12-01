/* BLK MKT Productions — site behaviour (theme toggle, expertise panel, rental filter) */
(() => {
  // Theme toggle (initial theme is applied by the inline script in <head>)
  const toggle = document.querySelector('[data-theme-toggle]');
  const icon = document.querySelector('[data-theme-icon]');
  const sync = () => {
    if (icon) icon.className = document.documentElement.dataset.theme === 'light' ? 'ph ph-moon' : 'ph ph-sun';
  };
  sync();
  toggle?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('bmk-theme', next); } catch (e) {}
    sync();
  });

  // Expertise panel: hover, mouse wheel and touch swipe cycle the active row
  const section = document.querySelector('[data-exp]');
  if (section) {
    const layers = [...section.querySelectorAll('.exp-layer')];
    const rows = [...section.querySelectorAll('.exp-row')];
    const blurb = section.querySelector('[data-blurb]');
    let active = 0;
    let lock = 0;

    const show = (i) => {
      if (i === active || i < 0 || i > rows.length - 1) return;
      active = i;
      layers.forEach((l, n) => l.setAttribute('data-on', String(n === i)));
      rows.forEach((r, n) => r.setAttribute('data-on', String(n === i)));
      if (blurb) blurb.textContent = rows[i].dataset.text || '';
    };

    rows.forEach((row, i) => row.addEventListener('mouseenter', () => show(i)));

    section.addEventListener('wheel', (e) => {
      const next = active + (e.deltaY > 0 ? 1 : -1);
      if (next < 0 || next > rows.length - 1) return;
      e.preventDefault();
      const now = Date.now();
      if (now - lock < 380) return;
      lock = now;
      show(next);
    }, { passive: false });

    let startX = null;
    section.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    section.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) show(active + (dx < 0 ? 1 : -1));
    });
  }

  // Marquees: repeat the items until one row is at least as wide as the strip,
  // so the -50% loop never shows a gap on wide screens. Speed stays constant.
  document.querySelectorAll('.marquee').forEach((marquee) => {
    const track = marquee.querySelector('.marquee-track');
    const rows = track ? [...track.querySelectorAll('.marquee-row')] : [];
    if (rows.length < 2) return;
    const originals = [...rows[0].children].map((n) => n.cloneNode(true));
    const pxPerSec = parseFloat(marquee.dataset.speed || '40');
    let lastWidth = 0;

    const fill = () => {
      const width = marquee.clientWidth;
      if (!width || width === lastWidth) return; // hidden, or nothing changed
      lastWidth = width;
      rows.forEach((row) => row.replaceChildren(...originals.map((n) => n.cloneNode(true))));
      const setWidth = rows[0].getBoundingClientRect().width;
      if (!setWidth) return;
      const copies = Math.ceil(width / setWidth);
      for (let i = 1; i < copies; i++) {
        rows.forEach((row) =>
          originals.forEach((n) => {
            const copy = n.cloneNode(true);
            copy.setAttribute('aria-hidden', 'true');
            if (copy.tagName === 'IMG') copy.alt = '';
            row.appendChild(copy);
          })
        );
      }
      track.style.animationDuration = `${rows[0].getBoundingClientRect().width / pxPerSec}s`;
    };

    window.addEventListener('load', fill);
    let t;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fill, 150); });
  });

  // Rental category filter
  const chips = document.querySelectorAll('[data-chips] button');
  const items = document.querySelectorAll('.kit');
  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      const cat = chip.getAttribute('data-cat');
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      items.forEach((item) => {
        const show = cat === 'all' || item.getAttribute('data-type') === cat;
        item.toggleAttribute('hidden', !show);
      });
    })
  );
})();
