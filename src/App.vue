<template>
  <div id="app" class="app-container">
    <router-view />
    <BottomNav v-if="showBottomNav" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BottomNav from './components/BottomNav.vue'

const route = useRoute()

const showBottomNav = computed(() => {
  const hidePaths = ['/products/:id', '/checkout', '/order-success', '/brand', '/contact']
  return !hidePaths.some(path => {
    if (path.includes(':id')) {
      return route.path.startsWith(path.replace(':id', ''))
    }
    return route.path === path
  })
})
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  background-color: var(--bg-primary);
}
</style>
