// Cartridge 02: accounts, DIDs, handles and the keys that control them (the old keys section is merged in here).
export default {
  id: 'identity',
  title: 'Identity',
  tagline: 'Your permanent ID is a DID. Your handle just points at it.',
  blurb: 'Every account has a DID, a permanent identifier. Most use the did:plc method, whose history is a chain of signed operations in the PLC directory. Rotation keys in that record control who may change it.',
  facts: [
    'A did:plc ID comes from a hash of the account’s first signed operation.',
    'Up to five rotation keys, ranked. A higher key can undo a lower key’s change within 72 hours.',
    'A handle is checked by a DNS TXT record at _atproto.<handle>, or a file at /.well-known/atproto-did.',
    'Failed checks show as handle.invalid. Tombstoning retires a DID for good; deactivating an account is reversible.',
  ],
  note: 'Reported, not confirmed: a Swiss association is preparing to take over day-to-day running of the PLC directory.',
  quiz: {
    q: 'When you change your handle, which identifier stays the same?',
    options: ['Your handle', 'Your display name', 'Your DID', 'Your email address'],
    answer: 2,
    why: 'Handles point at a DID, so you can rename without losing your identity.',
  },
};
