import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useConfigStore = defineStore('config', () => {
  const unit = ref('celsius') // 'celsius' | 'fahrenheit' | 'kelvin'

  const unitSymbol = computed(() => {
    if (unit.value === 'fahrenheit') return '°F'
    if (unit.value === 'kelvin') return 'K'
    return '°C'
  })

  const unitLabel = computed(() => {
    if (unit.value === 'fahrenheit') return '화씨(°F)'
    if (unit.value === 'kelvin') return '절대온도(K)'
    return '섭씨(°C)'
  })

  function toggleUnit() {
    if (unit.value === 'celsius') {
      unit.value = 'fahrenheit'
    } else if (unit.value === 'fahrenheit') {
      unit.value = 'kelvin'
    } else {
      unit.value = 'celsius'
    }
  }

  function convertTemp(celsiusVal) {
    if (unit.value === 'fahrenheit') {
      return Math.round((celsiusVal * 9) / 5 + 32)
    }
    if (unit.value === 'kelvin') {
      return Math.round((celsiusVal + 273.15) * 10) / 10
    }
    return celsiusVal
  }

  return {
    unit,
    unitSymbol,
    unitLabel,
    toggleUnit,
    convertTemp,
  }
})
