import { ConsoleField } from "@/components/ConsoleField";
import { ConsoleAction } from "@/components/ConsoleAction";
import type { useConsole } from "@/hooks/useConsole";

type Props = Pick<ReturnType<typeof useConsole>, "form" | "submit" | "pending">;

export function RequestForm({ form, submit, pending }: Props) {
  return (
    <form
      noValidate
      className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 shadow-sm dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-900 sm:px-7"
      onSubmit={(event) => event.preventDefault()}
      autoComplete="off"
    >
      <section className="space-y-4 py-6">
        <h2 className="text-lg font-bold">Инстанс</h2>
        <ConsoleField
          form={form}
          name="idInstance"
          label="ID инстанса"
          placeholder="idInstance"
          inputMode="numeric"
        />
        <ConsoleField
          form={form}
          name="apiTokenInstance"
          label="Токен доступа"
          placeholder="apiTokenInstance"
          type="password"
        />
        <div className="grid gap-2 sm:grid-cols-2">
          <ConsoleAction
            method="getSettings"
            disabled={pending !== undefined}
            onClick={() => submit("getSettings")}
          />
          <ConsoleAction
            method="getStateInstance"
            disabled={pending !== undefined}
            onClick={() => submit("getStateInstance")}
          />
        </div>
      </section>
      <section className="space-y-4 py-6">
        <h2 className="text-lg font-bold">Отправка</h2>
        <ConsoleField
          form={form}
          name="phone"
          label="Телефон получателя"
          placeholder="+7 999 123-45-67"
          type="tel"
        />
        <ConsoleField
          form={form}
          name="message"
          label="Сообщение"
          placeholder="Введите текст сообщения"
          multiline
        />
        <ConsoleAction
          method="sendMessage"
          disabled={pending !== undefined}
          onClick={() => submit("sendMessage")}
        />
        <ConsoleField
          form={form}
          name="fileUrl"
          label="URL файла"
          placeholder="https://example.com/file.pdf"
          type="url"
        />
        <ConsoleAction
          method="sendFileByUrl"
          disabled={pending !== undefined}
          onClick={() => submit("sendFileByUrl")}
        />
      </section>
    </form>
  );
}
