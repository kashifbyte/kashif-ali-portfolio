(() => {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (!toggle || !nav) return;
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.firstElementChild.className = open ? 'bi bi-x-lg' : 'bi bi-list';
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 820) setMenu(false); });

  // highlight current section in nav
  const links = [...nav.querySelectorAll('a[href^="#"]:not(.nav-cta)')];
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && map.has(en.target.id)) {
          links.forEach((a) => a.classList.remove('active'));
          map.get(en.target.id).classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // certificate lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  if (lb && lbImg) document.querySelectorAll('.cert-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      lb.classList.remove('gallery');
      lbImg.src = btn.dataset.full;
      lbImg.alt = btn.dataset.alt;
      lb.showModal();
    });
  });
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('.lb-close')) lb.close(); });

  // project screenshot gallery
  const shots = [...document.querySelectorAll('.project-shot')];
  const lbCap = document.getElementById('lbCap');
  let cur = 0;
  const show = (i) => {
    cur = (i + shots.length) % shots.length;
    lbImg.src = shots[cur].dataset.full;
    lbImg.alt = shots[cur].dataset.alt;
    lbCap.textContent = shots[cur].dataset.cap + ' (' + (cur + 1) + '/' + shots.length + ')';
  };
  if (lb && lbImg && shots.length) {
    shots.forEach((btn, i) => btn.addEventListener('click', () => { lb.classList.add('gallery'); show(i); lb.showModal(); }));
    lb.querySelector('.lb-prev').addEventListener('click', () => show(cur - 1));
    lb.querySelector('.lb-next').addEventListener('click', () => show(cur + 1));
    lb.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('gallery')) return;
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
  }

  // contact form -> opens the visitor's email app
  const form = document.getElementById('contactForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = encodeURIComponent('Portfolio message from ' + d.get('name'));
    const body = encodeURIComponent(d.get('message') + '\n\n— ' + d.get('name') + ' (' + d.get('email') + ')');
    window.location.href = 'mailto:channakashif35@gmail.com?subject=' + subject + '&body=' + body;
    const note = document.getElementById('formNote');
    if (note) note.textContent = 'Opening your email app…';
  });
})();
