export default {
  id: 'moving',
  title: 'Moving house',
  tagline: 'Change hosts and keep your DID and your follows.',
  blurb: 'Migration moves your repo to a new PDS. The new host imports your data, then your DID is pointed at it.',
  facts: [
    'The new host imports your repo, blobs and preferences into a deactivated account.',
    'A PLC update, signed with a rotation key, points your DID at the new host.',
    'Then the new account is activated and the old one deactivated.',
    'Your handle must also verify against the new host.',
  ],
  quiz: {
    q: 'What changes when you move to a new PDS?',
    options: ['Your DID', 'Your follows', 'The PDS endpoint in your DID document', 'Your repo’s history'],
    answer: 2,
    why: 'Your DID stays put. Only the host it points to changes.',
  },
};
