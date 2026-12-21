const practice = document.querySelector('#practice');
const reading = document.querySelector('#reading');
const category = document.querySelector('#quizzes');
const levels = [
  ...Array(2).fill('Fácil'),
  ...Array(4).fill('Média'),
  ...Array(4).fill('Difícil'),
  ...Array(2).fill('Desafio integrado')
];
let quiz;
let step;
let score;
let partial;

for (const topic of quizzes) {
  const link = document.createElement('a');
  link.href = '#quiz-' + topic.id;
  link.textContent = topic.title;
  category.append(link);
}

function reviewLink() {
  const heading = reading.querySelector('[id$="--' + quiz.sections[Math.min(step, quiz.sections.length - 1)] + '"]');
  return heading ? '<a href="#' + heading.id + '">Revisar na anotação</a>' : '';
}

function finish() {
  const index = quizzes.indexOf(quiz);
  const next = quizzes[index + 1];
  practice.innerHTML = `
    <p class="level">${quiz.title}</p>
    <h1>${score.toLocaleString('pt-BR')} de ${quiz.questions.length} pontos</h1>
    <p>${partial} respostas parciais · Cada parcial vale meio ponto.</p>
    <div class="actions"><button class="primary">Refazer quiz</button>
    ${next ? '<a href="#quiz-' + next.id + '">Próximo quiz · ' + next.title + '</a>' : reviewLink()}</div>`;
  practice.querySelector('button').onclick = startQuiz;
  practice.focus();
  window.scrollTo(0, 0);
}

function showQuestion() {
  const {prompt, answer, choices: alternatives, explanation} = quiz.questions[step];
  const options = [...alternatives];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  const following = quizzes[(quizzes.indexOf(quiz) + 1) % quizzes.length];
  const level = step >= 10 ? levels[step] + ' · ' + following.title : levels[step];
  practice.innerHTML = `
    <p class="level">Quiz · ${quiz.title}</p>
    <div class="counter">${step + 1} de ${quiz.questions.length} · ${level} · ${options.length ? 'Múltipla escolha' : 'Aberta'}</div>
    <h1>${prompt}</h1>
    <div class="options"></div>
    <div role="status"></div>
    <div class="actions" hidden>
      <button class="primary">${step === quiz.questions.length - 1 ? 'Ver resultado' : 'Próxima questão'}</button>
      ${reviewLink()}
    </div>`;
  const choices = practice.querySelector('.options');
  const next = practice.querySelector('.primary');
  next.onclick = () => {
    step++;
    if (step === quiz.questions.length) finish();
    else showQuestion();
  };
  if (!options.length) {
    openAnswer(choices, answer, explanation, next);
  }
  options.forEach((option, index) => {
    const button = document.createElement('button');
    const letter = document.createElement('span');
    letter.textContent = 'ABCDE'[index];
    button.append(letter, option);
    choices.append(button);
    button.onclick = () => {
      const correct = option === answer;
      if (correct) score++;
      for (const choice of choices.children) choice.disabled = true;
      choices.children[options.indexOf(answer)].classList.add('correct');
      if (!correct) button.classList.add('wrong');
      const feedback = practice.querySelector('[role=status]');
      const result = document.createElement('strong');
      result.textContent = correct ? 'Você acertou!' : 'Resposta correta · ' + answer;
      feedback.append(result, explanation);
      next.parentElement.hidden = false;
      next.focus({preventScroll:true});
      next.scrollIntoView({block:'nearest'});
    };
  });
  practice.focus();
  window.scrollTo(0, 0);
}

function startQuiz() {
  score = 0;
  partial = 0;
  step = 0;
  showQuestion();
}

function routeQuiz() {
  const topic = quizzes.find(item => location.hash === '#quiz-' + item.id);
  if (!topic && reading.hidden === false) return;
  reading.hidden = Boolean(topic);
  practice.hidden = !topic;
  document.querySelector('aside').hidden = Boolean(topic);
  progress.hidden = Boolean(topic);
  for (const link of category.querySelectorAll('a')) {
    const selected = link.hash === location.hash;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (topic) {
    category.open = true;
    for (const link of links) {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
    current = null;
    if (quiz !== topic) {
      quiz = topic;
      startQuiz();
    } else {
      practice.focus();
      window.scrollTo(0, 0);
    }
  } else {
    const target = document.getElementById(location.hash.slice(1)) || reading;
    target.scrollIntoView();
    update();
  }
}
window.addEventListener('hashchange', routeQuiz);
routeQuiz();

function openAnswer(container, answer, explanation, next) {
  container.innerHTML = `
    <label for="response">Sua resposta</label>
    <textarea id="response" rows="5" placeholder="Explique com suas palavras…"></textarea>
    <button class="primary" disabled>Conferir resposta</button>`;
  const field = container.querySelector('textarea');
  const check = container.querySelector('button');
  field.oninput = () => { check.disabled = !field.value.trim(); };
  check.onclick = () => {
    field.readOnly = true;
    check.hidden = true;
    const feedback = practice.querySelector('[role=status]');
    feedback.innerHTML = '<strong>Resposta de referência</strong>';
    feedback.append(answer.replace(/([^.!?])$/, "$1."), ' ', explanation);
    const grading = document.createElement('div');
    grading.className = 'grading';
    grading.innerHTML = '<p>Como você avalia sua resposta?</p>';
    feedback.after(grading);
    for (const [label, value] of [['Acertei', 1], ['Acertei em parte', 0.5], ['Preciso revisar', 0]]) {
      const button = document.createElement('button');
      button.textContent = label;
      button.onclick = () => {
        score += value;
        if (value === 0.5) partial++;
        grading.textContent = label;
        next.parentElement.hidden = false;
        next.focus();
      };
      grading.append(button);
    }
    grading.querySelector('button').focus();
    feedback.scrollIntoView({block:'nearest'});
  };
}
