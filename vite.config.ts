import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config for the PTB digital twin demo app.
export default defineConfig({
  plugins: [react()],
  server: { port: 5180, host: true },
})
