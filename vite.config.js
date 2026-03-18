import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import legacy from '@vitejs/plugin-legacy'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    !isSsrBuild &&
      legacy({
        targets: ['> 0.2%', 'last 3 versions', 'Firefox ESR', 'not dead'],
        additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
        renderLegacyChunks: true,
      }),
  ].filter(Boolean),
  build: {
    target: isSsrBuild ? 'node18' : 'modules',
  },
  ssr: {
    noExternal: ['react-helmet-async'],
  },
}))
