<p align="center">
  <img height="220" src="packages/doc/src/images/yoga-logo-color.png" alt="Yoga Design System" />
</p>

# Yoga Design System

Yoga is a component library and design system monorepo maintained at [`caiotracera/yoga`](https://github.com/caiotracera/yoga). It is currently being revived as a **Web-first** Design System targeting `@caiotracera/yoga`, with a planned gradual migration to **Tailwind CSS, TypeScript, and modern React tooling** before revisiting mobile (React Native).

> **Project Status — Stabilization**
>
> This repository is undergoing active stabilization after being forked from the MIT-licensed Yoga Design System. Packages are not yet published under `@caiotracera/yoga` and temporarily retain their legacy `@gympass/*` workspace names until the rebranding and modernization phases begin.

## Web-First Recovery Roadmap

1. **Phase 1 — Stabilization (In Progress)**
   - Remove legacy external CI, release scripts, and repository automation.
   - Fix build output hygiene (excluding test files from `dist/`) and Jest configuration (running all skipped test suites).
   - Resolve existing TypeScript errors and add a root `typecheck` command.
   - Standardize Node/Yarn/Prettier setup, remove unused legacy polyfills, and optimize GitHub Actions CI.
2. **Phase 2 — Web-First Modernization**
   - Rebrand workspace packages to `@caiotracera/yoga*`.
   - Migrate styling from `styled-components` to Tailwind CSS and modernized design tokens.
   - Complete the TypeScript migration and upgrade React, bundling, testing, and documentation tooling.
3. **Phase 3 — Mobile Revival**
   - Revisit React Native components and the `labnative` playground once the Web foundation is modernized.

## Monorepo Architecture

Yoga is organized as a Yarn/Lerna monorepo containing the following workspace packages:

| Package Directory                                  | Current Workspace Name        | Description                                                   |
| -------------------------------------------------- | ----------------------------- | ------------------------------------------------------------- |
| [`packages/yoga`](packages/yoga)                   | `@gympass/yoga`               | Core UI component library                                     |
| [`packages/tokens`](packages/tokens)               | `@gympass/yoga-tokens`        | Design tokens (colors, spacing, typography, radii, elevation) |
| [`packages/system`](packages/system)               | `@gympass/yoga-system`        | Styling and theming utilities backed by design tokens         |
| [`packages/common`](packages/common)               | `@gympass/yoga-common`        | Shared constants and utilities used across packages           |
| [`packages/helpers`](packages/helpers)             | `@gympass/yoga-helpers`       | Helper functions for working with Yoga components             |
| [`packages/icons`](packages/icons)                 | `@gympass/yoga-icons`         | SVG icon library                                              |
| [`packages/illustrations`](packages/illustrations) | `@gympass/yoga-illustrations` | SVG illustration library                                      |
| [`packages/doc`](packages/doc)                     | `@gympass/yoga-doc`           | Local Gatsby documentation site                               |
| [`packages/labnative`](packages/labnative)         | `@gympass/yoga-labnative`     | React Native playground app (deferred until Phase 3)          |

## Local Development

### Prerequisites

- **Node.js:** Use the version pinned in [`.nvmrc`](.nvmrc) (`24.22.1`).
- **Yarn:** Enabled via Corepack (`corepack enable`).

### Setup

```bash
git clone git@github.com:caiotracera/yoga.git
cd yoga
nvm install
nvm use
corepack enable
yarn --ignore-scripts
npm rebuild sharp # needed to run or build packages/doc (Gatsby)
```

### Common Commands

| Command                    | Description                                                                 |
| -------------------------- | --------------------------------------------------------------------------- |
| `yarn dev:web`             | Start the local documentation site (`packages/doc`)                         |
| `yarn build:packages`      | Build all library packages (excludes `packages/doc`)                        |
| `yarn build`               | Build all packages in parallel, including `packages/doc`                    |
| `yarn test`                | Run the full Jest test suite                                                |
| `yarn test:web`            | Run web component tests                                                     |
| `yarn test:native`         | Run React Native component tests                                            |
| `yarn test:system`         | Run `packages/system` tests                                                 |
| `yarn test:helpers`        | Run `packages/helpers` tests                                                |
| `yarn test:coverage`       | Run Jest with coverage output                                               |
| `yarn lint:all`            | Run ESLint across all packages                                              |
| `yarn new <ComponentName>` | Scaffold a new component (`--web` or `--native` supported)                  |
| `yarn clean`               | Remove workspace `node_modules`, `.nx`, `packages/*/dist`, and Gatsby cache |

## Current Baseline & Support

### Browsers

| Browser          | Version |
| ---------------- | ------- |
| Chrome           | >= 125  |
| Chrome (Android) | >= 125  |
| Safari (macOS)   | >= 15   |
| Safari (iOS)     | >= 15   |
| Edge             | >= 125  |
| Firefox          | >= 125  |

### Current Peer Dependencies

- **[React](https://react.dev/):** `>= 16`
- **[styled-components](https://styled-components.com/):** `^4.4.0` _(planned for replacement by Tailwind CSS in Phase 2)_
- **[React Native](https://reactnative.dev/):** `0.72.3` _(secondary while Web-first stabilization is underway)_

## Contributing & Issues

- Read the [Contributing Guide](CONTRIBUTING.md) for local setup, component scaffolding, testing, and pull request conventions.
- Check existing [issues](https://github.com/caiotracera/yoga/issues) before reporting a bug or proposing a feature.

## License

Yoga is open-source software licensed under the [MIT License](LICENSE).
