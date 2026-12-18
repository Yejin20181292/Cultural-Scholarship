<template>
  <ul class="grant-programs">
    <li v-for="(program, i) in programs" :key="program.title" class="grant-program">
      <h3 class="grant-program-title">
        <span class="grant-program-mark">{{ program.title }}</span>
      </h3>

      <p v-for="(line, j) in program.lines" :key="j" class="grant-program-line">
        {{ line }}
      </p>

      <!-- 설명 아래에 붙는 누계 한 줄 -->
      <p v-if="program.summary" class="grant-program-sum">
        <span v-if="program.summary.span" class="sum-span">{{ program.summary.span }}</span>
        <span v-for="(item, k) in program.summary.items" :key="k" class="sum-item">
          <span class="sum-label">{{ item.label }}</span>
          <strong class="sum-value">
            <span v-if="item.money" class="sum-won" aria-hidden="true">&#8361;</span>{{ item.value }}
          </strong>
        </span>
      </p>

      <button
        v-if="!alwaysOpen"
        type="button"
        class="btn btn-outline grant-program-btn"
        :aria-expanded="open === i"
        :aria-controls="`${idBase}-figures-${i}`"
        @click="toggle(i)"
      >
        {{ buttonLabel }}
      </button>

      <div
        v-if="alwaysOpen || open === i"
        :id="`${idBase}-figures-${i}`"
        class="grant-figures"
        :class="{ 'is-static': alwaysOpen }"
      >
        <!-- 표가 있으면 표를, 없으면 준비 중 안내를 보여준다 -->
        <template v-if="program.figures">
          <h4 v-if="program.figures.title" class="fig-title">{{ program.figures.title }}</h4>

          <div class="fig-table-wrapper">
          <table class="fig-table">
            <!-- 모든 칸을 같은 폭으로 못 박아, 쪽을 넘겨도 칸 너비가 흔들리지 않게 한다 -->
            <colgroup>
              <col
                v-for="(col, c) in program.figures.columns"
                :key="c"
                :style="{ width: `${100 / program.figures.columns.length}%` }"
              />
            </colgroup>
            <thead>
              <tr v-if="program.figures.groups">
                <th
                  v-for="g in program.figures.groups"
                  :key="g.label"
                  :colspan="g.span"
                  :rowspan="g.rows ?? 1"
                  :scope="g.span > 1 ? 'colgroup' : 'col'"
                >
                  {{ g.label }}
                </th>
              </tr>
              <tr v-if="headerSubColumns(program.figures).length">
                <th v-for="col in headerSubColumns(program.figures)" :key="col" scope="col">{{ col }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, r) in pagedRows(program.figures, i)" :key="r">
                <td
                  v-for="(cell, c) in row"
                  :key="c"
                  :class="isMoney(program.figures, c) ? 'fig-money' : 'fig-plain'"
                >
                  <span v-if="isMoney(program.figures, c)" class="fig-won" aria-hidden="true">&#8361;</span>{{ cell }}
                </td>
              </tr>
            </tbody>
          </table>
          <!-- 쪽 넘김 -->
          <div v-if="figPageCount(program.figures) > 1" class="fig-pager">
            <button
              type="button"
              class="fig-page-nav"
              :disabled="pageOf(i) === 0"
              @click="setPage(i, pageOf(i) - 1)"
              aria-label="이전 쪽"
            >
              <span aria-hidden="true">&#8249;</span>
            </button>

            <button
              v-for="n in figPageCount(program.figures)"
              :key="n"
              type="button"
              class="fig-page-num"
              :class="{ active: n - 1 === pageOf(i) }"
              :aria-current="n - 1 === pageOf(i) ? 'page' : undefined"
              @click="setPage(i, n - 1)"
            >
              {{ n }}
            </button>

            <button
              type="button"
              class="fig-page-nav"
              :disabled="pageOf(i) >= figPageCount(program.figures) - 1"
              @click="setPage(i, pageOf(i) + 1)"
              aria-label="다음 쪽"
            >
              <span aria-hidden="true">&#8250;</span>
            </button>
            </div>
          </div>
        </template>

        <p v-else>{{ figuresNote }}</p>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue';

