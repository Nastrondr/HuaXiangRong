<template>
  <div class="wechat-card">
    <div class="card-icon">💬</div>
    <div class="card-content">
      <h4>微信客服</h4>
      <p class="wechat-id">{{ wechatId }}</p>
      <p class="service-time">{{ serviceTime }}</p>
    </div>
    <button class="copy-btn" @click="onCopy">复制</button>
  </div>
</template>

<script setup>
const props = defineProps({
  wechatId: {
    type: String,
    required: true
  },
  serviceTime: {
    type: String,
    default: ''
  }
})

const onCopy = () => {
  navigator.clipboard.writeText(props.wechatId).then(() => {
    alert('微信号已复制')
  }).catch(() => {
    alert('复制失败，请手动复制')
  })
}
</script>

<style scoped>
.wechat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--white);
  padding: 16px;
  border-radius: 12px;
}

.card-icon {
  width: 48px;
  height: 48px;
  border-radius: 24px;
  background: linear-gradient(135deg, #07c160, #06ad56);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.card-content {
  flex: 1;
}

.card-content h4 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.wechat-id {
  font-size: 15px;
  color: var(--btn-primary);
  font-weight: 500;
  margin-bottom: 2px;
}

.service-time {
  font-size: 12px;
  color: var(--text-secondary);
}

.copy-btn {
  padding: 8px 20px;
  border-radius: 16px;
  background: var(--btn-primary);
  color: var(--white);
  font-size: 14px;
  font-weight: 500;
  flex-shrink: 0;
}

.copy-btn:active {
  opacity: 0.8;
}
</style>
