# AGENTS.md

This file provides guidance to AI coding agents working with code in this repository.

Yoga is Wellhub's (formerly Gympass) design system. It is published as `@gympass/*` packages and ships React web and React Native components from the same source tree. Docs: https://gympass.github.io/yoga

## Commands

Yarn workspaces + Lerna (independent versioning) + Nx (build caching). Node version is in `.nvmrc`; use Corepack for Yarn.

```bash
yarn dev:web                    # Gatsby doc site (packages/doc), main dev environment for web components
yarn dev:native:ios             # labnative RN playground app
yarn dev:native:android

yarn test                       # all jest projects (pretest runs every package's prebuild)
yarn test:web <path>            # web tests only, optionally scoped to a path
yarn test:native <path>         # native tests only
yarn test:helpers | test:system
yarn test packages/yoga/src/Button   # one component

yarn lint:yoga                  # eslint for one package (also lint:doc, lint:tokens, lint:common, lint:system, lint:labnative)
yarn lint:all

yarn build                      # all packages via lerna
yarn build:yoga                 # one package (also build:tokens, build:common, build:helpers, build:system)

yarn new MyComponent [--web|--native]   # scaffold a component (see below)
yarn commit                     # commitizen conventional commit
```

CI (`.github/workflows/main.yml`) runs `yarn lint:all`, `yarn test:coverage`, SonarCloud, then `yarn build`. Husky runs lint-staged on pre-commit and `yarn test` on pre-push.

## Packages and dependency flow

`tokens` (raw design tokens) → `common` (shared helpers such as `merge`) → `system` (token-based style prop helpers: color, spacing, border, flex, etc.) → `yoga` (components + theme). `icons` and `illustrations` are SVG libraries. `helpers` holds consumer-facing utilities. `doc` is the Gatsby site; `labnative` is the RN app for trying native components. Neither is published.

Each package's `package.json` points `main` at `src` so workspaces consume source directly. `scripts/prepublish.js` writes a separate `dist/package.json` at publish time with `main: ./cjs`, `module: ./esm`, `types`, and for `yoga` a `react-native: ./cjs/index.native.js` entry. Publishing happens from `dist`, not the package root.

## Web vs native in `packages/yoga`

Every component folder has `web/` and/or `native/` subfolders plus two entry files: `index` (web) and `index.native` (native), in .js or .ts. `packages/yoga/src/index.ts` and `index.native.js` re-export per platform. React Native's Metro picks `.native` files automatically; web bundlers do not.

This split drives the build and tests:
- tsup builds `src/**/web` into `dist/cjs` and `dist/esm`, and `src/**/native` into `dist/cjs` (non-bundled, file-per-file).
- Jest selects tests by path: `jest/config/web.js` matches `**/web/**/*.test.*` (jsdom); `jest/config/native.js` matches `**/native/**/*.test.*` (react-native preset, `styled-components` mapped to its native build). A test placed outside a `web/` or `native/` folder will not run.
- Snapshots (`__snapshots__`) are committed; update them with `-u` when a visual change is intended.

Styling uses styled-components on both platforms (`styled-components/native` for RN).

## Theming

The app must be wrapped in `ThemeProvider` (`packages/yoga/src/Theme/Provider`). The theme is composed in `packages/yoga/src/Theme/theme/theme.ts`: base values come from `@gympass/yoga-tokens`, then each entry in `componentThemes.js` (a function of the base theme) is called and placed under `theme.components.<lowercased name>`. Components read their spacing, colors and sizes from there.

- Each component has a `<Name>.theme.js|ts` next to it. Some have platform variants (`Card.web.theme.js`, `Card.native.theme.js`).
- `yarn new` creates the theme file but does not register it in `componentThemes.js`; add the import and key there manually.
- `createTheme` (`Theme/helpers/themeGenerator`) builds custom themes. `v3theme.ts` is the newer palette built with it (the `*New` tokens).

## Scaffolding a component

`yarn new Name` (`scripts/cli`) generates `web/` and `native/` implementations and tests, the theme file, edits the yoga `index` files, adds MDX docs under `packages/doc/content/components/components/<name>/`, and adds a labnative page. Use `--web` or `--native` for a single platform.

## Icons and illustrations

Add the `.svg` under `packages/icons/src/svg` and export it from `flags.ts` or `ui.ts`. SVGs become React components at build time through the esbuild plugin in `plugins/svgr-plugin.js` (with a `native` option that targets `react-native-svg`). Test icons both with and without a `fill` prop. In Jest, `.svg` imports are mocked (`jest/mock/svg*.js`).

## Docs

Component docs are MDX in `packages/doc/content/components`. Non-component guideline pages go in `packages/doc/content/guidelines` and are picked up automatically.

## Commits and releases

Conventional commits are required: Lerna derives versions and changelogs from them on `master`, `alpha` and `beta`. Recent history uses a scope plus ticket, e.g. `fix(icons): [code-design-system#329] ...`. Release commits (`chore(release): :tada: :rocket: [skip ci]`) are generated by CI; do not write them by hand. Changes to `*.test.jsx` and `*.md` files alone do not trigger a version bump (`lerna.json` `ignoreChanges`).
