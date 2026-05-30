<template>
  <div class="profile-page">
    <PageHeader title="我的" :show-back="false" />

    <div class="profile-content page-padding">
      <div class="user-card">
        <div class="avatar-section">
          <AppIcon name="profile" variant="circle" :size="64" />
          <div class="user-info">
            <h3 class="user-name">游客</h3>
            <p class="user-tip">登录与会员功能将在后续小程序版本开放</p>
          </div>
        </div>
      </div>

      <div class="menu-section">
        <div class="menu-item" @click="handleMenuClick('orders')">
          <AppIcon name="profile" variant="soft" :size="20" />
          <span class="menu-text">我的订单</span>
          <span class="menu-arrow">›</span>
        </div>
        <div class="menu-item" @click="handleMenuClick('address')">
          <AppIcon name="profile" variant="soft" :size="20" />
          <span class="menu-text">收货地址</span>
          <span class="menu-arrow">›</span>
        </div>
        <div class="menu-item" @click="handleMenuClick('coupons')">
          <AppIcon name="gift" variant="soft" :size="20" />
          <span class="menu-text">优惠券</span>
          <span class="menu-arrow">›</span>
        </div>
        <div class="menu-item" @click="goToContact">
          <AppIcon name="contact" variant="soft" :size="20" />
          <span class="menu-text">联系客服</span>
          <span class="menu-arrow">›</span>
        </div>
        <div class="menu-item" @click="handleMenuClick('repurchase')">
          <AppIcon name="products" variant="soft" :size="20" />
          <span class="menu-text">再次购买</span>
          <span class="menu-arrow">›</span>
        </div>
      </div>

      <div class="notice-section">
        <AppIcon name="profile" variant="soft" :size="20" />
        <div class="notice-text">
          <p>当前H5 MVP版本暂不接真实登录</p>
          <p>订单由客服人工确认</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'

const router = useRouter()

const handleMenuClick = (type) => {
  alert(`${type === 'orders' ? '我的订单' : type === 'address' ? '收货地址' : type === 'coupons' ? '优惠券' : '再次购买'}功能开发中，敬请期待！`)
}

const goToContact = () => {
  router.push('/contact')
}
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  padding-bottom: 80px;
}

.profile-content {
  padding-top: 20px;
  padding-bottom: 20px;
}

.user-card {
  background: var(--white);
  padding: 24px 16px;
  border-radius: 16px;
  margin-bottom: 12px;
}

.avatar-section {
  display: flex;
  gap: 16px;
  align-items: center;
}

.user-info {
  flex: 1;
  min-width: 0;
}

.user-name {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.user-tip {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.menu-section {
  background: var(--white);
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 12px;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid var(--border-light);
  cursor: pointer;
  transition: background 0.2s;
  gap: 12px;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:active {
  background: var(--bg-secondary);
}

.menu-text {
  flex: 1;
  font-size: 15px;
  color: var(--text-primary);
}

.menu-arrow {
  font-size: 18px;
  color: var(--text-secondary);
}

.notice-section {
  background: rgba(214, 166, 83, 0.1);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.notice-text {
  flex: 1;
}

.notice-text p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}
</style>
