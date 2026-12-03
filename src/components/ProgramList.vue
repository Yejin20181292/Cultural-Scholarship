<template>
  <ul class="grant-programs">
    <li v-for="(program, i) in programs" :key="program.title" class="grant-program">
      <h3 class="grant-program-title">
        <span class="grant-program-mark">{{ program.title }}</span>
      </h3>

      <p v-for="(line, j) in program.lines" :key="j" class="grant-program-line">
        {{ line }}
      </p>

      <button
        type="button"
        class="btn btn-outline grant-program-btn"
        :aria-expanded="open === i"
        :aria-controls="`${idBase}-figures-${i}`"
        @click="toggle(i)"
      >
        {{ buttonLabel }}
      </button>

      <div v-if="open === i" :id="`${idBase}-figures-${i}`" class="grant-figures">
        <p>{{ figuresNote }}</p>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue';

export interface ProgramItem {
  title: string;
  // 설명 문구. 줄 수는 사업마다 다르다.
  lines: string[];
}

// 재단사업의 두 탭이 같은 모양의 목록을 쓴다.
// 펼침 상태를 컴포넌트가 들고 있어 탭끼리 서로 영향을 주지 않는다.
withDefaults(
  defineProps<{
    programs: ProgramItem[];
    buttonLabel?: string;
    figuresNote?: string;
  }>(),
  {
    buttonLabel: '선발 인원 및 지급 현황',
    figuresNote: '준비 중입니다.'
  }
);

// 같은 화면에 목록이 둘 있어도 id가 겹치지 않게 한다
const idBase = useId();

// 한 번에 하나만 펼친다. 아무것도 펼치지 않았으면 null.
const open = ref<number | null>(null);

const toggle = (i: number) => {
  open.value = open.value === i ? null : i;
};
</script>

<style scoped>
/* ----- 사업 종류별 안내 ----- */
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
</style>
