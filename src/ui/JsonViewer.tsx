import { useEffect, useRef } from "react";
import { createEditor, type PrismEditor } from "prism-code-editor";
import "prism-code-editor/prism/languages/json";
import "prism-code-editor/layout.css";
import "prism-code-editor/themes/github-dark.css";

export function JsonViewer({ value }: { value: string }) {
  const container = useRef<HTMLDivElement>(null);
  const editor = useRef<PrismEditor | null>(null);

  useEffect(() => {
    const instance = createEditor(container.current, {
      language: "json",
      value: "",
      readOnly: true,
      wordWrap: true,
      lineNumbers: true,
    });
    instance.textarea.setAttribute("aria-label", "JSON-ответ API");
    editor.current = instance;
    return () => {
      instance.remove();
      editor.current = null;
    };
  }, []);

  useEffect(() => {
    editor.current?.setOptions({ value });
  }, [value]);

  return (
    <div
      ref={container}
      className="max-h-[70dvh] overflow-auto [&_.prism-code-editor]:max-h-[70dvh]"
    />
  );
}
