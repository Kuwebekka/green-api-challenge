import { useState } from "react";
import { ZodError } from "zod";
import { requestSchemas } from "@/validators/api-console";
import type { Fields, Method, Result } from "@/types/api-console";

function errorMessage(error: unknown): string {
  if (error instanceof ZodError) return error.issues[0]?.message ?? "Проверьте поля формы.";
  if (error instanceof Error)
    return "Нет корректного ответа от API. Проверьте подключение и адрес сервера.";
  return JSON.stringify(error, null, 2) ?? "Неизвестная ошибка API.";
}

export function useConsoleResult() {
  const [result, setResult] = useState<Result>();

  async function execute(
    method: Method,
    values: Fields,
    request: (fields: Fields) => Promise<unknown>,
  ) {
    try {
      const fields = requestSchemas[method].parse(values);
      const data = await request(fields);
      setResult({ success: true, text: JSON.stringify(data ?? null, null, 2) });
    } catch (error) {
      setResult({ success: false, text: errorMessage(error) });
    }
  }

  function reset() {
    setResult(undefined);
  }

  return { result, execute, reset };
}
