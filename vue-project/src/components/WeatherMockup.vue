<script setup>
import { ref } from 'vue'

const weatherList = ref([
  { id: 'city_01', name: '서울 분석실', temp: 24, humidity: 45, status: '맑음' },
  { id: 'city_02', name: '수원 연구소', temp: 26, humidity: 82, status: '비' },
  { id: 'city_03', name: '부산 센터', temp: 22, humidity: 55, status: '구름' },
  { id: 'city_04', name: '제주 측정실', temp: 31, humidity: 75, status: '맑음' },
  { id: 'city_05', name: '강릉 분소', temp: 19, humidity: 30, status: '흐림' },
  { id: 'city_06', name: '목포 센터', temp: 23, humidity: 70, status: '비' },
  { id: 'city_07', name: '광주 연구원', temp: 27, humidity: 50, status: '맑음' },
  { id: 'city_08', name: '울산 분석실', temp: 25, humidity: 58, status: '구름' },
])

const targetInstrument = ref('정밀저울')
const searchQuery = ref('')

const handleInput = (event) => {
  searchQuery.value = event.target.value
}

const selectedMessage = ref('분석실 카드를 클릭하거나 검색해 보세요.')

const selectCity = (cityName) => {
  selectedMessage.value = `${cityName}이(가) 선택되었습니다.`
}

// 기기별 독립 판정 로직
const getPrecisionInfo = (temp, humidity, instrument = targetInstrument.value) => {
  let score = 100
  let issueDetails = []

  if (instrument === '정밀저울') {
    // 마이크로 밸런스: 온도 대류 및 정전기/수분 흡습에 극도로 취약
    if (temp < 21) {
      score -= (21 - temp) * 5
      issueDetails.push('대류 기류 발생 주의')
    }
    if (temp > 23) {
      score -= (temp - 23) * 5
      issueDetails.push('열팽창 오차 주의')
    }
    if (humidity < 45) {
      score -= (45 - humidity) * 3.5
      issueDetails.push('정전기 방전 위험(이오나이저 필수)')
    }
    if (humidity > 60) {
      score -= (humidity - 60) * 3
      issueDetails.push('시료 흡습 오차 위험')
    }
  } else if (instrument === '분광광도계') {
    // UV-Vis: 광학계 결로 및 광원 열 드리프트에 민감
    if (temp < 18) {
      score -= (18 - temp) * 2.5
      issueDetails.push('광원 예열 시간 증가')
    }
    if (temp > 26) {
      score -= (temp - 26) * 3
      issueDetails.push('디텍터 암전류 노이즈 증가')
    }
    if (humidity < 30) {
      score -= (30 - humidity) * 1.5
    }
    if (humidity > 65) {
      score -= (humidity - 65) * 3.5
      issueDetails.push('큐벳/미러 결로로 인한 흡광도 왜곡 위험')
    }
  } else if (instrument === 'HPLC') {
    // HPLC: 펌프 압력, 컬럼 점도/분리능, 기포 발생 민감
    if (temp < 20) {
      score -= (20 - temp) * 3
      issueDetails.push('이동상 점도 상승 및 컬럼 압력 증가')
    }
    if (temp > 25) {
      score -= (temp - 25) * 3.5
      issueDetails.push('머무름 시간(RT) 단축 및 분리능 저하')
    }
    if (humidity < 30) {
      score -= (30 - humidity) * 1.5
    }
    if (humidity > 70) {
      score -= (humidity - 70) * 2
      issueDetails.push('시스템 제어부 습기 침투 주의')
    }
  }

  score = Math.max(0, Math.min(100, Math.round(score)))

  let text = '정밀도 최상 (측정 적합)'
  let badgeClass = 'status-good'

  if (score < 70) {
    text = `정밀도 주의 (${issueDetails[0] || '환경 제어 필요'})`
    badgeClass = 'status-bad'
  } else if (score < 85) {
    text = `정밀도 보통 (${issueDetails[0] || '환경 보정 필요'})`
    badgeClass = 'status-warning'
  }

  return { score, text, badgeClass, issueDetails }
}

const showDetail = (weather) => {
  const precision = getPrecisionInfo(weather.temp, weather.humidity)
  const detailText =
    precision.issueDetails.length > 0
      ? `\n• 주요 영향 요인: ${precision.issueDetails.join(', ')}`
      : '\n• 상태 요약: 기기 운용 최적 환경 유지 중'

  window.alert(
    `[${weather.name} - ${targetInstrument.value} 환경 진단]\n` +
      `• 기상 상태: ${weather.status}\n` +
      `• 현재 기온: ${weather.temp}°C\n` +
      `• 현재 습도: ${weather.humidity}%\n` +
      `• 정밀도 지수: ${precision.score}점 (${precision.text})${detailText}`,
  )
}
</script>

