export default {
  id: 'lexicons',
  title: 'Lexicons',
  tagline: 'Shared schemas that give records and methods agreed names.',
  blurb: 'A Lexicon defines a record type or an API method, so every app reads the same shape of data. Its name is an NSID, like app.bsky.feed.post.',
  facts: [
    'An NSID is a namespaced identifier: the owner’s domain written backwards, then a name.',
    'Each Lexicon declares one main type: record, query, procedure, subscription, permission-set or space.',
    'Domain owners prove control with a DNS TXT record at _lexicon.<reversed authority>.',
  ],
  quiz: {
    q: 'In app.bsky.feed.post, where does “app.bsky” come from?',
    options: ['The Bluesky domain, written backwards', 'The post’s timestamp', 'A DID method', 'The relay’s address'],
    answer: 0,
    why: 'bsky.app written backwards is app.bsky. The rest of the name identifies the record.',
  },
};
