import { escapeHtml } from '../core/format.js';

export function renderRowInputs(question, answers, disabled) {
  return question.rows.map((row, index) => {
    const number = index + 1;
    const options = question.choices.map((choice) => {
      const value = number + ':' + choice.label;
      return `<option value="${value}"${answers.has(value) ? ' selected' : ''}>${escapeHtml(choice.text)}</option>`;
    }).join('');
    return `<label class="row-choice">
      <span lang="en">${number}. ${escapeHtml(row.text)}</span>
      <select data-row="${number}" lang="en"${disabled ? ' disabled' : ''}>
        <option value="">Select…</option>${options}
      </select>
    </label>`;
  }).join('');
}

export function renderRowTranslation(question) {
  const options = question.choices.map((choice) => escapeHtml(choice.textZh)).join(' / ');
  const rows = question.rows.map((row, index) => `<li><strong>${index + 1}.</strong> ${escapeHtml(row.textZh)}</li>`).join('');
  return `<p>每行可选：${options}</p><ul>${rows}</ul>`;
}

export function rowAnswerText(answer, choices) {
  const labels = new Map(choices.map((choice) => [choice.label, escapeHtml(choice.textZh)]));
  return answer.split('+').map((entry) => {
    const [row, label] = entry.split(':');
    return `${row}. ${labels.get(label)}`;
  }).join(' · ');
}
