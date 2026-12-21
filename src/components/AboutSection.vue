<template>
  <section id="about" class="about-section">
    <div class="container">
      <div class="section-header reveal" ref="headerRef">
        <span class="section-subtitle">FOUNDATION NEWS</span>
        <h2 class="section-title">재단 소식 및 활동</h2>
        <p class="section-description">
          장학증서 수여식부터 지역 장학금 전달식까지, 재단이 학생들과 함께한 순간들을 전해 드립니다.
        </p>
      </div>

      <!-- 재단소식 카드 세 장씩. 10초마다 옆으로 미끄러지며 다음 묶음이 들어온다. -->
      <div class="news-slider reveal" ref="sliderRef">
        <button
          v-if="pageCount > 1"
          type="button"
          class="news-nav prev"
          aria-label="이전 소식 보기"
          @click="goPage(-1)"
        >
          <span aria-hidden="true">&#8249;</span>
        </button>

        <div class="news-stage">
          <!-- 넘긴 방향에 따라 들어오고 나가는 쪽이 바뀐다 -->
          <Transition :name="`news-slide-${slideDir}`">
            <div class="news-page" :key="page">
              <article
                v-for="item in visibleCards"
                :key="item.key"
                class="glass-card news-card"
                role="button"
                tabindex="0"
                :aria-label="`${item.title} 자세히 보기`"
                @click="goCard(item)"
                @keydown.enter.prevent="goCard(item)"
                @keydown.space.prevent="goCard(item)"
              >
                <div class="news-thumb">
                  <img v-if="item.image" :src="item.image" :alt="item.title" />
                  <span v-else class="news-thumb-fallback" :style="{ background: item.gradient }"></span>
                </div>
                <div class="news-body">
                  <span v-if="item.date" class="news-date">{{ item.date }}</span>
                  <h3 class="news-title">{{ item.title }}</h3>
                  <p v-if="item.summary" class="news-summary">{{ item.summary }}</p>
                </div>
              </article>
            </div>
          </Transition>
        </div>

        <button
          v-if="pageCount > 1"
          type="button"
          class="news-nav next"
          aria-label="다음 소식 보기"
          @click="goPage(1)"
        >
          <span aria-hidden="true">&#8250;</span>
        </button>

        <div v-if="pageCount > 1" class="news-dots">
          <button
            v-for="n in pageCount"
            :key="n"
            type="button"
            class="news-dot"
            :class="{ active: n - 1 === page }"
            :aria-label="`${n}번째 소식 묶음 보기`"
            :aria-current="n - 1 === page"
            @click="selectPage(n - 1)"
          ></button>
        </div>
      </div>

      <div class="about-summary glass-card reveal" ref="summaryRef">
        <div class="summary-content">
          <h3 class="summary-title title-serif">“꿈을 꾸는 학생들의 모든 순간에 함께하겠습니다”</h3>
          <p class="summary-text">
            신라문화장학재단은 설립 이래 다방면에서 성장 가능성이 무궁무진한 학생들을 지속해서 든든히 지탱해왔습니다.<br />
            우리는 단순한 재정적 원조를 넘어 사회에 활력을 불어넣는 지속 가능한 동반자가 되겠습니다.
          </p>
          <div class="summary-actions">
            <button class="btn btn-outline" @click="$emit('read-more')">재단소개 자세히 보기 <span class="arrow">→</span></button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
// 알림마당 > 재단소식 탭과 같은 목록을 읽는다.
import { news } from '../data/news.ts';
// 사이트에 올라와 있는 행사 사진 전부. 재단사업 탭의 슬라이드와 같은 자료 파일에서 온다.
import { eventPhotos } from '../data/programPhotos.ts';

const emit = defineEmits(['read-more', 'navigate']);

// 소식 카드와 사진 카드를 한 줄로 이어 붙인다.
// view/tab 은 카드를 눌렀을 때 갈 곳이다.
interface HomeCard {
  key: string;
  image?: string;
  gradient?: string;
  date?: string;
  title: string;
  summary?: string;
  view: string;
  tab: string;
}

// 앞쪽 — 재단소식. 누르면 그 소식의 상세 화면으로 간다.
const newsCards: HomeCard[] = news.map((item) => ({
  key: `news-${item.id}`,
  image: item.image,
  gradient: item.gradient,
  date: item.date,
  title: item.title,
  summary: item.summary,
  view: 'resources-sub',
  tab: `news/${item.id}`
}));

// 뒤쪽 — 행사 사진들. 날짜와 요약 없이 사진과 설명만 들어간다.
// 누르면 같은 사진들이 걸려 있는 재단사업 > 장학사업 탭으로 간다.
const photoCards: HomeCard[] = eventPhotos.map((photo, i) => ({
  key: `photo-${i}`,
  image: photo.src,
  title: photo.caption,
  view: 'scholarship-sub',
  tab: 'performance'
}));

