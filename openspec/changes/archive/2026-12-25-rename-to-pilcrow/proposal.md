# Proposal

## Why

Another plugin in Obsidian's community directory already uses the id `inkwell` (a text-styling plugin, version 2.0.0). In December 2026, Obsidian offered it as an "update" to the writer's own Inkwell and replaced `main.js`, `manifest.json` and `styles.css` in their writing vault, so Home stopped rendering. That will happen on every update check while the id is `inkwell`, and the id could never be published under that name anyway. "Inkwell" is also crowded beyond Obsidian: an "Inkwell: Private Micro Journal" app, an "Inkwell Notes" app for writers, and an "Inkswell" Obsidian novel plugin.

The new name is **Pilcrow**, chosen after checking several hundred names against Obsidian's plugin directory and searching the web for existing apps. No Obsidian plugin and no writing, notes or journal app uses it. (A small Claude Code prose-linting plugin is called `pilcrow`, in a different store.) The [constitution](../../constitution.md) now opens with **Why Pilcrow**: the ¶ mark (a new thought begins here, a working mark rather than a publishing mark) and the crow (it gathers what catches its eye, plays, and builds from what it gathered). Inkwell hasn't been released, so this is the cheapest moment to rename: no users to migrate, and no compatibility to keep.

## What Changes

- **BREAKING. A new plugin id and name:** `pilcrow`, "Pilcrow". The plugin folder becomes `.obsidian/plugins/pilcrow/`, and Obsidian's command palette shows "Pilcrow: …". Command ids keep their short names (`open-home`, `quick-capture`, …), so only their prefix changes.
- **BREAKING. Code blocks are renamed** from `inkwell-…` to `pilcrow-…`: `pilcrow-inbox`, `pilcrow-in-progress`, `pilcrow-prompt`, `pilcrow-practice`, `pilcrow-recent`, `pilcrow-contribution`, `pilcrow-words`, `pilcrow-entries`, `pilcrow-heatmap`. The built-in Home and journal templates use the new names. Old `inkwell-…` blocks aren't read: nothing is released, and the only vault that has them is the author's, which gets a one-off script (below).
- **Default folders** become `99 - System/Pilcrow/Word log` and `99 - System/Templates/Pilcrow/…`. A vault whose settings already name other folders keeps them.
- **Everything else named after the plugin follows:** UI text ("Pilcrow: New prompt" in notices), CSS classes and variables (`pilcrow-…`, `--pilcrow-wb-…`), view types, device-local storage keys, editor user events, the TypeScript names (`PilcrowPlugin`, `PilcrowSettings`), `package.json`, lint's brand list, the deploy script, the project skills and hooks.
- **The crow becomes the plugin's icon.** The crow-¶ mark is registered with Obsidian as Pilcrow's own icon and used for the ribbon button that opens Home. The other ribbon buttons keep their plain icons (feather, inbox, book).
- **Brand assets in the repo:** a small `assets/brand/` set taken from the Pilcrow branding pack: the mark, the horizontal and stacked logos, black and white, the ribbon icon, and the social card. The README opens with the logo and the line "Gather what catches your eye. Write a little every day. Build something from it."
- **Docs:** README, CLAUDE.md, `openspec/config.yaml` (the system is named "Pilcrow" in EARS sentences) and the living specs say Pilcrow. Accepted ADRs and archived changes stay as written, as the ADR rules require.
- **A new ADR, 0010: Rename Inkwell to Pilcrow:** why a rename (the id clash), how the name was chosen, and what was turned down (keeping the display name with a new id; other names).
- **The author's vault moves over** with a one-off script outside the plugin: back up, copy the settings into the new plugin folder, rewrite `inkwell-…` code blocks to `pilcrow-…` in notes and templates, and remove the old plugin folder.
- **GitHub:** the repository is renamed from `Inkwell` to `Pilcrow`. GitHub redirects the old URL, so a BRAT install keeps updating.

Out of scope:
- **Theming features after the crow.** Inbox, Practice, Home and writing blocks keep their names. The crow and the mark live in the identity (icon, README, empty states), as the constitution says. Rewording empty states and notices in the crow's voice can follow as its own change.
- **A compatibility layer.** No reading of `inkwell-…` blocks, old storage keys or old CSS classes.
- **Renaming the vault's existing folders.** The author's settings keep pointing at `99 - System/Inkwell/…`. Moving them is optional, by hand, later.
- **The local checkout folder** (`~/Inkwell`) and Claude's memory files. They aren't part of the repo.
- **No new weight on any mode.** Nothing changes in what a writer fills in or sees in Practice, Short form or Long form, apart from the name.

## Capabilities

### New Capabilities
- `identity`: what the writer sees of the plugin's identity: its id and name, the prefix on its commands, the names of its code blocks, its icon, and the default folders that carry its name.

### Modified Capabilities
None as deltas. The `word-log`, `writing-blocks`, `writing-timer` and `resources` specs change only in names: "Inkwell SHALL" becomes "Pilcrow SHALL", and `inkwell-…` block names and the default word log folder take their new names. That is done as one in-place sweep of the living specs, not as MODIFIED deltas (see design), so this change doesn't collide with the day-entries change's pending delta on "Drafts, scenes and journals start with a block".

## Impact

- **Constitution:** the rename carries out the new **Why Pilcrow** section (committed on its own, before this change). It serves no design principle directly, but it keeps the plugin installable and updatable, which every principle depends on. Tenets: plain notes (no note format changes, only code block names), mobile from day one (an icon and names, nothing desktop-only), safe by default (the vault script backs up first and changes nothing it can't restore), not a publishing tool (unchanged).
- **ADRs:** a new ADR 0010. Accepted ADRs 0001–0009 aren't rewritten. ADR 0007's title still says Inkwell, and 0010 explains why that's fine. ADR 0003 (device-local state) applies to the renamed storage keys.
- **Depends on:** day-entries and word-goals being archived first (both are merged and only have a manual check left), so the sweep renames their requirements too.
- **Code:** `manifest.json`, `package.json`, `src/main.ts` (class name, ribbon, `addIcon`), a new `src/icon.ts`, `src/settings.ts` (defaults, names), every `registerMarkdownCodeBlockProcessor` call, `styles.css` and every class name in `src/`, the storage keys in `src/capture.ts`, `src/timer.ts` and `src/wordlogstore.ts`, the view types in `src/inbox.ts` and `src/storyview.ts`, the user events in `src/writingblockwords.ts`, the built-in templates in `src/templates.ts`, `eslint.config.mts`, `scripts/deploy.sh`, `.claude/`.
- **Tests:** every test that names a block, class, key or default folder; the `Test:` lines that quote test names with "Inkwell" in them.
- **Test vault:** the Home note's code blocks.
- **Outside the repo:** the author's writing vault (script), the GitHub repository name.
