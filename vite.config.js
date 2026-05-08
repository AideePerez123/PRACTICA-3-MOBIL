import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Todo App V2',
        short_name: 'TodoApp',
        description: 'Aplicación de tareas por estudiante',
        theme_color: '#0071e3',
        background_color: '#f5f5f7',
        display: 'standalone',
        start_url: '/'
      }
    })
  ],
})