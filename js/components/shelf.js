import { h } from '../lib/dom.js';
import { chosenFor, wasVisited } from '../lib/state.js';
import { renderCartridge } from './cartridge.js';

// The shelf: every cartridge, with a tally of what has been played and answered.
export function renderShelf(order, currentId) {
  const played = order.filter((mod) => wasVisited(mod.id)).length;
  const right = order.filter((mod) => chosenFor(mod.id) === mod.quiz.answer).length;
  return h('section', { class: 'shelf-wrap', 'aria-labelledby': 'shelf-title' },
    h('h2', { id: 'shelf-title', tabindex: '-1' }, 'The shelf'),
    h('p', { class: 'hud' }, `${played} of ${order.length} played · ${right} quiz answers right`),
    h('ol', { class: 'shelf' }, order.map((mod, i) => h('li', {}, renderCartridge(mod, i, currentId)))),
  );
}
