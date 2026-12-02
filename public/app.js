import { questions, topics, sources, flagged, duplicates } from './bank.js';
import { shuffle, makeSession, isComplete, isCorrect, grade } from './logic.mjs';

const icons = {
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  exam: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6m-6 4h6m-6 4h3"/>',
  coach: '<path d="M8 16c0-2.7-3-3.6-3-7a7 7 0 0 1 14 0c0 3.4-3 4.3-3 7M9 19h6m-5 3h4m-6-6h8"/>',
  chart: '<path d="M4 4v16h16M8 16v-4m4 4V8m4 8V5"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24">' + icons[name] + '</svg>';
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const main = document.querySelector('main');
const confirmDialog = document.querySelector('dialog');
const storageKey = 'its-databases-practice-v1';
const byId = Object.fromEntries(questions.map(q => [q.id, q]));
let state = { exams: [], coaching: {}, exam: null, coach: null };
let storageAvailable = true;
try {
  const saved = localStorage.getItem(storageKey);
  if (saved) state = { ...state, ...JSON.parse(saved) };
} catch {
  storageAvailable = false;
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  storageStatus();
}
function storageStatus() {
  document.querySelector('.site-footer span:last-child').innerHTML = storageAvailable
    ? '<i></i> Progress saved on this device'
    : 'Browser storage unavailable. Progress may be lost.';
}
storageStatus();

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const date = value => new Date(value).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
function elapsed(ms) {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  const parts = [Math.floor(seconds / 60) % 60, seconds % 60].map(n => String(n).padStart(2, '0'));
  if (seconds >= 3600) parts.unshift(Math.floor(seconds / 3600));
  return parts.join(':');
}
const count = (n, noun) => n + ' ' + noun + (n === 1 ? '' : 's');
const title = (label, heading, text) => '<div class="page-head"><span class="eyebrow">' + label +
  '</span><h1 tabindex="-1">' + heading + '</h1>' + (text ? '<p class="muted">' + text + '</p>' : '') + '</div>';
function refs(refs) {
  return refs.map(ref => esc(sources[ref.source]) + ' · ' + (ref.number ? 'Q' + ref.number : 'Question number cropped') + ' · ' +
    'PDF ' + (String(ref.page).includes('–') ? 'pp. ' : 'p. ') + ref.page).join('<br>');
}
function provenance(q) {
  return '<small class="muted question-source">' + refs(q.refs) + '</small>';
}
function go(route) {
  if (location.hash === '#' + route) render(true);
  else location.hash = route;
}

function recent(limit = state.exams.length) {
  if (!state.exams.length) return '<p class="muted">Your completed exams will appear here.</p>';
  return '<ul class="clean">' + state.exams.slice(0, limit).map(exam =>
    '<li class="history-row"><div><strong>' + exam.correct + ' / ' + exam.total + '</strong><br><small class="muted">' +
    date(exam.finished) + ' · ' + elapsed(exam.duration) + '</small></div><a href="#result/' +
    exam.id + '">Review exam</a></li>').join('') + '</ul>';
}
function home() {
  const total = questions.length;
  const practiced = Object.keys(state.coaching).length;
  return '<section class="hero"><div><span class="eyebrow">' + icon('database') + ' ITS Databases certification</span>' +
    '<h1 tabindex="-1">Practice for your database exam.</h1><p>Take a timed practice exam or work through questions with feedback as you go.</p></div>' +
    '<div class="hero-art" aria-hidden="true"><i></i><b></b>' + icon('database') + '</div></section>' +
    '<div class="section-head"><h2>Choose a practice mode</h2></div><div class="grid">' +
    '<section class="panel mode"><span class="card-icon">' + icon('exam') + '</span><span class="tag">Timed</span><h2>Exam Mode</h2>' +
    '<p>Choose your topics and question count. Get a score and detailed review after you submit.</p><a class="button primary" href="#exam">' +
    (state.exam ? 'Resume exam' : 'Set up an exam') + icon('arrow') + '</a></section>' +
    '<section class="panel mode"><span class="card-icon blue">' + icon('coach') + '</span><span class="tag">Instant feedback</span><h2>Coaching Mode</h2>' +
    '<p>Answer one question at a time, read the explanation, and retry questions you miss.</p><a class="button" href="#coach">' +
    (state.coach ? 'Resume coaching' : 'Start coaching') + icon('arrow') + '</a></section></div>' +
    '<div class="section-head"><h2>Your study workspace</h2></div><div class="split">' +
    '<section class="panel"><div class="actions spread"><h2>Topics in the bank</h2><span class="tag">' + count(total, 'question') +
    '</span></div><ul class="topic-list">' + Object.entries(topics).map(([key, topic]) =>
      '<li><span>' + esc(topic.name) + '</span><span class="muted">' + questions.filter(q => q.topic === key).length + '</span></li>').join('') +
    '</ul><p class="small"><a href="#sources">View sources and flagged questions</a></p></section>' +
    '<div class="stack"><section class="panel"><h2>Your progress</h2><div class="progress-note"><span class="card-icon blue">' + icon('chart') +
    '</span><div><h3>' + count(practiced, 'question') + ' practiced</h3><p class="muted small">' +
    count(state.exams.length, 'exam') + ' completed</p><a href="#history">See progress</a></div></div></section>' +
    '<section class="panel"><h2>Recent exams</h2>' + recent(3) + '</section></div></div>';
}

function setup(mode) {
  const isExam = mode === 'exam';
  return title(isExam ? 'Exam Mode' : 'Coaching Mode', isExam ? 'Set up an exam' : 'Set up coaching',
    isExam ? 'The timer tracks elapsed time. Results appear when you submit.' :
      'Check your answer after each question and retry if you miss it.') +
    '<form class="panel stack" id="setup" data-mode="' + mode + '"><fieldset><legend>Topics <small class="muted">(optional)</small></legend>' +
    '<p class="muted small">Leave all boxes unchecked to include every topic.</p><div class="grid">' +
    Object.entries(topics).filter(([id]) => questions.some(q => q.topic === id)).map(([id, topic]) =>
      '<label class="topic-check"><input name="topic" type="checkbox" value="' + id + '"><span>' + esc(topic.name) + '</span></label>').join('') +
    '</div></fieldset>' + (isExam ? '<div><label for="amount"><strong>Number of questions</strong></label><br><input type="number" id="amount" name="amount" min="1" max="' +
    questions.length + '" value="' + Math.min(20, questions.length) + '" required aria-describedby="available"></div>' : '') +
    '<div class="actions"><button class="primary">Start ' + (isExam ? 'exam' : 'coaching') +
    '</button><span id="available" class="muted small" role="status">' + count(questions.length, 'question') + ' available</span></div></form>';
}
function pool(form) {
  const selected = new FormData(form).getAll('topic');
  return questions.filter(q => !selected.length || selected.includes(q.topic));
}

function figure(q) {
  const image = q.figure ? '<img class="question-figure" src="' + esc(q.figure.src) + '" alt="' + esc(q.figure.alt) + '">' : '';
  return image + (q.context || []).map(block => {
    if (block.code) return '<pre class="context-code"><code>' + esc(block.code) + '</code></pre>';
    if (block.lines) return '<p class="context-code answer-text">' + block.lines.map(esc).join('<br>') + '</p>';
    return '<div class="table-wrap" tabindex="0" role="region" aria-label="Question data"><table><thead><tr>' +
      block.headers.map(header => '<th scope="col">' + esc(header) + '</th>').join('') +
      '</tr></thead><tbody>' + block.rows.map(row => '<tr>' + row.map(cell => '<td>' + esc(cell) + '</td>').join('') +
      '</tr>').join('') + '</tbody></table></div>';
  }).join('');
}
function stem(q) {
  if (!q.underline) return esc(q.stem);
  const index = q.stem.indexOf(q.underline);
  return esc(q.stem.slice(0, index)) + '<u>' + esc(q.underline) + '</u>' + esc(q.stem.slice(index + q.underline.length));
}
function inputs(q, options, answer, locked) {
  if (q.type === 'truefalse' && q.rows) {
    return q.rows.map((row, i) => '<fieldset class="truth-row"><legend>' + esc(row) + '</legend><div class="actions">' +
      options.map(index => '<label class="choice"><input type="radio" name="' + q.id + '-pair-' + i + '" data-pair="' + i +
        '" value="' + index + '" ' + (answer[i] === index ? 'checked ' : '') + (locked ? 'disabled ' : '') +
        '><span>' + esc(q.choices[index]) + '</span></label>').join('') + '</div></fieldset>').join('');
  }
  if (q.type === 'match') {
    return q.rows.map((row, i) => '<label class="match-row"><span>' + esc(row) +
      '</span><select name="pair" data-pair="' + i + '" ' + (locked ? 'disabled' : '') + '><option value="">Choose an answer</option>' +
      options.filter(index => !q.rowOptions || q.rowOptions[i].includes(index)).map(index => '<option value="' + index + '" ' + (answer[i] === index ? 'selected' : '') + '>' +
        esc(q.choices[index]) + '</option>').join('') + '</select></label>').join('');
  }
  const multiple = q.type === 'multiple';
  return '<div class="choice-list">' + options.map((index, position) =>
    '<label class="choice"><input name="' + q.id + '-option" data-option type="' + (multiple ? 'checkbox' : 'radio') + '" value="' + index + '" ' +
    (answer.includes(index) ? 'checked ' : '') + (locked ? 'disabled' : '') + '>' +
    (q.choiceImages ? '<span>' + String.fromCharCode(65 + position) + '. <img class="choice-image" src="' +
      esc(q.choiceImages[index]) + '" alt="' + esc(q.choices[index]) + '"></span>' :
      '<span class="' + (q.codeChoices ? 'code-choice' : '') + '">' + esc(q.choices[index]) + '</span>') +
    '</label>').join('') + '</div>';
}
function answerDescription(q, values) {
  if (!values.length || values.every(value => value < 0)) return 'Unanswered';
  return q.rows
    ? q.rows.map((row, i) => esc(row + ' — ' + (q.choices[values[i]] ?? 'Unanswered'))).join('<br>')
    : values.map(i => esc(q.choices[i])).join('<br>');
}
function explanation(q, answer, correct, interactive = false) {
  return '<div class="feedback ' + (correct ? 'good' : '') + '"' + (interactive ? ' id="feedback" tabindex="-1"' : '') + '><h3>' +
    (correct ? 'Correct' : answer.length && answer.some(value => value >= 0) ? 'Incorrect' : 'Unanswered') +
    '</h3><p class="answer-text"><strong>Your answer</strong><br>' + answerDescription(q, answer) +
    '</p><p class="answer-text"><strong>Correct answer</strong><br>' + answerDescription(q, q.correct) +
    '</p><p>' + esc(q.explanation) + '</p><p class="small muted">' + esc(sources.guide) + ' · ' +
    esc(topics[q.topic].guide) + ' · PDF ' + esc(topics[q.topic].pages) + '</p></div>';
}
function questionPanel(session, mode) {
  const q = byId[session.order[session.index]];
  const answer = session.answers[q.id] || [];
  const locked = mode === 'coach' && session.checked;
  const instruction = q.rows ? 'Choose an answer for each row.' : q.type === 'multiple' ? 'Select all that apply.' : 'Select one answer.';
  return '<section class="panel"><div class="actions spread"><p class="tag">' + esc(topics[q.topic].name) +
    '</p><p class="muted small">Question ' + (session.index + 1) + ' of ' + session.order.length + '</p></div>' +
    '<h2 class="question-text" tabindex="-1" id="question-heading">' + stem(q) + '</h2>' + figure(q) +
    '<fieldset id="choices" aria-labelledby="question-heading choice-instruction"><legend class="muted small" id="choice-instruction">' +
    instruction + '</legend>' + inputs(q, session.options[q.id], answer, locked) + '</fieldset>' + provenance(q) +
    (locked ? explanation(q, answer, isCorrect(q, answer), true) : '') +
    '<div class="actions question-actions spread">' + (mode === 'exam'
      ? '<button data-action="previous" ' + (session.index === 0 ? 'disabled' : '') + '>Previous</button>' +
        (session.index + 1 < session.order.length ? '<button class="primary" data-action="next">Next question ' + icon('arrow') + '</button>' :
          '<button class="primary" data-action="submit">Submit exam</button>')
      : locked
        ? (!isCorrect(q, answer) ? '<button data-action="retry">Retry question</button>' : '<span></span>') +
          '<button class="primary" data-action="coach-next">' + (session.index + 1 === session.order.length ? 'Finish coaching' : 'Next question ' + icon('arrow')) + '</button>'
        : '<button class="primary" id="check" data-action="check" ' + (isComplete(q, answer) ? '' : 'disabled') +
          '>Check answer</button>') + '</div></section>';
}
function answeredCount(session) {
  return session.order.filter(id => isComplete(byId[id], session.answers[id])).length;
}
function examStatus(session) {
  const total = session.order.length;
  const answered = answeredCount(session);
  return '<div class="panel exam-status"><div><strong id="answered">' + answered + ' of ' + total +
    ' answered</strong><progress max="' + total + '" value="' + answered +
    '" aria-label="Questions answered"></progress></div><div class="timer">' + icon('time') +
    '<div><small class="muted">Elapsed time</small><span id="timer">' +
    elapsed(Date.now() - session.started) + '</span></div></div></div>';
}
function examNav(session) {
  return '<aside class="panel"><h2>Question navigation</h2><div class="numbers">' + session.order.map((id, i) => {
      const complete = isComplete(byId[id], session.answers[id]);
      return '<button data-index="' + i + '" ' + (complete ? 'class="answered" ' : '') +
        (i === session.index ? 'aria-current="step" ' : '') + 'aria-label="Question ' + (i + 1) + ', ' +
        (complete ? 'answered' : 'unanswered') + '">' + (i + 1) + '</button>';
    }).join('') + '</div><button data-action="submit">Submit exam</button></aside>';
}

function report(exam) {
  if (!exam) return title('Exam Mode', 'Exam result unavailable') + '<a href="#history">Back to progress</a>';
  return title('Exam Mode', 'Exam results', esc(date(exam.finished)) + ' · ' + elapsed(exam.duration) + ' elapsed') +
    '<div class="grid"><section class="panel"><h2>Your score</h2><div class="result-value">' +
    Math.round(exam.correct * 100 / exam.total) + '%</div><p>' + exam.correct + ' of ' + exam.total + ' correct</p>' +
    '<a class="button primary" href="#exam">Set up another exam</a></section><section class="panel"><h2>Results by topic</h2>' +
    Object.entries(exam.topics).map(([id, topic]) => '<div class="result-row"><div class="actions spread"><strong>' +
    esc(topics[id].name) + '</strong><span>' + topic.correct + ' / ' + topic.total + '</span></div><progress aria-label="' +
    esc(topics[id].name) + '" max="' + topic.total + '" value="' + topic.correct + '"></progress></div>').join('') +
    '</section></div><div class="section-head"><h2>Question review</h2></div><section class="panel">' +
    exam.items.map((item, i) => {
      const q = byId[item.id];
      if (!q) return '';
      return '<details><summary>' + (i + 1) + '. ' + esc(q.stem.split('\n')[0]) + ' · ' +
        (item.correct ? 'Correct' : item.answer.some(value => value >= 0) ? 'Incorrect' : 'Unanswered') + '</summary>' +
        '<p class="question-text">' + stem(q) + '</p>' + figure(q) + inputs(q, item.options, item.answer, true) +
        provenance(q) + explanation(q, item.answer, item.correct) + '</details>';
    }).join('') + '</section>';
}
function progressPage() {
  const missed = Object.entries(state.coaching).filter(([id, entry]) => byId[id] && entry.misses > 0)
    .sort(([, a], [, b]) => b.misses - a.misses);
  const topicStats = Object.entries(state.coaching).reduce((stats, [id, entry]) => {
    if (!byId[id]) return stats;
    const topic = stats[byId[id].topic] ??= { misses: 0, attempts: 0 };
    topic.misses += entry.misses;
    topic.attempts += entry.attempts;
    return stats;
  }, {});
  const summary = Object.entries(topicStats).sort(([, a], [, b]) => b.misses - a.misses);
  return title('Study workspace', 'Your progress') +
    '<div class="grid"><section class="panel"><h2>Exam history</h2>' + recent() +
    '</section><section class="panel"><h2>Coaching by topic</h2>' +
    (summary.length ? '<ul class="topic-list">' + summary.map(([id, stats]) => '<li><span>' +
      esc(topics[id].name) + '</span><span>' + stats.misses + ' / ' + stats.attempts + ' missed</span></li>').join('') + '</ul>' :
      '<p class="muted">Topic results appear after you check your first answer.</p>') + '</section></div>' +
    '<div class="section-head"><h2>Missed questions</h2></div><section class="panel">' +
    (missed.length ? missed.map(([id, stats]) => '<details><summary>' + esc(byId[id].stem.split('\n')[0]) + ' · ' +
      count(stats.misses, 'miss') + '</summary><p>' + esc(topics[byId[id].topic].name) + '</p>' +
      provenance(byId[id]) + '<button data-practice="' + id + '">Practice this question</button></details>').join('') :
      '<p class="muted">Questions you miss in Coaching Mode will appear here.</p>') +
    '</section><div class="question-actions"><button data-action="reset">Reset progress</button></div>';
}
function bankPage() {
  const removed = flagged.length + duplicates.reduce((sum, entry) => sum + entry.count, 0);
  return title('Source audit', 'Question bank', questions.length + ' imported · ' + removed + ' source occurrences excluded · ' +
    flagged.length + ' flagged for review') + '<div class="split"><section class="panel"><h2>Flagged for review</h2>' +
    '<p class="muted">These questions are held out of practice pending verification.</p>' + flagged.map(item =>
    '<details><summary>' + esc(item.title) + '</summary><p>' + esc(item.reason) + '</p>' + provenance(item) + '</details>').join('') +
    '</section><div class="stack"><section class="panel"><h2>Uploaded sources</h2><ul class="clean">' +
    Object.values(sources).map(file => '<li class="result-row question-source">' + esc(file) + '</li>').join('') +
    '</ul></section><section class="panel"><h2>Duplicate occurrences</h2>' + duplicates.map(item => '<p><strong>' +
    item.count + '</strong> · ' + esc(item.description) + '</p>').join('') + '</section></div></div>' +
    '<div class="section-head"><h2>Imported questions by topic</h2></div><section class="panel">' +
    Object.entries(topics).map(([id, topic]) => {
      const entries = questions.filter(q => q.topic === id);
      return '<details><summary>' + esc(topic.name) + ' · ' + entries.length + '</summary><ul class="clean">' +
        entries.map(q => '<li class="bank-entry"><strong>' + esc(q.stem) + '</strong>' + provenance(q) + '</li>').join('') +
        '</ul></details>';
    }).join('') + '</section>';
}

function render(focus = false) {
  const [route, id] = (location.hash.slice(1) || 'home').split('/');
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (route === 'exam') {
    main.innerHTML = state.exam ? title('Exam Mode', 'Practice exam') + examStatus(state.exam) +
      '<div class="split exam-layout">' + questionPanel(state.exam, route) + examNav(state.exam) + '</div>' : setup(route);
  } else if (route === 'coach') {
    main.innerHTML = state.coach ? title('Coaching Mode', 'Practice with feedback') +
      questionPanel(state.coach, route) + '<div class="question-actions"><button data-action="new-coaching">End session</button></div>' : setup(route);
  } else if (route === 'result') main.innerHTML = report(state.exams.find(exam => exam.id === id));
  else if (route === 'history') main.innerHTML = progressPage();
  else if (route === 'sources') main.innerHTML = bankPage();
  else main.innerHTML = home();
  if (focus) main.querySelector('h1')?.focus();
}
function refreshQuestion(target = '#question-heading') {
  render();
  main.querySelector(target)?.focus();
}
function confirm(titleText, detail, label, callback) {
  document.querySelector('#dialog-title').textContent = titleText;
  document.querySelector('#dialog-text').textContent = detail;
  document.querySelector('#dialog-submit').textContent = label;
  confirmDialog.returnValue = '';
  confirmDialog.addEventListener('close', () => {
    if (confirmDialog.returnValue === 'confirm') callback();
  }, { once: true });
  confirmDialog.showModal();
}
confirmDialog.setAttribute('aria-labelledby', 'dialog-title');
confirmDialog.setAttribute('aria-describedby', 'dialog-text');

main.addEventListener('submit', event => {
  const form = event.target;
  if (form.id !== 'setup') return;
  event.preventDefault();
  const mode = form.dataset.mode;
  const candidates = pool(form);
  const amount = mode === 'exam' ? Number(new FormData(form).get('amount')) : candidates.length;
  if (amount < 1 || amount > candidates.length || !Number.isInteger(amount)) return;
  state[mode] = makeSession(shuffle(candidates).slice(0, amount));
  save();
  refreshQuestion();
});
main.addEventListener('change', event => {
  if (event.target.name === 'topic') {
    const max = pool(event.target.form).length;
    const amount = main.querySelector('#amount');
    if (amount) {
      amount.max = max;
      if (Number(amount.value) > max) amount.value = max;
    }
    main.querySelector('#available').textContent = count(max, 'question') + ' available';
    return;
  }
  if (!event.target.closest('#choices')) return;
  const mode = location.hash === '#exam' ? 'exam' : 'coach';
  const session = state[mode];
  const id = session.order[session.index];
  const q = byId[id];
  session.answers[id] = q.rows
    ? q.rows.map((_, i) => {
      const field = main.querySelector('select[data-pair="' + i + '"], input[data-pair="' + i + '"]:checked');
      return field?.value ? Number(field.value) : -1;
    })
    : [...main.querySelectorAll('[data-option]:checked')].map(input => Number(input.value));
  save();
  if (mode === 'coach') main.querySelector('#check').disabled = !isComplete(q, session.answers[id]);
  else {
    const answered = answeredCount(session);
    main.querySelector('#answered').textContent = answered + ' of ' + session.order.length + ' answered';
    main.querySelector('.exam-status progress').value = answered;
    const aside = main.querySelector('aside');
    const nav = new DOMParser().parseFromString(examNav(session), 'text/html').querySelector('aside');
    aside.replaceWith(nav);
  }
});
main.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.index !== undefined) {
    state.exam.index = Number(button.dataset.index);
    save();
    refreshQuestion();
    return;
  }
  if (button.dataset.practice) {
    const start = () => {
      state.coach = makeSession([byId[button.dataset.practice]]);
      save();
      go('coach');
    };
    if (state.coach) confirm('Replace coaching session?', 'Your recorded attempts will stay in your progress.', 'Practice question', start);
    else start();
    return;
  }
  const action = button.dataset.action;
  if (action === 'previous' || action === 'next') {
    state.exam.index += action === 'previous' ? -1 : 1;
    save();
    refreshQuestion();
  } else if (action === 'submit') {
    const exam = state.exam;
    const remaining = exam.order.filter(id => !isComplete(byId[id], exam.answers[id])).length;
    confirm('Submit this exam?', remaining ? count(remaining, 'question') +
      ' still unanswered. You can return to the exam or submit now.' : 'Your score and answer explanations will be available after submission.',
    'Submit exam', () => {
      const finished = Date.now();
      const result = { ...grade(exam, byId), finished, id: crypto.randomUUID(), duration: finished - exam.started };
      state.exams.unshift(result);
      state.exam = null;
      save();
      go('result/' + result.id);
    });
  } else if (action === 'check') {
    const session = state.coach;
    const id = session.order[session.index];
    const answer = session.answers[id];
    if (session.checked || !isComplete(byId[id], answer)) return;
    const stats = state.coaching[id] ??= { attempts: 0, misses: 0 };
    stats.attempts++;
    stats.misses += Number(!isCorrect(byId[id], answer));
    session.checked = true;
    save();
    refreshQuestion('#feedback');
  } else if (action === 'retry') {
    const session = state.coach;
    delete session.answers[session.order[session.index]];
    session.checked = false;
    save();
    refreshQuestion();
  } else if (action === 'coach-next') {
    const session = state.coach;
    if (++session.index === session.order.length) {
      state.coach = null;
      save();
      go('history');
    } else {
      session.checked = false;
      save();
      refreshQuestion();
    }
  } else if (action === 'new-coaching') {
    confirm('End this coaching session?', 'Your recorded attempts will stay in your progress.', 'End session', () => {
      state.coach = null;
      save();
      render(true);
    });
  } else if (action === 'reset') {
    confirm('Reset your progress?', 'This deletes your exam history, coaching attempts, and sessions in progress from this browser.', 'Reset progress', () => {
      state = { exams: [], coaching: {}, exam: null, coach: null };
      save();
      render(true);
    });
  }
});
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange', () => render(true));
setInterval(() => {
  const timer = document.querySelector('#timer');
  if (timer && state.exam) timer.textContent = elapsed(Date.now() - state.exam.started);
}, 1000);
render();
