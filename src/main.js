import { createSSRApp } from 'vue'
import App from './App.vue'
import router from './router.js'
import { createPinia } from 'pinia'

/**
 * 导出环境无关的（通用的）应用代码
 */


// 每次请求时调用
// https://cn.vuejs.org/guide/scaling-up/ssr.html#cross-request-state-pollution
export function createApp() {
  const pinia = createPinia()
  const app = createSSRApp(App)
  app.use(router)
  app.use(pinia)
  return { app, router, pinia }
}
