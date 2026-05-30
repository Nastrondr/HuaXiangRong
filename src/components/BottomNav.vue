<template>
  <div class="bottom-nav safe-area-bottom">
    <button
      v-for="item in navItems"
      :key="item.path"
      class="nav-item"
      :class="{ active: currentPath === item.path }"
      @click="navigate(item.path)"
    >
      <AppIcon
        :name="item.icon"
        :active="currentPath === item.path"
        variant="nav"
        :label="item.text"
      />
      <span v-if="item.showBadge && badgeCount > 0" class="nav-badge">{{ badgeCount }}</span>
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useCartStore } from '../stores/cartStore'
import AppIcon from './AppIcon.vue'

const router = useRouter()
const route = useRoute()
const cartStore = useCartStore()

const currentPath = computed(() => route.path)
const badgeCount = computed(() => cartStore.cartCount)

const navItems = [
  { path: '/', icon: 'home', text: '首页' },
  { path: '/products', icon: 'products', text: '产品' },
  { path: '/cart', icon: 'cart', text: '购物车', showBadge: true },
  { path: '/profile', icon: 'profile', text: '我的' }
]

const navigate = (path) => {
  if (currentPath.value !== path) {
    router.push(path)
  }
}
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--white);
  border-top: 1px solid var(--border-light);
  padding: 8px 0;
  padding-bottom: calc(8px + env(safe-area-inset-bottom, 0));
  display: flex;
  z-index: 100;
}

.nav-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;
  position: relative;
  padding: 4px 0;
}

.nav-item :deep(.app-icon) {
  position: relative;
}

.nav-badge {
  position: absolute;
  top: -2px;
  right: 50%;
  transform: translateX(16px);
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 8px;
  background: var(--btn-primary);
  color: var(--white);
  font-size: 10px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
