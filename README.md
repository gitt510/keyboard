# keyboard

## Usage

```sh
just open-viewer        # keymap viewer in the browser
just apply-karabiner    # repo → ~/.config/karabiner
just capture-karabiner  # ~/.config/karabiner → repo
```

## Requirements

- Every recipe needs `just`
- The viewer needs `pnpm`
- The Karabiner recipes need `jq` and Karabiner-Elements

## Layout

| Path         | Holds                                  |
|--------------|----------------------------------------|
| `keymap/`    | keymap of each layer                   |
| `karabiner/` | Karabiner config and its sync scripts  |
| `src/`       | keymap viewer                          |

### `src/`

| Path             | Holds                                       |
|------------------|---------------------------------------------|
| `app/`           | root component, theme, app frame            |
| `pages/`         | page of a layer                             |
| `components/ui/` | UI library parts and parts built on them    |
| `hooks/`         | generic hooks                               |
| `keymap.ts`      | typed access to `keymap/`                   |

- Dependencies run one way: `app` → `pages` → `components` → `ui` → UI library
- `pnpm lint` rejects an import against that direction

## Layers

| Layer  | Trigger         | File                       |
|--------|-----------------|----------------------------|
| Base   | —               | `keymap/us-65.base.json`   |
| Lower  | Cmd hold        | `keymap/us-65.lower.json`  |
| Raise  | Ctrl hold       | `keymap/us-65.raise.json`  |
| Adjust | Cmd + Ctrl hold | reserved, no file          |
| Util   | Caps hold       | `keymap/us-65.util.json`   |
| Launch | R-Shift hold    | `keymap/us-65.launch.json` |
| Vendor | Fn hold         | out of scope               |

## Decisions

- The files in `keymap/` are the source of truth for the keymap
- `karabiner/karabiner.json` is the implementation of the keymap, kept in sync by hand for now
- Each layer file carries the board name, since its contents depend on the physical layout
- Each layer file holds only bindings set up here or in dotfiles, not macOS or app defaults
- Lower, Raise and Adjust keep their Planck / QMK names, so Caps takes the name Util
- `keymap/fkeys.json` lists an F-key only when an app outside Karabiner binds it and dotfiles holds that app's config
- A layer key that sends such an F-key states `send` instead of a label
