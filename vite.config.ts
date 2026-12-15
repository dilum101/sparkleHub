import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Allow VS Code port-forwarding (Dev Tunnels) URLs to reach the local server.
  server: { allowedHosts: ['.devtunnels.ms'] },
  preview: { allowedHosts: ['.devtunnels.ms'] },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor:   ['react', 'react-dom'],
          emailjs:  ['@emailjs/browser'],
          icons:    ['lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
    target: 'es2015',
  },
})
