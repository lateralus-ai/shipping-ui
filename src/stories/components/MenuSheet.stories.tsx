import type { Meta, StoryObj } from "@storybook/react";
import { DropdownMenu, DropdownMenuItem } from "../../primitives/DropdownMenu";
import { Button } from "../../primitives/Button";

const meta: Meta = {
  title: "Components/Menu sheet",
  parameters: { layout: "centered" },
};
export default meta;

type Story = StoryObj;

const Menu = ({ sheetOnPhone }: { sheetOnPhone?: boolean }) => (
  <DropdownMenu
    sheetOnPhone={sheetOnPhone}
    trigger={<Button>Actions</Button>}
  >
    <DropdownMenuItem>Rename</DropdownMenuItem>
    <DropdownMenuItem>Move to section</DropdownMenuItem>
    <DropdownMenuItem>Copy link</DropdownMenuItem>
    <DropdownMenuItem>Delete</DropdownMenuItem>
  </DropdownMenu>
);

/** A phone: the menu opens as a bottom sheet over a dimmed page. */
export const Phone: Story = {
  render: () => <Menu />,
  parameters: { viewport: { defaultViewport: "mobile2" } },
};

/** A tablet or desktop: the same menu is a dropdown at its trigger. */
export const Desktop: Story = { render: () => <Menu /> };

/** `sheetOnPhone={false}` keeps the dropdown on a phone too. */
export const PhoneWithoutSheet: Story = {
  render: () => <Menu sheetOnPhone={false} />,
  parameters: { viewport: { defaultViewport: "mobile2" } },
};
