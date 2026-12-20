# Functional test plan

**Project:** Test Automation (one GitHub repository, two projects)  
**Document status:** Draft for review  
**Exploration date:** 20 December 2026  
**Next step:** detailed test cases, then automation

This plan covers functional testing of two public demo applications. It records what a tester can do on the live sites, what the demos limit, and which named test areas should be specified next. Detailed test cases are out of this document.

## 1. Purpose

Define the functional scope for later test-case design and automation.

| Project | Framework | Language | Assigned target |
| --- | --- | --- | --- |
| Selenium | Selenium | Python | OrangeHRM Open Source demo |
| Playwright | Playwright | TypeScript | nopCommerce live store demo, reached from the official demo page |

Both frameworks are an AI and agentic-AI showcase. This plan is the first process step: functional test plan, then test cases, then automation.

## 2. Scope

In scope:

- Functional behaviour of the two live demos as a real user would use them.
- Happy paths, required-field validation, and the main negative paths that the UI already exposes.
- Navigation, search, create/read/update flows that the demo allows, and logout/session redirects.
- Demo constraints that affect expected results: shared data, public credentials, hourly reset, disconnected storefront and admin, and actions that must not be performed on a shared site.
- Named test areas for each site. Those names become the outline for the next test-case document.

The plan is based on a live walkthrough on 20 December 2026:

- OrangeHRM OS 5.9.1 at the assigned login URL.
- nopCommerce 4.90.4 storefront and admin, reached from `https://www.nopcommerce.com/en/demo`.

## 3. Out of scope

- Automation code, framework design, CI, and reporting (later phases).
- Detailed test cases, test data sheets, and step-level expected results (next document).
- Performance, load, soak, and stress testing.
- Formal accessibility (WCAG) audit, though keyboard and label issues may be noted later if they block a flow.
- Security penetration testing, including XSS exploitation. Dirty demo data such as an employee named `<script>alert(1)</script>` is treated as a data-quality risk, not as a test objective.
- Visual regression and pixel comparison.
- Mobile native apps.
- Paid OrangeHRM Advanced features (the Upgrade control leaves the demo).
- nopCommerce marketing site content beyond using it to open the live demos.
- Real payment capture, real card numbers, and production email inboxes.
- Changing shared configuration that other visitors depend on (see section 8).
- Cross-browser matrix. Later automation may pick browsers; this plan is browser-functional only.
- ESS / non-admin OrangeHRM role coverage until a usable ESS password is known. The demo currently shows only Admin credentials.

## 4. Sites and credentials

### 4.1 OrangeHRM (Selenium target)

| Item | Value observed |
| --- | --- |
| Login URL | `https://opensource-demo.orangehrmlive.com/web/index.php/auth/login` |
| Redirects | Site root and any protected URL redirect here when logged out |
| Version | OrangeHRM OS 5.9.1 |
| Credentials shown on the login page | Username: `Admin`  Password: `admin123` |
| Other accounts | System Users listed `Admin` (Admin) and `cahya034` (ESS). No ESS password is shown. |
| Reset / disclaimer on the login page | None shown |
| Interstitials | No Cloudflare challenge, captcha, or cookie banner |

Forgot password exists (`Forgot your password?`) and asks for a username. Password-reset email delivery is not verifiable on this demo and is out of scope.

After login the app lands on Dashboard. Logout returns to the login page. Direct visits to Dashboard or PIM after logout redirect to login.

### 4.2 nopCommerce (Playwright target)

The assigned entry page is the marketing demo page. The live stores linked from that page are:

| Role | URL observed |
| --- | --- |
| Demo landing page | `https://www.nopcommerce.com/en/demo` |
| Live storefront (customer) | `https://demo.nopcommerce.com/` |
| Live admin (store owner) | `https://admin-demo.nopcommerce.com/admin/` which redirects to `https://admin-demo.nopcommerce.com/login?returnUrl=%2Fadmin%2F` |

Landing-page notes, quoted from the site:

