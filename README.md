# QA Test Automation — Automation Exercise

End-to-end and API test suite for [https://automationexercise.com](https://automationexercise.com), built with Playwright and TypeScript.

---

## Technologies

| Technology                                   | Purpose |
|----------------------------------------------|---|
| [Playwright](https://playwright.dev)         | Browser automation and API testing |
| [TypeScript](https://www.typescriptlang.org) | Type-safe test code |
| [Faker.js](https://fakerjs.dev)              | Dynamic test data generation |
| [dotenv](https://github.com/motdotla/dotenv) | Environment variable management |
| Node.js (22)                                 | Runtime |

---

## Application Under Test

**URL:** [https://automationexercise.com](https://automationexercise.com)

A publicly available e-commerce demo site used as a stable testing target. The suite covers the **user signup flow** end-to-end and validates user authentication via the site's REST API.

Tested flows:
- New user registration (full form — initial signup + account information + address)
- Duplicate email registration (error handling)
- Invalid input validation (empty name, malformed email)
- Backend authentication (`POST /api/verifyLogin`)
- Backend user retrieval (`GET /api/getUserDetailByEmail`)

---

## Requirements

- **Node.js 22+** — [Download](https://nodejs.org)
- **npm** (bundled with Node.js)
- A `.env` file at the project root (see [Environment Variables](#environment-variables))

---

## Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd qa-test-automation-engineer-challenge-main

# 2. Install Node dependencies
npm ci

# 3. Install Playwright browsers
npx playwright install --with-deps
```

---

## Environment Variables

Create a `.env` file in the project root:

```env
PLAYWRIGHT_DEFAULT_PASSWORD=your_test_password_here
```

| Variable | Required | Description |
|---|---|---|
| `PLAYWRIGHT_DEFAULT_PASSWORD` | Yes | Password used when registering test accounts via `SignupEntity` |

---

## Running the Tests

### Run all tests (default: `desktop-chrome`)

```bash
npm run test
```

### Run all tests across every configured project

```bash
npx playwright test
```

### Run a specific project

```bash
# Desktop
npx playwright test --project=desktop-chrome
npx playwright test --project=desktop-firefox
npx playwright test --project=desktop-safari

# Tablet
npx playwright test --project=tablet-ipad
npx playwright test --project=tablet-ipad-landscape

# Mobile
npx playwright test --project=mobile-iphone
npx playwright test --project=mobile-iphone-landscape
npx playwright test --project=mobile-android
npx playwright test --project=mobile-android-landscape
```

### Run a specific spec file

```bash
npx playwright test tests/signup.spec.ts
npx playwright test tests/login.spec.ts
```

### Run by test suite tag

```bash
# Smoke tests only
npx playwright test --grep "Smoke Test"

# Regression tests only
npx playwright test --grep "Regression Test"
```

### Run in headed mode (visible browser)

```bash
npm run test:headed
```

---

## Viewing Reports

### Open the HTML report after a run

```bash
npm run test:report
```

This opens the Playwright HTML report in your default browser. The report includes:
- Pass / fail status per test and project
- Step-by-step trace on failure
- Screenshots captured on failure
- Full request/response log for API tests

### Trace viewer (for failed tests)

Traces are collected on the first retry of any failing test. To inspect a trace:

```bash
npx playwright show-trace path/to/trace.zip
```

---

## Project Structure

```
.
├── .github/
│   └── workflows/
│       └── playwright.yml       # CI workflow
├── backend/
│   ├── interfaces/
│   │   └── login.response.interface.ts
│   └── login.client.ts          # API client (verifyLogin, getUserDetailByEmail)
├── entities/
│   └── signup.entity.ts         # Test data model (faker-generated)
├── pages/
│   ├── components/
│   │   └── top.navigation.bar.page.ts
│   ├── base.page.ts
│   ├── home.page.ts
│   ├── login.signup.page.ts
│   ├── signup.page.ts
│   └── created.account.page.ts
├── tests/
│   ├── signup.spec.ts           # UI signup tests (smoke + regression)
│   └── login.spec.ts            # API tests (verifyLogin + getUserDetailByEmail)
├── utils/
│   ├── signup.action.ts         # Shared signup helper used by fixtures and beforeAll
│   ├── test.setup.ts            # Playwright fixture definitions
│   ├── test.suite.enum.ts
│   └── title.enum.ts
├── playwright.config.ts
├── TEST_COVERAGE.md             # Coverage metrics mapped to the test plan
└── test.plan.md                 # Full manual test plan (32 cases)
```

---

## GitHub Actions

The workflow file is located at `.github/workflows/playwright.yml`.

### Triggers

| Event | Condition |
|---|---|
| Pull request | Targeting `main` |
| Scheduled | Every weekday at 07:00 UTC (`0 7 * * 1-5`) |

### Matrix strategy

Each of the 9 Playwright projects runs as an independent parallel job. WebKit-based projects (Safari, iPad, iPhone) run on `macos-latest`; Chromium and Firefox projects run on `ubuntu-latest`.

```
desktop-chrome    → ubuntu-latest
desktop-firefox   → ubuntu-latest
desktop-safari    → macos-latest
tablet-ipad       → macos-latest
tablet-ipad-landscape → macos-latest
mobile-iphone     → macos-latest
mobile-iphone-landscape → macos-latest
mobile-android    → ubuntu-latest
mobile-android-landscape → ubuntu-latest
```

`fail-fast: false` ensures all projects finish even when one fails, giving a full cross-browser picture on every run.

### Artifacts

Each job uploads two artifacts (retained 7 days):
- `playwright-report-<project>` — full HTML report
- `test-results-<project>` — `test-results.json`

### Required secret

Add the following secret to your repository under **Settings → Secrets and variables → Actions**:

| Secret | Description |
|---|---|
| `PLAYWRIGHT_DEFAULT_PASSWORD` | Password used when creating test accounts |

---

## Documentation

| File | Description |
|---|---|
| [`test.plan.md`](test.plan.md) | Full manual test plan with 32 cases across 4 sections (Initial Signup Form, Account Information, Address & Contact, Edge Cases & Exploratory) |
| [`TEST_COVERAGE.md`](TEST_COVERAGE.md) | Automation coverage metrics — maps each test plan case to its automated test, shows section-level coverage percentages, and lists prioritised automation gaps |