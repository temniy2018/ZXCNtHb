import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  esbuild: true,

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/scripts/components'),
      '@styles': path.resolve(__dirname, './src/styles'),
      '@styleComponents': path.resolve(__dirname, './src/styles/components'),
      '@assets': path.resolve(__dirname, './src/assets')
    }
  },

  // assetsInclude: ['src/assets/**/*'],

  // build: {
  //   rollupOptions: {
  //     output: {
  //       assetFileNames: 'src/assets/[name].[hash][extname]'
  //     }
  //   }
  // },

publicDir: 'public',

  css: {
    preprocessorOptions: {
      scss: {
        includePaths: [path.resolve(__dirname, 'src/styles')]
      }
    }
  }
})