- “Please note that frontend and backend demo stores are not interconnected.”
- “Other users may have made changes on the site since it was last reset. For security purposes, this site is reset to its original state every hour.”

| Item | Value observed |
| --- | --- |
| Storefront version (from admin System information) | nopCommerce 4.90.4 |
| Storefront credentials | None shown. Customers register their own accounts. |
| Admin credentials shown on the admin login page | Email: `admin@yourstore.com`  Password: `admin` (fields are pre-filled; the same values are listed under “Defaults for admin area”) |
| Admin display name | John Smith |
| Storefront login URL | `https://demo.nopcommerce.com/login` |
| Storefront register URL | `https://demo.nopcommerce.com/register` |

Cloudflare: `www.nopcommerce.com` can show a “Verify you are human” challenge. The storefront and admin demos did not show that challenge during exploration. Headless fetches of the marketing page can receive HTTP 403 until the challenge is cleared.

## 5. Demo limits, shared data, and resets

These constraints drive expected results and later automation design.

### 5.1 OrangeHRM

- The Admin account and all HR data are public and shared.
- The login page does not publish a reset schedule. Data still changed during a single session: the Admin display name, employee counts, and Recruitment vacancies/candidates all changed within about 25 minutes.
- Existing records include junk names, duplicate employees, and at least one script-like employee name. Tests must not assert on pre-existing names, counts, or dashboard totals.
- Create uniquely named records. Prefer cancel, or delete records the test created, when the UI allows it.
- Site date format is `yyyy-dd-mm` (Localization). Example: 20 December 2026 displays as `2026-20-12`.
- Dashboard Time at Work uses GMT-8.
- Admin currently has no leave balance: Apply Leave shows “No Leave Types with Leave Balance”.
- Maintenance requires the Admin password again before Purge Records. Do not purge.
- Do not change the Admin password. A changed password would lock every later run until the demo is restored.
- Do not disable modules, publish Corporate Branding, or change Localization, LDAP, OAuth, or email configuration.
- Session timeout was not observed in about 40 minutes. Treat timeout as unknown.

### 5.2 nopCommerce

- Storefront and admin are separate stores. A customer, order, or product created on one does not appear on the other.
- Both demos reset to original state every hour. Observed effect: a registered account later failed with “No customer account found”, and the same email could be registered again. Cart, wishlist, orders, reviews, and new customers are wiped.
- Other visitors share both demos. Admin Online customers showed other live guests. Catalog and orders can change between reset windows.
- Storefront checkout can complete with **Check / Money Order**. That path does not take a card payment. Credit Card is present; empty-card validation works. Do not submit real card data.
- Shipping methods Ground, Next Day Air, and 2nd Day Air were all $0.00. Tax on the completed sample order was $0.00.
- Currency switcher offers US Dollar and Euro only. No language selector on the storefront.
- Search requires at least 3 characters.
- Apple MacBook Pro has a minimum quantity of 2.
- Forums/boards are not enabled (`/boards` returns home; forum subscriptions 404).
- Registration does not require email confirmation. The new customer is logged in immediately.
- Do not change admin Settings, payment methods, or catalog data that other visitors use. Admin coverage in this plan is read-oriented plus tightly controlled create/search if a later case needs it, with unique names and no deletes of seeded records.
- Do not run admin Maintenance actions (delete guest customers, abandoned carts, backups).

## 6. Features to test

### 6.1 OrangeHRM features

**Authentication and session**

- Login page content, including the published Admin credentials.
- Valid login, invalid password, empty required fields, logout, and redirect of protected pages.

**Dashboard**

- Time at Work, My Actions, Quick Launch, Buzz Latest Posts, Employees on Leave Today, employee distribution charts.

**Admin**

- System Users search, empty search, Add User required fields and password rules.
- Job: Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts.
- Organization: General Information, Locations, Structure.
- Qualifications: Skills, Education, Licenses, Languages, Memberships.
- Nationalities, Corporate Branding (view only).
- Configuration screens as navigation and read checks only, except where a later case explicitly needs a safe read.

