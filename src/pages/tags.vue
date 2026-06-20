<script setup>
import { BASE_URL } from '../config/const';
import { ref, onMounted, onServerPrefetch, watchEffect } from 'vue'
import useFetch from '../composables/fetch';
import { onAsyncFetchData } from '../events/onAsyncFetchData';

const { data: tagList } = useFetch(BASE_URL + "/api/v0/tags")
onAsyncFetchData(()=>{})
onMounted(async () => {

})
</script>
<!-- <script>
export default {
    aaa: {}
}
</script> -->

<template>
    <div>
        <h2>标签</h2>
        <hr>
        <fieldset>
            <legend>获取全部标签</legend>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>slug</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(tag, index) in tagList" :key="index"
                        @click="$router.push({ name: 'tag', params: { id: tag.id } })">
                        <td>{{ tag.id }}</td>
                        <td>{{ tag.name }}</td>
                        <td>{{ tag.slug }}</td>
                    </tr>
                </tbody>
            </table>
        </fieldset>
    </div>
</template>