# AGENTS.md

Guide for AI coding agents working in this repository. Human contributors should read [CONTRIBUTING.md](CONTRIBUTING.md) first; this file covers what an agent needs on top of it.

## What this repo is

Yoga is a React and React Native design system, maintained here as an unofficial fork of [gympass/yoga](https://github.com/gympass/yoga).

- `origin` is `caiotracera/yoga`. Open PRs there (`gh pr create --repo caiotracera/yoga`), never against `gympass/yoga`.
- `upstream` is `gympass/yoga`. Upstream changes come in through merges of `upstream/master`.
- The default branch is `master`.

## Setup

- Node: the exact version in `.nvmrc`.
- Yarn Classic (v1). The lockfile is v1 and the workspaces use `nohoist`, so do not use Yarn Berry or npm. If `yarn` on the PATH is a different major, run commands as `corepack yarn <cmd>`.
- Install: `yarn` from the root.

## Monorepo layout

Lerna with Nx and Yarn workspaces. Versions are independent per package.

| Package                  | Notes                                                        |
| ------------------------ | ------------------------------------------------------------ |
| `packages/yoga`          | The components, web and native.                              |
| `packages/tokens`        | Design tokens.                                               |
| `packages/common`        | Shared utils used across packages.                           |
| `packages/system`        | Style props (spacing, color, layout, ...).                   |
| `packages/helpers`       | Media query and `hide` helpers.                              |
| `packages/icons`         | SVG icons, exported from `flags.ts` and `ui.ts`.             |
| `packages/illustrations` | SVG illustrations.                                           |
| `packages/doc`           | Docs site, private. Content lives in `packages/doc/content`. |
| `packages/labnative`     | React Native app for developing native components, private.  |

Libraries build into `packages/*/dist`. `dist` is generated output, so never edit it.

## Component conventions

Each component in `packages/yoga/src/<Component>/` follows the same shape:

- `web/` and `native/` hold the platform implementations and their tests, with `__snapshots__`.
- `<Component>.theme.js` takes the theme tokens (`spacing`, `colors`, `radii`, ...) and returns the component's values. Put paddings, colors and sizes there instead of hard-coding them in styles.
- `index.js` exports the web version and `index.native.js` the native one. New components must also be exported from the package entry points in `packages/yoga/src`.
- Styling is `styled-components` (`styled-components/native` on native).

Match the file type and patterns of the code around you.

To scaffold a component, run `yarn new <Name>` (add `--web` or `--native` for one platform only). It also creates the doc pages and the labnative page.

For a new icon, add the `.svg` under `packages/icons/src/svg` and export it from `flags.ts` or `ui.ts`.

## Commands

| Task                      | Command                                          |
| ------------------------- | ------------------------------------------------ |
| Web tests for one path    | `yarn test:web <path>`                           |
| Native tests for one path | `yarn test:native <path>`                        |
| Full test suite           | `yarn test`                                      |
| Lint everything           | `yarn lint:all`                                  |
| Build the libraries       | `yarn build:packages`                            |
| Docs dev server           | `yarn dev:web`                                   |
| Native app                | `yarn dev:native:ios`, `yarn dev:native:android` |

Prefer the scoped test commands. Jest picks the project from the path: files under a `web/` folder run in jsdom and files under `native/` run with the `react-native` preset. A component test outside those folders does not run.

Update snapshots only when the visual change is intended, and say so in the PR.

## Decisions

Architecture and process decisions live in `docs/decisions/` as numbered records (`NNNN-short-title.md`, with Status, Date, Context, Decision and Consequences). Read them before proposing a change in those areas.

- A new decision gets a new record with the next number.
- Once accepted, a record is not rewritten. To change a decision, add a new record and set the old one's status to `superseded by NNNN`.

## Commits, PRs and releases

- Conventional Commits, through commitizen (`yarn commit`). The commit body explains why the change was made, not only what changed. Lerna derives each package's version bump from the commit types, so pick `fix`, `feat` or a breaking change on purpose.
- Never hand-edit `version` fields or `CHANGELOG.md`. The release job writes them.
- PRs follow `.github/pull_request_template.md`. Mark the platforms touched (web, mobile) and add before/after screenshots for visual changes.
