// vite.config.js für limlleonard.github.io (User Page)
import { defineConfig } from 'vite';

export default defineConfig({
  // WICHTIG: Für User Page ist base immer '/'
  // NICHT '/limlleonard.github.io/' !
  base: '/',
  
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: undefined
      }
    }
  },
  
  server: {
    port: 3000,
    open: true
  }
});
