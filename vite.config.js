import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      // The server build used for pre-rendering keeps React external, so it takes no vendor chunks.
      output: isSsrBuild ? {} : {
        // Vendor code split into its own chunks so they cache independently from app code and
        // from each other — a deploy that only changes page/component code doesn't invalidate
        // the vendor cache for a returning visitor (2026-08 perf audit: the single bundled
        // entry chunk was 504KB/154KB gzip, loaded on every page).
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['framer-motion', 'lucide-react'],
        },
      },
    },
  },
}))
