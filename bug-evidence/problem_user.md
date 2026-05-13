## Exploratory Evidence — problem_user

# Objective
Validate application behavior using the problem_user account to identify inconsistencies compared with the standard user journey.
This user is known to simulate unstable or defective UI behavior.

---

# Test Context
Application: SauceDemo
User: problem_user
Environment: Local execution via Playwright
Browser: Chromium
Test Type: Exploratory Testing

---

# Steps Executed
1. Navigate to https://www.saucedemo.com
2. Login using:
   - Username: problem_user
   - Password: secret_sauce
3. Wait for Inventory page to load
4. Observe product rendering
5. Compare behavior against `standard_user` baseline

---

# Expected Behavior
After successful authentication:

- User should be redirected to **Inventory Page**
- Product images should render correctly
- Layout should remain visually aligned
- UI components should maintain consistent spacing and positioning
- Visual behavior should match the standard user experience

---

# Actual Behavior
Authentication succeeds and Inventory page loads, however:

- Visual presentation differs from the expected baseline
- UI rendering appears unstable
- Product visuals degrade compared to standard_user session

---

# Observations
UI Rendering Inconsistency
Inventory page loads successfully.
Product list appears populated.
However, visual rendering differs from the expected baseline.

---

# Observed anomalies:
Product images appear distorted or incorrectly rendered.
Layout alignment is inconsistent.
Some elements visually overlap depending on refresh.

---

# Evidence:

![Problem User Evidence](./problem_user.png)