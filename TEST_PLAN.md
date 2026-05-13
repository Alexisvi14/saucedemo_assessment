# TEST PLAN — SauceDemo E2E Automation

## Scope
The suite covers the critical business flows that matter most in an e-commerce application:

- Authentication
- Product browsing and sorting
- Product detail navigation
- Cart add/remove behavior
- Checkout validation and completion
- Logout and app-state reset
- Cross-user behavior (`standard_user` vs `problem_user`)

Why these are in scope:
These journeys represent the complete purchase funnel and the most likely areas to regress during UI or state-management changes.

## Prioritized test cases

### P0 — Critical
1. Valid login for `standard_user`
2. Locked-out login failure for `locked_out_user`
3. Invalid login failure with a wrong password
4. Add product to cart and verify badge count
5. Complete checkout end to end
6. Checkout form validation: missing first name
7. Checkout form validation: missing last name
8. Checkout form validation: missing postal code

### P1 — High
9. Remove item from cart
10. Continue shopping from cart preserves session state
11. Sort products by name A → Z
12. Sort products by name Z → A
13. Sort products by price low → high
14. Open product detail from inventory
15. Logout from burger menu

### P2 — Medium
16. Reset app state from side menu
17. Empty cart open-state check
18. Cross-user scenario: `standard_user` logout followed by `problem_user` login should start clean (BUG)
19. `problem_user` inventory smoke check
20. `error_user` checkout-entry smoke check

## Out of scope
Given the 2–3 hour constraint, the following were intentionally excluded:

- Visual regression testing across all states
- Full cross-browser matrix beyond Chromium
- Mobile emulation coverage
- Performance / load testing
- API-level test coverage
- Data-driven scenario explosion for every product and every user combination

## Risk assessment
Most likely areas to break:

- Checkout flow: it is the longest flow and has the most state transitions.
- Cart state: add/remove and logout/login interactions are prone to persistence bugs.
- Menu actions: burger-menu interactions are often brittle in UI apps.
- Sorting: small DOM or data changes can silently break order assertions.
- Cross-user scenarios: switching between users in the same browser context can expose state leakage.
- Edge-case validation: empty or partial forms are common sources of missed error handling.

## Automation coverage mapping
The automated suite currently covers more than the minimum required six cases and includes:
- Positive login
- Negative login
- Sorting flows
- Cart flows
- Checkout happy path
- Checkout validation failures
- Logout and reset flows
- Cross-user state check
