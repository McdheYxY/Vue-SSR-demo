import fs from 'node:fs'
import express from 'express'

/**
 * main application server
 */


// Constants
const isProduction = process.env.NODE_ENV === 'production'
const port = process.env.PORT || 5173
const base = process.env.BASE || ''

// Cached production assets
const templateHtml = isProduction
  ? fs.readFileSync('./dist/client/index.html', 'utf-8')
  : ''

// Create http server
const app = express()

// Add Vite or respective production middlewares
/** @type {import('vite').ViteDevServer | undefined} */
let vite
if (!isProduction) {
  const { createServer } = await import('vite')
  vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    base,
  })
  app.use(vite.middlewares)
} else {
  const compression = (await import('compression')).default
  const sirv = (await import('sirv')).default
  app.use(compression())
  // app.use(base, sirv('./dist/client', { extensions: [] }))
  app.use(
    base,
    (await import('serve-static')).default('./dist/client', {
      index: false,
    }),
  )
}

// Serve HTML
app.use('*all', async (req, res) => {
  try {
    const url = req.originalUrl.replace(base, '')

    let template
    let render
    let manifest
    if (!isProduction) {
      // Always read fresh template in development
      template = fs.readFileSync('./index.html', 'utf-8')
      template = await vite.transformIndexHtml(url, template)
      render = (await vite.ssrLoadModule('/src/entry-server.js')).render
      manifest = {}
    } else {
      template = templateHtml
      render = (await import('./dist/server/entry-server.js')).render
      manifest = JSON.parse(
        fs.readFileSync(
          './dist/client/.vite/ssr-manifest.json',
          'utf-8',
        )
      )
    }

    try {
      const { code, html } = await render(url, manifest, template, req.headers.cookie)
      res.status(code).set({ 'Content-Type': 'text/html' }).send(html)
      return
    } catch (error) {
      console.log(error)
      res.status(500).set({ 'Content-Type': 'text/html' }).send({ code: 500, message: "Internal Server Error" })
    }

  } catch (e) {
    vite?.ssrFixStacktrace(e)
    console.log(e.stack)
    res.status(500).end()
  }
})

// Start http server
app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`)
})
