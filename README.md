# electron-sample

Electron with Vite Sample app

### Scripts:

**Run Dev with hot reload:**

`bash scripts/dev.sh`

**Run in electron app (no hot reload):**

`DISPLAY=:0 bash scripts/launch-electron.sh`

## Running on the Pi

The app lives at `~/Documents/Github/mirror-electron`. Node comes from **nvm**, so always
start the mirror with `scripts/start-mirror.sh`. It loads nvm first (otherwise you get
`npm: command not found`), rebuilds the front end, and logs to `~/mirror.log`.

**Start or restart** (safe to close SSH / the laptop afterwards):

```bash
cd ~/Documents/Github/mirror-electron
git pull
pkill -f electron; setsid nohup scripts/start-mirror.sh > /dev/null 2>&1 &
```

**See what happened:** `tail ~/mirror.log`

**Start automatically on boot** (one-time setup; the Pi's desktop runs anything in
`~/.config/autostart`):

```bash
mkdir -p ~/.config/autostart
printf '[Desktop Entry]\nType=Application\nName=Magic Mirror\nExec=%s\n' \
  "$HOME/Documents/Github/mirror-electron/scripts/start-mirror.sh" \
  > ~/.config/autostart/mirror.desktop
cat ~/.config/autostart/mirror.desktop
```

Test it the way boot runs it (no nvm loaded), then `sudo reboot` for real:

```bash
pkill -f electron
env -i HOME=$HOME setsid nohup ~/Documents/Github/mirror-electron/scripts/start-mirror.sh > /dev/null 2>&1 &
tail ~/mirror.log
```

## Settings: `frontend-vite/.env.local`

This file is git-ignored. Never commit it: the URL contains a secret key. Add a line with
`echo '...' >> frontend-vite/.env.local` (`>>` appends; a single `>` would wipe the file),
check it with `cat frontend-vite/.env.local`, then restart the mirror.

```
VITE_CHARLIE_MIRROR_URL=https://charlie-counter.vercel.app/mirror?key=YOUR_MIRROR_KEY&tz=America/Denver
VITE_CHARLIE_BIRTHDAY=YYYY-MM-DD
```

- `VITE_CHARLIE_MIRROR_URL`: Charlie's sticker train (bottom strip) and today's teeth /
  potty / stickers (right column), from Charlie Counter. Without it, those don't show.
- `VITE_CHARLIE_BIRTHDAY`: adds a birthday countdown with his age to the festive
  messages. Without it, there's no birthday countdown.

## Festive messages

The top message rotates every 15 seconds through holiday countdowns ("26 sleeps until
Christmas!") and turns rainbow on the day itself. Edit the lines in
`frontend-vite/src/hooks/holidays.ts`.

## Handy Pi tips

- **Edit a file:** there's no vim on the Pi. Use `nano <file>` (Ctrl+O then Enter to save,
  Ctrl+X to quit), or `echo` as above.
- **SSH in from the Mac:** `ssh brandygarland@raspberrypi4.local`
