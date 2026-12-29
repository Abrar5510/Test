# Intent Bridge dashboard mock-up

![The mock dashboard with three sample APIs](docs/site.jpg)

A static front-end mock-up of an API management dashboard.

**Status: UI prototype with no backend.** It shows sample data, "test" results are random, the monthly call count
is made up and editing is not implemented. Added entries, including whatever you type as an API key, are stored
unencrypted in the browser's `localStorage`, so use dummy values only.

## Run

Open `Index.html` in a browser.

| File | Purpose |
|---|---|
| `Index.html` | Page and styles |
| `Config.js` | Settings (the backend URL is a placeholder and unused) |
| `api-service.js` | Mock data and `localStorage` persistence |
| `ui-controller.js`, `app.js` | Rendering and start-up |
| `deepseek-draft.html` | A later single-file draft with a DeepSeek settings panel (untested) |
