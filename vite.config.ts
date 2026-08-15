import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  // Root-absolute base. Vercel serves this app from the domain root, and
  // vercel.json rewrites unknown paths (e.g. /player) to /index.html.
  // A root-absolute base ('/') means every asset tag in that served
  // index.html resolves the same way regardless of which URL requested it.
  // base: './' looks safer but is NOT — for a 2+ segment path like
  // /player/123, a browser resolves "./assets/x.js" against the current
  // URL and gets /player/assets/x.js, which 404s. '/' avoids that entirely.
  base: '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
