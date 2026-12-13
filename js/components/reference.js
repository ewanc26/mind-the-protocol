import { h } from '../lib/dom.js';
import { manual } from '../content/manual.js';
import { credits } from '../content/credits.js';

// The manual and the credits, both closed by default.
export function renderReference() {
  return h('div', { class: 'reference' },
    h('details', {},
      h('summary', {}, 'Manual: the words, in brief'),
      h('dl', { class: 'manual' }, manual.flatMap((entry) => [
        h('dt', {}, entry.term),
        h('dd', {}, entry.meaning),
      ])),
    ),
    h('details', {},
      h('summary', {}, 'Credits and sources'),
      h('ul', { class: 'credits' }, credits.map((c) => h('li', {},
        h('a', { href: c.url }, c.label),
        ` · ${c.note}`,
      ))),
    ),
  );
}
