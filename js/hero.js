// Pseudo-3D node network projected on a canvas; reacts to the pointer.
export function initHero(canvas) {
  const ctx = canvas.getContext('2d');
  let W, H, dpr, nodes = [], mx = 0, my = 0, tx = 0, ty = 0, rot = 0, raf, visible = true;
  const N = innerWidth < 700 ? 45 : 90;
  for (let i = 0; i < N; i++) nodes.push({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() * 2 - 1 });
  const css = () => { const s = getComputedStyle(document.documentElement); return [s.getPropertyValue('--ac').trim(), s.getPropertyValue('--ac2').trim()]; };
  let [c1, c2] = css();
  document.addEventListener('themechange', () => ([c1, c2] = css()));
  const resize = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  resize(); addEventListener('resize', resize);
  addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); tx = ((e.clientX - r.left) / W - 0.5) * 2; ty = ((e.clientY - r.top) / H - 0.5) * 2; }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(canvas);
  function loop() {
    cancelAnimationFrame(raf); if (!visible || document.hidden) return;
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05; rot += 0.0015;
    const ay = rot + mx * 0.6, ax = my * 0.4, cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
    const f = Math.min(W, H) * 0.9, ox = W * (W > 900 ? 0.68 : 0.5), oy = H * 0.5;
    const P = nodes.map((n) => {
      let x = n.x * cy - n.z * sy, z = n.x * sy + n.z * cy, y = n.y * cx - z * sx; z = n.y * sx + z * cx;
      const s = f / (z + 3); return [ox + x * s, oy + y * s, s / f, z];
    });
    ctx.clearRect(0, 0, W, H);
    const px = ox + mx * W * 0.25, py = oy + my * H * 0.35;
    ctx.lineWidth = 1;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = P[i][0] - P[j][0], dy = P[i][1] - P[j][1], d = dx * dx + dy * dy, lim = 14000 * P[i][2] * 3;
      if (d < lim) { ctx.globalAlpha = (1 - d / lim) * 0.5; ctx.strokeStyle = c1; ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[j][0], P[j][1]); ctx.stroke(); }
    }
    for (const p of P) {
      const near = Math.hypot(p[0] - px, p[1] - py) < 140;
      ctx.globalAlpha = near ? 1 : 0.35 + (1 - p[3]) * 0.25; ctx.fillStyle = near ? c2 : c1;
      ctx.beginPath(); ctx.arc(p[0], p[1], (near ? 3.2 : 2) * p[2] * 3, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1; raf = requestAnimationFrame(loop);
  }
  document.addEventListener('visibilitychange', loop);
  loop();
}