const cards: HomeCard[] = [...newsCards, ...photoCards];

const goCard = (card: HomeCard) => emit('navigate', card.view, card.tab);

// ----- 세 장씩 넘겨 보기 -----
const PER_PAGE = 3;
const page = ref(0);
const pageCount = computed(() => Math.max(Math.ceil(cards.length / PER_PAGE), 1));
const visibleCards = computed(() => cards.slice(page.value * PER_PAGE, (page.value + 1) * PER_PAGE));

// 묶음이 미끄러지는 방향. 'next'는 왼쪽으로, 'prev'는 오른쪽으로 밀려난다.
const slideDir = ref<'next' | 'prev'>('next');

const stepPage = (delta: number) => {
  slideDir.value = delta >= 0 ? 'next' : 'prev';
  page.value = (page.value + delta + pageCount.value) % pageCount.value;
};

// ----- 자동 넘김 -----
// 10초마다 다음 묶음으로 넘어간다. 넘길 묶음이 둘 이상일 때만 돈다.
const AUTO_MS = 10000;
let timer: ReturnType<typeof setInterval> | null = null;

const stopAuto = () => {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
};

const startAuto = () => {
  stopAuto();
  if (pageCount.value < 2) return;
  // 움직임을 줄여 달라고 설정해 둔 사람에게는 저절로 넘기지 않는다.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  timer = setInterval(() => stepPage(1), AUTO_MS);
};

// 직접 넘긴 직후에는 타이머를 새로 돌린다. 그러지 않으면 누르자마자 또 넘어간다.
const goPage = (delta: number) => {
  stepPage(delta);
  startAuto();
};

const selectPage = (n: number) => {
  slideDir.value = n >= page.value ? 'next' : 'prev';
  page.value = n;
  startAuto();
};

// 다른 창을 보는 동안에는 멈춰 둔다.
const onVisibilityChange = () => {
  if (document.hidden) stopAuto();
  else startAuto();
};

const headerRef = ref<HTMLElement | null>(null);
const sliderRef = ref<HTMLElement | null>(null);
const summaryRef = ref<HTMLElement | null>(null);

onMounted(() => {
  const elements = [headerRef.value, sliderRef.value, summaryRef.value];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  elements.forEach(el => {
    if (el) observer.observe(el);
  });

  startAuto();
  document.addEventListener('visibilitychange', onVisibilityChange);
});

onUnmounted(() => {
  stopAuto();
  document.removeEventListener('visibilitychange', onVisibilityChange);
});
</script>

<style scoped>
.about-section {
  background-color: var(--bg-color);
}

/* ===== 재단소식 슬라이드 ===== */
/* 좌우 여백 안쪽에 화살표가 들어간다 */
.news-slider {
  position: relative;
  padding: 0 52px;
  margin-bottom: 60px;
}

/* 제목 한 줄이 324px 안팎인데 화살표 자리를 빼면 309px 밖에 나오지 않아 끝 글자가 흘러내린다.
   좌우에 여유가 있는 화면에서는 슬라이드만 테두리 밖으로 조금 내보내 카드를 넓힌다.
   1300px 보다 좁으면 넘칠 수 있어 두지 않는다. (알림마당 소식 목록과 같은 처리다) */
@media (min-width: 1300px) {
  .news-slider {
    margin-left: -56px;
    margin-right: -56px;
  }
}

/* 넘기는 동안 두 묶음이 같은 칸에 겹치게 한다.
   위아래로 쌓이면 묶음 높이가 잠깐 두 배가 되어 아래 내용이 출렁인다. */
.news-stage {
  display: grid;
  /* 옆으로 미끄러지는 묶음이 바깥으로 비어져 나오지 않게 잘라 낸다.
     다만 자르는 선을 카드에 딱 붙이면 마우스를 올렸을 때 생기는 그림자까지 잘린다.
     그림자가 번지는 폭(옆 9px, 위 1px, 아래 17px)보다 넉넉하게 안쪽 여백을 두어
     자르는 선을 밀어내고, 같은 크기의 음수 바깥 여백으로 되돌려 카드 폭과
     위아래 간격은 그대로 둔다.
     (안쪽 여백만큼 묶음이 덜 밀려나므로 미끄러지는 거리도 그만큼 늘려 두었다) */
  overflow: hidden;
  padding: 20px 40px 60px;
  margin: -14px -40px -54px;
}

.news-stage > .news-page {
  grid-area: 1 / 1;
}

.news-page {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  /* 마지막 묶음이 세 장을 못 채워도 카드 폭은 그대로 둔다 */
  align-items: stretch;
}

.news-card {
  padding: 0;
  overflow: hidden;
  text-align: left;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  cursor: pointer;
}

/* .glass-card:hover 의 살짝 떠오르는 효과는 전역의 .reveal.active 가 덮어쓴다.
   (둘 다 우선순위가 같고 .reveal.active 가 뒤에 선언되어 있다)
   카드가 눌리는 요소가 되었으므로 scoped 규칙으로 되살린다. */
