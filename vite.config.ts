import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the built site works at a username.github.io root or any sub-path.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
  },
});
