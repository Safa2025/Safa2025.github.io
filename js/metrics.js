import { t } from './i18n.js';
// Simulated live metrics (clearly labelled), alert when CPU > 85 %.
export function initMetrics() {
  const cv = document.getElementById('metrics'), ctx = cv.getContext('2d'), k = document.getElementById('kpis'), st = document.getElementById('metrics-status');
  cv.width = cv.clientWidth * (devicePixelRatio > 1 ? 2 : 1); cv.height = 170 * (devicePixelRatio > 1 ? 2 : 1);
  const cpu = [], N = 60; let spike = 0, lat = 40, rps = 120;
  for (let i = 0; i < N; i++) cpu.push(30 + Math.random() * 15);
  document.getElementById('spike').addEventListener('click', () => (spike = 8));
  const col = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  function tick() {
    const base = spike > 0 ? 92 : 35; spike = Math.max(0, spike - 1);
    const v = Math.max(3, Math.min(100, cpu[cpu.length - 1] * 0.5 + (base + (Math.random() - 0.5) * 18) * 0.5));
    cpu.push(v); cpu.shift(); lat = Math.round(25 + v * 1.4 + Math.random() * 10); rps = Math.round(80 + v * 3 + Math.random() * 20);
    const alert = v > 85;
    k.innerHTML = [[t('demos.metrics.cpu'), v.toFixed(0) + ' %'], [t('demos.metrics.lat'), lat + ' ms'], [t('demos.metrics.rps'), rps]]
      .map(([a, b]) => `<div class="kpi"><span>${a}</span><strong>${b}</strong></div>`).join('');
    st.classList.toggle('bad', alert);
    st.textContent = (alert ? t('demos.metrics.alert') : t('demos.metrics.ok')) + ' · ' + t('demos.metrics.sim');
    const W = cv.width, H = cv.height; ctx.clearRect(0, 0, W, H);
    const y = (p) => H - (p / 100) * (H - 16) - 8;
    ctx.strokeStyle = col('--bad'); ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(0, y(85)); ctx.lineTo(W, y(85)); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = alert ? col('--bad') : col('--ac2'); ctx.lineWidth = 2.5; ctx.beginPath();
    cpu.forEach((p, i) => { const x = (i / (N - 1)) * W; i ? ctx.lineTo(x, y(p)) : ctx.moveTo(x, y(p)); }); ctx.stroke();
  }
  tick(); let id = setInterval(tick, 1000);
  document.addEventListener('visibilitychange', () => { clearInterval(id); if (!document.hidden) id = setInterval(tick, 1000); });
}
