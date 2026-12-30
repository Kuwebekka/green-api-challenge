import type { ReactNode } from "react";

type Props = { htmlFor: string; label: string; error?: string | undefined; children: ReactNode };

export function FormField({ htmlFor, label, error, children }: Props) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block text-sm font-medium text-slate-700 dark:text-slate-300"
      >
        {label}
      </label>
      {children}
      {error && (
        <span
          id={`${htmlFor}-error`}
          role="alert"
          className="mt-1 block text-sm text-red-700 dark:text-red-400"
        >
          {error}
        </span>
      )}
    </div>
  );
}
