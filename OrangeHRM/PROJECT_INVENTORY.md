# Project Inventory

## Application

| Item | Details |
| --- | --- |
| Application | OrangeHRM Open Source demo |
| Entry page | https://opensource-demo.orangehrmlive.com/web/index.php/auth/login |
| Page title | OrangeHRM |
| Page type | Login |
| Inventory reviewed | 2026-12-03 |

This inventory describes the publicly accessible login page only. It does not claim that authentication or post-login behavior has been tested.

## Observed Page Elements

| Element | Observed details |
| --- | --- |
| Branding | Company branding image and OrangeHRM logo |
| Login heading | “Login” |
| Username | Textbox with accessible name “Username” |
| Password | Textbox with accessible name “Password” |
| Submit | Button with accessible name “Login” |
| Password recovery | “Forgot your password?” link/action |
| Demo credentials | The page displays demo login credentials; values are intentionally not copied into this inventory |
| Social links | LinkedIn, Facebook, X/Twitter, and YouTube |
| Version | OrangeHRM OS 5.9 |
| Footer | OrangeHRM, Inc. copyright notice |

## Suggested Test Coverage

These are candidate checks based on the visible page, not existing automated tests:

- The login page loads at the entry URL and displays the expected title and login form.
- Username and password fields accept input; the password is masked.
- Submitting empty or invalid credentials produces an appropriate validation or authentication response.
- Submitting valid demo credentials reaches the expected authenticated page.
- The password-recovery action opens the expected recovery flow.
- Social and company links have the expected destinations.
- The form remains usable at supported viewport sizes and with keyboard navigation.

Authentication outcomes and destinations should be confirmed against the live demo before asserting them in tests, as the external site may change.

## Automation Project

| Item | Current setup |
| --- | --- |
| Test framework | Playwright Test (`@playwright/test`) |
| Test directory | `tests/` |
| Browser projects | Chromium, Firefox, and WebKit |
| Reporter | HTML |
| CI workflow | `.github/workflows/playwright.yml` |

No test spec files were present in `tests/` when this inventory was created.
