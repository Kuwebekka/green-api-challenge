import { RequestForm } from "@/components/RequestForm";
import { lazy, Suspense } from "react";
import { Spinner } from "@/ui/Spinner";
import { useConsole } from "@/hooks/useConsole";

const ResponsePanel = lazy(() =>
  import("@/components/ResponsePanel").then(({ ResponsePanel }) => ({ default: ResponsePanel })),
);

export function ApiConsole() {
  const { form, submit, pending, result } = useConsole();
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <RequestForm form={form} submit={submit} pending={pending} />
      <Suspense
        fallback={
          <section
            aria-label="Ответ API"
            className="flex min-h-56 items-center justify-center rounded-2xl bg-[#12232a] p-5 shadow-sm"
          >
            <Spinner label="Загрузка панели ответа…" />
          </section>
        }
      >
        <ResponsePanel pending={pending} result={result} />
      </Suspense>
    </div>
  );
}
