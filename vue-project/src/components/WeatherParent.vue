<!-- src/components/WeatherParent.vue -->
<template>
  <div class="weather-container">
    <h2 class="main-title">🧪 과제 1: 날씨 & 화학 분석 기기 정밀도 (Mockup)</h2>

    <!-- 1. 검색 및 기기 선택 섹션 -->
    <BaseDashboardCard title="🔍 도시 검색 및 대상 분석 기기">
      <SearchBar
        :search-query="searchQuery"
        :target-instrument="targetInstrument"
        @update-query="handleInput"
        @update-instrument="handleInstrumentChange"
      />
    </BaseDashboardCard>

    <!-- 2. 분석소 목록 섹션 -->
    <BaseDashboardCard title="🗺️ 지역별 날씨 및 정밀도 현황">
      <WeatherChild
        :weather-list="instrumentPrecisionList"
        @select-city="selectCity"
        @show-detail="showDetail"
      />
    </BaseDashboardCard>

    <!-- 3. 하단 상태 바 -->
    <div class="status-bar">
      {{ selectedMessage }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, watchEffect } from 'vue'
import BaseDashboardCard from './BaseDashboardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatherChild from './WeatherChild.vue'

// 원본 데이터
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
const selectedMessage = ref('분석실 카드를 클릭하거나 검색해 보세요.')

// 이벤트 핸들러
const handleInput = (query) => {
  searchQuery.value = query
}

const handleInstrumentChange = (instrument) => {
  targetInstrument.value = instrument
}

const selectCity = (cityName) => {
  selectedMessage.value = `${cityName}이(가) 선택되었습니다.`
}

// 검색 필터링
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

// 감시자(Watchers)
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

// 상세 모달/알림창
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
