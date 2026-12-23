import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/', // For Cloudflare Pages
  build: {
    minify: false, // Disable minification for debugging
    cssMinify: false, // Disable CSS minification
  }
})