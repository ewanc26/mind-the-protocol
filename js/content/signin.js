export default {
  id: 'signin',
  title: 'Sign-in',
  tagline: 'Apps sign you in without ever seeing your password.',
  blurb: 'The atproto OAuth profile builds on OAuth 2.1, with PKCE, pushed authorisation requests (PAR) and DPoP, so each token is tied to one key. Some parts are still drafts.',
  facts: [
    'Scopes are narrow: repo: for records, blob: for files, account: for settings.',
    'DPoP binds each token to a key, so a stolen token alone is not enough.',
    'An app’s client ID is a URL that serves its metadata.',
  ],
  quiz: {
    q: 'What does DPoP do?',
    options: ['Encrypts your posts', 'Binds each token to a key', 'Shows your password to the app', 'Speeds up the relay'],
    answer: 1,
    why: 'A token only works with the key it was issued to.',
  },
};
