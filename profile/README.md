<div align="center">

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="assets/banner-phone-dark.svg">
  <source media="(max-width: 640px)" srcset="assets/banner-phone-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img src="assets/banner-light.svg" width="100%" alt="Dōdd. Many projects. One starting point.">
</picture>

<p>
  <a href="https://dodd.zone/"><b>Website</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd#quick-start"><b>Setup</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd/blob/main/docs/README.md"><b>Docs</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd/releases"><b>Releases</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd/blob/main/CHANGELOG.md"><b>Changelog</b></a>
</p>

</div>

Start each coding session in one local workspace. A connected agent can look up the project,
read its rules and linked tasks, and resume from a saved handoff.

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="assets/workspace-compact-dark.svg">
  <source media="(max-width: 640px)" srcset="assets/workspace-compact-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/workspace-dark.svg">
  <img src="assets/workspace-light.svg" width="100%" alt="Claude Code, Codex, Antigravity and an agent running in T3 Code can read project context and work records using local MCP or workspace access. They can record progress and handoffs, and suggest lessons for your review.">
</picture>

## Start with one command

With Node.js 24 or newer, run:

```bash
npx @dodd-zone/dodd@latest setup
```

Setup installs the core release, creates your workspace and offers agent integrations. See the
[setup guide](https://github.com/Dodd-Zone/dodd/blob/main/docs/setup.md#install) for platform support, source installation and first launch.

## Repositories

| Repository | What it provides |
| --- | --- |
| [Dōdd core](https://github.com/Dodd-Zone/dodd) | Workspace setup, project context, tasks and roadmaps, session logs, review, MCP and a dashboard. |
| [Dōdd CLI](https://github.com/Dodd-Zone/dodd-cli) | The npm installer and the `dodd` command. |
| [Website](https://github.com/Dodd-Zone/dodd.zone) | The Dōdd site and visual guides. |

## Optional packs

| Pack | What it adds | Install ID |
| --- | --- | --- |
| [Agent integration](https://github.com/Dodd-Zone/dodd-pack-agent-integration) | Connect Claude Code, Codex and Antigravity. | `agent-integration` |
| [GitHub](https://github.com/Dodd-Zone/dodd-pack-github) | See which pull requests and issues need your attention. | `github` |
| [Health Widget](https://github.com/Dodd-Zone/dodd-pack-widget) | See what needs your attention from the Windows desktop. | `widget` |
| [Workspace Automation](https://github.com/Dodd-Zone/dodd-pack-workspace-automation) | Keep a Git history of workspace content and profiles. | `workspace-automation` |
| [Worktrees](https://github.com/Dodd-Zone/dodd-pack-worktree-monitoring) | Track branches, pull requests and review evidence. | `worktree-monitoring` |

Choose compatible packs during setup. To add one later in a versions-layout install with Git,
stop the dashboard, run `dodd packs install <id> --yes`, and follow the pack’s activation instructions.

## Contribute

Read [CONTRIBUTING.md](https://github.com/Dodd-Zone/.github/blob/main/CONTRIBUTING.md) first.
Pull requests go to the `stage` branch where a repository has one, otherwise to `main`.
Report security problems privately, as described in
[SECURITY.md](https://github.com/Dodd-Zone/.github/blob/main/SECURITY.md).
Everyone taking part follows the
[Code of Conduct](https://github.com/Dodd-Zone/.github/blob/main/CODE_OF_CONDUCT.md).

<div align="center">
<br>
<sub><a href="https://dodd.zone">dodd.zone</a> · Works with Claude Code, Codex and Antigravity · All repositories are MIT licensed</sub>
</div>
