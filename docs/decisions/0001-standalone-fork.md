# 1. Run the repo as a standalone fork

- Status: accepted
- Date: 2026-11-29

## Context

This repository is a fork of [gympass/yoga](https://github.com/gympass/yoga), which is MIT licensed. It is used for personal projects and publishes its own releases. Outside contributions to the upstream repository are rarely merged, so a workflow built around sending changes upstream would leave them waiting.

The upstream repository is still active and keeps shipping changes that are useful here, mostly icon updates.

## Decision

The fork is its own project and does not send pull requests to `gympass/yoga`.

- `master` on `caiotracera/yoga` is the release line. All pull requests target this repository.
- The `upstream` remote stays configured, and `upstream/master` is merged in from time to time.
- The packages move to an npm scope owned by this fork, the Gympass and Wellhub branding is removed, and the README states that this is an unofficial fork.

## Consequences

- Changes no longer need to fit upstream review or conventions, and they can land as soon as they are ready.
- Upstream merges can conflict with local changes, more so as the code diverges. Keeping changes in small commits makes those merges easier.
- Renaming the scope is a breaking change for anyone who installs the packages, and the publish workflow has to be adapted before the first release under the new scope.
