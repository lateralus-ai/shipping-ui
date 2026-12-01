/**
 * Phone presentation of a Radix popper surface (a dropdown menu, a filter
 * popover): below `md` it is a bottom sheet, as native apps draw menus —
 * full width, anchored to the bottom edge clear of the home indicator, a
 * grabber on top, a dimmed page behind it, 48px rows, a slide up (none
 * under reduced motion). Tablets and desktops keep the dropdown.
 *
 * Put `MENU_SHEET_CLASS` on the Radix `Content` of a ROOT menu (Menu,
 * DropdownMenu, Popover), never on a `SubContent`: a submenu stays a plain
 * popover over the sheet, so there is one sheet and one backdrop. Put
 * `MENU_SHEET_ITEM_CLASS` on its rows.
 *
 * Radix positions the content's wrapper (`[data-radix-popper-content-wrapper]`)
 * with inline styles, which no class can reach; `style.css` pins that wrapper
 * to the bottom edge and draws the backdrop for a wrapper holding
 * `.sui-menu-sheet`, under the same breakpoint. The backdrop is the wrapper's
 * own `::before`, so it always sits just under its sheet, whatever z-index
 * the caller gives the content. Tapping it is a tap outside the menu, which
 * closes it.
 */
export const MENU_SHEET_CLASS = [
  "sui-menu-sheet",
  "max-md:w-full max-md:min-w-0 max-md:max-w-none max-md:max-h-[min(75dvh,560px)] max-md:overflow-y-auto",
  "max-md:m-0 max-md:rounded-b-none max-md:rounded-t-2xl max-md:border-x-0 max-md:border-b-0",
  "max-md:px-2 max-md:pt-0 max-md:pb-[calc(12px+env(safe-area-inset-bottom,0px))]",
  "max-md:shadow-[0_-8px_24px_rgb(0_0_0/0.12)]",
  "max-md:motion-safe:animate-[sui-sheet-in_200ms_ease-out]",
  // The grabber that says "sheet".
  "max-md:before:mx-auto max-md:before:mb-1.5 max-md:before:mt-2 max-md:before:block max-md:before:h-1 max-md:before:w-9 max-md:before:rounded-full max-md:before:bg-black/20 max-md:before:content-['']",
].join(" ");

/** A row of a menu drawn as a sheet: the 48px a finger needs. */
export const MENU_SHEET_ITEM_CLASS = "max-md:min-h-12";
