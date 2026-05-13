## Exploratory Evidence — cross_user


## Objective
Validate that application session state is properly isolated between users and confirm that a new user session starts with a clean cart and consistent UI rendering.

This exploratory test focuses on detecting:
- Session leakage
- UI inconsistencies
- State persistence issues between users

---

## Test Context
Application: SauceDemo  
URL: https://www.saucedemo.com  
Environment: Local execution via Playwright 
Browser: Chromium  
Test Type: Cross-user session validation  

Accounts used:
- standard_user
- problem_user

Related Automated Test:
`cross-user scenario: problem_user starts with a clean cart after a standard_user logout`

---

## Steps Executed

1. Navigate to SauceDemo login page.
2. Login using **standard_user**.
3. Verify inventory page loads.
4. Add one product to the cart.
5. Confirm cart badge shows `1`.
6. Logout from application.
7. Verify login page appears.
8. Login using **problem_user**.
9. Observe inventory rendering and cart state.

---

## Expected Behavior

- New user session should start clean.
- Cart should be empty.
- Inventory layout should render consistently.
- Product images should display correctly.
- UI should match standard_user experience.

---

## Actual Behavior

- Inventory page loads successfully.
- Cart is still set to `1`.
- Cart data leakage detected.

The UI rendered differently compared with standard_user.

---

## Evidence

Video recording captured during manual execution:

![Cross User Issue](./cross_user.mov)

---

## Notes

The automated and exploratory testing made revealed UI inconsistencies specific to `problem_user`.

Recommendation:
- Validate asset loading logic
- Compare DOM/CSS between users
- Review test account configuration