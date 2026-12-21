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

for (const topic of quizzes) {
  const link = document.createElement('a');
  link.href = '#quiz-' + topic.id;
  link.textContent = topic.title;
  category.append(link);
}

function reviewLink() {
  const heading = reading.querySelector('[id$="--' + quiz.section + '"]');
  return heading ? '<a href="#' + heading.id + '">Revisar na anotação</a>' : '';
}

function finish() {
  const index = quizzes.indexOf(quiz);
  const next = quizzes[index + 1];
  practice.innerHTML = `
    <p class="level">${quiz.title}</p>
    <h1>${score} de ${quiz.questions.length} acertos</h1>
    <div class="actions"><button class="primary">Refazer quiz</button>
    ${next ? '<a href="#quiz-' + next.id + '">Próximo quiz · ' + next.title + '</a>' : reviewLink()}</div>`;
  practice.querySelector('button').onclick = startQuiz;
  practice.focus();
  window.scrollTo(0, 0);
}

function showQuestion() {
  const [question, answer, other, last, explanation] = quiz.questions[step];
  const options = [answer, other, last];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  const following = quizzes[(quizzes.indexOf(quiz) + 1) % quizzes.length];
  const level = step >= 10 ? levels[step] + ' · ' + following.title : levels[step];
  practice.innerHTML = `
    <p class="level">Quiz · ${quiz.title}</p>
    <div class="counter">${step + 1} de ${quiz.questions.length} · ${level}</div>
    <h1>${question}</h1>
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
  options.forEach((option, index) => {
    const button = document.createElement('button');
    const letter = document.createElement('span');
    letter.textContent = 'ABC'[index];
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
