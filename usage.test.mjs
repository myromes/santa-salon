import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createUsageTracker } from './js/usage.js';
import worker from './worker.mjs';

const db = new DatabaseSync(':memory:');
for (const file of ['schema.sql', 'weekly.sql']) db.exec(readFileSync(file, 'utf8'));
const env = {USAGE: {prepare: sql => ({bind: (...args) => ({run: () => db.prepare(sql).run(...args)})})}};
const origin = 'https://santasalon.com';
async function post(data, source = origin) {
  const body = JSON.stringify(data);
  const headers = {origin: source, 'Content-Type':'application/json','Content-Length':String(body.length)};
  return (await worker.fetch(new Request(origin+'/api/usage',{method:'POST',headers,body}),env)).status;
}
assert.equal(await post(['opens','unrecognized']),400);
assert.equal(await post(['opens'],'https://example.org'),403);
assert.equal(await post(['x'.repeat(600)]),413);
assert.equal(await post(['opens','opens']),204);
const target = new EventTarget();
target.visibilityState = 'hidden';
const sent = [];
const track = createUsageTracker((path,opts) => {
  sent.push(JSON.parse(opts.body));
  return Promise.reject(Error('offline'));
},target,{});
track('opens');
track('played','trim','scissors');
track('trim','scissors','invalid');
target.dispatchEvent(new Event('visibilitychange'));
track('selfies','trim');
target.dispatchEvent(new Event('visibilitychange'));
for (const nav of [{globalPrivacyControl:true},{doNotTrack:'1'}]) {
  createUsageTracker(() => sent.push('unexpected'),target,nav)('opens');
}
target.dispatchEvent(new Event('visibilitychange'));
assert.deepEqual(sent,[['opens','played','trim','scissors'],['selfies']]);
for (const batch of sent) assert.equal(await post(batch),204);
const result = db.prepare('SELECT * FROM last_7_days').get();
assert.equal(result.opens,2);
assert.equal(result.trim,1);
assert.equal(result.play_pct,50);
assert.equal(result.selfie_pct,50);
console.log('Usage checks passed');
