import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base keeps the production build portable: it works at a domain root,
// on GitHub Pages project sites, or inside any static host sub-folder.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    target: 'es2022',
    cssCodeSplit: true,
  },
});
