import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

export default defineConfig({
  plugins: [
    react(),

    federation({
      name: 'hostApp',

      remotes: {
        productApp: {
          type: 'module',
          name: 'productApp',
          entry: 'http://localhost:5174/remoteEntry.js',
          entryGlobalName: 'productApp',
          shareScope: 'default',
        },

        cartApp: {
          type: 'module',
          name: 'cartApp',
          entry: 'http://localhost:5175/remoteEntry.js',
          entryGlobalName: 'cartApp',
          shareScope: 'default',
        },
      },

      shared: ['react', 'react-dom', 'react-router-dom'],

      dts: false,
    }),
  ],

  server: {
    port: 5173,
  },

  build: {
    target: 'chrome89',
  },
})