export function isAnswerCorrect(answers, solution) {
  const selected = [...answers].sort();
  const expected = (solution?.answer || '').split('+').filter(Boolean).sort();
  return selected.length === expected.length && selected.every((answer, index) => answer === expected[index]);
}

// 逐项题的答案形如 1:A+2:B。未选完所有行时先保存进度，选完再判分。
export function gradeAnswer(answers, solution) {
  if (solution?.answer.includes(':') && answers.length < solution.answer.split('+').length) return null;
  return isAnswerCorrect(answers, solution);
}

export function refreshAnswerRecords(answerRecords, solutions) {
  Object.entries(answerRecords).forEach(([id, record]) => {
    const solution = solutions.get(Number(id));
    if (solution) record.isCorrect = gradeAnswer(record.answers, solution);
  });
}
