<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { dynamicRoutes } from '../router/routes/dynamic-routes'
import {useMenuStore} from '../store/menu'
const route = useRoute()
const menuStore = useMenuStore()
const navigationLinks = menuStore.menuList.map((item) => ({
  label: item.meta.menuTitle || item.meta.title,
  badge: item.meta.badge,
  to: {name:item.name},
}))

const pageTitle = computed(() => route.meta.title || '人员管理')
</script>

<template>
  <div class="app-shell">
    <aside class="app-sidebar">
      <div class="sidebar-brand">
        <p class="sidebar-caption">Wangshu Console</p>
        <h1>望舒自学程序开发</h1>
        <p class="sidebar-description">
          面向人员、项目、任务与协作流程的后台管理工作台。
        </p>
      </div>

      <nav class="sidebar-nav">
        <RouterLink
          v-for="link in navigationLinks"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          active-class="is-active"
        >
          <span class="nav-badge">{{ link.badge }}</span>
          <span>{{ link.label }}</span>
        </RouterLink>
      </nav>
    </aside>

    <div class="app-main">
      <!-- <header class="app-header">
        <div class="header-main">
          <p class="header-label">当前页面</p>
          <h2>{{ pageTitle }}</h2>
          <p class="header-subtitle">
            典型后台管理系统布局，左侧为一级菜单，右侧为业务内容区。
          </p>
        </div>
        <div class="header-actions">
          <div class="status-card">
            <span class="status-dot"></span>
            <div>
              <p class="status-label">系统状态</p>
              <strong>运行正常</strong>
            </div>
          </div>
          <RouterLink class="login-link" to="/login">查看登录页</RouterLink>
        </div>
      </header> -->

      <main class="app-content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  background: linear-gradient(135deg, #eef4ff 0%, #f8fafc 45%, #eef2ff 100%);
}

.app-sidebar {
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding: 32px 22px 24px;
  background:
    linear-gradient(180deg, rgba(9, 20, 47, 0.96) 0%, rgba(15, 23, 42, 0.98) 100%);
  color: #e2e8f0;
  border-right: 1px solid rgba(148, 163, 184, 0.16);
  box-shadow: 18px 0 45px rgba(15, 23, 42, 0.14);
}

.sidebar-brand h1,
.app-header h2 {
  margin: 0;
}

.sidebar-caption,
.header-label,
.sidebar-description,
.sidebar-footer-label,
.sidebar-footer-text,
.header-subtitle,
.status-label {
  margin: 0;
}

.sidebar-caption,
.header-label,
.sidebar-footer-label,
.status-label {
  color: #94a3b8;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.sidebar-brand {
  display: grid;
  gap: 10px;
}

.sidebar-brand h1 {
  font-size: 28px;
  line-height: 1.2;
}

.sidebar-description {
  color: #cbd5e1;
  line-height: 1.7;
}

.sidebar-nav {
  display: grid;
  gap: 10px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 18px;
  color: #cbd5e1;
  background: rgba(30, 41, 59, 0.78);
  border: 1px solid rgba(148, 163, 184, 0.08);
  transition:
    transform 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.nav-link:hover {
  transform: translateX(4px);
  background: rgba(51, 65, 85, 0.95);
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.18);
}

.nav-link.is-active {
  background: linear-gradient(135deg, #f97316, #fb7185);
  color: #fff7ed;
}

.nav-badge {
  width: 34px;
  height: 34px;
  display: inline-grid;
  place-items: center;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.1);
  font-weight: 700;
}

.sidebar-footer {
  margin-top: auto;
  padding: 18px;
  border-radius: 22px;
  background: rgba(15, 118, 110, 0.14);
  border: 1px solid rgba(45, 212, 191, 0.18);
}

.sidebar-footer strong {
  display: block;
  margin-top: 6px;
}

.sidebar-footer-text {
  margin-top: 8px;
  color: #cbd5e1;
  line-height: 1.7;
}

.app-main {
  padding: 24px 28px;
}

.app-header {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  padding: 26px 30px;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(148, 163, 184, 0.18);
  backdrop-filter: blur(18px);
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.08);
}

.header-main {
  display: grid;
  gap: 8px;
}

.app-header h2 {
  font-size: 30px;
  color: #0f172a;
}

.header-subtitle {
  color: #64748b;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.status-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.18);
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #10b981;
  box-shadow: 0 0 0 6px rgba(16, 185, 129, 0.12);
}

.login-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 18px;
  border-radius: 16px;
  background: #0f172a;
  color: #f8fafc;
}

.app-content {
  padding-top: 22px;
}

@media (max-width: 960px) {
  .app-shell {
    grid-template-columns: 1fr;
  }

  .app-sidebar {
    border-right: none;
    border-bottom: 1px solid rgba(148, 163, 184, 0.2);
  }

  .app-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .header-actions {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
  }

  .login-link {
    width: 100%;
  }
}
</style>
