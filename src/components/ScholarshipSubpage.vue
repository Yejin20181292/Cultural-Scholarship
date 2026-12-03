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
        <!-- 1. 장학사업 Tab -->
        <div v-if="activeTab === 'performance'" class="tab-pane reveal active">
          <!-- 사진 위 문구 -->
          <div class="grant-intro">
            <p>더 나은 미래를 위하여 <strong>신라문화장학재단</strong>이 함께 합니다.</p>
          </div>

          <!-- 사진 세 장씩 넘겨 보는 묶음 -->
          <div class="grant-gallery">
            <button
              v-if="grantPageCount > 1"
              type="button"
              class="grant-nav prev"
              @click="stepGrantPage(-1)"
              aria-label="이전 사진 보기"
            >
              <span aria-hidden="true">&#8249;</span>
            </button>

            <div class="grant-stage">
              <Transition name="grant-fade">
                <div class="grant-photos" :key="grantPage">
                  <figure v-for="photo in visibleGrantPhotos" :key="photo.src" class="grant-photo">
                    <span class="grant-photo-frame">
                      <img :src="photo.src" :alt="photo.caption" />
                    </span>
                    <figcaption>{{ photo.caption }}</figcaption>
                  </figure>
                </div>
              </Transition>
            </div>

            <button
              v-if="grantPageCount > 1"
              type="button"
              class="grant-nav next"
              @click="stepGrantPage(1)"
              aria-label="다음 사진 보기"
            >
              <span aria-hidden="true">&#8250;</span>
            </button>

            <div v-if="grantPageCount > 1" class="grant-dots">
              <button
                v-for="n in grantPageCount"
                :key="n"
                type="button"
                class="grant-dot"
                :class="{ active: n - 1 === grantPage }"
                :aria-label="`${n}번째 사진 묶음 보기`"
                :aria-current="n - 1 === grantPage"
                @click="grantPage = n - 1"
              ></button>
            </div>
          </div>

          <!-- 장학사업 종류별 안내 -->
          <ul class="grant-programs">
            <li v-for="(program, i) in grantPrograms" :key="program.title" class="grant-program">
              <h3 class="grant-program-title">
                <span class="grant-program-mark">{{ program.title }}</span>
              </h3>

              <p v-for="(line, j) in program.lines" :key="j" class="grant-program-line">
                {{ line }}
              </p>

              <button
                type="button"
                class="btn btn-outline grant-program-btn"
                :aria-expanded="openProgram === i"
                :aria-controls="`grant-figures-${i}`"
                @click="toggleProgram(i)"
              >
                선발 인원 및 지급 현황
              </button>

              <div v-if="openProgram === i" :id="`grant-figures-${i}`" class="grant-figures">
                <p>누계 인원 및 금액은 준비 중입니다.</p>
              </div>
            </li>
          </ul>
        </div>

        <!-- 2. 학술연구지원사업 Tab -->
        <div v-if="activeTab === 'awards'" class="tab-pane reveal active">
          <p class="tab-empty">준비 중입니다.</p>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import news47thCeremony from '../assets/news_47th_ceremony.jpg';
import news46thCeremony from '../assets/news_46th_ceremony.jpg';
import newsRuralScholarship2026 from '../assets/news_rural_scholarship_2026.jpg';
import newsRuralPhoto1 from '../assets/news_rural_photo1.jpg';
import news47thPhoto1 from '../assets/news_47th_photo1.jpg';
import news46thPhoto4 from '../assets/news_46th_photo4.jpg';

defineEmits(['back']);

const tabs = [
  { id: 'performance', name: '장학사업' },
  { id: 'awards', name: '학술연구지원사업' }
];

// ----- 장학사업 탭의 사진 -----
// 한 번에 세 장씩 보여주고 화살표로 다음 묶음을 넘긴다.
interface GrantPhoto {
  src: string;
  caption: string;
}

const GRANT_PER_PAGE = 3;

