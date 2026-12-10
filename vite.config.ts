import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1600,
    // the Sketchbook is the homepage; the React site stays at /classic.html
    rolldownOptions: {
      input: { main: 'index.html', classic: 'classic.html' },
    },
  },
})
