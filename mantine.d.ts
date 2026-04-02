import { MantineColorsTuple } from "@mantine/core";

type CustomColors = "navy" | "teal" | "coral";

declare module "@mantine/core" {
  export interface MantineThemeColorsOverride {
    colors: Record<CustomColors, MantineColorsTuple>;
  }
}
