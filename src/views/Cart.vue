<template>
  <div class="cart-page">
    <PageHeader title="购物车" :show-cart="false" />

    <div v-if="cartItems.length" class="cart-content">
      <div class="cart-list">
        <div v-for="item in cartItems" :key="item.productId" class="cart-item">
          <img :src="item.image" class="item-image" :alt="item.name" />
          <div class="item-info">
            <h4 class="item-name">{{ item.name }}</h4>
            <p class="item-specs">{{ item.specifications }}</p>
            <div class="item-bottom">
              <span class="item-price">¥{{ item.price.toFixed(2) }}</span>
              <div class="quantity-wrapper">
                <button class="qty-btn" @click="updateQuantity(item.productId, item.quantity - 1)">-</button>
                <span class="qty-value">{{ item.quantity }}</span>
                <button class="qty-btn" @click="updateQuantity(item.productId, item.quantity + 1)">+</button>
              </div>
            </div>
          </div>
          <button class="delete-btn" @click="removeItem(item.productId)">
            ×
          </button>
        </div>
      </div>
    </div>

    <div v-else class="empty-cart">
      <div class="empty-icon">🛒</div>
      <p class="empty-text">购物车还是空的</p>
      <button class="go-shopping-btn" @click="goToProducts">去逛逛</button>
    </div>

    <div v-if="cartItems.length" class="bottom-spacing"></div>

    <div v-if="cartItems.length" class="checkout-bar safe-area-bottom">
      <div class="checkout-left">
        <div class="total-label">合计</div>
        <div class="total-price">¥{{ cartTotal.toFixed(2) }}</div>
      </div>
      <button class="checkout-btn" @click="goToCheckout">
        去结算 ({{ cartCount }})
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cartStore'
import PageHeader from '../components/PageHeader.vue'

const router = useRouter()
const cartStore = useCartStore()

const cartItems = cartStore.cartItems
const cartCount = cartStore.cartCount
const cartTotal = cartStore.cartTotal

const updateQuantity = (productId, quantity) => {
  cartStore.updateQuantity(productId, quantity)
}

const removeItem = (productId) => {
  cartStore.removeFromCart(productId)
}

const goToProducts = () => {
  router.push('/products')
}

const goToCheckout = () => {
  router.push('/checkout')
}
</script>

<style scoped>
.cart-page {
  min-height: 100vh;
  padding-bottom: 160px;
}

.cart-content {
  padding-bottom: 20px;
}

.cart-list {
  background: var(--white);
}

.cart-item {
  display: flex;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid var(--border-light);
  position: relative;
}

.item-image {
  width: 80px;
  height: 80px;
  border-radius: 12px;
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
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: 4px;
}

.item-specs {
  font-size: 13px;
  color: var(--text-secondary);
}

.item-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}

.item-price {
  font-size: 20px;
  font-weight: 700;
  color: var(--btn-primary);
}

.quantity-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.qty-btn {
  width: 32px;
  height: 32px;
  border-radius: 16px;
  background: var(--bg-secondary);
  border: none;
  font-size: 18px;
  color: var(--text-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn:active {
  background: var(--border-light);
}

.qty-value {
  min-width: 28px;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
}

.delete-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border-radius: 16px;
  background: transparent;
  border: none;
  font-size: 24px;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-btn:active {
  color: var(--btn-primary);
}

.empty-cart {
  padding: 120px 20px;
  text-align: center;
}

.empty-icon {
  font-size: 80px;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 16px;
  color: var(--text-secondary);
  margin-bottom: 24px;
}

.go-shopping-btn {
  padding: 14px 48px;
  border-radius: 24px;
  background: var(--btn-primary);
  color: var(--white);
  border: none;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.bottom-spacing {
  height: 20px;
}

.checkout-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--white);
  padding: 12px 16px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom, 0));
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border-light);
  z-index: 100;
}

.checkout-left {
  display: flex;
  flex-direction: column;
}

.total-label {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 2px;
}

.total-price {
  font-size: 26px;
  font-weight: 700;
  color: var(--btn-primary);
}

.checkout-btn {
  padding: 0 32px;
  height: 48px;
  border-radius: 24px;
  background: var(--btn-primary);
  color: var(--white);
  border: none;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.checkout-btn:active,
.go-shopping-btn:active {
  opacity: 0.8;
}
</style>
