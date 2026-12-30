import { useForm, useStore } from "@tanstack/react-form";
import { validateFields } from "@/validators/api-console";
import { useInstance } from "@/hooks/useInstance";
import { useSending } from "@/hooks/useSending";
import { useConsoleResult } from "@/hooks/useConsoleResult";
import type { Fields, Method } from "@/types/api-console";

const initialFields: Fields = {
  idInstance: "",
  apiTokenInstance: "",
  phone: "",
  message: "",
  fileUrl: "",
};

export function useConsole() {
  const response = useConsoleResult();
  const form = useForm({
    defaultValues: { ...initialFields, method: "getSettings" as Method },
    validators: {
      onSubmit: ({ value }) => {
        const errors = validateFields(value.method, value);
        return Object.keys(errors).length ? { fields: errors } : undefined;
      },
    },
    onSubmit: ({ value }) => response.execute(value.method, value, actionHandlers[value.method]),
  });
  const credentials = useStore(form.store, (s) => ({
    idInstance: s.values.idInstance.trim(),
    apiTokenInstance: s.values.apiTokenInstance.trim(),
  }));
  const instance = useInstance(credentials);
  const sending = useSending();
  const actionHandlers = {
    getSettings: instance.getSettings,
    getStateInstance: instance.getStateInstance,
    sendMessage: sending.sendMessage,
    sendFileByUrl: sending.sendFileByUrl,
  } satisfies Record<Method, (fields: Fields) => Promise<unknown>>;
  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);
  const pending = isSubmitting ? form.state.values.method : undefined;

  function submit(method: Method) {
    if (isSubmitting) return;
    response.reset();
    sending.reset();
    if (form.state.values.method !== method) {
      form.setErrorMap({ onSubmit: { fields: {} } });
      form.setFieldValue("method", method);
    }
    void form.handleSubmit();
  }
  return { form, submit, pending, result: response.result };
}
