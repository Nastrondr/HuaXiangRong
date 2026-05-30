<template>
  <div class="home-page">
    <!-- Hero 主推区 -->
    <div class="hero-section">
      <img v-if="featuredProduct" :src="featuredProduct.images[0]" class="hero-image" :alt="featuredProduct.name" />
      <div class="hero-content">
        <div class="brand-tag">花想容</div>
        <h1 class="hero-title">花想容经典红标挂面</h1>
        <p class="hero-subtitle">细韧爽滑，汤拌皆宜</p>
        <p class="hero-desc">一筒家庭常备，三餐都能安心下锅</p>
        <div class="hero-tags">
          <span v-for="tag in featuredProduct?.tags" :key="tag" class="hero-tag">{{ tag }}</span>
        </div>
        <div class="hero-buttons">
          <button class="btn primary" @click="buyNow">立即购买</button>
          <button class="btn secondary" @click="goToProducts">查看全部产品</button>
        </div>
      </div>
    </div>

    <!-- 家庭常备理由区 -->
    <div class="section reasons-section page-padding">
      <h2 class="section-title">为什么家庭常备</h2>
      <div class="reasons-grid">
        <div v-for="reason in reasons" :key="reason.title" class="reason-card">
          <AppIcon :name="reason.icon" variant="feature" />
          <h3 class="reason-title">{{ reason.title }}</h3>
          <p class="reason-desc">{{ reason.desc }}</p>
        </div>
      </div>
    </div>

    <!-- 主推产品区 -->
    <div class="section featured-product-section page-padding">
      <h2 class="section-title">主推经典款</h2>
      <div v-if="featuredProduct" class="featured-card" @click="goToProductDetail(featuredProduct.id)">
        <div class="featured-image-wrapper">
          <img :src="featuredProduct.images[0]" class="featured-image" :alt="featuredProduct.name" />
          <div class="featured-badge">
            <AppIcon name="featured" :size="14" />
            <span>主推</span>
          </div>
        </div>
        <div class="featured-info">
          <h3 class="featured-name">{{ featuredProduct.name }}</h3>
          <p class="featured-desc">{{ featuredProduct.description }}</p>
          <div class="featured-price-row">
            <span class="featured-price">¥{{ featuredProduct.price.toFixed(2) }}</span>
            <span v-if="featuredProduct.originalPrice" class="featured-original-price">¥{{ featuredProduct.originalPrice.toFixed(2) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 产品系列区 -->
    <div class="section products-section page-padding">
      <h2 class="section-title">产品系列</h2>
      <div class="product-grid">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>
    </div>

    <!-- 推荐吃法区 -->
    <div class="section recipes-section page-padding">
      <h2 class="section-title">推荐吃法</h2>
      <div class="recipes-grid">
        <div v-for="recipe in recipes" :key="recipe.id" class="recipe-card">
          <img :src="recipe.image" class="recipe-image" :alt="recipe.title" />
          <div class="recipe-info">
            <AppIcon :name="recipe.icon" variant="soft" :size="20" />
            <h4 class="recipe-title">{{ recipe.title }}</h4>
            <p class="recipe-desc">{{ recipe.description }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 品牌故事入口 -->
    <div class="section brand-entry page-padding">
      <div class="brand-card" @click="goToBrand">
        <h3 class="brand-card-title">关于花想容</h3>
        <p class="brand-card-desc">用心做好每一碗面</p>
        <button class="brand-btn">了解花想容 →</button>
      </div>
    </div>

    <!-- 用户评价区 -->
    <div class="section reviews-section page-padding">
      <h2 class="section-title">用户评价</h2>
      <div class="reviews-list">
        <div v-for="review in reviews" :key="review.id" class="review-card">
          <div class="review-header">
            <img :src="review.avatar" class="review-avatar" :alt="review.userName" />
            <div class="review-user">
              <h4 class="review-name">{{ review.userName }}</h4>
              <div class="review-rating">
                <AppIcon
                  v-for="i in 5"
                  :key="i"
                  :name="i <= review.rating ? 'featured' : 'featured'"
                  :active="i <= review.rating"
                  :size="14"
                  variant="plain"
                />
              </div>
            </div>
            <span class="review-date">{{ review.date }}</span>
          </div>
          <p class="review-content">{{ review.content }}</p>
        </div>
      </div>
    </div>

    <div class="bottom-spacing"></div>

    <!-- 底部固定操作栏 -->
    <BottomActionBar
      primary-text="立即购买"
      @contact="goToContact"
      @primary="buyNow"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { productService, brandService } from '../services/productService'
import { useCartStore } from '../stores/cartStore'
import ProductCard from '../components/ProductCard.vue'
import BottomActionBar from '../components/BottomActionBar.vue'
import AppIcon from '../components/AppIcon.vue'

const router = useRouter()
const cartStore = useCartStore()

const featuredProduct = ref(null)
const products = ref([])
const reasons = ref([])
const recipes = ref([])
const reviews = ref([])

const loadData = async () => {
  featuredProduct.value = await productService.getFeaturedProducts().then(list => list[0])
  products.value = await productService.getProducts()
  reasons.value = await productService.getHomeReasons()
  recipes.value = await productService.getRecipes()
  reviews.value = await productService.getReviews()
}

const buyNow = () => {
  if (featuredProduct.value) {
    cartStore.addToCart(featuredProduct.value)
    router.push('/checkout')
  }
}

const goToProducts = () => {
  router.push('/products')
}

const goToProductDetail = (id) => {
  router.push(`/products/${id}`)
}

const goToBrand = () => {
  router.push('/brand')
}

const goToContact = () => {
  router.push('/contact')
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  padding-bottom: 100px;
}

.hero-section {
  background: linear-gradient(180deg, #FFF9F0 0%, #F8F1E6 100%);
  position: relative;
}

.hero-image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.hero-content {
  padding: 20px 16px 32px;
}

.brand-tag {
  display: inline-block;
  padding: 6px 16px;
  background: var(--btn-primary);
  color: var(--white);
  font-size: 13px;
  font-weight: 600;
  border-radius: 16px;
  margin-bottom: 16px;
}

.hero-title {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.3;
  margin-bottom: 12px;
}

.hero-subtitle {
  font-size: 18px;
  font-weight: 600;
  color: var(--btn-primary);
  margin-bottom: 8px;
}

.hero-desc {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 16px;
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.hero-tag {
  padding: 4px 12px;
  background: rgba(183, 42, 30, 0.1);
  color: var(--btn-primary);
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.hero-buttons {
  display: flex;
  gap: 12px;
}

.btn {
  flex: 1;
  height: 48px;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 600;
  border: none;
  cursor: pointer;
}

.btn.primary {
  background: var(--btn-primary);
  color: var(--white);
}

.btn.secondary {
  background: var(--white);
  color: var(--text-primary);
  border: 1px solid var(--border-light);
}

.section {
  padding-top: 32px;
  padding-bottom: 8px;
}

.section-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.reasons-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.reason-card {
  background: var(--white);
  padding: 20px 16px;
  border-radius: 16px;
  text-align: center;
}

.reason-card :deep(.app-icon) {
  margin: 0 auto 12px;
}

.reason-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.reason-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.featured-card {
  background: var(--white);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.featured-image-wrapper {
  position: relative;
}

.featured-image {
  width: 100%;
  aspect-ratio: 1.5;
  object-fit: cover;
}

.featured-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 6px 12px;
  background: var(--btn-primary);
  color: var(--white);
  font-size: 14px;
  font-weight: 600;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.featured-info {
  padding: 20px 16px;
}

.featured-name {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.featured-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 12px;
}

.featured-price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.featured-price {
  font-size: 24px;
  font-weight: 700;
  color: var(--btn-primary);
}

.featured-original-price {
  font-size: 15px;
  color: var(--text-secondary);
  text-decoration: line-through;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.recipes-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.recipe-card {
  background: var(--white);
  border-radius: 16px;
  overflow: hidden;
}

.recipe-image {
  width: 100%;
  aspect-ratio: 1.2;
  object-fit: cover;
}

.recipe-info {
  padding: 12px;
}

.recipe-info :deep(.app-icon) {
  margin-bottom: 8px;
}

.recipe-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.recipe-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.4;
}

.brand-card {
  background: linear-gradient(135deg, var(--btn-primary) 0%, #A5281C 100%);
  padding: 32px 20px;
  border-radius: 16px;
  text-align: center;
  cursor: pointer;
}

.brand-card-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 8px;
}

.brand-card-desc {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 20px;
}

.brand-btn {
  padding: 10px 24px;
  background: var(--white);
  color: var(--btn-primary);
  border: none;
  border-radius: 20px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.review-card {
  background: var(--white);
  padding: 16px;
  border-radius: 16px;
}

.review-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.review-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bg-secondary);
}

.review-user {
  flex: 1;
}

.review-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.review-rating {
  display: flex;
  gap: 2px;
}

.review-date {
  font-size: 13px;
  color: var(--text-secondary);
}

.review-content {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.6;
}

.bottom-spacing {
  height: 80px;
}
</style>
