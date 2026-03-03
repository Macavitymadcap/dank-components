import { playwrightLauncher } from '@web/test-runner-playwright';
import { esbuildPlugin } from '@web/dev-server-esbuild';

export default {
  files: [
    'src/atoms/**/*.test.ts',
    'src/molecules/**/*.test.ts',
    'src/organisms/**/*.test.ts'
  ],
  nodeResolve: true,
  browsers: [
    playwrightLauncher({ product: 'chromium' }),
  ],
  plugins: [
    esbuildPlugin({
      ts: true,
      target: 'auto',
      tsconfig: './tsconfig.json',
      loaders: {
        '.ts': 'ts',
      },
    }),
  ],
  coverage: true,
  coverageConfig: {
    threshold: {
      statements: 80,
      branches: 75,
      functions: 80,
      lines: 80,
    },
    include: ['src/**/*.ts'],
    exclude: ['src/**/*.test.ts', 'src/**/*.stories.ts'],
  },
  testFramework: {
    config: {
      timeout: 3000,
    },
  },
};