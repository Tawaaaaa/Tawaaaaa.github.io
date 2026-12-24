/* Draws the projects, the skills table and the case studies from js/projects.js. */

const byId = id => document.getElementById(id);
const esc = text => String(text ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const TILE_COLOURS = ['blue', 'pale', 'light', 'dark'];
const live = PROJECTS.filter(p => !p.draft);

/* Homepage tiles */

function linkList(project) {
  const links = (project.links || []).map(([text, url]) => `<a href="${esc(url)}">${esc(text)}</a>`);
  if (project.caseStudy) links.unshift(`<a href="#${esc(project.id)}">Read the case study</a>`);
  return links.length ? `<p class="links">${links.join('')}</p>` : '';
}

function tile(project, i) {
  const rows = [
    ['Problem', project.problem],
    ['Tools', (project.tools || []).join(', ')],
    ['Outcome', project.outcome],
    ['The plan', project.plan],
    ['Hardest part', project.hardest],
    ['What I learned', project.learned]
  ].filter(row => row[1]);
  const colour = TILE_COLOURS[i % TILE_COLOURS.length];
  const images = (project.images || []).slice(0, 3);
  return `
    <article class="project ${colour}">
      <div class="project-text">
        <h3>${esc(project.title)}${project.status ? ` <span class="status">${esc(project.status)}</span>` : ''}</h3>
        <dl>${rows.map(([name, text]) => `<div${/^(Hard|What)/.test(name) ? ' class="screen-only"' : ''}><dt>${name}</dt><dd>${esc(text)}</dd></div>`).join('')}</dl>
        ${linkList(project)}
      </div>
      ${drawing(project.art)}
    </article>
    ${images.length ? `<div class="shots ${colour === 'pale' ? 'blue' : 'pale'}">${images.map(([src, alt]) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`).join('')}</div>` : ''}`;
}

byId('projects').innerHTML = live.map(tile).join('') + EARLIER.map(e =>
  `<div class="earlier dark"><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></div>`).join('');
byId('project-count').textContent = live.length;

/* Skills table: one column for each place a skill was used */

const columns = [
  ...live.map(p => ({ column: p.title, skills: p.skills || [] })),
  ...EARLIER,
  ...OTHER_SKILLS
].filter(c => c.skills.length);
const used = [...new Set(columns.flatMap(c => c.skills))];
const skills = [...SKILL_ORDER.filter(s => used.includes(s)), ...used.filter(s => !SKILL_ORDER.includes(s))];
const mark = '<svg viewBox="0 0 20 20" role="img" aria-label="Used"><path fill="currentColor" d="M0 0h20v20H0z"/></svg>';

byId('matrix').innerHTML = `
  <div class="scroll" tabindex="0" role="region" aria-label="Skills by project">
    <table>
      <thead><tr><th scope="col">Skill</th>${columns.map(c => `<th scope="col">${esc(c.column)}</th>`).join('')}</tr></thead>
      <tbody>${skills.map(s => `<tr><th scope="row">${esc(s)}</th>${columns.map(c => `<td>${c.skills.includes(s) ? mark : ''}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
  </div>
  <dl class="skill-list">${skills.map(s => `<div><dt>${esc(s)}</dt><dd>${esc(columns.filter(c => c.skills.includes(s)).map(c => c.column).join(', '))}</dd></div>`).join('')}</dl>`;

/* Case studies */

const STEP_LOOKS = [
  ['light', 'circle', '#0f62fe'], ['pale', 'bars', '#161616'], ['sky', 'topRight', '#161616'],
  ['blue', 'rows', '#ffffff'], ['dark', 'peak', '#78a9ff']
];

function caseStudy(project) {
  const c = project.caseStudy;
  const passage = (title, text) => text ? `<div><h2>${title}</h2><p>${esc(text)}</p></div>` : '';
  const pair = (...parts) => parts.some(Boolean) ? `<section class="white pad passages">${parts.join('')}</section>` : '';
  const links = (project.links || []).map(([text, url]) => `<a href="${esc(url)}">${esc(text)}</a>`).join('');
  const pic = c.picture;
  return `
    <header class="case-head blue">
      <div class="case-title">
        <h1 tabindex="-1">${esc(project.title)}</h1>
        <p>${esc(c.summary || project.outcome || project.plan)}</p>
        ${links ? `<p class="links">${links}</p>` : ''}
      </div>
      ${drawing(project.art)}
      ${c.facts ? `<dl class="case-facts">${c.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
    </header>
    ${pair(passage('The problem', c.problem), passage('The approach', c.approach))}
    ${c.steps ? `<section><h2 class="pad">${esc(c.stepsTitle || 'How it works')}</h2>
      <ol class="steps">${c.steps.map(([title, text], i) => {
        const [colour, shape, fill] = STEP_LOOKS[i % STEP_LOOKS.length];
        return `<li class="${colour}">${icon(shape, fill)}<div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></li>`;
      }).join('')}</ol></section>` : ''}
    ${c.details ? `<section class="light pad details"><h2>${esc(c.detailsTitle || 'Decisions')}</h2>
      ${c.details.map(([title, text]) => `<div><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`).join('')}</section>` : ''}
    ${pic ? `<section class="dark pad picture"><h2>${esc(pic.title)}</h2>${pic.text ? `<p>${esc(pic.text)}</p>` : ''}
      <figure><div class="scroll" tabindex="0" role="region" aria-label="${esc(pic.title)}"><img src="${esc(pic.src)}" alt="${esc(pic.alt)}"></div>
      ${pic.caption ? `<figcaption>${esc(pic.caption)}</figcaption>` : ''}</figure></section>` : ''}
    ${c.bands ? `<section class="bands" aria-label="Ratings">${c.bands.map(([value, name], i) =>
      `<div class="${TILE_COLOURS[i % 4]}"><b>${esc(value)}</b><span>${esc(name)}</span></div>`).join('')}</section>` : ''}
    ${pair(passage('What I learned', c.learned), passage('What comes next', c.next))}
    <a class="back pale pad" href="#work"><span>Back to all projects</span><b>Selected work</b></a>`;
}

/* The address decides what is open: #flight-sniper is a case study, #cv is a section. */

function openPage(first) {
  const hash = location.hash.slice(1);
  const project = live.find(p => p.id === hash && p.caseStudy);
  const wasCase = !byId('case').hidden;
  if (hash === 'contact' || hash === 'main') {
    if (first) byId(hash).scrollIntoView({ behavior: 'instant' });
    return;
  }
  byId('home').hidden = !!project;
  byId('case').hidden = !project;
  if (project) {
    byId('case').innerHTML = caseStudy(project);
    document.title = `${project.title}, Ayush Bantawa`;
    scrollTo({ top: 0, behavior: 'instant' });
    byId('case').querySelector('h1').focus({ preventScroll: true });
  } else {
    byId('case').innerHTML = '';
    document.title = 'Ayush Bantawa';
    if (wasCase || first) byId(hash || 'top')?.scrollIntoView({ behavior: 'instant' });
  }
}
addEventListener('hashchange', () => openPage(false));

/* The blocks beside the name */

const HERO = [
  '. . . . topRight:grey rows:blue',
  '. . . bottomLeft:blue square:sky topRight:light',
  '. topRight:blue square:grey circle:sky rows:light square:blue',
  'square:blue rows:sky topRight:light square:blue bottomLeft:sky rows:blue'
];
byId('blocks').innerHTML = HERO.join(' ').split(' ').map(cell => {
  const [shape, colour] = cell.split(':');
  return colour ? `<i class="${shape} c-${colour}"></i>` : '<i></i>';
}).join('');

const turns = new Map();
byId('shuffle').addEventListener('click', () => {
  for (const block of byId('blocks').children) {
    turns.set(block, (turns.get(block) || 0) + 90 * Math.floor(Math.random() * 4));
    block.style.transform = `rotate(${turns.get(block)}deg)`;
  }
});

byId('about-art').innerHTML = drawing('tower');
byId('print').addEventListener('click', () => window.print());
openPage(true);
