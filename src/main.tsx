import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { client } from "@/api/generated/client.gen";
import { App } from "@/App.tsx";
import "@/theme.css";

const container = document.getElementById("app");
if (!container) {
  throw new Error("Не найден корневой элемент #app");
}

client.setConfig({ baseUrl: "/api" });

const queryClient = new QueryClient();
createRoot(container).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
