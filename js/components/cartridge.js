import { h } from '../lib/dom.js';
import { chosenFor, wasVisited } from '../lib/state.js';

// One cartridge on the shelf. It is a link, so it works with keyboard and screen readers.
export function renderCartridge(mod, index, currentId) {
  const inserted = mod.id === currentId;
  const right = chosenFor(mod.id) === mod.quiz.answer;
  const mark = right ? 'Quiz right' : wasVisited(mod.id) ? 'Played' : '';
  return h('a', {
    class: `cartridge${inserted ? ' is-inserted' : ''}`,
    href: `#/${mod.id}`,
    'aria-current': inserted ? 'page' : false,
  },
    h('span', { class: 'cartridge__label' },
      h('span', { class: 'cartridge__no' }, `No. ${String(index + 1).padStart(2, '0')}`),
      h('span', { class: 'cartridge__title' }, mod.title),
    ),
    h('span', { class: 'cartridge__tagline' }, mod.tagline),
    mark ? h('span', { class: 'cartridge__mark' }, mark) : null,
  );
}