<template>
  <div class="weather-container">
    <h2 class="main-title">🧪 과제 1: 날씨 & 화학 분석 기기 정밀도 (Mockup)</h2>

    <div class="search-section">
      <div class="section-title">🔍 도시 검색 및 대상 분석 기기</div>

      <div class="instrument-selector">
        <label>대상 기기: </label>
        <select v-model="targetInstrument" class="select-box">
          <option value="정밀저울">정밀 저울 (Micro Balance)</option>
          <option value="분광광도계">UV-Vis 분광광도계</option>
          <option value="HPLC">HPLC 크로마토그래피</option>
        </select>
      </div>

      <input
        type="text"
        :value="searchQuery"
        @input="handleInput"
        placeholder="검색할 도시 또는 분석소 이름 입력"
        class="search-input"
      />
      <p class="search-preview">검색 중인 도시: {{ searchQuery }}</p>
    </div>

    <div class="list-section">
      <div class="section-title">🗺️ 지역별 날씨 및 정밀도 현황</div>

      <div
        v-for="weather in weatherList"
        :key="weather.id"
        class="weather-card"
        @click="selectCity(weather.name)"
      >
        <div class="card-info">
          <div class="city-name">
            {{ weather.name }} <span class="weather-status">({{ weather.status }})</span>
          </div>
          <div class="env-info">
            <span
              >기온: <strong>{{ weather.temp }}°C</strong></span
            >
            |
            <span
              >습도: <strong>{{ weather.humidity }}%</strong></span
            >
          </div>

          <div class="badge-group">
            <span v-if="weather.temp >= 25" class="badge hot">🔥 고온 주의</span>
            <span v-else class="badge cool">❄️ 저온 주의</span>

            <span
              class="badge"
              :class="getPrecisionInfo(weather.temp, weather.humidity).badgeClass"
            >
              {{ targetInstrument }} {{ getPrecisionInfo(weather.temp, weather.humidity).score }}점
              -
              {{ getPrecisionInfo(weather.temp, weather.humidity).text }}
            </span>
          </div>
        </div>

        <button class="detail-btn" @click.stop="showDetail(weather)">상세보기</button>
      </div>
    </div>

    <div class="status-bar">
      {{ selectedMessage }}
    </div>
  </div>
</template>

<style scoped>
.weather-container {
  max-width: 680px;
  width: 100%;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: #333;
}

.main-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 20px;
  color: #1e293b;
  padding-bottom: 12px;
  border-bottom: 1px solid #f1f5f9;
}

.section-title {
  font-size: 0.95rem;
  font-weight: 600;
  margin-bottom: 10px;
  color: #334155;
  display: flex;
  align-items: center;
  gap: 4px;
}

.search-section {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
}

.instrument-selector {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 0.85rem;
}

.select-box {
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  outline: none;
  font-size: 0.85rem;
}

.search-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  box-sizing: border-box;
  font-size: 0.9rem;
  background-color: #ffffff;
}

.search-input:focus {
  outline: none;
  border-color: #94a3b8;
}

.search-preview {
  font-size: 0.85rem;
  color: #64748b;
  margin-top: 8px;
  margin-bottom: 0;
}

.list-section {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
}

.weather-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 14px 18px;
  margin-top: 10px;
  cursor: pointer;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.weather-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
}

.city-name {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1e293b;
}

.weather-status {
  font-size: 0.85rem;
  font-weight: normal;
  color: #64748b;
}

.env-info {
  font-size: 0.82rem;
  color: #64748b;
  margin: 4px 0 6px;
}

.badge-group {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.badge {
  display: inline-block;
  font-size: 0.75rem;
  padding: 3px 8px;
  border-radius: 4px;
  font-weight: 500;
}

.badge.hot {
  background-color: #fee2e2;
  color: #ef4444;
}

.badge.cool {
  background-color: #e0f2fe;
  color: #0284c7;
}

.status-good {
  background-color: #dcfce7;
  color: #15803d;
}

.status-warning {
  background-color: #fef9c3;
  color: #854d0e;
}

.status-bad {
  background-color: #fee2e2;
  color: #b91c1c;
}

.detail-btn {
  padding: 6px 14px;
  font-size: 0.85rem;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  color: #334155;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
  white-space: nowrap;
}

.detail-btn:hover {
  background-color: #f8fafc;
}

.status-bar {
  padding: 12px;
  background-color: #ecfdf5;
  color: #059669;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 500;
  border-radius: 6px;
}
</style>
