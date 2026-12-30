// @vitest-environment happy-dom
import { act, cleanup, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, expect, test, vi } from "vite-plus/test";
import { ApiConsole } from "@/components/ApiConsole";

const loading = vi.hoisted(() => {
  let finish = () => {};
  const promise = new Promise<void>((resolve) => {
    finish = resolve;
  });
  return { promise, finish: () => finish() };
});

vi.mock("@/components/ResponsePanel", async () => {
  await loading.promise;
  return { ResponsePanel: () => <section data-testid="loaded-panel">Панель ответа</section> };
});

afterEach(cleanup);

test("при открытии страницы показывает форму и спиннер, затем загружает панель без API-запроса", async () => {
  const client = new QueryClient();
  render(
    <QueryClientProvider client={client}>
      <ApiConsole />
    </QueryClientProvider>,
  );
  expect(screen.getByLabelText("ID инстанса")).toBeTruthy();
  expect(screen.getByText("Загрузка панели ответа…")).toBeTruthy();
  expect(screen.queryByTestId("loaded-panel")).toBeNull();
  await act(async () => {
    loading.finish();
    await loading.promise;
  });
  expect(await screen.findByTestId("loaded-panel")).toBeTruthy();
  expect(screen.queryByText("Загрузка панели ответа…")).toBeNull();
  client.clear();
});
