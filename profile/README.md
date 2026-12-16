<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img src="assets/banner-light.svg" width="100%" alt="Dōdd: many agents, one plan. An open-source local workspace for your coding agents: core, installer and packs. Install with npx @dodd-zone/dodd@latest setup.">
</picture>

<p>
  <a href="https://dodd.zone"><b>Website</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd#quick-start"><b>Install</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd/blob/main/docs/README.md"><b>Docs</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd/releases"><b>Releases</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd/blob/main/CHANGELOG.md"><b>Changelog</b></a>
</p>

<a href="https://github.com/Dodd-Zone/dodd/releases/latest"><img alt="Latest core release" src="https://img.shields.io/github/v/release/Dodd-Zone/dodd?style=flat-square&label=core"></a>
<a href="https://www.npmjs.com/package/@dodd-zone/dodd"><img alt="Installer on npm" src="https://img.shields.io/npm/v/@dodd-zone/dodd?style=flat-square&label=npm%20%40dodd-zone%2Fdodd"></a>
<a href="https://github.com/Dodd-Zone/dodd/blob/main/docs/setup.md#1-prerequisites"><img alt="Node 24 or newer" src="https://img.shields.io/badge/node-%3E%3D24-5f6b69?style=flat-square"></a>
<a href="https://github.com/Dodd-Zone/dodd/blob/main/LICENSE"><img alt="MIT license" src="https://img.shields.io/github/license/Dodd-Zone/dodd?style=flat-square"></a>

</div>

**Dōdd** is an open-source, local workspace for one person's AI-assisted work. Tasks, missions, notes
and session logs live in a Markdown folder you own. A dashboard, a scheduler, an MCP server and a
Claude Code plugin let you and your coding agents plan, review and hand work over in one place.

```bash
npx @dodd-zone/dodd@latest setup
```

> [!TIP]
> You need Node.js 24 or newer. `setup` downloads the core release for your platform, verifies it,
> creates your workspace and starts the dashboard at `localhost:38472`. Later, `dodd start` starts the
> dashboard, `dodd open` opens it and `dodd update` takes the next release. `npx` does not put `dodd`
> on your PATH: run `npm install -g @dodd-zone/dodd` once, or type `npx @dodd-zone/dodd@latest start`.

<img src="assets/screens/today.jpg" width="100%" alt="The Dōdd dashboard's Today page with sample data: questions from agent sessions waiting for an answer, and the open agenda below.">

## Repositories

