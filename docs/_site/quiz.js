const practice = document.querySelector('#practice');
const reading = document.querySelector('#reading');
const category = document.querySelector('#quizzes');
const levels = [
  ...Array(2).fill('Fácil'),
  ...Array(4).fill('Média'),
  ...Array(4).fill('Difícil'),
  ...Array(2).fill('Desafio integrado')
];
const prefix = 'estudos-database:quiz:v1:';
const memory = new Map();
let quiz;
let attempt;
let storageFailed = false;

function save() {
  const key = prefix + attempt.id;
  memory.set(key, attempt);
  try {
    localStorage.setItem(key, JSON.stringify(attempt));
  } catch {
    storageFailed = true;
    warnStorage();
  }
}

function warnStorage() {
  if (storageFailed && !practice.querySelector('.warning')) {
    const warning = document.createElement('p');
    warning.className = 'warning';
    warning.textContent = 'Armazenamento indisponível. O progresso desta aba pode se perder ao fechar.';
    practice.prepend(warning);
  }
}

function isCorrect(option, answer) {
  return option.trim().replace(/\.$/, '') === answer.trim().replace(/\.$/, '');
}

function repairGrades(row, topic) {
  let changed = false;
  for (const response of row.answers) {
    if (!response?.options?.length || response.skipped || !response.text) continue;
    const question = topic.questions.find(item => item.prompt === response.prompt);
    if (!question || !isCorrect(response.reference, question.answer)) continue;
    const grade = Number(isCorrect(response.text, question.answer));
    if (response.grade !== grade || response.reference !== question.answer) {
      response.grade = grade;
      response.reference = question.answer;
      changed = true;
    }
  }
  return changed;
}

function records() {
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(prefix) || memory.has(key)) continue;
      try {
        const row = JSON.parse(localStorage.getItem(key));
        const topic = quizzes.find(item => item.id === row.topic);
        if (topic && Array.isArray(row.answers) && row.step >= 0 && row.step < topic.questions.length) {
          memory.set(key, row);
          if (repairGrades(row, topic)) {
            try {
              localStorage.setItem(key, JSON.stringify(row));
            } catch {
              storageFailed = true;
            }
          }
        }
      } catch { continue; }
    }
  } catch { storageFailed = true; }
  return [...memory.values()].sort((a,b) => b.updated - a.updated);
}

function navigationLink(hash, label) {
  const link = document.createElement('a');
  link.href = hash;
  link.textContent = label;
  category.append(link);
}
navigationLink('#historico', 'Meu histórico');
for (const topic of quizzes) navigationLink('#quiz-' + topic.id, topic.title);

function markCompleted() {
  const completed = new Set(records().filter(row => row.finished).map(row => row.topic));
  for (const link of category.querySelectorAll('a[href^="#quiz-"]')) {
    const done = completed.has(link.hash.slice(6));
    link.classList.toggle('completed', done);
    link.setAttribute('aria-label', link.textContent + (done ? ', concluído' : ''));
    link.title = done ? 'Concluído' : '';
  }
}

function deleteControl(row, title, date) {
  const controls = document.createElement('div');
  controls.className = 'deleteControl';
  const remove = document.createElement('button');
  remove.textContent = 'Excluir tentativa';
  remove.setAttribute('aria-label', 'Excluir tentativa de ' + title + ' de ' + date);
  remove.onclick = () => {
    const cancel = document.createElement('button');
    cancel.textContent = 'Cancelar';
    cancel.onclick = () => {
      controls.replaceChildren(remove);
      remove.focus();
    };
    const confirm = document.createElement('button');
    confirm.textContent = 'Sim, excluir';
    confirm.onclick = () => {
      const key = prefix + row.id;
      try {
        localStorage.removeItem(key);
      } catch {
        controls.replaceChildren('Não foi possível excluir a tentativa.', cancel);
        return;
      }
      memory.delete(key);
      if (attempt?.id === row.id) attempt = null;
      showHistory();
      markCompleted();
      const notice = document.createElement('p');
      notice.setAttribute('role', 'status');
      notice.textContent = 'Tentativa excluída.';
      practice.querySelector('h1').after(notice);
      practice.focus({preventScroll:true});
    };
    controls.replaceChildren('Excluir esta tentativa e suas respostas?', cancel, confirm);
    cancel.focus();
  };
  controls.append(remove);
  return controls;
}

function points(row) {
  return row.answers.reduce((total, answer) => total + (answer?.grade || 0), 0).toLocaleString('pt-BR');
}

