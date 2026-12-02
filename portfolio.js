document.querySelectorAll('[data-switcher]').forEach((switcher) => {
  const controls = switcher.querySelector('fieldset');
  const panels = switcher.querySelectorAll('[data-panel]');

  function selectPanel() {
    const selected = controls.querySelector('input:checked').value;
    panels.forEach((panel) => { panel.hidden = panel.dataset.panel !== selected; });
  }

  controls.addEventListener('change', selectPanel);
  selectPanel();
  controls.hidden = false;
  switcher.dataset.enhanced = '';
});

const projects = [...document.querySelectorAll('.project')];
const filters = document.querySelector('.filter-bar');
const filterButtons = [...filters.querySelectorAll('[data-filter]')];
const count = document.getElementById('project-count');
const language = document.querySelector('.language');
const languagePage = language.getAttribute('href');
const progress = document.querySelector('.reading-progress');

function updateProgress() {
  const remaining = document.documentElement.scrollHeight - window.innerHeight;
  const fraction = remaining > 0 ? Math.min(1, window.scrollY / remaining) : 0;
  progress.style.setProperty('--reading-progress', fraction);
}

function filterProjects(category) {
  filterButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  });
  projects.forEach((project) => {
    project.hidden = category !== 'all' && project.dataset.category !== category;
  });
  count.textContent = count.dataset.format.replace('{count}', projects.filter((project) => !project.hidden).length);
  requestAnimationFrame(updateProgress);
}

function syncLocation() {
  language.setAttribute('href', languagePage + window.location.hash);
  const project = document.getElementById(window.location.hash.slice(1));
  if (project?.matches('.project')) {
    const wasHidden = project.hidden;
    if (wasHidden) filterProjects('all');
    project.querySelector('details').open = true;
    if (wasHidden) project.scrollIntoView();
  }
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => filterProjects(button.dataset.filter));
});
filters.hidden = false;
filterProjects('all');
syncLocation();
window.addEventListener('hashchange', syncLocation);
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
document.addEventListener('toggle', () => requestAnimationFrame(updateProgress), true);
