<template>
  <div class="category-tabs">
    <div class="tabs-scroll">
      <div class="tabs-container">
        <button
          v-for="category in categories"
          :key="category.id"
          class="tab-item"
          :class="{ active: currentCategory === category.id }"
          @click="onSelect(category.id)"
        >
          <AppIcon
            v-if="category.icon"
            :name="category.icon"
            :active="currentCategory === category.id"
            variant="plain"
            :size="18"
          />
          <span>{{ category.name }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import AppIcon from './AppIcon.vue'

const props = defineProps({
  categories: {
    type: Array,
    default: () => []
  },
  currentCategory: {
    type: String,
    default: 'all'
  }
})

const emit = defineEmits(['select'])

const onSelect = (id) => {
  emit('select', id)
}
</script>

<style scoped>
.category-tabs {
  background: var(--white);
  padding: 12px 0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.tabs-scroll {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.tabs-scroll::-webkit-scrollbar {
  display: none;
}

.tabs-container {
  display: flex;
  gap: 8px;
  padding: 0 16px;
}

.tab-item {
  flex-shrink: 0;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  color: var(--text-secondary);
  background: var(--bg-secondary);
  border: 1px solid var(--border-light);
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
}

.tab-item.active {
  background: var(--color-icon-active-bg);
  color: var(--color-icon-active);
  border-color: var(--color-icon-active);
}
</style>
