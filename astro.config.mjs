import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://cheloriveros.com',
  integrations: [
    tailwind(),
  ],
});
