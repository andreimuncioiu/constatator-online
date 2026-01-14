import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr({
      svgrOptions: {
        icon: true,
      },
      include: '**/*.svg',
    }),
  ],
  server: {
    port: 3000,
    host: '0.0.0.0', // Permite accesul extern
    allowedHosts: [
      '.loca.lt', // Permite toate subdomeniile LocalTunnel
      '.ngrok-free.app', // Permite toate subdomeniile ngrok
      '.ngrok-free.dev', // Permite toate subdomeniile ngrok (nou)
      '.ngrok.io', // Permite toate subdomeniile ngrok (legacy)
      'localhost',
      '127.0.0.1',
    ],
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'icons': ['@heroicons/react'],
        },
      },
    },
  },
})

