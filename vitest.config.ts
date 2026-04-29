import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/tests/**/*.test.ts'],
    resolve: {
      alias: {
        'astro:content': new URL(
          './src/tests/__mocks__/astro-content.ts',
          import.meta.url
        ).pathname,
      },
    },
  },
});
