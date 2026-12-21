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
  theme.textContent = light ? '☾' : '☼';
}
setTheme(localStorage.getItem('db-theme') === 'light');
theme.onclick = () => {
  const light = !document.documentElement.classList.contains('light');
  setTheme(light);
  localStorage.setItem('db-theme', light ? 'light' : 'dark');
};

function showMenu(open) {
  notes.classList.toggle('open', open);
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
const texts = new Map(articles.map(article => [article.id, normalize(article.textContent)]));
search.oninput = () => {
  const term = normalize(search.value.trim());
  for (const link of links) link.hidden = !texts.get(link.hash.slice(1)).includes(term);
  for (const group of notes.querySelectorAll('details')) {
    group.hidden = !group.querySelector('a:not([hidden])');
    if (term) group.open = true;
  }
  notes.querySelector('p').hidden = links.some(link => !link.hidden);
  if (term) showMenu(true);
};
search.onfocus = () => showMenu(true);
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    search.focus();
    search.select();
  }
  if (event.key === 'Escape') {
    search.value = '';
    search.oninput();
    search.blur();
    showMenu(false);
  }
  if (event.target === search && event.key === 'Enter') {
    notes.querySelector('a:not([hidden])')?.click();
    search.blur();
  }
});

let current;
let headings = [];
function update() {
  const limit = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (limit > 0 ? scrollY / limit : 0) + ')';
  const active = articles.findLast(article => article.getBoundingClientRect().top <= 135) || articles[0];
  if (!active) return;
  if (current !== active) {
    current = active;
    for (const link of links) {
      link.classList.toggle('active', link.hash === '#' + active.id);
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
  const section = headings.findLastIndex(heading => heading.getBoundingClientRect().top <= 140);
  Array.from(outline.children).forEach((link, index) => link.classList.toggle('active', index === section));
}
window.addEventListener('scroll', update, {passive: true});
window.addEventListener('resize', update);
if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
update();
