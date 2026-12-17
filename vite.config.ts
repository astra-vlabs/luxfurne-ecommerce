import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Served from the domain root: https://lifestyle-centre-furniture.astraminds.co.zw
  base: '/',
  plugins: [react(), tailwindcss()],
})