const grantPhotos: GrantPhoto[] = [
  { src: news47thCeremony, caption: '제47기 장학증서 수여식 (2025. 8. 30)' },
  { src: news46thCeremony, caption: '제46기 장학증서 수여식 (2024. 8. 31)' },
  { src: newsRuralScholarship2026, caption: '2026년 농촌지역 청소년 장학금 전달식 (2026. 6. 18)' },
  { src: newsRuralPhoto1, caption: '2025년 농촌지역 청소년 장학금 전달식 (2025. 9. 8)' },
  { src: news47thPhoto1, caption: '제47기 신라장학생 오리엔테이션 (2025. 8. 30)' },
  { src: news46thPhoto4, caption: '제46기 신라장학생 오리엔테이션 (2024. 8. 31)' }
];

// ----- 장학사업의 종류 -----
// lines: 설명 문구. 줄 수는 사업마다 다르다.
interface GrantProgram {
  title: string;
  lines: string[];
}

const grantPrograms: GrantProgram[] = [
  {
    title: '신라장학생 장학사업',
    lines: [
      '우수한 인재들이 경제적 부담없이 학업에 전념하고 사회와 국가를 이끌어갈 리더로 성장할 수 있도록 지원합니다',
      '대학교 2학년 선발 후 정규 학기 등록금 전액 계속 지원'
    ]
  },
  {
    title: '학업장려 장학사업',
    lines: ['학생들이 학업에 정진하여 학업 성취를 이루어갈 수 있도록 지원하고 있습니다']
  },
  {
    title: '사회 취약계층 청소년 장학사업',
    lines: ['일상 생활과 학업에 어려움을 겪고 있는 사회적 취약계층의 청소년들이 바르게 성장할 수 있도록 지원하고 있습니다']
  },
  {
    title: '농촌지역 중고등학생 장학사업',
    lines: ['농업과 농촌 지역 중·고등학생들의 성장을 도와 지역 균형 발전이 이루어 질 수 있도록 지원하고 있습니다']
  }
];

// 한 번에 하나만 펼친다. 아무것도 펼치지 않았으면 null.
const openProgram = ref<number | null>(null);

const toggleProgram = (i: number) => {
  openProgram.value = openProgram.value === i ? null : i;
};

const grantPage = ref(0);
const grantPageCount = computed(() => Math.ceil(grantPhotos.length / GRANT_PER_PAGE));
const visibleGrantPhotos = computed(() =>
  grantPhotos.slice(grantPage.value * GRANT_PER_PAGE, (grantPage.value + 1) * GRANT_PER_PAGE)
);

const stepGrantPage = (delta: number) => {
  grantPage.value = (grantPage.value + delta + grantPageCount.value) % grantPageCount.value;
};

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
/* ===== 장학사업 탭 ===== */
/* 가운데 두 줄 문구 */
.grant-intro {
  text-align: center;
  margin-bottom: 52px;
}

.grant-intro p {
  margin: 0 0 8px;
  font-size: 1.45rem;
  line-height: 1.8;
  font-weight: 300;
  color: var(--text-secondary);
  /* 좁은 화면에서 낱말 중간이 끊기지 않게 한다 */
  word-break: keep-all;
}

.grant-intro strong {
  color: var(--primary-color);
  font-weight: 700;
}

/* 사진 묶음. 좌우 여백 안쪽에 화살표가 들어간다. */
.grant-gallery {
  position: relative;
  padding: 0 52px;
}

/* 넘기는 동안 이전 묶음과 새 묶음이 같은 칸에 겹치게 한다.
   위아래로 쌓이면 묶음 높이가 잠깐 두 배가 되어 아래 내용이 출렁인다. */
.grant-stage {
  display: grid;
}

.grant-stage > .grant-photos {
  grid-area: 1 / 1;
}

.grant-photos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.grant-photo {
  margin: 0;
}

.grant-photo-frame {
  display: block;
  aspect-ratio: 4 / 3;
  border-radius: 8px;
  overflow: hidden;
  background: #e9eef3;
}

