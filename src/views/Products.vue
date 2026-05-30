<template>
  <div class="products-page">
    <PageHeader title="全部产品" :show-back="false" :show-cart="true" />
    
    <div class="page-info page-padding">
      <p class="page-desc">按口感与场景选择适合你的家常挂面</p>
    </div>

    <CategoryTabs
      :categories="categories"
      :current-category="currentCategory"
      @select="onCategorySelect"
    />

    <div class="products-container page-padding">
      <div class="product-grid">
        <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" />
      </div>
      <div v-if="!filteredProducts.length" class="empty-state">
        <p>暂无商品</p>
      </div>
    </div>

    <div class="bottom-spacing"></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { productService } from '../services/productService'
import PageHeader from '../components/PageHeader.vue'
import CategoryTabs from '../components/CategoryTabs.vue'
import ProductCard from '../components/ProductCard.vue'

const categories = ref([])
const products = ref([])
const currentCategory = ref('all')

const filteredProducts = computed(() => {
  if (currentCategory.value === 'all') {
    return products.value.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
  }
  return products.value.filter(p => p.category === currentCategory.value)
})

const onCategorySelect = (id) => {
  currentCategory.value = id
}

const loadData = async () => {
  categories.value = await productService.getCategories()
  products.value = await productService.getProducts()
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.products-page {
  min-height: 100vh;
}

.page-info {
  padding-top: 16px;
  padding-bottom: 16px;
}

.page-desc {
  font-size: 14px;
  color: var(--text-secondary);
}

.products-container {
  padding-top: 16px;
  padding-bottom: 20px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.empty-state {
  padding: 60px 0;
  text-align: center;
  color: var(--text-secondary);
}

.bottom-spacing {
  height: 80px;
}
</style>
