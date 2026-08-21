<script setup>
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <div class="unit-toggler">
    <span class="unit-text">날씨단위: {{ configStore.unitLabel }}</span>
    <button class="btn-toggle" @click="configStore.toggleUnit">단위변경</button>
  </div>
</template>

<style scoped>
.unit-toggler {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #475569;
}

.unit-text {
  font-size: 12px;
  color: #64748b;
}

.btn-toggle {
  background-color: #1e3a8a;
  color: #ffffff;
  border: none;
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-toggle:hover {
  background-color: #1d4ed8;
}
</style>
