import { ref, watchEffect, toValue, onServerPrefetch, onMounted, computed } from 'vue'
import { useFetchStore } from '../stores/fetch'
import { storeToRefs } from 'pinia'
import { onBeforeRouteUpdate, onBeforeRouteLeave } from 'vue-router'
import { onAsyncFetchData } from '../events/onAsyncFetchData'
import { useSSRContext } from 'vue'

/**
 * 
 * @param {string} url 
 * @param {RequestInit} init 
 * @param {boolean} delay 是否延时到客户端调用
 * @returns 
 */
export default function useFetch(url, init = {}, delay) {
    const urlValue = toValue(url)
    const store = useFetchStore()

    // // 这个自定义事件由路由钩子触发或者nodejs
    // onAsyncFetchData(() => {
    //     return store.fetchData(url, init)
    // })

    // https://cn.vuejs.org/api/composition-api-lifecycle.html#onserverprefetch
    onServerPrefetch(async () => {
        const ctx = useSSRContext()
        if (ctx.cookie) {
            init.headers = {
                'Cookie': ctx.cookie
            }
        }
        await store.fetchData(urlValue, init)
    })

    // 用于代替侦听器监听路由状态变化的功能之一：
    // 在当前路由改变，但是该组件被复用时调用
    // onBeforeRouteUpdate((to, from) => {
    //     init.credentials = 'include'
    //     store.fetchData(toValue(url), init)
    // })

    // 接收响应式状态url
    watchEffect(() => {
        init.credentials = 'include'
        store.fetchData(toValue(url), init)
    })

    const data = computed(() => {
        if (store.data[urlValue]) {
            return store.data[urlValue].data
        }
    })
    const error = computed(() => {
        if (store.data[urlValue]) {
            return store.data[urlValue].error
        }
    })
    const code = computed(() => {
        if (store.data[urlValue]) {
            return store.data[urlValue].code
        }
    })
    return { code, data, error }
}
