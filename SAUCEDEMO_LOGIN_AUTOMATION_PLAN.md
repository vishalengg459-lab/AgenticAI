# SauceDemo Login – JavaScript Automation, Execution & Self-Healing Plan

## 1. Scope and mandatory locations

**Application:** https://www.saucedemo.com/  
**Language:** JavaScript (Node.js)  
**UI automation:** Playwright for JavaScript  
**Test runner:** Playwright Test (`@playwright/test`)  
**Acceptance-criteria source:** `/user-stories/`  
**Required test-script location:** `/tests/vishalE2Efolder/`

Do not generate Java, Maven, or TestNG code for this task. Use `.js` test files unless the repository is explicitly configured for TypeScript.

## 2. Source-of-truth rule for acceptance criteria

1. Read the files in `/user-stories/` before test design or implementation.
2. Discover the actual filenames and formats; do not assume a particular story filename.
3. Extract each AC ID, exact requirement, priority, and expected outcome.
4. Create a traceability table linking each source AC to one or more test cases in `/tests/vishalE2Efolder/`.
5. Preserve the story wording. Record ambiguity, contradictions, or missing expected results as open questions.
6. If the folder is missing or has no readable ACs, stop and request the correct story source. Do not silently substitute this plan's baseline list.

The AC01–AC16 list in the earlier QA discussion is a reference checklist only. The checked-in `/user-stories/` content is authoritative unless the user explicitly confirms otherwise.

## 3. Proposed project layout

Adapt to the repository's existing conventions without overwriting unrelated files.

```text
user-stories/
  <existing story files>              # Read as source of truth

tests/
  vishalE2Efolder/
    login.spec.js                      # Required test scripts
    pages/
      LoginPage.js                     # Login page locators/actions
      InventoryPage.js                 # Products page/logout/auth checks
    test-data/                         # Optional non-secret test data

docs/
  SAUCEDEMO_LOGIN_AUTOMATION_PLAN.md

playwright.config.js                   # Reuse existing config if present
package.json                           # Reuse existing scripts/dependencies
```

The requested test scripts must be located in `/tests/vishalE2Efolder/`. Page objects may be nested under that directory or live in an established shared page-object directory.

## 4. Entry and exit criteria

### Entry criteria
- `/user-stories/` exists and contains readable acceptance criteria.
- Repository working tree and current branch have been inspected.
- Node.js/package manager versions and project module style are known.
- Playwright and the required browser are installed/configured.
- SauceDemo is reachable from the execution environment.

### Exit criteria
- Every in-scope AC has a mapped test or a documented reason it is not automated.
- Focused tests and the relevant regression suite have actual recorded results.
- Failures have been classified and investigated.
- Any locator repair has DOM/trace evidence, a healing-log entry, and a clean re-run.
- Reports, screenshots, and traces are retained according to repository policy.

## 5. Test design and traceability

Build this table from the actual `/user-stories/` files. Do not assume AC IDs or expected outcomes without reading them.

| Source file | AC ID | Test ID / test title | Expected result from story | Priority | Status |
|---|---|---|---|---|---|
| Populate from `/user-stories/` | | | | | Not run |

Previously discussed SauceDemo login scenarios to cross-check against the stories:

| Reference AC | Scenario | Expected behavior to verify |
|---|---|---|
| AC01 | Valid standard user login | Products page displayed |
| AC02 | Invalid username + valid password | Login rejected with an appropriate error |
| AC03 | Valid username + invalid password | Login rejected with an appropriate error |
| AC04 | Both credentials invalid | Login rejected with an appropriate error |
| AC05 | Empty username | Required username validation |
| AC06 | Empty password | Required password validation |
| AC07 | Both fields empty | Required-field validation |
| AC08 | Password masking | Password input masks typed characters |
| AC09 | Locked-out user | Login rejected with locked-out message |
| AC10 | Dismiss login error | Error banner is dismissed |
| AC11 | Enter-key submission | Form submits and expected outcome appears |
| AC12 | Username casing | Actual behavior verified and documented |
| AC13 | Password casing | Incorrect password casing rejected |
| AC14 | Direct `/inventory.html` navigation while unauthenticated | Protected inventory content is not accessible |
| AC15 | Refresh after successful login | Actual session/refresh behavior documented and asserted |
| AC16 | Browser Back after logout | Authenticated inventory content is not exposed |

These are a reference checklist, not permission to override different or newer requirements in `/user-stories/`.

## 6. Test data

Use only public SauceDemo demo accounts:

| Purpose | Username | Password |
|---|---|---|
| Standard login | `standard_user` | `secret_sauce` |
| Locked account | `locked_out_user` | `secret_sauce` |
| Other published demo accounts | `problem_user`, `performance_glitch_user`, `error_user`, `visual_user` | `secret_sauce` |
| Invalid username | `invalid_user` | `secret_sauce` |
| Invalid password | `standard_user` | `wrong_password` |

