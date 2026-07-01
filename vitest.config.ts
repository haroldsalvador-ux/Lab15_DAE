import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    css: false,
    // Valores deterministas para las variables de entorno de TMDB en tests.
    env: {
      VITE_TMDB_BASE_URL: "https://api.themoviedb.org/3",
      VITE_TMDB_IMAGE_BASE_URL: "https://image.tmdb.org/t/p",
      VITE_TMDB_API_KEY: "test-key",
    },
  },
});
