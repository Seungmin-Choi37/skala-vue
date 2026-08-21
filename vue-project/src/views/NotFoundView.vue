<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="notfound-card">
    <div class="icon-group">☀️❓</div>
    <h2 class="title">페이지를 찾을 수 없습니다.</h2>
    <p class="desc">요청하신 주소가 존재하지 않거나,<br />아직 개발되지 않았습니다.</p>
    <button class="btn-pill" @click="router.push('/')">날씨 메인으로 이동</button>
  </div>
</template>

<style scoped>
.notfound-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 48px 24px;
  text-align: center;
}

.icon-group {
  font-size: 48px;
  margin-bottom: 16px;
}

.title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  color: #1e293b;
}

.desc {
  font-size: 13px;
  color: #64748b;
  line-height: 1.5;
  margin-bottom: 24px;
}

.btn-pill {
  background-color: #0284c7;
  color: white;
  border: none;
  padding: 10px 24px;
  font-size: 13px;
  font-weight: 600;
  border-radius: 9999px;
  cursor: pointer;
}

.btn-pill:hover {
  background-color: #0369a1;
}
</style>
