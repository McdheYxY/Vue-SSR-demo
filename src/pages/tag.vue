<script setup>
import { BASE_URL } from '../config/const';
import { ref, onMounted, onServerPrefetch, watchEffect } from 'vue'
import useFetch from '../composables/fetch';
import { useRoute } from 'vue-router'
const route = useRoute()

const { code, data: tagByID, error } = useFetch(() => `${BASE_URL}/api/v0/tags/${route.params.id}`)
if (error.value != null) {
    console.log(error.value)
}
</script>

<template>
    <div>
        <h2>标签</h2>
        <hr>
        <button @click="$router.push({ name: 'tag', params: { id: 4 } })">2</button>
        <fieldset>
            <legend>通过id获取标签</legend>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>slug</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-if="code == 200">
                        <td>{{ tagByID.id }}</td>
                        <td>{{ tagByID.name }}</td>
                        <td>{{ tagByID.slug }}</td>
                    </tr>
                </tbody>
            </table>
        </fieldset>
    </div>
</template>