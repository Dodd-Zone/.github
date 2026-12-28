// Which core a pack is tested against. Offline: the tag list is a fixture.
import assert from 'node:assert/strict';
import { coreRef } from '../actions/pack-setup/core-ref.mjs';

const tags = () => ['v0.59.0', 'v0.60.0', 'v0.61.0', 'v0.66.0', 'v0.66.2', 'v0.66.10', 'v0.67.0', 'v0.68.0-rc.1']
  .map((t) => `0000\trefs/tags/${t}`).join('\n');
const none = () => assert.fail('the tag list is not needed');
const range = (r) => `host:\n  core: "${r}"\n`;
const pack = range('>=0.60.0 <0.67.0');
const sha = 'a'.repeat(40);
const ref = (...args) => coreRef(...args).ref;

assert.equal(ref(pack, 'oldest', '', tags), 'v0.60.0');
assert.equal(ref(pack, 'newest', '', tags), 'v0.66.10', 'versions compare as numbers, and the upper bound is outside');
assert.equal(ref(range('>=0.60.0 <0.68.0'), 'newest', '', tags), 'v0.67.0');
assert.throws(() => coreRef(range('>=0.62.0 <0.67.0'), 'newest', '', tags), /no core tag v0\.62\.0/);
assert.throws(() => coreRef(range('^0.60.0'), 'oldest', '', tags), /host\.core/);

assert.deepEqual(coreRef(pack, 'v0.64.1', '', none), { ref: 'v0.64.1', checkout: 'refs/tags/v0.64.1' });
assert.deepEqual(coreRef(pack, sha, sha, none), { ref: sha, checkout: sha });
for (const bad of ['', 'main', 'stage', 'v0.64', 'v0.64.0-rc.1', 'refs/pull/1/head', 'v0.64.0\nref=main', sha]) {
  assert.throws(() => coreRef(pack, bad, '', none), /not oldest, newest or a core release tag/, bad);
}
assert.throws(() => coreRef(pack, sha, 'b'.repeat(40), none), /not oldest/, 'only the reviewed commit itself');
assert.throws(() => coreRef(pack, 'main', 'main', none), /not oldest/, 'a candidate is a full commit SHA');
console.log('core-ref selftest: ok');
