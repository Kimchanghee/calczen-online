import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://calczen.online',
  output: 'static',
  // Preserve both legacy /blog/.../ URLs and current slashless calculator URLs.
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  vite: {
    server: { host: '127.0.0.1' },
    ssr: { noExternal: ['lucide-react'] },
  },
});
