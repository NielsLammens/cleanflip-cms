import { defineConfig } from 'vite';
import { readdirSync } from 'node:fs';
import { resolve, basename } from 'node:path';

const pages = Object.fromEntries(
  readdirSync(process.cwd())
    .filter(file => file.endsWith('.html'))
    .map(file => [basename(file, '.html'), resolve(process.cwd(), file)])
);

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: { input: pages }
  }
});
