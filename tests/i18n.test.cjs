const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')
// Compile source in memory so these checks exercise the actual dictionaries and page.
for (const ext of ['.ts', '.tsx']) {
 require.extensions[ext] = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
   compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 },
  })
  module._compile(outputText, filename)
 }
}
const { translations, translate, initialLanguage } = require('../src/i18n.ts')
const { cakes, categories } = require('../src/content.ts')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const App = require('../src/App.tsx').default
for (const lang of ['mk', 'en', 'sq']) {
 test(`${lang}: catalog and static copy have complete translations`, () => {
  for (const key of Object.keys(translations.mk)) {
   assert.ok(translations[lang][key]?.trim(), `Missing ${lang}: ${key}`)
  }
  for (const key of [...categories, ...cakes.flatMap(c => [c.name, c.category, c.note, c.description, c.alt])]) {
   assert.ok(Object.hasOwn(translations[lang], key), `Missing catalog copy: ${key}`)
  }
 })
 test(`${lang}: page renders translated navigation, loader, and all cakes`, () => {
  global.localStorage = { getItem: () => lang }
  const html = renderToStaticMarkup(React.createElement(App))
  assert.ok(html.includes(translate(lang, 'Подготвуваме нешто слатко за вас…')))
  assert.ok(html.includes(translate(lang, 'Нашите торти')))
  assert.ok(html.includes('src="/images/cake-making-animated.svg"'))
  assert.ok(!html.includes('<video'), 'The loader must not depend on mobile video transparency')
  assert.doesNotMatch(html, /[✳↗↑●☰\u{1F1E6}-\u{1F1FF}]/u, 'Icons must not depend on Unicode or emoji rendering')
  for (const flag of ['mk', 'gb', 'al']) assert.ok(html.includes(`/flags/${flag}.svg`))
  assert.equal((html.match(/class="cake-card reveal"/g) || []).length, 3)
  assert.ok(html.includes('aria-controls="mobile-navigation" aria-haspopup="dialog"'))
  const menu = html.slice(html.indexOf('<dialog id="mobile-navigation"'))
  assert.ok(menu.includes('class="mobile-menu-close"'))
  for (const target of ['#cakes', '#occasions', '#about', '#contact']) assert.ok(menu.includes(`href="${target}"`))
  assert.ok(menu.includes(`lang="${lang}" aria-pressed="true"`))
  const header = html.slice(html.indexOf('<header>'), html.indexOf('</header>'))
  assert.ok(header.includes('class="hamburger-icon"'))
  assert.ok(!header.includes('<select'))
  assert.ok(!header.includes('language-picker'))
  if (lang !== 'mk') {
   const withoutOptions = html.replace(/<option[^>]*>.*?<\/option>/g, '').replace(/<button lang="[^"]*"[^>]*>.*?<\/button>/g, '')
   assert.doesNotMatch(withoutOptions, /[\u0400-\u04ff]/, 'Untranslated Cyrillic content')
  }
 })
}
test('stored language is validated and unavailable storage falls back to Macedonian', () => {
 global.localStorage = { getItem: () => 'sq' }
 assert.equal(initialLanguage(), 'sq')
 global.localStorage = { getItem: () => 'invalid' }
 assert.equal(initialLanguage(), 'mk')
 global.localStorage = { getItem: () => { throw new Error('Storage denied') } }
 assert.equal(initialLanguage(), 'mk')
 delete global.localStorage
})

test('loading artwork animates both hands without a background layer', () => {
 const svg = fs.readFileSync(require('node:path').join(__dirname, '../public/images/cake-making-animated.svg'), 'utf8')
 assert.equal((svg.match(/<animateTransform/g) || []).length, 2)
 assert.doesNotMatch(svg, /<rect\b/)
 assert.ok(svg.includes('repeatCount="indefinite"'))
})
