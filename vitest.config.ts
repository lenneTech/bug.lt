import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Compiles the .vue components the component tests mount.
  plugins: [vue()],
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: ['./test/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/**',
        'test/**',
        'playground/**',
        'dist/**',
        '*.config.*',
        '*.d.ts',
      ],
    },
  },
  resolve: {
    alias: {
      '~': new URL('./', import.meta.url).pathname,
      '@': new URL('./', import.meta.url).pathname,
      '#app': new URL('./test/mocks/app.ts', import.meta.url).pathname,
      '#imports': new URL('./test/mocks/imports.ts', import.meta.url).pathname,
      '#ui': new URL('./test/mocks/ui', import.meta.url).pathname,
    },
  },
})
