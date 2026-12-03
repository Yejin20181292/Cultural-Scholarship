<template>
  <section id="notices" class="notice-section">
    <div class="container">
      <div class="section-header reveal" ref="headerRef">
        <span class="section-subtitle">ANNOUNCEMENTS & NEWS</span>
        <h2 class="section-title">재단 소식 및 공지</h2>
        <p class="section-description">
          신라문화장학재단의 최신 공지사항과 활동 소식, 장학생들의 빛나는 창작 이야기를 전해드립니다.
        </p>
      </div>

      <div class="tabs-container reveal" ref="tabsRef">
        <div class="tabs">
          <button class="tab-btn" :class="{ 'active': activeTab === 'notice' }" @click="activeTab = 'notice'">
            공지사항
          </button>
          <button class="tab-btn" :class="{ 'active': activeTab === 'news' }" @click="activeTab = 'news'">
            재단소식
          </button>
          <button class="tab-btn" :class="{ 'active': activeTab === 'disclosure' }" @click="activeTab = 'disclosure'">
            공시정보
          </button>
        </div>

        <div class="tab-content">
          <!-- Announcements List -->
          <div v-if="activeTab === 'notice'" class="notice-list">
            <div v-for="item in notices" :key="item.id" class="notice-item">
              <span class="item-tag" :class="item.type">{{ item.tagText }}</span>
              <div class="item-main">
                <a href="#" class="item-title">{{ item.title }}</a>
                <span class="item-date">{{ item.date }}</span>
              </div>
              <svg class="item-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </div>
          </div>

          <!-- 재단소식 -->
          <div v-if="activeTab === 'news'" class="resources-grid">
            <div
              v-for="item in newsItems"
              :key="item.id"
              class="resource-card news-row"
              role="button"
              tabindex="0"
              :aria-label="`${item.title} 자세히 보기`"
              @click="openNews(item.id)"
              @keydown.enter.prevent="openNews(item.id)"
              @keydown.space.prevent="openNews(item.id)"
            >
              <div class="resource-info">
                <img :src="item.image" :alt="item.title" class="news-thumb" />
                <div class="resource-text">
                  <div class="resource-meta">
                    <span class="resource-date">{{ item.date }}</span>
                  </div>
                  <h4 class="resource-title">{{ item.title }}</h4>
                  <p class="resource-desc">{{ item.summary }}</p>
                </div>
              </div>
              <div class="resource-download">
                <span class="news-more">
                  자세히 보기
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </span>
              </div>
            </div>
          </div>

          <!-- 공시정보 Grid -->
          <div v-if="activeTab === 'disclosure'" class="resources-grid">
            <div v-for="item in settlementReports" :key="item.id" class="resource-card">
              <div class="resource-info">
                <span class="file-format-badge" :class="item.format.toLowerCase()">{{ item.format }}</span>
                <div class="resource-text">
                  <div class="resource-meta">
                    <span class="resource-category">{{ item.category }}</span>
                    <span class="resource-date">{{ item.date }}</span>
                  </div>
                  <h4 class="resource-title">{{ item.title }}</h4>
                  <p class="resource-desc">{{ item.desc }}</p>
                </div>
              </div>
              <div class="resource-download">
                <span class="file-size">{{ item.size }}</span>
                <button class="btn btn-outline download-btn"
                  @click="emit('navigate', 'resources-sub', 'archive')">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                  <span>자료실에서 받기</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import newsRuralScholarship2026 from '../assets/news_rural_scholarship_2026.jpg';
import newsRuralScholarship from '../assets/news_rural_scholarship.jpg';
import news47thCeremony from '../assets/news_47th_ceremony.jpg';
import news46thCeremony from '../assets/news_46th_ceremony.jpg';

// 홈 화면에는 파일을 두지 않으므로, 내려받기는 자료실로 보낸다.
const emit = defineEmits(['navigate']);

const headerRef = ref<HTMLElement | null>(null);
const tabsRef = ref<HTMLElement | null>(null);

const activeTab = ref('notice');

const notices = [
  {
    id: 6,
    type: 'event',
    tagText: '안내',
    title: '2026 신라문화장학재단 장학생 공개선발',
    date: '2026.01.16'
  },
  {
    id: 1,
    type: 'event',
    tagText: '안내',
    title: '2025 신라문화장학재단 장학생 공개선발',
    date: '2025.01.21'
  },
  {
    id: 2,
    type: 'event',
    tagText: '안내',
    title: '2023 신라문화장학재단 장학생 공개선발',
    date: '2023.02.02'
  },
  {
    id: 3,
    type: 'event',
    tagText: '안내',
    title: '2022 신라문화장학재단 장학생 공개선발',
    date: '2022.01.27'
  },
  {
    id: 4,
    type: 'event',
    tagText: '안내',
    title: '2021 신라문화장학재단 장학생 공개선발',
    date: '2021.01.27'
  },
  {
    id: 5,
    type: 'normal',
    tagText: '일반',
    title: '장학생 여러분께',
    date: '2020.12.03'
  }
];