.news-card:hover {
  transform: translateY(-5px);
  /* 전역 .glass-card:hover 의 그림자(0 20px 40px, 검정 40%)는 번지는 폭이 넓어
     잘린 자국이 눈에 띈다. 카드 슬라이드 안에서는 얇고 옅은 그림자를 쓴다. */
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.16);
}

/* 키보드로 이동할 때만 테두리를 보여준다. */
.news-card:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 3px;
}

.news-thumb {
  height: 180px;
  overflow: hidden;
  background: #e9eef3;
}

.news-thumb img,
.news-thumb-fallback {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.news-body {
  padding: 24px 18px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  /* 사진 카드에는 날짜와 요약이 없어 묶음마다 카드 높이가 달라지고,
     슬라이드가 끝나는 순간 아래 내용이 그만큼 튄다. 글 칸의 최소 높이를
     소식 카드에 맞춰 두어 어느 묶음에서나 높이가 같게 한다. */
  min-height: 185px;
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
  color: var(--text-primary);
  margin-bottom: 12px;
  /* 제목이 길어 줄이 바뀌더라도 낱말 가운데서 잘리지 않게 한다 */
  word-break: keep-all;
}

.news-summary {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
  font-weight: 300;
  word-break: keep-all;
  /* 요약이 긴 소식이 들어와도 카드 높이가 혼자 늘어나지 않도록 세 줄에서 끊는다 */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  overflow: hidden;
}

/* 카드 바깥 여백에 놓이는 화살표 */
.news-nav {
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

.news-nav:hover {
  opacity: 1;
  color: var(--primary-color);
}

/* 글꼴 기준선 때문에 아래로 처지는 화살표를 올려 맞춘다 */
.news-nav > span {
  display: block;
  transform: translateY(-0.15em);
}

.news-nav.prev {
  left: 0;
}

.news-nav.next {
  right: 0;
}

.news-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 26px;
}

.news-dot {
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

.news-dot.active {
  background: var(--primary-color);
  opacity: 1;
}

/* 옆으로 미끄러지며 바뀐다.
   들어오는 묶음과 나가는 묶음이 같은 칸에 겹쳐 있으므로,
   한쪽은 바깥에서 들어오고 다른 쪽은 반대편 바깥으로 빠져나간다. */
.news-slide-next-enter-active,
.news-slide-next-leave-active,
.news-slide-prev-enter-active,
.news-slide-prev-leave-active {
  transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 100%만 밀면 .news-stage 의 안쪽 여백(40px) 안에 묶음 가장자리가 남아 보인다.
   그 여백까지 넘어가도록 40px 을 더 민다. */
/* 다음 묶음: 오른쪽에서 들어오고, 보던 묶음은 왼쪽으로 빠진다 */
.news-slide-next-enter-from {
  transform: translateX(calc(100% + 40px));
}

.news-slide-next-leave-to {
  transform: translateX(calc(-100% - 40px));
}

/* 이전 묶음: 반대 방향 */
.news-slide-prev-enter-from {
  transform: translateX(calc(-100% - 40px));
}

.news-slide-prev-leave-to {
  transform: translateX(calc(100% + 40px));
}

/* 움직임을 줄이도록 설정한 사용자에게는 미끄러지지 않고 바로 바뀐다 */
@media (prefers-reduced-motion: reduce) {
  .news-slide-next-enter-active,
  .news-slide-next-leave-active,
  .news-slide-prev-enter-active,
  .news-slide-prev-leave-active {
    transition: none;
  }
}

.about-summary {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px;
  border: 1px dashed var(--border-color-hover);
  background: radial-gradient(circle at center, rgba(197, 168, 128, 0.04) 0%, transparent 100%), var(--bg-card);
}

.summary-content {
  max-width: 800px;
  text-align: center;
}

.summary-title {
  color: var(--secondary-color);
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 20px;
}

.summary-text {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.8;
  word-break: keep-all;
  font-weight: 300;
}

.summary-actions {
  margin-top: 30px;
  text-align: center;
}

.summary-actions .btn {
  font-size: 0.9rem;
  padding: 10px 24px;
}

.summary-actions .btn .arrow {
  margin-left: 6px;
  transition: transform var(--transition-fast);
  display: inline-block;
}

.summary-actions .btn:hover .arrow {
  transform: translateX(4px);
}

@media (max-width: 1024px) {
  .news-page {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 좁은 화면에서는 카드를 한 줄에 하나씩 쌓는다 */
@media (max-width: 768px) {
  .news-slider {
    padding: 0 34px;
  }

  .news-page {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .news-nav {
    top: 120px;
  }

  .about-summary {
    padding: 30px;
  }
  
  .summary-title {
    font-size: 1.25rem;
  }
}
</style>
