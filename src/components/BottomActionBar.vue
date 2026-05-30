<template>
  <div class="bottom-action-bar safe-area-bottom">
    <div class="bar-content">
      <div class="left-actions">
        <button class="icon-btn" @click="onContact">
          <AppIcon name="contact" variant="soft" :size="20" />
          <span>联系客服</span>
        </button>
      </div>
      <div class="right-actions">
        <button v-if="showCart" class="action-btn secondary" @click="onGoCart">
          <AppIcon name="cart" variant="soft" :size="18" />
          <span>去购物车</span>
        </button>
        <button class="action-btn primary" @click="onPrimary">
          <span>{{ primaryText }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  primaryText: {
    type: String,
    default: '立即购买'
  },
  showCart: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['contact', 'primary', 'go-cart'])

const onContact = () => emit('contact')
const onPrimary = () => emit('primary')
const onGoCart = () => emit('go-cart')
</script>

<style scoped>
.bottom-action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--white);
  border-top: 1px solid var(--border-light);
  padding: 12px 16px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom, 0));
  z-index: 100;
}

.bar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.left-actions {
  display: flex;
  gap: 8px;
}

.icon-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  color: var(--text-secondary);
  font-size: 14px;
  padding: 8px 12px;
}

.right-actions {
  display: flex;
  gap: 8px;
  flex: 1;
}

.action-btn {
  flex: 1;
  height: 44px;
  border-radius: 22px;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.action-btn.secondary {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.action-btn.primary {
  background: var(--btn-primary);
  color: var(--white);
}

.action-btn:active {
  opacity: 0.8;
}
</style>
