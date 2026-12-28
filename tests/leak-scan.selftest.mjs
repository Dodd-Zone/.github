// Runs the real steps of leak-scan.yml on small made-up packs, and checks the pins of every workflow here.
// CORE_REPO: where the core is fetched from (default: GitHub). No secret is needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';

const root = path.join(import.meta.dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8').replaceAll('\r\n', '\n');

// 1. Every action named here is pinned to a full commit; ./ and $/ are this repository.
const workflows = fs.readdirSync(path.join(root, '.github/workflows')).map((f) => '.github/workflows/' + f);
for (const file of [...workflows, 'actions/pack-setup/action.yml']) {
  for (const [, use] of read(file).matchAll(/^\s*(?:- )?uses:\s*(\S+)/gm)) {
    if (!/^(\.|\$)\//.test(use)) assert.match(use, /@[0-9a-f]{40}$/, `${file}: ${use}`);
  }
}

// 2. The scan itself.
const yaml = read('.github/workflows/leak-scan.yml');
const step = (name) => {
  const text = yaml.split(`- name: ${name}\n`)[1]?.split(/\n      - /)[0];
  assert(text, name);
  return { text, run: text.split('run: |\n')[1].split('\n').map((l) => l.slice(10)).join('\n') };
};
const scanStep = step('Leak scan');
const pinStep = step('Our own pins are reviewed commits');
// What GitHub fills in can't run here, so these lines are compared whole.
const has = (text, line) => assert(text.split('\n').some((l) => l.trim() === line), line);
has(scanStep.text, 'LEAK_SCAN_DENYLIST: ${{ secrets.LEAK_SCAN_DENYLIST }}');
has(scanStep.text, "FOREIGN: ${{ github.event_name == 'pull_request' && (github.event.pull_request.head.repo.full_name != github.repository || github.event.pull_request.user.login == 'dependabot[bot]') }}");
has(pinStep.text, 'GH_TOKEN: ${{ github.token }}');
has(pinStep.text, 'TARGET: ${{ github.base_ref || github.ref_name }}');
// The pack comes as it was pushed, with its whole history and without a key left behind.
assert(yaml.includes(`        with:
          path: pack
          fetch-depth: 0
          persist-credentials: false
      - `), 'the checkout of the pack');
assert(!/^\s+(if|continue-on-error):/m.test(yaml), 'no step is skipped or forgiven');

const work = fs.mkdtempSync(path.join(os.tmpdir(), 'leak-scan-'));
const git = (cwd, ...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...a], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const commit = /repository: Dodd-Zone\/dodd\n\s+ref: ([0-9a-f]{40})/.exec(yaml)?.[1];
assert(commit, 'the scanner is pinned to a full commit');
fs.mkdirSync(path.join(work, 'core'));
git(path.join(work, 'core'), 'init', '-q');
git(path.join(work, 'core'), 'fetch', '-q', '--depth', '1', process.env.CORE_REPO ?? 'https://github.com/Dodd-Zone/dodd', commit);
git(path.join(work, 'core'), 'checkout', '-q', '--detach', 'FETCH_HEAD');

function pack(...versions) {
  const dir = path.join(work, 'pack');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(path.join(dir, '.github/workflows'), { recursive: true });
  git(dir, 'init', '-q');
  for (const files of versions) {
    for (const [f, t] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
      fs.writeFileSync(path.join(dir, f), t);
    }
    git(dir, 'add', '.');
    git(dir, 'commit', '-qm', 'x');
  }
}
const clean = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('LEAK_SCAN')));
const run = (script, env) => spawnSync('bash', ['-e', '-c', script], { cwd: work, encoding: 'utf8', env: { ...clean, ...env } });
const term = 'zorblaxcorp';
function scan(expected, what, { list = term, foreign = 'false' } = {}) {
  const r = run(scanStep.run, { LEAK_SCAN_DENYLIST: list, FOREIGN: foreign });
  assert.equal(r.status === 0 ? 'green' : 'red', expected, `${what}: ${r.stdout}${r.stderr}`);
  assert(!/Cannot find|ERR_MODULE/.test(r.stderr), r.stderr);
  if (expected === 'green' && list) assert.match(r.stdout, /denylist: [1-9]\d* term/);
}
const word = { 'a.md': `made by ${term}\n` };
const empty = { 'a.md': 'hello\n' };
pack(empty);
scan('green', 'clean');
scan('red', 'the list is missing', { list: '' });
scan('green', 'the list is missing in a fork', { list: '', foreign: 'true' });
pack(word);
scan('red', 'a listed word');
pack(word, empty);
scan('red', 'a listed word in an old version only');
for (const key of ['glp' + 'at-A1b2C3d4E5f6G7h8I9j0', 'gh' + 's_123456_ey' + 'JhbGciOiJSUzI1NiJ9.eyJpc3MiOiIxMjM0NTY3In0.' + 'aB3'.repeat(12)]) {
  pack({ 'a.md': key + '\n' });
  scan('red', 'a made-up key ' + key.slice(0, 4));
  scan('red', 'a made-up key in a fork ' + key.slice(0, 4), { list: '', foreign: 'true' });
}

