<template>
  <div class="contact-page">
    <PageHeader title="联系客服" />

    <div class="contact-content page-padding">
      <div class="intro-text">
        <p>如需下单、团购、配送咨询，可添加客服确认。</p>
      </div>

      <div class="qr-section">
        <div class="qr-card">
          <div class="qr-placeholder">
            <AppIcon name="contact" variant="feature" />
            <p class="qr-text">请替换为真实客服二维码</p>
          </div>
          <p class="qr-label">微信客服二维码</p>
        </div>
        <div class="qr-card">
          <div class="qr-placeholder">
            <AppIcon name="profile" variant="feature" />
            <p class="qr-text">请替换为真实社群二维码</p>
          </div>
          <p class="qr-label">社群二维码</p>
        </div>
      </div>

      <div class="contact-cards">
        <div class="contact-card">
          <AppIcon name="contact" variant="circle" />
          <div class="card-content">
            <h4>微信客服</h4>
            <p>{{ contactInfo?.wechat }}</p>
          </div>
        </div>
        <div class="contact-card">
          <AppIcon name="contact" variant="circle" />
          <div class="card-content">
            <h4>电话咨询</h4>
            <p>{{ contactInfo?.phone }}</p>
          </div>
        </div>
        <div class="contact-card">
          <AppIcon name="profile" variant="circle" />
          <div class="card-content">
            <h4>团购合作</h4>
            <p>请联系微信客服</p>
          </div>
        </div>
      </div>

      <div class="faq-section">
        <h3 class="faq-title">常见问题</h3>
        <div class="faq-list">
          <div v-for="(faq, index) in faqs" :key="index" class="faq-item">
            <h4 class="faq-question">{{ faq.question }}</h4>
            <p class="faq-answer">{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-spacing"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { brandService } from '../services/brandService'
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'

const contactInfo = ref(null)
const faqs = ref([])

const loadData = async () => {
  contactInfo.value = await brandService.getContactInfo()
  faqs.value = await brandService.getFAQs()
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.contact-page {
  min-height: 100vh;
}

.contact-content {
  padding-top: 20px;
  padding-bottom: 20px;
}

.intro-text {
  text-align: center;
  margin-bottom: 24px;
}

.intro-text p {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.qr-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.qr-card {
  background: var(--white);
  padding: 20px 16px;
  border-radius: 16px;
  text-align: center;
}

.qr-placeholder {
  width: 120px;
  height: 120px;
  margin: 0 auto 12px;
  background: var(--color-icon-bg);
  border: 1px solid var(--color-icon-border);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.qr-text {
  font-size: 11px;
  color: var(--text-secondary);
  padding: 0 8px;
  line-height: 1.4;
}

.qr-label {
  font-size: 13px;
  color: var(--text-primary);
  font-weight: 500;
}

.contact-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.contact-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--white);
  padding: 16px;
  border-radius: 12px;
}

.contact-card .card-content h4 {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.contact-card .card-content p {
  font-size: 14px;
  color: var(--text-secondary);
}

.faq-section {
  background: var(--white);
  border-radius: 16px;
  padding: 20px 16px;
}

.faq-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.faq-item {
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-light);
}

.faq-item:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.faq-question {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.faq-answer {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.bottom-spacing {
  height: 20px;
}
</style>
