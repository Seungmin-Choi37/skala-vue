# SKALA Full-Stack Engineering - Frontend-framework: Vue.js 실습 및 학습 기술 문서

---

## 목차

1. [개발 환경 구축 (Development Environment)](#1-개발-환경-구축-development-environment)
2. [Modern JavaScript](#2-modern-javascript)
3. [Getting Started with Vue.js](#3-getting-started-with-vuejs)
4. [Vue Syntax](#4-vue-syntax)
5. [Composition API](#5-composition-api)
6. [Vue Components](#6-vue-components)
7. [Vue Router](#7-vue-router)
8. [Pinia](#8-pinia)
9. [Axios](#9-axios)
10. [UI Libraries (Element Plus & PrimeVue)](#10-ui-libraries-element-plus--primevue)
11. [Vite Build & Deployment](#11-vite-build--deployment)
12. [Hands on 실습 발전 과정 및 소스코드 명세](#12-hands-on-실습-발전-과정-및-소스코드-명세)

---

## 1. 개발 환경 구축 (Development Environment)

### 1.1 WSL2 및 Ubuntu 설치 (Windows)

```bash
wsl --install
wsl --install -d Ubuntu
```

### 1.2 Node.js 및 Fast Node Manager (fnm) 설치

Ubuntu Linux 환경에서 fnm을 설치하고 Node.js LTS 버전을 설정합니다.

```bash
sudo apt update
sudo apt install unzip -y
curl -fsSL https://fnm.vercel.app/install | bash
source ~/.bashrc
fnm install --lts
node -v
npm -v
```

### 1.3 VS Code 확장 프로그램

- Vue (Official)
- ESLint
- Prettier - Code formatter
- WSL (Windows 사용 시)
- Vite 플러그인 Vue DevTools (vite-plugin-vue-devtools)

### 1.4 API 테스트 도구

- Postman

---

## 2. Modern JavaScript

### 2.1 let vs const vs var

- var: 함수 레벨 스코프, 재선언 가능, 재할당 가능, 호이스팅 시 undefined 초기화.
- let: 블록 레벨 스코프({}), 재선언 불가능, 재할당 가능, TDZ(Temporal Dead Zone) 발생.
- const: 블록 레벨 스코프({}), 재선언 불가능, 재할당 불가능, TDZ 발생.

### 2.2 Arrow Function (화살표 함수)

- 본문 코드가 한 줄이면 return 문 생략 가능: `const sum = (num1, num2) => num1 + num2;`
- 매개변수가 1개이면 소괄호 생략 가능: `const pow = x => x * x;`
- 함수를 매개변수(콜백)로 전달 가능.

### 2.3 Template Literals (템플릿 리터럴)

- Backtick(\`) 기호를 사용하여 문자열 선언.
- `${변수명}` 또는 `${연산식}`을 통한 동적 주입.
- 개행 문자(\n) 없이 줄바꿈 보존.

### 2.4 Destructuring Assignment (구조분해 할당)

- Object Destructuring Assignment: key를 기준으로 매칭하여 추출 (`const { name, age } = user;`).
- Array Destructuring Assignment: 인덱스 순서를 기준으로 대칭 할당 (`const [latitude, longitude] = coords;`).

### 2.5 Spread Operator (...) & Rest 문법 (...)

- Spread Operator: 배열 병합, 배열 복사(얕은 복사), 객체 복사 및 속성 덮어쓰기(Override), 함수 인수 전개.
- Rest 문법: 구조분해 할당에서 남은 속성을 묶어 보존(`const { name, ...restInfo } = employee;`), 함수의 나머지 매개변수 수집.

### 2.6 Promise & async / await

- Promise의 3가지 상태: Pending (대기), Fulfilled (이행/성공), Rejected (거부/실패).
- Promise Chains: `.then()`, `.catch()`, `.finally()`.
- async: 함수가 항상 Promise를 반환하도록 선언.
- await: 비동기 작업이 끝날 때까지 대기 (반드시 async 함수 내부에서 사용, try / catch 에러 처리).

### 2.7 Array Methods & Object 명세

- Array Methods: `find()`, `findIndex()`, `includes()`, `flat()`, `at()`, `toReversed()`, `toSorted()`, `toSpliced()`.
- Object: 단축 속성명 (Property Shorthand), 계산된 속성명 (Computed Property), 메서드 축약 표현 (Method Shorthand), `Object.keys()`, `Object.values()`, `Object.entries()`.
- Optional Chaining (`?.`): null 또는 undefined 참조 시 에러 없이 undefined 반환.
- Nullish Coalescing Operator (`??`): 좌항이 null 또는 undefined일 때만 우항의 기본값 반환 (0, 빈 문자열 "" 보존).

---

## 3. Getting Started with Vue.js

### 3.1 Vue.js 개요 및 특징

- 사용자 인터페이스(UI) 구축을 위한 점진적 프론트엔드 프레임워크.
- 간결한 문법, 반응형 데이터 바인딩, 컴포넌트 기반, 가상 DOM(Virtual DOM).

### 3.2 MVVM (Model-View-ViewModel) 패턴

- Model: 비즈니스 데이터 및 JavaScript 객체 (ref, reactive 데이터, REST API 응답 데이터).
- View: 사용자 화면 인터페이스, DOM 구조 및 스타일 (<template>, <style>).
- ViewModel: View와 Model 사이의 중재자. Vue.js 엔진과 <script>가 DOM Listeners와 Data Bindings를 가동하여 중개.

### 3.3 Virtual DOM

- 실제 브라우저 DOM 조작 비용(Reflow, Repaint)을 줄이기 위한 메모리상의 가상 DOM.
- Batch 처리를 통해 여러 번의 데이터 변화를 모아 단 한 번만 실제 DOM에 반영.

### 3.4 SPA (Single Page Application) vs MPA (Multi Page Application)

- SPA: 서버로부터 오직 단 하나의 index.html을 받아온 후 JavaScript로 필요한 부분만 부분 렌더링 (CSR 방식).
- MPA: 사용자가 요청할 때마다 서버에서 새 HTML 페이지를 전송하여 전체 페이지를 새로고침 (SSR 방식).

---

## 4. Vue Syntax

### 4.1 프로젝트 디렉터리 구조

- index.html: 어플리케이션 진입점 (Entry Point, `<div id="app"></div>`).
- package.json: 프로젝트 메타정보, 스크립트 명령어, 의존성 라이브러리 목록.
- vite.config.js: Vite 빌드 엔진 설정 파일.
- public/: 정적(static) 파일 폴더.
- src/: 실제 소스코드 작업 공간 (main.js, App.vue, assets/, components/, router/, stores/, views/).

### 4.2 SFC (Single File Component) 3단 구조

- `<script setup>`: 데이터, 함수 등 기능 로직 작성.
- `<template>`: HTML 화면 구조 작성.
- `<style scoped>`: 컴포넌트 전용 CSS 작성 (scoped 속성으로 적용 범위 제한).

### 4.3 Text Interpolation 및 Vue Directive

- Text Interpolation (보간법): `{{ 변수명 }}` 및 JavaScript 표현식 지원.
- v-html: HTML 콘텐츠 주입 (XSS 보안 주의).
- v-text: 텍스트 콘텐츠 업데이트.
- v-bind (`:`): 태그 속성에 자바스크립트 값 동적 연결 (`:class`, `:style`, Same-name shorthand `:id`).
- v-if / v-else-if / v-else vs v-show:
  - v-if: 조건에 따라 실제 DOM 파괴 및 생성.
  - v-show: CSS display: none 조작 (화면 전환이 빈번할 때 사용).
- v-for: 배열 및 객체 반복 렌더링 (반드시 고유한 `:key` 바인딩).
- v-pre: 템플릿 컴파일 무시.
- v-cloak: 데이터 바인딩 완료 전까지 콧수염 괄호 노출 방지 (`[v-cloak] { display: none !important; }`).
- v-once: 최초 1회만 렌더링 후 고정.
- v-memo: 지정한 조건 변수가 변경될 때만 업데이트.

### 4.4 이벤트 핸들링 (v-on, `@`)

- Inline Handler 및 Method Handler.
- `$event`를 통한 JavaScript Event Object 수신 (`e.target`, `e.clientX`, `e.clientY` 등).
- Event Modifier:
  - 공통: `.prevent` (기본 동작 방지), `.stop` (이벤트 버블링 차단), `.once` (1회 실행), `.self` (자신 클릭 시만 실행).
  - 키보드: `.enter`, `.tab`, `.delete`, `.esc`, `.space`, `.up`, `.down`.
  - 시스템: `.ctrl`, `.alt`, `.shift`, `.meta`, `.exact`.

### 4.5 폼 데이터 바인딩 (v-model)

- 양방향 데이터 바인딩 (`:value` + `@input` 결합).
- Form 요소 매핑: input, textarea, checkbox (단일 Boolean / 다중 Array), radio, select.
- v-model Modifiers: `.lazy` (@change 시점 반영), `.number` (Number 자동 형변환), `.trim` (공백 제거), Modifier Chaining.

---

## 5. Composition API

### 5.1 Options API vs Composition API

- Options API: data, methods, computed 등 옵션 상자 기반 분리 (Vue 2 레거시).
- Composition API: 함수 기반으로 관련 데이터와 로직을 한곳에 묶어 작성 (<script setup>, Vue 3 표준).

### 5.2 Reactive State

- `ref()`: 기본형 및 참조형 데이터를 반응형 상태로 선언. `<script setup>`에서는 `.value`로 접근, `<template>`에서는 자동 언래핑.
- `reactive()`: 객체/배열 전용 반응형 상태. 구조분해 할당이나 통째 재할당 시 반응성 단절 주의.
- 기타 함수: `readonly()`, `shallowRef()`, `toRef()`, `toRefs()`, `unref()`, `isRef()`.

### 5.3 Computed & Watchers

- `computed()`: 의존하는 반응형 데이터 변경 시 자동 재계산 및 캐싱 (Caching). 읽기 전용 Computed Ref 반환.
- `watch()`: 감시 대상을 지정하여 변경 전/후 값(newVal, oldVal)을 콜백으로 수신.
  - Multi-Source Watch: 배열 형태로 여러 변수 동시 감시 (`watch([a, b], ([newA, newB], [oldA, oldB]) => {})`).
  - Deep Watch: 객체/배열 내부 속성 감시 (`{ deep: true }`).
  - 특정 속성 감시: `watch(() => user.value.age, (newAge, oldAge) => {})`.
- `watchEffect()`: 감시 대상을 지정하지 않고 내부에서 접근한 반응형 데이터를 자동 감지. 최초 1회 즉시 실행.

---

## 6. Vue Components

### 6.1 Component 기반 아키텍처

- 부품 단위로 UI를 만들고 조립하는 방식 (Encapsulation, Reusability, Tree Structure).
- 컴포넌트 등록: Local Registration (import 후 사용) 및 Global Registration (`app.component()`).

### 6.2 Component 연동: Props Down & Emits Up

- Props (`defineProps()`):
  - 부모가 자식에게 전달하는 읽기 전용(ReadOnly) 데이터 (부모 -> 자식).
  - camelCase 정의 및 템플릿의 kebab-case 바인딩 매핑.
  - Type, `required`, `default` (배열/객체는 화살표 함수 `() => []`, `() => ({})` 형태), `validator` 유효성 검사.
- Emits (`defineEmits()`):
  - 자식 컴포넌트에서 부모 컴포넌트로 사용자 정의 이벤트 및 Payload 데이터 전달 (자식 -> 부모).
  - kebab-case 이벤트명 권장.

### 6.3 Component Slot

- Default Slot: `<slot><p>기본값</p></slot>` 형태로 부모가 전달한 HTML 마크업 주입.
- Named Slot: 여러 개의 슬롯 위치를 이름으로 지정 (`<slot name="header">`, `<template v-slot:header>` 또는 `<template #header>`).
- Scoped Slot: 자식 컴포넌트의 데이터를 `<slot :text="message">`로 부모에게 전달하여 렌더링 (`v-slot="slotBag"`).

### 6.4 Provide & Inject

- 컴포넌트 계층이 깊을 때 발생하는 Props Drilling을 방지하기 위해 조상 컴포넌트에서 `provide('key', value)`하고 하손 컴포넌트에서 `inject('key')`로 직접 수신.

### 6.5 Lifecycle Hooks

- `setup()`: 컴포넌트 인스턴스 생성 및 반응형 변수/함수 초기화.
- `onMounted()`: DOM 마운트 완료 후 호출 (DOM 조작, 초기 API 호출 적기).
- `onUpdated()`: 반응형 데이터 변경으로 DOM 업데이트 완료 후 호출.
- `onUnmounted()`: 컴포넌트가 DOM에서 제거된 후 호출 (타이머 해제, 리소스 청소).

---

## 7. Vue Router

### 7.1 Vue Router 기본

- SPA에서 URL 주소(Path)에 매칭되는 컴포넌트를 가상 DOM 상에서 교체해 주는 공식 라우팅 라이브러리.
- `createRouter()` 및 `createWebHistory()` 생성.
- `src/main.js`에서 `app.use(router)` 등록.
- `<RouterLink to="...">`: 브라우저 새로고침을 막고 URL만 변경하는 내비게이션 태그 (`active-class="active"` 지원).
- `<RouterView />`: 매칭된 페이지 컴포넌트가 렌더링되는 위치.
- `views/` 폴더: RouterView에 매핑되는 페이지 단위 컴포넌트 보관.

### 7.2 useRoute() & Dynamic Route Matching

- `useRoute()`: 현재 활성화된 라우트 정보 객체(`route.params`, `route.query`, `route.path`, `route.name`).
- Dynamic Route Matching: 동적 세그먼트 (`path: '/weather/:cityId'`).
- Query String: URL 뒤 물음표 파라미터 (`route.query.search`).

### 7.3 useRouter() & Programmatic Navigation

- `useRouter()`: 라우터 인스턴스 접근.
- `router.push('/path')` (히스토리 추가 이동), `router.replace('/path')` (히스토리 대체 이동), `router.go(-1)` (이전 페이지 이동).

### 7.4 Navigation Guard & Catch-all Route

- Global Navigation Guard (`router.beforeEach((to, from, next) => {})`): 페이지 이동 전 권한 검사 및 강제 리다이렉트.
- Catch-all Route (`path: '/:pathMatch(.*)*'`): 정의되지 않은 경로 접근 시 NotFoundView로 매핑.

---

## 8. Pinia

### 8.1 Pinia 개요

- Vue 3의 공식 중앙 집중식 전역 상태(State) 관리 라이브러리.
- `createPinia()` 생성 및 `src/main.js`에서 `app.use(createPinia())` 등록.

### 8.2 Store의 3대 핵심 구성 요소 (`defineStore()`)

- state: 전역 반응형 데이터 변수 (`ref()`).
- getters: 원본 state를 기반으로 가공된 계산 변수 (`computed()`).
- actions: state를 변경하는 핸들러 함수 및 비동기 통신 함수.

### 8.3 Store 사용 및 구조분해 할당 주의점

- `const store = useConfigStore()`로 인스턴스 가동.
- Store의 state와 getters를 구조분해 할당할 때는 반응성 유실을 방지하기 위해 `storeToRefs(store)`를 사용.

### 8.4 단위 변환 전역 스토어 (`configStore.js`)

섭씨(celsius), 화씨(fahrenheit), 절대온도(kelvin) 3단계 단위 변환 로직을 전역 스토어로 관리합니다.

```javascript
// src/stores/configStore.js
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useConfigStore = defineStore("config", () => {
  const unit = ref("celsius");

  const unitLabel = computed(() => {
    if (unit.value === "fahrenheit") return "화씨 (°F)";
    if (unit.value === "kelvin") return "절대온도 (K)";
    return "섭씨 (°C)";
  });

  const unitSymbol = computed(() => {
    if (unit.value === "fahrenheit") return "°F";
    if (unit.value === "kelvin") return "K";
    return "°C";
  });

  const convertTemp = (celsiusTemp) => {
    if (celsiusTemp === undefined || celsiusTemp === null) return 0;
    if (unit.value === "fahrenheit")
      return Math.round((celsiusTemp * 9) / 5 + 32);
    if (unit.value === "kelvin") return Math.round(celsiusTemp + 273.15);
    return celsiusTemp;
  };

  function toggleUnit() {
    if (unit.value === "celsius") unit.value = "fahrenheit";
    else if (unit.value === "fahrenheit") unit.value = "kelvin";
    else unit.value = "celsius";
  }

  return { unit, unitLabel, unitSymbol, convertTemp, toggleUnit };
});
```

---

## 9. Axios

### 9.1 HTTP & REST API

- HTTP Methods: GET (조회), POST (생성), PUT/PATCH (수정), DELETE (삭제).
- REST API 설계: 주소(URI)는 명사로 구성하고 행위는 HTTP Method로 대체.
- JSONPlaceholder: 가상 REST API 테스트 서비스.

### 9.2 Fetch API vs Axios

- Axios는 JSON 응답 데이터 자동 변환(`response.data`), 4xx/5xx 에러 자동 reject, `axios.create` 인스턴스 생성, 인터셉터(interceptors) 지원.

### 9.3 다중 외부 REST API 연동 명세

실습 프로젝트에서 연동한 4대 외부 REST API 통신 파이프라인:

1. **OpenWeatherMap Current Weather API**: 전국 8대 분석소 실시간 날씨 데이터 병렬 호출 (`Promise.all`).
2. **OpenWeatherMap Air Pollution API**: 서울 분석실 위경도 기반 대기오염 지수(AQI, PM2.5, PM10, NO2) 조회.
3. **CoinGecko Simple Price API**: 글로벌 거점 연구소(도쿄, 보스턴, 뮌헨, 런던) 국가별 실시간 환율(KRW, JPY, EUR, GBP) 환산.
4. **Advice Slip API**: 연구원을 위한 실시간 명언 조회.

---

## 10. UI Libraries (Element Plus & PrimeVue)

### 10.1 UI 라이브러리 개요 및 전역 등록

- Element Plus 및 PrimeVue 컴포넌트를 활용하여 반응형 대시보드 레이아웃과 데이터 뷰를 구성했습니다.

### 10.2 실습 프로젝트 적용 컴포넌트 명세

- Card: `<Card class="p-card-custom">`
- Tag: `<Tag severity="success" value="실시간 동기화" />`
- Button: `<Button label="새로고침" icon="pi pi-refresh" size="small" />`
- Skeleton: `<Skeleton height="5rem" />` (비동기 데이터 로딩 스켈레톤 UI)
- Feedback: `ElMessage`, `ElMessageBox`, `v-loading`

---

## 11. Vite Build & Deployment

### 11.1 코드 품질 관리 (ESLint & Prettier)

- ESLint: ECMAScript 정적 코드 분석 도구로 문법 오류, 미사용 변수(`no-unused-vars`), 엄격한 비교(`eqeqeq`) 점검 (`npm run lint`).
- Prettier: 코드의 들여쓰기(`tabWidth: 2`), 따옴표(`singleQuote: true`), 세미콜론 생략(`semi: false`) 등 시각적 스타일 자동 정렬 (`npm run format`).

### 11.2 환경 변수 (Environment Variables)

- `.env.local` 및 `.env.production` 파일 생성.
- `VITE_OPENWEATHER_API_KEY`, `VITE_COINGECKO_API_KEY` 등 클라이언트로 노출할 환경 변수는 반드시 `VITE_` 접두사 사용 (`import.meta.env.VITE_...`).

### 11.3 Bundling & Build

- `npm run build` 실행 시 Rollup 엔진이 소스코드를 컴파일 및 번들링하여 `dist/` 폴더에 정적 HTML, JS, CSS 자산 생성.
- 생성된 `dist/` 폴더를 정적 웹 호스팅(Vercel, Netlify, GitHub Pages) 서버에 업로드하여 배포.

---

## 12. Hands on 실습 발전 과정 및 소스코드 명세

### 12.1 Step 1: Weather Mockup (단일 컴포넌트 실습)

- **파일명**: `WeatherMockup.vue`
- **구현 내용**: `ref()`, `v-for`, `v-if`, `v-model`, `:value`/`@input`, `@click.stop`을 활용하여 8개 분석소(서울, 수원, 부산, 제주, 강릉, 목포, 광주, 울산)의 정적 데이터 렌더링 및 화학 분석 장비 3종(정밀저울, UV-Vis, HPLC) 독립 정밀도 판정 알고리즘(`getPrecisionInfo`) 구현.

### 12.2 Step 2: Weather Composition (반응형 상태 분리)

- **파일명**: `WeatherMockupc.vue`
- **구현 내용**:
  - `filteredWeatherList`: `computed()`를 활용한 도시 이름 실시간 검색 필터링.
  - `instrumentPrecisionList`: `computed()`를 활용한 장비별 온·습도 허용 범위 채점 및 상태 클래스(`status-good`, `status-warning`, `status-bad`) 실시간 산출.
  - `watch(selectedMessage)`, `watch(targetInstrument)`, `watchEffect()`를 통한 상태 추적 및 콘솔 로깅.

### 12.3 Step 3: Weather Component (4단 컴포넌트 모듈화)

- **컴포넌트 구조**:
  - `WeatherParent.vue`: 원본 반응형 상태 및 비즈니스 로직 총괄 관제탑.
  - `BaseDashboardCard.vue`: `<slot>` 기반의 공통 외곽 레이아웃 카드.
  - `SearchBar.vue`: 대상 기기 선택(`select`) 및 도시 검색(`input`) (Props: `searchQuery`, `targetInstrument` / Emits: `update-query`, `update-instrument`).
  - `WeatherChild.vue`: 리스트 컨테이너 및 검색 결과 없음(`v-if="weatherList.length === 0"`) 안내.
  - `WeatherCard.vue`: 개별 분석소 카드 UI (Props: `weather` / Emits: `select-card`, `click-detail` with `@click.stop`).

### 12.4 Step 4: Weather Router & Store (SPA, Pinia, Multi-View 완성)

- **컴포넌트 및 라우팅 구조**:
  - `App.vue`: 헤더 로고, 4대 네비게이션 탭(`<RouterLink to="..." active-class="active">`), 우측 `UnitToggler.vue`, 메인 콘텐츠 영역(`<RouterView />`).
  - `UnitToggler.vue`: `useConfigStore()`와 연동하여 섭씨/화씨/절대온도 단위 변경 버튼 제공.
  - `views/WeatherHomeView.vue`: 8개 분석소에 대한 OpenWeatherMap API 병렬 비동기 호출(`Promise.all`) 및 실시간 정밀도 대시보드 렌더링.
  - `views/WeatherDetailView.vue`: `:cityId` 동적 세그먼트를 `useRoute()`로 수신하여 해당 분석소의 실시간 기온, 체감온도, 습도, 풍속, 기압 상세 관측 정보 렌더링.
  - `views/WeatherAboutView.vue`: 시스템 소개 및 주요 기능 명세 안내 페이지.
  - `views/WeatherStatsView.vue`: 서울 대기질(AQI) API, 기기 최적 기준 환경 요약, 명언(Advice Slip) API를 PrimeVue Card로 렌더링.
  - `views/WeatherGlobalView.vue`: 글로벌 4대 거점 연구소(도쿄, 보스턴, 뮌헨, 런던)의 현지 기상 및 CoinGecko 실시간 환율 연동 렌더링.
  - `views/NotFoundView.vue`: 정의되지 않은 경로 접근 시 404 안내 및 `useRouter().push('/')` 메인 복귀 버튼 제공.

---

_SKALA Full-Stack Engineering | Vue.js 과정 실습 기술 문서_
