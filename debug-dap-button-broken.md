# Debug Session: dap-button-broken
- Status: [OPEN]
- Symptom: User reports "The dap up is not working". Likely scope: counter doesn't increment / button remains clickable / network fetch fails / state or persistence blocks unexpectedly.
- Expected: Click "Dap me up! 🤝" => calls global counter increment => updates displayed count => button text becomes "Dapped up! 🤝" => button disabled => localStorage['has_dapped'] persists => subsequent loads keep button disabled.

## Hypotheses
1. CountAPI endpoint is unreachable / blocked (CORS, ad-blocker, DNS, HTTPS mixed) so hit() throws silently and state stays non-dapped.
2. localStorage write/read fails (private mode, quota, disabled storage) causing persistence to be lost on reload.
3. UI not disabled properly because `disabled` on a styled button isn't obvious, so the user thinks it "didn't dap" even though the counter updated.
4. `useEffect` fetch for `/get` fails before the click, so count is never initialized; user clicks, but the `hit` call also fails silently.
5. Hero.jsx layout (justify-between + flex-wrap) makes the DapButton unreachable / layered under something on certain widths, so clicks don't register.

## Plan
1. Start Debug Server.
2. Add debug-point instrumentation only: mount/get/readLocalStorage/click/hitResponse/hitError/disabledState/layoutMetrics.
3. Reproduce via a browser load + click and inspect logs.
4. Pin root cause.
5. Apply minimal fix.
6. Post-fix: re-run + compare logs.
7. Confirm with user before cleanup.
