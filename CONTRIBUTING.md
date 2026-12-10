# Contributing to Yoga Design System

Thank you for your interest in contributing to [`caiotracera/yoga`](https://github.com/caiotracera/yoga).

This repository is currently focused on a **Web-first** revival and stabilization of the Yoga Design System (targeting `@caiotracera/yoga`, with a planned gradual migration to Tailwind CSS, TypeScript, and modern React tooling). Mobile/React Native support remains in the repository, but active modernization is deferred until the Web foundation is complete.

## Code of Conduct

This project follows the [Contributor Covenant](https://www.contributor-covenant.org/) (v2.1). Please read the [full text](https://www.contributor-covenant.org/version/2/1/code_of_conduct/) before participating.

## Before You Start

- Check open [issues](https://github.com/caiotracera/yoga/issues) to see if a bug or improvement is already tracked.
- For larger changes or architectural proposals, open an issue first to align on scope before writing code.
- Keep pull requests focused and include tests and documentation updates where relevant.

## Local Setup (Web)

### 1. Fork and Clone

```bash
git clone git@github.com:caiotracera/yoga.git
cd yoga
```

### 2. Node.js

Use the exact Node.js version pinned in [`.nvmrc`](.nvmrc). If you use [NVM](https://github.com/nvm-sh/nvm):

```bash
nvm install
nvm use
node -v
```

### 3. Yarn & Dependencies

Enable Corepack so Yarn resolves automatically, then install dependencies:

```bash
corepack enable
yarn --ignore-scripts
```

If you plan to run or build the Gatsby documentation site (`packages/doc`), also rebuild `sharp`:

```bash
npm rebuild sharp
```

### 4. Start the Local Docs App

```bash
yarn dev:web
```

This starts the Gatsby development server for `packages/doc` and opens it in your browser.

## Native Development (Optional / Secondary)

React Native development is secondary during the Web-first stabilization phase. If you need to verify or maintain existing native components, follow the [React Native environment setup guide](https://reactnative.dev/docs/set-up-your-environment) to configure Xcode or Android Studio.

Yoga includes `packages/labnative` for testing native components:

```bash
# Start the iOS simulator
yarn dev:native:ios

# Start on Android (requires an open emulator or connected device)
yarn dev:native:android

# Diagnose local React Native environment issues
npx react-native doctor
```

## Working in the Monorepo

### Scaffolding a New Component

Yoga includes a CLI generator at the repository root to scaffold component files, tests, themes, exports, and docs:

```bash
yarn new NewComponent
```

To scaffold only Web or Native files:

```bash
yarn new NewComponent --web
yarn new NewComponent --native
```

A full scaffold creates/updates:

```text
packages
├─doc
│   └─content
│       └─components
│           └─components
│               └─newcomponent
│                   ├─index.mdx
│                   ├─newcomponent-native.mdx
│                   └─newcomponent-web.mdx
├─labnative
│   └─pages
│       ├─index.ts
│       └─NewComponent.tsx
└─yoga
    └─src
        ├─NewComponent
        │   ├─native
        │   │   ├─index.ts
        │   │   ├─NewComponent.tsx
        │   │   └─NewComponent.test.tsx
        │   ├─web
        │   │   ├─index.ts
        │   │   ├─NewComponent.tsx
        │   │   └─NewComponent.test.tsx
        │   ├─NewComponent.theme.ts
        │   ├─index.ts
        │   └─index.native.ts
        ├─index.ts
        └─index.native.ts
```

### Component Themes

Each component under `packages/yoga/src/<Component>` defines its own `<Component>.theme.ts` file backed by tokens from `packages/tokens`. Add spacing, color, and typography values there rather than hardcoding visual values in component files.

### Documentation

- General guidelines live under `packages/doc/content/guidelines`.
- Component docs live under `packages/doc/content/components/components/<component>`.

### Icons

1. Add the `.svg` file under `packages/icons/src/svg`.
2. Export it in `packages/icons/src/ui.ts` or `packages/icons/src/flags.ts`.
3. Test the icon with and without the `fill` prop; if rendering breaks, clean up unnecessary `<mask>` or `<rect>` elements in the SVG.

## Testing, Linting, and Building

Run the relevant checks locally before opening a pull request:

```bash
# Lint all packages
yarn lint:all

# Run all Jest test projects
yarn test

# Run tests for a specific platform or package
yarn test:web
yarn test:native
yarn test:system
yarn test:helpers

# Run a single test file or directory
yarn test packages/yoga/src/Button
yarn test:web packages/yoga/src/Button

# Build all library packages (fast, skips packages/doc)
yarn build:packages

# Build everything including packages/doc
yarn build
```

If you need a clean workspace state (removing `dist/`, `.nx`, Gatsby cache, and nested `node_modules`):

```bash
yarn clean
```

## Commits & Pull Requests

1. Create a descriptive branch from `master` (for example, `fix/button-focus-ring` or `docs/update-readme`).
2. Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification for commit messages (for example, `feat: add new button variant`, `fix: exclude test files from tsup output`, `docs: update local setup steps`).
3. Verify linting, tests, and package builds pass locally:

   ```bash
   yarn lint:all
   yarn test
   yarn build:packages
   ```

4. Push your branch and open a Pull Request against `master` in [`caiotracera/yoga`](https://github.com/caiotracera/yoga/pulls):
   - Explain what changed and why, linking any related issue (for example, `Closes #2`).
   - Include screenshots or recordings for visual/UI changes.
   - Ensure GitHub Actions checks pass before merging.
