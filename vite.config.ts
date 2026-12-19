import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works on GitHub Pages at either
// https://ranjanxsumit.github.io/ or https://ranjanxsumit.github.io/<repo>/
export default defineConfig({
  base: './',
  plugins: [react()],
})
