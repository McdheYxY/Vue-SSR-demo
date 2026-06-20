<script setup>
</script>

<template>
  <h1>Hello Nablog!</h1>
  <p><strong>Current route path:</strong> {{ $route.fullPath }}</p>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/about">About</RouterLink>
    <RouterLink to="/signin">登录</RouterLink>
    <RouterLink to="/signup">注册</RouterLink>
    <RouterLink to="/tags">标签</RouterLink>
  </nav>
  <main>
    <RouterView v-slot="{ Component }">
      <template v-if="Component">
        <transition name="slide-up" >
          <!-- <keep-alive> -->
            <Suspense>
              <component :is="Component"></component>
              <template #fallback>
                正在加载...
              </template>
            </Suspense>
          <!-- </keep-alive> -->
        </transition>
      </template>
    </RouterView>
  </main>
</template>

<style scoped>
nav>* {
  margin: 0 10px;
  text-decoration: none;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.25s ease-out;
}

.slide-up-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.slide-up-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}
</style>
