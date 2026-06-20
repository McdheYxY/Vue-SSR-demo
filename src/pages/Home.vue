<script>
import '../assets/styles/style.css'
import { useCounterStore } from '../stores/counter';
export default {
    setup(){
        const store = useCounterStore()
        return {store}
    },
    methods: {
        goToAbout() {
            this.$router.push('/about')
        },
    },
}
</script>

<template>
    <div>
        <h2>HomeView</h2>
        <button @click="goToAbout">Go to About</button>
        <button @click="store.increment">{{ store.count }}</button>
    </div>
   
</template>

<style>

</style>