// 홈에서는 요약만 보여주고, 본문은 [재단 알림마당] > [소식]에 있다.
// id 는 ResourcesSubpage.vue 의 news 배열과 같아야 상세 화면으로 연결된다.
const newsItems = [
  {
    id: 1,
    date: '2026.06.23',
    title: '2026년 농촌지역 청소년 장학금 전달식 개최',
    summary: '2026년 6월 18일, 당진시농협·고창농협·광활농협 대회의실에서 전국에서 선발된 중·고등학생 117명에게 총 96,000,000원의 장학금을 전달하였습니다.',
    image: newsRuralScholarship2026
  },
  {
    id: 3,
    date: '2025.09.11',
    title: '제47기 장학증서 수여식',
    summary: '2025년 8월 30일, 서울올림픽파크텔에서 제47기 장학생 장학증서 수여식 및 오리엔테이션을 개최하였습니다.',
    image: news47thCeremony
  },
  {
    id: 2,
    date: '2025.09.16',
    title: '2025년 농촌지역 청소년 장학금 전달식 개최',
    summary: '2025년 9월 8일, 전라북도 김제시 광활농협 대회의실에서 미래 농업을 이끌어 갈 지역 인재들에게 장학금을 전달하였습니다.',
    image: newsRuralScholarship
  },
  {
    id: 4,
    date: '2025.09.09',
    title: '제46기 장학증서 수여식',
    summary: '2024년 8월 31일 ~ 9월 1일, 서울올림픽파크텔에서 제46기 장학생 장학증서 수여식 및 오리엔테이션을 개최하였습니다.',
    image: news46thCeremony
  }
];

const openNews = (id: number) => emit('navigate', 'resources-sub', `news/${id}`);

const settlementReports = [
  {
    id: 1,
    category: '결산 공시',
    title: '2022사업연도 공익법인 결산서류 등의 공시',
    desc: '공익법인 결산 서류 및 기부금 모금·활용 실적에 관한 공시 보고서',
    format: 'PDF',
    size: '3.2 MB',
    date: '2023.04.28'
  },
  {
    id: 2,
    category: '정관 및 규정',
    title: '신라문화장학재단 정관 및 장학생 선발·관리 규정',
    desc: '재단 설립 정관 및 장학생 수혜 자격 유지, 의무사항에 관한 세부 규정',
    format: 'PDF',
    size: '880 KB',
    date: '2026.01.10'
  },
  {
    id: 3,
    category: '감사 보고서',
    title: '2025년도 외부 회계감사 보고서 및 기부금 지출 명세서',
    desc: '삼일회계법인 수행 공익법인 외부 회계감사 결과 및 기부금 세부 집행 내역',
    format: 'PDF',
    size: '2.3 MB',
    date: '2026.03.15'
  },
  {
    id: 4,
    category: '결산 공시',
    title: '2024년도 재단법인 신라문화장학재단 연간 기부금 모금액 및 활용실적',
    desc: '국세청 홈택스 공익법인 공시 시스템 등록 연간 기부금 총액 및 사업비 집행 명세',
    format: 'PDF',
    size: '3.5 MB',
    date: '2025.04.28'
  }
];

const handleNoticeTabEvent = (e: Event) => {
  const customEvent = e as CustomEvent;
  if (customEvent.detail) {
    activeTab.value = customEvent.detail;
  }
};

onMounted(() => {
  window.addEventListener('set-notice-tab', handleNoticeTabEvent);

  const elements = [headerRef.value, tabsRef.value];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(el => {
    if (el) observer.observe(el);
  });
});

onUnmounted(() => {
  window.removeEventListener('set-notice-tab', handleNoticeTabEvent);
});
</script>

<style scoped>
.notice-section {
  background-color: var(--bg-color);
}

.tabs-container {
  max-width: 900px;
  margin: 0 auto;
}

.tabs {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 40px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 1px;
}

.tab-btn {
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--text-secondary);
  padding: 12px 24px;
  position: relative;
  transition: color var(--transition-fast);
}

.tab-btn::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: var(--primary-color);
  transform: scaleX(0);
  transition: transform var(--transition-normal);
}

.tab-btn:hover {
  color: var(--primary-color);
}

.tab-btn.active {
  color: var(--primary-color);
  font-weight: 700;
}

.tab-btn.active::after {
  transform: scaleX(1);
}

/* Notice List Styles */
.notice-list {
  display: flex;
  flex-direction: column;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  overflow: hidden;
}

.notice-item {
  display: flex;
  align-items: center;
  padding: 22px 30px;
  border-bottom: 1px solid var(--border-color);
  transition: background-color var(--transition-fast);
}

.notice-item:last-child {
  border-bottom: none;
}

.notice-item:hover {
  background-color: rgba(6, 91, 137, 0.03);
}

.item-tag {
  font-size: 0.8rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 4px;
  margin-right: 20px;
  min-width: 60px;
  text-align: center;
}

