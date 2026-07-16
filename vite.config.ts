import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/hbase-34-crash-recovery/',
  server: {
    port: 54334,
  },
})
