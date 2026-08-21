<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="card-box">
    <div class="card-title">ℹ️ 서비스 소개</div>
    <p class="desc">
      본 앱은 Vue 3, Pinia, Vue Router 및 OpenWeatherMap API 기반의 화학 분석 장비 환경 모니터링
      시스템입니다.
    </p>
    <ul class="features">
      <li>OpenWeatherMap API를 통한 8개 분석소 실시간 데이터 동기화</li>
      <li>Pinia 전역 스토어를 통한 3단계 단위 변환 (섭씨 / 화씨 / 켈빈)</li>
      <li>장비(정밀저울, UV-Vis, HPLC)별 환경 적합성 실시간 정밀도 산출</li>
    </ul>
    <button class="btn-primary" @click="router.push('/')">대시보드 홈으로 이동</button>
  </div>
</template>

<style scoped>
.card-box {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 24px;
}

.card-title {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 16px;
  color: #1e293b;
}

.desc {
  font-size: 14px;
  color: #475569;
  line-height: 1.6;
}

.features {
  font-size: 13px;
  color: #64748b;
  margin: 16px 0 24px 0;
  padding-left: 20px;
  line-height: 2;
}

.btn-primary {
  width: 100%;
  padding: 10px;
  background-color: #0284c7;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
}

.btn-primary:hover {
  background-color: #0369a1;
}
</style>
