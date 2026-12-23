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
  download: {
    name: "DownloadIcon",
    outline: { small: iconsData.download.outline.small },
  },
  // Download, turned over.
  upload: {
    name: "UploadIcon",
    outline: {
      small: {
        d: "M15.5 1C15.7761 1 16 0.7761 16 0.5C16 0.2239 15.7761 0 15.5 0H0.5C0.22386 0 0 0.2239 0 0.5C0 0.7761 0.22386 1 0.5 1H15.5ZM8 16C8.27614 16 8.5 15.77614 8.5 15.5V5.707L12.1465 9.35352C12.3417 9.54878 12.6583 9.54878 12.8535 9.35352C13.0488 9.15825 13.0488 8.84175 12.8535 8.64648L8.35352 4.1465C8.31945 4.1124 8.2804 4.0866 8.24023 4.0645C8.19596 4.04 8.14884 4.0199 8.09766 4.0098C8.0329 3.9969 7.96611 3.9968 7.90137 4.0098C7.85024 4.02 7.80299 4.0399 7.75879 4.0645C7.71891 4.0866 7.68034 4.1126 7.64648 4.1465L3.14648 8.64648C2.95122 8.84175 2.95122 9.15825 3.14648 9.35352C3.34175 9.54878 3.65825 9.54878 3.85352 9.35352L7.5 5.707V15.5C7.5 15.77614 7.72386 16 8 16Z",
      },
    },
  },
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
  // Figma's Activity bubble. Activity itself is a bell.
  comment: { ...iconsData.activity, name: "CommentIcon" },
  // Figma's Undo is a dashed circle, which reads as starting over.
  startOver: { ...iconsData.undo, name: "StartOverIcon" },
} as const satisfies Record<string, CreateIconOptions>;
