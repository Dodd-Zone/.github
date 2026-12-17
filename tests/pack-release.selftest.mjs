// Run with Node 24+. Exercise the actual inline publisher with an in-memory
// filesystem and GitHub API. No GitHub runner, network, secrets or real uploads.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';

const workflow = fs.readFileSync(new URL('../.github/workflows/pack-release.yml', import.meta.url), 'utf8');
const build = fs.readFileSync(new URL('../.github/workflows/pack-build.yml', import.meta.url), 'utf8');
const publish = workflow.split('\n  publish:\n')[1];
assert(workflow.includes('uses: $/.github/workflows/pack-build.yml'));
assert(!workflow.includes('uses: ./'));
{
  // The core-commit guard: exactly behind or identical, fails closed, never soft-fails.
  const step = build.split('- name: Require the core commit on Dodd-Zone/dodd main or stage')[1]?.split('\n      - ')[0] ?? '';
  assert.match(step, /compare\/\$branch\.\.\.\$CORE\?per_page=1/);
  const accepted = [...step.matchAll(/"\$status" == (\w+)/g)].map((m) => m[1]).sort();
  assert.deepEqual(accepted, ['behind', 'identical']);
  assert.match(step, /then exit 0; fi/);
  assert.match(step, /\n\s+exit 1\s*$/);
  assert(!step.includes('continue-on-error'), 'the core-commit guard must not soft-fail');
  assert(!/\|\|\s*exit 0|\|\|\s*true\s*$/m.test(step.replace('--jq .status 2>&1 || true)"', '')), 'no other soft exits');
}
assert(build.indexOf('Require the core commit') < build.indexOf('repository: Dodd-Zone/dodd'), 'the core commit is checked before core is checked out');
assert(!build.includes(': write'));
assert(!publish.includes('actions/checkout'));
assert(!workflow.includes('secrets.'));
assert.match(publish, /if: github.event_name == 'release' && github.event.action == 'published'/);
assert.match(build, /id: transfer\s+if: github.event_name == 'release'/);
for (const [, action] of (build + publish).matchAll(/uses: (\S+)/g)) assert.match(action, /@[0-9a-f]{40}$/);
const inline = publish.split("<<'JS'\n")[1].split('\n          JS\n')[0].replace(/^          import .*;$/gm, '');
const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor;
const run = new AsyncFunction('process', 'fs', 'assert', 'createHash', 'fetch', inline);
const repo = 'Dodd-Zone/dodd-pack-github';
const commit = 'a'.repeat(40);
const tag = 'v1.2.3';
const name = 'dodd-pack-github';
const tar = name + '-1.2.3.tar.gz';
const side = name + '-1.2.3.dodd-release.json';
const hash = (b) => createHash('sha256').update(b).digest('hex');
async function exercise(fault, upload = true) {
  const m = { schema: 'dodd.release/1', kind: 'pack', repo, name, tag, version: '1.2.3',
    commit: fault === 'commit' ? 'b'.repeat(40) : commit, artifact: tar, platform: null, arch: null };
  const files = { [tar]: Buffer.from('opaque'), [side]: Buffer.from(JSON.stringify(m)) };
  files.SHA256SUMS = Buffer.from([tar, side].map((f) => hash(files[f]) + '  ' + f + '\n').join(''));
  if (fault === 'extra') files.extra = Buffer.alloc(0);
  if (fault === 'tamper') files[tar] = Buffer.alloc(1);
  const uploaded = fault === 'preexisting' ? [{ name: 'SHA256SUMS' }] : [];
  const release = { id: 123, tag_name: tag, published_at: '2026-01-01', draft: false, prerelease: false, assets: uploaded };
  const event = { action: 'published', repository: { full_name: repo }, release };
  const local = {
    readdirSync: () => Object.keys(files), lstatSync: () => ({ isFile: () => true }),
    readFileSync: (p) => p === 'event' ? JSON.stringify(event) : files[p.slice(7)],
  };
  let checks = 0;
  const writes = [];
  async function api(url, { method, body, redirect }) {
    assert.equal(redirect, 'error');
    if (method === 'POST') {
      const file = new URL(url).searchParams.get('name');
      assert.equal(url, 'https://uploads.github.com/repos/' + repo + '/releases/123/assets?name=' + file);
      assert.deepEqual(body, files[file]);
      writes.push(file);
      uploaded.push({ name: file }); // the live release lists what this run already uploaded
      return { status: 201, json: () => ({ name: file, state: 'uploaded', digest: 'sha256:' + hash(body) }) };
    }
    const prefix = 'https://api.github.com/repos/' + repo + '/';
    assert(url.startsWith(prefix));
    const reply = (data) => ({ status: 200, json: () => data });
    const sha = 'c'.repeat(40);
    switch (url.slice(prefix.length)) {
      case 'releases/tags/' + tag:
        checks++;
        return reply({ ...release, id: fault === 'recreated' ? 124 : 123, draft: fault === 'draft', prerelease: fault === 'pre' });
      case 'git/ref/tags/' + tag:
        return reply({ object: fault === 'light' ? { type: 'commit', sha: commit } : { type: 'tag', sha } });
      case 'git/tags/' + sha:
        return reply({ object: { type: 'commit', sha: fault === 'tag' || (fault === 'moved' && checks > 1) ? sha : commit } });
      case 'compare/refs/heads/main...' + commit + '?per_page=1':
        return reply({ status: fault === 'ahead' ? 'ahead' : 'behind', merge_base_commit: { sha: fault === 'base' ? sha : commit } });
      default: throw Error('unexpected endpoint');
    }
  }
  const env = { GITHUB_EVENT_PATH: 'event', GITHUB_REPOSITORY: repo, GITHUB_REF: 'refs/tags/' + tag, GITHUB_SHA: commit };
  const result = run({ env, argv: upload ? ['node', 'publish', 'upload'] : [] }, local, assert, createHash, api);
  if (fault && fault !== 'light') await assert.rejects(result, assert.AssertionError);
  else await result;
  return writes;
}
assert.deepEqual(await exercise(null, false), []);
for (const good of [null, 'light']) assert.deepEqual(await exercise(good), [tar, side, 'SHA256SUMS']);
for (const fault of ['extra', 'tamper', 'commit', 'recreated', 'draft', 'pre', 'tag', 'ahead', 'base', 'preexisting']) {
  assert.deepEqual(await exercise(fault), []);
}
assert.deepEqual(await exercise('moved'), [tar, side]);
console.log('ok: release guards, permissions, pinned actions, annotated/lightweight tags and checksum last');
