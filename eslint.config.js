import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import ts from '@typescript-eslint/eslint-plugin'
import parser from '@typescript-eslint/parser'
import svelte from 'eslint-plugin-svelte'
import unusedImports from 'eslint-plugin-unused-imports'
import globals from 'globals'

export default defineConfig({
  files: ['src/**/*.{ts,svelte}'],
  extends: [
    js.configs.recommended,
    ts.configs['flat/recommended'],
    svelte.configs.recommended,
    svelte.configs.prettier
  ],
  languageOptions: {
    globals: globals.browser,
    parserOptions: {
      parser,
      project: 'tsconfig.json',
      extraFileExtensions: ['.svelte']
    }
  },
  plugins: { 'unused-imports': unusedImports },
  rules: {
    'unused-imports/no-unused-imports': 'error',
    '@typescript-eslint/no-unused-vars': 'off'
  }
})
