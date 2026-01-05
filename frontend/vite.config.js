import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    // Proxy setup for API calls to Spring Boot
    proxy: {
      '/api': {
        target: 'http://localhost:8080', // Spring Boot default port
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
