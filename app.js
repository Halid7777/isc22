'use strict';
// ===== HalTester v2 — логика и интерфейс =====

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const PRESETS = [5, 10, 15, 20, 30, 45, 60, 90];
const MIN_MIN = 1, MAX_MIN = 180, QUESTIONS_PER_RUN = 20;

const $app = document.getElementById('app');

// ---------- утилиты ----------
function esc(s) {
  return String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
function fmtTime(ms) {
  const t = Math.max(0, Math.ceil(ms / 1000));
  return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
}
function clampMinutes(v) {
  const n = Math.round(Number(v));
  if (!isFinite(n)) return 10;
  return Math.min(MAX_MIN, Math.max(MIN_MIN, n));
}
function shuffledIndexes(n, take) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, take);
}

// ---------- состояние ----------
const App = {
  screen: 'menu',   // menu | setup | quiz | results
  testIdx: 0,
  count: QUESTIONS_PER_RUN,   // 20 | 'all'
  minutes: 10,                // 1..180
  filter: 'all',              // all | wrong
  timerId: null
};

// Текущая сессия теста (только в памяти)
const Quiz = {
  s: null,
  start(test, count, minutes) {
    const N = test.questions.length;
    const order = count === 'all' ? shuffledIndexes(N, N).sort((a, b) => a - b)
                                  : shuffledIndexes(N, Math.min(QUESTIONS_PER_RUN, N));
    const now = Date.now();
    this.s = {
      test, order, minutes,
      answers: order.map(() => null),
      current: 0,
      startedAt: now,
      endsAt: now + minutes * 60000,
      finished: false,
      reason: '',
      usedMs: 0
    };
    return this.s;
  },
  state() { return this.s; },
  question(k) { return this.s.test.questions[this.s.order[k]]; },
  select(i) {
    const s = this.s;
    if (!s || s.finished || s.answers[s.current] !== null) return; // ответ фиксируется
    s.answers[s.current] = i;
  },
  goto(k) { if (this.s && !this.s.finished && k >= 0 && k < this.s.order.length) this.s.current = k; },
  remaining() { return this.s ? Math.max(0, this.s.endsAt - Date.now()) : 0; },
  finish(reason) {
    const s = this.s;
    if (!s || s.finished) return;
    s.finished = true;
    s.reason = reason;
    s.usedMs = Math.min(Date.now() - s.startedAt, s.minutes * 60000);
  },
  isScorable(q) { return q.options.some(o => o.correct); },
  liveScore() {
    let correct = 0, wrong = 0;
    this.s.order.forEach((qi, k) => {
      const a = this.s.answers[k], q = this.s.test.questions[qi];
      if (a === null || !this.isScorable(q)) return;
      q.options[a].correct ? correct++ : wrong++;
    });
    return { correct, wrong };
  },
  results() {
    const s = this.s;
    let correct = 0, wrong = 0, unanswered = 0, scorable = 0, unscorable = 0;
    s.order.forEach((qi, k) => {
      const q = s.test.questions[qi], a = s.answers[k];
      if (!this.isScorable(q)) { unscorable++; return; }
      scorable++;
      if (a === null) unanswered++;
      else if (q.options[a].correct) correct++;
      else wrong++;
    });
    const percent = scorable ? Math.round(correct / scorable * 100) : 0;
    return { correct, wrong, unanswered, scorable, unscorable, percent };
  },
  grade(p) {
    if (p >= 90) return 'Отлично (5)';
    if (p >= 75) return 'Хорошо (4)';
    if (p >= 60) return 'Удовлетворительно (3)';
    return 'Неудовлетворительно (2)';
  },
  reset() { this.s = null; }
};

// ---------- таймер ----------
function startTimer() {
  stopTimer();
  App.timerId = setInterval(tick, 500);
}
function stopTimer() {
  if (App.timerId) { clearInterval(App.timerId); App.timerId = null; }
}
function tick() {
  const s = Quiz.state();
  if (!s || s.finished) { stopTimer(); return; }
  if (Quiz.remaining() <= 0) { showResults('timeout'); return; }
  const el = document.getElementById('timer');
  if (!el) return;
  const left = Quiz.remaining();
  el.textContent = fmtTime(left);
  el.classList.toggle('warn', left <= 60000 && left > 10000);
  el.classList.toggle('danger', left <= 10000);
  const ring = document.getElementById('ring');
  if (ring) ring.style.strokeDashoffset = RING_C_TIMER * (1 - left / (Quiz.state().minutes * 60000));
}

