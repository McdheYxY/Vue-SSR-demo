import { renderToString } from 'vue/server-renderer'
import { createApp } from './main'
import { basename } from 'node:path'
import devalue from '@nuxt/devalue'

/**
 * 使用某框架的 SSR API 渲染该应用
 */


function renderPreloadLinks(modules, manifest) {
  let links = ''
  const seen = new Set()
  modules.forEach((id) => {
    const files = manifest[id]
    if (files) {
      files.forEach((file) => {
        if (!seen.has(file)) {
          seen.add(file)
          const filename = basename(file)
          if (manifest[filename]) {
            for (const depFile of manifest[filename]) {
              links += renderPreloadLink(depFile)
              seen.add(depFile)
            }
          }
          links += renderPreloadLink(file)
        }
      })
    }
  })
  return links
}

function renderPreloadLink(file) {
  if (file.endsWith('.js')) {
    return `<link rel="modulepreload" crossorigin href="${file}">`
  } else if (file.endsWith('.css')) {
    return `<link rel="stylesheet" href="${file}">`
  } else if (file.endsWith('.woff')) {
    return ` <link rel="preload" href="${file}" as="font" type="font/woff" crossorigin>`
  } else if (file.endsWith('.woff2')) {
    return ` <link rel="preload" href="${file}" as="font" type="font/woff2" crossorigin>`
  } else if (file.endsWith('.gif')) {
    return ` <link rel="preload" href="${file}" as="image" type="image/gif">`
  } else if (file.endsWith('.jpg') || file.endsWith('.jpeg')) {
    return ` <link rel="preload" href="${file}" as="image" type="image/jpeg">`
  } else if (file.endsWith('.png')) {
    return ` <link rel="preload" href="${file}" as="image" type="image/png">`
  } else {
    // TODO
    return ''
  }
}

/**
 * 
 * @param {string} url 
 * @param {*} manifest 
 * @param {string} template 
 * @returns 
 */
export async function render(url, manifest, template, cookie) {
  return new Promise(async (resolve, reject) => {
    let code = 200
    try {
      const { app, router, pinia } = createApp()
      await router.push(url)
      await router.isReady()

      if (router.currentRoute.value.matched[0].path === '/:pathMatch(.*)') {
        code = 404
      }

      // 注入cookie用于SSR的fetch功能
      // app.provide('cookie', cookie) 差不多，ctx也是通过注入获取的
      const ctx = {
        cookie
      }
      const appHTML = await renderToString(app, ctx)
      const preloadLinks = renderPreloadLinks(ctx.modules, manifest)

      // 渲染页面后，rootState 被建立，
      // 可以直接在 `pinia.state.value`上读取。
      const html = template
        .replace(`<!--preload-links-->`, preloadLinks)
        .replace(`<!--app-html-->`, appHTML ?? '')
        .replace(`//app-store//`, `window.__pinia = ${devalue(pinia.state.value)}`)
      resolve({ code, html })
    } catch (error) {
      reject(error)
    }
  })
}

