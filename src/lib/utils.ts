import { cn } from "cn";
import { defineConfig, type VariantProps } from "cva/config";

export const { cx, cva } = defineConfig({
  cx: cn,
});

export type { VariantProps };
