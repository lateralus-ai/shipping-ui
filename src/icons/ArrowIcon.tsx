import { forwardRef, type SVGProps } from "react";
import { cn } from "../utils/cn";
import { ARROW_PATHS } from "./arrow-paths";
import type { IconShape } from "./createIcon";
import { resolveSize } from "./resolveSize";
import { ICON_BOX, type ArrowDirection, type IconProps } from "./types";

export type ArrowIconProps = IconProps & {
  direction?: ArrowDirection;
};

export const ArrowIcon = forwardRef<
  SVGSVGElement,
  ArrowIconProps & SVGProps<SVGSVGElement>
>(({ size = "large", direction = "right", className, ...props }, ref) => {
  const box = ICON_BOX[size];
  const drawing = resolveSize<IconShape>(ARROW_PATHS[direction], size);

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

ArrowIcon.displayName = "ArrowIcon";
