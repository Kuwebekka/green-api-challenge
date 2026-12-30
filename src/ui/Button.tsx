import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import type { ComponentProps } from "react";

const buttonStyles = cva(
  "flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-3 font-mono text-sm font-semibold disabled:cursor-wait disabled:opacity-60 motion-safe:transition-colors",
  {
    variants: {
      variant: {
        primary:
          "bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-700",
        secondary:
          "bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-200 dark:hover:bg-emerald-900",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type Props = ComponentProps<"button"> & VariantProps<typeof buttonStyles>;

export function Button({ variant, type = "button", className, ...props }: Props) {
  return (
    <button {...props} type={type} className={twMerge(buttonStyles({ variant }), className)} />
  );
}
