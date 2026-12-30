import { useEffect, useRef } from "react";
import { JsonViewer } from "@/ui/JsonViewer";
import type { Method, Result } from "@/types/api-console";

type Props = { pending: Method | undefined; result: Result | undefined };

export function ResponsePanel({ pending, result }: Props) {
  const output = useRef<HTMLOutputElement>(null);

  useEffect(() => {
    if (result && window.matchMedia("(width < 64rem)").matches) {
      output.current?.scrollIntoView({ block: "nearest" });
    }
  }, [result]);

  return (
    <section className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-[#12232a] text-slate-100 shadow-sm">
      <div className="flex flex-wrap items-center gap-3 border-b border-white/10 px-5 py-4">
        <h2 className="font-semibold">Ответ API</h2>
        {result && (
          <span
            className={`font-mono text-sm ${result.success ? "text-emerald-300" : "text-rose-300"}`}
          >
            {result.success ? "Успешно" : "Ошибка"}
          </span>
        )}
      </div>
      <output ref={output} className="min-h-56 flex-1 scroll-mt-20 p-5 font-mono text-sm leading-6">
        {result ? (
          <JsonViewer value={result.text} />
        ) : (
          <span className="text-slate-400">
            {pending ? `Выполняется ${pending}…` : "// Выберите метод, чтобы увидеть ответ"}
          </span>
        )}
      </output>
    </section>
  );
}
