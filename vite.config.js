import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

const root = process.cwd();

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        about: resolve(root, 'about.html'),
        contact: resolve(root, 'contact.html'),
        privacy: resolve(root, 'privacy.html'),
        terms: resolve(root, 'terms.html'),
        guides: resolve(root, 'guides.html'),
        currencyRatesGuide: resolve(root, 'guides/currency-rates.html'),
        cryptoGuide: resolve(root, 'guides/crypto-24h-change.html'),
        metalsGuide: resolve(root, 'guides/gold-silver-spot.html')
      }
    }
  }
});
