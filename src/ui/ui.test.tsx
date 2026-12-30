import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vite-plus/test";
import { Button } from "@/ui/Button";
import { Input } from "@/ui/Input";
import { Textarea } from "@/ui/Textarea";

test("кнопка использует варианты CVA и позволяет переопределять Tailwind-классы", () => {
  const html = renderToStaticMarkup(
    <Button variant="secondary" className="px-6 bg-red-700" disabled>
      Отправить
    </Button>,
  );
  expect(html).toContain('type="button"');
  expect(html).toContain("disabled");
  expect(html).toContain("px-6");
  expect(html).toContain("bg-red-700");
  expect(html).not.toContain("px-3");
  expect(html).not.toContain("bg-emerald-50");
  expect(renderToStaticMarkup(<Button>Отправить</Button>)).toContain("bg-emerald-700");
});

test("поля позволяют переопределять стили и сохраняют HTML-атрибуты", () => {
  for (const element of [
    <Input aria-label="Поле" className="px-6" disabled />,
    <Textarea aria-label="Поле" className="px-6" disabled />,
  ]) {
    const html = renderToStaticMarkup(element);
    expect(html).toContain("px-6");
    expect(html).not.toContain("px-3");
    expect(html).toContain('aria-label="Поле"');
    expect(html).toContain("disabled");
  }
});
