<script setup>
import { RouterLink, RouterView } from 'vue-router'
import UnitToggler from './components/UnitToggler.vue'
</script>

<template>
  <div class="app-layout">
    <div class="container">
      <!-- 상단 헤더 및 네비게이션 -->
      <header class="app-header">
        <h1 class="logo">⛅ 종합실습: Axios & 날씨 모니터링</h1>

        <div class="nav-bar-wrapper">
          <nav class="nav-tabs">
            <RouterLink to="/" class="nav-item" active-class="active">
              📊 날씨 대시보드
            </RouterLink>
            <RouterLink to="/about" class="nav-item" active-class="active">
              ℹ️ 서비스 소개
            </RouterLink>
            <RouterLink to="/stats" class="nav-item" active-class="active">
              📈 통계 요약
            </RouterLink>
            <RouterLink to="/global" class="nav-item" active-class="active">
              🌐 해외 연구소
            </RouterLink>
          </nav>

          <!-- 단위 변경 컴포넌트 -->
          <UnitToggler />
        </div>
      </header>

      <!-- 화면 렌더링 영역 -->
      <main class="content-area">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style>
html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  background-color: #f1f5f9;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  color: #334155;
}

#app {
  max-width: 100% !important;
  width: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  display: block !important;
}
</style>

<style scoped>
.app-layout {
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 32px 16px;
  box-sizing: border-box;
}

.container {
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.app-header {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 20px 24px 0 24px;
}

.logo {
  margin: 0 0 16px 0;
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
}

.nav-bar-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 4px;
  gap: 8px;
  flex-wrap: wrap;
}

.nav-tabs {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.nav-item {
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  padding: 8px 4px;
  position: relative;
  transition: color 0.2s;
  display: flex;
  align-items: center;
  white-space: nowrap;
}

.nav-item:hover {
  color: #0284c7;
}

.nav-item.active {
  color: #0284c7;
  font-weight: 700;
}

.nav-item.active::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #0284c7;
}

.content-area {
  width: 100%;
}
</style>
