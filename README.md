# Demo-Jebna-Web-Automation-Testing
# Jebena Auth Playwright Suite

end-to-end coverage for the `https://jebena.app/` web authentication flows. 

## What is included

- auth coverage for modal behavior, field validation, backend rejection states and keyboard driven submission
- Responsive checks for mobile, tablet and desktop auth usability
- Env-gated live auth flows for positive sign-in and sign-up
- Reporting with HTML, JUnit, trace, screenshot and video artifacts
- GitHub Actions CI for deterministic coverage and optional live-auth execution



## Prerequisites

- Node.js 22+
- npm 11+

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Install Playwright browsers:

   ```bash
   npx playwright install chromium firefox webkit
   ```

3. Create your local environment file:

   ```bash
   Copy-Item .env.example .env
   ```

## Environment variables

The suite reads from `.env` through `dotenv`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `BASE_URL` | No | Defaults to `https://jebena.app` |
| `LIVE_AUTH_ENABLED` | Only for live suite | Enables tests in `tests/live` |
| `E2E_EXISTING_USER_EMAIL` | Live sign-in | Existing user email |
| `E2E_EXISTING_USER_PASSWORD` | Live sign-in | Existing user password |
| `E2E_SIGNUP_EMAIL` | Live sign-up | Email or template for fresh account creation |
| `E2E_SIGNUP_PASSWORD` | Live sign-up | Password for new account creation |

`E2E_SIGNUP_EMAIL` supports `{timestamp}` and `{random}` placeholders so each run can create a unique address, for example:

```text
qa+jebena-{timestamp}-{random}@example.com
```

## Run the suite

- Headless local run:

  ```bash
  npm test
  ```

- Headed debugging:

  ```bash
  npm run test:headed
  ```

- Playwright UI mode:

  ```bash
  npm run test:ui
  ```

- Live auth only:

  ```bash
  npm run test:live
  ```

- Open the HTML report after a run:

  ```bash
  npm run report
  ```

## Test design notes

- `chromium-auth` runs the full deterministic auth suite plus desktop responsive coverage
- `firefox-smoke` and `webkit-smoke` run the essential auth smoke path
- `tablet-responsive` and `mobile-responsive` focus on viewport-specific usability
- `live-auth` is serial and skipped unless `LIVE_AUTH_ENABLED=true` and the required credentials are present
- Third-party Instagram and Facebook embed requests are blocked during tests to reduce flake from unrelated content

## Reporting and artifacts

- Local reporters: `list`, `html`
- CI reporters: `github`, `junit`, `html`
- Trace: `on-first-retry`
- Screenshot: `only-on-failure`
- Video: `retain-on-failure`

Artifacts are stored in:

- `playwright-report/`
- `test-results/`

## CI

The GitHub Actions workflow provides:

- A deterministic job for Chromium, Firefox, WebKit, tablet, and mobile coverage
- A gated live-auth job that runs only when all required GitHub secrets are configured
- Artifact publishing for reports and failure diagnostics

## Notes on live auth

- Positive auth tests depend on real credentials and the live Firebase-backed environment
- If sign-up begins requiring OTP, CAPTCHA, or inbox verification, keep the test focused on the first verifiable success state and document the environment constraint in the pipeline or suite notes
