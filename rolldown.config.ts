import { defineConfig } from "rolldown";
export default defineConfig({
  input: "src/cli.ts",
  platform: "node",
  external: [/^node:/, "commander"],
  output: {
    file: "dist/cli.js",
    format: "esm",
  },
});
