import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icm-logo.png'],
      manifest: {
        name: 'ChemPTC - Chemistry Conference Booth',
        short_name: 'ChemPTC',
        description: 'Offline-first chemistry parent-student-teacher conference booth workspace',
        theme_color: '#0F766E',
        background_color: '#F6F8F9',
        display: 'standalone',
        icons: [
          {
            src: '/icm-logo.png',
            sizes: 'any',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
    }),
  ],
});
