# Tasks

## 1. Before the rename

- [x] 1.1 Commit the constitution's **Why Pilcrow** section on its own, saying in the commit message why, and that this change brings the rest into line (constitution, **Changing the constitution**).
- [x] 1.2 Ask the author whether the manual checks in day-entries (task 4.3) and word-goals (task 5.3) were done. Mark them, or record them as skipped in their tasks.md. Then archive both changes (`npx openspec archive day-entries`, `npx openspec archive word-goals`) so their requirements are in the living specs (design decision 1). Verify `npm run spec` passes.
- [x] 1.3 Choose the brand pack: the Book edition (Lora lettering) or the blackletter pack. The crow mark, app icons and favicon are the same in both, so only the wordmark files differ. Record the choice in design decision 5.

## 2. The plugin's identity

- [x] 2.1 In `manifest.json`, set `id` to `pilcrow` and `name` to `Pilcrow`, and keep the description about writing practice. In `package.json`, set `name` to `pilcrow`. Add `tests/identity.test.ts` with "the manifest names the plugin pilcrow". Verify `npm test` passes.
- [x] 2.2 Rename the TypeScript names: `InkwellPlugin` to `PilcrowPlugin`, `InkwellSettings` to `PilcrowSettings`, `InkwellFolders` to `PilcrowFolders`, `InkwellSettingTab` to `PilcrowSettingTab`, `inInkwellFolders` to `inPilcrowFolders`, `INKWELL_EDIT` to `BLOCK_KEY_EDIT`, in `src/` and `tests/`. Verify `npm run build` passes.
- [x] 2.3 Rename the text the writer sees: ribbon tooltips ("Pilcrow: home", …), notices and empty states that name commands ("Pilcrow: New prompt", "Pilcrow: Capture a resource", "Pilcrow: New drill"), and console messages. Update `tests/resources.test.ts`'s expected notice. Add lint's brand `Pilcrow` in place of `Inkwell` in `eslint.config.mts`. Verify `npm run lint` passes.

## 3. Code blocks, styles and storage

- [x] 3.1 Register all nine code blocks under their `pilcrow-…` names (`src/homeblocks.ts`, `src/contribution.ts`, `src/wordblocks.ts`, `src/prompts.ts`), and update every place that names them (the built-in Home and journal templates in `src/templates.ts`, `src/home.ts`, the "New…" picker, comments). Give `fakePlugin` a recorder for `registerMarkdownCodeBlockProcessor`, and add "registers every block under its pilcrow- name" to `tests/identity.test.ts`. Rename the Home test to "a new Home uses Pilcrow's word blocks and no Keep the Rhythm blocks", and update the journal test's expected `pilcrow-entries`. Verify `npm test` passes.
- [ ] 3.2 Rename every CSS class and variable from `inkwell-…` to `pilcrow-…` in `styles.css` and in `src/` (classes set with `createEl`, `addClass`, `cls`, and CSS variables like `--pilcrow-wb-bg`). Verify `npm run build` passes, and check by hand in the test vault that Home, a writing block's toolbar and the timer look the same as before.
- [x] 3.3 Rename the view types (`pilcrow-inbox`, `pilcrow-story`), the device-local storage keys (`pilcrow-last-capture-kind`, `pilcrow-timer`, `pilcrow-word-log-device`, `pilcrow-goal-notices`) and the editor user events (`pilcrow.block-key`, `pilcrow.block-revision`) (design decision 3). Verify `npm test` passes.
- [x] 3.4 Change the default folders in `src/settings.ts` to `99 - System/Pilcrow/Word log` and `99 - System/Templates/Pilcrow/…`, and update the tests that use the old defaults (`tests/settings.test.ts`, `tests/contribution.test.ts`, `tests/wordlogstore.test.ts`, `tests/wordlog.test.ts`). Add "default folders carry Pilcrow's name" and "saved folders are kept" to `tests/settings.test.ts`. Verify `npm test` passes.
- [ ] 3.5 Rename the code blocks in the test vault's notes (`test-vault/00 - Home/00 - Home.md`, and any template or journal holding `inkwell-…`). Run `npm run deploy:test` and check by hand that Home renders.

## 4. The crow icon

