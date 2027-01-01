// Proves that a worker is yours, asks for one private task and prints it. Needs Node.js 22 or later and worker.pem beside it.
//   node lease.mjs WORKER_ID MANIFEST_VERSION
import { createHash, createPrivateKey, randomBytes, sign } from 'node:crypto';
import { readFileSync } from 'node:fs';

const [workerId, version, origin = 'https://app.runwick.ai'] = process.argv.slice(2);
const key = createPrivateKey(readFileSync('worker.pem'));
const signed = (text) => sign(null, Buffer.from(text), key).toString('hex');
const post = async (path, body, token) => {
  const response = await fetch(origin + '/api/external/' + workerId + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...(token && { authorization: 'Bearer ' + token }) },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(response.status + ' ' + (await response.json()).error);
  return response.json();
};

// 1. Prove that the worker is yours.
const manifestVersion = Number(version);
const { proofMessage } = await post('/proof', { action: 'challenge', manifestVersion });
const { token } = await post('/proof', { action: 'verify', manifestVersion, signature: signed(proofMessage) });

// 2. Ask for one private task.
const nonce = randomBytes(16).toString('hex');
const issuedAt = Math.floor(Date.now() / 1000);
const tokenSha256 = createHash('sha256').update(token).digest('hex');
const lease = JSON.stringify(['agent-zero-external-lease-v1', workerId, manifestVersion, tokenSha256, nonce, issuedAt]);
console.log(await post('/challenge', { nonce, issuedAt, signature: signed(lease), privateOnly: true }, token));
