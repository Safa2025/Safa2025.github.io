import { projects, filters, skills } from './data.js';
import { applyLang, detectLang, lang, t } from './i18n.js';
import { initTerminal } from './terminal.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- sound (off by default) ----------
let soundOn = localStorage.getItem('sound') === 'on';
let actx;
export function blip(freq = 660) {
  if (!soundOn) return;
  actx ??= new AudioContext();
  const o = actx.createOscillator(), g = actx.createGain();
  o.frequency.value = freq; g.gain.value = 0.04;
  g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.12);
  o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + 0.12);
}
const soundBtn = $('#sound-btn');
const syncSound = () => soundBtn.setAttribute('aria-pressed', String(soundOn));
soundBtn.addEventListener('click', () => { soundOn = !soundOn; localStorage.setItem('sound', soundOn ? 'on' : 'off'); syncSound(); blip(880); });
syncSound();

// ---------- theme ----------
export function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
  document.dispatchEvent(new Event('themechange'));
  blip(520);
}
$('#theme-btn').addEventListener('click', toggleTheme);

// ---------- language ----------
export function toggleLang() { setLang(lang() === 'en' ? 'fr' : 'en'); }
function setLang(code) { applyLang(code); document.querySelectorAll('a[href*="Safa_Jelassi_CV"]').forEach((a) => (a.href = code === 'fr' ? 'assets/Safa_Jelassi_CV_FR.pdf' : 'assets/Safa_Jelassi_CV.pdf')); $('#lang-code').textContent = code === 'en' ? 'FR' : 'EN'; }
$('#lang-btn').addEventListener('click', () => { toggleLang(); blip(600); });

// ---------- projects ----------
let active = 'all';
function renderFilters() {
  $('#filters').innerHTML = filters.map(([k, l]) =>
    `<button type="button" class="chip" data-f="${k}" aria-pressed="${k === active}">${esc(l[lang()])}</button>`).join('');
}
function renderProjects() {
  const list = projects.filter((p) => active === 'all' || p.cat.includes(active));
  $('#project-list').innerHTML = list.length ? list.map((p, i) => `
    <li class="card project" style="animation-delay:${reduced ? 0 : i * 40}ms">
      <div class="demo-head"><span class="metric">${esc(p.metric[lang()])}</span><span class="year">${p.year}</span></div>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p[lang()])}</p>
      <ul class="tags">${p.tags.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="project-actions">
        <button type="button" class="btn small primary" data-open="${p.id}">${t('projects.details')}</button>
        ${p.repo ? `<a class="btn small" href="${p.repo}" target="_blank" rel="noopener">${t('projects.code')}</a>` : ''}
        ${p.demo ? `<a class="btn small" href="${p.demo}" target="_blank" rel="noopener">${t('projects.demo')}</a>` : ''}
      </div>
    </li>`).join('') : `<li>${t('projects.none')}</li>`;
}
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-f]'); if (!b) return;
  active = b.dataset.f; renderFilters(); renderProjects(); blip(700);
});
const modal = $('#project-modal');
export function openProject(id) {
  const p = projects.find((x) => x.id === id); if (!p) return false;
  const L = lang();
  $('#modal-body').innerHTML = `
    <button type="button" class="icon-btn modal-close" aria-label="${t('projects.close')}">✕</button>
    <p class="metric">${esc(p.metric[L])}</p>
    <h2 id="modal-title">${esc(p.name)}</h2>
    <p>${esc(p[L])}</p>
    ${p.image ? `<img src="${p.image}" alt="${esc(p.name)} screenshot" loading="lazy" onerror="this.remove()" width="1280" height="800">` : ''}
    <h3>${t('projects.results')}</h3>
    <ul>${p.points[L].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <ul class="tags">${p.tags.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="project-actions" style="margin-top:16px">
      ${p.repo ? `<a class="btn small primary" href="${p.repo}" target="_blank" rel="noopener">${t('projects.code')}</a>` : ''}
      ${p.demo ? `<a class="btn small" href="${p.demo}" target="_blank" rel="noopener">${t('projects.demo')}</a>` : ''}
    </p>`;
  modal.showModal(); blip(760);
  return true;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-open]'); if (b) openProject(b.dataset.open);
  if (e.target.closest('.modal-close') || e.target === modal) modal.close();
});

