// Procedural surface for the header. No telemetry or visitor data.
(() => {
  const canvas = document.querySelector('#field');
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;
  const toggle = document.querySelector('#toggle-motion');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !media.matches,
    onScreen = true,
    frame = 0,
    phase = 0,
    previous = 0;
  let w, h, scale;
  const { sin, cos, exp, min, max, floor, PI } = Math;
  const colours = [
    '#4936a4',
    '#5740cb',
    '#6547ef',
    '#7759ff',
    '#8967ff',
    '#947aff',
    '#a28eff',
    '#b3a5ff',
    '#cbc5ff',
    '#e1e2ff',
    '#ffffff',
  ];
  function localSize() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    if (!w || !h) return;
    scale = min(2, window.devicePixelRatio || 1);
    canvas.width = w * scale;
    canvas.height = h * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    draw();
  }
  function draw() {
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    const cols = w < 600 ? 156 : 240,
      rows = w < 600 ? 80 : 116;
    const t = phase,
      step = w / cols,
      amp = min(w * 0.7, h);
    const point = min(1.95, max(0.92, step * 0.41));
    // Offset successive rows to form ridges running across the page.
    for (let j = 0; j <= rows; j++) {
      const v = j / rows,
        z = v - 0.5,
        taper = sin(PI * v) ** 0.44;
      const cross = cos(7 * v - t * 0.56),
        line = sin(10 * v + t * 0.37);
      const crest = 0.605 + 0.13 * z + 0.049 * sin(6 * v + t * 0.5);
      const base = h * (0.51 + z * 0.55);
      const slope = 0.31 * exp(-((v - 0.41) ** 2) * 7);
      const second = 0.19 * exp(-((v - 0.75) ** 2) * 15);
      for (let k = -15; k < cols + 16; k++) {
        const u = k / cols + 0.042 * line,
          x = u * w;
        if (x < 0 || x > w) continue;
        const ridge = u - crest;
        const high = exp(-ridge * ridge * 46) * slope;
        const low = exp(-((u - 0.29 + 0.053 * cross) ** 2) * 60) * second;
        const diff = sin(11 * u + z * 4 + t * 0.38);
        const fold = cos(18 * u - 8 * v + t * 0.65);
        const y =
          base -
          amp *
            (high + low + 0.116 * diff + 0.047 * fold + 0.026 * cross + 0.014 * sin(25 * u + 6 * line + t * 0.32));
        const light = 0.5 + 0.5 * cos(31 * u - 9 * v + 2 * line + t * 0.36);
        const l = min(1, max(0.02, high * 1.95 + 0.56 * light + 0.14 * fold + 0.08 * diff + 0.08));
        const s = point * (0.57 + v * 0.45 + l * 0.48);
        ctx.globalAlpha = taper * (0.28 + 0.7 * l);
        ctx.fillStyle = colours[floor(l * 10)];
        ctx.fillRect(x, y, s, s);
      }
    }
    ctx.globalAlpha = 1;
  }
  function tick(now) {
    if (!playing || !onScreen || document.hidden) {
      frame = 0;
      return;
    }
    if (now - previous > 49) {
      phase += min(80, now - previous) / 1000;
      previous = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function update() {
    toggle.setAttribute('aria-label', playing ? 'Pause animation' : 'Play animation');
    toggle.classList.toggle('paused', !playing);
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (playing && onScreen && !document.hidden) frame = requestAnimationFrame(tick);
  }
  toggle.parentElement.hidden = false;
  toggle.addEventListener('click', () => {
    playing = !playing;
    update();
  });
  media.addEventListener('change', () => {
    playing = !media.matches;
    update();
  });
  document.addEventListener('visibilitychange', update);
  new ResizeObserver(localSize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(canvas);
  localSize();
  update();
})();
