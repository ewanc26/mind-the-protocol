export default {
  id: 'privacy',
  title: 'Privacy & Spaces',
  tagline: 'Public means public. Spaces is the design for private data.',
  blurb: 'Repository data is public, and relays copy it, so keep secrets out. Spaces is the permissioned-data design for sharing with a chosen group.',
  facts: [
    'Spaces uses access control, not end-to-end encryption.',
    'Alpha opened on 20 August 2026. Public beta has been open since 1 December 2026.',
    'Space data lives on participants’ hosts, off the firehose. The spec is still changing.',
  ],
  quiz: {
    q: 'How does Spaces protect private data?',
    options: ['End-to-end encryption', 'Access control, not encryption', 'A blockchain', 'A VPN'],
    answer: 1,
    why: 'Spaces decides who may read the data. It does not scramble the content.',
  },
};