// ---------- переходы ----------
function go(screen, scrollTop) {
  App.screen = screen;
  render(scrollTop);
}
function showResults(reason) {
  stopTimer();
  Quiz.finish(reason || 'manual');
  App.filter = 'all';
  go('results', true);
}
function goMenu() {
  stopTimer();
  Quiz.reset();
  go('menu', true);
}
function askConfirm(message, yesText, onYes) {
  const wrap = document.createElement('div');
  wrap.className = 'modal-bg';
  wrap.innerHTML = `<div class="modal" role="dialog" aria-modal="true">
      <p>${esc(message)}</p>
      <div class="row">
        <button class="btn" type="button" data-no>Отмена</button>
        <button class="btn btn-primary" type="button" data-yes>${esc(yesText)}</button>
      </div></div>`;
  document.body.appendChild(wrap);
  const close = () => wrap.remove();
  wrap.querySelector('[data-no]').addEventListener('click', close);
  wrap.querySelector('[data-yes]').addEventListener('click', () => { close(); onYes(); });
  wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
}

function hintFor(minutes, count, N) {
  const qn = count === 'all' ? N : QUESTIONS_PER_RUN;
  const sec = minutes * 60 / qn;
  const warn = sec < 30;
  return {
    text: `Вопросов: ${qn}. На один вопрос примерно ${Math.round(sec)} сек.` +
          (warn ? ' Времени может не хватить — добавьте минут или выберите 20 вопросов.' : ''),
    warn
  };
}

// ---------- экраны (дизайн v4) ----------
const LETTER_COLORS = ['#7c5cff', '#ff5c9d', '#ffa53d', '#14c5a0', '#3d8bff', '#e25cff', '#ffc247', '#4ade80'];
const TEST_GRADS = [
  'linear-gradient(135deg,#14c5a0 0%,#3d8bff 100%)',
  'linear-gradient(135deg,#7c5cff 0%,#ff5c9d 100%)',
  'linear-gradient(135deg,#ffb347 0%,#ff5c7a 100%)'
];
const TEST_SOLID = ['#14c5a0', '#7c5cff', '#ffa53d'];
const RING_R_TIMER = 24, RING_C_TIMER = 2 * Math.PI * RING_R_TIMER;
const RING_R_SCORE = 62, RING_C_SCORE = 2 * Math.PI * RING_R_SCORE;
const ICON_MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const ICON_SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

function viewMenu() {
  return `
    <div class="enter">
      <div class="hero">
        <h1>Выберите тест</h1>
        <p class="muted">Три независимых теста: у каждого свои вопросы, таймер и результат.</p>
      </div>
      ${TESTS.map((t, i) => `
        <button class="test-card" type="button" data-act="open" data-test="${i}" style="--tg:${TEST_GRADS[i]}">
          <span class="icon">${i + 1}</span>
          <span>
            <span class="title">${esc(t.title)}</span>
            <span class="meta">
              <span class="pill">${esc(t.source)}</span>
              <span class="pill">${t.questions.length} вопросов</span>
            </span>
          </span>
          <span class="chev">›</span>
        </button>`).join('')}
    </div>`;
}

