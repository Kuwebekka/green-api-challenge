import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite-plus";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "GREEN_API_");
  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        "/api": {
          target: env.GREEN_API_TARGET || "https://api.green-api.com",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ""),
        },
      },
    },
    resolve: {
      alias: { "@": new URL("./src/", import.meta.url).pathname },
    },
    staged: {
      "*": "vp check --fix",
    },
    fmt: {},
    lint: {
      plugins: ["typescript", "unicorn", "oxc", "react", "jsx-a11y"],
      rules: {
        "react/rules-of-hooks": "error",
        "react/exhaustive-deps": "error",
        "react/only-export-components": "warn",
        "vite-plus/prefer-vite-plus-imports": "error",
        "vite-plus/vitest-matcher-types": "error",
      },
      jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
      options: { typeAware: true, typeCheck: true },
    },
  };
});
