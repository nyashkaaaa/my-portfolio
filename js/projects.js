// ProjectList (FR-08, AC-08, AC-09). Renders content/projects.json into <ul data-projects>
// as accordions: the title, course and technologies are always visible, the description,
// my part and the GitHub link drop down. Filter buttons [data-filter] show one kind of project.
// A repository link is shown only when "repoUrl" is an https address AND "public" is true.

import { ContentStore, localize, showNote } from './content.js';
import { apply, t } from './i18n.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function keyed(tag, key, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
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
  item.dataset.kinds = (project.kinds || []).join(' ');

  const details = el('details', 'acc');
  const summary = el('summary');

  const course = localize(project.course);
  if (course) summary.append(el('p', 'acc__kicker', course));
  summary.append(el('h3', 'acc__title', localize(project.title)));

  if (Array.isArray(project.stack) && project.stack.length) {
    const tags = el('ul', 'tags acc__summary-tags');
    project.stack.forEach((name) => tags.append(el('li', '', name)));
    summary.append(tags);
  }

  const body = el('div', 'acc__body');
  body.append(el('p', '', localize(project.description)));

  const meta = el('dl', 'meta-list');
  const team = localize(project.team);
  if (team) meta.append(keyed('dt', 'projects.team'), el('dd', '', team));
  const role = localize(project.role);
  if (role) meta.append(keyed('dt', 'projects.role'), el('dd', '', role));
  if (meta.children.length) body.append(meta);

  if (project.public === true && project.repoUrl && isSafeLink(project.repoUrl)) {
    const link = keyed('a', 'projects.repo', 'btn btn--choc');
    link.href = project.repoUrl;
    link.target = '_blank';
    link.rel = 'noopener';
    const label = t('projects.repoLabel', { title: localize(project.title) });
    if (label) link.setAttribute('aria-label', label);
    body.append(link);
  } else {
    body.append(keyed('p', 'projects.noRepo', 'note'));
  }

  details.append(summary, body);
  item.append(details);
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

    let filter = 'all';
    const status = document.querySelector('[data-filter-status]');

    const applyFilter = () => {
      let shown = 0;
      list.querySelectorAll('.project').forEach((item) => {
        const visible = filter === 'all' || item.dataset.kinds.split(' ').includes(filter);
        item.hidden = !visible;
        if (visible) shown += 1;
      });
      if (status) status.textContent = t('projects.filterStatus', { n: shown }) || '';
    };

    const render = () => {
      const open = new Set(
        Array.from(list.querySelectorAll('details[open]')).map((d) => d.closest('.project').dataset.id),
      );
      list.replaceChildren(
        ...projects.map((project) => {
          const item = renderProject(project);
          item.dataset.id = project.id;
          if (open.has(project.id)) item.querySelector('details').open = true;
          return item;
        }),
      );
      apply(list);
      applyFilter();
    };

    document.querySelectorAll('[data-filter]').forEach((button) => {
      button.addEventListener('click', () => {
        filter = button.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach((other) => {
          other.setAttribute('aria-pressed', String(other === button));
        });
        applyFilter();
      });
    });

    render();
    document.addEventListener('langchange', render);
  },
};