function viewSetup() {
  const test = TESTS[App.testIdx], N = test.questions.length;
  const h = hintFor(App.minutes, App.count, N);
  const pct = (App.minutes - MIN_MIN) / (MAX_MIN - MIN_MIN) * 100;
  return `
    <div class="enter">
      <a href="#" class="back-link" data-act="menu">‹ Назад к тестам</a>
      <div class="hero">
        <h1>${esc(test.title)}</h1>
        <p class="muted">${esc(test.source)} · ${N} вопросов в тесте</p>
      </div>
      <div class="card">
        <div class="field">
          <div class="field-title"><strong>Количество вопросов</strong><span>выберите режим</span></div>
          <div class="seg">
            <button type="button" data-act="count" data-value="20" class="${App.count === 20 ? 'active' : ''}">20 вопросов<small>случайная выборка</small></button>
            <button type="button" data-act="count" data-value="all" class="${App.count === 'all' ? 'active' : ''}">Все ${N}<small>весь тест</small></button>
          </div>
        </div>
        <div class="field">
          <div class="field-title"><strong>Время на весь тест</strong><span>от ${MIN_MIN} до ${MAX_MIN} мин</span></div>
          <div class="chips">
            ${PRESETS.map(m => `<button type="button" data-act="minutes" data-value="${m}" class="${App.minutes === m ? 'active' : ''}">${m} мин</button>`).join('')}
          </div>
          <div class="time-display">
            <button class="stepbtn" type="button" data-act="min-step" data-d="-5">−5</button>
            <div class="min-display">
              <input id="minInput" type="number" inputmode="numeric" min="${MIN_MIN}" max="${MAX_MIN}" value="${App.minutes}" data-act="min-input" aria-label="Минуты">
              <span>мин</span>
            </div>
            <button class="stepbtn" type="button" data-act="min-step" data-d="5">+5</button>
          </div>
          <div class="time-display" style="grid-template-columns:auto 1fr auto;margin-top:0">
            <button class="stepbtn" type="button" data-act="min-step" data-d="-1" style="width:46px;height:46px">−1</button>
            <input id="minRange" class="range" type="range" min="${MIN_MIN}" max="${MAX_MIN}" step="1" value="${App.minutes}" data-act="min-range" aria-label="Минуты ползунком" style="--p:${pct}">
            <button class="stepbtn" type="button" data-act="min-step" data-d="1" style="width:46px;height:46px">+1</button>
          </div>
          <div class="range-labels"><span>1 мин</span><span>60</span><span>120</span><span>180 мин</span></div>
          <div id="hint" class="hint ${h.warn ? 'warn' : ''}">${esc(h.text)}</div>
        </div>
      </div>
      <button class="btn btn-primary btn-block" type="button" data-act="start">Начать тест</button>
    </div>`;
}

function feedbackFor(q, a) {
  if (a === null) return '<div class="feedback idle">Выберите вариант — ответ сразу проверится.</div>';
  if (!Quiz.isScorable(q)) return '<div class="feedback neutral">В исходном файле у этого вопроса не отмечен правильный ответ — он не засчитывается.</div>';
  if (q.options[a].correct) return '<div class="feedback good">✓ Правильно</div>';
  const txt = q.options.filter(o => o.correct).map(o => o.text).join(' / ');
  return `<div class="feedback wrongf">✗ Неправильно. Правильный ответ: <b>${esc(txt)}</b></div>`;
}

function viewQuiz() {
  const s = Quiz.state(), N = s.order.length, k = s.current;
  const q = Quiz.question(k), a = s.answers[k];
  const answered = s.answers.filter(x => x !== null).length;
  const live = Quiz.liveScore();
  const left = Quiz.remaining();
  const total = s.minutes * 60000;
  const off = RING_C_TIMER * (1 - left / total);
  return `
    <div class="quiz-top">
      <div class="counter">${k + 1}<small>из ${N}</small></div>
      <div class="ring-timer">
        <svg viewBox="0 0 56 56">
          <circle class="track" cx="28" cy="28" r="${RING_R_TIMER}"></circle>
          <circle id="ring" class="bar" cx="28" cy="28" r="${RING_R_TIMER}"
                  stroke-dasharray="${RING_C_TIMER}" stroke-dashoffset="${off}"></circle>
        </svg>
        <div class="time" style="display:none"></div>
      </div>
      <div id="timer" class="timer-text">${fmtTime(left)}</div>
      <button class="btn" type="button" data-act="finish">Завершить</button>
    </div>
    <div class="progress"><div style="width:${(k + 1) / N * 100}%"></div></div>
    <div class="live">
      <span class="chip-s ok">✓ верно ${live.correct}</span>
      <span class="chip-s bad">✗ ошибок ${live.wrong}</span>
      <span class="chip-s">осталось ${N - answered}</span>
    </div>
    <div class="card">
      <div class="question-text">${esc(q.question)}</div>
      <div class="options">
        ${q.options.map((o, i) => {
          let cls = a === i ? 'selected' : '';
          if (a !== null && o.correct) cls += ' correct';
          else if (a === i) cls += ' wrong';
          return `<button class="opt ${cls}" type="button" data-act="select" data-opt="${i}"
                    style="--c:${LETTER_COLORS[i % LETTER_COLORS.length]}" ${a !== null ? 'disabled' : ''}>
                    <span class="letter">${LETTERS[i]}</span><span>${esc(o.text)}</span></button>`;
        }).join('')}
      </div>
      ${feedbackFor(q, a)}
    </div>
    <div class="nav">
      <button class="btn" type="button" data-act="prev" ${k === 0 ? 'disabled' : ''}>Назад</button>
      ${k < N - 1
        ? '<button class="btn btn-primary" type="button" data-act="next">Далее</button>'
        : '<button class="btn btn-primary" type="button" data-act="finish">Завершить</button>'}
    </div>
    <div class="card">
      <div class="small muted" style="margin-bottom:10px">Отвечено ${answered} из ${N}. Перейти к вопросу:</div>
      <div class="grid">
        ${s.order.map((_, i) => `<button type="button" data-act="goto" data-k="${i}"
          class="${s.answers[i] !== null ? 'answered' : ''} ${i === k ? 'current' : ''}">${i + 1}</button>`).join('')}
      </div>
    </div>
    <button class="btn btn-block" type="button" data-act="exit">Выйти в меню без результата</button>`;
}

