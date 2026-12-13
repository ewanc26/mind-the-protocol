// Cartridge 01: where it came from. Early history comes from secondary sources.
export default {
  id: 'origin',
  title: 'Origin',
  tagline: 'Built inside one company, then opened up for anyone to build on.',
  blurb: 'AT Protocol began as an in-house project at Twitter. Bluesky, the best-known app on it, was built by Bluesky Social PBC. An IETF working group was chartered in 2026 to standardise it.',
  facts: [
    '2019: work starts in-house at Twitter.',
    '2021: Bluesky Social PBC is formed.',
    'Oct 2022: renamed AT Protocol. Feb 2023: invite-only beta.',
    '6 Feb 2024: public sign-ups open. 2026: IETF working group chartered.',
  ],
  note: 'Other apps: Tangled, Leaflet, Skylight, WhiteWind, Smoke Signal and Graysky. Early history comes from secondary sources, not atproto.com. Compared with ActivityPub, your identity does not depend on a server, and you can move servers and keep your follows.',
  quiz: {
    q: 'Where did AT Protocol begin?',
    options: ['A public blockchain', 'An in-house project at Twitter', 'An IETF working group', 'A university lab'],
    answer: 1,
    why: 'Work started inside Twitter in 2019, before Bluesky Social PBC was formed.',
  },
};
