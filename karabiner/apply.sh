#!/usr/bin/env bash
set -euo pipefail

repo="$(git -C "$(dirname "$0")/.." rev-parse --show-toplevel)"
KARABINER_SOURCE="${KARABINER_SOURCE:-$repo/karabiner/karabiner.json}"
KARABINER_RUNTIME="${KARABINER_RUNTIME:-$HOME/.config/karabiner/karabiner.json}"
KARABINER_CLI="${KARABINER_CLI:-/Applications/Karabiner-Elements.app/Contents/Helpers/karabiner_cli}"

jq empty "$KARABINER_SOURCE"

backup="$KARABINER_RUNTIME.bak-$(date +%Y%m%d-%H%M%S)"
cp "$KARABINER_RUNTIME" "$backup"

cp "$KARABINER_SOURCE" "$KARABINER_RUNTIME"
chmod 600 "$KARABINER_RUNTIME"

profile=$("$KARABINER_CLI" --show-current-profile-name)
"$KARABINER_CLI" --select-profile "$profile"

diff <(jq -S . "$KARABINER_SOURCE") <(jq -S . "$KARABINER_RUNTIME")

echo "[karabiner] Applied and reselected profile: $profile"
echo "[karabiner] Backup: $backup"
