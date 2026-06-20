<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import HelloWorld from '../components/HelloWorld.vue';

const router = useRouter()
const route = useRoute()

const search = computed({
    get() {
        return route.query.search ?? ''
    },
    set(search) {
        router.replace({ query: { search } })
    }
})
</script>

<template>
    <div>
        <h2>AboutView</h2>
        <label>
            Search: <input v-model.trim="search" maxlength="20">
        </label>
        <HelloWorld></HelloWorld>
    </div>
</template>