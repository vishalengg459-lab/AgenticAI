# SauceDemo Chrome E2E Execution Planner

## Objective

Execute the checkout automation workflow only in Google Chrome, visibly (`--headed`), and continue until every applicable test case passes.

## Source of Truth

- Application: https://www.saucedemo.com/
- Acceptance criteria: `user-stories/login.md`
- Test location: `tests/vishalE2Efolder/login.spec.js`
- Public test credentials: `standard_user` / public demo password

## Execution Rules

1. Run only the Chromium project.
2. Use one worker for visible, sequential browser execution.
3. Retain screenshots and traces for failures.
4. Do not weaken assertions or change application/business behavior to force a pass.
5. Do not create assumptions for AC5; record live behavior as a discrepancy if SauceDemo accepts special-character input.
6. Re-run after every fix.
7. Stop only when the Chrome suite has 0 failed tests.

## Pre-Execution Checklist

- [ ] Chrome/Chromium installed
- [ ] Node.js and npm available
- [ ] Playwright available
- [ ] SauceDemo reachable
- [ ] No obsolete duplicate failing tests remain
- [ ] Only Chromium project is selected

## Test Cases

| ID | Test | Expected Result |
|---|---|---|
| AC1 | Cart review | Cart displays item name, description, price, quantity, and checkout options |
| AC2 | Checkout required fields | Empty First Name, Last Name, and Postal Code fields show the required-field errors |
| AC3 | Checkout overview | Overview shows item, subtotal, tax, total, Cancel, and Finish |
| AC4 | Order completion | Finish shows confirmation and Back Home returns to inventory |
| AC5 | Invalid checkout data | Story requires rejection; live behavior must be verified and discrepancies documented |
| AC3/AC4 | Cancel checkout | Cancel from overview follows the application-defined return behavior |
| Technical | Mobile viewport | Checkout form fields remain visible at a mobile viewport |

## Execution Command

```powershell
npx playwright test tests/vishalE2Efolder/login.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Failure Handling

- Capture the exact failure and error context.
- Classify the issue as application behavior, assertion defect, locator defect, synchronization issue, or framework issue.
- For locator issues, change only the smallest selector supported by observed DOM evidence.
- For product-versus-story discrepancies, preserve the story requirement and document the live app behavior.
- Never hide or remove failing assertions merely to achieve a green run.

## Exit Criteria

- Chrome execution completes visibly.
- Every applicable test passes.
- Any AC5 or other story mismatch is documented with evidence.
- Final execution record includes passed, failed, and skipped counts.
- Playwright HTML/list evidence is retained under `test-results/` or `playwright-report/`.

## Execution Record

| Field | Value |
|---|---|
| Browser | Chromium/Chrome |
| Mode | Headed |
| Workers | 1 |
| Action speed | 800 ms slowMo |
| Status | Passed |
| Total | 1 |
| Passed | 1 |
| Failed | 0 |
| Skipped | 0 |
| Test | `AC4 - finish shows confirmation and returns to products` |
