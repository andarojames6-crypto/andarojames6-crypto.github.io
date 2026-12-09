{
  // Mobile menu
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
  }

  // Footer year
  for (const el of document.querySelectorAll('[data-year]')) el.textContent = String(new Date().getFullYear());

  // Working-hours roster. Axis = Kisumu (EAT) time from 06:00 to 06:00 next day.
  const rows = document.getElementById('rows');
  if (rows) {
    const START = 6;
    const zones = [
      { n: 'Kisumu, Kenya', z: 'EAT, UTC+3', o: 0 },
      { n: 'New York', z: 'Eastern, UTC−5', o: -8 },
      { n: 'California', z: 'Pacific, UTC−8', o: -11 }
    ];
    const pos = h => (((h - START) % 24) + 24) % 24 / 24 * 100;
    const fmt = h => { h = ((h % 24) + 24) % 24; const x = h % 12 === 0 ? 12 : h % 12; return x + (h < 12 ? 'am' : 'pm'); };
    rows.innerHTML = zones.map(z => {
      const ticks = [0, 3, 6, 9, 12, 15, 18, 21].map((t, i) =>
        `<span class="tick${i % 2 ? ' alt' : ''}" style="left:${t / 24 * 100}%">${fmt(START + t + z.o)}</span>`).join('');
      return `<div class="row"><div class="who"><b>${z.n}</b><span>${z.z}</span></div><div class="track"><div class="blk" style="left:${pos(9 - z.o)}%;width:${8 / 24 * 100}%">9am–5pm</div>${ticks}</div></div>`;
    }).join('');
    const tracks = rows.querySelectorAll('.track');
    const live = document.createElement('div');
    live.className = 'live';
    live.innerHTML = '<span>James online</span>';
    rows.appendChild(live);
    const place = () => {
      const a = tracks[0].getBoundingClientRect(), b = rows.getBoundingClientRect(), c = tracks[tracks.length - 1].getBoundingClientRect();
      live.style.left = (a.left - b.left + a.width * pos(17) / 100) + 'px';
      live.style.width = (a.width * 8 / 24) + 'px';
      live.style.top = (a.top - b.top - 10) + 'px';
      live.style.height = (c.bottom - a.top + 20) + 'px';
    };
    const rosterObserver = new ResizeObserver(place);
    rosterObserver.observe(rows);
    place();
  }

  // Intro video: big play button, hidden once playing
  const vid = document.getElementById('intro');
  if (vid) {
    const box = vid.parentElement;
    box.querySelector('.play').addEventListener('click', () => { vid.play(); });
    vid.addEventListener('play', () => { box.classList.add('playing'); vid.controls = true; });
  }

  // Contact form: no server on GitHub Pages, so it opens the visitor's email app with the message filled in.
  const form = document.getElementById('enquiry');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const v = id => (document.getElementById(id).value || '').trim();
      const subject = `VA enquiry from ${v('f-name')}${v('f-company') ? ' (' + v('f-company') + ')' : ''}`;
      const body = [
        `Name: ${v('f-name')}`,
        `Email: ${v('f-email')}`,
        `Business: ${v('f-company')}`,
        `Help needed: ${v('f-need')}`,
        '',
        v('f-msg')
      ].join('\n');
      window.location.href = `mailto:andaro.james6@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const msg = document.getElementById('formmsg');
      msg.style.display = 'block';
    });
  }
}
