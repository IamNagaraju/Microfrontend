import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

export default defineConfig({
  plugins: [
    react(),

    federation({
      name: 'productApp',

      filename: 'remoteEntry.js',

      exposes: {
        './Product': './src/Product.tsx',
      },

      shared: [
        'react',
        'react-dom',
        'react-router-dom',
      ],

      dts: false,
    }),
  ],

  server: {
    port: 5174,
  },

  build: {
    target: 'chrome89',
  },
})