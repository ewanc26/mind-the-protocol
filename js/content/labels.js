export default {
  id: 'labels',
  title: 'Labels',
  tagline: 'Signed notes about content, from labellers you choose to trust.',
  blurb: 'A label is a signed statement about a post or account: what it applies to, its value (such as !takedown), when it was made, and who signed it. Anyone can run a labeller.',
  facts: [
    'Labellers are declared as services in their DID document.',
    'A label can be negated later, so a moderation decision can be reversed.',
    'Moderation is layered: subscribe to several labellers, or to none.',
  ],
  quiz: {
    q: 'Who decides which labellers an app listens to?',
    options: ['Nobody; labels are global', 'The app and its users', 'The PDS, always', 'The relay'],
    answer: 1,
    why: 'Labels are opt-in, so trust is layered rather than fixed.',
  },
};
