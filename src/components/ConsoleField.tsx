import type { ComponentProps } from "react";
import { FormField } from "@/ui/FormField";
import { Input } from "@/ui/Input";
import { Textarea } from "@/ui/Textarea";
import type { Fields } from "@/types/api-console";
import type { useConsole } from "@/hooks/useConsole";

type Props = {
  form: ReturnType<typeof useConsole>["form"];
  name: keyof Fields;
  label: string;
  placeholder: string;
  type?: ComponentProps<"input">["type"];
  inputMode?: ComponentProps<"input">["inputMode"];
  multiline?: boolean;
};

export function ConsoleField({
  form,
  name,
  label,
  placeholder,
  type = "text",
  inputMode,
  multiline = false,
}: Props) {
  return (
    <form.Field name={name}>
      {(field) => {
        const error = field.state.meta.errors[0];
        const inputProps = {
          id: name,
          name,
          placeholder,
          value: field.state.value,
          onBlur: field.handleBlur,
          onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            field.handleChange(event.target.value),
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${name}-error` : undefined,
        };
        return (
          <FormField htmlFor={name} label={label} error={error}>
            {multiline ? (
              <Textarea {...inputProps} />
            ) : (
              <Input {...inputProps} type={type} inputMode={inputMode} />
            )}
          </FormField>
        );
      }}
    </form.Field>
  );
}
