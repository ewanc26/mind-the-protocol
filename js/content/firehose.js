export default {
  id: 'firehose',
  title: 'Firehose',
  tagline: 'Relays turn every host’s changes into one live stream.',
  blurb: 'A relay collects changes from many hosts and republishes them as one stream, the firehose. Relays keep no long history, so your repo stays the source of truth.',
  facts: [
    'The firehose is com.atproto.sync.subscribeRepos, a public WebSocket stream.',
    'Its events include commit, sync, identity and account.',
    'Jetstream is a lighter JSON stream, for apps that only want some collections.',
  ],
  quiz: {
    q: 'What does a relay keep?',
    options: ['Every post, forever', 'A live stream, with no long-term archive', 'Your password', 'Only DID documents'],
    answer: 1,
    why: 'Relays pass changes along. Repos are the record of what happened.',
  },
};