// 버튼을 눌렀을 때 펼쳐지는 표.
export interface ProgramFigures {
  // 표 위에 올리는 제목. 없으면 표만 나온다.
  title?: string;
  // 머리글 윗줄(묶음). 없으면 한 줄짜리 머리글이 된다.
  groups?: { label: string; span: number; rows?: number }[];
  columns: string[];
  // 금액 열 번호(0부터). 기본값은 마지막 두 열.
  moneyColumns?: number[];
  // 한 쪽에 보여줄 행 수. 없으면 전부 한 쪽에 보여준다.
  pageSize?: number;
  rows: string[][];
}

export interface ProgramItem {
  title: string;
  // 설명 문구. 줄 수는 사업마다 다르다.
  lines: string[];
  // 설명 아래에 한 줄로 보여주는 누계. 없으면 나오지 않는다.
  // span은 맨 앞에 붙는 기간, items는 '이름 + 값' 묶음이다.
  summary?: {
    span?: string;
    items: { label: string; value: string; money?: boolean }[];
  };
  // 없으면 버튼을 눌렀을 때 figuresNote 안내만 나온다.
  figures?: ProgramFigures;
}

// 재단사업의 두 탭이 같은 모양의 목록을 쓴다.
// 펼침 상태를 컴포넌트가 들고 있어 탭끼리 서로 영향을 주지 않는다.
withDefaults(
  defineProps<{
    programs: ProgramItem[];
    buttonLabel?: string;
    figuresNote?: string;
    // true면 버튼 없이 표를 처음부터 펼쳐 둔다
    alwaysOpen?: boolean;
  }>(),
  {
    buttonLabel: '선발 인원 및 지급 현황',
    figuresNote: '준비 중입니다.',
    alwaysOpen: false
  }
);

// 같은 화면에 목록이 둘 있어도 id가 겹치지 않게 한다
const idBase = useId();

// 한 번에 하나만 펼친다. 아무것도 펼치지 않았으면 null.
const open = ref<number | null>(null);

// 표의 현재 쪽을 사업 번호별로 들고 있다. 다른 사업을 펼치면 첫 쪽으로 되돌린다.
const figPages = ref<Record<number, number>>({});
const pageOf = (i: number) => figPages.value[i] ?? 0;
const setPage = (i: number, n: number) => {
  figPages.value[i] = n;
};

const toggle = (i: number) => {
  open.value = open.value === i ? null : i;
  setPage(i, 0);
};

// 머리글 아랫줄에 들어갈 칸. 윗줄에서 세로로 합쳐진(rows: 2) 칸은 빼고 센다.
const headerSubColumns = (figures: ProgramFigures) => {
  if (!figures.groups) return figures.columns;
  const out: string[] = [];
  let at = 0;
  for (const g of figures.groups) {
    if ((g.rows ?? 1) < 2) out.push(...figures.columns.slice(at, at + g.span));
    at += g.span;
  }
  return out;
};

const figPageCount = (figures: ProgramFigures) =>
  figures.pageSize ? Math.ceil(figures.rows.length / figures.pageSize) : 1;

const pagedRows = (figures: ProgramFigures, i: number) => {
  if (!figures.pageSize) return figures.rows;
  const start = pageOf(i) * figures.pageSize;
  return figures.rows.slice(start, start + figures.pageSize);
};

