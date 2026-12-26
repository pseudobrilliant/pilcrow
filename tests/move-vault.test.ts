import { describe, expect, it } from "vitest";
import { rewriteFences, rewriteObsidianJson, switchPluginList } from "../scripts/move-vault-to-pilcrow";

// The one-off vault move (rename-to-pilcrow, design decision 6). Deleted with the script.

describe("move a vault to Pilcrow", () => {
  it("rewrites inkwell- fences, inside callouts too, and nothing else", () => {
    const note = [
      "# Home",
      "Inkwell's `inkwell-words` block, in prose, stays.",
      "```inkwell-words",
      "```",
      "> [!note] Today",
      "> ```inkwell-entries",
      "> ```",
      ">> ~~~~inkwell-heatmap",
      "```python",
      "inkwell-words",
      "```",
      "```inkwellish",
      "```",
    ].join("\n");
    const { text, count } = rewriteFences(note);
    expect(count).toBe(3);
    expect(text).toBe(
      [
        "# Home",
        "Inkwell's `inkwell-words` block, in prose, stays.",
        "```pilcrow-words",
        "```",
        "> [!note] Today",
        "> ```pilcrow-entries",
        "> ```",
        ">> ~~~~pilcrow-heatmap",
        "```python",
        "inkwell-words",
        "```",
        "```inkwellish",
        "```",
      ].join("\n")
    );
  });

  it("switches the plugin list, keeps the others in order, and adds pilcrow when inkwell is gone", () => {
    expect(JSON.parse(switchPluginList('["homepage","inkwell","typewriter-mode"]'))).toEqual(["homepage", "pilcrow", "typewriter-mode"]);
    expect(JSON.parse(switchPluginList('["inkwell","pilcrow"]'))).toEqual(["pilcrow"]);
    expect(JSON.parse(switchPluginList('["homepage","typewriter-mode"]'))).toEqual(["homepage", "typewriter-mode", "pilcrow"]);
  });

  it("rewrites command ids, ribbon titles and view types in Obsidian's JSON", () => {
    const hotkeys = '{"inkwell:quick-capture":[{"modifiers":["Mod"],"key":"I"}],"editor:save-file":[]}';
    expect(rewriteObsidianJson(hotkeys)).toEqual({
      text: '{"pilcrow:quick-capture":[{"modifiers":["Mod"],"key":"I"}],"editor:save-file":[]}',
      count: 1,
    });
    const workspace = '{"type":"inkwell-inbox","hiddenItems":{"inkwell:Inkwell: home":false},"file":"Inkwell notes.md"}';
    expect(rewriteObsidianJson(workspace).text).toBe(
      '{"type":"pilcrow-inbox","hiddenItems":{"pilcrow:Pilcrow: home":false},"file":"Inkwell notes.md"}'
    );
  });
});
