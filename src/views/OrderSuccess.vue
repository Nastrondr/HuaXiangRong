<template>
  <div class="order-success-page">
    <div class="success-content">
      <div class="success-icon">✓</div>
      <h1 class="success-title">订单提交成功</h1>
      <p class="success-desc">客服将与你确认付款与配送信息，请保持手机畅通。</p>
      
      <div v-if="order" class="order-summary">
        <div class="summary-header">
          <span class="summary-label">订单编号</span>
          <span class="summary-value">{{ order.orderId }}</span>
        </div>
        <div class="summary-header">
          <span class="summary-label">订单状态</span>
          <span class="summary-status">待客服确认</span>
        </div>
        <div class="divider"></div>
        <div class="summary-row">
          <span class="summary-label">收货人</span>
          <span class="summary-value">{{ order.customerName }}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">联系电话</span>
          <span class="summary-value">{{ order.phone }}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">商品数量</span>
          <span class="summary-value">{{ order.items?.length || 0 }} 件</span>
        </div>
        <div class="summary-row total">
          <span class="summary-label">订单金额</span>
          <span class="summary-value price">¥{{ order.totalAmount?.toFixed(2) || '0.00' }}</span>
        </div>
      </div>
    </div>

    <div class="action-buttons">
      <button class="action-btn secondary" @click="goToContact">联系客服</button>
      <button class="action-btn primary" @click="goToHome">返回首页</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { orderService } from '../services/orderService'

const route = useRoute()
const router = useRouter()
const order = ref(null)

const goToContact = () => {
  router.push('/contact')
}

const goToHome = () => {
  router.replace('/')
}

onMounted(() => {
  const orderId = route.query.orderId
  if (orderId) {
    order.value = orderService.getOrderById(orderId)
  }
})
</script>

<style scoped>
.order-success-page {
  min-height: 100vh;
  background: var(--bg-secondary);
  display: flex;
  flex-direction: column;
  padding: 40px 20px;
}

.success-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 40px;
}

.success-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--btn-primary), #8F1F17);
  color: var(--white);
  font-size: 44px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  box-shadow: 0 8px 24px rgba(183, 42, 30, 0.25);
}

.success-title {
  font-size: 26px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12px;
  text-align: center;
}

.success-desc {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.7;
  text-align: center;
  max-width: 300px;
  margin-bottom: 32px;
}

.order-summary {
  width: 100%;
  max-width: 360px;
  background: var(--white);
  border-radius: 16px;
  padding: 20px;
}

.summary-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.summary-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.summary-value {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
}

.summary-status {
  font-size: 14px;
  color: var(--accent-wheat);
  font-weight: 600;
}

.divider {
  height: 1px;
  background: var(--border-light);
  margin: 16px 0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.summary-row.total {
  margin-bottom: 0;
  padding-top: 8px;
  border-top: 1px dashed var(--border-light);
}

.summary-row .summary-value.price {
  font-size: 22px;
  font-weight: 700;
  color: var(--btn-primary);
}

.action-buttons {
  display: flex;
  gap: 12px;
  padding-top: 20px;
}

.action-btn {
  flex: 1;
  height: 50px;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 600;
  border: none;
  cursor: pointer;
}

.action-btn.secondary {
  background: var(--white);
  color: var(--text-primary);
  border: 1px solid var(--border-light);
}

.action-btn.primary {
  background: var(--btn-primary);
  color: var(--white);
}

.action-btn:active {
  opacity: 0.8;
}
</style>
