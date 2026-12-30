import { twMerge } from "tailwind-merge";
import type { ComponentProps } from "react";

export function Textarea({ className = "", rows = 1, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      {...props}
      rows={rows}
      className={twMerge(
        "mt-1.5 block max-h-60 min-h-11 w-full field-sizing-content resize-none overflow-y-auto rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base font-normal text-slate-900 placeholder:text-slate-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 sm:text-sm",
        className,
      )}
    />
  );
}
