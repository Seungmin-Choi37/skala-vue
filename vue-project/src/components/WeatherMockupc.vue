<script setup>
import { ref, computed, watch, watchEffect } from 'vue'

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

const filteredWeatherList = computed(() => {
  if (!searchQuery.value.trim()) {
    return weatherList.value
  }
  return weatherList.value.filter((item) => item.name.includes(searchQuery.value.trim()))
})

// 기기별 맞춤 점수 산출 및 전문 피드백 생성
const instrumentPrecisionList = computed(() => {
  const instrument = targetInstrument.value

  return filteredWeatherList.value.map((item) => {
    let score = 100
    let issues = []

    if (instrument === '정밀저울') {
      // 마이크로 밸런스: 온도 21~23°C, 습도 45~60%
      if (item.temp < 21) {
        score -= (21 - item.temp) * 5
        issues.push('공기 대류로 인한 미세 중량 요동')
      }
      if (item.temp > 23) {
        score -= (item.temp - 23) * 5
        issues.push('챔버 내부 온도 구배 및 열팽창')
      }
      if (item.humidity < 45) {
        score -= (45 - item.humidity) * 3.5
        issues.push('시료 및 용기 표면 정전기 축적')
      }
      if (item.humidity > 60) {
        score -= (item.humidity - 60) * 3
        issues.push('친수성 시료 표면 흡습 오차')
      }
    } else if (instrument === '분광광도계') {
      // UV-Vis 분광광도계: 온도 18~26°C, 습도 30~65%
      if (item.temp < 18) {
        score -= (18 - item.temp) * 2.5
        issues.push('중수소/텅스텐 램프 파장 불안정')
      }
      if (item.temp > 26) {
        score -= (item.temp - 26) * 3
        issues.push('광전도 검출부 열잡음(암전류) 증가')
      }
      if (item.humidity < 30) {
        score -= (30 - item.humidity) * 1.5
      }
      if (item.humidity > 65) {
        score -= (item.humidity - 65) * 3.5
        issues.push('광학계 미러 및 석영 큐벳 결로 발생')
      }
    } else if (instrument === 'HPLC') {
      // HPLC: 온도 20~25°C, 습도 30~70%
      if (item.temp < 20) {
        score -= (20 - item.temp) * 3
        issues.push('이동상 점도 증가로 컬럼 압력 급상승')
      }
      if (item.temp > 25) {
        score -= (item.temp - 25) * 3.5
        issues.push('이동상 내 기포 발생 및 머무름 시간(RT) 이동')
      }
      if (item.humidity < 30) {
        score -= (30 - item.humidity) * 1.5
      }
      if (item.humidity > 70) {
        score -= (item.humidity - 70) * 2
        issues.push('자동 시료 주입기(Autosampler) 응결 위험')
      }
    }

    score = Math.max(0, Math.min(100, Math.round(score)))

    let statusText = '정밀도 최상 (적합)'
    let statusClass = 'status-good'

    if (score < 70) {
      statusText = `주의 (${issues[0] || '항온항습 조치'})`
      statusClass = 'status-bad'
    } else if (score < 85) {
      statusText = `보통 (${issues[0] || '조건 보정 필요'})`
      statusClass = 'status-warning'
    }

    return {
      ...item,
      precisionScore: score,
      precisionStatus: statusText,
      statusClass: statusClass,
      issueDetails: issues,
    }
  })
})

watch(selectedMessage, (newVal) => {
  if (newVal) {
    console.log(`👁 [watch 감지] 상태 바 문구가 업데이트되었습니다 -> "${newVal}"`)
  }
})

watchEffect(() => {
  console.log(
    `🤖 [watchEffect 자동 호출] 기기 '${targetInstrument.value}' / 검색어 '${searchQuery.value}' 기준으로 재계산되었습니다.`,
  )
})

watch(targetInstrument, (newInstrument) => {
  console.log(`🔬 [기기 변경] 평가 기준이 [${newInstrument}] 전용 사양으로 전환되었습니다.`)
})

const selectCity = (cityName) => {
  selectedMessage.value = `${cityName}이(가) 선택되었습니다.`
}

const showDetail = (item) => {
  const diagnosis =
    item.issueDetails.length > 0
      ? `\n• 환경 진단 요약: ${item.issueDetails.join(', ')}`
      : '\n• 환경 진단 요약: 표준 분석 환경 요건 충족'

  window.alert(
    `[${item.name} 분석 환경 보고서]\n` +
      `• 대상 분석 장비: ${targetInstrument.value}\n` +
      `• 기상 상태: ${item.status}\n` +
      `• 현재 기온: ${item.temp}°C\n` +
      `• 현재 습도: ${item.humidity}%\n` +
      `• 정밀도 지수: ${item.precisionScore}점 (${item.precisionStatus})${diagnosis}`,
  )
}
</script>

<template>
  <div class="weather-container">
    <h2 class="main-title">🧪 화학 분석 기기 환경 & 날씨 모니터링 (Mockup)</h2>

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
        placeholder="검색할 분석소 또는 도시 이름 입력 (예: 서울, 목포)"
        class="search-input"
      />
      <p class="search-preview">검색 중인 도시: {{ searchQuery || '전체' }}</p>
    </div>

    <div class="list-section">
      <div class="section-title">🗺️ 지역별 날씨 및 기기 정밀도 현황</div>

      <div v-if="instrumentPrecisionList.length === 0" class="no-result">
        검색 결과와 일치하는 분석소가 없습니다.
      </div>

      <div
        v-for="weather in instrumentPrecisionList"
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
            <span v-if="weather.temp >= 25" class="badge hot">🔥 고온</span>
            <span v-else class="badge cool">❄️ 저온/적온</span>

            <span class="badge" :class="weather.statusClass">
              {{ weather.precisionScore }}점 - {{ weather.precisionStatus }}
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
  padding: 5px 8px;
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
  border-color: #3b82f6;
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
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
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

.no-result {
  text-align: center;
  padding: 24px 0;
  font-size: 0.85rem;
  color: #94a3b8;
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
