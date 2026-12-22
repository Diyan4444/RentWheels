import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://rentwheels-livid.vercel.app',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
});
