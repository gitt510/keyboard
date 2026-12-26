_default:
    @just --list

# Open the keymap viewer in the browser
open-viewer:
    pnpm install --silent
    pnpm dev --open

# Apply the repo Karabiner config to the runtime
apply-karabiner:
    bash karabiner/apply.sh

# Capture the Karabiner runtime config into the repo
capture-karabiner:
    bash karabiner/capture.sh