// 3. The pin check, with a stand-in for gh: "a…" is on main, "b…" only on stage, "d…" is the head of stage, all others nowhere.
const bin = path.join(work, 'bin');
fs.mkdirSync(bin);
fs.writeFileSync(path.join(bin, 'gh'), '#!/bin/bash\ncase "$2" in *main...aaaa*|*stage...aaaa*|*stage...bbbb*) echo behind;; *stage...dddd*) echo identical;; *) echo diverged;; esac\n', { mode: 0o755 });
function pin(expected, sha, target, { repo = 'Dodd-Zone/dodd-pack-github', files = {} } = {}) {
  pack({ '.github/workflows/ci.yml': sha ? `      - uses: Dodd-Zone/.github/actions/pack-setup@${sha} # note\n` : 'on: push\n', ...files });
  const r = run(`PATH="$(cd bin && pwd):$PATH"\n${pinStep.run}`, { TARGET: target, GITHUB_REPOSITORY: repo });
  assert.equal(r.status === 0 ? 'green' : 'red', expected, `pin ${sha} for ${target}: ${r.stdout}${r.stderr}`);
}
const [onMain, onStage, foreign, stageHead] = ['a', 'b', 'c', 'd'].map((c) => c.repeat(40));
pin('green', onMain, 'main');
pin('green', onStage, 'stage');
pin('red', onStage, 'main');
pin('red', foreign, 'stage');
pin('red', 'main', 'stage');
pin('green', stageHead, 'stage');
pin('red', onMain.slice(0, 7), 'stage');
// One good pin doesn't cover another, wherever and however it is written.
const other = 'dodd-zone/.github/actions/x@evil';
pin('red', onMain, 'stage', { files: { '.github/workflows/z.yml': `      - uses: ${other}\n` } });
pin('red', onMain, 'stage', { files: { '.github/workflows/z.yml': `steps: [{"uses":"${other}"},{"uses":"Dodd-Zone/.github/actions/x@${onMain}"}]\n` } });
for (const f of ['actions/x/action.yml', 'actions/x/action.yaml', '.github/workflows/prüfung 1.yml']) pin('red', onMain, 'stage', { files: { [f]: `    - uses: ${other}\n` } });
pin('red', onMain, 'stage', { files: { '.github/workflows/z.yml': '    - uses: Dodd-Zone/.github/actions/x@0\n' } }); // sorts before the good one
pin('green', onMain, 'main', { files: { '.github/workflows/z.yml': `steps: [{uses: Dodd-Zone/.github/actions/x@${onMain}}]\n` } });
pin('red', '', 'stage');
pin('green', '', 'stage', { repo: 'Dodd-Zone/.github' });
fs.rmSync(work, { recursive: true, force: true });
console.log('leak-scan selftest: ok');
