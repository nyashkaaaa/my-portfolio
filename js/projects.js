// ProjectList (FR-08, AC-08, AC-09). Renders content/projects.json into <ol data-projects>.
// A repository link is shown only when "repoUrl" is set AND "public" is true.

import { ContentStore, localize, showNote } from './content.js';
import { apply, t } from './i18n.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function keyed(tag, key) {
  const node = document.createElement(tag);
  node.dataset.i18n = key;
  return node;
}

function isSafeLink(url) {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

function renderProject(project) {
  const item = el('li', 'project');

  const main = el('div', 'project__main');
  const type = localize(project.type);
  if (type) main.append(el('p', 'project__type', type));
  main.append(el('h3', '', localize(project.title)));
  main.append(el('p', '', localize(project.description)));

  const meta = el('dl', 'project__meta');

  const role = localize(project.role);
  if (role) {
    meta.append(keyed('dt', 'projects.role'), el('dd', '', role));
  }

  if (Array.isArray(project.stack) && project.stack.length) {
    const tags = el('ul', 'tags');
    project.stack.forEach((name) => tags.append(el('li', '', name)));
    const dd = el('dd');
    dd.append(tags);
    meta.append(keyed('dt', 'projects.stack'), dd);
  }

  if (project.public === true && project.repoUrl && isSafeLink(project.repoUrl)) {
    const link = keyed('a', 'projects.repo');
    link.className = 'link-strong';
    link.href = project.repoUrl;
    link.target = '_blank';
    link.rel = 'noopener';
    const label = t('projects.repoLabel', { title: localize(project.title) });
    if (label) link.setAttribute('aria-label', label);
    const dd = el('dd');
    dd.append(link);
    meta.append(keyed('dt', 'projects.link'), dd);
  }

  item.append(main, meta);
  return item;
}

export const ProjectList = {
  async init() {
    const list = document.querySelector('[data-projects]');
    if (!list) return;
    let projects;
    try {
      projects = await ContentStore.load('projects');
    } catch {
      showNote(list, 'content.loadError');
      return;
    }
    const render = () => {
      list.replaceChildren(...projects.map(renderProject));
      apply(list);
    };
    render();
    document.addEventListener('langchange', render);
  },
};
