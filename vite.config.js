import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Deployed to GitHub Pages at https://jaceklab.github.io/resume
export default defineConfig({
  base: '/resume/',
  plugins: [react()],
  build: {
    outDir: 'build',
  },
});
