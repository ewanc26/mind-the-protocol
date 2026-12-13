import { h } from '../lib/dom.js';
import { renderQuiz } from './quiz.js';
import { renderJourney } from './journey.js';

// The screen that boots when a cartridge is inserted.
export function renderScreen(mod, order) {
  const index = order.indexOf(mod);
  const next = order[index + 1];
  return h('section', { class: 'screen-wrap', 'aria-labelledby': 'screen-title' },
    h('article', { class: 'screen' },
      h('p', { class: 'hud' }, `Cartridge ${String(index + 1).padStart(2, '0')} · loaded`),
      h('h2', { id: 'screen-title', tabindex: '-1' }, mod.title),
      h('p', { class: 'tagline' }, mod.tagline),
      h('p', { class: 'blurb' }, mod.blurb),
      mod.stops ? renderJourney(mod) : null,
      h('ul', { class: 'facts' }, mod.facts.map((fact) => h('li', {}, fact))),
      mod.note ? h('p', { class: 'note' }, mod.note) : null,
      renderQuiz(mod),
      h('nav', { class: 'pager', 'aria-label': 'Cartridges' },
        h('a', { href: '#/' }, '← Shelf'),
        next ? h('a', { href: `#/${next.id}` }, `Next: ${next.title} →`) : null,
      ),
    ),
  );
}

// Shown on the shelf page before any cartridge is inserted.
export function renderWelcome() {
  return h('section', { class: 'screen-wrap', 'aria-labelledby': 'welcome-title' },
    h('div', { class: 'screen screen--idle' },
      h('h2', { id: 'welcome-title', tabindex: '-1' }, 'Insert a cartridge'),
      h('p', {}, 'Each one covers a single part of AT Protocol. Start with Origin, or go straight to Identity.'),
    ),
  );
}
