# BUG REPORTS — SauceDemo

## Bug 1 — problem_user shows visual/product rendering inconsistencies

**Severity:** Medium  
**User(s) affected:** `problem_user`  
**Environment:** Chromium / macOS

### Steps to Reproduce
1. Open SauceDemo.
2. Log in as `problem_user`.
3. Browse the inventory page.
4. Inspect the product cards and images.

### Expected Result
All product cards should render consistently, with correct image placement and predictable visual behavior.

### Actual Result
The `problem_user` account exposes UI inconsistencies, including visually incorrect product rendering compared with the standard user experience.

### Evidence
See `bug-evidence/problem_user.md` for notes captured during exploratory review.

### Notes
This is likely intentional test-data behavior used by SauceDemo to simulate UI defects. It is useful for cross-user validation and visual testing scenarios.

---

## Bug 2 — error_user may fail during checkout completion

**Severity:** High  
**User(s) affected:** `error_user`  
**Environment:** Chromium / macOS

### Steps to Reproduce
1. Open SauceDemo.
2. Log in as `error_user`.
3. Add a product to the cart.
4. Go through checkout information.
5. Click `Finish` on the overview page.

### Expected Result
The order should complete successfully and display the checkout confirmation page.

### Actual Result
The flow can fail at checkout completion and surface an error state instead of the confirmation screen.

### Evidence
See `bug-evidence/error_user.md` for notes captured during exploratory review.

### Notes
This user is valuable for negative-path and defect-reproduction coverage. Recommended fix: keep this user in the regression suite as a deliberately failing exploratory scenario, but do not make the main happy-path depend on it.

---

## Bug 3 — cross_user state leakage issue

**Severity:** Medium  
**User(s) affected:** `problem_user`  
**Environment:** Chromium / macOS

### Steps to Reproduce
1. Open SauceDemo.
2. Log in as `standard_user`.
3. Add a product to the cart.
4. Perform logout.
5. Log in as `problem_user`.
6. Check cart items

### Expected Result
The cart should be empty, showing a clean cart.

### Actual Result
The cart still contains the item added by `standard_user`.

### Evidence
See `bug-evidence/cross_user.md` for notes captured during exploratory review.

### Notes
Highly Recommended: keep this user in the regression suite as a deliberately failing exploratory scenario.
