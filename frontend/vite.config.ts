import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/chat': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        bypass: (req) => {
          // If browser navigation request requesting HTML document, bypass proxy and serve SPA index.html
          if (req.headers.accept?.includes('text/html')) {
            return '/index.html'
          }
        }
      },
    },
  },
})