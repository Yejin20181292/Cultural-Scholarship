<template>
  <div class="program-gallery">
    <!-- 사진 위 문구. 쓰는 쪽에서 넣는다. -->
    <div class="grant-intro">
      <slot />
    </div>

    <!-- 사진을 perPage장씩 넘겨 보는 묶음 -->
    <div class="grant-gallery">
      <button
        v-if="pageCount > 1"
        type="button"
        class="grant-nav prev"
        @click="stepPage(-1)"
        aria-label="이전 사진 보기"
      >
        <span aria-hidden="true">&#8249;</span>
      </button>

      <div class="grant-stage">
        <Transition name="grant-fade">
          <div class="grant-photos" :key="page">
            <figure v-for="photo in visiblePhotos" :key="photo.src" class="grant-photo">
              <span class="grant-photo-frame">
                <img :src="photo.src" :alt="photo.caption" />
              </span>
              <figcaption>{{ photo.caption }}</figcaption>
            </figure>
          </div>
        </Transition>
      </div>

      <button
        v-if="pageCount > 1"
        type="button"
        class="grant-nav next"
        @click="stepPage(1)"
        aria-label="다음 사진 보기"
      >
        <span aria-hidden="true">&#8250;</span>
      </button>

      <div v-if="pageCount > 1" class="grant-dots">
        <button
          v-for="n in pageCount"
          :key="n"
          type="button"
          class="grant-dot"
          :class="{ active: n - 1 === page }"
          :aria-label="`${n}번째 사진 묶음 보기`"
          :aria-current="n - 1 === page"
          @click="page = n - 1"
        ></button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

export interface ProgramPhoto {
  src: string;
  caption: string;
}

// 재단사업의 두 탭이 같은 머리 영역을 쓴다.
// 사진 목록과 문구만 탭마다 다르게 넘긴다.
const props = withDefaults(
  defineProps<{
    photos: ProgramPhoto[];
    perPage?: number;
  }>(),
  { perPage: 3 }
);

const page = ref(0);
const pageCount = computed(() => Math.max(Math.ceil(props.photos.length / props.perPage), 1));
const visiblePhotos = computed(() =>
  props.photos.slice(page.value * props.perPage, (page.value + 1) * props.perPage)
);

const stepPage = (delta: number) => {
  page.value = (page.value + delta + pageCount.value) % pageCount.value;
};
</script>

<style scoped>
/* ===== 사업 소개 머리 영역 ===== */
/* 가운데 두 줄 문구 */
.grant-intro {
  text-align: center;
  margin-bottom: 52px;
}

/* 이 문단은 <slot>으로 받은 것이라 부모 컴포넌트의 scope를 달고 온다.
   :deep()로 감싸지 않으면 scoped 규칙이 전혀 걸리지 않는다. */
.grant-intro :deep(p) {
  margin: 0 0 8px;
  /* 사진 위에서 한눈에 들어오도록 본문보다 크게 쓴다 */
  font-size: 1.75rem;
  line-height: 1.7;
  /* 글자가 커지면 300은 흐려 보여 한 단계 올린다 */
  font-weight: 400;
  letter-spacing: -0.01em;
  color: var(--text-primary);
  /* 좁은 화면에서 낱말 중간이 끊기지 않게 한다 */
  word-break: keep-all;
}

.grant-intro :deep(strong) {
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

  .grant-intro :deep(p) {
    font-size: 1.28rem;
    line-height: 1.7;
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
</style>
