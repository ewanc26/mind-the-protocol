// Cartridge 08: the one module that draws a route, following a post through the network.
export default {
  id: 'journey',
  title: 'Send a post',
  tagline: 'Follow one post from your app to a friend’s screen.',
  blurb: 'Press send and watch the post travel. Each stop is a real role in the network.',
  facts: [
    'Copies travel around the network. Your repo stays the source of truth.',
    'Each stop either writes a signed record or passes one on.',
  ],
  stops: [
    { place: 'Your app', caption: 'You tap Post. The app writes a record into your repo.' },
    { place: 'Your PDS', caption: 'Your PDS signs a new commit that includes the post.' },
    { place: 'Relay', caption: 'The relay spots the change and sends it down the firehose.' },
    { place: 'AppView', caption: 'The AppView indexes the post for timelines and search.' },
    { place: 'Friend’s app', caption: 'Their app checks the signature against your DID document, then shows the post.' },
  ],
  finale: 'Delivered. Your friend saw a copy. The original still lives in your repo.',
  quiz: {
    q: 'Which stop indexes posts so timelines and search work?',
    options: ['Your app', 'Your PDS', 'The relay', 'An AppView'],
    answer: 3,
    why: 'AppViews index the network for apps. Relays only stream changes.',
  },
};
