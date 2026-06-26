# Contributing to Universal Cookie Consent

Thank you for your interest in contributing! This guide will help you get started.

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Development Setup

Prerequisites: Node.js 22 LTS, npm 10+.

```bash
git clone https://github.com/jjviscomi/universal-cookie-consent.git
cd universal-cookie-consent
npm install
npm run build
npm run test:coverage
```

## Development Commands

- `npm run build` - Build the core library
- `npm run test` - Run unit tests
- `npm run test:coverage` - Run tests with 100% coverage enforcement
- `npm run test:e2e` - Run Playwright E2E tests
- `npm run lint` - Lint source code
- `npm run format` - Format with Prettier
- `npm run docs:dev` - Start docs dev server
- `npm run typecheck` - TypeScript type checking

## Pull Request Requirements

1. All tests pass with 100% coverage maintained
2. Lint and typecheck pass
3. Use conventional commit messages: `feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`
4. Include tests for new functionality
5. Update documentation if applicable

## Adding a New Language Translation

1. Edit `packages/core/src/i18n/translations.ts`
2. Add your language to the `LANGUAGE_TRANSLATIONS` record
3. Include all 23 translation keys
4. Add corresponding tests in `packages/core/__tests__/translations.test.ts`

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
