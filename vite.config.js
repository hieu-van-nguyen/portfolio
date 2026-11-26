import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // The site is served from https://hieu-van-nguyen.github.io/portfolio/
  base: "/portfolio/",
  server: {
    port: 3000,
    open: true,
  },
  build: {
    // Keep CRA's output folder so gh-pages and the deploy workflow are unchanged.
    outDir: "build",
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.js",
    css: false,
  },
});
