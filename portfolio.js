function openLinkedProject() {
  const anchor = window.location.hash.slice(1);
  if (!anchor) return;
  const project = document.getElementById(anchor);
  const disclosure = project?.matches('.project') && project.querySelector('details');
  if (disclosure) disclosure.open = true;
}

const languageLink = document.querySelector('.language');
const languagePage = languageLink.getAttribute('href');

function updateLanguageLink() {
  languageLink.setAttribute('href', languagePage + window.location.hash);
}

function syncLocation() {
  openLinkedProject();
  updateLanguageLink();
}

document.querySelectorAll('[data-open-project]').forEach((link) => {
  link.addEventListener('click', () => {
    const project = document.querySelector(link.hash);
    project.querySelector('details').open = true;
  });
});

window.addEventListener('hashchange', syncLocation);
syncLocation();
