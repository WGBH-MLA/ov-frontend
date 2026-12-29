/**
 * @type {import('@remix-run/dev/config').AppConfig}
 */
import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite'
import legacy from '@vitejs/plugin-legacy'

export default defineConfig({
  plugins: [
    reactRouter(),
    legacy({
      targets: ['>= 0%'],
    }),
  ],
  server: {
    port: 3000,
    host: '0.0.0.0',
    fs: {
      strict: true,
    },
    hmr: { overlay: false },
  },
})
