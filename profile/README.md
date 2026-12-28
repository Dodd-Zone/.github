<div align="center">

<picture>
  <source media="(max-width: 640px)" srcset="assets/banner-phone-dark.svg">
  <img src="assets/banner-dark.svg" width="100%" alt="Dodd. Many projects. One starting point.">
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
  <source media="(max-width: 640px)" srcset="assets/workspace-compact-dark.svg">
  <img src="assets/workspace-dark.svg" width="100%" alt="Claude Code, Codex, Antigravity and an agent running in T3 Code can read project context and work records using local MCP or workspace access. They can record progress and handoffs, and suggest lessons for your review.">
</picture>

<img src="assets/overview.webp" width="100%" alt="The Overview of Dodd in a browser window and on a phone, with made-up projects: decisions that wait, overdue tasks, projects that need attention and the next seven days.">

**Even Luffy uses Dodd.** He hasn’t found the One Piece yet, but he always finds Zoro.

[Take the tour](https://dodd.zone/tour/) to see each part of the dashboard.

## Start with one command

You need Node.js 24 or newer. Install Git too: packs and project folders need it. Then run:

```bash
npx @dodd-zone/dodd@latest setup
```

Setup installs the core release, creates your workspace and offers agent integrations. See the
[setup guide](https://github.com/Dodd-Zone/dodd/blob/main/docs/setup.md#install) for platform support, source installation and first launch.

## Repositories

| Repository | What it provides |
| --- | --- |
| [Dodd core](https://github.com/Dodd-Zone/dodd) | Workspace setup, project context, tasks and roadmaps, session logs, review, MCP and a dashboard. |
| [Dodd CLI](https://github.com/Dodd-Zone/dodd-cli) | The npm installer and the `dodd` command. |
| [Website](https://github.com/Dodd-Zone/dodd.zone) | The Dodd site and visual guides. |

## Optional packs

| Pack | What it adds | Install ID |
| --- | --- | --- |
| [Agent integration](https://github.com/Dodd-Zone/dodd-pack-agent-integration) | Put an agent's settings back after `dodd sync`, and check Git commits for secrets. | `agent-integration` |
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