Never place private credentials in source control, reports, screenshots, or logs. Do not print passwords in test output.

## 7. JavaScript automation architecture

### Page objects
- `LoginPage`: username/password fields, Login button, error banner, dismiss control, login actions, and password input state.
- `InventoryPage`: Products heading, inventory state, menu/logout actions, and protected-page checks.

### Test scripts
- Keep login test scripts under `/tests/vishalE2Efolder/`, for example `login.spec.js`.
- Keep assertions and AC intent in the Playwright spec; keep reusable selectors/actions in page objects.
- Include AC IDs in test titles or annotations.
- Prefer accessible role/label/placeholder/test-id locators.
- Use Playwright auto-waiting and web-first assertions; avoid fixed sleeps.
- Keep tests isolated and repeatable; do not depend on test execution order.
- Use existing fixtures, reporters, and configuration rather than introducing duplicate infrastructure.

## 8. Execution plan

### Phase A – Inspect
1. Run `git status --short` and identify the branch.
2. Read all relevant files in `/user-stories/` and extract ACs.
3. Inspect `package.json`, lockfile, Playwright config, test fixtures, page objects, reporters, and CI scripts.
4. Confirm Node.js/package manager versions and browser installation.

### Phase B – Implement
1. Create/update the AC traceability table in this document.
2. Add or update page objects using existing project conventions.
3. Add test scripts under `/tests/vishalE2Efolder/`.
4. Configure failure screenshots/traces only as needed and consistent with the project.

### Phase C – Focused execution
Run the focused spec using the repository's actual package script/configuration. A typical command, if supported, is:

```bash
npx playwright test tests/vishalE2Efolder/login.spec.js
```

### Phase D – Regression execution
After focused tests pass, run the relevant suite. A typical command, if supported, is:

```bash
npx playwright test tests/vishalE2Efolder
```

Review the generated report with `npx playwright show-report` only if the configured reporter produces a Playwright HTML report. Do not assume commands or paths without inspecting the repository.

## 9. Execution record

| Field | Value |
|---|---|
| Date/time and timezone | |
| Git branch | |
| Commit under test | |
| Node.js version | |
| Package manager/version | |
| Playwright version | |
| Browser/version | |
| Environment | SauceDemo public demo site |
| Command | |
| Total / passed / failed / skipped | |
| Report location | |
| Trace/screenshot location | |

### Per-AC result

| AC ID | Test file / test title | Result (Pass/Fail/Blocked/Not run) | Evidence / defect |
|---|---|---|---|
| Populate from `/user-stories/` | | Not run | |

Never pre-fill results as passed. Update only from actual execution evidence.

## 10. Failure diagnosis and self-healing

### Failure classification
- **Locator:** selector no longer identifies the intended element or is ambiguous.
- **Synchronization:** transient state or navigation timing issue.
- **Test data:** invalid, unavailable, or contaminated account/session.
- **Environment:** site/network/browser/dependency issue.
- **Application defect:** actual behavior regression.
- **Requirement/assertion:** ambiguous or conflicting expected result.
- **Framework/configuration:** fixture, runner, browser lifecycle, or reporter issue.

### Healing sequence
1. Preserve the original exception, screenshot, trace, logs, URL, and browser details.
2. Inspect current DOM/accessibility state and trace at the failure point.
3. Confirm the failure is truly a locator issue rather than product behavior.
4. Propose the smallest selector change supported by observed DOM evidence.
5. Update only the relevant locator and log the old/new selector and evidence.
6. Re-run the failed test in isolation, related tests, and then the relevant suite.

### Guardrails
- Maximum one locator repair proposal per failing locator per run.
- No guessed selectors or broad catch-all fallbacks.
- Never weaken/remove assertions to obtain a green run.
- Never auto-heal authentication, authorization, locked-account, or security/business-rule failures.
- If the live app conflicts with the story, raise a discrepancy rather than changing the AC.
- A repair is accepted only after a fresh re-run passes; escalate if it still fails.

## 11. Healing log

| Date/time | AC/Test ID | Failure category | Original issue/locator | DOM/trace evidence | Repair | Re-run result |
|---|---|---|---|---|---|---|
| | | | | | | |

## 12. Reporting and artifacts

Retain according to repository policy:
- Playwright test results and configured HTML/JUnit report.
- Trace and screenshot for failed tests.
- Console/network logs where useful and available.
- AC traceability and execution record.
- Healing log with evidence and re-run result.

Do not commit bulky generated reports, browser binaries, secrets, or local environment files unless repository policy requires them. Ensure `.gitignore` covers local outputs.

