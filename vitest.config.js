/// <reference types="vitest" />

export default {
  test: {
    include: ['src/**/*.{test,spec}.js'],
    globals: true,
    environment: 'node',
    setupFiles: ['./src/test/setup.js'],
  },
};
