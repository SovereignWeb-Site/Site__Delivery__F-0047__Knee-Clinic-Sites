// The growing knee: an interactive mock-up. Bend the knee, switch between a growing child and a grown-up,
// and tap a part to read about it. Plain SVG and no libraries. By cl-2.f-0047.conductor (mock-up for the designer and dev).
(function () {
  const $ = s => document.querySelector(s);
  const svg = $('#knee'); if (!svg) return;
  const lower = $('#lower'), pat = $('#patella'), ptend = $('#ptendon'), qtend = $('#qtendon'), acl = $('#acl');
  const bend = $('#bend'), bendOut = $('#bendOut'), play = $('#play');
  const C = { x: 200, y: 300 };           // the knee's turning point
  const rad = d => d * Math.PI / 180;
  // a point drawn on the lower leg, turned with it
  const turn = (x, y, a) => { const dx = x - C.x, dy = y - C.y, c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [C.x + dx * c - dy * s, C.y + dx * s + dy * c]; };

  function draw(a) {
    lower.setAttribute('transform', `rotate(${a} ${C.x} ${C.y})`);
    const phi = rad(-29 + a * 0.45), r = 48;                 // the kneecap glides round the front of the thigh bone
    const px = C.x + r * Math.cos(phi), py = 290 + r * Math.sin(phi);
    pat.setAttribute('transform', `translate(${px} ${py}) rotate(${a * 0.55})`);
    const tip = [px + 4 * Math.sin(rad(a * 0.55)) * -1, py + 26];
    const bot = turn(232, 372, a);
    ptend.setAttribute('d', `M${tip[0].toFixed(1)},${tip[1].toFixed(1)} L${bot[0].toFixed(1)},${bot[1].toFixed(1)}`);
    qtend.setAttribute('d', `M226,150 Q${(px + 6).toFixed(1)},${(py - 60).toFixed(1)} ${px.toFixed(1)},${(py - 24).toFixed(1)}`);
    const t = turn(214, 320, a);
    acl.setAttribute('d', `M188,286 L${t[0].toFixed(1)},${t[1].toFixed(1)}`);
    bendOut.textContent = Math.round(a) + '°';
  }
  bend.addEventListener('input', () => { stop(); draw(+bend.value); });

  // play: bend and straighten, unless the reader prefers less motion
  let raf = null, t0 = 0;
  function loop(ts) { if (!t0) t0 = ts; const a = 60 - 60 * Math.cos((ts - t0) / 1400); bend.value = a; draw(a); raf = requestAnimationFrame(loop); }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; play.textContent = 'Play'; play.setAttribute('aria-pressed', 'false'); } }
  play.addEventListener('click', () => { if (raf) return stop(); t0 = 0; raf = requestAnimationFrame(loop); play.textContent = 'Pause'; play.setAttribute('aria-pressed', 'true'); });

  // growing child or grown-up
  document.querySelectorAll('input[name=age]').forEach(r => r.addEventListener('change', () => {
    svg.classList.toggle('grown', r.value === 'adult' && r.checked);
    show(r.value === 'adult' ? 'plates-closed' : 'plates');
  }));

  // the parts
  const info = $('#info');
  const parts = {
    femur: ['Thigh bone (femur)', 'The long bone in the thigh. Its rounded end rolls and glides on the top of the shin bone when the knee bends.'],
    tibia: ['Shin bone (tibia)', 'The large bone at the front of the lower leg. Its flat top is where the thigh bone rests.'],
    patella: ['Kneecap (patella)', 'A small bone at the front of the knee. It slides in a groove on the thigh bone and helps the thigh muscles straighten the leg.'],
    plates: ['Growth plates', 'In children and teenagers, near the ends of the long bones, there are growth plates: layers of growing tissue where new bone is made. They are softer than the bone around them.'],
    'plates-closed': ['Growth plates, grown-up', 'When a young person stops growing, the growth plates turn into solid bone. A faint line can be all that is left.'],
    acl: ['Anterior cruciate ligament (ACL)', 'A strong band inside the knee that joins the thigh bone to the shin bone. It helps stop the shin bone sliding too far forwards.'],
    meniscus: ['Meniscus', 'Two rubbery, C-shaped cushions between the thigh bone and the shin bone. They spread the load and help keep the knee steady.'],
    tendons: ['Tendons', 'Strong cords that join the thigh muscles to the kneecap, and the kneecap to the shin bone, so the muscles can straighten the leg.']
  };
  function show(k) {
    const p = parts[k]; if (!p) return;
    info.querySelector('h3').textContent = p[0];
    info.querySelector('p').textContent = p[1];
    svg.querySelectorAll('.part').forEach(e => e.classList.toggle('on', e.dataset.part === k || (k === 'plates-closed' && e.dataset.part === 'plates')));
    document.querySelectorAll('.parts button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.part === k)));
  }
  svg.querySelectorAll('.part').forEach(e => {
    e.addEventListener('click', () => show(e.dataset.part));
    e.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); show(e.dataset.part); } });
  });
  document.querySelectorAll('.parts button').forEach(b => b.addEventListener('click', () => show(b.dataset.part)));

  draw(0); show('plates');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]still/.test(location.search)) { play.click(); setTimeout(stop, 5600); }
})();
