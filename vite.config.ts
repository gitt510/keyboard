import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // 10000 + cksum("keyboard") % 20000
    port: 11564,
    strictPort: true,
  },
})
