<!-- src/components/SearchBar.vue -->
<template>
  <div class="search-bar-container">
    <div class="instrument-selector">
      <label>대상 기기: </label>
      <select
        :value="targetInstrument"
        @change="$emit('update-instrument', $event.target.value)"
        class="select-box"
      >
        <option value="정밀저울">정밀 저울 (Micro Balance)</option>
        <option value="분광광도계">UV-Vis 분광광도계</option>
        <option value="HPLC">HPLC 크로마토그래피</option>
      </select>
    </div>

    <input
      type="text"
      :value="searchQuery"
      @input="$emit('update-query', $event.target.value)"
      placeholder="검색할 분석소 또는 도시 이름 입력 (예: 서울, 목포)"
      class="search-input"
    />
    <p class="search-preview">검색 중인 도시: {{ searchQuery || '전체' }}</p>
  </div>
</template>

<script setup>
defineProps({
  searchQuery: {
    type: String,
    default: '',
  },
  targetInstrument: {
    type: String,
    default: '정밀저울',
  },
})

defineEmits(['update-query', 'update-instrument'])
</script>

<style scoped>
.search-bar-container {
  display: flex;
  flex-direction: column;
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
</style>
