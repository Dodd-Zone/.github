// Which core a pack is tested against. Offline: the tag list is a fixture.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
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

// The real checkout step of action.yml, with two made-up repositories instead of GitHub.
const actionDir = path.join(import.meta.dirname, '../actions/pack-setup');
const script = fs.readFileSync(path.join(actionDir, 'action.yml'), 'utf8').replaceAll('\r\n', '\n')
  .split('- name: Check out the pack and the core\n')[1].split('run: |\n')[1].split(/\n {4}\S/)[0].replace(/^ {8}/gm, '');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'pack-setup-'));
const env = { ...process.env, GIT_CONFIG_GLOBAL: path.join(work, 'gitconfig'), GIT_CONFIG_NOSYSTEM: '1' };
fs.writeFileSync(env.GIT_CONFIG_GLOBAL, '[user]\n\tname = t\n\temail = t@example.com\n');
function repository(name, file, text) {
  const dir = path.join(work, 'server', name);
  fs.mkdirSync(dir, { recursive: true });
  const git = (...a) => execFileSync('git', a, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  if (!fs.existsSync(path.join(dir, '.git'))) git('init', '-q');
  fs.writeFileSync(path.join(dir, file), text);
  git('add', '.');
  git('commit', '-qm', text);
  return git;
}
const packHead = repository('Dodd-Zone/pack', 'dodd.pack.yaml', pack)('rev-parse', 'HEAD');
const core = repository('Dodd-Zone/dodd', 'package.json', '{"version":"0.64.0"}');
core('tag', 'v0.64.0');
core('tag', 'v0.64.1'); // a tag on the wrong commit
const coreHead = core('rev-parse', 'HEAD');
function checkout(wanted, candidate = '') {
  const cwd = fs.mkdtempSync(path.join(work, 'job-'));
  return spawnSync('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', script], { cwd, encoding: 'utf8', env: { ...env,
    CORE: wanted, CANDIDATE: candidate, GITHUB_SERVER_URL: pathToFileURL(path.join(work, 'server')).href,
    GITHUB_REPOSITORY: 'Dodd-Zone/pack', GITHUB_SHA: packHead, GITHUB_OUTPUT: path.join(cwd, 'out'), GITHUB_ACTION_PATH: actionDir } });
}
let job = checkout('v0.64.0');
assert.equal(job.status, 0, job.stderr);
job = checkout(coreHead, coreHead);
assert.equal(job.status, 0, job.stderr);
job = checkout('v0.64.1');
assert.equal(job.status, 1, 'a core with another version than its tag');
assert.match(job.stderr, /wanted refs\/tags\/v0\.64\.1, got refs\/tags\/v0\.64\.0/);
fs.rmSync(work, { recursive: true, force: true });
console.log('core-ref selftest: ok');
