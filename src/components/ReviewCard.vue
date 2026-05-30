<template>
  <div class="review-card">
    <div class="review-header">
      <img :src="review.avatar" class="avatar" :alt="review.userName" />
      <div class="user-info">
        <h4>{{ review.userName }}</h4>
        <div class="rating">
          <span v-for="n in 5" :key="n" class="star">
            {{ n <= review.rating ? '★' : '☆' }}
          </span>
        </div>
      </div>
      <span class="date">{{ review.date }}</span>
    </div>
    <p class="review-content">{{ review.content }}</p>
  </div>
</template>

<script setup>
defineProps({
  review: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.review-card {
  background: var(--white);
  padding: 16px;
  border-radius: 12px;
}

.review-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bg-secondary);
}

.user-info {
  flex: 1;
}

.user-info h4 {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.rating {
  display: flex;
  gap: 2px;
}

.star {
  font-size: 14px;
  color: var(--accent-wheat);
}

.date {
  font-size: 12px;
  color: var(--text-secondary);
}

.review-content {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.6;
}
</style>
