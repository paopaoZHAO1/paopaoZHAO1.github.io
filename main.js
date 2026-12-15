(() => {
  const target = document.getElementById('typed');
  if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const phrases = ['Learning. Exploring. Creating.', 'Exploring science and engineering.', 'One project at a time.'];
  let phrase = 0, length = phrases[0].length, deleting = true;
  function tick() {
    const text = phrases[phrase];
    length += deleting ? -1 : 1;
    target.textContent = text.slice(0, length);
    if (deleting && length === 0) {
      deleting = false; phrase = (phrase + 1) % phrases.length;
      setTimeout(tick, 280);
    } else if (!deleting && length === text.length) {
      deleting = true; setTimeout(tick, 2300);
    } else { setTimeout(tick, deleting ? 35 : 65); }
  }
  setTimeout(tick, 2600);
})();
