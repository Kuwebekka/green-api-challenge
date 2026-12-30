import { expect, test } from "vite-plus/test";
import { requestSchemas, validateFields } from "@/validators/api-console";

const fields = {
  idInstance: " 123 ",
  apiTokenInstance: " demo-token ",
  phone: " +7 (999) 123-45-67 ",
  message: " Привет ",
  fileUrl: " https://example.com/doc.pdf ",
};

test("Zod нормализует значения перед отправкой, не изменяя исходную форму", () => {
  expect(requestSchemas.sendMessage.parse(fields)).toMatchObject({
    idInstance: "123",
    apiTokenInstance: "demo-token",
    phone: "79991234567",
    message: "Привет",
  });
  expect(requestSchemas.sendFileByUrl.parse(fields).fileUrl).toBe("https://example.com/doc.pdf");
  expect(fields.phone).toBe(" +7 (999) 123-45-67 ");
});

test("Zod отклоняет неправильные учётные данные, номера и протоколы URL", () => {
  expect(
    validateFields("getSettings", { ...fields, idInstance: "abc", apiTokenInstance: "" }),
  ).toHaveProperty("idInstance");
  expect(validateFields("sendMessage", { ...fields, phone: "123", message: "  " })).toHaveProperty(
    "message",
  );
  for (const fileUrl of ["ftp://example.com/file", "javascript:alert(1)", "invalid"]) {
    expect(validateFields("sendFileByUrl", { ...fields, fileUrl })).toHaveProperty("fileUrl");
  }
  expect(
    validateFields("getSettings", { ...fields, phone: "", message: "", fileUrl: "invalid" }),
  ).toEqual({});
});
