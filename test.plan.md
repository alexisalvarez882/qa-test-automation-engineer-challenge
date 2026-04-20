# Signup Test Cases

## Initial Signup Form

| # | Test Title | Description | Expected Result |
|---|-----------|-------------|-----------------|
| 1 | Valid Signup | Enter a valid, unused name and email on the signup form and click Signup. | User is redirected to the Account Information page with name and email pre-filled. |
| 2 | Empty Name Field | Leave the Name field blank, enter a valid email, and click Signup. | Signup is blocked; a required-field validation message appears for Name. |
| 3 | Empty Email Field | Enter a valid name but leave the Email field blank, then click Signup. | Signup is blocked; a required-field validation message appears for Email. |
| 4 | Both Fields Empty | Leave both Name and Email blank and click Signup. | Signup is blocked with validation messages on both fields. |
| 5 | Invalid Email Format | Enter a valid name and an email without an @ symbol (e.g. "userexample") then click Signup. | Signup is blocked; a validation error indicates the email format is invalid. |
| 6 | Existing Email | Enter a name and an email address that is already registered, then click Signup. | Error message "Email Address already exist!" is displayed; user remains on the login page. |
| 7 | Email With Spaces | Enter an email with leading/trailing spaces (e.g. "  user@mail.com  ") and click Signup. | Spaces are trimmed and signup proceeds normally, OR a validation error is shown. |
| 8 | SQL Injection in Name | Enter a SQL payload such as `' OR 1=1 --` in the Name field with a valid email. | Input is sanitized; no database error is exposed and the app handles it gracefully. |
| 9 | XSS in Name Field | Enter `<script>alert('xss')</script>` in the Name field with a valid email. | Script tag is escaped or stripped; no JavaScript executes on subsequent pages. |

## Account Information

| # | Test Title | Description | Expected Result |
|---|-----------|-------------|-----------------|
| 10 | Valid Full Registration | Fill all mandatory fields (Title, Password, DoB, First/Last Name, Address, Country, State, City, Zip, Mobile) and click Create Account. | Account is created successfully; a confirmation page with "Account Created!" is displayed. |
| 11 | Password Field Empty | Complete all fields except Password and submit. | Form submission is blocked; a validation message appears for the Password field. |
| 12 | Very Short Password | Enter a single-character password (e.g. "a") and submit all other fields correctly. | Verify whether a minimum-length rule is enforced or the account is created (document actual behavior). |
| 13 | Very Long Password | Enter a password exceeding 100 characters and submit. | The system either truncates, rejects, or accepts it. Document actual behavior and max length. |
| 14 | Date of Birth Boundary | Select a future date for the Date of Birth and submit. | Ideally the form rejects a future birthdate; document actual behavior. |
| 15 | Title Radio Selection | Toggle between Mr. and Mrs. title options and verify selection persists through form submission. | The selected title is stored and reflected in the account profile. |
| 16 | Newsletter Checkbox | Check "Sign up for our newsletter!" and complete registration. | Account is created with the newsletter preference saved. |
| 17 | Special Offers Checkbox | Check "Receive special offers from partners" and complete registration. | Account is created with the offers preference saved. |

## Address & Contact

| # | Test Title | Description | Expected Result |
|---|-----------|-------------|-----------------|
| 18 | Country Dropdown | Select each available country from the dropdown and verify the list is complete. | All expected countries are listed and selectable without errors. |
| 19 | Missing Mandatory Address | Leave the Address (Address1) field empty and submit. | Form submission is blocked; a required-field error appears for Address. |
| 20 | Missing City/State/Zip | Leave City, State, or Zipcode blank individually and attempt submission. | Each omission triggers its own required-field validation error. |
| 21 | Special Characters in Address | Enter special characters (!@#$%^&*) in the Address field and submit. | Characters are accepted and stored correctly, or the field is validated with a clear error. |
| 22 | Numeric-Only Zip Validation | Enter letters in the Zipcode field (e.g. "ABCDE") and submit. | Document whether the field enforces numeric-only input or accepts any string. |
| 23 | Mobile Number Format | Enter a mobile number with international format (+1-555-123-4567) and submit. | The number is accepted and stored, or the field shows a specific format requirement. |
| 24 | Mobile With Letters | Enter alphabetic characters in the Mobile Number field and submit. | Document whether non-numeric input is rejected or accepted. |

## Edge Cases & Exploratory

| #  | Test Title | Description | Expected Result |
|----|-----------|-------------|-----------------|
| 25 | Max-Length Name Field | Enter an extremely long name (500+ characters) and attempt signup. | The field either truncates input, rejects it, or causes a server error. Document actual behavior. |
| 26 | Duplicate Registration | Complete a full registration, log out, then attempt to re-register with the same email. | The system prevents duplicate accounts and shows an "Email already exists" error at the initial signup step. |
| 27 | Back Button After Signup | Click the browser Back button after reaching the Account Information page. | The user returns to the login page without data loss or errors; resubmitting should not create partial accounts. |
| 28 | Refresh During Registration | Refresh the browser on the Account Information page mid-form. | Form data may be lost (document behavior), but no duplicate/partial account is created. |
| 29 | Case Sensitivity in Email | Register with User@Mail.COM, then try to register again with user@mail.com. | Both attempts should be treated as the same email; the second attempt triggers a duplicate error. |
| 30 | Email With Plus Alias | Register with an email containing a plus alias (e.g. user+test@mail.com). | The email is accepted as a valid registration, or a clear validation error is shown. |
| 31 | Concurrent Registration | Open two browser tabs and attempt to register the same email simultaneously. | Only one registration succeeds; the other receives a duplicate email error without corruption. |
| 32 | Form Tab Order | Navigate through all form fields using only the Tab key. | Focus moves logically through fields in visual order; no field is skipped or unreachable. |

---

**Exploratory Notes**

- **Session Handling:** Verify whether partially completed registrations create ghost sessions or partial accounts in the database.
- **Rate Limiting:** Attempt rapid consecutive signups to determine if the server enforces rate limiting or CAPTCHA after repeated attempts.
- **Responsive Layout:** Test the signup and registration forms at mobile, tablet and desktop viewports to confirm fields and buttons remain usable.
- **Localization:** If the site supports multiple languages, verify that validation messages, labels, and placeholders translate correctly.
