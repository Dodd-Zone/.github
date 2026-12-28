#!/usr/bin/env node
// Which Dodd core a pack's CI job runs against.
//
//   node core-ref.mjs <dodd.pack.yaml> <oldest|newest|vX.Y.Z|candidate> [candidate]
//
// Prints ref=<name> and checkout=<what to check out> for $GITHUB_OUTPUT. oldest and newest are the first and
// the last released core inside host.core, so a new core release needs no edit in the packs.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

/** `tags` answers `git ls-remote --tags --refs`; it is asked only for oldest and newest. */
export function coreRef(manifest, core, candidate, tags) {
  if (candidate && core === candidate && /^[0-9a-f]{40}$/.test(core)) return { ref: core, checkout: core };
  // Always refs/tags/, so a branch with a tag's name cannot stand in for it.
  const tag = (ref) => ({ ref, checkout: `refs/tags/${ref}` });
  if (/^v\d+\.\d+\.\d+$/.test(core)) return tag(core);
  if (core !== 'oldest' && core !== 'newest') throw new Error(`"${core}" is not oldest, newest or a core release tag like v0.64.0`);
  const range = /^\s+core: ">=(\d+\.\d+\.\d+) <(\d+\.\d+\.\d+)"\s*$/m.exec(manifest);
  if (!range) throw new Error('host.core must read ">=x.y.z <x.y.z"');
  const compare = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
  const [low, high] = [range[1], range[2]].map((v) => v.split('.').map(Number));
  const released = [...tags().matchAll(/refs\/tags\/v(\d+)\.(\d+)\.(\d+)$/gm)]
    .map((m) => m.slice(1).map(Number))
    .filter((v) => compare(v, low) >= 0 && compare(v, high) < 0)
    .sort(compare);
  if (!released.length || compare(released[0], low) !== 0) throw new Error(`no core tag v${range[1]}`);
  return tag('v' + released.at(core === 'oldest' ? 0 : -1).join('.'));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [file, core, candidate] = process.argv.slice(2);
  const { ref, checkout } = coreRef(fs.readFileSync(file, 'utf8'), core, candidate,
    () => execFileSync('git', ['ls-remote', '--tags', '--refs', 'https://github.com/Dodd-Zone/dodd'], { encoding: 'utf8' }));
  console.log(`ref=${ref}\ncheckout=${checkout}`);
}
