<!-- src/components/WeatherChild.vue -->
<template>
  <div class="weather-child-container">
    <div v-if="weatherList.length === 0" class="no-result">
      검색 결과와 일치하는 분석소가 없습니다.
    </div>

    <WeatherCard
      v-for="weather in weatherList"
      :key="weather.id"
      :weather="weather"
      @select-card="$emit('select-city', $event)"
      @click-detail="$emit('show-detail', $event)"
    />
  </div>
</template>

<script setup>
import WeatherCard from './WeatherCard.vue'

defineProps({
  weatherList: {
    type: Array,
    required: true,
    default: () => [],
  },
})

defineEmits(['select-city', 'show-detail'])
</script>

<style scoped>
.weather-child-container {
  display: flex;
  flex-direction: column;
}

.no-result {
  text-align: center;
  padding: 24px 0;
  font-size: 0.85rem;
  color: #94a3b8;
}
</style>
