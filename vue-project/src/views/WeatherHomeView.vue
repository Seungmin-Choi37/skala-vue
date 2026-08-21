<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
import WeatherCard from '@/components/WeatherCard.vue'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

const instruments = ['정밀 저울 (Micro Balance)', '분광광도계 (Spectrophotometer)', 'HPLC']
const selectedInstrument = ref(instruments[0])
const searchKeyword = ref('')
const weatherList = ref([])
const isLoading = ref(false)

const defaultCities = [
  { id: 'seoul', name: '서울 분석실', query: 'Seoul' },
  { id: 'suwon', name: '수원 연구소', query: 'Suwon' },
  { id: 'busan', name: '부산 센터', query: 'Busan' },
  { id: 'daejeon', name: '대전 나노랩', query: 'Daejeon' },
  { id: 'incheon', name: '인천 바이오랩', query: 'Incheon' },
]

const fetchAllWeatherData = async () => {
  isLoading.value = true
  try {
    const promises = defaultCities.map((city) =>
      axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
          q: city.query,
          appid: API_KEY,
          units: 'metric',
          lang: 'kr',
        },
      }),
    )

    const responses = await Promise.all(promises)

    weatherList.value = responses.map((res, index) => ({
      id: defaultCities[index].id,
      name: defaultCities[index].name,
      cityName: defaultCities[index].query,
      temp: Math.round(res.data.main.temp),
      humidity: res.data.main.humidity,
      status: res.data.weather[0].description,
    }))
  } catch (error) {
    console.error('날씨 데이터를 가져오는 중 오류 발생:', error)
  } finally {
    isLoading.value = false
  }
}

const evaluateAccuracy = (item, instrument) => {
  let score = 10
  const issues = []

  if (instrument === '정밀 저울 (Micro Balance)') {
    if (item.temp < 20) {
      score -= (20 - item.temp) * 2
      issues.push('챔버 저온 주의')
    }
    if (item.temp > 24) {
      score -= (item.temp - 24) * 2
      issues.push('챔버 열팽창 주의')
    }
    if (item.humidity > 60) {
      score -= (item.humidity - 60) * 1.5
      issues.push('정전기/흡습 주의')
    }
  } else if (instrument === '분광광도계 (Spectrophotometer)') {
    if (item.temp < 15 || item.temp > 30) {
      score -= 3
      issues.push('광원 파장 드리프트 주의')
    }
    if (item.humidity > 65) {
      score -= (item.humidity - 65) * 3.5
      issues.push('광학계 결로 주의')
    }
  } else if (instrument === 'HPLC') {
    if (item.temp < 20) {
      score -= (20 - item.temp) * 3
      issues.push('컬럼 압력 상승 주의')
    }
    if (item.temp > 25) {
      score -= (item.temp - 25) * 3.5
      issues.push('RT 이동/기포 주의')
    }
    if (item.humidity > 70) {
      score -= (item.humidity - 70) * 2
      issues.push('오토샘플러 응결 주의')
    }
  }

  score = Math.max(0, Math.min(10, Math.round(score)))
  return { score, issues }
}

const filteredWeatherList = computed(() => {
  return weatherList.value
    .filter(
      (item) =>
        item.name.includes(searchKeyword.value) ||
        item.cityName.toLowerCase().includes(searchKeyword.value.toLowerCase()),
    )
    .map((item) => {
      const evaluation = evaluateAccuracy(item, selectedInstrument.value)
      return {
        ...item,
        score: evaluation.score,
        issues: evaluation.issues,
      }
    })
})

onMounted(() => {
  fetchAllWeatherData()
})
</script>

<template>
  <div class="home-container">
    <div class="search-card">
      <div class="section-title">🔍 도시 검색 및 대상 분석 기기</div>

      <div class="control-row">
        <label for="instrument-select">대상 기기:</label>
        <select id="instrument-select" v-model="selectedInstrument" class="custom-select">
          <option v-for="inst in instruments" :key="inst" :value="inst">
            {{ inst }}
          </option>
        </select>
      </div>

      <div class="input-wrapper">
        <input
          v-model="searchKeyword"
          type="text"
          class="custom-input"
          placeholder="검색할 분석소 또는 도시 이름 입력 (예: 서울, 수원)"
        />
      </div>

      <div class="search-status">검색 중인 도시: {{ searchKeyword ? searchKeyword : '전체' }}</div>
    </div>

    <div class="list-card">
      <div class="section-title">🗺️ 실시간 기상 & 정밀도 현황</div>

      <div v-if="isLoading" class="loading-state">실시간 기상 데이터 분석 중...</div>

      <div v-else-if="filteredWeatherList.length > 0" class="card-list">
        <WeatherCard
          v-for="item in filteredWeatherList"
          :key="item.id"
          :item="item"
          :selected-instrument="selectedInstrument"
        />
      </div>

      <div v-else class="empty-state">일치하는 연구소 또는 도시가 없습니다.</div>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.search-card,
.list-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 20px;
}

.section-title {
  font-size: 15px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 14px;
}

.control-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 600;
  color: #475569;
}

.custom-select {
  padding: 6px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 13px;
  color: #334155;
  background-color: #fff;
  outline: none;
}

.custom-select:focus {
  border-color: #0284c7;
}

.input-wrapper {
  margin-bottom: 8px;
}

.custom-input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 13px;
  box-sizing: border-box;
  outline: none;
}

.custom-input:focus {
  border-color: #0284c7;
}

.search-status {
  font-size: 12px;
  color: #64748b;
}

.card-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.loading-state,
.empty-state {
  text-align: center;
  padding: 30px 0;
  font-size: 13px;
  color: #94a3b8;
}
</style>
