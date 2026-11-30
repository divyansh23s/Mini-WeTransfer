import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const backend = env.API_PROXY_TARGET || 'http://localhost:3000';
  return {
    plugins: [react()],
    server: {
      host: 'localhost',
      proxy: {
        '/api': { target: backend, changeOrigin: true },
        '/health': { target: backend, changeOrigin: true }
      }
    }
  };
});
