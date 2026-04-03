# EmblemHealth Playwright + TypeScript Portfolio Project

This project demonstrates a QA automation portfolio using **Playwright + TypeScript** against the public EmblemHealth website.

## Coverage

### Web UI Test Suites
- **Smoke suite**: basic page load and critical CTA visibility
- **Regression suite**: key content/module validation for public pages
- **Integration-style suite**: public user flow and footer/CTA checks

### API / Endpoint Test Suite
This project also includes **20 API-style tests** using Playwright's `request` fixture to validate public website endpoints:
- HTTP status checks
- content-type validation
- body content assertions
- response-time checks
- robots.txt and sitemap validation
- contact, provider, and legal endpoint checks

## Test Files
- `tests/smoke.spec.ts`
- `tests/regression.spec.ts`
- `tests/integration.spec.ts`
- `tests/api.spec.ts`

## Run
```bash
npm install
npx playwright install
npm run test
```

Run only API tests:
```bash
npm run test:api
```

Run only web tests:
```bash
npm run test:web
```

## Architecture
- `tests/`: spec files organized by suite
- `utils/page-helpers.ts`: shared helper methods
- `utils/test-data.ts`: centralized test data and endpoint constants

## Portfolio Talking Point
This project shows how to structure maintainable automation using TypeScript, reusable helpers, layered test suites, and a mix of UI plus API coverage for regression validation.