function showHistory() {
  practice.innerHTML = '<h1>Meu histórico</h1><p>As tentativas ficam salvas neste navegador.</p>';
  const rows = records();
  if (!rows.length) practice.insertAdjacentHTML('beforeend', '<p>Você ainda não iniciou nenhum quiz.</p>');
  const pending = new Set(rows.filter(row => !row.finished).map(row => row.topic));
  for (const row of rows) {
    const topic = quizzes.find(item => item.id === row.topic);
    const entry = document.createElement('div');
    entry.className = 'record';
    const date = new Date(row.updated).toLocaleString('pt-BR');
    entry.innerHTML = `<strong>${topic.title}</strong><small>${date}</small>`;
    if (row.finished) {
      const details = document.createElement('details');
      details.innerHTML = `<summary>${points(row)} de ${topic.questions.length} pontos · Ver respostas</summary>`;
      row.answers.forEach((answer, index) => {
        const item = document.createElement('p');
        const title = document.createElement('strong');
        title.textContent = (index + 1) + '. ' + answer.prompt;
        item.append(title, answer.skipped ? 'Pulada' : 'Sua resposta · ' + answer.text,
          document.createElement('br'), 'Gabarito · ' + answer.reference,
          document.createElement('br'), (answer.grade || 0).toLocaleString('pt-BR') + ' / 1');
        details.append(item);
      });
      entry.append(details);
    }
    const link = document.createElement('a');
    link.href = '#quiz-' + topic.id;
    link.textContent = row.finished ? 'Refazer quiz' : 'Continuar na questão ' + (row.step + 1);
    if (!row.finished || !pending.has(row.topic)) entry.append(link);
    entry.append(deleteControl(row, topic.title, date));
    practice.append(entry);
  }
  warnStorage();
}

function start() {
  attempt = {id: crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2), topic: quiz.id, updated: Date.now(), answers: [], step: 0};
  showQuestion();
}

function finish() {
  attempt.finished = true;
  attempt.updated = Date.now();
  save();
  markCompleted();
  const next = quizzes[quizzes.indexOf(quiz) + 1];
  practice.innerHTML = `
    <p class="level">${quiz.title}</p>
    <h1>${points(attempt)} de ${quiz.questions.length} pontos</h1>
    <p>${attempt.answers.filter(answer => answer.skipped).length} puladas · Cada resposta parcial vale meio ponto.</p>
    <div class="actions"><button class="primary">Refazer quiz</button><a href="#historico">Meu histórico</a>
    ${next ? '<a href="#quiz-' + next.id + '">Próximo quiz · ' + next.title + '</a>' : ''}</div>`;
  practice.querySelector('button').onclick = start;
  warnStorage();
  practice.focus();
  window.scrollTo(0,0);
}

