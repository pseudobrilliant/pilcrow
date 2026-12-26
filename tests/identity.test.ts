import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { icons } from "./helpers/obsidian";
import { fakePlugin } from "./helpers/fake-app";
import { registerHomeBlocks } from "../src/homeblocks";
import { registerContributionBlocks } from "../src/contribution";
import { registerWordBlocks } from "../src/wordblocks";
import { registerPromptBlock } from "../src/prompts";
import { addRibbon, PILCROW_ICON } from "../src/icon";

// Spec identity: what the writer sees of the plugin's own name and face.

const BLOCKS = [
  "pilcrow-inbox",
  "pilcrow-in-progress",
  "pilcrow-prompt",
  "pilcrow-practice",
  "pilcrow-recent",
  "pilcrow-contribution",
  "pilcrow-words",
  "pilcrow-entries",
  "pilcrow-heatmap",
];

/** Every file under a folder, recursively. */
function filesIn(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? filesIn(join(dir, e.name)) : [join(dir, e.name)]
  );
}

describe("identity", () => {
  it("the manifest names the plugin pilcrow", () => {
    const manifest = JSON.parse(readFileSync("manifest.json", "utf8")) as { id: string; name: string };
    expect(manifest.id).toBe("pilcrow");
    expect(manifest.name).toBe("Pilcrow");
  });

  it("registers every block under its pilcrow- name", () => {
    const plugin = fakePlugin();
    registerHomeBlocks(plugin);
    registerContributionBlocks(plugin);
    registerWordBlocks(plugin);
    registerPromptBlock(plugin, () => undefined);
    expect([...plugin.recorded.blocks].sort()).toEqual([...BLOCKS].sort());
    expect(plugin.recorded.blocks.some((b) => b.startsWith("inkwell-"))).toBe(false);
  });

  it("the Home ribbon button shows the crow", () => {
    const plugin = fakePlugin();
    const none = () => undefined;
    addRibbon(plugin, { home: none, capture: none, inbox: none, storyPanel: none });
    expect(plugin.recorded.ribbon).toEqual([
      { icon: PILCROW_ICON, title: "Pilcrow: home" },
      { icon: "feather", title: "Pilcrow: quick capture" },
      { icon: "inbox", title: "Pilcrow: inbox" },
      { icon: "book-open", title: "Pilcrow: story panel" },
    ]);
    const svg = icons.get(PILCROW_ICON) ?? "";
    expect(svg).toContain('fill="currentColor"');
    expect(svg).toContain('fill-rule="evenodd"');
  });

  it("no text the writer sees names Inkwell", () => {
    const shipped = [...filesIn("src"), "styles.css", "manifest.json"];
    const found = shipped.filter((f) => /inkwell/i.test(readFileSync(f, "utf8")));
    expect(found).toEqual([]);
  });
});
