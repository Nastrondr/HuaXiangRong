<template>
  <div class="product-card">
    <div class="product-image-wrapper" @click="goToDetail">
      <img :src="product.images[0]" class="product-image" :alt="product.name" />
      <div v-if="product.tags && product.tags.length" class="product-badges">
        <span
          v-for="tag in product.tags.slice(0, 2)"
          :key="tag"
          class="product-badge"
          :class="{ 'badge-featured': tag.includes('主推') }"
        >
          {{ tag }}
        </span>
      </div>
    </div>
    <div class="product-info" @click="goToDetail">
      <h3 class="product-name">{{ product.shortName || product.name }}</h3>
      <p class="product-desc">{{ product.description }}</p>
      <div class="product-meta">
        <span class="product-specs">{{ product.specifications }}</span>
      </div>
      <div class="product-price-row">
        <div class="price-group">
          <span class="product-price">¥{{ product.price.toFixed(2) }}</span>
          <span v-if="product.originalPrice" class="product-original-price">¥{{ product.originalPrice.toFixed(2) }}</span>
        </div>
      </div>
    </div>
    <button class="add-cart-btn" @click.stop="addToCart" :disabled="cartQuantity > 0">
      <span v-if="cartQuantity === 0">加入购物车</span>
      <span v-else>已加入</span>
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cartStore'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const cartStore = useCartStore()

const cartQuantity = computed(() => cartStore.getItemQuantity(props.product.id))

const goToDetail = () => {
  router.push(`/products/${props.product.id}`)
}

const addToCart = () => {
  cartStore.addToCart(props.product)
}
</script>

<style scoped>
.product-card {
  background: var(--white);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
}

.product-image-wrapper {
  position: relative;
  width: 100%;
  padding-top: 100%;
  background: var(--bg-secondary);
  cursor: pointer;
}

.product-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-badges {
  position: absolute;
  top: 8px;
  left: 8px;
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.product-badge {
  padding: 3px 8px;
  border-radius: 10px;
  font-size: 11px;
  background: rgba(255, 255, 255, 0.95);
  color: var(--text-secondary);
  font-weight: 500;
}

.badge-featured {
  background: var(--btn-primary);
  color: var(--white);
}

.product-info {
  padding: 12px;
  flex: 1;
  cursor: pointer;
}

.product-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
  line-height: 1.3;
}

.product-desc {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 8px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-meta {
  margin-bottom: 8px;
}

.product-specs {
  font-size: 12px;
  color: var(--text-secondary);
}

.product-price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price-group {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.product-price {
  font-size: 20px;
  font-weight: 700;
  color: var(--btn-primary);
}

.product-original-price {
  font-size: 13px;
  color: var(--text-secondary);
  text-decoration: line-through;
}

.add-cart-btn {
  margin: 0 12px 12px;
  height: 36px;
  border-radius: 18px;
  border: none;
  background: var(--btn-primary);
  color: var(--white);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

.add-cart-btn:active {
  opacity: 0.8;
}

.add-cart-btn:disabled {
  background: var(--border-light);
  color: var(--text-secondary);
  cursor: not-allowed;
}
</style>
