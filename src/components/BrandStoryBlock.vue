<template>
  <div class="brand-block">
    <h3 class="block-title">{{ section.title }}</h3>
    <p class="block-content">{{ section.content }}</p>
  </div>
</template>

<script setup>
defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.brand-block {
  padding: 20px 16px;
  background: var(--white);
  border-bottom: 1px solid var(--border-light);
}

.block-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.block-content {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.8;
}
</style>
