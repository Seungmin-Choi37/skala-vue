<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import { useConfigStore } from '@/stores/configStore'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

// 분석소 ID 매핑 딕셔너리
const cityMap = {
  seoul: { name: '서울 분석실', query: 'Seoul' },
  suwon: { name: '수원 연구소', query: 'Suwon' },
  busan: { name: '부산 센터', query: 'Busan' },
  daejeon: { name: '대전 나노랩', query: 'Daejeon' },
  incheon: { name: '인천 바이오랩', query: 'Incheon' },
}

const targetCity = ref(null)
const weatherDetail = ref(null)
const isLoading = ref(true)
const isError = ref(false)

const fetchCityWeather = async () => {
  const cityId = route.params.id
  targetCity.value = cityMap[cityId] || { name: cityId, query: cityId }

  try {
    isLoading.value = true
    isError.value = false

    const res = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        q: targetCity.value.query,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr',
      },
    })

    const data = res.data
    weatherDetail.value = {
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      tempMin: Math.round(data.main.temp_min),
      tempMax: Math.round(data.main.temp_max),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: data.wind.speed,
      status: data.weather[0].description,
      icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
    }
  } catch (err) {
    console.error('상세 날씨 조회 실패:', err)
    isError.value = true
  } finally {
    isLoading.value = false
  }
}

const goBack = () => {
  router.push('/')
}

onMounted(() => {
  fetchCityWeather()
})
</script>

<template>
  <div class="detail-container">
    <div class="card-box">
      <div class="card-header">
        <h2 class="card-title">
          📊 {{ targetCity?.name || '지역별' }} 실시간 기상 관측 정보 (API)
        </h2>
      </div>

      <!-- 로딩 상태 -->
      <div v-if="isLoading" class="state-box">기상 데이터를 불러오는 중입니다...</div>

      <!-- 에러 상태 -->
      <div v-else-if="isError || !weatherDetail" class="state-box error">
        해당 분석소의 기상 데이터를 찾을 수 없습니다.
      </div>

      <!-- 정상 출력 -->
      <div v-else class="detail-content">
        <div class="weather-summary">
          <img :src="weatherDetail.icon" :alt="weatherDetail.status" class="weather-icon" />
          <div class="main-temp">
            <span class="temp-val"
              >{{ configStore.convertTemp(weatherDetail.temp) }}{{ configStore.unitSymbol }}</span
            >
            <span class="status-desc"
              >{{ weatherDetail.status }} (체감 {{ configStore.convertTemp(weatherDetail.feelsLike)
              }}{{ configStore.unitSymbol }})</span
            >
          </div>
        </div>

        <div class="grid-details">
          <div class="detail-item">
            <span class="label">최저 / 최고 기온</span>
            <span class="val">
              {{ configStore.convertTemp(weatherDetail.tempMin) }}{{ configStore.unitSymbol }} /
              {{ configStore.convertTemp(weatherDetail.tempMax) }}{{ configStore.unitSymbol }}
            </span>
          </div>
          <div class="detail-item">
            <span class="label">현재 습도</span>
            <span class="val">{{ weatherDetail.humidity }}%</span>
          </div>
          <div class="detail-item">
            <span class="label">대기압</span>
            <span class="val">{{ weatherDetail.pressure }} hPa</span>
          </div>
          <div class="detail-item">
            <span class="label">풍속</span>
            <span class="val">{{ weatherDetail.windSpeed }} m/s</span>
          </div>
        </div>
      </div>

      <div class="btn-wrapper">
        <button class="back-btn" @click="goBack">← 메인 대시보드로 돌아가기</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-box {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 24px;
}

.card-header {
  border-bottom: 1px solid #f1f5f9;
  padding-bottom: 16px;
  margin-bottom: 20px;
}

.card-title {
  font-size: 16px;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}

.state-box {
  text-align: center;
  padding: 40px 0;
  font-size: 14px;
  color: #64748b;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px dashed #cbd5e1;
}

.state-box.error {
  color: #ef4444;
}

.weather-summary {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 20px;
}

.weather-icon {
  width: 64px;
  height: 64px;
}

.main-temp {
  display: flex;
  flex-direction: column;
}

.temp-val {
  font-size: 26px;
  font-weight: 800;
  color: #0369a1;
}

.status-desc {
  font-size: 13px;
  color: #0284c7;
  font-weight: 600;
}

.grid-details {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.detail-item {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 14px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.label {
  font-size: 13px;
  color: #64748b;
}

.val {
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;
}

.btn-wrapper {
  margin-top: 10px;
}

.back-btn {
  background-color: #0f172a;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 10px 18px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.back-btn:hover {
  background-color: #334155;
}
</style>
