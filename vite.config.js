import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { legalHub, legalPages } from './src/data/legalPages.js'

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Writes dist/<slug>/index.html for each legal page, so the URLs work on any
// static host without rewrite rules and each has its own title and description.
function legalHtmlPages() {
  return {
    name: 'legal-html-pages',
    apply: 'build',
    writeBundle({ dir }) {
      const html = readFileSync(join(dir, 'index.html'), 'utf8')
      for (const { slug, title, summary } of [legalHub, ...legalPages]) {
        const head = `<title>${escapeHtml(title)} | The NonG</title>\n    <meta name="description" content="${escapeHtml(summary)}" />`
        mkdirSync(join(dir, slug), { recursive: true })
        writeFileSync(join(dir, slug, 'index.html'), html.replace(/<title>.*<\/title>/, () => head))
      }
    },
  }
}

export default defineConfig({ plugins: [react(), legalHtmlPages()] })
