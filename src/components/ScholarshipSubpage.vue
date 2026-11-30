<template>
  <div class="subpage-wrapper">
    <!-- Hero Banner -->
    <div class="sub-banner">
      <div class="container banner-container">
        <span class="banner-subtitle">SCHOLARSHIP PROGRAMS</span>
        <h1 class="banner-title title-serif">재단사업</h1>
      </div>
    </div>

    <!-- Tab Section -->
    <div class="container sub-content">
      <div class="sub-tabs-wrapper">
        <div class="sub-tabs">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            class="tab-btn"
            :class="{ active: activeTab === tab.id }"
            @click="setActiveTab(tab.id)"
          >
            {{ tab.name }}
          </button>
        </div>
      </div>

      <!-- Tab Content Area -->
      <div class="tab-view-content">
        <!-- 1. 사업실적 Tab -->
        <div v-if="activeTab === 'performance'" class="tab-pane reveal active">
          <div class="performance-simple-wrapper">
            <div class="glass-card perf-main-card">
              <!-- Top Banner Quote Text -->
              <div class="perf-intro-banner">
                <p class="perf-intro-text">
                  “(재)신라문화장학재단은<br />지난 47년간 약 5,390명에 달하는 학생들의 소중한 꿈을 지원하였습니다.”
                </p>
              </div>

              <div class="perf-section-divider"></div>

              <!-- Table Section -->
              <h2 class="perf-summary-title title-serif">
                <u>사업 실적</u><span class="year-range">(1979년 ~ 2025년)</span>
              </h2>
              
              <div class="perf-simple-table-wrapper">
                <table class="perf-simple-table">
                  <thead>
                    <tr>
                      <th class="col-type">사업의 종류</th>
                      <th class="col-amount">금 &nbsp; &nbsp; &nbsp; 액</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="cell-type">장 &nbsp; &nbsp; 학 &nbsp; &nbsp; 금</td>
                      <td class="cell-amount">39,046,757,858</td>
                    </tr>
                    <tr>
                      <td class="cell-type">연 &nbsp; &nbsp; 구 &nbsp; &nbsp; 비</td>
                      <td class="cell-amount">234,400,000</td>
                    </tr>
                    <tr>
                      <td class="cell-type">행 &nbsp; 사 &nbsp; 경 &nbsp; 비</td>
                      <td class="cell-amount">1,160,483,461</td>
                    </tr>
                    <tr class="row-total">
                      <td class="cell-type">합 &nbsp; &nbsp; &nbsp; &nbsp; 계</td>
                      <td class="cell-amount total-val">₩40,441,641,319</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. 선발인원 및 지급 현황 Tab -->
        <div v-if="activeTab === 'awards'" class="tab-pane reveal active">
          <div class="glass-card awards-card">
            <h2 class="awards-title">장학생선발인원 및 장학금지급현황 &lt;년도별&gt;</h2>
            <p class="awards-unit">(단위 : 명, 원)</p>

            <div class="awards-table-wrapper">
              <table class="awards-table">
                <thead>
                  <tr>
                    <th scope="col">년월일</th>
                    <th scope="col">선발인원</th>
                    <th scope="col">누계</th>
                    <th scope="col">지급금액</th>
                    <th scope="col">누계</th>
                    <th scope="col">비고</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, i) in awardRows" :key="i">
                    <td class="cell-date">{{ row.date }}</td>
                    <td class="cell-count">{{ row.count }}</td>
                    <td class="cell-count">{{ row.countTotal }}</td>
                    <td class="cell-money">{{ row.amount }}</td>
                    <td class="cell-money">{{ row.amountTotal }}</td>
                    <td class="cell-note">{{ row.note }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { awardRows } from '../data/awards';

defineEmits(['back']);

const tabs = [
  { id: 'performance', name: '사업실적' },
  { id: 'awards', name: '선발인원 및 지급 현황' }
];

const getTabFromHash = (): string => {
  const hash = window.location.hash;
  if (hash.startsWith('#scholarship-sub')) {
    const parts = hash.split('/');
    if (parts.length > 1 && tabs.some(t => t.id === parts[1])) {
      return parts[1];
    }
  }
  return 'performance';
};

const activeTab = ref(getTabFromHash());

const updateTabFromHash = () => {
  activeTab.value = getTabFromHash();
};

const setActiveTab = (tabId: string) => {
  activeTab.value = tabId;
  window.location.hash = `#scholarship-sub/${tabId}`;
};

onMounted(() => {
  updateTabFromHash();
  window.addEventListener('hashchange', updateTabFromHash);
});

onUnmounted(() => {
  window.removeEventListener('hashchange', updateTabFromHash);
});
</script>

<style scoped>
.subpage-wrapper {
  padding-bottom: 80px;
}

.sub-banner {
  position: relative;
  background-image: url('../assets/about_banner_ceremony.jpg');
  background-size: cover;
  /* 인물들이 사진 중앙 아래쪽에 모여 있어 그 부분이 보이도록 맞춘다. */
  background-position: center 35%;
  /* 설명문이 한 줄이든 두 줄이든 다섯 페이지 배너 높이가 같도록 고정한다. */
  min-height: 420px;
  display: flex;
  align-items: center;
  /* 고정 메뉴바에 가려지는 위쪽을 뺀, 실제로 보이는 영역의 가운데에 글자를 놓는다. */
  padding: calc(60px + var(--header-height)) 0 60px;
  text-align: center;
  border-bottom: 1px solid var(--border-color);
  overflow: hidden;
}

.sub-banner::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top,
      rgba(0, 0, 0, 0.75) 0%,
      rgba(0, 0, 0, 0.5) 50%,
      rgba(0, 0, 0, 0.2) 100%);
  z-index: 1;
}

