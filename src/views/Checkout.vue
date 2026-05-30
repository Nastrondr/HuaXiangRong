<template>
  <div class="checkout-page">
    <PageHeader title="确认订单" />

    <div class="checkout-content">
      <!-- 订单商品确认 -->
      <div class="order-items">
        <h3 class="section-title">订单商品</h3>
        <div class="items-list">
          <div v-for="item in cartItems" :key="item.productId" class="order-item">
            <img :src="item.image" class="item-image" :alt="item.name" />
            <div class="item-info">
              <h4 class="item-name">{{ item.name }}</h4>
              <p class="item-specs">{{ item.specifications }}</p>
              <div class="item-bottom">
                <span class="item-price">¥{{ item.price.toFixed(2) }}</span>
                <span class="item-quantity">× {{ item.quantity }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="order-total-row">
          <span class="row-label">商品金额</span>
          <span class="row-value">¥{{ cartTotal.toFixed(2) }}</span>
        </div>
        <div class="order-total-row">
          <span class="row-label">运费</span>
          <span class="row-value">¥0.00</span>
        </div>
        <div class="divider"></div>
        <div class="order-total-row final">
          <span class="row-label">实付金额</span>
          <span class="row-value final">¥{{ cartTotal.toFixed(2) }}</span>
        </div>
      </div>

      <!-- 收货信息表单 -->
      <div class="address-section">
        <h3 class="section-title">收货信息</h3>
        <div class="form-group">
          <label>收货人</label>
          <input v-model="form.name" type="text" placeholder="请输入收货人姓名" />
        </div>
        <div class="form-group">
          <label>手机号</label>
          <input v-model="form.phone" type="tel" placeholder="请输入手机号码" />
        </div>
        <div class="form-group">
          <label>收货地址</label>
          <textarea v-model="form.address" placeholder="请输入详细收货地址" rows="2"></textarea>
        </div>
        <div class="form-group">
          <label>备注（选填）</label>
          <textarea v-model="form.remark" placeholder="如有特殊要求请在此说明" rows="2"></textarea>
        </div>
      </div>

      <!-- 配送与付款提示 -->
      <div class="notice-section">
        <div class="notice-icon">💡</div>
        <p class="notice-text">当前为人工确认订单模式。提交后，客服将与你确认付款与配送信息。</p>
      </div>
    </div>

    <div class="bottom-spacing"></div>

    <!-- 提交订单按钮 -->
    <div class="submit-bar safe-area-bottom">
      <div class="submit-left">
        <div class="submit-label">实付金额</div>
        <div class="submit-price">¥{{ cartTotal.toFixed(2) }}</div>
      </div>
      <button class="submit-btn" @click="submitOrder" :disabled="submitting">
        {{ submitting ? '提交中...' : '提交订单' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cartStore'
import { orderService } from '../services/orderService'
import PageHeader from '../components/PageHeader.vue'

const router = useRouter()
const cartStore = useCartStore()

const cartItems = cartStore.cartItems
const cartTotal = cartStore.cartTotal
const submitting = ref(false)

const form = ref({
  name: '',
  phone: '',
  address: '',
  remark: ''
})

const validate = () => {
  if (!form.value.name.trim()) {
    alert('请输入收货人姓名')
    return false
  }
  if (!form.value.phone.trim()) {
    alert('请输入手机号码')
    return false
  }
  if (!form.value.address.trim()) {
    alert('请输入收货地址')
    return false
  }
  const phoneReg = /^1[3-9]\d{9}$/
  if (!phoneReg.test(form.value.phone)) {
    alert('请输入正确的手机号码')
    return false
  }
  return true
}

const submitOrder = async () => {
  if (!validate()) return
  if (cartItems.value.length === 0) {
    alert('购物车是空的')
    return
  }

  submitting.value = true
  try {
    const orderData = {
      items: JSON.parse(JSON.stringify(cartItems.value)),
      customerName: form.value.name,
      phone: form.value.phone,
      address: form.value.address,
      remark: form.value.remark,
      totalAmount: cartTotal.value
    }
    const order = await orderService.createOrder(orderData)
    cartStore.clearCart()
    router.replace({ path: '/order-success', query: { orderId: order.orderId } })
  } catch (error) {
    alert('订单提交失败，请重试')
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.checkout-page {
  min-height: 100vh;
  padding-bottom: 100px;
}

.checkout-content {
  padding-bottom: 20px;
}

.order-items,
.address-section {
  background: var(--white);
  padding: 20px 16px;
  margin-bottom: 12px;
}

.section-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 16px;
}

.order-item {
  display: flex;
  gap: 12px;
}

.item-image {
  width: 70px;
  height: 70px;
  border-radius: 10px;
  object-fit: cover;
  background: var(--bg-secondary);
  flex-shrink: 0;
}

.item-info {
  flex: 1;
}

.item-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
  line-height: 1.3;
}

.item-specs {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.item-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.item-price {
  font-size: 17px;
  font-weight: 700;
  color: var(--btn-primary);
}

.item-quantity {
  font-size: 14px;
  color: var(--text-secondary);
}

.order-total-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.order-total-row.final {
  margin-bottom: 0;
}

.row-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.row-value {
  font-size: 15px;
  color: var(--text-primary);
}

.row-value.final {
  font-size: 22px;
  font-weight: 700;
  color: var(--btn-primary);
}

.divider {
  height: 1px;
  background: var(--border-light);
  margin: 12px 0;
}

.form-group {
  margin-bottom: 16px;
}

.form-group:last-child {
  margin-bottom: 0;
}

.form-group label {
  display: block;
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid var(--border-light);
  border-radius: 12px;
  font-size: 15px;
  background: var(--bg-secondary);
  outline: none;
  font-family: inherit;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: var(--btn-primary);
  background: var(--white);
}

.notice-section {
  background: var(--white);
  padding: 16px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  border-radius: 12px;
  margin: 0 16px;
}

.notice-icon {
  font-size: 20px;
  flex-shrink: 0;
  margin-top: 2px;
}

.notice-text {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.bottom-spacing {
  height: 20px;
}

.submit-bar {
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

.submit-left {
  display: flex;
  flex-direction: column;
}

.submit-label {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 2px;
}

.submit-price {
  font-size: 26px;
  font-weight: 700;
  color: var(--btn-primary);
}

.submit-btn {
  padding: 0 40px;
  height: 48px;
  border-radius: 24px;
  background: var(--btn-primary);
  color: var(--white);
  border: none;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.submit-btn:active:not(:disabled) {
  opacity: 0.8;
}
</style>
