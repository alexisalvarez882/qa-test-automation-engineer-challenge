# Test Coverage Metrics

> **Reference plan:** `test.plan.md` — 32 test cases across 4 sections

---

## Summary

| Metric | Value |
|---|---|
| Total test plan cases | 32 |
| Automated (UI) | 4 tests covering 6 plan cases |
| Automated (API) | 5 tests (outside plan scope) |
| Total automated tests | 9 |
| Not yet automated | 26 plan cases |
| **UI plan coverage** | **18.75% (6 / 32)** |
| Browser / device configurations | 9 (3 desktop · 2 tablet · 4 mobile) |

---

## Coverage by Section

| Section | Cases in Plan | Covered | Not Covered | Coverage |
|---|---|---|---|---|
| Initial Signup Form | 9 | 4 | 5 | 44% |
| Account Information | 8 | 1 | 7 | 12.5% |
| Address & Contact | 7 | 0 | 7 | 0% |
| Edge Cases & Exploratory | 8 | 1 | 7 | 12.5% |
| **Total** | **32** | **6** | **26** | **18.75%** |

---

## Test Case Status — Initial Signup Form

| # | Title | Automated Test | Status |
|---|---|---|---|
| 1 | Valid Signup | `signup.spec.ts` › Smoke Test › Valid Signup | ✅ Covered |
| 2 | Empty Name Field | `signup.spec.ts` › Regression Test › Signup with empty name | ✅ Covered |
| 3 | Empty Email Field | — | ❌ Not automated |
| 4 | Both Fields Empty | — | ❌ Not automated |
| 5 | Invalid Email Format | `signup.spec.ts` › Regression Test › Signup with invalid email format | ✅ Covered |
| 6 | Existing Email | `signup.spec.ts` › Regression Test › Signup with already registered email | ✅ Covered |
| 7 | Email With Spaces | — | ❌ Not automated |
| 8 | SQL Injection in Name | — | ❌ Not automated |
| 9 | XSS in Name Field | — | ❌ Not automated |

---

## Test Case Status — Account Information

| # | Title | Automated Test | Status |
|---|---|---|---|
| 10 | Valid Full Registration | `signup.spec.ts` › Smoke Test › Valid Signup | ✅ Covered |
| 11 | Password Field Empty | — | ❌ Not automated |
| 12 | Very Short Password | — | ❌ Not automated |
| 13 | Very Long Password | — | ❌ Not automated |
| 14 | Date of Birth Boundary | — | ❌ Not automated |
| 15 | Title Radio Selection | — | ❌ Not automated |
| 16 | Newsletter Checkbox | — | ❌ Not automated |
| 17 | Special Offers Checkbox | — | ❌ Not automated |

---

## Test Case Status — Address & Contact

| # | Title | Automated Test | Status |
|---|---|---|---|
| 18 | Country Dropdown | — | ❌ Not automated |
| 19 | Missing Mandatory Address | — | ❌ Not automated |
| 20 | Missing City / State / Zip | — | ❌ Not automated |
| 21 | Special Characters in Address | — | ❌ Not automated |
| 22 | Numeric-Only Zip Validation | — | ❌ Not automated |
| 23 | Mobile Number Format | — | ❌ Not automated |
| 24 | Mobile With Letters | — | ❌ Not automated |

---

## Test Case Status — Edge Cases & Exploratory

| # | Title | Automated Test | Status |
|---|---|---|---|
| 25 | Max-Length Name Field | — | ❌ Not automated |
| 26 | Duplicate Registration | `signup.spec.ts` › Regression Test › Signup with already registered email | ✅ Covered |
| 27 | Back Button After Signup | — | ❌ Not automated |
| 28 | Refresh During Registration | — | ❌ Not automated |
| 29 | Case Sensitivity in Email | — | ❌ Not automated |
| 30 | Email With Plus Alias | — | ❌ Not automated |
| 31 | Concurrent Registration | — | ❌ Not automated |
| 32 | Form Tab Order | — | ❌ Not automated |

---

## Backend API Coverage (Outside Test Plan Scope)

These tests exercise the REST API directly via `LoginClient` and provide a secondary verification layer independent of the UI.

| Test | Endpoint | Type | Status |
|---|---|---|---|
| POST verifyLogin — valid credentials | `POST /api/verifyLogin` | Positive | ✅ Automated |
| GET getUserDetailByEmail — valid email + user field assertions | `GET /api/getUserDetailByEmail` | Positive | ✅ Automated |
| POST verifyLogin — wrong password | `POST /api/verifyLogin` | Negative | ✅ Automated |
| POST verifyLogin — non-existent email | `POST /api/verifyLogin` | Negative | ✅ Automated |
| GET getUserDetailByEmail — non-existent email | `GET /api/getUserDetailByEmail` | Negative | ✅ Automated |

---

## Cross-Browser / Device Coverage

Each automated test runs across all 9 projects configured in `playwright.config.ts`.

| Project | Engine | Form Factor | Orientation |
|---|---|---|---|
| `desktop-chrome` | Chromium | Desktop | — |
| `desktop-firefox` | Firefox | Desktop | — |
| `desktop-safari` | WebKit | Desktop | — |
| `tablet-ipad` | WebKit | Tablet | Portrait |
| `tablet-ipad-landscape` | WebKit | Tablet | Landscape |
| `mobile-iphone` | WebKit | Mobile | Portrait |
| `mobile-iphone-landscape` | WebKit | Mobile | Landscape |
| `mobile-android` | Chromium | Mobile | Portrait |
| `mobile-android-landscape` | Chromium | Mobile | Landscape |

---