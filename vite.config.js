import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Inlines the built CSS into index.html as a <style> tag.
 *
 * The page then no longer depends on a separate stylesheet request, which
 * keeps it styled even if the host serves /assets/*.css wrongly (missing file,
 * wrong content type, stale container). The cost is about 7 kB gzipped extra
 * in the HTML document.
 */
function inlineCss() {
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle
        if (!bundle) return html

        let out = html
        for (const [fileName, chunk] of Object.entries(bundle)) {
          if (!fileName.endsWith('.css') || chunk.type !== 'asset') continue
          const link = new RegExp(`<link[^>]*href="[^"]*${fileName.split('/').pop()}"[^>]*>`)
          if (!link.test(out)) continue
          const css = String(chunk.source).replace(/<\/style/gi, '<\\/style')
          out = out.replace(link, () => `<style>${css}</style>`)
          delete bundle[fileName]
        }
        return out
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), inlineCss()],
  build: {
    // One CSS file (including the lazy-loaded modal's styles) so it can all be inlined.
    cssCodeSplit: false,
  },
})
