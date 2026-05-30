<template>
  <div class="cart-item">
    <img class="item-image" :src="item.image" :alt="item.name" />
    <div class="item-info">
      <h4 class="item-name">{{ item.name }}</h4>
      <p class="item-specs">{{ item.specifications }}</p>
      <div class="item-bottom">
        <span class="item-price">¥{{ item.price.toFixed(2) }}</span>
        <div class="quantity-control">
          <button class="qty-btn" @click="onDecrease">-</button>
          <span class="qty-value">{{ item.quantity }}</span>
          <button class="qty-btn" @click="onIncrease">+</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update'])

const onIncrease = () => {
  emit('update', props.item.productId, props.item.quantity + 1)
}

const onDecrease = () => {
  emit('update', props.item.productId, props.item.quantity - 1)
}
</script>

<style scoped>
.cart-item {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: var(--white);
  border-bottom: 1px solid var(--border-light);
}

.item-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
  background: var(--bg-secondary);
  flex-shrink: 0;
}

.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.item-name {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.4;
}

.item-specs {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 4px;
}

.item-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}

.item-price {
  font-size: 18px;
  font-weight: 700;
  color: var(--btn-primary);
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 8px;
}

.qty-btn {
  width: 28px;
  height: 28px;
  border-radius: 14px;
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 18px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn:active {
  background: var(--border-light);
}

.qty-value {
  min-width: 30px;
  text-align: center;
  font-size: 15px;
  font-weight: 500;
}
</style>
