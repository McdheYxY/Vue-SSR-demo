import { defineStore } from 'pinia'

export const useFetchStore = defineStore('fetchStore', {
    state: () => ({
        data: {},
    }),
    actions: {
        fetchData(url, init) {
            let code = null
            return this.data[url]
                ? Promise.resolve()
                : fetch(url, init)
                    .then(res => {
                        code = res.status
                        return res.json()
                    })
                    .then(json => {
                        this.data[url] = {
                            // data: json,
                            // code: code
                        }
                        this.data[url].data = json
                        this.data[url].code = code// 最后响应
                    })
            // if (!this.data[url]) {
            //     this.data[url] = {}
            // }
            // let code = null
            // await fetch(url, init)
            //     .then(res => {
            //         code = res.status
            //         return res.json()
            //     })
            //     .then(json => {
            //         this.data[url].data = json
            //     })
            //     .catch(err => {
            //         // 无法序列化
            //         // this.fetchData[url].error = err
            //         console.error(err)
            //     })
            // this.data[url].code = code// 最后响应
        }
    }
})