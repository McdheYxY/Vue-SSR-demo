import { getCurrentInstance, onUnmounted } from 'vue'

export function onAsyncFetchData(callback) {
    const instance = getCurrentInstance()
    // console.log(1)
    instance.bbb = {}
    // console.log(instance)
    if (!instance) {
        console.warn('onAsyncFetchData 只能在 script setup 或 setup() 中同步调用')
        return
    }

    if (!instance.asyncFetchDataEvents) {
        instance.asyncFetchDataEvents = []
    }

    instance.asyncFetchDataEvents.push(callback)

    onUnmounted(() => {
        const index = instance.asyncFetchDataEvents.indexOf(callback)
        if (index > -1) {
            instance.asyncFetchDataEvents.splice(index, 1)
        }
    })
}