**PIM**

- Employee List filters and empty results.
- Add Employee, including optional Create Login Details.
- Employee profile tabs: Personal Details, Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary, Report-to, Qualifications, Memberships.
- PIM Configuration and Reports as navigation and read checks.
- Delete of a record the test created, including the confirmation dialog.

**Leave**

- Apply (including the current “no leave balance” state for Admin), My Leave, Entitlements, Leave List, Assign Leave, Configure, Reports.
- Approve/Reject on Leave List is a candidate flow, but only against leave the test itself created, because the list is shared.

**Time**

- My Timesheets, Employee Timesheets, Punch In/Out, attendance records, Project Info (Customers, Projects), Time reports.

**Recruitment**

- Candidates and Vacancies lists, Add Candidate, Add Vacancy, required-field validation.

**My Info**

- The same profile tabs as PIM, opened for the logged-in Admin employee.

**Performance, Directory, Claim, Buzz**

- Performance Configure / Manage Reviews / My Reviews / Trackers.
- Directory search and employee card.
- Claim events, expense types, My Claims, Submit Claim, Assign Claim.
- Buzz newsfeed (read; posting is optional and shared).

**Maintenance and user menu**

- Maintenance password re-entry, cancel, and invalid password. Purge stays out of scope.
- About, Support, Change Password validation only (do not save a new Admin password), Logout.

### 6.2 nopCommerce features

**Demo entry**

- Landing page notes and the two live links (Frontend, Admin area).

**Storefront catalog**

- Home, category menu, category listing, sort, page size, grid/list, manufacturer and attribute filters.
- Product details, related products, specifications, minimum quantity, configurable attributes (Build your own computer), gift-card recipient fields.
- Search, autocomplete, minimum length, no-results.

**Cart, wishlist, compare**

- Add from list and product page, quantity update, remove, empty cart, estimate shipping, gift wrapping, coupon and gift-card fields (apply of unknown codes as negative checks), terms-of-service gate before checkout.
- Wishlist add/update/move to cart.
- Compare add/remove/clear.
- Recently viewed and new products.

**Customer account**

- Register validation and success.
- Login success, invalid credentials, unknown account after reset.
- My account: Customer info, Addresses, Orders, Downloadable products, Reward points, Change password, Product reviews, Back in stock subscriptions.
- Logout.

**Checkout**

- Guest versus register choice.
- One-page checkout: billing, shipping, shipping method, payment method, confirm.
- Completed order with Check / Money Order.
- Order history, order details, re-order. Cancel order only for an order the test created, and only inside the same reset hour.
- Credit Card form validation with empty fields. No real card submission.

**Storefront content**

- Currency switch.
- Product reviews (registered users).
- Contact us, newsletter, email-a-friend, vendor apply: form presence and required-field checks. Successful email send is not asserted unless a later case can observe it without a real inbox.
- Sitemap, news, blog, about, shipping and returns, privacy, conditions of use.

**Admin**

- Admin login, invalid login, logout, protected-URL redirect.
- Dashboard statistics as presence checks, not fixed counts.
- Catalog, Sales, Customers, Promotions, Content management, Configuration, System, Reports: open list pages and a sample detail page.
- Confirm storefront orders and customers do not appear in admin.

## 7. Risks