.banner-container {
  position: relative;
  z-index: 2;
}

.banner-subtitle {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  margin-bottom: 12px;
  display: block;
}

.banner-title {
  font-size: 3rem;
  font-weight: 500;
  color: #ffffff;
  margin-bottom: 16px;
}

.banner-desc {
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
  font-weight: 300;
}

.sub-content {
  margin-top: 50px;
}

.sub-tabs-wrapper {
  margin-bottom: 50px;
  display: flex;
  justify-content: center;
}

.sub-tabs {
  display: flex;
  background: var(--bg-card);
  padding: 6px;
  border-radius: 30px;
  border: 1px solid var(--border-color);
  gap: 4px;
}

.tab-btn {
  padding: 12px 28px;
  border-radius: 25px;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: all var(--transition-normal);
}

.tab-btn:hover {
  color: var(--primary-color);
  background: rgba(6, 91, 137, 0.05);
}

.tab-btn.active {
  color: #ffffff;
  background: var(--primary-color);
  box-shadow: 0 4px 12px var(--primary-glow);
}

/* Calculator Style */
.calculator-wrapper {
  max-width: 900px;
  margin: 0 auto;
  padding: 40px;
  border-radius: 16px;
  text-align: center;
}

.calc-title {
  font-size: 1.6rem;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.calc-desc {
  font-size: 0.95rem;
  color: var(--text-secondary);
  margin-bottom: 40px;
  font-weight: 300;
}

.calc-form {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 30px;
  text-align: left;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--primary-color);
}

.form-group select {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  padding: 12px;
  border-radius: 6px;
  font-size: 0.95rem;
  outline: none;
}

.result-box {
  background: rgba(6, 91, 137, 0.04);
  border: 1px solid rgba(6, 91, 137, 0.15);
  border-radius: 8px;
  padding: 30px;
  text-align: center;
}

.result-badge {
  display: inline-block;
  background-color: var(--primary-color);
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 20px;
  margin-bottom: 16px;
}

.result-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--secondary-color);
  margin-bottom: 12px;
}

.result-desc {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 24px;
}

/* Performance (사업실적) */
.performance-simple-wrapper {
  display: flex;
  justify-content: center;
  margin: 10px 0 40px;
}

