// frontend/client/vite.config.js

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // Proxy setup starts here
  server: {
    proxy: {
      // '/api' වලින් පටන් ගන්න request
      '/api': {
        // අපේ backend server එකේ URL එක
        target: 'http://localhost:5000',
        // CORS errors වළක්වන්න
        changeOrigin: true,
      },
    },
  },
  // Proxy setup ends here
});