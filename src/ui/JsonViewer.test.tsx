// @vitest-environment happy-dom
import { StrictMode } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vite-plus/test";
import { JsonViewer } from "@/ui/JsonViewer";

afterEach(cleanup);

test("подсвечивает JSON, запрещает редактирование и обновляет ответ", () => {
  const { container, rerender, unmount } = render(
    <StrictMode>
      <JsonViewer value={'{"ok": true}'} />
    </StrictMode>,
  );
  expect(container.querySelectorAll(".prism-code-editor")).toHaveLength(1);
  expect(
    screen.getByRole("textbox", { name: "JSON-ответ API" }).getAttribute("aria-readonly"),
  ).toBe("true");
  expect(container.querySelector(".token.boolean")?.textContent).toBe("true");
  rerender(
    <StrictMode>
      <JsonViewer value={'{"count": 42}'} />
    </StrictMode>,
  );
  expect(container.querySelector(".token.number")?.textContent).toBe("42");
  expect(container.querySelector(".token.boolean")).toBeNull();
  expect(container.querySelectorAll(".prism-code-editor")).toHaveLength(1);
  unmount();
  expect(container.querySelector(".prism-code-editor")).toBeNull();
});
