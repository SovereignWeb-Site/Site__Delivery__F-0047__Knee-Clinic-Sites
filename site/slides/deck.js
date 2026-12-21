// F-0047 slides: one slide at a time once started. Arrow keys, space, Page Up and Down, Home and End; a swipe;
// a click on the right or left half; the buttons. O shows every slide; F is full screen; N shows the speaker notes;
// Esc stops. ?s=N opens at slide N, started. By cl-2.f-0047.conductor, after F-0044's /slides/.
(function () {
  const slides = [...document.querySelectorAll('main.deck > section.s')];
  const n = slides.length; if (!n) return;
  const $ = id => document.getElementById(id);
  const count = $('count'), notes = $('notes'), ov = $('overview'), grid = $('ogrid'), fill = document.querySelector('.progress span');
  let i = 0, on = false;
  slides.forEach((s, k) => { const f = s.querySelector('.foot span:last-child'); if (f) f.textContent = (k + 1) + ' / ' + n; });

  function go(k) {
    i = Math.max(0, Math.min(n - 1, k));
    slides.forEach((s, j) => s.classList.toggle('cur', j === i));
    count.textContent = (i + 1) + ' / ' + n;
    if (fill) fill.style.width = ((i + 1) / n * 100) + '%';
    notes.textContent = slides[i].dataset.notes || '';
    if (on) history.replaceState(null, '', '?s=' + (i + 1));
  }
  function start(k) { on = true; document.body.classList.add('present'); go(k || 0); }
  function stop() { on = false; document.body.classList.remove('present', 'shownotes'); history.replaceState(null, '', location.pathname); if (document.fullscreenElement) document.exitFullscreen(); slides[i].scrollIntoView(); }
  const next = () => go(i + 1), prev = () => go(i - 1);

  $('start').addEventListener('click', () => start(0));
  $('next').addEventListener('click', e => { e.stopPropagation(); next(); });
  $('prev').addEventListener('click', e => { e.stopPropagation(); prev(); });
  $('stop').addEventListener('click', e => { e.stopPropagation(); stop(); });
  $('full').addEventListener('click', e => { e.stopPropagation(); document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); });
  $('obtn').addEventListener('click', e => { e.stopPropagation(); openOv(); });
  $('oopen').addEventListener('click', () => openOv());
  $('print').addEventListener('click', () => print());
  slides.forEach((s, k) => s.addEventListener('click', e => {
    if (!on) { start(k); return; }
    if (e.target.closest('a,button,input,label,iframe')) return;
    (e.clientX > innerWidth / 2 ? next : prev)();
  }));

  // the overview
  slides.forEach((s, k) => {
    const h = s.querySelector('h1,h2'); const b = document.createElement('button');
    b.type = 'button'; b.className = 'ocard' + (s.classList.contains('dark') ? ' dk' : '');
    b.innerHTML = '<span class="on"></span><span class="ot"></span>';
    b.firstChild.textContent = k + 1; b.lastChild.textContent = h ? h.textContent.trim() : 'Slide ' + (k + 1);
    b.addEventListener('click', () => { closeOv(); start(k); });
    grid.append(b);
  });
  function openOv() { ov.hidden = false; const c = grid.children[i]; if (c) c.focus(); }
  function closeOv() { ov.hidden = true; }
  ov.addEventListener('click', e => { if (e.target === ov) closeOv(); });

  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!ov.hidden) { if (e.key === 'Escape') closeOv(); return; }
    if (e.key === 'o' || e.key === 'O') return openOv();
    if (!on) return;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === 'Home') go(0); else if (e.key === 'End') go(n - 1);
    else if (e.key === 'Escape') stop();
    else if (e.key === 'n' || e.key === 'N') document.body.classList.toggle('shownotes');
    else if (e.key === 'f' || e.key === 'F') $('full').click();
  });
  let x0 = null, y0 = null;
  addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', e => {
    if (!on || x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)();
  }, { passive: true });

  const m = /[?&]s=(\d+)/.exec(location.search);
  if (m) start(+m[1] - 1); else go(0);
})();
