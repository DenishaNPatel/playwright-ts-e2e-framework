# Playwright + TypeScript E2E Framework

A hybrid UI + API test automation framework for the [Toolshop practice application](https://github.com/testsmith-io/practice-software-testing), built to show how I design test suites that stay fast, readable, and trustworthy as they grow.

> This repository contains **only test code**. The application under test is not included or redistributed; see [Running the app under test](#running-the-app-under-test).

## What this demonstrates

- **Hybrid testing:** state is created through the API, and the UI is used only for behaviour that needs a browser.
- **Maintainable design:** typed config, fixtures, page objects, and a reusable header component.
- **Quality gates beyond functional tests:** automated accessibility checks (axe) and component-level visual regression.
- **CI/CD:** GitHub Actions with a browser matrix, sharding, merged reports, and failure evidence.
- **Engineering judgement:** documented design decisions, a flaky-test policy, and honest limitations.

## Architecture

```mermaid
flowchart LR
    subgraph Tests
        S[smoke] ~~~ A[api] ~~~ U[ui] ~~~ H[hybrid] ~~~ AC[a11y] ~~~ V[visual]
    end
    Tests --> F[Fixtures]
    F --> API[API clients<br/>auth, users, products, carts]
    F --> PO[Page objects<br/>+ header component]
    F --> D[Data builders]
    API --> Cfg[Typed config<br/>+ health check]
    PO --> Cfg
    API --> T[(Toolshop API)]
    PO --> W[(Toolshop UI)]
```

Tests never talk to Playwright directly for setup. They request fixtures (`registeredUser`, `cartWithProduct`, `customerApi`), which build state through the API layer, then drive the UI through page objects.

## Project structure

```
src/
  api/          typed API client and per-resource modules
  components/   reusable UI components (header)
  config/       environment config, paths, global health check
  data/         test data builders
  fixtures/     Playwright fixtures (API clients, page objects, seeded data)
  pages/        page objects
  utils/        helpers (accessibility scanning)
tests/
  smoke/  api/  ui/  ui/authenticated/  hybrid/  a11y/  visual/
  auth.setup.ts   logs in once and saves the session
.github/
  workflows/e2e.yml
  actions/start-toolshop/   optional: run Toolshop in Docker on the runner
```

## Tech stack

Playwright, TypeScript, Node.js, axe-core, Allure (optional), GitHub Actions, Docker (optional, for the app under test).

## Getting started

**Prerequisites:** Node.js (LTS), Git, and a running Toolshop instance.

```bash
git clone https://github.com/DenishaNPatel/playwright-ts-e2e-framework.git
cd playwright-ts-e2e-framework
npm ci
npx playwright install --with-deps
cp .env.example .env
```

### Running the app under test

Toolshop is a separate project with its own license. Its README restricts redistribution and public hosting without permission, so this repo does not bundle it. Clone it separately and follow its instructions:

```bash
git clone https://github.com/testsmith-io/practice-software-testing
cd practice-software-testing
docker compose up -d
docker compose exec laravel-api php artisan migrate:fresh --seed
```

The UI runs at `http://localhost:4200` and the API at `http://localhost:8091` (check Toolshop's README for current ports).

### Configuration

All settings come from environment variables, with `.env` as the local source:

| Variable | Purpose | Default |
|---|---|---|
| `BASE_URL` | UI address | `http://localhost:4200` |
| `API_URL` | API address | `http://localhost:8091` |
| `TEST_ENV` | `local` or `ci` (timeouts) | `local` |
| `CUSTOMER_EMAIL` / `CUSTOMER_PASSWORD` | Seeded customer account | Toolshop demo user |
| `RUN_QUARANTINE` | Set to include `@quarantine` tests | unset |

A health check runs before every test run and stops immediately with a clear message if the UI or API is unreachable.

## Running the tests

| Command | Runs |
|---|---|
| `npm test` | Everything |
| `npm run test:smoke` | Smoke and framework sanity checks |
| `npm run test:api` | API tests |
| `npm run test:ui` | UI tests, including pre-authenticated ones |
| `npm run test:hybrid` | API-setup + UI-verification tests |
| `npm run test:a11y` | Accessibility checks |
| `npm run test:visual` | Visual regression |
| `npm run report` | Open the Playwright HTML report |
| `npm run allure:serve` | Build and open the Allure report (needs Java) |

## Test suites

| Suite | What it covers | Browsers |
|---|---|---|
| API | Auth, registration (data-driven by country), products, carts | Chromium |
| UI | Login, storefront, search, product navigation, account | Chromium, Firefox, WebKit |
| Hybrid | API-created users and carts verified through the UI | Chromium, Firefox, WebKit |
| Accessibility | axe scans of key pages, failing on critical/serious issues | Chromium |
| Visual | Component-level screenshots (login form, header) | Chromium |

## CI pipeline

On every push and pull request, GitHub Actions:

1. Runs tests across **Chromium (2 shards), Firefox, and WebKit** in parallel.
2. Uploads a **blob report per shard**, then merges them into one HTML report.
3. Keeps **traces, screenshots, and video only for failures**, to keep artifacts small.
4. Supports a manual **"regenerate visual baselines"** run so baselines are created on the same OS as CI.

The target is configurable: by default CI tests the hosted practice site, and a repository variable switches it to a Dockerised local Toolshop. See `.github/workflows/e2e.yml`.

## Design decisions

| Decision | Why | Trade-off |
|---|---|---|
| **API for setup, UI for verification** | Faster, less flaky, and failures point at the feature under test | Couples some tests to API behaviour, so one UI-only path is kept as a safety net |
| **Fixtures instead of base classes** | Composable and lazy: a test only builds what it asks for | Slightly more indirection for newcomers |
| **Worker-scoped login token** | One login per worker instead of per test | Token shared within a worker, so tests must not mutate the account |
| **Login in a `setup` project with saved session** | Authenticated UI tests skip the login screen | A broken login blocks only the authenticated project, not API tests |
| **Typed config with one precedence rule** (env var → `.env` → default) | No hardcoded URLs; same tests run anywhere | A small amount of upfront code |
| **Fail-fast health check** | A stopped app produces one clear message, not dozens of timeouts | One extra request per run |
| **Country-aware test data builders** | Addresses always pass the app's validation, and every run uses unique users | Supported countries are a maintained list |
| **API, a11y and visual tests on Chromium only** | These results don't vary by browser, so repeating them wastes CI time | Browser-specific API/visual differences would go unnoticed |
| **Component-level visual tests** | Full-page screenshots break on data changes | Less coverage per test |
| **Block only critical/serious accessibility issues** | Keeps the signal useful; full results are attached to every run | Lower-impact issues don't fail the build |

## Flaky test policy

A test that passes and fails without a code change is treated as a defect in the suite.

1. **Detect:** CI retries failures twice. A test that fails and then passes is reported as *flaky* instead of silently passing.
2. **Investigate:** reproduce with `npx playwright test <file> --repeat-each=20` and read the trace. No fixed sleeps; use web-first assertions and wait for a real condition.
3. **Quarantine:** if it can't be fixed quickly, tag it `@quarantine`. Quarantined tests are skipped by default, run on demand with `RUN_QUARANTINE=1`, and need an owner and an issue link.
4. **Fix or delete:** a quarantined test is fixed or removed within 7 days. It is never left to rot.

## Known limitations and next steps

- Tests run against a practice app, so coverage is illustrative, not exhaustive.
- Accessibility known issues: none at the time of writing.
- Visual baselines are Linux-only in CI. Local runs on other operating systems need their own baselines.
- Next: replace the UI login in the auth setup with API login plus token injection, add cart and checkout end-to-end flows, publish the report to GitHub Pages.

## Acknowledgements

Tests target [Toolshop](https://github.com/testsmith-io/practice-software-testing) by Testsmith. This project is not affiliated with it.

