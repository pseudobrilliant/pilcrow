# identity Specification

## Purpose

What the writer sees of the plugin's own identity: its id and name, the prefix on its commands, the names of its code blocks, its icon, and the default folders that carry its name. The constitution's **Why Pilcrow** section says what the name means. Decision behind this spec: [ADR 0010](../../decisions/0010-rename-inkwell-to-pilcrow.md).

## Requirements

### Requirement: The plugin's id and name
Pilcrow SHALL install as the plugin id `pilcrow`, with the name "Pilcrow", in the vault's `.obsidian/plugins/pilcrow/` folder. Its manifest SHALL describe it as a writing-practice toolkit and SHALL NOT use the id or the name of another plugin in Obsidian's community directory.

#### Scenario: The manifest
- **WHEN** Obsidian reads Pilcrow's manifest
- **THEN** its id is `pilcrow` and its name is "Pilcrow"

Test: tests/identity.test.ts › "the manifest names the plugin pilcrow"

#### Scenario: Another plugin's update isn't offered
- **GIVEN** a community plugin with the id `inkwell` in Obsidian's directory
- **WHEN** Obsidian checks Pilcrow for updates
- **THEN** it doesn't offer that plugin as an update to Pilcrow

Test: none yet (follows from the manifest id; checked by hand in the writing vault)

### Requirement: Commands and text name the plugin Pilcrow
Pilcrow's commands SHALL keep their short ids (`open-home`, `quick-capture`, …), so Obsidian shows them as "Pilcrow: <command name>". Pilcrow's own text that names the plugin (ribbon tooltips, notices, empty states, settings) SHALL say "Pilcrow", and SHALL NOT say "Inkwell".

#### Scenario: An empty state points to a command
- **GIVEN** no resources in the resources folder
- **WHEN** the writer opens the resources table
- **THEN** the notice reads 'No resources yet. Use "Pilcrow: Capture a resource" to add one.'

Test: tests/resources.test.ts › "with no resources, shows a notice and creates nothing"

#### Scenario: No text names Inkwell
- **WHEN** any text Pilcrow shows the writer is checked
- **THEN** none of it says "Inkwell"

Test: tests/identity.test.ts › "no text the writer sees names Inkwell"

### Requirement: Code block names
Pilcrow SHALL render its code blocks under these names, in any note: `pilcrow-inbox`, `pilcrow-in-progress`, `pilcrow-prompt`, `pilcrow-practice`, `pilcrow-recent`, `pilcrow-contribution`, `pilcrow-words`, `pilcrow-entries` and `pilcrow-heatmap`, with the same options and output as before the rename. IF a note holds a code block named `inkwell-…`, THEN Pilcrow SHALL leave it as an ordinary code block and SHALL NOT change the note.

#### Scenario: Every block has its Pilcrow name
- **WHEN** Pilcrow loads
- **THEN** it renders blocks named `pilcrow-inbox`, `pilcrow-in-progress`, `pilcrow-prompt`, `pilcrow-practice`, `pilcrow-recent`, `pilcrow-contribution`, `pilcrow-words`, `pilcrow-entries` and `pilcrow-heatmap`
- **AND** no block named `inkwell-…`

Test: tests/identity.test.ts › "registers every block under its pilcrow- name"

#### Scenario: An old block in a note
- **GIVEN** a note that holds an `inkwell-words` block
- **WHEN** the note renders
- **THEN** the block shows as an ordinary code block
- **AND** the note's text is unchanged

Test: tests/identity.test.ts › "registers every block under its pilcrow- name" (covers that no inkwell- block is rendered; the note is never written)

### Requirement: Built-in templates use the Pilcrow names
Pilcrow's built-in Home template SHALL hold `pilcrow-…` blocks, and its built-in journal template SHALL end with a "Words Written today" section holding a `pilcrow-entries` block. Template files and notes the writer already has SHALL NOT be changed.

#### Scenario: A new Home
- **GIVEN** no Home note and no custom Home template
- **WHEN** the writer opens Home
- **THEN** it's created with `pilcrow-heatmap` and `pilcrow-words` blocks, and no `inkwell-…` or `ktr-…` blocks

Test: tests/home.test.ts › "a new Home uses Pilcrow's word blocks and no Keep the Rhythm blocks"

#### Scenario: A new journal
- **GIVEN** no custom journal template
- **WHEN** the writer opens today's journal for the first time
- **THEN** its "Words Written today" section holds a `pilcrow-entries` block

Test: tests/blocks.test.ts › "today's journal holds an empty writing block and no ktr-entries block"

### Requirement: Pilcrow's icon
Pilcrow SHALL register its own icon, a crow whose head and stems form a ¶, drawn in the theme's icon colour so it reads in light and dark themes. The ribbon button that opens Home SHALL show it, with the tooltip "Pilcrow: home". The other ribbon buttons SHALL keep their icons: a feather for quick capture, an inbox for the Inbox, and an open book for the story panel.

#### Scenario: The Home ribbon button
- **WHEN** Pilcrow loads
- **THEN** the ribbon button that opens Home shows the crow icon, with the tooltip "Pilcrow: home"

Test: tests/identity.test.ts › "the Home ribbon button shows the crow"

#### Scenario: A dark theme
- **GIVEN** a dark theme
- **WHEN** the ribbon shows the crow icon
- **THEN** it's drawn in the theme's icon colour, with its eye cut out

Test: none yet (checked by hand in light and dark themes)

### Requirement: Default folders carry the name
Pilcrow's default word log folder SHALL be `99 - System/Pilcrow/Word log`, and its default template paths SHALL be in `99 - System/Templates/Pilcrow/`. WHERE the writer's saved settings name other folders or paths, Pilcrow SHALL keep them as they are.

#### Scenario: New settings
- **GIVEN** no saved settings
- **WHEN** Pilcrow loads its settings
- **THEN** the word log folder is `99 - System/Pilcrow/Word log`, and the journal template is `99 - System/Templates/Pilcrow/Journal.md`

Test: tests/settings.test.ts › "default folders carry Pilcrow's name"

#### Scenario: Saved folders are kept
- **GIVEN** saved settings whose word log folder is `99 - System/Inkwell/Word log`
- **WHEN** Pilcrow loads its settings
- **THEN** the word log folder is still `99 - System/Inkwell/Word log`

Test: tests/settings.test.ts › "saved folders are kept"
