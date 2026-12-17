import { defineConfig } from 'vite';
import aitDevtools from '@apps-in-toss/devtools/unplugin';

export default defineConfig({
  plugins: [aitDevtools.vite()],
  server: { port: 5174 },
  build: { outDir: 'dist' },
});
