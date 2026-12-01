import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { type ReactNode } from "react";
import { cn } from "../utils/cn";
import { MENU_SHEET_CLASS, MENU_SHEET_ITEM_CLASS } from "./menuSheet";

export type DropdownMenuProps = {
  trigger: ReactNode;
  children: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerClassName?: string;
  contentClassName?: string;
  /**
   * Below `md`, open as a bottom sheet (`menuSheet.ts`) rather than a dropdown
   * pinned to the trigger. Default true; false keeps the dropdown on phones
   * too (a menu inside something that is already a sheet).
   */
  sheetOnPhone?: boolean;
};

export const DropdownMenu = ({
  trigger,
  children,
  side = "bottom",
  align = "start",
  open,
  onOpenChange,
  triggerClassName,
  contentClassName,
  sheetOnPhone = true,
}: DropdownMenuProps) => (
  <DropdownMenuPrimitive.Root open={open} onOpenChange={onOpenChange} modal={false}>
    <DropdownMenuPrimitive.Trigger asChild>{trigger}</DropdownMenuPrimitive.Trigger>
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        side={side}
        align={align}
        sideOffset={4}
        collisionPadding={8}
        className={cn(
          "z-[200] min-w-40 rounded-control border border-divider-primary bg-background-primary p-1 shadow-raise2",
          contentClassName,
          sheetOnPhone && MENU_SHEET_CLASS,
        )}
      >
        {children}
      </DropdownMenuPrimitive.Content>
    </DropdownMenuPrimitive.Portal>
  </DropdownMenuPrimitive.Root>
);

export const DropdownMenuItem = ({
  className,
  ...props
}: DropdownMenuPrimitive.DropdownMenuItemProps) => (
  <DropdownMenuPrimitive.Item
    className={cn(
      "flex cursor-pointer items-center gap-2 rounded-control px-2 py-1.5 text-caption-1 text-display-on-light-primary outline-none transition-colors hover:bg-grey-100 focus:bg-grey-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      MENU_SHEET_ITEM_CLASS,
      className,
    )}
    {...props}
  />
);