.grant-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.grant-photo figcaption {
  margin-top: 12px;
  text-align: center;
  font-size: 0.86rem;
  color: var(--text-secondary);
  word-break: keep-all;
}

/* 사진 바깥 여백에 놓이는 화살표 */
.grant-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--text-secondary);
  font-size: 2rem;
  line-height: 1;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity var(--transition-fast), color var(--transition-fast);
}

.grant-nav:hover {
  opacity: 1;
  color: var(--primary-color);
}

/* 글꼴 기준선 때문에 아래로 처지는 화살표를 올려 맞춘다 */
.grant-nav > span {
  display: block;
  transform: translateY(-0.15em);
}

.grant-nav.prev {
  left: 0;
}

.grant-nav.next {
  right: 0;
}

.grant-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 26px;
}

.grant-dot {
  width: 9px;
  height: 9px;
  padding: 0;
  border: 1px solid var(--primary-color);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  opacity: 0.5;
  transition: opacity var(--transition-fast), background var(--transition-fast);
}

.grant-dot.active {
  background: var(--primary-color);
  opacity: 1;
}

.grant-fade-enter-active,
.grant-fade-leave-active {
  transition: opacity 0.3s ease;
}

.grant-fade-enter-from,
.grant-fade-leave-to {
  opacity: 0;
}

/* 좁은 화면에서는 사진을 한 줄에 하나씩 쌓는다 */
@media (max-width: 768px) {
  .grant-intro {
    margin-bottom: 36px;
  }

  .grant-intro p {
    font-size: 1.15rem;
    line-height: 1.75;
  }

  .grant-gallery {
    padding: 0 34px;
  }

  .grant-photos {
    grid-template-columns: 1fr;
    gap: 26px;
  }

  .grant-nav {
    top: 120px;
  }
}

/* ----- 장학사업 종류별 안내 ----- */
.grant-programs {
  list-style: none;
  margin: 70px auto 0;
  padding: 0;
  max-width: 880px;
  display: flex;
  flex-direction: column;
  gap: 34px;
}

.grant-program {
  padding: 28px 30px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.6);
}

.grant-program-title {
  margin: 0 0 14px;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-color);
}

/* 형광펜으로 그은 듯한 밑줄.
   inline이라 줄이 바뀌어도 글자 길이에 맞춰 칠해진다.
   아래 55%만 칠해 글자 위쪽은 덮지 않는다. */
.grant-program-mark {
  display: inline;
  padding: 0 3px;
  margin: 0 -3px;
  background-image: linear-gradient(transparent 55%, rgba(255, 222, 77, 0.65) 55%);
  background-repeat: no-repeat;
  /* 줄 간격이 좁아 띠가 윗줄에 닿는 것을 막는다 */
  line-height: 1.6;
}

.grant-program-line {
  margin: 0 0 8px;
  font-size: 0.98rem;
  line-height: 1.8;
  font-weight: 300;
  color: var(--text-secondary);
  word-break: keep-all;
}

.grant-program-btn {
  margin-top: 14px;
  padding: 10px 22px;
  font-size: 0.9rem;
  cursor: pointer;
}

.grant-figures {
  margin-top: 16px;
  padding: 18px;
  border-radius: 6px;
  background: rgba(6, 91, 137, 0.05);
}

.grant-figures p {
  margin: 0;
  font-size: 0.92rem;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .grant-programs {
    margin-top: 48px;
    gap: 22px;
  }

  .grant-program {
    padding: 22px 18px;
  }

  .grant-program-title {
    font-size: 1.05rem;
  }

  .grant-program-line {
    font-size: 0.94rem;
  }
}

/* 내용이 들어오기 전까지 비어 있는 탭에 쓰는 안내 */
.tab-empty {
  padding: 90px 0;
  color: var(--text-muted);
  font-size: 0.95rem;
  text-align: center;
}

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

/* Performance (장학사업) */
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

/* ===== 학술연구지원사업 ===== */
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
