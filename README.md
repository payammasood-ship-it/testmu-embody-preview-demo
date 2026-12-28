# testmu-embody-preview-demo

A small store used in the TestMu Embody ephemeral environments tutorial. Every pull request gets its own preview, and the tests run against that preview.

- `npm run build` writes the site to `dist/`, with the commit and pull request number in `version.json`.
- `PREVIEW_URL=<address> npm run wait` waits until the preview serves the commit you have checked out.
- `PREVIEW_URL=<address> npx playwright test --project=webkit` runs the tests against that preview.
