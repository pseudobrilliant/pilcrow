# Pilcrow constitution

This is what Pilcrow stands for and how it is designed. Specs, ADRs, proposals, CLAUDE.md and the code all answer to it. It changes only on purpose (see **Changing the constitution**).

## What Pilcrow is

Pilcrow is a **writing-practice toolkit** for Obsidian. It makes a continuous writing practice effortless: capturing ideas, practising, and writing short and long pieces, with every step easy to take and the progress easy to see. Work grows from a ten-minute exercise, to a short story, to a novel. Pilcrow is **not** a publishing tool.

Pilcrow was called Inkwell until it was renamed in December 2026 ([ADR 0010](decisions/0010-rename-inkwell-to-pilcrow.md)). Older ADRs and archived changes still say Inkwell, and they are left as written.

## Why Pilcrow

**Gather what catches your eye. Write a little every day. Build something from it.**

Pilcrow is named for a mark and a bird.

**The mark.** The pilcrow (¶) is the scribe's sign for "a new thought starts here".
- **The paragraph, not the book.** It marks a paragraph, which is about the size of a day's practice. Pilcrow is about the next paragraph, not the finished manuscript, because practice is the work.
- **A working mark.** Printed books dropped the pilcrow long ago. Today it lives mostly in editors, where writers switch it on to see the structure under their words. It belongs to work in progress, not to the published page, and Pilcrow is not a publishing tool.
- **Written beside.** Its name comes from the Greek *paragraphos*, a note made in the margin. That is where captured ideas and the work of others begin, beside the main text, feeding it.
- **A second pass.** Scribes wrote the text first and came back later to paint the marks in red. The pilcrow was always a return to the writing: write, reflect, write again.
- **Making the hidden visible.** The mark shows only when a writer asks to see what is underneath. Home does the same for a writing life, showing the words, days and growth that are otherwise invisible.

**The crow.** Crows notice what is interesting and keep it. They hide food now and come back for it later. They play, they make tools, and they build their nests from what they have gathered. They return to the same place every day. That is the practice Pilcrow supports:
- **Gather:** catch ideas and the work of others the moment they appear (Capture and Resources), and sort them later.
- **Practise and play:** write a little every day, low-stakes, quantity over polish (Practice).
- **Build:** grow what was gathered into an exercise, a story, a novel (short and long form), always keeping a link back to where it started.
- **Come back:** show up again tomorrow, and see it add up (goals, streaks, Home).

The crow is also a pen: a crowquill is a fine pen first cut from a crow's feather. Pilcrow's mark is a crow whose head and stems form a ¶.

**How far the name goes.** The story sits on top of the five beliefs and answers to them. It doesn't replace them, and "feed the well" stays. Features keep plain names (Inbox, Practice, Home, writing blocks). The crow and the mark belong in Pilcrow's identity (its icon, README, empty states and notices), not in what its features are called.

## Core themes

Most writing software is built around the *end* of writing: compiling, formatting, exporting, submitting. Very little of it helps with the part that actually makes a writer: **writing regularly, catching ideas before they're lost, and letting small pieces grow into bigger ones.** Pilcrow is built on five beliefs:

1. **Practice is the work.** Daily writing, prompts, and exercises are the foundation. A finished manuscript is only one possible result.
2. **Ideas are cheap to lose and expensive to recover.** Capturing has to be instant and must never get in the way of writing.
3. **Feed the well.** Writers are made by what they take in as much as what they put out. The poem a teacher mentions or the craft book a friend recommends is raw material too, and it's as easy to lose as an idea.
4. **Write, reflect, write again.** Revising is part of practice, not a separate stage. A writer should be able to see what they changed and read the result, without losing what they first wrote.
5. **Seeing your contribution keeps you going.** A writer who can see that they showed up today, that a story moved forward this week, and that a year of practice has added up will keep writing. Progress should be visible at every level, from a single day to a whole writing life.

## Design principles

How Pilcrow makes that practice effortless.

1. **The writing block is the heart of the writing experience.** Writing happens in a dedicated callout block. Its job is to make it effortless to focus on the writing and on what that block is for. The plain experience of writing in it (typing, paragraphs, pasting, moving in and out, on desktop and phone) comes before any feature on it.
2. **Tools live on the block.** Revising and reviewing, timing, a stopwatch, word counts, grammar checks and analysis are tools on the block's toolbar. Each tool does one targeted job and connects the block to the rest of Pilcrow. A tool never gets in the way of writing.
3. **Block types grow with the work.** Pilcrow offers different types of block for different purposes, as writing moves from a practice prompt to a story draft to a novel's scene. Every type is the same base block with its own choice of tools. Types are added when they're needed, not designed up front.
4. **Pilcrow counts the writing itself.** Blocks are how Pilcrow counts and analyses writing. Pilcrow keeps its own word log, so the numbers are the same on every device and don't depend on another plugin ([ADR 0007](decisions/0007-inkwell-keeps-its-own-word-log.md)).
5. **Goals for the day and week are core.** Daily and weekly word-count goals, built on that count, show a writer whether they're keeping up the practice. They sit alongside the totals for a piece and for a writing life.
6. **Home is where progress is seen.** The Home dashboard is Pilcrow's main view: today's and this week's counts and goals, analysis, totals, and what's in progress. Every number Pilcrow keeps shows up there.

## Tenets

Rules every feature keeps.

- **Plain notes, always.** Everything is ordinary Markdown with frontmatter. Uninstalling Pilcrow loses nothing, and that includes the word log, which stays readable.
- **Write first, organize later.** Capture is instant. Filing is optional and can be batched.
- **Each mode is as light as its purpose.** Practice is quick, short form is one draft, and long form gets the full structure. Don't add weight to a lighter mode.
- **Build what's core, integrate the rest.** Writing, counting and goals are core, so Pilcrow owns them. For the rest, use what exists: Bases for tables, StoryLine for advanced long-form views.
- **Mobile from day one.** No desktop-only APIs.
- **Not a publishing tool.** No compile, export, or submission tracking.
- **Prose only.** TTRPG and worldbuilding projects are out of scope.
- **Safe by default.** Anything that moves, splits, or rewrites notes saves the original to `Archive/` or uses Obsidian's trash first.

## Changing the constitution

- Change it on purpose, in its own commit, and say why in the commit message.
- A change that reverses a decision also needs an ADR in `decisions/`.
- Specs, CLAUDE.md, `config.yaml` and the README follow the constitution, never the other way round. When it changes, bring them into line in the same commit, or note what's still to follow.
