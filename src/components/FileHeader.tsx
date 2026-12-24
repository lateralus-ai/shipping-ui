import { type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "../utils/cn";

export type FileHeaderProps = Omit<ComponentPropsWithoutRef<"header">, "title"> & {
  /** The file's type, as its 28px tile. */
  icon?: ReactNode;
  /** The file's name, on one line, cut at the end when there is no room. */
  name: string;
  /**
   * One quiet line under the name: what the file is and how it stands
   * ("Word Document · Saved"), or where it is kept.
   */
  note?: ReactNode;
  /**
   * What can be done with the file, as small quiet buttons. Always in this
   * order: what only this kind has, the version, link, download.
   */
  actions?: ReactNode;
  /** The button that closes the file. Last, set apart from the actions. */
  close?: ReactNode;
};

/**
 * The top of an opened file, the same for every type: what it is on the left,
 * what can be done with it on the right, 56px high at every width. The file
 * itself, with any toolbar of its own, starts under it.
 */
export function FileHeader({
  icon,
  name,
  note,
  actions,
  close,
  className,
  ...props
}: FileHeaderProps) {
  return (
    <header
      className={cn(
        "flex h-14 w-full shrink-0 items-center gap-2.5 border-b border-divider-primary bg-background-primary pl-3 pr-2.5",
        className,
      )}
      {...props}
    >
      {icon != null && <span className="inline-flex shrink-0">{icon}</span>}
      <div className="flex min-w-0 flex-1 flex-col">
        <h2
          className="truncate text-caption-2-em text-display-on-light-primary"
          title={name}
        >
          {name}
        </h2>
        {note != null && (
          <div className="flex min-w-0 text-footnote text-display-on-light-secondary">
            {note}
          </div>
        )}
      </div>
      {actions != null && (
        <div className="flex shrink-0 items-center gap-1">{actions}</div>
      )}
      {actions != null && close != null && (
        <span aria-hidden className="h-5 w-px shrink-0 bg-divider-primary" />
      )}
      {close}
    </header>
  );
}
