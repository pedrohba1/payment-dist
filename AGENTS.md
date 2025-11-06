# AGENTS.md

**Build, Lint, Test**
- Build: `npm run build` (TypeScript compile to `dist/`).
- Type-check: `npx tsc --noEmit` (verify types without emitting).
- Lint: If ESLint/Prettier configured, run `npm run lint`; otherwise use `npx eslint .` as fallback.
- Tests (Foundry for Solidity): `forge test` to run all tests.
- Single test: `forge test -m <TestFunctionName> -f src/test/TokenDistributor.test.sol` (example: `-m testDistributeTokens`).
- To run a specific test file: `forge test -f lib/test/yourTest.sol -m <function>` (adjust path as needed).

**Code Style**
- Imports: external first, then internal; group and sort; avoid unused imports.
- Formatting: rely on project conventions; use 2-space indentation for TS and 4 spaces for Solidity; run formatting if configured.
- Types: prefer explicit types; avoid `any`; for Solidity, use explicit types; for public state, consider view / pure accordingly.
- Naming: camelCase for variables and functions, PascalCase for types and contracts, ALL_CAPS for constants.
- Error handling: Solidity: use `require` with clear messages; TypeScript: throw typed errors with meaningful messages.
- Testing: add tests for edge cases; keep tests deterministic; use setup functions to initialize state.

**Rules**
- Cursor rules: none found in this repository.
- Copilot rules: none found in this repository.

- When contributing, run tests locally and verify with CI if available.
