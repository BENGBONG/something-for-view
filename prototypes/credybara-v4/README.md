# Credybara V5-MVP · PC preview

The existing URL `prototypes/credybara-v4/` now serves V5-MVP.

- Home: https://bengbong.github.io/something-for-view/prototypes/credybara-v4/
- Flow: https://bengbong.github.io/something-for-view/prototypes/credybara-v4/flow.html
- Mock configuration: https://bengbong.github.io/something-for-view/prototypes/credybara-v4/config.html
- Recall email preview: https://bengbong.github.io/something-for-view/prototypes/credybara-v4/email-preview.html

Fixed 1600 × 1000 desktop canvas, scaled proportionally for smaller windows.
The prototype uses card interactions and browser-local mock providers. It does not call AI,
real lenders, credit bureaus, email services, or a backend on GitHub Pages.
The Node mock service is a separate local/deployment artifact and is not published here.
The lender site simulates its own offer, details, verification, consent, signing, funding,
and loan-account screens. No real credit inquiry, signature, payment, or email is sent.

Local storage is scoped to the V5 mock. Account authentication and email verification are simulated.
Use synthetic sample details to explore the flow; no real loan or funding is created.

Run static checks with `node --test app/tests/*.cjs`.
