import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Troca cada <!-- @secao nome --> do index.html por src/sections/nome.html
function secoes() {
  return {
    name: 'secoes',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        return html.replace(/<!--\s*@secao\s+([\w-]+)\s*-->/g, (_, nome) => {
          const arquivo = resolve(process.cwd(), 'src/sections', `${nome}.html`)
          ctx?.server?.watcher?.add(arquivo)
          return readFileSync(arquivo, 'utf8')
        })
      },
    },
    handleHotUpdate({ file, server }) {
      if (file.includes('/src/sections/') && file.endsWith('.html')) {
        server.ws.send({ type: 'full-reload' })
        return []
      }
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [secoes()],
  server: { port: 5193 },
  preview: { port: 5193 },
})
