const notes = document.querySelector('#notes');
const menu = document.querySelector('#menu');
const outline = document.querySelector('#outline');
const search = document.querySelector('input');
const theme = document.querySelector('#theme');
const articles = [...document.querySelectorAll('main article')];
const links = [...notes.querySelectorAll('a')];
const paths = new Map(articles.map(article => [new URL(article.dataset.path, location.href).pathname, article]));
const progress = document.querySelector('#progress');

function setTheme(light) {
  document.documentElement.classList.toggle('light', light);
  theme.setAttribute('aria-label', light ? 'Usar tema escuro' : 'Usar tema claro');
}
setTheme(localStorage.getItem('db-theme') === 'light');
theme.onclick = () => {
  const light = !document.documentElement.classList.contains('light');
  setTheme(light);
  localStorage.setItem('db-theme', light ? 'light' : 'dark');
};

function showMenu(open) {
  notes.classList.toggle('open', open);
  document.querySelector('#shade').hidden = !open;
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'Fechar notas' : 'Abrir notas');
}
menu.onclick = () => showMenu(!notes.classList.contains('open'));
notes.addEventListener('click', event => {
  if (event.target.closest('a')) showMenu(false);
});
document.querySelector('main').onclick = () => showMenu(false);

for (const article of articles) {
  for (const element of article.querySelectorAll('[id]')) {
    element.id = article.id + '--' + element.id;
  }
  for (const link of article.querySelectorAll('a[href]')) {
    const literal = link.getAttribute('href');
    const target = literal.startsWith('#') ? article : paths.get(link.pathname);
    if (target && link.origin === location.origin) {
      link.href = '#' + target.id + (link.hash ? '--' + link.hash.slice(1) : '');
    }
  }
}

function normalize(text) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}
const dialog = document.querySelector('dialog');
const results = document.querySelector('#results');
const sections = [];
for (const article of articles) {
  let section;
  for (const node of article.children) {
    if (node.matches('h1,h2[id],h3[id]')) {
      section = {id: node.id || article.id, title: node.textContent, text: ''};
      sections.push(section);
    }
    if (section) section.text += ' ' + node.textContent;
  }
}
function renderResults() {
  const term = normalize(search.value.trim());
  results.replaceChildren();
  for (const section of sections) {
    const position = normalize(section.text).indexOf(term);
    if (position < 0) continue;
    const link = document.createElement('a');
    link.href = '#' + section.id;
    link.textContent = section.title;
    if (term && !normalize(section.title).includes(term)) {
      const excerpt = document.createElement('small');
      excerpt.textContent = section.text.slice(Math.max(0, position - 42), position + 85);
      link.append(excerpt);
    }
    results.append(link);
  }
  if (!results.childElementCount) results.textContent = 'Nenhum resultado';
}
function openSearch() {
  showMenu(false);
  renderResults();
  dialog.showModal();
  search.select();
}
document.querySelector('#find').onclick = openSearch;
document.querySelector('#close').onclick = () => dialog.close();
document.querySelector('#shade').onclick = () => showMenu(false);
results.onclick = event => {
  if (event.target.closest('a')) dialog.close();
};
search.oninput = renderResults;
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openSearch();
  }
  if (event.key === 'Escape') showMenu(false);
  if (event.target === search && event.key === 'Enter') results.querySelector('a')?.click();
});

let current;
let headings = [];
function update() {
  if (document.querySelector("main").hidden) return;
  const limit = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (limit > 0 ? scrollY / limit : 0) + ')';
  const active = articles.findLast(article => article.getBoundingClientRect().top <= 135) || articles[0];
  if (!active) return;
  if (current !== active) {
    current = active;
    for (const link of links) {
      const selected = link.hash === '#' + active.id;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    headings = [...active.querySelectorAll('h2[id],h3[id]')];
    outline.replaceChildren(...headings.map(heading => {
      const link = document.createElement('a');
      link.textContent = heading.textContent;
      link.href = '#' + heading.id;
      link.className = heading.localName;
      return link;
    }));
    outline.parentElement.hidden = !headings.length;
  }
  const section = Math.max(0, headings.findLastIndex(heading => heading.getBoundingClientRect().top <= 140));
  Array.from(outline.children).forEach((link, index) => link.classList.toggle('active', index === section));
}
window.addEventListener('scroll', update, {passive: true});
window.addEventListener('resize', update);
if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
update();
