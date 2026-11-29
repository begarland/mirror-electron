#!/bin/bash
# Starts the mirror app in the background-friendly way (used at boot and for restarts).
# Loads nvm first, because programs started at boot don't get your shell's nvm setup.
# Output goes to ~/mirror.log.
exec > "$HOME/mirror.log" 2>&1
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
export DISPLAY="${DISPLAY:-:0}"
cd "$(dirname "$0")/.." || exit 1
exec bash scripts/launch-electron.sh
