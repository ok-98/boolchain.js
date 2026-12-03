import { resolve } from 'path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

const name = 'boolchain';

export default defineConfig({
  plugins: [
    dts({
      include: ['lib'],
      exclude: ['**/*.test.ts', 'lib/util'],
    }),
  ],
  build: {
    lib: {
      entry: [resolve(import.meta.dirname, 'lib/boolchain.ts')],
      name,
      fileName: (format) =>
        format === 'es' ? `${name}.js` : `${name}.${format}.cjs`,
    },
    rollupOptions: {
      output: {
        exports: 'named',
        name,
      },
    },
  },
});
