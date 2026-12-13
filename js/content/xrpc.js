export default {
  id: 'xrpc',
  title: 'XRPC',
  tagline: 'Apps call hosts over plain HTTPS, using method names from Lexicons.',
  blurb: 'XRPC is the API layer. Reads are GET requests and writes are POST requests. Any compliant server can answer the same calls.',
  facts: [
    'Reads: GET /xrpc/<NSID>. Writes: POST, such as com.atproto.repo.createRecord.',
    'Users sign in with OAuth. Servers call each other with short-lived signed tokens.',
    'The atproto-proxy header routes a call to another service, such as an AppView or labeler.',
  ],
  quiz: {
    q: 'Which HTTP method do XRPC writes use?',
    options: ['GET', 'POST', 'DELETE', 'PATCH'],
    answer: 1,
    why: 'Writes are called procedures and are sent as POST. Reads are GET.',
  },
};
