import { defineConfig } from 'oxfmt'

export default defineConfig({
  arrowParens: 'avoid',
  bracketSpacing: true,
  bracketSameLine: false,
  embeddedLanguageFormatting: 'auto',
  printWidth: 120,
  quoteProps: 'as-needed',
  semi: false,
  singleQuote: true,
  sortImports: {
    groups: ['builtin', 'external', ['internal', 'subpath'], 'parent', ['sibling', 'index'], 'style', 'unknown'],
    ignoreCase: true,
    newlinesBetween: true,
    order: 'asc',
    partitionByComment: false,
    partitionByNewline: false,
    sortSideEffects: false,
  },
  sortPackageJson: {
    sortScripts: true,
  },
  tabWidth: 4,
  trailingComma: 'all',
  useTabs: false,
  vueIndentScriptAndStyle: false,
})
