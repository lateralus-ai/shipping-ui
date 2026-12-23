import { forwardRef, type SVGProps } from "react";
import { cn } from "../utils/cn";
import { CHEVRON_PATHS } from "./chevron-paths";
import type { IconShape } from "./createIcon";
import { resolveSize } from "./resolveSize";
import { ICON_BOX, type ChevronDirection, type IconProps } from "./types";

export type ChevronIconProps = IconProps & {
  direction?: ChevronDirection;
};

export const ChevronIcon = forwardRef<
  SVGSVGElement,
  ChevronIconProps & SVGProps<SVGSVGElement>
>(({ size = "small", direction = "right", className, ...props }, ref) => {
  const box = ICON_BOX[size];
  const drawing = resolveSize<IconShape>(CHEVRON_PATHS[direction], size);

  if (!drawing) return null;

  const { entry: path, viewBox, thicken } = drawing;
  const useStroke = path.strokeWidth !== undefined;
  const thickenWidth = thicken > 0 ? thicken : undefined;

  return (
    <svg
      ref={ref}
      width={box}
      height={box}
      viewBox={viewBox}
      fill={useStroke ? "none" : "currentColor"}
      stroke={useStroke || thickenWidth ? "currentColor" : undefined}
      strokeWidth={path.strokeWidth ?? thickenWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", className)}
      aria-hidden={props["aria-label"] ? undefined : true}
      {...props}
    >
      <path d={path.d} fillRule={path.fillRule} />
    </svg>
  );
});

ChevronIcon.displayName = "ChevronIcon";