function viewResults() {
  const s = Quiz.state(), r = Quiz.results();
  const items = [];
  s.order.forEach((qi, k) => {
    const q = s.test.questions[qi], a = s.answers[k];
    const scorable = Quiz.isScorable(q);
    const status = !scorable ? 'none' : (a !== null && q.options[a].correct) ? 'right' : 'wrong';
    if (App.filter === 'wrong' && status !== 'wrong') return;
    const correctTxt = q.options.filter(o => o.correct).map(o => o.text).join(' / ');
    items.push(`
      <div class="review-item ${status}">
        <span class="qnum">Вопрос ${k + 1}</span>
        <div class="qtext">${esc(q.question)}</div>
        ${a !== null
          ? `<div class="line ${status === 'right' ? 'ok' : 'bad'}">Ваш ответ: ${esc(q.options[a].text)}</div>`
          : '<div class="line bad">Ваш ответ: нет ответа</div>'}
        ${status === 'wrong' ? `<div class="line ok">Правильный ответ: ${esc(correctTxt)}</div>` : ''}
        ${!scorable ? '<div class="note">В файле не отмечен правильный ответ — в подсчёт не входит.</div>' : ''}
      </div>`);
  });
  const target = RING_C_SCORE * (1 - r.percent / 100);
  return `
    <div class="enter">
      <div class="card score">
        <div class="score-ring">
          <svg viewBox="0 0 150 150">
            <circle class="track" cx="75" cy="75" r="${RING_R_SCORE}"></circle>
            <circle id="scoreBar" class="bar" cx="75" cy="75" r="${RING_R_SCORE}"
                    stroke-dasharray="${RING_C_SCORE}" stroke-dashoffset="${RING_C_SCORE}" data-target="${target}"></circle>
          </svg>
          <div class="center"><b>${r.percent}%</b><small>${r.correct} из ${r.scorable}</small></div>
        </div>
        <div>
          <h3>${esc(s.test.title)}</h3>
          <div class="grade">${Quiz.grade(r.percent)}</div>
          <div class="points">Общий балл: <b>${r.correct} из ${r.scorable}</b></div>
          ${s.reason === 'timeout' ? '<div class="timeout">Время вышло — тест завершён автоматически.</div>' : ''}
        </div>
      </div>
      <div class="stats">
        <div class="stat"><b>${r.correct}</b><span>верных ответов</span></div>
        <div class="stat"><b>${r.wrong + r.unanswered}</b><span>ошибок${r.unanswered ? `, без ответа ${r.unanswered}` : ''}</span></div>
        <div class="stat"><b>${s.order.length}</b><span>вопросов в тесте</span></div>
        <div class="stat"><b>${fmtTime(s.usedMs)}</b><span>из ${s.minutes} мин</span></div>
      </div>
      ${r.unscorable ? `<p class="note">Не засчитано вопросов без правильного ответа в файле: ${r.unscorable}.</p>` : ''}
      <div class="row" style="margin:18px 0">
        <button class="btn btn-primary" type="button" data-act="again">Пройти ещё раз</button>
        <button class="btn" type="button" data-act="menu">В меню</button>
      </div>
      <h2>Разбор</h2>
      <div class="filter">
        <button type="button" data-act="filter" data-value="all" class="${App.filter !== 'wrong' ? 'active' : ''}">Все</button>
        <button type="button" data-act="filter" data-value="wrong" class="${App.filter === 'wrong' ? 'active' : ''}">Только ошибки</button>
      </div>
      ${items.length ? items.join('') : '<p class="muted">Ошибок нет.</p>'}
    </div>`;
}

