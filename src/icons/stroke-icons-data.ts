import type { StrokeIconOptions } from "./createStrokeIcon";

/**
 * Icons the Figma set has no drawing for (or not the one we use), as strokes on a 24px grid.
 * Written by hand, unlike `icons-data.ts`: extracting from Figma never
 * touches this file.
 *
 * Every drawing but `chat`, `case` and `dryDock` is from Lucide 0.482.0
 * (https://lucide.dev), under the ISC License:
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 */
export const strokeIconsData = {
  // An arrow into a tray. Replaces Figma's arrow on a bare line.
  download: {
    name: "DownloadIcon",
    paths: [
      "M12 15V3",
      "m7 10 5 5 5-5",
      "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
    ],
  },
  // Download, turned over.
  upload: {
    name: "UploadIcon",
    paths: [
      "M12 3v12",
      "m17 8-5-5-5 5",
      "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
    ],
  },
  // Two bubbles, so a chat is not mistaken for a comment. Replaces Figma's
  // single bubble (`iconsData.chat`).
  chat: {
    name: "ChatIcon",
    paths: [
      "M15.87 7.66A7 7 0 1 0 2.9 12.4L2 16h5.7",
      "M21 18.3A5.5 5.5 0 1 0 16 21.5h5.9z",
    ],
  },
  case: {
    name: "CaseIcon",
    paths: [
      "M8 6.5V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5",
      "M5 6.5h14a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5h-14a2.5 2.5 0 0 1-2.5-2.5v-9a2.5 2.5 0 0 1 2.5-2.5z",
      "M2.5 12c2.8 1.5 6 2.2 9.5 2.2s6.7-.7 9.5-2.2",
      "M12 12.7v3",
    ],
  },
  dryDock: {
    name: "DryDockIcon",
    paths: [
      "M2 8v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8",
      "m7 9.5 .9 4.3a2 2 0 0 0 1.2 1.4L12 16.4l2.9-1.2a2 2 0 0 0 1.2-1.4L17 9.5l-5-1.7z",
      "M12 7.8V3",
      "M12 16.4V21",
    ],
  },
  save: {
    name: "SaveIcon",
    paths: [
      "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
      "M7 3v4a1 1 0 0 0 1 1h7",
    ],
  },
  undo: {
    name: "UndoIcon",
    paths: [
      "M9 14 4 9l5-5",
      "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
    ],
  },
  redo: {
    name: "RedoIcon",
    paths: [
      "m15 14 5-5-5-5",
      "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",
    ],
  },
  link: {
    name: "LinkIcon",
    paths: [
      "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",
      "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
    ],
  },
  externalLink: {
    name: "ExternalLinkIcon",
    paths: [
      "M15 3h6v6",
      "M10 14 21 3",
      "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
    ],
  },
  restore: {
    name: "RestoreIcon",
    paths: [
      "M3 3h18a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-18a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1z",
      "M4 8v11a2 2 0 0 0 2 2h2",
      "M20 8v11a2 2 0 0 1-2 2h-2",
      "m9 15 3-3 3 3",
      "M12 12v9",
    ],
  },
  maximize: {
    name: "MaximizeIcon",
    paths: [
      "M15 3L21 3 21 9",
      "M9 21L3 21 3 15",
      "M21 3L14 10",
      "M3 21L10 14",
    ],
  },
  minimize: {
    name: "MinimizeIcon",
    paths: [
      "M4 14L10 14 10 20",
      "M20 10L14 10 14 4",
      "M14 10L21 3",
      "M3 21L10 14",
    ],
  },
  pin: {
    name: "PinIcon",
    paths: [
      "M12 17v5",
      "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
    ],
  },
  run: {
    name: "RunIcon",
    paths: [
      "M6 3L20 12 6 21 6 3z",
    ],
  },
  stop: {
    name: "StopIcon",
    paths: [
      "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2z",
    ],
  },
  power: {
    name: "PowerIcon",
    paths: [
      "M12 2v10",
      "M18.4 6.6a9 9 0 1 1-12.77.04",
    ],
  },
  swap: {
    name: "SwapIcon",
    paths: [
      "M8 3 4 7l4 4",
      "M4 7h16",
      "m16 21 4-4-4-4",
      "M20 17H4",
    ],
  },
  locate: {
    name: "LocateIcon",
    paths: [
      "M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0",
      "M22 12L18 12",
      "M6 12L2 12",
      "M12 6L12 2",
      "M12 22L12 18",
    ],
  },
  thumbsUp: {
    name: "ThumbsUpIcon",
    paths: [
      "M7 10v12",
      "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
    ],
  },
  thumbsDown: {
    name: "ThumbsDownIcon",
    paths: [
      "M17 14V2",
      "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z",
    ],
  },
  zoomIn: {
    name: "ZoomInIcon",
    paths: [
      "M3 11a8 8 0 1 0 16 0a8 8 0 1 0 -16 0",
      "M21 21L16.65 16.65",
      "M11 8L11 14",
      "M8 11L14 11",
    ],
  },
  zoomOut: {
    name: "ZoomOutIcon",
    paths: [
      "M3 11a8 8 0 1 0 16 0a8 8 0 1 0 -16 0",
      "M21 21L16.65 16.65",
      "M8 11L14 11",
    ],
  },
  layers: {
    name: "LayersIcon",
    paths: [
      "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
    ],
  },
  grip: {
    name: "GripIcon",
    paths: [
      "M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    ],
  },
  foldAll: {
    name: "FoldAllIcon",
    paths: [
      "m7 20 5-5 5 5",
      "m7 4 5 5 5-5",
    ],
  },
  sidePanel: {
    name: "SidePanelIcon",
    paths: [
      "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2z",
      "M15 3v18",
    ],
  },
  loading: {
    name: "LoadingIcon",
    paths: [
      "M21 12a9 9 0 1 1-6.219-8.56",
    ],
  },
  missing: {
    name: "MissingIcon",
    paths: [
      "M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0",
      "m15 9-6 6",
      "m9 9 6 6",
    ],
  },
  notApplicable: {
    name: "NotApplicableIcon",
    paths: [
      "M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0",
      "M8 12h8",
    ],
  },
  warning: {
    name: "WarningIcon",
    paths: [
      "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      "M12 9v4",
      "M12 17h.01",
    ],
  },
  history: {
    name: "HistoryIcon",
    paths: [
      "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
      "M3 3v5h5",
      "M12 7v5l4 2",
    ],
  },
  flag: {
    name: "FlagIcon",
    paths: [
      "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",
      "M4 22L4 15",
    ],
  },
  importanceHigh: {
    name: "ImportanceHighIcon",
    paths: [
      "m17 11-5-5-5 5",
      "m17 18-5-5-5 5",
    ],
  },
  importanceLow: {
    name: "ImportanceLowIcon",
    paths: [
      "M5 9L19 9",
      "M5 15L19 15",
    ],
  },
  activity: {
    name: "ActivityIcon",
    paths: [
      "M10.268 21a2 2 0 0 0 3.464 0",
      "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
    ],
  },
  library: {
    name: "LibraryIcon",
    paths: [
      "m16 6 4 14",
      "M12 6v14",
      "M8 8v12",
      "M4 4v16",
    ],
  },
  folderAdd: {
    name: "FolderAddIcon",
    paths: [
      "M12 10v6",
      "M9 13h6",
      "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
    ],
  },
  folderMove: {
    name: "FolderMoveIcon",
    paths: [
      "M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1",
      "M2 13h10",
      "m9 16 3-3-3-3",
    ],
  },
  folderRemove: {
    name: "FolderRemoveIcon",
    paths: [
      "M9 13h6",
      "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
    ],
  },
  user: {
    name: "UserIcon",
    paths: [
      "M7 8a5 5 0 1 0 10 0a5 5 0 1 0 -10 0",
      "M20 21a8 8 0 0 0-16 0",
    ],
  },
  viewAs: {
    name: "ViewAsIcon",
    paths: [
      "M2 21a8 8 0 0 1 10.434-7.62",
      "M5 8a5 5 0 1 0 10 0a5 5 0 1 0 -10 0",
      "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "m19.5 14.3-.4.9",
      "m16.9 20.8-.4.9",
      "m21.7 19.5-.9-.4",
      "m15.2 16.9-.9-.4",
      "m21.7 16.5-.9.4",
      "m15.2 19.1-.9.4",
      "m19.5 21.7-.4-.9",
      "m16.9 15.2-.4-.9",
    ],
  },
  place: {
    name: "PlaceIcon",
    paths: [
      "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      "M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
    ],
  },
  tag: {
    name: "TagIcon",
    paths: [
      "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      "M7 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0",
    ],
  },
  connector: {
    name: "ConnectorIcon",
    paths: [
      "M12 22v-5",
      "M9 8V2",
      "M15 8V2",
      "M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z",
    ],
  },
  disconnect: {
    name: "DisconnectIcon",
    paths: [
      "m19 5 3-3",
      "m2 22 3-3",
      "M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",
      "M7.5 13.5 10 11",
      "M10.5 16.5 13 14",
      "m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z",
    ],
  },
  bridge: {
    name: "BridgeIcon",
    paths: [
      "M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2z",
      "M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2z",
      "M6 6L6.01 6",
      "M6 18L6.01 18",
    ],
  },
  database: {
    name: "DatabaseIcon",
    paths: [
      "M3 5a9 3 0 1 0 18 0a9 3 0 1 0 -18 0",
      "M3 5V19A9 3 0 0 0 21 19V5",
      "M3 12A9 3 0 0 0 21 12",
    ],
  },
  key: {
    name: "KeyIcon",
    paths: [
      "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      "M16 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0",
    ],
  },
  security: {
    name: "SecurityIcon",
    paths: [
      "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      "m9 12 2 2 4-4",
    ],
  },
  billing: {
    name: "BillingIcon",
    paths: [
      "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",
      "M14 8H8",
      "M16 12H8",
      "M13 16H8",
    ],
  },
  cost: {
    name: "CostIcon",
    paths: [
      "M2 8a6 6 0 1 0 12 0a6 6 0 1 0 -12 0",
      "M18.09 10.37A6 6 0 1 1 10.34 18",
      "M7 6h1v4",
      "m16.71 13.88.7.71-2.82 2.82",
    ],
  },
  tour: {
    name: "TourIcon",
    paths: [
      "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
      "M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0",
    ],
  },
  support: {
    name: "SupportIcon",
    paths: [
      "M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0",
      "m4.93 4.93 4.24 4.24",
      "m14.83 9.17 4.24-4.24",
      "m14.83 14.83 4.24 4.24",
      "m9.17 14.83-4.24 4.24",
      "M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",
    ],
  },
  shortcuts: {
    name: "ShortcutsIcon",
    paths: [
      "M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",
    ],
  },
  tool: {
    name: "ToolIcon",
    paths: [
      "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
    ],
  },
  bold: {
    name: "BoldIcon",
    paths: [
      "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8",
    ],
  },
  italic: {
    name: "ItalicIcon",
    paths: [
      "M19 4L10 4",
      "M14 20L5 20",
      "M15 4L9 20",
    ],
  },
  underline: {
    name: "UnderlineIcon",
    paths: [
      "M6 4v6a6 6 0 0 0 12 0V4",
      "M4 20L20 20",
    ],
  },
  strikethrough: {
    name: "StrikethroughIcon",
    paths: [
      "M16 4H9a3 3 0 0 0-2.83 4",
      "M14 12a4 4 0 0 1 0 8H6",
      "M4 12L20 12",
    ],
  },
  textLarger: {
    name: "TextLargerIcon",
    paths: [
      "M3.5 13h6",
      "m2 16 4.5-9 4.5 9",
      "M18 16V7",
      "m14 11 4-4 4 4",
    ],
  },
  textSmaller: {
    name: "TextSmallerIcon",
    paths: [
      "M3.5 13h6",
      "m2 16 4.5-9 4.5 9",
      "M18 7v9",
      "m14 12 4 4 4-4",
    ],
  },
  textColor: {
    name: "TextColorIcon",
    paths: [
      "M4 20h16",
      "m6 16 6-12 6 12",
      "M8 12h8",
    ],
  },
  highlight: {
    name: "HighlightIcon",
    paths: [
      "m9 11-6 6v3h9l3-3",
      "m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4",
    ],
  },
  text: {
    name: "TextIcon",
    paths: [
      "M4 7L4 4 20 4 20 7",
      "M9 20L15 20",
      "M12 4L12 20",
    ],
  },
  palette: {
    name: "PaletteIcon",
    paths: [
      "M13 6.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0",
      "M17 10.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0",
      "M8 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0",
      "M6 12.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0",
      "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",
    ],
  },
  bulletedList: {
    name: "BulletedListIcon",
    paths: [
      "M3 12h.01",
      "M3 18h.01",
      "M3 6h.01",
      "M8 12h13",
      "M8 18h13",
      "M8 6h13",
    ],
  },
  numberedList: {
    name: "NumberedListIcon",
    paths: [
      "M10 12h11",
      "M10 18h11",
      "M10 6h11",
      "M4 10h2",
      "M4 6h1v4",
      "M6 18H4c0-1 2-2 2-3s-1-1.5-2-1",
    ],
  },
  code: {
    name: "CodeIcon",
    paths: [
      "M16 18L22 12 16 6",
      "M8 6L2 12 8 18",
    ],
  },
  select: {
    name: "SelectIcon",
    paths: [
      "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
    ],
  },
  protection: {
    name: "ProtectionIcon",
    paths: [
      "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    ],
  },
  harness: {
    name: "HarnessIcon",
    paths: [
      "M12 22V8",
      "M5 12H2a10 10 0 0 0 20 0h-3",
      "M9 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
    ],
  },
  hearing: {
    name: "HearingIcon",
    paths: [
      "M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0",
      "M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4",
    ],
  },
  eyewear: {
    name: "EyewearIcon",
    paths: [
      "M2 15a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",
      "M14 15a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",
      "M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2",
      "M2.5 13 5 7c.7-1.3 1.4-2 3-2",
      "M21.5 13 19 7c-.7-1.3-1.5-2-3-2",
    ],
  },
  gloves: {
    name: "GlovesIcon",
    paths: [
      "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",
      "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",
      "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",
      "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
    ],
  },
  hardHat: {
    name: "HardHatIcon",
    paths: [
      "M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5",
      "M14 6a6 6 0 0 1 6 6v3",
      "M4 15v-3a6 6 0 0 1 6-6",
      "M3 15h18a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-18a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1z",
    ],
  },
  liquid: {
    name: "LiquidIcon",
    paths: [
      "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
    ],
  },
  fire: {
    name: "FireIcon",
    paths: [
      "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
    ],
  },
  footwear: {
    name: "FootwearIcon",
    paths: [
      "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",
      "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",
      "M16 17h4",
      "M4 13h4",
    ],
  },
  clothing: {
    name: "ClothingIcon",
    paths: [
      "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",
    ],
  },
  ventilation: {
    name: "VentilationIcon",
    paths: [
      "M12.8 19.6A2 2 0 1 0 14 16H2",
      "M17.5 8a2.5 2.5 0 1 1 2 4H2",
      "M9.8 4.4A2 2 0 1 1 11 8H2",
    ],
  },
  electrical: {
    name: "ElectricalIcon",
    paths: [
      "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
    ],
  },
} as const satisfies Record<string, StrokeIconOptions>;
