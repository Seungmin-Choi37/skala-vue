<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  selectedInstrument: {
    type: String,
    default: '정밀 저울 (Micro Balance)',
  },
})

const router = useRouter()
const configStore = useConfigStore()

// 선택된 기기 및 기상 조건에 따른 실시간 과학적 정밀도 평가
const accuracyResult = computed(() => {
  let score = 10
  const issues = []
  const temp = props.item.temp
  const humidity = props.item.humidity
  const instrument = props.selectedInstrument

  if (instrument === '정밀 저울 (Micro Balance)') {
    if (temp < 20) {
      score -= (20 - temp) * 2
      issues.push('챔버 저온 수축 주의')
    }
    if (temp > 24) {
      score -= (temp - 24) * 2
      issues.push('챔버 열팽창 주의')
    }
    if (humidity > 60) {
      score -= (humidity - 60) * 1.5
      issues.push('흡습 및 정전기 주의')
    }
  } else if (instrument === '분광광도계 (Spectrophotometer)') {
    if (temp > 26) {
      score -= (temp - 26) * 2.5
      issues.push('검출기 열잡음/광원 과열')
    }
    if (temp < 18) {
      score -= (18 - temp) * 2
      issues.push('광원 파장 안정화 지연')
    }
    if (humidity > 70) {
      score -= (humidity - 70) * 1.5
      if (temp < 20) {
        issues.push('광학 렌즈 결로 주의')
      } else {
        issues.push('고습 광산란/시료 증발')
      }
    }
  } else if (instrument === 'HPLC') {
    if (temp < 20) {
      score -= (20 - temp) * 3
      issues.push('컬럼 내 압력 상승')
    }
    if (temp > 25) {
      score -= (temp - 25) * 3.5
      issues.push('이동상 기포/RT 이동')
    }
    if (humidity > 70) {
      score -= (humidity - 70) * 2
      issues.push('오토샘플러 응결 주의')
    }
  }

  score = Math.max(0, Math.min(10, Math.round(score)))
  return { score, issues }
})

// 상태 텍스트
const scoreText = computed(() => {
  const { score, issues } = accuracyResult.value
  const issueText = issues.length > 0 ? issues[0] : '환경 관리 요망'

  if (score >= 9) return `${score}점 - 매우 안정`
  if (score >= 7) return `${score}점 - 양호`
  if (score >= 5) return `${score}점 - 주의 (${issueText})`
  return `${score}점 - 위험 (${issueText})`
})

// 기온 태그
const tempTag = computed(() => {
  if (props.item.temp >= 28) return { label: '🔥 고온', class: 'tag-hot' }
  if (props.item.temp <= 5) return { label: '❄️ 저온', class: 'tag-cold' }
  return null
})

const goToDetail = () => {
  router.push(`/weather/${props.item.id}`)
}
</script>

<template>
  <div class="weather-card">
    <div class="card-main">
      <div class="header-line">
        <span class="city-name">{{ item.name }}</span>
        <span class="weather-status">({{ item.status }})</span>
      </div>

      <div class="info-line">
        기온: <strong>{{ configStore.convertTemp(item.temp) }}{{ configStore.unitSymbol }}</strong>
        <span class="divider">|</span>
        습도: <strong>{{ item.humidity }}%</strong>
      </div>

      <div class="badge-line">
        <span v-if="tempTag" :class="['tag-badge', tempTag.class]">
          {{ tempTag.label }}
        </span>
        <span class="score-badge">
          {{ scoreText }}
        </span>
      </div>
    </div>

    <button class="detail-btn" @click="goToDetail">상세보기</button>
  </div>
</template>

<style scoped>
.weather-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.card-main {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.header-line {
  display: flex;
  align-items: center;
  gap: 6px;
}

.city-name {
  font-size: 15px;
  font-weight: 700;
  color: #1e293b;
}

.weather-status {
  font-size: 13px;
  color: #64748b;
}

.info-line {
  font-size: 13px;
  color: #475569;
}

.info-line strong {
  color: #1e293b;
}

.divider {
  margin: 0 6px;
  color: #cbd5e1;
}

.badge-line {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  flex-wrap: wrap;
}

.tag-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
}

.tag-hot {
  background-color: #fee2e2;
  color: #ef4444;
}

.tag-cold {
  background-color: #e0f2fe;
  color: #0284c7;
}

.score-badge {
  font-size: 11px;
  font-weight: 600;
  background-color: #fef2f2;
  color: #dc2626;
  padding: 2px 8px;
  border-radius: 4px;
}

.detail-btn {
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s;
}

.detail-btn:hover {
  background-color: #f8fafc;
  border-color: #94a3b8;
  color: #0f172a;
}
</style>
