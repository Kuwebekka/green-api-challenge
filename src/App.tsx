import { Header } from "@/components/Header";
import { ApiConsole } from "@/components/ApiConsole";

export function App() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-10">
      <Header />
      <ApiConsole />
    </main>
  );
}
