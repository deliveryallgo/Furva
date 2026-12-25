import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@furva/constants': resolve(__dirname, 'libs/constants/src/index.ts'),
      '@furva/types': resolve(__dirname, 'libs/types/src/index.ts'),
      '@furva/env': resolve(__dirname, 'libs/env/src/index.ts'),
      '@furva/utils': resolve(__dirname, 'libs/utils/src/index.ts'),
      '@furva/validation': resolve(__dirname, 'libs/validation/src/index.ts'),
      '@furva/database': resolve(__dirname, 'libs/database/src/index.ts'),
    },
  },
  test: {
    include: ['tests/**/*.spec.ts'],
  },
});
