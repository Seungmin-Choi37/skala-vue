import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // 👇 여기 server 설정을 추가하거나 수정해 주세요.
  server: {
    port: 5173, // 포트를 5173으로 지정
    strictPort: true, // 5173 포트가 이미 사용 중이어도 다른 포트로 자동 변경되지 않도록 강제
  },
})
