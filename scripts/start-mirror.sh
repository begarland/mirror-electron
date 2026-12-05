#!/bin/bash
# Starts the mirror app in the background-friendly way (used at boot and for restarts).
# Loads nvm first, because programs started at boot don't get your shell's nvm setup.
# Output goes to ~/mirror.log.
exec > "$HOME/mirror.log" 2>&1
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
export DISPLAY="${DISPLAY:-:0}"
cd "$(dirname "$0")/.." || exit 1
echo "Starting mirror $(date)"
grep -q '^VITE_CHARLIE_MIRROR_URL=' frontend-vite/.env.local 2>/dev/null \
  || echo "WARNING: VITE_CHARLIE_MIRROR_URL is missing from frontend-vite/.env.local, so Charlie's chart won't show. See README."
exec bash scripts/launch-electron.sh
