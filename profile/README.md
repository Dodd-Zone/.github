# Dodd

Dodd is a local operations platform for one person's AI-assisted work: a markdown content tier
(missions, sessions, tasks, notes), a scheduler for recurring jobs, a dashboard, and a Claude Code
plugin with an MCP server. Everything runs on your machine, and your content stays in a workspace
folder you own.

The **core** holds the code. **Packs** add optional features to a workspace.

## Repositories

| Repository | What it is |
| --- | --- |
| [dodd](https://github.com/Dodd-Zone/dodd) | The core: scheduler, dashboard, MCP server, Claude Code plugin and the workspace template. Start here. |
| [dodd-pack-worktree-monitoring](https://github.com/Dodd-Zone/dodd-pack-worktree-monitoring) | The `dodd wt` worktree tool and a Worktrees page on the dashboard. |
| [dodd-pack-github](https://github.com/Dodd-Zone/dodd-pack-github) | GitHub review requests, authored pull requests and assigned issues in Dodd. |
| [dodd-pack-agent-integration](https://github.com/Dodd-Zone/dodd-pack-agent-integration) | `dodd sync` for Claude Code, Codex and Antigravity homes, and Dodd's Git checks. |
| [dodd-pack-workspace-automation](https://github.com/Dodd-Zone/dodd-pack-workspace-automation) | Scheduled maintenance for a workspace (`content-commit`). |
| [dodd-pack-widget](https://github.com/Dodd-Zone/dodd-pack-widget) | A small always-on-top Windows widget that shows workspace health. |

## Get started

Clone the core and follow its [Quick start](https://github.com/Dodd-Zone/dodd#quick-start).
Dodd needs Node.js 24 or newer and pnpm. It is verified on Windows and covered by CI on Linux;
macOS has not been tested.

## Contribute

Read [CONTRIBUTING.md](https://github.com/Dodd-Zone/.github/blob/main/CONTRIBUTING.md) first.
Pull requests go to the `stage` branch where a repository has one, otherwise to `main`.
Report security problems privately, as described in
[SECURITY.md](https://github.com/Dodd-Zone/.github/blob/main/SECURITY.md).
Everyone taking part follows the
[Code of Conduct](https://github.com/Dodd-Zone/.github/blob/main/CODE_OF_CONDUCT.md).

All repositories are released under the MIT license.
