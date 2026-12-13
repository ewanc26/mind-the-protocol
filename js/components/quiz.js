import { h } from '../lib/dom.js';
import { chosenFor, recordChoice } from '../lib/state.js';

// One question per cartridge. The first answer counts and is kept in memory only.
export function renderQuiz(mod) {
  const { quiz } = mod;
  const chosen = chosenFor(mod.id);
  const feedback = h('p', { class: 'feedback', 'aria-live': 'polite' },
    chosen === null ? '' : verdict(chosen, quiz));
  const buttons = quiz.options.map((text, i) => h('button', {
    class: classFor(i, chosen, quiz.answer),
    type: 'button',
    disabled: chosen !== null,
    onclick: () => choose(i),
  }, text));

  function choose(index) {
    recordChoice(mod.id, index);
    buttons.forEach((button, i) => {
      button.disabled = true;
      button.className = classFor(i, index, quiz.answer);
    });
    feedback.textContent = verdict(index, quiz);
  }

  return h('section', { class: 'quiz', 'aria-labelledby': `quiz-${mod.id}` },
    h('h3', { id: `quiz-${mod.id}` }, 'Quick check'),
    h('p', { class: 'quiz__q' }, quiz.q),
    h('div', { class: 'answers' }, buttons),
    feedback,
  );
}

function classFor(index, chosen, answer) {
  if (chosen === null) return 'answer';
  if (index === answer) return 'answer is-right';
  if (index === chosen) return 'answer is-wrong';
  return 'answer';
}

function verdict(index, quiz) {
  return `${index === quiz.answer ? 'Right.' : 'Not quite.'} ${quiz.why}`;
}