// 금액 열은 ₩를 왼쪽에, 숫자를 오른쪽에 붙여 자릿수를 비교하기 쉽게 한다.
const isMoney = (figures: ProgramFigures, col: number) => {
  const money = figures.moneyColumns ?? [figures.columns.length - 2, figures.columns.length - 1];
  return money.includes(col);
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

/* 설명 아래 누계 한 줄. 값만 파랗게 키워 눈에 띄게 한다.
   좁은 화면에서는 묶음 단위로 줄이 바뀐다. */
.grant-program-sum {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  /* 가로 간격은 각 덩어리의 좌우 여백이 맡는다. 여기서는 줄 간격만 둔다. */
  gap: 10px 0;
  margin: 16px 0 0;
  /* 설명 문구와 누계를 가르는 가는 줄. 공통 토큰보다 조금 진하다. */
  padding-top: 16px;
  border-top: 1px solid rgba(6, 91, 137, 0.18);
  font-size: 0.95rem;
  font-weight: 300;
  color: var(--text-secondary);
}

.sum-span {
  padding-right: 28px;
  color: var(--text-muted);
}

.sum-item {
  display: inline-flex;
  align-items: baseline;
  /* 이름과 숫자 사이 */
  gap: 14px;
  /* 덩어리마다 좌우로 넉넉히 띄우고, 사이를 가는 세로줄로 가른다 */
  padding: 0 28px;
  border-left: 1px solid rgba(6, 91, 137, 0.18);
  /* 이름과 값이 따로 떨어지지 않게 한다 */
  white-space: nowrap;
}

.sum-item:last-child {
  padding-right: 0;
}

.sum-label {
  color: var(--text-muted);
}

.sum-value {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--primary-color);
  font-variant-numeric: tabular-nums;
}

.sum-won {
  margin-right: 3px;
  font-weight: 400;
  color: var(--text-muted);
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

/* 표 위 제목. 파란 배경 위에 놓인다. */
.fig-title {
  margin: 0 0 14px;
  font-size: 1rem;
  font-weight: 700;
  color: var(--primary-color);
}

/* 펼쳐지는 표. 좁은 화면에서는 가로로 밀어 본다. */
.fig-table-wrapper {
  overflow-x: auto;
  background: #fff;
  border-radius: 4px;
}

.fig-table {
  width: 100%;
  /* 칸 폭을 내용이 아니라 colgroup 값으로 정한다. 쪽마다 폭이 달라지지 않는다. */
  table-layout: fixed;
  /* 여섯 칸이 같은 폭일 때 가장 긴 금액이 들어갈 만큼은 확보한다 */
  min-width: 780px;
  border-collapse: collapse;
  font-size: 0.88rem;
}

.fig-table th,
.fig-table td {
  padding: 9px 9px;
  border: 1px solid var(--border-color);
  white-space: nowrap;
}

.fig-table thead th {
  background: rgba(6, 91, 137, 0.07);
  color: var(--text-primary);
  font-weight: 700;
  text-align: center;
}

.fig-table tbody tr:nth-child(even) {
  background: rgba(6, 91, 137, 0.02);
}

.fig-plain {
  text-align: center;
  color: var(--text-secondary);
}

/* ₩를 칸 왼쪽에 띄우고 숫자는 오른쪽으로 붙인다 */
.fig-money {
  text-align: right;
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}

.fig-won {
  float: left;
  color: var(--text-muted);
}

/* 표 아래 쪽 번호 */
.fig-pager {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  margin-top: 16px;
  /* 쪽 번호가 흰 상자 아래 끝에 붙지 않도록 여백을 둔다 */
  margin-bottom: 18px;
}

.fig-page-num,
.fig-page-nav {
  min-width: 32px;
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  background: #fff;
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 0.86rem;
  line-height: 1;
  cursor: pointer;
  transition: color var(--transition-fast), border-color var(--transition-fast), background var(--transition-fast);
}

.fig-page-num:hover:not(.active),
.fig-page-nav:hover:not(:disabled) {
  color: var(--primary-color);
  border-color: var(--primary-color);
}

.fig-page-num.active {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: #fff;
  font-weight: 700;
}

.fig-page-nav:disabled {
  opacity: 0.35;
  cursor: default;
}

.fig-page-nav > span {
  display: block;
  /* 글꼴 기준선 때문에 처지는 화살표를 올려 맞춘다 */
  transform: translateY(-0.08em);
  font-size: 1.1rem;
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

  /* 좁은 화면에서는 세로줄을 걷고 한 줄에 하나씩 쌓는다 */
  .grant-program-sum {
    gap: 8px 0;
    font-size: 0.9rem;
  }

  .sum-span {
    width: 100%;
    padding-right: 0;
  }

  .sum-item {
    width: 100%;
    justify-content: space-between;
    padding: 0;
    border-left: 0;
  }

  .sum-value {
    font-size: 1.08rem;
  }
}
</style>
