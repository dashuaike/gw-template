import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const resolve = (p) => path.resolve(__dirname, '..', p)

async function prerender() {
  const template = fs.readFileSync(resolve('dist/client/index.html'), 'utf-8')

  const serverEntry = pathToFileURL(resolve('dist/server/entry-server.js')).href
  const { render, routes } = await import(serverEntry)

  for (const route of routes) {
    const { html: appHtml, helmet } = render(route)

    const headTags = [
      helmet.title.toString(),
      helmet.meta.toString(),
      helmet.link.toString(),
    ]
      .filter(Boolean)
      .join('\n    ')

    const finalHtml = template
      .replace('<!--head-tags-->', headTags)
      .replace('<!--app-html-->', appHtml)

    const filePath =
      route === '/' ? 'dist/client/index.html' : `dist/client${route}/index.html`
    const absPath = resolve(filePath)

    fs.mkdirSync(path.dirname(absPath), { recursive: true })
    fs.writeFileSync(absPath, finalHtml)

    console.log(`  Pre-rendered: ${route} -> ${filePath}`)
  }

  console.log(`\nSSG complete! ${routes.length} pages generated.`)
}

prerender().catch((err) => {
  console.error('Prerender failed:', err)
  process.exit(1)
})
