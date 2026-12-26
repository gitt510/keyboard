---
name: karabiner
description: >-
  このrepo固有のKarabiner-Elements設定を編集し、repo SoTからruntimeへ適用するか、
  GUIで変わったruntimeをrepoへ取り込む。「karabiner設定を変えて」「karabinerを適用」
  「GUIの変更を取り込んで」など、このrepoでKarabiner設定を操作するときに使う。
---

# Karabiner

Keep `karabiner/karabiner.json` as the source of truth. The runtime file
`~/.config/karabiner/karabiner.json` is a copy because Karabiner replaces its
configuration file when the GUI saves it.

## Choose the direction

- **Edit**: change the repo source only.
- **Apply**: copy repo → runtime and reload the active profile.
- **Capture**: copy runtime → repo after a GUI edit.

Treat “sync” as ambiguous. Ask whether the user means apply or capture before
overwriting either side.

## Edit the repo source

1. Inspect `git status --short -- karabiner/karabiner.json`.
2. Edit `karabiner/karabiner.json`.
3. Run `jq empty karabiner/karabiner.json`.
4. Show `git diff -- karabiner/karabiner.json`.
5. Apply only when the user also asks to update the runtime.

Keep manual edits inside `complex_modifications` unless the request explicitly
targets device capture behavior. Preserve `devices`, `simple_modifications`, and
every required `ignore: false` entry.

## Apply repo → runtime

From the repository root, run:

```bash
just apply-karabiner
```

The recipe validates JSON, backs up the runtime file, copies the repo source,
sets mode `600`, reselects the active profile, and compares normalized JSON.
Do not use `karabiner_cli --reloadxml`.

Report which profile was reselected. If a device stops receiving modifications
after apply, inspect its `ignore: false` value before changing anything else.

## Capture runtime → repo

From the repository root, run:

```bash
just capture-karabiner
```

The recipe validates the runtime JSON, refuses to overwrite an already-dirty
repo source, copies the runtime file, verifies equality, and prints the diff.
Review changes to `devices`, `ignore`, and `simple_modifications` as likely GUI
side effects. Never commit automatically.
