# Security policy

## Reporting a vulnerability

Please report security problems **privately**. Do not open a public issue, pull request or discussion for them.

Use GitHub's private vulnerability reporting on the affected repository:
open the repository's **Security** tab and choose **Report a vulnerability**.
If a repository doesn't show that option, open the Security tab of the
`Dodd-Zone/dodd` core repository and report it there, naming the affected repository.

Include, as far as you can:

- the repository, version or commit, and your operating system;
- what you did, what you expected and what happened;
- the impact you see (for example reading files, running commands or leaking secrets);
- a minimal way to reproduce it.

Don't include real credentials, tokens or other people's data. Redact them.

## What to expect

- We acknowledge a report within 7 days.
- We tell you whether we accept it as a vulnerability, and keep you updated until it is fixed or closed.
- We fix accepted issues in the supported versions and publish an advisory with the release. We credit you if you want to be credited.
- Please give us a reasonable time to fix the issue before you disclose it publicly. We aim to ship a fix within 90 days.

This is a volunteer-run project, so these are goals, not guarantees.

## Supported versions

Security fixes go to the latest released version of each repository. Older versions aren't patched.

## Scope

In scope: the code in the repositories of this organization, including the dashboard, the MCP server, the scheduler, the Claude Code plugin and the packs.

Out of scope: weaknesses in third-party software we depend on (report those to the upstream project), and attacks that need an attacker who already has full control of the machine or the workspace folder.

## Safe harbor

If you act in good faith, stay within this policy, and don't access, change or destroy data that isn't yours, we won't take legal action against you for your research.
