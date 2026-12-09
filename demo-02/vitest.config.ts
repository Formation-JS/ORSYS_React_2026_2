import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vitest/config'

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    (mode !== 'no-compiler') && babel({ presets: [reactCompilerPreset()] })
  ].filter(Boolean),
  test: {
    environment: 'happy-dom',
    setupFiles: ['./src/setupTest.ts'],
    globals: true,
    environmentOptions: {
      happyDOM: {
        url: "http://localhost:3000",
        settings: {
          fetch: { disableSameOriginPolicy: true }
        }
      }
    }
  },
}));