| Repository | What it is | Status |
| --- | --- | --- |
| <img src="assets/icons/mark.svg" width="28" alt=""> [**dodd**](https://github.com/Dodd-Zone/dodd) | The core: dashboard, scheduler, MCP server, Claude Code plugin and the workspace template. Start here. | [![CI](https://img.shields.io/github/actions/workflow/status/Dodd-Zone/dodd/ci.yml?branch=main&style=flat-square&label=ci)](https://github.com/Dodd-Zone/dodd/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/release/Dodd-Zone/dodd?style=flat-square&label=release)](https://github.com/Dodd-Zone/dodd/releases/latest) |
| <img src="assets/icons/terminal.svg" width="28" alt=""> [**dodd-cli**](https://github.com/Dodd-Zone/dodd-cli) | `@dodd-zone/dodd` on npm: the installer and the `dodd` command. | [![CI](https://img.shields.io/github/actions/workflow/status/Dodd-Zone/dodd-cli/ci.yml?branch=main&style=flat-square&label=ci)](https://github.com/Dodd-Zone/dodd-cli/actions/workflows/ci.yml) [![npm](https://img.shields.io/npm/v/@dodd-zone/dodd?style=flat-square&label=npm)](https://www.npmjs.com/package/@dodd-zone/dodd) |
| <img src="assets/icons/github.svg" width="28" alt=""> [**dodd-pack-github**](https://github.com/Dodd-Zone/dodd-pack-github) | Review requests, your pull requests and assigned issues in Inbound and Today. | [![CI](https://img.shields.io/github/actions/workflow/status/Dodd-Zone/dodd-pack-github/ci.yml?branch=main&style=flat-square&label=ci)](https://github.com/Dodd-Zone/dodd-pack-github/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/tag/Dodd-Zone/dodd-pack-github?sort=semver&style=flat-square&label=release)](https://github.com/Dodd-Zone/dodd-pack-github/tags) |
| <img src="assets/icons/branch.svg" width="28" alt=""> [**dodd-pack-worktree-monitoring**](https://github.com/Dodd-Zone/dodd-pack-worktree-monitoring) | `dodd wt` and a Worktrees register on the dashboard. | [![CI](https://img.shields.io/github/actions/workflow/status/Dodd-Zone/dodd-pack-worktree-monitoring/ci.yml?branch=main&style=flat-square&label=ci)](https://github.com/Dodd-Zone/dodd-pack-worktree-monitoring/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/tag/Dodd-Zone/dodd-pack-worktree-monitoring?sort=semver&style=flat-square&label=release)](https://github.com/Dodd-Zone/dodd-pack-worktree-monitoring/tags) |
| <img src="assets/icons/plug.svg" width="28" alt=""> [**dodd-pack-agent-integration**](https://github.com/Dodd-Zone/dodd-pack-agent-integration) | `dodd sync` for Claude Code, Codex and Antigravity homes, and Dōdd's Git checks. | [![CI](https://img.shields.io/github/actions/workflow/status/Dodd-Zone/dodd-pack-agent-integration/ci.yml?branch=main&style=flat-square&label=ci)](https://github.com/Dodd-Zone/dodd-pack-agent-integration/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/tag/Dodd-Zone/dodd-pack-agent-integration?sort=semver&style=flat-square&label=release)](https://github.com/Dodd-Zone/dodd-pack-agent-integration/tags) |
| <img src="assets/icons/commit.svg" width="28" alt=""> [**dodd-pack-workspace-automation**](https://github.com/Dodd-Zone/dodd-pack-workspace-automation) | Scheduled commits of the workspace's content (`content-commit`). | [![CI](https://img.shields.io/github/actions/workflow/status/Dodd-Zone/dodd-pack-workspace-automation/ci.yml?branch=main&style=flat-square&label=ci)](https://github.com/Dodd-Zone/dodd-pack-workspace-automation/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/tag/Dodd-Zone/dodd-pack-workspace-automation?sort=semver&style=flat-square&label=release)](https://github.com/Dodd-Zone/dodd-pack-workspace-automation/tags) |
| <img src="assets/icons/monitor.svg" width="28" alt=""> [**dodd-pack-widget**](https://github.com/Dodd-Zone/dodd-pack-widget) | A small always-on-top Windows widget that shows what needs you. | [![CI](https://img.shields.io/github/actions/workflow/status/Dodd-Zone/dodd-pack-widget/ci.yml?branch=main&style=flat-square&label=ci)](https://github.com/Dodd-Zone/dodd-pack-widget/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/tag/Dodd-Zone/dodd-pack-widget?sort=semver&style=flat-square&label=release)](https://github.com/Dodd-Zone/dodd-pack-widget/tags) |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/overview-dark.png">
  <img src="assets/overview-light.png" width="100%" alt="npx @dodd-zone/dodd (dodd-cli) installs the Dōdd core, which creates and serves your workspace; Claude Code, Codex and Antigravity connect to the workspace. Five optional packs plug into the core: GitHub, Worktrees, Agent integration, Workspace Automation and the Health Widget.">
</picture>

Packs are optional: `setup` offers them. To add one later, stop the dashboard and run
`dodd packs install <id> --yes` (without `--yes` it only previews).

<details>
<summary><b>Platform support</b></summary>

<br>

Dōdd is used daily on Windows and self-tested on Linux and WSL, with Claude Code, Codex and
Antigravity. Release builds exist for macOS on Apple silicon, but macOS has never been run or
tested, so it is marked unverified. The Health Widget is Windows only.

</details>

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