## 13. Git workflow

1. Inspect branch and working tree before editing.
2. Preserve unrelated changes.
3. Review the complete diff and stage only the intended prompt, plan, and automation files.
4. Review `git diff --cached` before committing.
5. Commit only after explicit user authorization; do not push unless explicitly requested.

Suggested commit message:

```bash
git commit -m "test: add SauceDemo JavaScript login automation"
```

## 14. Risks and assumptions

- SauceDemo is a public demo site; availability and behavior may change.
- The `/user-stories/` directory is the source of truth; the plan cannot be finalized until its actual ACs are read.
- Direct navigation, refresh, casing, and browser-history behavior must be verified against the live app and the story wording.
- This document is a plan; it does not claim tests have been implemented or executed.

## 14.1 POM-based Execution Record

| Field | Value |
|---|---|
| Date | 2026-12-20 |
| Browser | Chromium, headed |
| Test | AC4 - finish shows confirmation and returns to products |
| Framework style | Playwright fixtures + Page Object Model |
| Command | `npx playwright test ... --grep "AC4 - finish" --project=chromium --headed --workers=1 --reporter=list` |
| Result | 1 passed, 0 failed, 0 skipped |

## 15. Implemented POM and Framework Golden Rules

### Page Object Model structure

- `LoginPage`: login URL, credential fields, login action, and login navigation.
- `InventoryPage`: products state, add-to-cart action, and cart navigation.
- `CartPage`: cart item review and continue-to-checkout navigation.
- `CheckoutInformationPage`: shipping fields, required-field validation, continue, and cancellation actions.
- `CheckoutOverviewPage`: order summary, totals, finish, and cancel actions.
- `CheckoutCompletePage`: confirmation state and Back Home navigation.
- `fixtures/pages.fixture.js`: injects each page object into tests.
- `test-data/checkout.data.js`: stores public demo credentials and non-secret checkout data.

### Framework golden rules

1. Tests must not contain CSS, XPath, or `data-test` locators directly.
2. Locators and browser interactions belong only in page objects.
3. Assertions may live in page-object state methods; specs describe AC intent and test flow.
4. Tests must use Playwright fixtures and web-first assertions.
5. Test data must be isolated and reusable; public demo credentials only.
6. Tests must be independent and must not rely on execution order.
7. Navigation and state waits must use Playwright URL/assertion waiting, not fixed sleeps.
8. One happy-path journey should be explicitly supported as a focused Chromium run.
9. Failed locator changes require DOM/trace evidence and focused re-run validation.
10. AC and live-application discrepancies must be documented instead of weakening assertions.
11. Generated reports and screenshots are retained under repository ignore rules.
12. Use one worker and `slowMo` for demonstrations when visible browser execution is requested.

### Mandatory run pattern

```powershell
npm run test:chrome:happy
npx playwright test tests/vishalE2Efolder/login.spec.js --project=chromium --headed --workers=1
```

## 16. Manual GitHub Actions Workflow

The workflow is available under **Actions → SauceDemo Playwright E2E → Run workflow**.

Before starting a run, select:

| Input | Options |
|---|---|
| Branch name | Git branch to check out, default `main` |
| Tag name | Optional tag; when provided it takes precedence over the branch |
| Target environment | `none`, `QA`, `Staging`, or `Production` |

The workflow checks out the selected branch, installs Node and the selected browser, runs the chosen Playwright scope against the entered URL, and uploads reports, screenshots, traces, and test results as a 30-day artifact.

Workflow file: `.github/workflows/playwright.yml`

### Robust workflow behavior

- Validates that the selected branch or tag exists before test execution.
- Resolves QA, Staging, Production, custom URL, browser, scope, retry, and slow-motion settings.
- Supports Chromium, Firefox, WebKit, or all-browser matrix execution.
- Cancels older duplicate runs for the same workflow, environment, and ref.
- Runs nightly at 04:00 UTC and on pushes or pull requests to `main`/`master`.
- Retains HTML, JUnit, custom, trace, screenshot, and video evidence.
- Publishes run parameters and browser status to GitHub Actions summaries.
- Uses timeout, single-worker execution, retries, and failure evidence for stable CI runs.
- QA, Staging, and Production selections use GitHub Environment protection rules if those environments are configured.

## 16.1 Full Framework Validation

| Field | Value |
|---|---|
| Browser | Chromium |
| Workers | 1 |
| Scope | Complete SauceDemo checkout suite |
| Command | `npm run test:chrome:all` |
| Result | 7 passed, 0 failed, 0 skipped |
| Duration | Approximately 77 seconds |
| Custom report | `reports/saucedemo-report.html` |
| Standard report | `playwright-report/` |
| JUnit report | `test-results/playwright-junit.xml` |
