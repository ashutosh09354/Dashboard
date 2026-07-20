import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { compression } from 'vite-plugin-compression2'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Pre-compress build output so hosts that support serving
    // .gz/.br directly (Vercel, Netlify, nginx, most CDNs) skip
    // on-the-fly compression and send the smaller file straight away.
    // Brotli typically beats gzip by another 15-20% on JS/CSS.
    compression({ algorithms: ['gzip'] }),
    compression({ algorithms: ['brotliCompress'], exclude: [/\.(gz)$/] }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    open: false,
  },
  build: {
    // Modern business dashboard, not a public marketing site — no need
    // to transpile/polyfill for legacy browsers. Skips down-leveling
    // padding that Vite's default (broader-compat) target would add.
    target: 'esnext',
    // Route-level lazy imports (see routes/AppRoutes.jsx) already split
    // each page into its own chunk. This further separates the big,
    // rarely-changing vendor libraries so browsers can cache them
    // independently of app code and of each other.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          // Recharts' own transitive deps — bucket them with the chart
          // code that actually uses them, not the generic vendor chunk.
          const chartDeps = [
            'recharts',
            '/d3-',
            'react-smooth',
            'recharts-scale',
            'react-resize-detector',
            'reduce-css-calc',
            'fast-equals',
            '/lodash/',
            'classnames',
            '@reduxjs',
            'react-redux',
            '/redux/',
            'immer',
            'reselect',
            'decimal.js-light',
            'eventemitter3',
            'victory-vendor',
            'tiny-invariant',
            'use-sync-external-store',
            'es-toolkit',
          ]
          if (chartDeps.some((dep) => id.includes(dep))) return 'vendor-charts'
          if (id.includes('framer-motion')) return 'vendor-motion'
          if (id.includes('react-hook-form') || id.includes('@hookform') || id.includes('/zod/')) return 'vendor-forms'
          if (id.includes('react-router') || id.includes('/react/') || id.includes('/react-dom/')) return 'vendor-react'
          return 'vendor'
        },
      },
    },
  },
})
