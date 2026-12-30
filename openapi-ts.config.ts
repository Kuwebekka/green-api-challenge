import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: "./openapi/telegram.json",
  output: "./node_modules/.cache/green-api-sdk",
  plugins: [
    "@hey-api/typescript",
    "@hey-api/sdk",
    "@hey-api/client-fetch",
    "@tanstack/react-query",
  ],
});
