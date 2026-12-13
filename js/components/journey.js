import { h } from '../lib/dom.js';

// The post's route: highlights each stop in turn. Timers are cleared when the page redraws.
const STEP_MS = 1400;
let timer = null;

export function stopJourney() {
  clearInterval(timer);
  timer = null;
}

export function renderJourney(mod) {
  const stopEls = mod.stops.map((stop) =>
    h('li', { class: 'stop' }, h('span', { class: 'stop__place' }, stop.place)));
  const caption = h('p', { class: 'caption', 'aria-live': 'polite' }, 'Press send to start the journey.');
  const button = h('button', { class: 'button', type: 'button', onclick: () => run() }, 'Send a post');

  function run() {
    stopJourney();
    let step = 0;
    const show = () => {
      stopEls.forEach((el, i) => el.classList.toggle('is-active', i === step));
      caption.textContent = mod.stops[step].caption;
    };
    show();
    timer = setInterval(() => {
      step += 1;
      if (step < mod.stops.length) return show();
      stopJourney();
      stopEls.forEach((el) => el.classList.remove('is-active'));
      caption.textContent = mod.finale;
    }, STEP_MS);
  }

  return h('div', { class: 'journey' },
    h('ol', { class: 'route', 'aria-label': 'Route of a post' }, stopEls),
    button,
    caption,
  );
}