.item-tag.important {
  background-color: rgba(220, 38, 38, 0.15);
  color: #ef4444;
  border: 1px solid rgba(220, 38, 38, 0.3);
}

.item-tag.normal {
  background-color: rgba(6, 91, 137, 0.15);
  color: var(--primary-color);
  border: 1px solid var(--border-color);
}

.item-tag.event {
  background-color: rgba(59, 130, 246, 0.15);
  color: #60a5fa;
  border: 1px solid rgba(59, 130, 246, 0.3);
}

.item-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-grow: 1;
  gap: 20px;
}

.item-title {
  color: var(--text-primary);
  font-size: 0.98rem;
  font-weight: 400;
  text-align: left;
  line-height: 1.5;
  transition: color var(--transition-fast);
}

.notice-item:hover .item-title {
  color: var(--secondary-color);
}

.item-date {
  color: var(--text-muted);
  font-size: 0.85rem;
  white-space: nowrap;
}

.item-arrow {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
  margin-left: 20px;
  transition: transform var(--transition-fast), color var(--transition-fast);
}

.notice-item:hover .item-arrow {
  color: var(--primary-color);
  transform: translateX(3px);
}

/* News Grid Styles */
.news-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.news-card {
  padding: 0;
  overflow: hidden;
  text-align: left;
  display: flex;
  flex-direction: column;
}

.news-img-placeholder {
  height: 180px;
  position: relative;
  overflow: hidden;
}

.news-img-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, transparent, rgba(11, 12, 16, 0.5));
  z-index: 2;
  padding: 16px;
  display: flex;
  align-items: flex-start;
}

.news-badge {
  background-color: rgba(11, 12, 16, 0.7);
  border: 1px solid var(--border-color);
  backdrop-filter: blur(4px);
  color: var(--primary-color);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 4px;
}

.gradient-graphic {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.news-card:hover .gradient-graphic {
  transform: scale(1.05);
}

.graphic-logo {
  font-size: 2.2rem;
  color: rgba(255, 255, 255, 0.15);
  font-weight: 800;
  letter-spacing: 0.1em;
}

.news-info {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.news-date {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 10px;
}

.news-title {
  font-size: 1.1rem;
  font-weight: 500;
  line-height: 1.4;
  margin-bottom: 12px;
}

.news-title a {
  color: var(--text-primary);
  transition: color var(--transition-fast);
}

.news-card:hover .news-title a {
  color: var(--primary-color);
}

.news-summary {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
  font-weight: 300;
  word-break: keep-all;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Resources Grid / List */
.resources-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* ----- 재단소식 줄 ----- */
.news-row {
  cursor: pointer;
}

.news-row:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 3px;
}

.news-thumb {
  width: 108px;
  height: 72px;
  flex-shrink: 0;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid var(--border-color);
}

.news-more {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--primary-color);
}

.news-row:hover .news-more {
  gap: 8px;
  transition: gap var(--transition-fast);
}

.resource-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 28px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  transition: all var(--transition-fast);
}

.resource-card:hover {
  border-color: var(--primary-color);
  box-shadow: 0 8px 24px rgba(6, 91, 137, 0.08);
  transform: translateY(-2px);
}

.resource-info {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1;
}

.file-format-badge {
  font-size: 0.75rem;
  font-weight: 800;
  padding: 8px 12px;
  border-radius: 8px;
  min-width: 52px;
  text-align: center;
  letter-spacing: 0.05em;
}

.file-format-badge.hwp {
  background: rgba(59, 130, 246, 0.12);
  color: #2563eb;
  border: 1px solid rgba(59, 130, 246, 0.25);
}

.file-format-badge.pdf {
  background: rgba(220, 38, 38, 0.12);
  color: #dc2626;
  border: 1px solid rgba(220, 38, 38, 0.25);
}

.resource-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: left;
}

.resource-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.resource-category {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--primary-color);
  background: rgba(6, 91, 137, 0.08);
  padding: 2px 8px;
  border-radius: 4px;
}

.resource-date {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.resource-title {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
}

.resource-desc {
  font-size: 0.88rem;
  color: var(--text-secondary);
  font-weight: 300;
}

.resource-download {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-left: 20px;
}

.file-size {
  font-size: 0.8rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.download-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: 0.85rem;
  font-weight: 500;
  border-radius: 6px;
  white-space: nowrap;
}

@media (max-width: 1024px) {
  .news-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .notice-item {
    padding: 18px 20px;
  }
  
  .item-tag {
    margin-right: 12px;
  }
  
  .item-main {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
  
  .item-date {
    font-size: 0.8rem;
  }
  
  .news-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .resource-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    padding: 18px 20px;
  }

  .news-thumb {
    width: 76px;
    height: 54px;
  }

  .resource-download {
    margin-left: 0;
    width: 100%;
    justify-content: space-between;
    padding-top: 12px;
    border-top: 1px dashed var(--border-color);
  }
}
</style>
