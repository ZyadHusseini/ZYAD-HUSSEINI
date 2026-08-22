import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  build: {
    // Multi-page build. The desktop is a separate entry rather than a route in
    // the main app: it needs the whole viewport, and keeping it out of the SPA
    // means the landing page bundle does not carry a windowing system nobody
    // asked for. Vercel serves /desktop/ from desktop/index.html directly, so
    // no rewrite rule is needed.
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        desktop: resolve(__dirname, "desktop/index.html"),
        fr: resolve(__dirname, "fr/index.html"),
        ar: resolve(__dirname, "ar/index.html"),
      },
    },
  },
  server: {
    port: 3040,
    strictPort: true,
  },
});
