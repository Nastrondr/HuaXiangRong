<template>
  <div class="brand-page">
    <PageHeader title="关于花想容" />

    <div class="brand-hero">
      <div class="hero-content">
        <h1 class="brand-title">关于花想容</h1>
      </div>
    </div>

    <div class="brand-concept page-padding">
      <p class="concept-text">{{ brandStory?.brandConcept }}</p>
    </div>

    <div class="product-concepts page-padding">
      <h3 class="section-title">产品理念</h3>
      <div class="concepts-grid">
        <div v-for="(concept, index) in brandStory?.productConcepts" :key="index" class="concept-card">
          <AppIcon :name="concept.icon" variant="feature" />
          <h4 class="concept-title">{{ concept.title }}</h4>
          <p class="concept-desc">{{ concept.content }}</p>
        </div>
      </div>
    </div>

    <div class="scenes-section page-padding">
      <h3 class="section-title">适用场景</h3>
      <div class="scenes-list">
        <div v-for="(scene, index) in brandStory?.scenes" :key="index" class="scene-card">
          <AppIcon :name="scene.icon" variant="circle" />
          <div class="scene-content">
            <h4 class="scene-title">{{ scene.title }}</h4>
            <p class="scene-desc">{{ scene.description }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-spacing"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { brandService } from '../services/brandService'
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'

const router = useRouter()
const brandStory = ref(null)

const loadData = async () => {
  brandStory.value = await brandService.getBrandStory()
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.brand-page {
  min-height: 100vh;
}

.brand-hero {
  height: 180px;
  background: linear-gradient(135deg, var(--bg-secondary), #F8F1E6);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.brand-hero::before {
  content: '';
  position: absolute;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(183, 42, 30, 0.08), transparent 70%);
  top: -100px;
  right: -100px;
}

.hero-content {
  text-align: center;
  position: relative;
  z-index: 1;
}

.brand-title {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
}

.brand-concept {
  padding-top: 32px;
  padding-bottom: 24px;
}

.concept-text {
  font-size: 16px;
  color: var(--text-primary);
  line-height: 1.8;
  text-align: center;
  max-width: 560px;
  margin: 0 auto;
}

.product-concepts {
  padding-bottom: 24px;
}

.section-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20px;
  text-align: center;
}

.concepts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.concept-card {
  background: var(--white);
  padding: 20px 16px;
  border-radius: 16px;
  text-align: center;
}

.concept-card :deep(.app-icon) {
  margin: 0 auto 12px;
}

.concept-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.concept-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.scenes-section {
  padding-bottom: 20px;
}

.scenes-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.scene-card {
  background: var(--white);
  padding: 16px;
  border-radius: 16px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.scene-content {
  flex: 1;
}

.scene-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.scene-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.bottom-spacing {
  height: 20px;
}
</style>
