import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Hoặc true
    port: 5173,
    strictPort: true,
    watch: {
      usePolling: true, // Cần thiết để Hot Reload chạy trên Docker (Windows/Mac)
    },
  },
})