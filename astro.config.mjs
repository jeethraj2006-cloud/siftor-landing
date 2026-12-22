import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://siftor.icronic.dev',
  output: 'static',
  build: {
    format: 'directory',
  },
});
