import { ref, watch, onMounted } from 'vue'

export default function uselocalStorage(key) {
    const value = ref('')

    function remove() {
        value.value = null;
        localStorage.removeItem(key)
    }

    watch(value, (newValue) => {
        if (newValue) {
            localStorage.setItem(key, newValue)
        }
    })

    onMounted(() => {
        value.value = localStorage.getItem(key)
    })

    return [value, remove]
}