export default {
  id: 'repo',
  title: 'Repo',
  tagline: 'Your posts live in a signed repository on your PDS.',
  blurb: 'Your PDS, or Personal Data Server, hosts your repo: a Merkle tree of records, with a signed snapshot taken on every change. Anyone can check the data is intact.',
  facts: [
    'Records have addresses like at://DID/collection/record-key.',
    'Images and video are blobs, stored separately and referenced by hash.',
    'You can export a whole repo as one CAR file, and move it between hosts.',
  ],
  quiz: {
    q: 'Where does your repo live?',
    options: ['Only on Bluesky’s servers', 'On your PDS, which you can move', 'On the relay', 'In a blockchain'],
    answer: 1,
    why: 'Your PDS holds the repo. Relays only stream copies of changes.',
  },
};
