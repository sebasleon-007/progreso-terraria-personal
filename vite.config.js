import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === "true" ? "/progreso-terraria-personal/" : "/",
  server: {
    watch: {
      ignored: ["**/public/images/**"],
    },
  },
});