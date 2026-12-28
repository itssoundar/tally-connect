# Tally connect: phone prototype and visitor dashboard

- `v13-phone-player/`: the phone prototype. Open `index.html`.
- `zane-live/dashboard.html`: the visitor dashboard. Add `?sample` to the address to see it with made-up data.
- `zane-live/Code.gs`: the Google Sheet script behind both. Setup steps are in `zane-live/SETUP.md`.

Keep the two folders side by side, because the dashboard uses files from the prototype.

To run it, start a local server in this folder, for example `python3 -m http.server 8000`, then open
`http://127.0.0.1:8000/v13-phone-player/` or `http://127.0.0.1:8000/zane-live/dashboard.html?sample`.

Not included: `v13-phone-player/talk-config.js`, which holds the sheet link and team code. Never commit it.
Without it, the dashboard can only show sample data.
