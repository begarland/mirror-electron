# electron-sample

Electron with Vite Sample app

### Scripts:

**Run Dev with hot reload:**

`bash scripts/dev.sh`

**Run in electron app (no hot reload):**

`DISPLAY=:0 bash scripts/launch-electron.sh`

### Charlie's progress panel

Shows Charlie's sticker chart, teeth and potty progress from Charlie Counter between the
message and the greeting. Create `frontend-vite/.env.local` on the mirror (git-ignored,
never commit it — the URL contains a secret key):

```
VITE_CHARLIE_MIRROR_URL=https://charlie-counter.vercel.app/mirror?key=YOUR_MIRROR_KEY&tz=America/Denver
```

Then relaunch with `DISPLAY=:0 bash scripts/launch-electron.sh` (it rebuilds the front end).
Without that file the panel simply doesn't show.
