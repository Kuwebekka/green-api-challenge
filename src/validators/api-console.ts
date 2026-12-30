import { z } from "zod";

export const fieldsSchema = z.object({
  idInstance: z.string().trim().regex(/^\d+$/, "Введите числовой ID инстанса."),
  apiTokenInstance: z
    .string()
    .trim()
    .regex(/^[\w-]+$/, "Проверьте токен инстанса."),
  phone: z.string(),
  message: z.string(),
  fileUrl: z.string(),
});

const phoneSchema = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s()-]/g, "").replace(/^\+/, ""))
  .pipe(
    z.string().regex(/^[1-9]\d{6,14}$/, "Введите номер с кодом страны, например +7 999 123-45-67."),
  );

const messageSchema = fieldsSchema.extend({
  phone: phoneSchema,
  message: z.string().trim().min(1, "Введите текст сообщения."),
});
const fileSchema = fieldsSchema.extend({
  phone: phoneSchema,
  fileUrl: z
    .string()
    .trim()
    .pipe(z.url({ protocol: /^https?$/, error: "Укажите ссылку на файл с http:// или https://." })),
});

export const requestSchemas = {
  getSettings: fieldsSchema,
  getStateInstance: fieldsSchema,
  sendMessage: messageSchema,
  sendFileByUrl: fileSchema,
};

// TanStack Form validates values but does not apply schema transformations.
export function validateFields(
  method: keyof typeof requestSchemas,
  fields: z.input<typeof fieldsSchema>,
) {
  const result = requestSchemas[method].safeParse(fields);
  const errors: Partial<Record<keyof z.input<typeof fieldsSchema>, string>> = {};
  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && Object.hasOwn(fieldsSchema.shape, field)) {
        const name = field as keyof typeof fieldsSchema.shape;
        errors[name] ??= issue.message;
      }
    }
  }
  return errors;
}
