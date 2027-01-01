import { projects, skills } from './data.js';
import { t, lang } from './i18n.js';

export function initTerminal({ openProject, toggleTheme, toggleLang, blip }) {
  const dlg = document.getElementById('terminal'), out = document.getElementById('term-out'), input = document.getElementById('term-input');
  const hist = []; let hi = 0;
  const print = (txt, cls = '') => { const d = document.createElement('div'); if (cls) d.className = cls; d.textContent = txt; out.append(d); out.scrollTop = out.scrollHeight; };
  const open = () => { if (!dlg.open) { dlg.showModal(); if (!out.childElementCount) print(t('term.welcome')); } input.focus(); };
  const cmds = {
    help: () => print(t('term.help')),
    about: () => print(lang() === 'fr'
      ? 'Safa Jelassi : élève ingénieure (ESPRIT, 4e année), licence en nutrition, 7 ans First Line Manager / Quality Analyst chez Teleperformance, stage cloud & supervision réseau chez STB Bank (2026).'
      : 'Safa Jelassi: software engineering student (ESPRIT, 4th year), nutrition degree, 7 years First Line Manager / Quality Analyst at Teleperformance, cloud & network monitoring intern at STB Bank (2026).'),
    projects: () => projects.forEach((p) => print(`  ${p.id.padEnd(28)} ${p.metric[lang()]}`)),
    skills: () => {
      const g = {}; skills.nodes.forEach(([n, k]) => (g[k] ??= []).push(n));
      Object.entries(g).forEach(([k, v]) => print(`  ${skills.groups[k][lang()].padEnd(20)} ${v.join(', ')}`));
    },
    contact: () => { print('  email    safa.jelassi@esprit.tn'); print('  linkedin https://www.linkedin.com/in/safa-jelassi-7b706622b/'); print('  github   https://github.com/Safa2025'); },
    open: (arg) => {
      const p = projects.find((x) => x.id === arg || x.id.startsWith(arg || '#') || x.name.toLowerCase().includes((arg || '#').toLowerCase()));
      if (!p) return print(t('term.noproject'), 'err');
      print(`${t('term.opening')} ${p.name}...`); dlg.close(); openProject(p.id);
    },
    theme: () => toggleTheme(), lang: () => toggleLang(),
    cv: () => { window.open('assets/Safa_Jelassi_CV.pdf', '_blank', 'noopener'); },
    clear: () => { out.textContent = ''; }, exit: () => dlg.close(),
    sudo: () => print('Permission denied: nice try.', 'err'),
  };
  document.getElementById('term-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const line = input.value.trim(); input.value = ''; if (!line) return;
    hist.push(line); hi = hist.length;
    print('$ ' + line, 'cmd'); blip(440);
    const [c, ...rest] = line.split(/\s+/);
    (cmds[c.toLowerCase()] || (() => print(`${t('term.unknown')} ${c}`, 'err')))(rest.join(' '));
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && hi > 0) { input.value = hist[--hi]; e.preventDefault(); }
    if (e.key === 'ArrowDown') { hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ''; }
    if (e.key === 'Tab') {
      e.preventDefault();
      const v = input.value; const m = v.startsWith('open ')
        ? projects.map((p) => 'open ' + p.id).filter((x) => x.startsWith(v)) : Object.keys(cmds).filter((x) => x.startsWith(v));
      if (m.length === 1) input.value = m[0];
    }
  });
  document.getElementById('term-btn').addEventListener('click', open);
  document.getElementById('term-open').addEventListener('click', open);
  document.getElementById('term-close').addEventListener('click', () => dlg.close());
  document.addEventListener('keydown', (e) => {
    if (e.key === '`' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
  });
}
