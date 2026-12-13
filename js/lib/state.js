// Memory only. Tiles keep no storage, so played cartridges and quiz answers reset on reload.
const played = new Set();
const answers = new Map();
const listeners = new Set();

export const visit = (id) => played.add(id);
export const wasVisited = (id) => played.has(id);
export const chosenFor = (id) => answers.get(id) ?? null;

// The first answer to a cartridge's quiz counts.
export function recordChoice(id, index) {
  if (answers.has(id)) return;
  answers.set(id, index);
  listeners.forEach((fn) => fn());
}

export function onChange(fn) {
  listeners.add(fn);
}
