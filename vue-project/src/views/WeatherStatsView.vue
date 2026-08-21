<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

const airQuality = ref(null)
const aqiLabels = ['', '매우 좋음', '좋음', '보통', '나쁨', '매우 나쁨']

const fetchAirPollution = async () => {
  try {
    const res = await axios.get('https://api.openweathermap.org/data/2.5/air_pollution', {
      params: {
        lat: 37.5683,
        lon: 126.9778,
        appid: API_KEY,
      },
    })
    const data = res.data.list[0]
    airQuality.value = {
      aqi: data.main.aqi,
      pm2_5: data.components.pm2_5,
      pm10: data.components.pm10,
      no2: data.components.no2,
    }
  } catch (err) {
    console.error('대기오염 API 조회 실패:', err)
  }
}

const randomQuote = ref('')
const quoteLoading = ref(false)

const fetchRandomQuote = async () => {
  quoteLoading.value = true
  try {
    const res = await axios.get('https://api.adviceslip.com/advice')
    randomQuote.value = res.data.slip.advice
  } catch (err) {
    console.error('명언 API 실패:', err)
    randomQuote.value = '실패는 배움의 또 다른 과정입니다.'
  } finally {
    quoteLoading.value = false
  }
}

onMounted(() => {
  fetchAirPollution()
  fetchRandomQuote()
})
</script>

<template>
  <div class="stats-container">
    <div class="card-box">
      <div class="card-header">
        <span class="card-title">🌿 서울 분석실 대기질 (Air Pollution API)</span>
        <span v-if="airQuality" class="aqi-badge">AQI: {{ aqiLabels[airQuality.aqi] }}</span>
      </div>
      <div v-if="airQuality" class="grid-3">
        <div class="stat-box">
          <div class="label">초미세먼지 (PM2.5)</div>
          <div class="val">{{ airQuality.pm2_5 }} ㎍/㎥</div>
        </div>
        <div class="stat-box">
          <div class="label">미세먼지 (PM10)</div>
          <div class="val">{{ airQuality.pm10 }} ㎍/㎥</div>
        </div>
        <div class="stat-box">
          <div class="label">이산화질소 (NO₂)</div>
          <div class="val">{{ airQuality.no2 }} ppb</div>
        </div>
      </div>
    </div>

    <div class="card-box">
      <div class="card-header">
        <span class="card-title">⚙️ 분석 기기 최적 기준 환경 요약</span>
        <span class="unit-badge">단위: {{ configStore.unitLabel }}</span>
      </div>
      <div class="grid-3">
        <div class="stat-box">
          <div class="label">정밀저울 적정 기온</div>
          <div class="val">{{ configStore.convertTemp(22) }}{{ configStore.unitSymbol }}</div>
        </div>
        <div class="stat-box">
          <div class="label">HPLC 적정 기온</div>
          <div class="val">{{ configStore.convertTemp(23) }}{{ configStore.unitSymbol }}</div>
        </div>
        <div class="stat-box">
          <div class="label">표준 허용 습도</div>
          <div class="val">50% ± 10%</div>
        </div>
      </div>
    </div>

    <div class="card-box">
      <div class="card-header">
        <span class="card-title">💡 연구원을 위한 오늘의 한마디</span>
        <button class="refresh-btn" :disabled="quoteLoading" @click="fetchRandomQuote">
          새로고침
        </button>
      </div>
      <blockquote class="quote-text">"{{ randomQuote || '명언을 불러오는 중...' }}"</blockquote>
    </div>
  </div>
</template>

<style scoped>
.stats-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-box {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.card-title {
  font-size: 15px;
  font-weight: 700;
  color: #1e293b;
}

.aqi-badge,
.unit-badge {
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 4px;
  font-weight: 600;
}

.aqi-badge {
  color: #0284c7;
  background: #e0f2fe;
}

.unit-badge {
  color: #475569;
  background: #f1f5f9;
}

.refresh-btn {
  font-size: 12px;
  padding: 4px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  text-align: center;
}

.stat-box {
  background: #f8fafc;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}

.label {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 4px;
}

.val {
  font-size: 15px;
  font-weight: 700;
  color: #0284c7;
}

.quote-text {
  margin: 0;
  font-style: italic;
  color: #475569;
  font-size: 14px;
  line-height: 1.6;
  border-left: 4px solid #0284c7;
  padding-left: 12px;
}
</style>
