<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="not-found">
    <section class="not-found-card">
      <p class="status-code">404</p>
      <h1>页面不存在</h1>
      <p>你可以回到首页，或者检查一下访问路径是不是写错了。</p>
      <RouterLink class="back-link" to="/home">返回首页</RouterLink>
    </section>
  </div>
</template>

<style scoped>
.not-found {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
}

.not-found-card {
  width: min(100%, 560px);
  padding: 40px;
  border-radius: 28px;
  text-align: center;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.2);
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.08);
}

.status-code,
.not-found-card h1,
.not-found-card p {
  margin: 0;
}

.status-code {
  font-size: 64px;
  font-weight: 800;
  color: #ef4444;
}

.not-found-card h1 {
  margin-top: 8px;
  color: #0f172a;
}

.not-found-card p {
  margin-top: 12px;
  color: #475569;
}

.back-link {
  display: inline-flex;
  margin-top: 20px;
  padding: 10px 16px;
  border-radius: 999px;
  background: #0f172a;
  color: #fff;
}
</style>
