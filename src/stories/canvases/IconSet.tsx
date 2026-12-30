import type { ComponentType, SVGProps } from "react";
import { iconRegistry, type IconName, type IconProps } from "../../icons";

type AnyIcon = ComponentType<IconProps & SVGProps<SVGSVGElement>>;

const names = Object.keys(iconRegistry) as IconName[];

/** Every icon by its registry name, at 16, 20 and 24px. */
export const IconSet = () => (
  <div className="grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-2 p-6">
    {names.map((name) => {
      const Icon = iconRegistry[name] as AnyIcon;
      return (
        <div
          key={name}
          data-icon={name}
          className="flex flex-col items-center gap-2 py-3 text-display-on-light-primary"
        >
          <div className="flex items-center gap-3">
            <Icon size="small" />
            <Icon size="large" className="size-5" />
            <Icon size="large" />
          </div>
          <span className="text-footnote">{name}</span>
        </div>
      );
    })}
  </div>
);
