<div align="center">

<img src="profile/assets/banner-dark.svg" width="100%" alt="Dōdd. Many projects. One starting point.">

<p>
  <a href="https://dodd.zone/"><b>Website</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd#quick-start"><b>Setup</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd/blob/main/docs/README.md"><b>Docs</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd/releases"><b>Releases</b></a> ·
  <a href="https://github.com/Dodd-Zone/dodd/blob/main/CHANGELOG.md"><b>Changelog</b></a> ·
  <a href="profile/README.md"><b>Organization profile</b></a>
</p>

</div>

This repository holds the [Dōdd organization profile](profile/README.md) and shared community policies.

- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [Code of conduct](CODE_OF_CONDUCT.md)

## Pack checks

Two parts of every pack's CI live here. Pin both to a reviewed commit.

- [actions/pack-setup](actions/pack-setup/action.yml) checks out the pack and a released Dodd core
  (`oldest` and `newest` are the two ends of `host.core`, or a tag like `v0.64.0`) and installs the core.
- [leak-scan.yml](.github/workflows/leak-scan.yml) scans a pack for emails, tokens, user paths and the
  denylist, in the files and in the history.

## Pack release workflow

The [reusable workflow](.github/workflows/pack-release.yml) takes a reviewed
40-character `core-sha` containing the producer. For packs with committed
bundles, pass `dist` from a successful release-core freshness check. Require the
entire released-core and candidate matrix first. Pin the workflow to its
reviewed commit. The pilot caller lives in the GitHub pack's
`docs/fixtures/pack-release.yml`. Keep callers inactive until their pins,
compatibility ranges and release permissions have been reviewed.

The [caller event](https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations)
selects the path. Manual dispatch calls [pack-build.yml](.github/workflows/pack-build.yml)
directly. This runs the same read-only build as a release, without the tag and
`main` checks, asset transfer, attestation or publication. Only a stable
[published release](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#release)
can reach the write job. The release workflow calls the build through `$/`, so it
runs from this repository at the same
commit with read access. The caller grants only the release invocation contents,
attestations and id-token write access. No secrets are passed. The build uses
[full tag history](https://github.com/actions/checkout), a pinned core and
frozen dependencies with lifecycle scripts disabled.

The publisher downloads the [single artifact by ID](https://github.com/actions/download-artifact),
checks the event against the live release and peeled tag on main, then
[attests](https://github.com/actions/attest-build-provenance/blob/4d101475d8b20a2381f78447822ac1eab6504dd8/action.yml)
both files in the exact checksum list. It rechecks the release before
[uploading by release ID](https://docs.github.com/en/rest/releases/assets#upload-a-release-asset)
and again before the final checksum file. An existing name or mismatched
server digest fails the job, and a release that already holds any pack asset is
refused. Delete a partial set's assets before retrying, and never consume one. Verification must bind the source pack and tag to
[this reusable signer](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/increase-security-rating).

The build refuses a `core-sha` that is not on Dodd-Zone/dodd `main` or `stage`,
so a commit reachable only through a fork cannot supply the producer. The nested
`$/` build call resolves to this repository at the pinned commit when a pack
calls the release workflow by SHA: a hosted probe on December 17, 2026 ran this
repository's guard and never a `pack-build.yml` placed in the calling pack.

Run `node tests/pack-release.selftest.mjs` with Node 24+ for simulated API
checks; the `Selftest` workflow runs it on every pull request. A hosted manual
rehearsal is still required before rollout.
