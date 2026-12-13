// Shelf order. To add a cartridge, write its file and list it here.
import origin from './origin.js';
import identity from './identity.js';
import repo from './repo.js';
import lexicons from './lexicons.js';
import xrpc from './xrpc.js';
import firehose from './firehose.js';
import appviews from './appviews.js';
import journey from './journey.js';
import labels from './labels.js';
import signin from './signin.js';
import moving from './moving.js';
import privacy from './privacy.js';

export const order = [origin, identity, repo, lexicons, xrpc, firehose, appviews, journey, labels, signin, moving, privacy];
export const modules = new Map(order.map((mod) => [mod.id, mod]));