// ---------- skills graph ----------
const colors = { network: '#2dd4bf', devops: '#60a5fa', backend: '#8d9bff', data: '#f472b6', web: '#fbbf24', human: '#34d399' };
function renderSkills() {
  const svg = $('#skills-graph'), W = 900, H = 520;
  const gk = Object.keys(skills.groups);
  const pos = {};
  gk.forEach((g, gi) => {
    const items = skills.nodes.filter((n) => n[1] === g);
    const cx = W / 2 + Math.cos((gi / gk.length) * Math.PI * 2 - Math.PI / 2) * 290;
    const cy = H / 2 + Math.sin((gi / gk.length) * Math.PI * 2 - Math.PI / 2) * 175;
    items.forEach((n, i) => {
      const a = (i / items.length) * Math.PI * 2;
      pos[n[0]] = [cx + Math.cos(a) * 84, cy + Math.sin(a) * 56, g, Math.sin(a) > 0.01];
    });
  });
  const lines = skills.links.map(([a, b]) => `<line data-a="${esc(a)}" data-b="${esc(b)}" x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}"/>`).join('');
  const nodes = Object.entries(pos).map(([n, [x, y, g, below]]) =>
    `<g class="sk" tabindex="0" role="button" aria-label="${esc(n)}" data-n="${esc(n)}"><circle cx="${x}" cy="${y}" r="9" fill="${colors[g]}"/><text x="${x}" y="${below ? y + 24 : y - 14}" text-anchor="middle">${esc(n)}</text></g>`).join('');
  svg.innerHTML = lines + nodes;
  $('#skills-legend').innerHTML = gk.map((g) => `<li><i style="background:${colors[g]}"></i>${esc(skills.groups[g][lang()])}</li>`).join('');
  const focus = (n) => {
    svg.classList.toggle('focus', !!n);
    const on = new Set([n]);
    svg.querySelectorAll('line').forEach((l) => {
      const hit = n && (l.dataset.a === n || l.dataset.b === n);
      l.classList.toggle('on', !!hit); if (hit) { on.add(l.dataset.a); on.add(l.dataset.b); }
    });
    svg.querySelectorAll('.sk').forEach((g) => g.classList.toggle('on', on.has(g.dataset.n)));
  };
  svg.querySelectorAll('.sk').forEach((g) => {
    g.addEventListener('mouseenter', () => focus(g.dataset.n)); g.addEventListener('focus', () => focus(g.dataset.n));
    g.addEventListener('mouseleave', () => focus(null)); g.addEventListener('blur', () => focus(null));
  });
}

// ---------- reveal ----------
const io = 'IntersectionObserver' in window && !reduced
  ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 })
  : null;
document.querySelectorAll('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

// ---------- contact (Web3Forms if key set, else mailto) ----------
const WEB3FORMS_KEY = ''; // public access key, set after creating a free Web3Forms account
$('#contact-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, st = $('#form-status');
  if (!f.reportValidity()) return;
  const d = Object.fromEntries(new FormData(f));
  if (d.botcheck) return;
  if (!WEB3FORMS_KEY) {
    st.textContent = t('contact.mail');
    location.href = `mailto:safa.jelassi@esprit.tn?subject=${encodeURIComponent('Portfolio - ' + d.name)}&body=${encodeURIComponent(d.message + '\n\n' + d.name + ' <' + d.email + '>')}`;
    return;
  }
  st.textContent = t('contact.sending');
  try {
    const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: 'Portfolio contact', ...d }) });
    st.textContent = r.ok ? t('contact.ok') : t('contact.err'); if (r.ok) f.reset();
  } catch { st.textContent = t('contact.err'); }
});

// ---------- boot ----------
document.addEventListener('langchange', () => { renderFilters(); renderProjects(); renderSkills(); });
const q = new URLSearchParams(location.search).get('lang');
setLang(q === 'fr' || q === 'en' ? q : detectLang());
initTerminal({ openProject, toggleTheme, toggleLang, blip });

// Heavy visuals load lazily and only when useful
const lite = reduced || navigator.connection?.saveData || (navigator.deviceMemory && navigator.deviceMemory < 2);
if (!lite) {
  const start = () => import('./hero.js').then((m) => m.initHero($('#hero-canvas')));
  'requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 600);
}
const demoIO = new IntersectionObserver((es) => {
  if (!es.some((e) => e.isIntersecting)) return;
  demoIO.disconnect();
  import('./topology.js').then((m) => m.initTopology());
  import('./metrics.js').then((m) => m.initMetrics());
}, { rootMargin: '300px' });
demoIO.observe($('#demos'));
