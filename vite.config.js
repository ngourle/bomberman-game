import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  base: '/',
  build: {
    outDir: 'dist',  // Standard Vite output
    sourcemap: true,
  },
  server: {
    port: 3000,
    host: true,
  },
});
