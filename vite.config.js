// vite.config.js
import { defineConfig } from "vite";

export default defineConfig({
  // Ändere 'portfolio' zu deinem Repo-Namen!
  base: "/portfolio-vite/",

  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    minify: "terser",
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },

  server: {
    port: 3000,
    open: true,
  },
});