function render(scrollTop) {
  if (App.screen === 'menu') $app.innerHTML = viewMenu();
  else if (App.screen === 'setup') $app.innerHTML = viewSetup();
  else if (App.screen === 'quiz') $app.innerHTML = viewQuiz();
  else if (App.screen === 'results') $app.innerHTML = viewResults();
  if (scrollTop) window.scrollTo(0, 0);
  const bar = document.getElementById('scoreBar');
  if (bar) requestAnimationFrame(() => requestAnimationFrame(() => {
    bar.style.strokeDashoffset = bar.dataset.target;
  }));
}

// ---------- события ----------
$app.addEventListener('input', e => {
  const act = e.target.dataset.act;
  if (act !== 'min-input' && act !== 'min-range') return;
  if (e.target.value === '') return;
  App.minutes = clampMinutes(e.target.value);
  const inp = document.getElementById('minInput'), rng = document.getElementById('minRange');
  if (inp && document.activeElement !== inp) inp.value = App.minutes;
  if (rng) { rng.value = App.minutes; rng.style.setProperty('--p', (App.minutes - MIN_MIN) / (MAX_MIN - MIN_MIN) * 100); }
  const hint = document.getElementById('hint');
  if (hint) {
    const h = hintFor(App.minutes, App.count, TESTS[App.testIdx].questions.length);
    hint.textContent = h.text;
    hint.classList.toggle('warn', h.warn);
  }
});

$app.addEventListener('change', e => {
  if (e.target.dataset.act === 'min-input') {
    App.minutes = clampMinutes(e.target.value || App.minutes);
    render();
  }
});

$app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b || b.disabled || b.tagName === 'INPUT') return;
  e.preventDefault();
  switch (b.dataset.act) {
    case 'open':   App.testIdx = Number(b.dataset.test); go('setup', true); break;
    case 'menu':   goMenu(); break;
    case 'count':  App.count = b.dataset.value === 'all' ? 'all' : QUESTIONS_PER_RUN; render(); break;
    case 'minutes':App.minutes = clampMinutes(b.dataset.value); render(); break;
    case 'min-step': App.minutes = clampMinutes(App.minutes + Number(b.dataset.d)); render(); break;
    case 'start':
      Quiz.start(TESTS[App.testIdx], App.count, App.minutes);
      go('quiz', true);
      startTimer();
      break;
    case 'select': Quiz.select(Number(b.dataset.opt)); render(); break;
    case 'goto':   Quiz.goto(Number(b.dataset.k)); render(true); break;
    case 'next':   Quiz.goto(Quiz.state().current + 1); render(true); break;
    case 'prev':   Quiz.goto(Quiz.state().current - 1); render(true); break;
    case 'finish': {
      const s = Quiz.state();
      const answered = s.answers.filter(x => x !== null).length;
      askConfirm(`Ответов: ${answered} из ${s.order.length}. Завершить тест и посмотреть результат?`,
                 'Завершить', () => showResults('manual'));
      break;
    }
    case 'exit':
      askConfirm('Выйти в меню? Прогресс текущего теста будет потерян.', 'Выйти', goMenu);
      break;
    case 'again':  stopTimer(); Quiz.reset(); go('setup', true); break;
    case 'filter': App.filter = b.dataset.value; render(); break;
  }
});

// ---------- тема ----------
const themeBtn = document.getElementById('themeBtn');
function applyTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  themeBtn.innerHTML = mode === 'dark' ? ICON_SUN : ICON_MOON;
  themeBtn.setAttribute('aria-label', mode === 'dark' ? 'Светлая тема' : 'Тёмная тема');
}
let savedTheme = 'light';
try { savedTheme = localStorage.getItem('haltester-theme') || 'light'; } catch (e) {}
applyTheme(savedTheme);
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('haltester-theme', next); } catch (e) {}
});

// Для отладки и проверок
window.App = App;
window.Quiz = Quiz;

render(true);
