import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Izane hano

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Tuyishyire hano
  ],
})