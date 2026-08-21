<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const CG_API_KEY = import.meta.env.VITE_COINGECKO_API_KEY

const presetLabs = [
  { name: '도쿄 첨단소재연구소', city: 'Tokyo', country: '일본 (JPY)', currency: 'jpy' },
  { name: '보스턴 바이오랩', city: 'Boston', country: '미국 (USD)', currency: 'usd' },
  { name: '뮌헨 화학연구원', city: 'Munich', country: '독일 (EUR)', currency: 'eur' },
  { name: '런던 국립분석센터', city: 'London', country: '영국 (GBP)', currency: 'gbp' },
]

const selectedLab = ref(presetLabs[0])
const weatherData = ref(null)
const exchangeData = ref(null)
const isLoading = ref(false)

const fetchGlobalData = async (lab) => {
  selectedLab.value = lab
  isLoading.value = true

  try {
    const weatherPromise = axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        q: lab.city,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr',
      },
    })

    const exchangePromise = axios.get('https://api.coingecko.com/api/v3/simple/price', {
      headers: {
        'x-cg-demo-api-key': CG_API_KEY,
      },
      params: {
        ids: 'tether',
        vs_currencies: 'krw,usd,jpy,eur,gbp',
      },
    })

    const [weatherRes, exchangeRes] = await Promise.all([weatherPromise, exchangePromise])

    weatherData.value = {
      temp: Math.round(weatherRes.data.main.temp),
      feelsLike: Math.round(weatherRes.data.main.feels_like),
      humidity: weatherRes.data.main.humidity,
      status: weatherRes.data.weather[0].description,
      wind: `${weatherRes.data.wind.speed} m/s`,
    }

    const rates = exchangeRes.data.tether
    const krwPerUsd = rates.krw
    const targetCurrency = lab.currency.toLowerCase()
    const targetPerUsd = rates[targetCurrency] || 1

    let calculatedRate = krwPerUsd / targetPerUsd
    let unitLabel = `1 ${lab.currency.toUpperCase()}`

    if (targetCurrency === 'jpy') {
      calculatedRate = calculatedRate * 100
      unitLabel = '100 JPY'
    }

    exchangeData.value = {
      label: unitLabel,
      rate: Math.round(calculatedRate).toLocaleString(),
    }
  } catch (error) {
    console.error('글로벌 데이터 로드 실패:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchGlobalData(presetLabs[0])
})
</script>

<template>
  <div class="global-container">
    <div class="card-box">
      <div class="card-title">🌐 글로벌 거점 연구소 선택</div>
      <div class="preset-btn-group">
        <button
          v-for="lab in presetLabs"
          :key="lab.city"
          :class="['preset-btn', { active: selectedLab.city === lab.city }]"
          @click="fetchGlobalData(lab)"
        >
          {{ lab.name }}
        </button>
      </div>
    </div>

    <div class="card-box">
      <div class="card-header">
        <div class="card-title">📍 {{ selectedLab.name }} ({{ selectedLab.country }})</div>
        <span class="sync-badge">실시간 동기화</span>
      </div>

      <div v-if="isLoading" class="loading-box">실시간 데이터 분석 중...</div>

      <div v-else-if="weatherData && exchangeData" class="data-grid">
        <div class="grid-item">
          <div class="item-label">현지 기온</div>
          <div class="item-value text-blue">
            {{ configStore.convertTemp(weatherData.temp) }}{{ configStore.unitSymbol }}
          </div>
          <div class="item-sub">
            체감 {{ configStore.convertTemp(weatherData.feelsLike) }}{{ configStore.unitSymbol }}
          </div>
        </div>

        <div class="grid-item">
          <div class="item-label">기상 현황</div>
          <div class="item-value">{{ weatherData.status }}</div>
          <div class="item-sub">습도 {{ weatherData.humidity }}% | 풍속 {{ weatherData.wind }}</div>
        </div>

        <div class="grid-item">
          <div class="item-label">실시간 환율 (CoinGecko)</div>
          <div class="item-value text-green">
            {{ exchangeData.label }} = {{ exchangeData.rate }}원
          </div>
          <div class="item-sub">원화(KRW) 환산 기준</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.global-container {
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

.sync-badge {
  font-size: 11px;
  color: #16a34a;
  background: #dcfce7;
  padding: 3px 8px;
  border-radius: 4px;
  font-weight: 600;
}

.preset-btn-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.preset-btn {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  transition: all 0.2s;
}

.preset-btn:hover {
  background: #e2e8f0;
}

.preset-btn.active {
  background: #0284c7;
  border-color: #0284c7;
  color: #ffffff;
}

.loading-box {
  text-align: center;
  padding: 24px 0;
  font-size: 13px;
  color: #94a3b8;
}

.data-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  text-align: center;
}

.grid-item {
  background: #f8fafc;
  padding: 14px 8px;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}

.item-label {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 4px;
}

.item-value {
  font-size: 15px;
  font-weight: 700;
  color: #334155;
}

.item-sub {
  font-size: 11px;
  color: #94a3b8;
  margin-top: 4px;
}

.text-blue {
  color: #0284c7;
}

.text-green {
  color: #16a34a;
}
</style>
