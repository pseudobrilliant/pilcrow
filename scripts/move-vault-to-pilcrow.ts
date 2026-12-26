/**
 * One-off: move a vault that ran Inkwell over to Pilcrow (ADR 0010, design decision 6 of rename-to-pilcrow).
 * Deleted after the author's vault has moved; git keeps it.
 *
 *   node scripts/move-vault-to-pilcrow.ts <vault> --dry-run   # list what would change, write nothing
 *   node scripts/move-vault-to-pilcrow.ts <vault>             # back up, then move
 *
 * Close Obsidian on this machine first. In order:
 *  1. Back up the whole vault (.obsidian included) to a .tar.gz beside it, outside it. Stop if that fails.
 *  2. Copy .obsidian/plugins/inkwell/data.json into .obsidian/plugins/pilcrow/ (settings unchanged).
 *  3. Switch community-plugins.json from inkwell to pilcrow.
 *  4. Rewrite Inkwell's command ids, ribbon titles and view types in hotkeys.json and workspace*.json.
 *  5. Rewrite ```inkwell-<name> fence lines to ```pilcrow-<name> in every note, callouts included. Nothing else
 *     in a note changes.
 *  6. Remove .obsidian/plugins/inkwell/.
 * Then build and deploy Pilcrow: npm run build && scripts/deploy.sh <vault>.
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";
import { pathToFileURL } from "node:url";

/** A fence line opening an Inkwell block, at the start of a line, inside any depth of callout or quote. */
const FENCE = /^((?:[ \t]*>[ \t]?)*[ \t]*(?:`{3,}|~{3,})[ \t]*)inkwell-(?=[a-z])/gm;

/** Rewrite every fence line that opens an `inkwell-…` block to `pilcrow-…`. Only those lines change. */
export function rewriteFences(text: string): { text: string; count: number } {
  let count = 0;
  const out = text.replace(FENCE, (_m, lead: string) => {
    count++;
    return `${lead}pilcrow-`;
  });
  return { text: out, count };
}

/**
 * Switch the enabled plugin list from inkwell to pilcrow, keeping the order and every other plugin. If inkwell isn't
 * there (it was turned off or uninstalled), pilcrow is added at the end.
 */
export function switchPluginList(json: string): string {
  const ids = JSON.parse(json) as string[];
  const out = ids.map((id) => (id === "inkwell" ? "pilcrow" : id)).filter((id, i, all) => all.indexOf(id) === i);
  if (!out.includes("pilcrow")) out.push("pilcrow");
  return JSON.stringify(out, null, 2);
}

/**
 * Rewrite Inkwell's names in Obsidian's own JSON: command ids (`"inkwell:quick-capture"`, used by hotkeys),
 * ribbon item keys (`"inkwell:Inkwell: home"`) and view types (`"inkwell-inbox"`, `"inkwell-story"`).
 */
export function rewriteObsidianJson(text: string): { text: string; count: number } {
  let count = 0;
  const out = text
    .replace(/"inkwell:(Inkwell: )?/g, (_m, title: string | undefined) => {
      count++;
      return title ? '"pilcrow:Pilcrow: ' : '"pilcrow:';
    })
    .replace(/"inkwell-(inbox|story)"/g, (_m, view: string) => {
      count++;
      return `"pilcrow-${view}"`;
    });
  return { text: out, count };
}

/** Every Markdown note in the vault, leaving out .obsidian and the trash. */
function notesIn(dir: string, root = dir): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) return dir === root && (e.name === ".obsidian" || e.name === ".trash") ? [] : notesIn(path, root);
    return e.name.endsWith(".md") ? [path] : [];
  });
}

function obsidianRunning(): boolean {
  return spawnSync("pgrep", ["-x", "Obsidian"]).status === 0;
}

function main(argv: string[]): number {
  const dry = argv.includes("--dry-run");
  const vault = argv.find((a) => !a.startsWith("--"));
  if (!vault) {
    console.error("Usage: node scripts/move-vault-to-pilcrow.ts <vault> [--dry-run]");
    return 2;
  }
  const config = join(vault, ".obsidian");
  const oldPlugin = join(config, "plugins", "inkwell");
  const newPlugin = join(config, "plugins", "pilcrow");
  if (!existsSync(config)) return fail(`Not a vault: ${vault}`);
  if (!existsSync(join(oldPlugin, "data.json"))) return fail(`No Inkwell settings at ${oldPlugin}/data.json: nothing to move.`);
  if (existsSync(join(newPlugin, "data.json"))) return fail(`${newPlugin}/data.json already exists: has this vault moved already?`);
  if (!dry && obsidianRunning()) return fail("Obsidian is running. Close it on this machine first.");

  const say = (line: string) => console.log(`${dry ? "[dry run] " : ""}${line}`);

  // 1. Back up.
  const now = new Date();
  const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const backup = join(dirname(vault), `${basename(vault)}-before-pilcrow-${stamp}.tar.gz`);
  if (existsSync(backup)) return fail(`A backup already exists at ${backup}. Move it aside first.`);
  if (dry) say(`would back up the vault to ${backup}`);
  else {
    const tar = spawnSync("tar", ["-czf", backup, "-C", dirname(vault), basename(vault)], { stdio: "inherit" });
    if (tar.status !== 0 || !existsSync(backup)) return fail("The backup failed. Nothing was changed.");
    say(`backed up the vault to ${backup}`);
  }

  // 2. Settings.
  say(`copy ${relative(vault, oldPlugin)}/data.json to ${relative(vault, newPlugin)}/`);
  if (!dry) {
    mkdirSync(newPlugin, { recursive: true });
    cpSync(join(oldPlugin, "data.json"), join(newPlugin, "data.json"));
  }

  // 3. The enabled plugin list.
  const list = join(config, "community-plugins.json");
  if (existsSync(list)) {
    say("enable pilcrow in community-plugins.json, in place of inkwell");
    if (!dry) writeFileSync(list, switchPluginList(readFileSync(list, "utf8")));
  }

  // 4. Hotkeys and workspaces.
  const jsons = readdirSync(config).filter((f) => f === "hotkeys.json" || /^workspace.*\.json$/.test(f));
  for (const f of jsons) {
    const path = join(config, f);
    const { text, count } = rewriteObsidianJson(readFileSync(path, "utf8"));
    if (count === 0) continue;
    say(`rewrite ${count} name(s) in .obsidian/${f}`);
    if (!dry) writeFileSync(path, text);
  }

  // 5. Notes.
  let notes = 0;
  for (const path of notesIn(vault)) {
    const { text, count } = rewriteFences(readFileSync(path, "utf8"));
    if (count === 0) continue;
    notes++;
    say(`rewrite ${count} block(s) in ${relative(vault, path)}`);
    if (!dry) writeFileSync(path, text);
  }
  say(`${notes} note(s) with Inkwell blocks`);

  // 6. The old plugin.
  say(`remove ${relative(vault, oldPlugin)}/`);
  if (!dry) rmSync(oldPlugin, { recursive: true });

  say(dry ? "nothing was written" : `done. Now: npm run build && scripts/deploy.sh ${vault}`);
  return 0;
}

function fail(message: string): number {
  console.error(message);
  return 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv.slice(2)));
