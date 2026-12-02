import type { Config } from 'prettier'
import type { AttributeSortOptions, SpecifierSortOptions } from './types'
import attrsSort from './attribute.sort.plugin'
import specifiersSort from './specifier.sort.plugin'

interface PrettierConfig
  extends Config, Partial<AttributeSortOptions>, Partial<SpecifierSortOptions> {}

const defaultConfig = {
  arrowParens: 'avoid',
  bracketSameLine: true,
  bracketSpacing: true,
  checkIgnorePragma: true,
  embeddedLanguageFormatting: 'auto',
  htmlWhitespaceSensitivity: 'ignore',
  jsxSingleQuote: true,
  objectWrap: 'preserve',
  plugins: [attrsSort, specifiersSort],
  printWidth: 95,
  proseWrap: 'preserve',
  quoteProps: 'as-needed',
  semi: false,
  singleAttributePerLine: false,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'none',
  vueIndentScriptAndStyle: false
} satisfies PrettierConfig

const defineConfig = (config: PrettierConfig = defaultConfig) => config

export { type PrettierConfig, attrsSort, specifiersSort, defineConfig }
export default defaultConfig
