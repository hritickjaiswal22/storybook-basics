import type { Meta, StoryObj } from "@storybook/react";
import { useMantineTheme } from "@mantine/core";

import { TextInput } from "./Input";
import { theme } from "../../theme";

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
    styles: {
      label: { color: theme.colors?.navy?.[0] }, // Targets the internal label selector
    },
  },
};
