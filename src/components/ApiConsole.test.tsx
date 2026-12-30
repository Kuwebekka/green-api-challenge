// @vitest-environment happy-dom
import { afterEach, expect, test, vi } from "vite-plus/test";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { client as apiClient } from "@/api/generated/client.gen";
import { ApiConsole } from "@/components/ApiConsole";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
function setup() {
  apiClient.setConfig({ baseUrl: "/api" });
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  const client = new QueryClient();
  render(
    <QueryClientProvider client={client}>
      <ApiConsole />
    </QueryClientProvider>,
  );
  for (const [name, value] of [
    ["ID инстанса", "123"],
    ["Токен доступа", "demo-token"],
    ["Телефон получателя", "+7 (999) 123-45-67"],
    ["Сообщение", " Привет "],
    ["URL файла", "https://example.com/doc.pdf"],
  ]) {
    fireEvent.change(screen.getByLabelText(name!), { target: { value } });
  }
  return client;
}

test("четыре действия используют SDK, нормализуют ввод и отображают ответы", async () => {
  const requests: Request[] = [];
  vi.stubGlobal("fetch", async (input: Request) => {
    requests.push(input);
    return Response.json({ path: "/demo-token", webhookUrlToken: "private" });
  });
  const client = setup();
  expect(requests).toHaveLength(0);
  for (const method of ["getSettings", "getStateInstance", "sendMessage", "sendFileByUrl"]) {
    fireEvent.click(screen.getByRole("button", { name: new RegExp(method + "$") }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("demo-token"));
  }
  expect(requests.map((r) => [r.method, new URL(r.url).pathname])).toEqual([
    ["GET", "/api/waInstance123/getSettings/demo-token"],
    ["GET", "/api/waInstance123/getStateInstance/demo-token"],
    ["POST", "/api/waInstance123/sendMessage/demo-token"],
    ["POST", "/api/waInstance123/sendFileByUrl/demo-token"],
  ]);
  expect(await requests[2]?.json()).toEqual({ chatId: "79991234567@c.us", message: "Привет" });
  expect(await requests[3]?.json()).toEqual({
    chatId: "79991234567@c.us",
    urlFile: "https://example.com/doc.pdf",
    fileName: "doc.pdf",
  });
  client.clear();
});

test("валидация блокирует отправку, но не чтение настроек", async () => {
  const fetch = vi.fn(async () => Response.json({ ok: true }));
  vi.stubGlobal("fetch", fetch);
  const client = setup();
  fireEvent.change(screen.getByLabelText("Сообщение"), { target: { value: "" } });
  fireEvent.click(screen.getByRole("button", { name: /sendMessage$/ }));
  await screen.findByText("Введите текст сообщения.");
  expect(fetch).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: /getSettings$/ }));
  await waitFor(() => expect(screen.getByRole("status").textContent).toContain("true"));
  expect(fetch).toHaveBeenCalledTimes(1);
  client.clear();
});

test("HTTP 503 не вызывает повторную отправку и показывает ошибку", async () => {
  const fetch = vi.fn(async () =>
    Response.json({ path: "/demo-token", message: "Ошибка" }, { status: 503 }),
  );
  vi.stubGlobal("fetch", fetch);
  const client = setup();
  fireEvent.click(screen.getByRole("button", { name: /sendMessage$/ }));
  await screen.findByText("Ошибка", { selector: "span" });
  expect(screen.getByRole("status").textContent).toContain("demo-token");
  expect(fetch).toHaveBeenCalledTimes(1);
  client.clear();
});

test("GET использует новые учётные данные после смены инстанса", async () => {
  const requests: Request[] = [];
  vi.stubGlobal("fetch", async (input: Request) => {
    requests.push(input);
    return Response.json({ attempt: requests.length });
  });
  const client = setup();
  fireEvent.click(screen.getByRole("button", { name: /getSettings$/ }));
  await waitFor(() => expect(screen.getByRole("status").textContent).toContain('"attempt": 1'));
  fireEvent.change(screen.getByLabelText("ID инстанса"), { target: { value: " 456 " } });
  fireEvent.change(screen.getByLabelText("Токен доступа"), { target: { value: " next-token " } });
  fireEvent.click(screen.getByRole("button", { name: /getSettings$/ }));
  await waitFor(() => expect(screen.getByRole("status").textContent).toContain('"attempt": 2'));
  expect(new URL(requests[1]!.url).pathname).toBe("/api/waInstance456/getSettings/next-token");
  client.clear();
});

test("отправка блокирует кнопки до завершения и использует нормализованный снимок формы", async () => {
  let finish: (response: Response) => void = () => {
    throw new Error("Запрос ещё не начат");
  };
  const requests: Request[] = [];
  vi.stubGlobal("fetch", (input: Request) => {
    requests.push(input);
    return new Promise<Response>((resolve) => {
      finish = resolve;
    });
  });
  const client = setup();
  fireEvent.change(screen.getByLabelText("ID инстанса"), { target: { value: " 456 " } });
  fireEvent.change(screen.getByLabelText("Токен доступа"), { target: { value: " next-token " } });
  fireEvent.click(screen.getByRole("button", { name: /sendMessage$/ }));
  await waitFor(() => expect(requests).toHaveLength(1));
  for (const button of screen.getAllByRole("button"))
    expect(button.hasAttribute("disabled")).toBe(true);
  expect(new URL(requests[0]!.url).pathname).toBe("/api/waInstance456/sendMessage/next-token");
  expect(await requests[0]!.json()).toEqual({ chatId: "79991234567@c.us", message: "Привет" });
  finish(Response.json({ idMessage: "test-message" }));
  await waitFor(() => expect(screen.getByRole("status").textContent).toContain("test-message"));
  expect(screen.getByRole("button", { name: /sendMessage$/ }).hasAttribute("disabled")).toBe(false);
  client.clear();
});
