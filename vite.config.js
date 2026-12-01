import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base is relative so the same build works on GitHub Pages sub-paths and Cloudflare Pages
export default defineConfig({ plugins: [react()], base: './' })
