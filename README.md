<p align="center">
  <img height="220" src="packages/doc/src/images/yoga-logo-color.png" alt="Yoga Design System" />
</p>

# Yoga design system

`caiotracera/yoga` is a Web-first revival of the MIT-licensed Yoga design system, targeting `@caiotracera/yoga` with a planned gradual migration to Tailwind CSS, TypeScript, and modern React tooling before revisiting mobile (React Native).

> Project status: stabilization. Packages are not yet published under `@caiotracera/yoga` and temporarily keep their legacy workspace scope until Phase 2.

## Web-first recovery roadmap

Work is tracked in [GitHub milestones](https://github.com/caiotracera/yoga/milestones) across four phases:

1. Phase 1: stabilize vital signs (in progress). Clean up legacy repository tooling, fix build and Jest configuration gaps, resolve existing TypeScript errors, standardize local Node/Yarn/Prettier setup, and remove unused legacy polyfills.
2. Phase 2: Web DX, CI, and `@caiotracera/yoga` identity (planned). Optimize and harden GitHub Actions CI, adopt the `@caiotracera/yoga` package scope, fix package exports, and isolate legacy mobile packages from Web workflows.
3. Phase 3: modern Web stack and Tailwind CSS migration (planned). Replace the legacy Gatsby documentation site, introduce Tailwind CSS and modern primitives, and migrate Web components incrementally to Tailwind CSS and TypeScript.
4. Phase 4: React 19, publishing, and mobile revival (planned). Upgrade to React 19, finalize release automation, and revisit the React Native components and playground once the Web library is healthy.

## Local development

See [CONTRIBUTING.md](CONTRIBUTING.md) for prerequisites (Node.js pinned in [`.nvmrc`](.nvmrc), Corepack/Yarn) and first-time setup instructions.

Common root commands:

| Command               | Description                                                                        |
| --------------------- | ---------------------------------------------------------------------------------- |
| `yarn dev:web`        | Start the local documentation site (`packages/doc`)                                |
| `yarn build:packages` | Build all library packages (skips `packages/doc`)                                  |
| `yarn build`          | Build all workspace packages in parallel, including `packages/doc`                 |
| `yarn test`           | Run the full Jest suite (runs `pretest` first via `lerna run prebuild`)            |
| `yarn test:web`       | Run Web component tests                                                            |
| `yarn test:native`    | Run React Native component tests                                                   |
| `yarn test:system`    | Run `packages/system` tests                                                        |
| `yarn test:helpers`   | Run `packages/helpers` tests                                                       |
| `yarn test:coverage`  | Run Jest in CI mode with coverage                                                  |
| `yarn lint:all`       | Run ESLint across all packages                                                     |
| `yarn clean`          | Remove nested `node_modules`, `.nx`, `packages/*/dist`, and the local Gatsby cache |

## Contributing and issues

- Read [CONTRIBUTING.md](CONTRIBUTING.md) for full local setup, testing, and pull request steps.
- Track active work or report bugs in [GitHub issues](https://github.com/caiotracera/yoga/issues).

## License

Licensed under the [MIT License](LICENSE).
