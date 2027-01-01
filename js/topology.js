import { t } from './i18n.js';
// Draggable routers; click a link to cut it. Shortest path PC-A -> PC-B by Dijkstra on link cost.
const init = { 'PC-A': [40, 150, 1], R1: [150, 70], R2: [150, 230], R3: [290, 60], R4: [290, 240], R5: [390, 150], 'PC-B': [480, 150, 1] };
const L0 = [['PC-A', 'R1', 1], ['PC-A', 'R2', 1], ['R1', 'R2', 1], ['R1', 'R3', 1], ['R2', 'R4', 3], ['R3', 'R4', 1], ['R3', 'R5', 2], ['R4', 'R5', 1], ['R5', 'PC-B', 1]];
export function initTopology() {
  const svg = document.getElementById('topo'), st = document.getElementById('topo-status'), NS = 'http://www.w3.org/2000/svg';
  let pos = structuredClone(init), down = new Set();
  const key = (l) => l[0] + '-' + l[1];
  function path() {
    const dist = {}, prev = {}, Q = new Set(Object.keys(pos)); Q.forEach((n) => (dist[n] = Infinity)); dist['PC-A'] = 0;
    while (Q.size) {
      let u = null; Q.forEach((n) => { if (u === null || dist[n] < dist[u]) u = n; }); Q.delete(u); if (dist[u] === Infinity) break;
      for (const l of L0) { if (down.has(key(l))) continue; const v = l[0] === u ? l[1] : l[1] === u ? l[0] : null;
        if (v && Q.has(v) && dist[u] + l[2] < dist[v]) { dist[v] = dist[u] + l[2]; prev[v] = u; } }
    }
    if (dist['PC-B'] === Infinity) return null;
    const p = ['PC-B']; while (p[0] !== 'PC-A') p.unshift(prev[p[0]]); return { p, cost: dist['PC-B'] };
  }
  function draw() {
    const r = path(), onPath = new Set(); if (r) for (let i = 1; i < r.p.length; i++) onPath.add([r.p[i - 1], r.p[i]].sort().join());
    svg.innerHTML = '';
    for (const l of L0) {
      const [a, b] = [pos[l[0]], pos[l[1]]], k = key(l);
      const cls = down.has(k) ? 'down' : onPath.has([l[0], l[1]].sort().join()) ? 'path' : '';
      svg.insertAdjacentHTML('beforeend', `<line class="link ${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/><text x="${(a[0] + b[0]) / 2}" y="${(a[1] + b[1]) / 2 - 6}" style="font-size:12px;opacity:.75">${l[2]}</text><line class="hit" data-k="${k}" tabindex="0" role="button" aria-label="Link ${l[0]} - ${l[1]}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
    }
    for (const [n, [x, y, host]] of Object.entries(pos))
      svg.insertAdjacentHTML('beforeend', `<g class="node ${host ? 'host' : ''}" data-n="${n}"><circle cx="${x}" cy="${y}" r="${host ? 18 : 22}"/><text x="${x}" y="${y + 4}">${n}</text></g>`);
    st.classList.toggle('bad', !r);
    st.textContent = r ? `${t('demos.topo.path')}: ${r.p.join(' → ')} (cost ${r.cost})` : t('demos.topo.none');
  }
  const toggle = (k) => { down.has(k) ? down.delete(k) : down.add(k); draw(); };
  svg.addEventListener('click', (e) => { const h = e.target.closest('.hit'); if (h) toggle(h.dataset.k); });
  svg.addEventListener('keydown', (e) => { const h = e.target.closest('.hit'); if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(h.dataset.k); svg.querySelector(`[data-k="${h.dataset.k}"]`)?.focus(); } });
  let drag = null;
  const pt = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  svg.addEventListener('pointerdown', (e) => { const g = e.target.closest('.node'); if (g) { drag = g.dataset.n; svg.setPointerCapture(e.pointerId); } });
  svg.addEventListener('pointermove', (e) => { if (!drag) return; const p = pt(e); pos[drag][0] = Math.max(20, Math.min(500, p.x)); pos[drag][1] = Math.max(20, Math.min(280, p.y)); draw(); });
  svg.addEventListener('pointerup', () => (drag = null));
  document.getElementById('topo-reset').addEventListener('click', () => { down.clear(); pos = structuredClone(init); draw(); });
  document.addEventListener('langchange', draw);
  draw();
}
