#!/usr/bin/env bash
set -euo pipefail

repo="$(git -C "$(dirname "$0")/.." rev-parse --show-toplevel)"
runtime="${KARABINER_RUNTIME:-$HOME/.config/karabiner/karabiner.json}"
target="${KARABINER_TARGET:-$repo/karabiner/karabiner.json}"

jq empty "$runtime"

if [[ -n "$(git -C "$repo" status --short -- "$target")" ]]; then
  echo "error: refusing to overwrite dirty repo config: $target" >&2
  exit 1
fi

cp "$runtime" "$target"
cmp "$runtime" "$target"

echo "[karabiner] Captured runtime config into repo"
git -C "$repo" diff --stat -- "$target"
git -C "$repo" diff -- "$target"
