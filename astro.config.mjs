import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://purevitalbody.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory'
  }
});
