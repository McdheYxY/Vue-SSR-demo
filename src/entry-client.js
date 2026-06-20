import { createApp } from './main'
import { createApp as createVue } from 'vue'
import ProgressBar from './components/ProgressBar.vue'

const bar = createVue(ProgressBar).mount('#ProgressBar')
// console.log(bar)
/**
 * 将应用挂载到一个 DOM 元素上
 */


const { app, router, pinia } = createApp()

// 在客户端调用任何 useStore() 函数之前，激活 pinia 的 state
pinia.state.value = window.__pinia

router.isReady().then(() => {

    // router.beforeResolve((to, from) => {
    //     const components = to.matched.map(record => record.components.default)
    //     // console.log(components) 
    //     console.log(router.currentRoute.value)

    //     return true
    // })
    app.mount('#app')
    console.log('hydrated')
})
