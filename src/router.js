import { createMemoryHistory, createWebHistory, createRouter } from 'vue-router'

import Home from './pages/Home.vue'
import About from './pages/About.vue'
import s404 from './pages/404.vue'
import SignIn from './pages/SignIn.vue'
import SignUp from './pages/SignUp.vue'
import Tag from './pages/tag.vue'
import Tags from './pages/tags.vue'

const routes = [
    {
        path: '/',
        component: Home,
    },
    {
        path: '/about',
        component: About,
    },
    {
        path: '/signin',
        component: SignIn,
    },
    {
        path: '/SignUp',
        component: SignUp,
    },
    {
        path: '/tags',
        component: Tags,
    },
    {
        path: '/tag/:id',
        name: 'tag',
        component: Tag,
    },
    // https://router.vuejs.org/zh/guide/essentials/history-mode.html#%E9%99%84%E5%8A%A0%E8%AF%B4%E6%98%8E
    { path: '/:pathMatch(.*)', component: s404 },
]

const router = createRouter({
    // 重点: SSR时使用Memory模式
    history: import.meta.env.SSR
        ? createMemoryHistory()
        : createWebHistory(),
    routes,
})

export default router