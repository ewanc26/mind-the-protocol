// Hash routes only: #/ is the shelf, #/<slug> is one cartridge. Unknown slugs fall back to the shelf.
export function currentSlug(hash = window.location.hash) {
  return hash.replace(/^#\/?/, '').split('/')[0] || null;
}

export function watchRoute(callback) {
  let first = true;
  const run = () => {
    callback(currentSlug(), { first });
    first = false;
  };
  window.addEventListener('hashchange', run);
  run();
}
