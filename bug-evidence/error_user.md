## Exploratory Evidence — error_user

# Objective
Validate application behavior when authenticating with the `error_user` account in order to identify failures related to error handling, UI stability, and post-login system consistency.

---

# Test Context
Application: SauceDemo  
User: error_user  
Environment: Local execution via Playwright  
Browser: Chromium  
Test Type: Automation Testing — Negative / Error Handling Validation  

---

# Steps Executed
1. Navigate to https://www.saucedemo.com
2. Login using:
   - Username: error_user
   - Password: secret_sauce
3. Observe authentication result and navigation outcome
4. Attempt standard user actions:
   - Browse inventory
   - Sort products
   - Start checkout flow

---

# Expected Behavior
After successful authentication:

- User should be redirected to **Inventory Page**
- Inventory should render correctly
- UI elements should remain stable and interactive
- Product sorting should work normally
- Checkout flow should allow user input and progression
- All buttons and form fields should be usable

---

# Actual Behavior
Although authentication appears successful:

- Application redirects away from login page
- UI enters an inconsistent and partially broken state
- Normal user flows cannot be completed

---

# Observed Anomalies
- Partial or unstable page rendering after login
- Unexpected UI errors displayed
- Navigation state unclear to the user
- Checkout flow cannot be completed
- Buttons become inaccessible or non-clickable
- **Last Name** field cannot be filled on Checkout Information page
- Product sorting functionality does not respond on Inventory page

These behaviors indicate intentional instability associated with the `error_user` test account.

---

# Evidence
![Error User Evidence](./error_user.mov)