| Risk | Impact | Mitigation in later cases |
| --- | --- | --- |
| Shared OrangeHRM data changes during a run | Flaky assertions on names, counts, leave, recruitment | Assert on records the test created; use unique names; avoid exact dashboard totals |
| OrangeHRM has no published reset time | Leftover test data and sudden data replacement | Unique prefixes; clean up created employees/users when safe; tolerate missing preconditions |
| nopCommerce hourly reset | Mid-suite loss of account, cart, order, review | Keep a scenario inside one hour; re-register after reset; do not depend on yesterday’s order numbers |
| Storefront and admin are disconnected | False failures if a case expects admin to show a storefront order | Split customer cases and admin cases; never cross-assert data |
| Public Admin passwords | Accidental password change locks the suite | Change Password cases stop at validation; never save |
| Destructive shared actions | Breaks the demo for others and for later tests | No OrangeHRM purge, module disable, branding publish, or localization change; no nopCommerce settings save, seed deletes, or admin maintenance |
| Credit card checkout | Real payment risk | Complete orders with Check / Money Order only |
| Cloudflare on the marketing page | Demo entry from `www.nopcommerce.com` can fail in headless runs | Open storefront and admin URLs directly after the landing page has been confirmed; treat the marketing challenge as an entry risk |
| OrangeHRM date format `yyyy-dd-mm` | Date assertions fail if cases expect `yyyy-mm-dd` | Use the format the Localization screen shows |
| Admin cannot apply leave | Apply Leave happy path is blocked for Admin | Cover the message; create entitlement first only if a later case owns that data |
| ESS password unknown | Role-based OrangeHRM coverage is incomplete | Admin-only until credentials exist |
| Dirty catalog and PIM data | Unexpected products, prices, or employee names | Prefer stable seeded products such as HTC smartphone or Build your own computer, and still tolerate price/name drift |
| Email-dependent flows | Forgot password, contact, newsletter, email-a-friend cannot be fully confirmed | Limit those areas to form validation unless a mailbox is added later |
| Session timeout unknown | Long suites may drop to login | Later cases should detect login redirect and re-authenticate |
| Review count cache after nopCommerce reset | Header count can disagree with listed reviews | Assert visible review items, not only the header count |

## 8. Proposed test areas

Named areas only. Detailed cases come next.

### 8.1 OrangeHRM test areas

1. **OHRM-AUTH** — Login, invalid credentials, required fields, logout, protected-page redirect  
2. **OHRM-DASH** — Dashboard widgets and Quick Launch navigation  
3. **OHRM-ADMIN-USERS** — System Users search and Add User validation  
4. **OHRM-ADMIN-JOB** — Job titles, pay grades, employment status, job categories, work shifts  
5. **OHRM-ADMIN-ORG** — Organization general information, locations, structure  
6. **OHRM-ADMIN-QUAL** — Skills, education, licenses, languages, memberships  
7. **OHRM-ADMIN-NAT** — Nationalities list  
8. **OHRM-ADMIN-BRAND** — Corporate Branding view  
9. **OHRM-ADMIN-CONFIG** — Configuration screens, read-only  
10. **OHRM-PIM-LIST** — Employee List search, filters, empty results  
11. **OHRM-PIM-ADD** — Add Employee, optional login details, required fields  
12. **OHRM-PIM-PROFILE** — Employee profile tabs and edit of a test-owned employee  
13. **OHRM-PIM-ADMIN** — PIM configuration, import screen, reports  
14. **OHRM-LEAVE-APPLY** — Apply Leave and My Leave, including no-balance behaviour  
15. **OHRM-LEAVE-ENTITLE** — Entitlements and leave usage reports  
16. **OHRM-LEAVE-LIST** — Leave List, Assign Leave, approve/reject of test-owned leave  
17. **OHRM-LEAVE-CONFIG** — Leave period, leave types, work week, holidays  
18. **OHRM-TIME-SHEET** — My Timesheets and Employee Timesheets  
19. **OHRM-TIME-ATTEND** — Punch In/Out and attendance records  
20. **OHRM-TIME-PROJECT** — Customers, projects, and time reports  
21. **OHRM-RECRUIT** — Candidates, vacancies, add forms, required fields  
22. **OHRM-MYINFO** — My Info profile tabs  
23. **OHRM-PERF** — KPIs, trackers, reviews  
24. **OHRM-DIRECTORY** — Directory search and employee card  
25. **OHRM-MAINT** — Maintenance re-authentication; purge excluded  
26. **OHRM-CLAIM** — Claim configuration, submit, my claims, assign  
27. **OHRM-BUZZ** — Buzz newsfeed  
28. **OHRM-USERMENU** — About, Support, Change Password validation, Logout  

