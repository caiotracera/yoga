# 2. Stay on Yarn Classic

- Status: accepted
- Date: 2026-11-29

## Context

The monorepo uses Yarn workspaces. `yarn.lock` is in the Yarn v1 format, and the root `package.json` uses `workspaces.nohoist` to keep React Native and React Navigation inside `packages/labnative`, where Metro and the native builds expect them.

Yarn Berry (v2 and later) does not support `nohoist`. Moving to it means replacing that setup with `nmHoistingLimits` or Plug'n'Play, regenerating the lockfile, and checking the native app, the Gatsby docs and every package build again. npm would need a similar rework.

## Decision

The repository stays on Yarn Classic (v1). The exact version is pinned through the `packageManager` field so Corepack resolves the same one on every machine and in CI.

## Consequences

- Install and workspace behavior stay as they are, and the native app keeps working without changes.
- Yarn Classic only gets maintenance fixes, so newer Yarn features are not available.
- Contributors whose global `yarn` is a different major need to run commands through Corepack.
- A future move to Berry or another package manager gets its own decision record that supersedes this one.
