import { Button } from "@/ui/Button";
import type { Method } from "@/types/api-console";

const consoleActions = {
  getSettings: { httpMethod: "GET", variant: "secondary", fullWidth: false },
  getStateInstance: { httpMethod: "GET", variant: "secondary", fullWidth: false },
  sendMessage: { httpMethod: "POST", variant: "primary", fullWidth: true },
  sendFileByUrl: { httpMethod: "POST", variant: "primary", fullWidth: true },
} as const satisfies Record<
  Method,
  {
    httpMethod: "GET" | "POST";
    variant: "primary" | "secondary";
    fullWidth: boolean;
  }
>;

type Props = { method: Method; disabled: boolean; onClick: () => void };

export function ConsoleAction({ method, disabled, onClick }: Props) {
  const { httpMethod, variant, fullWidth } = consoleActions[method];
  return (
    <Button
      variant={variant}
      className={fullWidth ? "w-full" : ""}
      disabled={disabled}
      onClick={onClick}
    >
      <span className="text-[11px] opacity-80">{httpMethod}</span>
      {method}
    </Button>
  );
}
