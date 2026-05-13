# SauceDemo E2E Automation Framework

This repository contains a production-style End-to-End test automation framework built for the SauceDemo application using **Playwright + JavaScript (ESM)**.

The goal of this project is not only to automate test cases, but to demonstrate how a modern, scalable, and maintainable QA automation solution should be designed in a real engineering environment.

The framework focuses on:

- Reliability and test independence
- Maintainable selector strategy
- Clear separation of concerns using Page Object Model
- CI/CD readiness from day one
- Debuggability through traces, videos, and rich reports
- Senior-level Playwright best practices aligned with official documentation

## Tech Stack

- Playwright
- JavaScript (ES Modules)
- Node.js LTS
- GitHub Actions CI/CD
- HTML Reporting + Trace Viewer

## Setup

```bash
git clone https://github.com/Alexisvi14/saucedemo_assessment.git
cd saucedemo_assessment
npm install
npx playwright install
```

## Run the suite

```bash
npm test
```

## Useful commands

```bash
npm run test:headed
npm run test:ui
npm run report
npm run codegen
```

## Project structure

- `pages/` — Page Objects and reusable UI abstractions
- `tests/` — E2E specs
- `fixtures/` — custom Playwright fixture wiring
- `data/` — credentials and shared test data
- `bug-evidence/` — notes for the bug reports
- `.github/workflows/` — CI pipeline

## Testing strategy

- Tests are isolated and runnable independently.
- Locators prefer `getByRole`, `getByText`, and `getByTestId`.
- The Playwright config uses `data-test` as the test-id attribute.
- Artifacts are collected on failure through traces, screenshots, and videos.

## CI
The workflow runs on push to `main` and on pull requests. It installs dependencies, installs Chromium for Playwright, runs the full suite, and uploads reports as artifacts.
