<template>
  <div class="order-form">
    <div class="form-section">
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
    </div>

    <div class="form-section">
      <h3 class="section-title">备注</h3>
      <div class="form-group">
        <textarea v-model="form.remark" placeholder="选填，如有特殊要求请在此说明" rows="2"></textarea>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  name: '',
  phone: '',
  address: '',
  remark: ''
})

defineExpose({
  form
})
</script>

<style scoped>
.order-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-section {
  background: var(--white);
  padding: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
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
  padding: 12px;
  border: 1px solid var(--border-light);
  border-radius: 8px;
  font-size: 14px;
  background: var(--bg-secondary);
  outline: none;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: var(--btn-primary);
}
</style>
