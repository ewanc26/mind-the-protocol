export default {
  id: 'appviews',
  title: 'AppViews & feeds',
  tagline: 'Indexers that give apps their timelines, search and custom feeds.',
  blurb: 'An AppView indexes the network so apps can show timelines, search and notifications quickly. Bluesky runs a public AppView, and anyone can build one.',
  facts: [
    'A feed generator returns an ordered list of post URIs, through app.bsky.feed.getFeedSkeleton.',
    'The AppView then fills in the details for each post.',
    'Anyone can publish a custom feed, not only the app’s own.',
  ],
  quiz: {
    q: 'What does a feed generator send back?',
    options: ['Full posts', 'A skeleton of post URIs', 'Your password', 'A video file'],
    answer: 1,
    why: 'The AppView turns that skeleton into full posts.',
  },
};
