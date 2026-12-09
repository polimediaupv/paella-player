# End-to-end tests

All test packages live under `tests/`:

- `e2e/tests/`: Playwright tests and shared helpers.
- `e2e/playwright.config.ts`: shared browser and web-server configuration.
- `player/`: Vite runtime and fixtures used by the tests.

Run from the repository root:

```sh
npm install
npm run build:libs
npm exec --workspace=paella-test-e2e -- playwright install chromium
npm run test:e2e
```

List tests or run only the manifest error regressions:

```sh
npm run test:e2e -- --list
npm run test:e2e -- manifest-errors.spec.ts
```

The player uses this branch's local 2.x workspace libraries. Rebuild the
libraries after changing their source. Playwright starts the test player on
port 8123 automatically; stop any unrelated server on that port first.

Player startup copies missing sample assets without deleting or overwriting
versioned or test-specific fixtures. Most playback tests require network access
to the remote media repositories; manifest error tests mock their failing
manifest requests.
