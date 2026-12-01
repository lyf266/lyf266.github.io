import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/neo-v2/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: '../neo-v2',
    emptyOutDir: true,
  },
});
