# Contributing

Thanks for helping. This file applies to every repository in the organization that doesn't have its own `CONTRIBUTING.md`. A repository's own README and docs win where they differ.

## Before you start

- **Bugs and small fixes:** open a pull request directly, or an issue first if you aren't sure.
- **New features or larger changes:** open an issue (or the repository's proposal template) first and describe the problem. This saves you from writing something we can't merge.
- **Security problems:** don't file them publicly. See [SECURITY.md](SECURITY.md).
- By contributing you agree that your contribution is licensed under the repository's license (MIT).

## Which branch

Open pull requests against the repository's **integration branch**. In the core repository (`Dodd-Zone/dodd`) and in packs that have one, that is **`stage`**. If a repository has no `stage` branch, use `main`. `main` takes releases only where `stage` exists. Never push to either branch directly.

## Set up and run the tests

You need Node.js 24 or newer and pnpm. In the repository root:

```
pnpm install
pnpm -r typecheck
```

Then run the self-tests for what you changed. In the core, `node ops/scripts/ci-local.mjs --changed` finds and runs them ([Targeted local checks](https://github.com/Dodd-Zone/dodd/blob/main/docs/shipping.md#targeted-local-checks)); one package alone: `pnpm --filter @dodd/tasks selftest`. Packs run theirs through the scripts in their `package.json` (for example `node scripts/build.mjs selftest`). CI runs the same checks, on Linux for the core and on Linux and Windows for the packs. macOS is not part of the verified set.

Also run the leak scan before you push, where the repository has one:

```
node ops/scripts/leak-scan.mjs
```

It fails on emails, tokens and personal paths in tracked files. Use generic examples (`example.com`, `/home/user`), never real names, hosts or credentials.

On Windows, run `pnpm install` from PowerShell, not Git Bash.

## Pull requests

- **Keep them small:** about 500 changed lines or fewer, tests included. Lockfiles, generated files and fixtures don't count. Split bigger work into a series.
- **One purpose per PR.** Don't mix a fix with a refactor.
- **Explain the change:** what was wrong, what you changed and how you checked it. Say what you did not test.
- **Add tests** when the change guards a real regression. A test that only repeats the type checker isn't needed.
- **Changelog fragment:** if your change affects what users see or install, add one file, `changelog/unreleased/<YYYY-MM-DD>-<short-slug>.md`, and don't edit `CHANGELOG.md`. The format is in `changelog/unreleased/README.md` of the repository. Pure docs or CI changes can skip it (a maintainer will add the `skip-changelog` label).
- **History:** push normal commits. Don't rewrite history after review starts. We merge with merge commits.
- Be ready for review comments. A maintainer will review; CI must pass before merge.

## Reporting bugs

Use the bug report template. Include the version, your OS, what you ran, what you expected and what happened, with logs if you can (redact secrets and personal paths).

## Code of conduct

Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).
