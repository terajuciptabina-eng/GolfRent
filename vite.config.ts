import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { cpSync, copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-github-pages-root-assets',
      closeBundle() {
        const root = process.cwd();
        const dist = resolve(root, 'dist');
        const icons = resolve(root, 'app-icons');

        // GitHub Pages publishes dist only. Copy app icons and PWA metadata
        // into that published directory so iOS Safari can fetch them.
        if (existsSync(icons)) {
          cpSync(icons, resolve(dist, 'app-icons'), { recursive: true });
        }
        for (const file of ['manifest.webmanifest', 'CNAME']) {
          const source = resolve(root, file);
          if (existsSync(source)) copyFileSync(source, resolve(dist, file));
        }
      },
    },
  ],
  base: './',
});
