export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function makeSession(questions) {
  return {
    order: questions.map(q => q.id),
    options: Object.fromEntries(questions.map(q => {
      const indices = q.choices.map((_, i) => i);
      return [q.id, q.fixed || q.type === 'truefalse' ? indices : shuffle(indices)];
    })),
    index: 0, answers: {}, started: Date.now()
  };
}

export function isComplete(question, answer = []) {
  return question.rows
    ? question.rows.every((_, i) => Number.isInteger(answer[i]) && answer[i] >= 0)
    : answer.length > 0;
}

export function isCorrect(question, answer = []) {
  if (!isComplete(question, answer) || answer.length !== question.correct.length) return false;
  return question.rows
    ? question.correct.every((value, i) => value === answer[i])
    : question.correct.every(value => answer.includes(value));
}

export function grade(session, bank) {
  const topics = {};
  const items = session.order.map(id => {
    const question = bank[id];
    const answer = session.answers[id] || [];
    const correct = isCorrect(question, answer);
    const topic = topics[question.topic] ??= { correct: 0, total: 0 };
    topic.total++;
    topic.correct += Number(correct);
    return { id, answer, correct, options: session.options[id] };
  });
  return { items, topics, correct: items.filter(item => item.correct).length, total: items.length };
}
