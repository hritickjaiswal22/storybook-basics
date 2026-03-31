import type { Meta, StoryObj } from "@storybook/react";

import { TextInput } from "./Input";

const meta = {
  title: "UI/TextInput",
  component: TextInput,
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    size: "xl",
    label: "Input label",
    description: "Input description",
    placeholder: "Input placeholder",
  },
};
