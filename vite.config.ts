import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from https://<user>.github.io/duet/, so assets need the /duet/ base.
export default defineConfig({
  base: '/duet/',
  plugins: [react()],
})
