import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' so the built site works at any path (dxu5.github.io root or a subfolder)
export default defineConfig({
  plugins: [react()],
  base: './',
})