### 8.2 nopCommerce test areas

1. **NOP-ENTRY** — Demo landing page, reset notes, Frontend and Admin links  
2. **NOP-HOME** — Storefront home, header, footer, category menu  
3. **NOP-CATALOG** — Category listing, sort, paging, filters, grid/list  
4. **NOP-PDP** — Product details, minimum quantity, attributes, gift card, related products  
5. **NOP-SEARCH** — Search, autocomplete, minimum length, no results  
6. **NOP-CART** — Add, update quantity, remove, estimate shipping, terms gate  
7. **NOP-WISHLIST** — Wishlist add, update, move to cart  
8. **NOP-COMPARE** — Compare list add, remove, clear  
9. **NOP-REGISTER** — Registration validation and successful sign-up  
10. **NOP-LOGIN** — Customer login, invalid login, logout, post-reset unknown account  
11. **NOP-ACCOUNT** — My account pages and address book  
12. **NOP-CHECKOUT-GUEST** — Guest checkout path  
13. **NOP-CHECKOUT-ORDER** — Registered one-page checkout with Check / Money Order  
14. **NOP-CHECKOUT-CARD** — Credit Card form validation only  
15. **NOP-ORDERS** — Order history, details, re-order  
16. **NOP-CURRENCY** — US Dollar / Euro switch  
17. **NOP-REVIEW** — Product reviews for a registered customer  
18. **NOP-CONTENT** — Sitemap, news, blog, contact, newsletter, vendor apply, recently viewed  
19. **NOP-ADMIN-AUTH** — Admin login, invalid login, logout  
20. **NOP-ADMIN-DASH** — Admin dashboard presence checks  
21. **NOP-ADMIN-CATALOG** — Products, categories, manufacturers, reviews, attributes  
22. **NOP-ADMIN-SALES** — Orders, shipments, gift cards, carts  
23. **NOP-ADMIN-CUSTOMERS** — Customers, roles, online customers, vendors  
24. **NOP-ADMIN-PROMO** — Discounts, newsletter, campaigns  
25. **NOP-ADMIN-CMS** — Topics, news, blog, polls  
26. **NOP-ADMIN-CONFIG** — Settings and store configuration, read-only  
27. **NOP-ADMIN-SYSTEM** — System information, log, scheduled tasks  
28. **NOP-ADMIN-REPORTS** — Sales and customer reports  
29. **NOP-ISOLATION** — Storefront data does not appear in admin, and the reverse  

## 9. Test approach for the next phase

- Write detailed cases per named area, with preconditions that survive shared data and resets.
- Prefer unique test data and Check / Money Order for any completed nopCommerce order.
- Mark cases that are blocked by demo limits (Admin leave balance, ESS role, real email, real card) rather than forcing a happy path the site cannot support.
- Keep OrangeHRM cases on the Selenium project and nopCommerce cases on the Playwright project.
- Re-check credentials and URLs on the live pages before automation starts, because demo hosts can change.

## 10. Entry and exit for this plan

Entry: both demos reachable, credentials visible on the OrangeHRM login page and the nopCommerce admin login page, and the nopCommerce landing page still linking the storefront and admin demos.

Exit for this document: scope, sites, credentials, features, risks, and named test areas agreed. Exit for the overall functional-testing effort comes after test cases exist and have been reviewed.

## 11. Exploration notes

Both sites were up on 20 December 2026. No blocker prevented drafting this plan.

Evidence from the walkthrough is stored separately from this plan:

- `/cursor/stores/bc-5205e1c9-ea6d-432a-a46a-2d10a9346961/internal/orangehrm/orangehrm-demo-exploration-report.md`
- `/cursor/stores/bc-5205e1c9-ea6d-432a-a46a-2d10a9346961/internal/nopcommerce/nopcommerce-demo-exploration-report.md`
