# Login Screen Test Plan

## Objective

Verify the OrangeHRM Open Source demo login screen's rendering, input behavior, validation, navigation, and basic usability. This plan is based on the observed elements in [PROJECT_INVENTORY.md](./PROJECT_INVENTORY.md). 


## Scope

**In scope**

- Login page at `https://opensource-demo.orangehrmlive.com/web/index.php/auth/login`
- Visible branding, heading, username and password fields, Login button, recovery action, social links, and footer
- Authentication outcomes using demo credentials shown on the page
- Basic keyboard and viewport usability
- Chromium, Firefox, and WebKit, matching the current Playwright projects

**Out of scope**

- Authenticated application features beyond confirming successful navigation
- Backend/API security, load, and performance testing
- Recovery flow behavior beyond confirming the action opens the expected flow

## Preconditions and Test Data

- The public demo site is reachable and available.
- Start each case from a fresh page at the login URL unless the steps specify otherwise.
- For a positive login, use the demo credentials displayed on the page at execution time. Do not copy credentials into test source, reports, or logs.
- For negative login cases, use deliberately invalid, non-sensitive values.
- Record the observed recovery destination and expected post-login landmark before making those assertions strict; the external demo can change.

## Test Cases

| ID | Priority | Scenario | Steps | Expected result |
| --- | --- | --- | --- | --- |
| LOGIN-001 | P1 | Login page loads | Navigate to the entry URL. | Page title is “OrangeHRM”; the Login heading, Username and Password fields, Login button, branding, and footer are visible. |
| LOGIN-002 | P1 | Username accepts input | Fill Username with a non-sensitive test value. | The entered value is present and editable in the Username field. |
| LOGIN-003 | P1 | Password is masked | Fill Password with a non-sensitive test value. | The field accepts input, and the entered characters are not displayed in plain text. |
| LOGIN-004 | P1 | Submit with both fields empty | Leave both fields empty and select Login. | The user remains unauthenticated and receives validation or an authentication error. Record the observed message and confirm the intended behavior before asserting exact wording. |
| LOGIN-005 | P1 | Submit with username only | Enter a non-sensitive username, leave Password empty, and select Login. | The user remains unauthenticated and receives appropriate feedback for the incomplete credentials. |
| LOGIN-006 | P1 | Submit with password only | Leave Username empty, enter a non-sensitive password, and select Login. | The user remains unauthenticated and receives appropriate feedback for the incomplete credentials. |
| LOGIN-007 | P1 | Reject invalid credentials | Enter deliberately invalid values in both fields and select Login. | Authentication does not succeed; the page provides an error or validation response. No authenticated page is shown. |
| LOGIN-008 | P1 | Accept displayed demo credentials | Enter the current demo credentials displayed on the page and select Login. | Authentication succeeds and navigation reaches the expected authenticated area. Confirm a stable post-login landmark on the live demo before automating this assertion. |
| LOGIN-009 | P2 | Open password recovery | Select “Forgot your password?”. | The expected recovery flow opens. Record and verify the actual destination and page content before asserting exact values. |
| LOGIN-010 | P2 | Keyboard operation | Reload the page, navigate through controls using Tab, enter values, and submit using the keyboard. | Focus moves through the form in a usable order; controls can be operated without a pointer and submission produces the same result as clicking Login. |
| LOGIN-011 | P2 | Social and company links | Inspect the LinkedIn, Facebook, X/Twitter, YouTube, and OrangeHRM footer links; activate each link where safe. | Each link has a meaningful destination matching its label and opens the expected destination. Avoid asserting behavior that depends on third-party availability. |
| LOGIN-012 | P2 | Footer information | Inspect the footer. | OrangeHRM OS version and copyright/company information are displayed. |
| LOGIN-013 | P2 | Responsive layout | Check the page at a narrow mobile viewport and a desktop viewport. | The login controls remain visible, usable, and free from unintended overlap or horizontal scrolling. |

## Execution and Reporting

- Run the applicable cases in each configured Playwright browser project.
- Run negative and positive authentication cases serially if the public demo exhibits rate limits or shared-session behavior.
- Report each case as **Pass**, **Fail**, or **Blocked**. Include browser, viewport, observed result, and a screenshot or trace for failures.
- Redact credentials and other sensitive values from attachments and logs.
- Reconfirm live-site text, recovery behavior, social destinations, and post-login landmarks when the demo changes.

## Current Status

The planned cases are implemented in `tests/login.spec.ts` and `tests/login-auth.spec.ts`. The credential-based test disables tracing and reads the demo credentials from the page at runtime rather than storing them in the test source.

- Chromium: 13 of 13 cases passed.
- Firefox/WebKit matrix: 21 of 39 cases passed. Firefox could not launch (`spawn UNKNOWN`); some WebKit launches also terminated unexpectedly. No assertion failures were reported for tests that launched.

The cross-browser launch failures appear environment-related and should be rechecked in CI or on a machine with working Firefox and WebKit installations.
