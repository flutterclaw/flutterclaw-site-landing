// The orb of an agent, painted as the app paints it: radial gradients that drift
// slowly (packages/fc_design/lib/src/controls/identity/orb_painter.dart).
(function () {
  const hues = {
    wing: [[137, 195, 255], [148, 118, 255], [223, 87, 199]],
    coral: [[255, 157, 175], [244, 81, 76], [242, 140, 0]],
    lagoon: [[65, 220, 165], [0, 167, 167], [0, 163, 215]],
  };
  const white = [255, 255, 255];
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

  function paint(canvas, seconds) {
    const g = canvas.getContext('2d');
    const size = canvas.width;
    const r = size / 2;
    const [light, middle, shade] = hues[canvas.dataset.hue] || hues.wing;
    const wave = (period, phase = 0) => Math.sin((seconds / period + phase) * 2 * Math.PI);

    g.setTransform(1, 0, 0, 1, r, r);
    g.clearRect(-r, -r, size, size);
    const wash = (x, y, radius, stops) => {
      const fill = g.createRadialGradient(x * r, y * r, 0, x * r, y * r, radius * r);
      for (const [at, color, alpha] of stops) fill.addColorStop(at, rgba(color, alpha));
      g.fillStyle = fill;
      g.beginPath();
      g.arc(0, 0, r - 0.5, 0, 2 * Math.PI);
      g.fill();
    };

    wash(-0.55 + 0.12 * wave(9), -0.6 + 0.1 * wave(7, 0.3), 2.1,
      [[0, light, 1], [0.52, middle, 1], [0.96, shade, 1]]);
    wash(0.66 + 0.24 * wave(11, 0.1), 0.56 + 0.26 * wave(8, 0.6), 1.3,
      [[0, shade, 1], [0.42, shade, 0.6], [1, shade, 0]]);
    wash(-0.86 + 0.26 * wave(13, 0.4), 0.52 + 0.34 * wave(10), 1.1,
      [[0, light, 0.85], [1, light, 0]]);
    wash(1.25 + 0.18 * wave(12, 0.2), -1.05 + 0.3 * wave(9, 0.7), 1.95,
      [[0.62, white, 0], [0.8, white, 0.34], [0.9, white, 0.06], [1, white, 0]]);
    const deep = mix(shade, [0, 0, 0], 0.5);
    wash(-0.16, -0.2, 1.24, [[0.66, deep, 0], [1, deep, 0.38]]);
    const far = mix(shade, white, 0.5);
    wash(0.42 + 0.06 * wave(8, 0.6), 0.62 + 0.05 * wave(11), 0.62,
      [[0, far, 0.62], [1, far, 0]]);
    wash(-0.44 + 0.05 * wave(9), -0.56, 0.78,
      [[0, white, 0.62], [0.42, white, 0.22], [1, white, 0]]);
  }

  const orbs = [...document.querySelectorAll('canvas.orb')];
  const seen = new Set();
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let request = 0;
  let last = 0;

  const fit = (canvas) => {
    // Nothing in it is sharp, so a large one needs no more pixels than this.
    const size = Math.min(900, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
    if (size && canvas.width !== size) canvas.width = canvas.height = size;
  };
  const frame = (now) => {
    request = 0;
    if (now - last > 30) {
      last = now;
      for (const canvas of seen) paint(canvas, now / 1000);
    }
    run();
  };
  const run = () => {
    if (!request && seen.size && !still.matches && !document.hidden) request = requestAnimationFrame(frame);
  };
  const refresh = () => {
    for (const canvas of orbs) {
      fit(canvas);
      if (canvas.width) paint(canvas, performance.now() / 1000);
    }
    run();
  };

  const watcher = new IntersectionObserver((entries) => {
    for (const entry of entries) entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target);
    run();
  });
  orbs.forEach((canvas) => watcher.observe(canvas));
  addEventListener('resize', refresh);
  document.addEventListener('visibilitychange', run);
  still.addEventListener('change', run);
  refresh();
})();
