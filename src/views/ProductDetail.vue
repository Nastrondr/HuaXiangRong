<template>
  <div class="product-detail-page">
    <PageHeader title="商品详情" :show-cart="true" />

    <div v-if="product" class="detail-content">
      <div class="product-images">
        <img :src="product.images[0]" class="main-image" :alt="product.name" />
        <div v-if="product.isFeatured" class="featured-badge">
          <AppIcon name="featured" :size="14" />
          <span>主推经典款</span>
        </div>
      </div>

      <div class="product-info">
        <div class="product-tags">
          <span v-for="tag in product.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
        <h1 class="product-name">{{ product.name }}</h1>
        <p class="product-desc">{{ product.description }}</p>
        <div class="price-row">
          <span class="price">¥{{ product.price.toFixed(2) }}</span>
          <span v-if="product.originalPrice" class="original-price">¥{{ product.originalPrice.toFixed(2) }}</span>
        </div>
        <div class="product-meta">
          <span class="meta-item">{{ product.specifications }}</span>
          <span class="meta-item">库存充足</span>
        </div>
      </div>

      <div class="quantity-section">
        <span class="quantity-label">数量</span>
        <div class="quantity-control">
          <button class="qty-btn" @click="decreaseQty" :disabled="quantity <= 1">-</button>
          <span class="qty-value">{{ quantity }}</span>
          <button class="qty-btn" @click="increaseQty">+</button>
        </div>
      </div>

      <div class="selling-points">
        <h3 class="section-title">产品特点</h3>
        <div class="points-list">
          <div v-for="(point, index) in product.sellingPoints" :key="index" class="point-item">
            <AppIcon :name="point.icon" variant="soft" :size="20" />
            <div class="point-content">
              <h4>{{ point.title }}</h4>
              <p>{{ point.content }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-if="product.recommendedRecipes && product.recommendedRecipes.length" class="recipes-section">
        <h3 class="section-title">推荐吃法</h3>
        <div class="recipes-list">
          <div v-for="(recipe, index) in product.recommendedRecipes" :key="index" class="recipe-item">
            <AppIcon :name="recipe.icon" variant="soft" :size="20" />
            <div class="recipe-content">
              <span class="recipe-name">{{ recipe.title }}</span>
              <span class="recipe-desc">{{ recipe.description }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="specs-section">
        <h3 class="section-title">商品说明</h3>
        <div class="specs-list">
          <div class="spec-item">
            <span class="spec-label">配料</span>
            <span class="spec-value">{{ product.ingredients }}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">口感</span>
            <span class="spec-value">{{ product.taste }}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">烹饪建议</span>
            <span class="spec-value">{{ product.cookingMethod }}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">储存方式</span>
            <span class="spec-value">{{ product.storageMethod }}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">配送说明</span>
            <span class="spec-value">{{ product.deliveryInfo }}</span>
          </div>
        </div>
      </div>

      <div class="reviews-section">
        <h3 class="section-title">用户评价</h3>
        <div class="reviews-list">
          <ReviewCard v-for="review in reviews" :key="review.id" :review="review" />
        </div>
      </div>
    </div>

    <div class="bottom-spacing"></div>

    <div class="bottom-bar safe-area-bottom">
      <button class="contact-btn" @click="goToContact">联系客服</button>
      <button class="add-cart-btn" @click="addToCart">
        加入购物车
        <span v-if="cartQty > 0" class="cart-badge">{{ cartQty }}</span>
      </button>
      <button class="buy-btn" @click="buyNow">立即购买</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { productService } from '../services/productService'
import { useCartStore } from '../stores/cartStore'
import PageHeader from '../components/PageHeader.vue'
import ReviewCard from '../components/ReviewCard.vue'
import AppIcon from '../components/AppIcon.vue'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const product = ref(null)
const reviews = ref([])
const quantity = ref(1)

const cartQty = computed(() => cartStore.getItemQuantity(parseInt(route.params.id)))

const decreaseQty = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const increaseQty = () => {
  quantity.value++
}

const addToCart = () => {
  if (product.value) {
    cartStore.addToCart(product.value, quantity.value)
    alert('已加入购物车')
  }
}

const buyNow = () => {
  if (product.value) {
    cartStore.addToCart(product.value, quantity.value)
    router.push('/checkout')
  }
}

const goToContact = () => {
  router.push('/contact')
}

const loadData = async () => {
  const id = parseInt(route.params.id)
  product.value = await productService.getProductById(id)
  reviews.value = await productService.getReviews(id)
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.product-detail-page {
  min-height: 100vh;
  padding-bottom: 100px;
}

.detail-content {
  padding-bottom: 20px;
}

.product-images {
  position: relative;
  background: var(--white);
}

.main-image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.featured-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 8px 20px;
  background: var(--btn-primary);
  color: var(--white);
  font-size: 14px;
  font-weight: 600;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.product-info {
  background: var(--white);
  padding: 20px 16px;
  margin-top: 12px;
}

.product-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.tag {
  padding: 4px 12px;
  background: rgba(183, 42, 30, 0.1);
  color: var(--btn-primary);
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.product-name {
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
  line-height: 1.3;
}

.product-desc {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 16px;
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 12px;
}

.price {
  font-size: 32px;
  font-weight: 700;
  color: var(--btn-primary);
}

.original-price {
  font-size: 16px;
  color: var(--text-secondary);
  text-decoration: line-through;
}

.product-meta {
  display: flex;
  gap: 16px;
}

.meta-item {
  font-size: 14px;
  color: var(--text-secondary);
}

.quantity-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--white);
  padding: 16px;
  margin-top: 12px;
}

.quantity-label {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 16px;
}

.qty-btn {
  width: 36px;
  height: 36px;
  border-radius: 18px;
  background: var(--bg-secondary);
  border: none;
  font-size: 20px;
  color: var(--text-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.qty-value {
  min-width: 30px;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
}

.selling-points,
.recipes-section,
.specs-section {
  background: var(--white);
  padding: 20px 16px;
  margin-top: 12px;
}

.section-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.points-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.point-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.point-content h4 {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.point-content p {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.recipes-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.recipe-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 12px;
  background: var(--bg-secondary);
  border-radius: 12px;
}

.recipe-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.recipe-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.recipe-desc {
  font-size: 13px;
  color: var(--text-secondary);
}

.specs-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.spec-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 12px 0;
  border-bottom: 1px solid var(--border-light);
}

.spec-item:last-child {
  border-bottom: none;
}

.spec-label {
  font-size: 14px;
  color: var(--text-secondary);
  flex-shrink: 0;
  width: 80px;
}

.spec-value {
  font-size: 14px;
  color: var(--text-primary);
  text-align: right;
  flex: 1;
  line-height: 1.5;
}

.reviews-section {
  padding: 0 16px;
  margin-top: 12px;
}

.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bottom-spacing {
  height: 20px;
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--white);
  padding: 12px 16px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom, 0));
  display: flex;
  gap: 12px;
  border-top: 1px solid var(--border-light);
  z-index: 100;
}

.contact-btn {
  padding: 0 16px;
  height: 48px;
  border-radius: 24px;
  background: var(--bg-secondary);
  border: none;
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
}

.add-cart-btn {
  flex: 1;
  height: 48px;
  border-radius: 24px;
  background: var(--white);
  border: 2px solid var(--btn-primary);
  color: var(--btn-primary);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  position: relative;
}

.cart-badge {
  position: absolute;
  top: -6px;
  right: 20px;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  background: var(--btn-primary);
  color: var(--white);
  font-size: 11px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.buy-btn {
  flex: 1;
  height: 48px;
  border-radius: 24px;
  background: var(--btn-primary);
  border: none;
  color: var(--white);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.buy-btn:active,
.add-cart-btn:active,
.contact-btn:active {
  opacity: 0.8;
}
</style>
