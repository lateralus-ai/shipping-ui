import { extendTailwindMerge, validators } from "tailwind-merge";
import { type ClassValue, clsx } from "clsx";

/**
 * Custom fontSize keys from tailwind-theme.ts (tailwind-merge@1.x API).
 * Without this, twMerge treats e.g. text-caption-2-em as the same group as
 * text-display-on-light-primary and drops the font-size class.
 */
const fontSizeTokens = [
  "title",
  "title-em",
  "heading",
  "subheader",
  "subheader-em",
  "body",
  "body-em",
  "caption-1",
  "caption-1-em",
  "caption-2",
  "caption-2-em",
  "footnote",
  "footnote-em",
] as const;

const twMerge = extendTailwindMerge({
  classGroups: {
    "font-size": [{ text: [...fontSizeTokens] }],
    // Tailwind 3.4's `size-*` (width and height at once), which
    // tailwind-merge 1.x predates: unknown to it, a caller's `size-11` and a
    // component's own `size-8` were both kept, and whichever the stylesheet
    // emitted later won — the component's, so `IconButton` ignored every
    // size it was given.
    size: [{ size: ["auto", "px", "full", "min", "max", "fit", validators.isLength, validators.isArbitraryValue] }],
  },
  conflictingClassGroups: {
    size: ["w", "h"],
  },
});

/**
 * Merges the tailwind clases (using twMerge). Conditionally removes false values
 * @param inputs The tailwind classes to merge
 * @returns className string to apply to an element or HOC
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