- [x] 4.1 Add `src/icon.ts` with the crow-¶ from the branding pack's `Obsidian/ribbon-icon.svg` (its inner content, `currentColor`, the eye cut out). Register it in `onload` with `addIcon("pilcrow", …)`, and use it for the Home ribbon button (design decision 4). Give `fakePlugin` recorders for `addIcon` and `addRibbonIcon`, and add "the Home ribbon button shows the crow" to `tests/identity.test.ts`. Verify `npm test` passes.
- [ ] 4.2 Check the icon by hand in the test vault, in a light and a dark theme, on desktop and on a phone: it reads at ribbon size, it takes the theme's icon colour, and the eye is cut out.

## 5. Nothing says Inkwell

- [x] 5.1 Add "no text the writer sees names Inkwell" to `tests/identity.test.ts`: it fails on "inkwell", in any case, anywhere in `src/`, `styles.css` or `manifest.json`. Fix whatever it finds. Verify `npm test` passes.

## 6. Specs, docs and tooling

- [x] 6.1 Sweep the living specs (`openspec/specs/*/spec.md`) in one commit (design decision 1): "Inkwell" to "Pilcrow", `inkwell-…` blocks to `pilcrow-…`, the default word log folder, and every `Test:` line whose test was renamed. Leave links to ADR files (`0007-inkwell-keeps-its-own-word-log.md`) as they are. Verify `npm run spec` passes.
- [x] 6.2 In `openspec/config.yaml`, name the system "Pilcrow" in the context and the EARS rule, and add `identity` to the capability list. Update `openspec/ideas/` and the in-progress e2e-tests change to say Pilcrow. Leave accepted ADRs and archived changes as they are.
- [x] 6.3 Write ADR 0010, "Rename Inkwell to Pilcrow" (design decision 10), mark it accepted, and add it to `openspec/decisions/README.md`.
- [x] 6.4 Add `assets/brand/` from the chosen pack (design decision 5): the mark, the horizontal and stacked logos in black and white SVG, `ribbon-icon.svg`, the social card and the header, plus a short `README.md` with the colours and usage rules.
- [x] 6.5 Update the README: open with the logo (light and dark, through `<picture>`) and "Gather what catches your eye. Write a little every day. Build something from it.", a short "Why Pilcrow", and Pilcrow in every section, the code block list, the word log folder and the install steps.
- [x] 6.6 Update CLAUDE.md: Pilcrow throughout, the code block names, the default folders, `assets/brand/`, the identity capability, and the deploy path `.obsidian/plugins/pilcrow/`. Update `scripts/deploy.sh`, the `deploy-vault` and `release` skills, and the stop hook's stamp file name.
- [x] 6.7 Mark ADR 0010 accepted in `openspec/decisions/README.md` (if not done in 6.3), and run `npm run check`. Verify it passes with zero lint errors.

## 7. The author's vault

- [x] 7.1 Write `scripts/move-vault-to-pilcrow.ts <vault> [--dry-run]` (design decision 6): back up the whole vault outside it and stop if that fails, create `.obsidian/plugins/pilcrow/` with the old `data.json`, switch `community-plugins.json` to `pilcrow`, rewrite Inkwell's command ids, ribbon keys and view types in `hotkeys.json` and `workspace*.json`, rewrite `inkwell-<name>` fence lines to `pilcrow-<name>` in every `.md` file (callouts included), list every file it changes, and remove `.obsidian/plugins/inkwell/`. Test the rewrites as pure functions in `tests/move-vault.test.ts` ("rewrites inkwell- fences, inside callouts too, and nothing else"), deleted with the script.
- [x] 7.2 With the author: close Obsidian on the desktop, run the script with `--dry-run` on `~/Documents/writing` and review the list, then run it for real, then `npm run build` and `scripts/deploy.sh ~/Documents/writing`. Open the vault and check Home, today's journal and an old journal. Then delete the script and its test in their own commit.

## Workflow follow-up

- After the PR merges, the author renames the GitHub repository from `Inkwell` to `Pilcrow`, then `git remote set-url origin git@github.com:pseudobrilliant/Pilcrow.git`.
- Install Pilcrow on the author's other devices and remove Inkwell there.
- Archive once built: `npx openspec archive rename-to-pilcrow`.
