import { ICON_BOX, type IconSize } from "./types";

type Resolved<T> = { entry: T; viewBox: string; thicken: number };

const box = (size: IconSize) => `0 0 ${ICON_BOX[size]} ${ICON_BOX[size]}`;

/**
 * Where a size has no drawing, the nearest one is scaled to it, by the share
 * of its box a drawing fills: 20 of 24px large, 15.5 of 16px small.
 */
const LARGE_AS_SMALL = "1.68 1.68 20.64 20.64";
const SMALL_AS_LARGE = "-1.3 -1.3 18.6 18.6";
/** Brings a small drawing's 1px line to the 1.5px of the large ones. */
const SMALL_AS_LARGE_THICKEN = 0.16;

/**
 * The drawing for a size, or the nearest one scaled to it: an icon asked for
 * at a size it was never drawn at still shows.
 */
export const resolveSize = <T>(
  drawings: Partial<Record<IconSize, T>> | undefined,
  size: IconSize,
): Resolved<T> | null => {
  const own = drawings?.[size];
  if (own) return { entry: own, viewBox: box(size), thicken: 0 };

  const { small, large } = drawings ?? {};
  if (size === "large" && small) {
    return {
      entry: small,
      viewBox: SMALL_AS_LARGE,
      thicken: SMALL_AS_LARGE_THICKEN,
    };
  }
  if (small) return { entry: small, viewBox: box("small"), thicken: 0 };
  if (large) return { entry: large, viewBox: LARGE_AS_SMALL, thicken: 0 };
  return null;
};