function showQuestion() {
  const step = attempt.step;
  const question = quiz.questions[step];
  const open = !question.choices.length;
  const following = quizzes[(quizzes.indexOf(quiz) + 1) % quizzes.length];
  const level = step >= 10 ? levels[step] + ' · ' + following.title : levels[step];
  let response = attempt.answers[step];
  if (!response) {
    const options = [...question.choices];
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    response = {prompt: question.prompt, reference: question.answer, options, text: ''};
    attempt.answers[step] = response;
  }
  attempt.updated = Date.now();
  practice.innerHTML = `
    <div class="quizTitle"><span>Quiz · ${quiz.title}</span><a href="#historico">Meu histórico</a></div>
    <div class="counter">${step + 1} de ${quiz.questions.length} · ${level} · ${open ? 'Aberta' : 'Múltipla escolha'}</div>
    <h1>${question.prompt}</h1>
    <div class="options"></div>
    <div role="status"></div>
    <div class="grading" hidden></div>
    <div class="actions">
      <button class="previous" ${step ? '' : 'disabled'}>Anterior</button>
      <button class="primary"></button>
    </div>`;
  const actions = practice.querySelector('.actions');
  const next = actions.querySelector('.primary');
  const last = step === quiz.questions.length - 1;
  const feedback = practice.querySelector('[role=status]');
  const choices = practice.querySelector('.options');
  const grading = practice.querySelector('.grading');
  const review = reading.querySelector('[id$="--' + quiz.sections[step] + '"]');
  function sync() {
    const ready = response.grade !== undefined;
    next.textContent = ready ? (last ? 'Ver resultado' : 'Próxima questão') :
      (last ? 'Pular e concluir' : 'Pular questão');
    if (open && response.text.trim() && !ready) {
      next.textContent = response.revealed ? 'Continuar sem pontuar' : 'Conferir resposta';
    }
    save();
  }
  function showFeedback() {
    feedback.replaceChildren();
    const title = document.createElement('strong');
    title.textContent = open ? 'Resposta de referência' : response.grade ? 'Você acertou!' : 'Resposta correta';
    feedback.append(title);
    if (open || !response.grade) feedback.append(question.answer, document.createElement('br'));
    feedback.append(question.explanation);
    if (review && !actions.querySelector('a')) {
      const link = document.createElement('a');
      link.href = '#' + review.id;
      link.textContent = 'Revisar na anotação';
      actions.append(link);
    }
    sync();
  }
  function reveal() {
    response.revealed = true;
    choices.querySelector('textarea').readOnly = true;
    grading.hidden = false;
    grading.innerHTML = '<p>Como você avalia sua resposta?</p>';
    for (const [label,value] of [['Acertei',1],['Acertei em parte',0.5],['Preciso revisar',0]]) {
      const button = document.createElement('button');
      button.textContent = label;
      button.setAttribute('aria-pressed', String(response.grade === value));
      button.onclick = () => {
        response.grade = value;
        for (const other of grading.querySelectorAll('button')) other.setAttribute('aria-pressed', String(button === other));
        sync();
      };
      grading.append(button);
    }
    showFeedback();
  }
  if (open) {
    choices.innerHTML = '<label for="response">Sua resposta</label><textarea id="response" rows="5" placeholder="Explique com suas palavras…"></textarea>';
    const field = choices.querySelector('textarea');
    field.value = response.text;
    field.oninput = () => {
      response.text = field.value;
      response.skipped = false;
      sync();
    };
    if (response.revealed) reveal();
  } else {
    function mark() {
      Array.from(choices.children).forEach((button,index) => {
        button.disabled = true;
        const option = response.options[index];
        button.classList.toggle('correct', isCorrect(option, question.answer));
        button.classList.toggle('wrong', option === response.text && !response.grade);
      });
      showFeedback();
    }
    response.options.forEach((option,index) => {
      const button = document.createElement('button');
      const letter = document.createElement('span');
      letter.textContent = 'ABCDE'[index];
      button.append(letter, option);
      button.onclick = () => {
        response.text = option;
        response.skipped = false;
        response.grade = Number(isCorrect(option, question.answer));
        mark();
        next.focus({preventScroll:true});
        next.scrollIntoView({block:'nearest'});
      };
      choices.append(button);
    });
    if (response.grade !== undefined) mark();
  }
  actions.querySelector('.previous').onclick = () => {
    attempt.step--;
    showQuestion();
  };
  next.onclick = () => {
    if (open && response.text.trim() && !response.revealed) {
      reveal();
      feedback.scrollIntoView({block:'nearest'});
      return;
    }
    response.skipped = !response.text.trim();
    if (last) finish();
    else {
      attempt.step++;
      showQuestion();
    }
  };
  sync();
  practice.focus();
  window.scrollTo(0,0);
}

function routeQuiz() {
  const topic = quizzes.find(item => location.hash === '#quiz-' + item.id);
  const historyPage = location.hash === '#historico';
  const active = Boolean(topic || historyPage);
  if (!active && !reading.hidden) return;
  reading.hidden = active;
  practice.hidden = !active;
  document.querySelector('aside').hidden = active;
  progress.hidden = active;
  for (const link of category.querySelectorAll('a')) {
    const selected = link.hash === location.hash;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (!active) {
    (document.getElementById(location.hash.slice(1)) || reading).scrollIntoView();
    update();
    return;
  }
  category.open = true;
  for (const link of links) {
    link.classList.remove('active');
    link.removeAttribute('aria-current');
  }
  current = null;
  if (historyPage) {
    showHistory();
    practice.focus();
    window.scrollTo(0,0);
    return;
  }
  quiz = topic;
  attempt = records().find(row => row.topic === topic.id && !row.finished);
  if (attempt) showQuestion();
  else start();
}
window.addEventListener('storage', event => {
  if (event.key && !event.key.startsWith(prefix)) return;
  if (event.key) memory.delete(event.key);
  else memory.clear();
  markCompleted();
  if (location.hash === '#historico') showHistory();
  if (!practice.hidden && attempt && !event.newValue &&
      (!event.key || event.key === prefix + attempt.id) && location.hash === '#quiz-' + attempt.topic) {
    attempt = null;
    location.hash = 'historico';
  }
});
markCompleted();
window.addEventListener('hashchange', routeQuiz);
routeQuiz();
