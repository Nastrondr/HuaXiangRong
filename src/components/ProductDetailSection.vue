<template>
  <div class="detail-section">
    <h3 class="section-title">{{ title }}</h3>
    <div class="detail-list">
      <div v-for="(item, index) in details" :key="index" class="detail-item">
        <div class="detail-icon">•</div>
        <div class="detail-content">
          <h4>{{ item.title }}</h4>
          <p>{{ item.content }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '产品详情'
  },
  details: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.detail-section {
  background: var(--white);
  padding: 20px 16px;
  margin-top: 12px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.detail-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-item {
  display: flex;
  gap: 12px;
}

.detail-icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--btn-primary);
  font-weight: 700;
}

.detail-content h4 {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.detail-content p {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
}
</style>