.perf-main-card {
  width: 100%;
  max-width: 800px;
  padding: 45px 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.perf-intro-banner {
  background: rgba(6, 91, 137, 0.04);
  border: 1px solid rgba(6, 91, 137, 0.15);
  border-radius: 12px;
  padding: 22px 30px;
  margin-bottom: 35px;
  width: 100%;
}

.perf-intro-text {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--primary-color, #065b89);
  line-height: 1.6;
  word-break: keep-all;
}

.perf-section-divider {
  width: 100%;
  height: 1px;
  background: var(--border-color, #e2e8f0);
  margin-bottom: 35px;
}

/* ===== 선발인원 및 지급 현황 ===== */
/* 표가 6열이라 perf-main-card(800px)로는 좁다. 가로 스크롤이 생기지 않도록 넓게 잡고 가운데 둔다. */
.awards-card {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 45px 40px;
}

/* 제목 위의 짧은 선은 원본 표 서식을 따르되 색만 브랜드 색으로 맞춘다. */
.awards-title {
  position: relative;
  padding-top: 14px;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
}

.awards-title::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 46px;
  height: 3px;
  background: var(--primary-color, #065b89);
}

.awards-unit {
  margin-top: 10px;
  margin-bottom: 8px;
  text-align: right;
  font-size: 0.85rem;
  font-weight: 300;
  color: var(--text-secondary);
}

.awards-table-wrapper {
  width: 100%;
  overflow-x: auto;
}

.awards-table {
  width: 100%;
  border-collapse: collapse;
}

.awards-table thead th {
  padding: 14px 10px;
  background: #f3f6fa;
  border-top: 2px solid var(--primary-color, #065b89);
  border-bottom: 1px solid var(--primary-color, #065b89);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
  text-align: center;
  white-space: nowrap;
}

.awards-table td {
  padding: 14px 10px;
  font-size: 0.95rem;
  font-weight: 400;
  color: var(--text-secondary);
  text-align: center;
  white-space: nowrap;
}

.awards-table tbody tr:last-child td {
  border-bottom: 1px solid var(--border-color);
}

.awards-table .cell-date,
.awards-table .cell-note {
  font-weight: 500;
}

.awards-table .cell-count,
.awards-table .cell-money {
  font-family: 'Inter', -apple-system, sans-serif;
}

.perf-summary-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex-wrap: wrap;
}

.perf-summary-title u {
  text-underline-offset: 6px;
  text-decoration-thickness: 2px;
}

.perf-summary-title .year-range {
  font-size: 1.55rem;
  font-weight: 500;
  color: var(--text-primary);
}

.perf-simple-table-wrapper {
  width: 100%;
  overflow-x: auto;
}

.perf-simple-table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #d1d5db;
  background: #ffffff;
}

.perf-simple-table th,
.perf-simple-table td {
  border: 1px solid #d1d5db;
  padding: 16px 24px;
}

.perf-simple-table th {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
  background-color: #ffffff;
  border-bottom: 2px solid var(--primary-color, #065b89);
}

.col-type {
  width: 42%;
  text-align: center;
}

.col-amount {
  width: 58%;
  text-align: center;
}

.cell-type {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text-primary);
  text-align: center;
  letter-spacing: 0.08em;
}

.cell-amount {
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--text-primary);
  text-align: right;
  padding-right: 36px;
  font-family: 'Inter', -apple-system, sans-serif;
}

.row-total .cell-type,
.row-total .cell-amount {
  font-weight: 700;
  color: var(--text-primary);
}

/* Guide Wrapper */
.guide-wrapper {
  max-width: 960px;
  margin: 0 auto;
  padding: 40px;
  border-radius: 16px;
  text-align: center;
}

.guide-title {
  font-size: 1.6rem;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.guide-desc {
  font-size: 0.95rem;
  color: var(--text-secondary);
  margin-bottom: 40px;
  font-weight: 300;
}

.process-steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 40px;
}

.step-card {
  flex: 1;
  background: rgba(6, 91, 137, 0.03);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 24px 16px;
  text-align: center;
}

.step-num {
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--primary-color);
  margin-bottom: 10px;
}

.step-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.step-text {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.step-arrow {
  font-size: 1.4rem;
  color: var(--primary-color);
  font-weight: 700;
}

.guide-notice-box {
  background: rgba(6, 91, 137, 0.05);
  border-left: 4px solid var(--primary-color);
  padding: 20px 24px;
  border-radius: 0 12px 12px 0;
  text-align: left;
}

.guide-notice-box h4 {
  font-size: 1rem;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 8px;
}

.guide-notice-box ul {
  padding-left: 20px;
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;
}

@media (max-width: 1024px) {
  .awards-card { padding: 28px 18px; }
  .calc-form { grid-template-columns: 1fr; }
  .process-steps { flex-direction: column; }
  .step-arrow { transform: rotate(90deg); margin: 8px 0; }
  .perf-main-card { padding: 28px 18px; }
}
</style>
