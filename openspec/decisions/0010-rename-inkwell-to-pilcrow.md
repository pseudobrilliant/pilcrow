# 0010. Rename Inkwell to Pilcrow

- **Status:** accepted
- **Date:** 2026-12-25
- **Specs:** identity, word-log, writing-blocks, writing-timer, resources, word-goals

## Context

The plugin was called Inkwell, with the id `inkwell`. Another plugin in Obsidian's community directory already has the id `inkwell`: a text-styling plugin, unrelated to writing practice. Obsidian matches updates by id. On 2026-12-25 its update check offered that plugin as an "update" to ours in the author's writing vault, the update was accepted, and our `main.js` was replaced. Home and every `inkwell-…` block showed as raw code until the build was copied back. It would keep happening on every device and every update check, and to anyone who installed the plugin through BRAT.

"Inkwell" is also a crowded name: writing apps, journals and editors use it. The plugin is unreleased (version 0.0.1, installed only through BRAT by the author), so renaming everything now costs almost nothing. After a release, the same rename would mean a migration for every writer.

## Decision drivers

- The id must be free in Obsidian's community directory, so no other plugin can be offered as an update.
- The name must be free among writing, notes and journal apps, so the plugin isn't mistaken for one.
- The name should be easy to say and spell, and stand for the whole toolkit, not one feature: practice, capture and growing work (constitution, the five beliefs).
- Unreleased, so no compatibility layer and no migrations (the author's standing rule until a release ships).

## Considered options

1. **New id, keep "Inkwell" as the display name.** The cheapest fix for the clash. The name stays crowded, and two plugins called Inkwell would sit side by side in the directory.
2. **A new name, keeping some `inkwell` names inside** (code blocks, CSS classes, storage keys) so nothing in a vault has to change. The old name would live on in every note and in the docs, for one vault's sake.
3. **A new name, renamed everywhere**, with a one-off script for the author's vault.

For the name itself, several hundred candidates were checked twice each: against Obsidian's `community-plugins.json`, and with a web search for existing apps. Most writing words were taken: Longhand, Deckle, Dinkus, Foolscap, Incipit, Stet, Asterism, Palimpsest, Calamus, and in Spanish Tintero, Tinta, Libreta and Escribo. The shortlist that survived was Pilcrow, Wellspring, Kashkul, Zibaldone, Zuihitsu and Tinajero. Kashkul and Zuihitsu were evocative but from cultures that aren't the author's. Zibaldone and Tinajero were hard to say. Wellspring was too close to "feed the well" to stand for the whole toolkit.

## Decision

We chose **option 3**, with the name **Pilcrow** (¶): catchy, easy to say, and it stands for a broader idea. The ¶ is the mark scribes put beside the text where a new thought begins. It's a working mark, not a publishing one, which suits a tool for practice. The crow brings the rest: it gathers what catches its eye, plays, and builds with what it gathered. The constitution's **Why Pilcrow** section holds what the name means.

- **The id and name** are `pilcrow` and "Pilcrow". The id is free in the directory. The only near match found anywhere is a small prose-linting plugin for Claude Code, in a different store.
- **No aliases.** Code blocks are `pilcrow-…` and the `inkwell-…` names aren't registered. A note with an old block shows it as plain code, and nothing rewrites notes.
- **Every internal name is renamed too**, including the device-local storage keys (`pilcrow-timer`, `pilcrow-word-log-device`, `pilcrow-goal-notices`, `pilcrow-last-capture-kind`). Each device makes a new word log device id once, so its log goes on in a new subfolder. Readers add up every device's subfolders (ADR 0008), so no words are lost.
- **Default folders** become `99 - System/Pilcrow/…`. Saved settings keep their folders.
- **The author's vault** moves with a one-off script (back up first, copy the settings, rewrite the code fences), which is deleted after the move.
- **History stays as written.** Accepted ADRs and archived changes still say Inkwell, as they did when they were decided, and the ADR file names (`0007-inkwell-keeps-its-own-word-log.md`) don't change.

## Consequences

- Good: Obsidian can no longer offer another plugin as an update to ours.
- Good: one name everywhere: in the plugin, the docs, the code and the brand.
- Bad: a vault with `inkwell-…` blocks needs the script, or the blocks rewritten by hand. Only the author's vault has them.
- Bad: each device's word log starts a new subfolder. Rows in the old one keep their paths, so a note renamed after the move loses its words before the move from its per-piece numbers. Totals by day, the streak and the heatmap are unaffected.
- Bad: older ADRs and archived changes say Inkwell, so a reader needs this ADR to connect the two names.
- Follow-up: after the PR merges, rename the GitHub repository to `Pilcrow`. GitHub redirects the old URL, so BRAT keeps working.
