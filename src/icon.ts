/**
 * Pilcrow's own icon and the ribbon buttons (spec identity, "Pilcrow's icon").
 *
 * The icon is the crow-¶ from the brand pack (`assets/brand/ribbon-icon.svg`): one path on Obsidian's 100 × 100
 * icon canvas, filled with `currentColor` so it takes the theme's icon colour, with the eye cut out.
 */
import { addIcon, type Plugin } from "obsidian";

/** The id Pilcrow's icon is registered under. */
export const PILCROW_ICON = "pilcrow";

/** The inner content of the crow-¶ SVG, for `addIcon` (Obsidian supplies the 100 × 100 `<svg>` around it). */
export const CROW_SVG =
  '<g transform="translate(0.86 -2.05) scale(0.2621)"><path fill="currentColor" fill-rule="evenodd" ' +
  'd="M12 108 Q50 60 125 54 C164 1 227 40 242 56 Q299 112 363 89 Q356 117 316 133 V310 L249 370 V139 Q205 143 205 171 ' +
  'V310 L139 370 V255 Q99 229 118 179 L76 199 C80 159 148 136 117 109 Q80 97 12 108Z M135 60 a21 21 0 1 0 42 0 ' +
  'a21 21 0 1 0 -42 0Z"/></g>';

/** What each ribbon button does. */
export interface RibbonActions {
  home: () => unknown;
  capture: () => unknown;
  inbox: () => unknown;
  storyPanel: () => unknown;
}

/**
 * Register the crow and add Pilcrow's ribbon buttons. Home gets the crow; the others keep icons that say what they
 * do (design decision 4), so four crows don't sit in a row.
 */
export function addRibbon(plugin: Pick<Plugin, "addRibbonIcon">, actions: RibbonActions): void {
  addIcon(PILCROW_ICON, CROW_SVG);
  plugin.addRibbonIcon(PILCROW_ICON, "Pilcrow: home", () => void actions.home());
  plugin.addRibbonIcon("feather", "Pilcrow: quick capture", () => void actions.capture());
  plugin.addRibbonIcon("inbox", "Pilcrow: inbox", () => void actions.inbox());
  plugin.addRibbonIcon("book-open", "Pilcrow: story panel", () => void actions.storyPanel());
}
