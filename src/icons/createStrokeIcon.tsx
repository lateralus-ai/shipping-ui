import { forwardRef, type SVGProps } from "react";
import { cn } from "../utils/cn";
import { ICON_BOX, type IconProps, type IconSize } from "./types";

export type StrokeIconOptions = {
  name: string;
  /** Path data on a 24px grid, drawn as round-ended lines. */
  paths: readonly string[];
};

/**
 * How a 24px grid drawing is framed at each size, so its line and its share of
 * the box are those of the Figma icons beside it: 1px lines filling 15.5 of
 * 16px, and 1.5px lines filling 20 of 24px.
 */
const FRAME: Record<IconSize, { viewBox: string; strokeWidth: number }> = {
  large: { viewBox: "-0.9 -0.9 25.8 25.8", strokeWidth: 1.6125 },
  small: { viewBox: "1 1 22 22", strokeWidth: 1.375 },
  xs: { viewBox: "1 1 22 22", strokeWidth: 1.8333 },
};

export const createStrokeIcon = ({ name, paths }: StrokeIconOptions) => {
  const Icon = forwardRef<SVGSVGElement, IconProps & SVGProps<SVGSVGElement>>(
    (
      { size = "large", filled: _filled, variant: _variant, className, ...props },
      ref,
    ) => (
      <svg
        ref={ref}
        width={ICON_BOX[size]}
        height={ICON_BOX[size]}
        viewBox={FRAME[size].viewBox}
        fill="none"
        stroke="currentColor"
        strokeWidth={FRAME[size].strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("shrink-0", className)}
        aria-hidden={props["aria-label"] ? undefined : true}
        {...props}
      >
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    ),
  );

  Icon.displayName = name;
  return Icon;
};
