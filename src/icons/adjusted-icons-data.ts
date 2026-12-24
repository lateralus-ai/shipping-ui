import type { CreateIconOptions } from "./createIcon";
import { iconsData } from "./icons-data";

/**
 * Figma icons whose two sizes do not match: a different picture, or a small one
 * with a heavier line than the rest. Each keeps the one drawing that fits the
 * set, scaled to the other size (`resolveSize`). Kept apart from
 * `icons-data.ts`, which the extraction from Figma overwrites: once Figma has a
 * matching pair, delete the entry here and use `iconsData` again.
 */
export const adjustedIconsData = {
  folder: {
    name: "FolderIcon",
    outline: { large: iconsData.folder.outline.large },
  },
  fixes: {
    name: "FixesIcon",
    outline: { large: iconsData.fixes.outline.large },
  },
  send: {
    name: "SendIcon",
    outline: { large: iconsData.send.outline.large },
    filled: { large: iconsData.send.filled.large },
  },
  // A chat is a person and the AI: the bubble with the sparkle.
  chat: { ...iconsData.chatPro, name: "ChatIcon" },
  // Figma's Activity bubble. Activity itself is a bell.
  comment: { ...iconsData.activity, name: "CommentIcon" },
  // Figma's Undo is a dashed circle, which reads as starting over.
  startOver: { ...iconsData.undo, name: "StartOverIcon" },
} as const satisfies Record<string, CreateIconOptions>;
