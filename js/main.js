// Entry point. Sets the season's inks, draws the shelf and the screen, and redraws on each hash change.
import { watchRoute } from './lib/router.js';
import { currentSeason } from './lib/season.js';
import { visit, onChange } from './lib/state.js';
import { order, modules } from './content/index.js';
import { renderShelf } from './components/shelf.js';
import { renderScreen, renderWelcome } from './components/screen.js';
import { renderReference } from './components/reference.js';
import { stopJourney } from './components/journey.js';

document.documentElement.dataset.season = currentSeason();
document.getElementById('reference').replaceChildren(renderReference());

const app = document.getElementById('app');
let current = null;
let shelfEl = null;

function draw({ focus = false } = {}) {
  stopJourney();
  shelfEl = renderShelf(order, current?.id ?? null);
  const screenEl = current ? renderScreen(current, order) : renderWelcome();
  app.replaceChildren(shelfEl, screenEl);
  if (focus) screenEl.querySelector('h2')?.focus();
}

// A quiz answer only refreshes the shelf, so the focused answer button keeps its focus.
onChange(() => {
  const next = renderShelf(order, current?.id ?? null);
  shelfEl.replaceWith(next);
  shelfEl = next;
});

watchRoute((slug, { first }) => {
  current = slug && modules.has(slug) ? modules.get(slug) : null;
  if (current) visit(current.id);
  draw({ focus: !first });
});
