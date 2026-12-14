import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { svelteTesting } from '@testing-library/svelte/vite'
import { resolve } from 'path'
import webpackStatsPlugin from 'rollup-plugin-webpack-stats'
import { sentryVitePlugin } from '@sentry/vite-plugin'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  return {
    base: './',
    server: {
      allowedHosts: ['.ngrok-free.app']
    },
    plugins: [
      svelte({}),
      svelteTesting(),
      webpackStatsPlugin(),
      sentryVitePlugin({
        org: 'kikos0',
        project: 'dbd-tooltips',
        authToken: process.env.SENTRY_AUTH_TOKEN,
        telemetry: false,
        bundleSizeOptimizations: {
          excludeDebugStatements: mode === 'production' ? true : false
        }
      })
    ],
    envDir: './env',
    build: {
      sourcemap: mode !== 'development' ? 'hidden' : true,
      rolldownOptions: {
        input: {
          web: resolve(import.meta.dirname, 'video_overlay.html'),
          mobile: resolve(import.meta.dirname, 'mobile.html'),
          config: resolve(import.meta.dirname, 'config.html')
        },
        output: {
          minify: {
            compress: { dropConsole: mode === 'production', dropDebugger: true }
          },
          assetFileNames: 'assets/[name].[hash][extname]',
          chunkFileNames: 'assets/[name].[hash].js',
          entryFileNames: 'assets/[name].[hash].js'
        }
      }
    },
    test: {
      include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
      environment: 'happy-dom',
      environmentOptions: {
        happyDOM: { settings: { fetch: { disableSameOriginPolicy: true } } }
      },
      alias: [
        {
          find: '@testing-library/svelte',
          replacement: '@testing-library/svelte/svelte5'
        }
      ],
      setupFiles: ['./vitest-setup.ts'],
      coverage: {
        provider: 'v8',
        include: ['src/**']
      }
    }
  }
})
