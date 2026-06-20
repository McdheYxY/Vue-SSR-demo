<script>
import uselocalStorage from '../composables/local-storage';
import { BASE_URL } from '../config/const';
export default {
    data() {
        return {
            username: '',
            password: '',
        }
    },
    setup() {
        console.log("setup")
        const [isLogin, logout] = uselocalStorage("isLogin")
        return { isLogin, logout }
    },
    methods: {
        login() {
            fetch(BASE_URL + "/api/v0/auth/login", {
                method: "POST",
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: this.username,
                    password: this.password,
                })
            }).then(data => {
                if (data.status == 200) {
                    this.isLogin = 'true'
                    console.log("登录成功！")
                }
                console.log(data)
            }).catch(err => {
                console.log(err)
            })
        },
        logout() {
            fetch(BASE_URL + "/api/v0/auth/logout", {
                method: "POST",
                credentials: 'include',
            }).then((res) => {
                console.log(res)
            }).catch((err) => {
                console.log(err)
            }).finally(() => {
                this.logout()
            })
        }
    },
    computed: {
    }
}
</script>

<template>
    <div>
        <p>登录状态：{{ isLogin ? "已登录" : "未登录" }}</p>
        <fieldset>
            <legend>登录</legend>
            <p>
                <label for="username">用户名：
                    <input type="text" id="username" v-model="username">
                </label>
            </p>
            <!-- <p>
            <label for="email">邮箱：
                <input type="email" id="username">
            </label>
        </p> -->
            <p>
                <label for="password">密码：
                    <input type="password" id="password" v-model="password">
                </label>
            </p>
            <p>
                <button @click="logout">登出</button>
                <button @click="login">登录</button>
            </p>
        </fieldset>
    </div>
</template>