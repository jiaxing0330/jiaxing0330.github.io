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
const filterButtons = [...document.querySelectorAll('.filter-bar [data-filter]')];
const viewButtons = [...document.querySelectorAll('.filter-bar [data-view]')];
const projectTimeline = document.querySelector('.project-timeline');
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
    const details = project.querySelector('details');
    if (details) details.open = true;
    if (wasHidden) project.scrollIntoView();
  }
}

function selectView(view) {
  projectTimeline.dataset.view = view;
  viewButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.view === view));
  });
  requestAnimationFrame(updateProgress);
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => filterProjects(button.dataset.filter));
});
viewButtons.forEach((button) => {
  button.addEventListener('click', () => selectView(button.dataset.view));
});
if (filters) {
  filters.hidden = false;
  filterProjects('all');
  selectView('gallery');
}
syncLocation();
updateProgress();
window.addEventListener('hashchange', syncLocation);
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
document.addEventListener('toggle', () => requestAnimationFrame(updateProgress), true);

const figureDialog = document.querySelector('.figure-dialog');
if (typeof figureDialog?.showModal === 'function') {
  const imagePane = figureDialog.querySelector('.figure-dialog-image');
  const caption = figureDialog.querySelector('.dialog-caption');
  const source = figureDialog.querySelector('.figure-source');
  let opener;

  document.querySelectorAll('.project-preview').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      const preview = link.querySelector('img');
      const image = new Image();
      image.src = link.href;
      image.alt = preview.alt;
      image.width = preview.width;
      image.height = preview.height;
      imagePane.replaceChildren(image);
      source.href = link.href;
      caption.textContent = link.dataset.caption;
      figureDialog.showModal();
    });
  });

  figureDialog.addEventListener('click', (event) => {
    if (event.target === figureDialog) figureDialog.close();
  });
  figureDialog.addEventListener('close', () => {
    imagePane.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
}
