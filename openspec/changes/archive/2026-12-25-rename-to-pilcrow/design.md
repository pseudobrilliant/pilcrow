# Design

## Context

See proposal.md for why. The name "Inkwell" is in about 470 places in `src/`, in `styles.css` (every class and CSS variable), in nine code block processors, five device-local storage keys, two view types, two editor user events, the default folders, lint's brand list, the deploy script and the project's Claude skills and hook. It's in the four living specs (about 100 times, mostly "Inkwell SHALL"), in all nine accepted ADRs and in every archived change.

Two finished changes are still unarchived: day-entries (a MODIFIED delta on writing-blocks' "Drafts, scenes and journals start with a block", plus two ADDED word-log requirements) and word-goals (a new `word-goals` capability). Each has only a manual check left.

The author's writing vault, `~/Documents/writing`, runs the plugin from `.obsidian/plugins/inkwell/`, syncs with Self-hosted LiveSync, and holds `inkwell-…` code blocks in its Home note, its templates and every journal note (`inkwell-entries`). Its saved settings name every folder and template path explicitly, all under `99 - System/Inkwell` and `99 - System/Templates/Inkwell`.

## Goals / Non-Goals

**Goals:**
- After the change, nothing in the shipped plugin (`main.js`, `manifest.json`, `styles.css`) says "Inkwell", and a test keeps it that way.
- The living specs, README, CLAUDE.md and config say Pilcrow. History (ADRs, archived changes) stays as written.
- The author's vault moves over in one sitting, from a backup it can be restored from.

**Non-Goals:**
- Any change to behaviour apart from names and the icon.
- A way for an `inkwell-…` vault to keep working without the script.

## Decisions

### 1. Rename the living specs in place, after archiving the two finished changes
The specs' requirements change only in names. Writing that as MODIFIED deltas would copy about 20 requirements whole, scenarios included, to change one word in each. It would also collide with day-entries' pending MODIFIED delta on the same writing-blocks requirement: whichever archived second would undo the other. So:
1. Archive day-entries and word-goals first, so their requirements are in the living specs.
2. Rename the living specs in one mechanical sweep, in its own commit: "Inkwell" to "Pilcrow", `inkwell-…` blocks to `pilcrow-…`, the default word log folder, and the `Test:` lines whose test names change.
3. The one capability that's new, `identity`, comes in as an ADDED delta and is archived with this change.

*Turned down:* MODIFIED deltas for every requirement that names a block (heavy, and it conflicts as above). Leaving the specs saying "Inkwell" (they'd describe a plugin that no longer exists).

### 2. Rename the code blocks, with no aliases
`inkwell-…` blocks become `pilcrow-…`, and the old names aren't registered. Pilcrow is unreleased, so no writer but the author has old blocks, and the author's vault gets a script (decision 6). Registering both names would make "Inkwell" a permanent part of the plugin and of the docs.

*Turned down:* keeping `inkwell-…` names forever (the name would live on in every note), registering both (permanent duplication, for one vault).

### 3. Rename every internal name too, storage keys included
CSS classes and variables, view types, user events, TypeScript names and the device-local storage keys all become `pilcrow-…`, so a search for "inkwell" finds nothing. The storage keys are the only ones with a side effect:
- `pilcrow-word-log-device`: each device makes a new device id on first load, so its word log goes into a new subfolder. The old subfolder stays, and it still counts, because readers add up every device's files (ADR 0008). Today's and this week's numbers don't change.
- `pilcrow-timer`: a timer running at the moment of the switch is lost.
- `pilcrow-goal-notices`: a goal notice already shown today may show once more.
- `pilcrow-last-capture-kind`: the capture popup forgets the last kind once.

*Turned down:* keeping the old key strings. They're invisible, but they'd be the one place the old name survives, and the cost of renaming them is a moment of each.

### 4. The crow is registered as Pilcrow's own icon
`src/icon.ts` holds the crow-¶ from the branding pack's `Obsidian/ribbon-icon.svg`: one path on a 100 × 100 canvas, filled with `currentColor`, the eye a cut-out. `onload` registers it with `addIcon("pilcrow", …)`, and the Home ribbon button uses it ("Pilcrow: home"). Quick capture, the Inbox and the story panel keep their Lucide icons (feather, inbox, open book). They say what each button does, and four crows in a row wouldn't.

*Turned down:* the crow on every ribbon button (they become indistinguishable), keeping the Lucide `home` icon (Pilcrow would have no face of its own).

### 5. A small set of brand assets in the repo
The assets come from the **Book edition** pack (`Pilcrow-Book-Suite.zip`), chosen by the author on 2026-12-25 over the blackletter pack: its Lora serif lettering is warmer, matches the low-stakes tone, reads at small sizes, and lets the crow stand out. The crow mark, app icons and favicon are identical in both packs, so the ribbon icon (made from the favicon) is the same either way. `assets/brand/` holds what the repo's own pages need: the mark, the horizontal and stacked logos (black and white SVG), `ribbon-icon.svg`, the 1200 × 630 social card and the 1500 × 500 header, plus a short `README.md` with the colours and usage rules from the pack. The full pack (favicons, web manifest, the valley banner, every PNG) stays outside the repo. Nothing in `assets/` is part of the release (`main.js`, `manifest.json`, `styles.css`), so it doesn't grow the plugin. The README shows the horizontal logo, black on light and white on dark (`<picture>` with `prefers-color-scheme`).

### 6. The author's vault moves with a one-off script
`node scripts/move-vault-to-pilcrow.ts <vault>` (Node runs TypeScript directly), run once with `--dry-run` first, then for real, with Obsidian closed on that machine:
1. **Back up first** (safe by default): a `.tar.gz` of the whole vault, `.obsidian` included, written beside the vault, outside it (`~/Documents/writing-before-pilcrow-YYYY-MM-DD.tar.gz`). It stops if the backup fails, if Obsidian is running, or if the vault has already moved.
2. Create `.obsidian/plugins/pilcrow/` and copy `data.json` into it. Settings carry over unchanged, so the folders under `99 - System/Inkwell` keep working.
3. In `.obsidian/community-plugins.json`, replace `inkwell` with `pilcrow`. In `hotkeys.json` and `workspace*.json`, rewrite Inkwell's command ids (`inkwell:quick-capture`, so hotkeys keep working), ribbon item keys and view types.
4. Rewrite code fences whose info string is `inkwell-<name>` to `pilcrow-<name>`, in every `.md` file, including fences inside callouts (`> ```inkwell-words`). Only the fence line changes. The script lists every file it changes.
5. Remove `.obsidian/plugins/inkwell/`.
6. Then `npm run build` and `scripts/deploy.sh <vault>` (now targeting `plugins/pilcrow`) install the build.

The script is committed for review, run, and deleted in the next commit. Git keeps it.

*Turned down:* doing it by hand (every journal note has a block, so it's error-prone), a migration inside the plugin (unreleased, so no compatibility code, and it would ship to everyone for one vault).

### 7. Sync across devices
LiveSync carries the rewritten notes to the author's other devices like any edit. Each device needs Pilcrow installed (through BRAT, or LiveSync's customization sync if it's on), and Inkwell removed. Until it is, that device shows `pilcrow-…` blocks as plain code: annoying, but nothing is lost. Settings sync is unaffected: the settings file moves with the plugin folder, and `onExternalSettingsChange` works the same.

### 8. Mobile
No change. The icon is an SVG registered through `addIcon`, which works on mobile. Nothing new is desktop-only.

### 9. GitHub
The repository is renamed to `Pilcrow` in GitHub's settings by the author (outward-facing, so not done for them without asking). GitHub redirects the old URL for clones and BRAT. The local remote is updated with `git remote set-url`. Release tags keep their form.

### 10. The ADR
ADR 0010, "Rename Inkwell to Pilcrow": the id clash and what it did to the vault, the name search and its two checks (Obsidian's directory, a web search for existing apps), the options turned down (a new id with "Inkwell" kept as the display name; the shortlisted names: Wellspring, Kashkul, Zibaldone, Catchword, Wordhoard and others), and the decisions above that are hard to reverse (no aliases, renamed storage keys).

## Risks / Trade-offs

- **[A missed occurrence ships "Inkwell" somewhere]** → `tests/identity.test.ts` fails on any "inkwell" (case-insensitive) in `src/`, `styles.css` or `manifest.json`.
- **[The vault script breaks a note]** → it changes only fence lines that match exactly, runs dry first and lists every change, and the full backup is taken before anything is written.
- **[LiveSync spreads a bad rewrite to every device]** → the dry run is checked before the real run, and the backup restores the notes. LiveSync then carries the restored notes too.
- **[The old device folder in the word log]** → it keeps counting (ADR 0008). The only gap: if a note is renamed later, the rows in the old folder keep the old path, so that note's words before the switch drop out of its per-piece numbers. That's small and one-off, and the totals by day are unaffected.
- **[An Obsidian update check before the move]** → until the vault moves, the author doesn't accept Obsidian's "update" for Inkwell. After the move, the id is `pilcrow` and the clash is gone.
- **[Specs and code disagree in between]** → the spec sweep and the code rename land in the same PR. CI runs `npm run spec` and the tests on every push.

## Migration Plan

1. Archive day-entries and word-goals.
2. Rename the code, styles, templates, tests and test vault. Add the icon and the identity tests.
3. Sweep the living specs, `config.yaml`, README, CLAUDE.md, skills, hook and deploy script. Add `assets/brand/` and ADR 0010.
4. `npm run check`, then a PR.
5. After merging: rename the GitHub repository and update the remote.
6. Move the writing vault with the script, deploy, check Home and a journal, then install Pilcrow on the other devices.

Rollback: before step 6, revert the merge. After step 6, restore the vault from the backup and redeploy the last Inkwell build.

## Open Questions

- Whether to merge the old device subfolder into the new one in the word log later, by hand. It changes nothing a spec describes, and it can wait until it matters.
