<template>
  <figure class="trend">
    <figcaption class="trend-head">
      <h3 class="trend-title">연도별 지급 현황</h3>
      <p class="trend-desc">
        {{ firstYear }}년 첫 장학생을 선발한 이래 {{ lastYear }}년까지 {{ points.length }}개 해 동안,
        해마다 지급한 장학금과 선발한 인원입니다.
      </p>
    </figcaption>

    <div
      class="trend-plot"
      ref="plotEl"
      tabindex="0"
      role="application"
      :aria-label="`${firstYear}년부터 ${lastYear}년까지 해마다 지급한 장학금과 선발 인원. 좌우 방향키로 해를 옮길 수 있습니다.`"
      @mouseleave="active = null"
      @blur="active = null"
      @keydown="onKey"
    >
      <svg class="trend-svg" :width="g.W" :height="g.H" :viewBox="`0 0 ${g.W} ${g.H}`" aria-hidden="true">
        <!-- 위 칸 : 해마다 지급한 금액 -->
        <g class="panel">
          <rect class="swatch" :x="g.PAD.l" :y="g.topA - 20" width="9" height="9" rx="2" />
          <text class="panel-title" :x="g.PAD.l + 15" :y="g.topA - 12">지급액 · 억원</text>

          <template v-for="t in amountTicks" :key="`ag${t}`">
            <line class="grid" :x1="g.PAD.l" :x2="g.W - g.PAD.r" :y1="yA(t)" :y2="yA(t)" />
            <text class="tick" :x="g.PAD.l - 9" :y="yA(t) + 4">{{ t }}</text>
          </template>

          <path
            v-for="(p, i) in points"
            :key="`b${p.year}`"
            class="bar"
            :class="{ 'is-dim': active !== null && active !== i }"
            :d="barPath(g.barX(i), yA(toEok(p.amount)), g.barW, g.baseA - yA(toEok(p.amount)))"
          />

          <!-- 가장 많이 지급한 해만 숫자를 적는다. 모든 막대에 적으면 읽히지 않는다.
               해를 짚는 동안에는 말풍선이 그 자리를 대신하므로 비켜 준다. -->
          <text
            v-if="active === null"
            class="peak"
            :x="g.labelX(peakAmount.i)"
            :y="yA(toEok(peakAmount.p.amount)) - 8"
          >{{ toEok(peakAmount.p.amount).toFixed(1) }}억</text>

          <line class="base" :x1="g.PAD.l" :x2="g.W - g.PAD.r" :y1="g.baseA" :y2="g.baseA" />
        </g>

        <!-- 아래 칸 : 해마다 선발한 인원 -->
        <g class="panel">
          <rect class="swatch swatch-b" :x="g.PAD.l" :y="g.topB - 20" width="9" height="9" rx="2" />
          <text class="panel-title" :x="g.PAD.l + 15" :y="g.topB - 12">선발 인원 · 명</text>

          <template v-for="t in countTicks" :key="`cg${t}`">
            <line class="grid" :x1="g.PAD.l" :x2="g.W - g.PAD.r" :y1="yB(t)" :y2="yB(t)" />
            <text class="tick" :x="g.PAD.l - 9" :y="yB(t) + 4">{{ t }}</text>
          </template>

          <path class="area" :d="areaPath" />
          <polyline class="line" :points="linePoints" />
          <circle
            v-if="active !== null"
            class="dot"
            :cx="g.centreX(active)"
            :cy="yB(points[active].count)"
            r="4.5"
          />
          <text
            v-if="active === null"
            class="peak"
            :x="g.labelX(peakCount.i)"
            :y="yB(peakCount.p.count) - 10"
          >{{ peakCount.p.count.toLocaleString('ko-KR') }}명</text>

          <line class="base" :x1="g.PAD.l" :x2="g.W - g.PAD.r" :y1="g.baseB" :y2="g.baseB" />
        </g>

        <!-- 두 칸을 함께 가로지르는 세로선 -->
        <line
          v-if="active !== null"
          class="cross"
          :x1="g.centreX(active)"
          :x2="g.centreX(active)"
          :y1="g.topA - 6"
          :y2="g.baseB"
        />

        <!-- 아래 연도 — 두 칸이 함께 쓴다 -->
        <text
          v-for="i in labelIndexes"
          :key="`y${i}`"
          class="tick year"
          :class="{ 'is-on': active === i }"
          :x="g.yearX(i)"
          :y="g.H - 8"
        >{{ points[i].year }}</text>

        <!-- 마우스를 받는 투명한 칸. 해마다 하나씩 둔다. -->
        <rect
          v-for="(p, i) in points"
          :key="`h${p.year}`"
          class="hit"
          :x="g.slotX(i)"
          :y="g.topA - 6"
          :width="g.slotW"
          :height="g.baseB - g.topA + 6"
          @mouseenter="active = i"
        />
      </svg>

      <!-- 짚은 해의 값 -->
      <div v-if="activePoint" class="trend-tip" :style="tipStyle">
        <span class="tip-year">{{ activePoint.year }}년</span>
        <span class="tip-row">
          <i class="tip-key"></i>지급액
          <strong>{{ activePoint.amount.toLocaleString('ko-KR') }}원</strong>
        </span>
        <span class="tip-row">
          <i class="tip-key tip-key-b"></i>선발 인원
          <strong>{{ activePoint.count.toLocaleString('ko-KR') }}명</strong>
        </span>
      </div>
    </div>

    <!-- 그림을 못 보거나 정확한 숫자가 필요한 분을 위한 표 -->
    <details class="trend-table">
      <summary>표로 보기</summary>
      <div class="table-scroll">
        <table>
          <caption class="sr-only">연도별 장학금 지급액과 선발 인원</caption>
          <thead>
            <tr><th scope="col">연도</th><th scope="col">지급액</th><th scope="col">선발 인원</th></tr>
          </thead>
          <tbody>
            <tr v-for="p in reversed" :key="`r${p.year}`">
              <th scope="row">{{ p.year }}</th>
              <td>{{ p.amount.toLocaleString('ko-KR') }}원</td>
              <td>{{ p.count.toLocaleString('ko-KR') }}명</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">합계</th>
              <td>{{ trendAmountTotal.toLocaleString('ko-KR') }}원</td>
              <td>{{ trendCountTotal.toLocaleString('ko-KR') }}명</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </details>
  </figure>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { yearlyTrend, trendAmountTotal, trendCountTotal } from '../data/yearlyTrend.ts';

const points = yearlyTrend;
const reversed = [...points].reverse();
const firstYear = points[0]?.year ?? 0;
const lastYear = points[points.length - 1]?.year ?? 0;

const toEok = (won: number) => won / 100_000_000;

// 가장 큰 값보다 조금 위에서 끝나는, 보기 좋은 눈금 간격을 고른다.
const niceStep = (max: number, steps: number) => {
  const raw = max / steps;
  const unit = Math.pow(10, Math.floor(Math.log10(raw)));
  for (const m of [1, 2, 2.5, 5, 10]) {
    if (unit * m >= raw) return unit * m;
  }
  return unit * 10;
};

// 금액 칸은 눈금 다섯 칸, 인원 칸은 키가 절반이라 두 칸만 둔다.
const A_STEPS = 5;
const B_STEPS = 2;
const amountStep = niceStep(Math.max(...points.map((p) => toEok(p.amount)), 1), A_STEPS);
const amountMax = amountStep * A_STEPS;
const countStep = niceStep(Math.max(...points.map((p) => p.count), 1), B_STEPS);
const countMax = countStep * B_STEPS;
const amountTicks = Array.from({ length: A_STEPS + 1 }, (_, i) => +(amountStep * i).toFixed(2));
const countTicks = Array.from({ length: B_STEPS + 1 }, (_, i) => +(countStep * i).toFixed(2));

// 가장 큰 해를 찾는다. 그 해에만 숫자를 적는다.
const pick = (key: 'amount' | 'count') => {
  let i = 0;
  points.forEach((p, n) => { if (p[key] > points[i][key]) i = n; });
  return { i, p: points[i] };
};
const peakAmount = pick('amount');
const peakCount = pick('count');

// 글자가 일그러지지 않게 그리려면 실제 화면 크기를 알아야 한다.
// 자리 크기가 바뀔 때마다 다시 재고, 잰 값을 그대로 좌표로 쓴다.
const plotEl = ref<HTMLElement | null>(null);
const boxW = ref(1100);

const g = computed(() => {
  const W = Math.max(boxW.value, 280);
  const narrow = W < 560;
  const H = narrow ? 330 : W < 900 ? 390 : 430;
  const PAD = { t: 26, r: narrow ? 8 : 16, b: 26, l: narrow ? 32 : 44 };
  // 아래 칸 제목이 들어갈 자리를 두 칸 사이에 비워 둔다.
  const gap = 44;
  const bodyH = H - PAD.t - PAD.b - gap;
  const hA = Math.round(bodyH * 0.68);
  const hB = bodyH - hA;
  const topA = PAD.t;
  const baseA = topA + hA;
  const topB = baseA + gap;
  const baseB = topB + hB;

  const plotW = W - PAD.l - PAD.r;
  const slotW = plotW / points.length;
  // 막대는 칸을 다 채우지 않는다. 남는 자리가 막대 사이를 갈라 주는 여백이 된다.
  const barW = Math.max(Math.min(slotW * 0.62, 24), 2);
  const slotX = (i: number) => PAD.l + slotW * i;
  const centreX = (i: number) => slotX(i) + slotW / 2;
  const barX = (i: number) => centreX(i) - barW / 2;
  // 숫자를 적을 때 그림 밖으로 밀려나지 않게 양 끝에서 끌어당긴다.
  const labelX = (i: number) => Math.min(Math.max(centreX(i), PAD.l + 22), W - PAD.r - 22);
  // 네 자리 연도는 11px 로 26px 안팎이다. 반쪽 너비만큼 양 끝에서 떼어 놓는다.
  const yearX = (i: number) => Math.min(Math.max(centreX(i), 14), W - 14);

  return { W, H, PAD, narrow, topA, baseA, topB, baseB, hA, hB, plotW, slotW, barW, slotX, centreX, barX, labelX, yearX };
});

const yA = (eok: number) => g.value.baseA - (eok / amountMax) * g.value.hA;
const yB = (n: number) => g.value.baseB - (n / countMax) * g.value.hB;

// 막대는 위쪽 두 귀퉁이만 둥글고 바닥은 각지다. 아주 낮은 막대에서는 둥글기를 줄인다.
const barPath = (x: number, y: number, w: number, h: number) => {
  if (h <= 0.4) return `M${x},${y} h${w} v0.4 h${-w} Z`;
  const r = Math.min(4, w / 2, h);
  return `M${x},${y + h} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${y + h} Z`;
};

const linePoints = computed(() =>
  points.map((p, i) => `${g.value.centreX(i).toFixed(1)},${yB(p.count).toFixed(1)}`).join(' ')
);

const areaPath = computed(() => {
  const { centreX, baseB } = g.value;
  const head = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${centreX(i).toFixed(1)},${yB(p.count).toFixed(1)}`)
    .join(' ');
  return `${head} L${centreX(points.length - 1).toFixed(1)},${baseB} L${centreX(0).toFixed(1)},${baseB} Z`;
});

// 연도는 다 적으면 겹친다. 자리가 좁으면 더 띄엄띄엄 적되 맨 끝 해는 꼭 넣는다.
const labelIndexes = computed(() => {
  const every = g.value.plotW < 430 ? 10 : 5;
  const out: number[] = [];
  points.forEach((p, i) => { if (p.year % every === 0) out.push(i); });
  const last = points.length - 1;
  if (!out.includes(last)) {
    if (out.length && last - out[out.length - 1] < (every === 10 ? 4 : 3)) out.pop();
    out.push(last);
  }
  return out;
});

const active = ref<number | null>(null);
const activePoint = computed(() => (active.value === null ? null : points[active.value]));

// 마우스를 못 쓰는 사람도 같은 값을 볼 수 있어야 한다.
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    const step = e.key === 'ArrowRight' ? 1 : -1;
    const from = active.value ?? (step > 0 ? -1 : points.length);
    active.value = Math.min(Math.max(from + step, 0), points.length - 1);
  } else if (e.key === 'Escape') {
    active.value = null;
  }
};

// 말풍선은 그림 위에 얹는다. 양 끝에서는 바깥으로 나가지 않게 붙이는 쪽을 바꾼다.
const tipStyle = computed(() => {
  if (active.value === null) return {};
  const { centreX, W } = g.value;
  const x = centreX(active.value);
  const ratio = x / W;
  return {
    left: `${x.toFixed(1)}px`,
    transform: ratio > 0.76 ? 'translateX(-100%)' : ratio < 0.17 ? 'translateX(0)' : 'translateX(-50%)'
  };
});

let ro: ResizeObserver | null = null;
onMounted(() => {
  if (!plotEl.value) return;
  boxW.value = plotEl.value.clientWidth;
  ro = new ResizeObserver((entries) => {
    boxW.value = Math.round(entries[0].contentRect.width);
  });
  ro.observe(plotEl.value);
});
onUnmounted(() => ro?.disconnect());
</script>

<style scoped>
/* 그래프에만 쓰는 색. 두 색은 색각 이상이 있어도 구분되는 짝으로 골랐다. */
.trend {
  --series-amount: #065b89;
  --series-count: #e76624;
  --grid-line: rgba(6, 91, 137, 0.1);
  --base-line: rgba(6, 91, 137, 0.28);
  margin: 52px 0 0;
}

.trend-head {
  text-align: center;
  margin-bottom: 26px;
}

.trend-title {
  margin: 0 0 8px;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--accent-color);
  letter-spacing: -0.01em;
}

.trend-desc {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 300;
  color: var(--text-secondary);
  word-break: keep-all;
}

.trend-plot {
  position: relative;
  outline: none;
}

.trend-plot:focus-visible {
  outline: 2px solid var(--secondary-color);
  outline-offset: 6px;
  border-radius: 6px;
}

.trend-svg {
  display: block;
}

/* 눈금선과 바닥선은 자료보다 뒤로 물러나 있어야 한다 */
.grid {
  stroke: var(--grid-line);
  stroke-width: 1;
}

.base {
  stroke: var(--base-line);
  stroke-width: 1;
}

.tick {
  font-size: 11px;
  fill: var(--text-muted);
  text-anchor: end;
  font-variant-numeric: tabular-nums;
}

.year {
  text-anchor: middle;
  transition: fill var(--transition-fast);
}

.year.is-on {
  fill: var(--accent-color);
  font-weight: 600;
}

/* 칸 제목 옆의 작은 네모가 그 칸의 색을 알려 준다 */
.swatch {
  fill: var(--series-amount);
}

.swatch-b {
  fill: var(--series-count);
}

.panel-title {
  font-size: 12px;
  font-weight: 600;
  fill: var(--text-secondary);
  letter-spacing: 0.01em;
}

.bar {
  fill: var(--series-amount);
  transition: opacity var(--transition-fast);
}

/* 짚은 해를 도드라지게 한다. 너무 많이 흐리면 그래프 전체가 바래 보여 살짝만 낮춘다. */
.bar.is-dim {
  opacity: 0.55;
}

.area {
  fill: var(--series-count);
  opacity: 0.12;
}

.line {
  fill: none;
  stroke: var(--series-count);
  stroke-width: 2;
  stroke-linejoin: round;
  stroke-linecap: round;
}

.dot {
  fill: var(--series-count);
  /* 바탕색 테두리를 둘러 선 위에서도 또렷하게 보인다 */
  stroke: var(--white);
  stroke-width: 2;
}

/* 가장 큰 해에만 숫자를 적는다 */
.peak {
  font-size: 11.5px;
  font-weight: 700;
  fill: var(--text-primary);
  text-anchor: middle;
}

.cross {
  stroke: var(--base-line);
  stroke-width: 1;
}

.hit {
  fill: transparent;
}

/* 짚은 해의 값을 보여 주는 말풍선 */
.trend-tip {
  position: absolute;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 11px 14px;
  border-radius: 10px;
  background: var(--white);
  border: 1px solid var(--border-color);
  box-shadow: 0 10px 24px rgba(13, 43, 69, 0.14);
  font-size: 0.82rem;
  color: var(--text-secondary);
  white-space: nowrap;
  pointer-events: none;
}

.tip-year {
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--accent-color);
}

.tip-row {
  display: flex;
  align-items: center;
}

.tip-key {
  width: 9px;
  height: 9px;
  border-radius: 2px;
  margin-right: 7px;
  background: var(--series-amount);
}

.tip-key-b {
  background: var(--series-count);
}

.tip-row strong {
  margin-left: 8px;
  font-weight: 700;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

/* 표로 보기 — 그림을 못 보거나 정확한 숫자가 필요할 때 */
.trend-table {
  margin-top: 18px;
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.trend-table summary {
  cursor: pointer;
  width: fit-content;
  padding: 4px 2px;
  font-weight: 500;
  color: var(--primary-color);
}

.trend-table summary:hover {
  color: var(--secondary-color);
}

.table-scroll {
  max-height: 320px;
  overflow-y: auto;
  margin-top: 10px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
}

.trend-table table {
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}

.trend-table th,
.trend-table td {
  padding: 8px 14px;
  text-align: right;
  border-bottom: 1px solid var(--border-color);
  font-weight: 400;
  white-space: nowrap;
}

.trend-table tbody th {
  text-align: left;
}

.trend-table thead th {
  position: sticky;
  top: 0;
  background: var(--white);
  font-weight: 600;
  color: var(--text-primary);
}

.trend-table thead th:first-child {
  text-align: left;
}

.trend-table tfoot th,
.trend-table tfoot td {
  position: sticky;
  bottom: 0;
  background: var(--white);
  border-top: 1px solid var(--border-color-hover);
  border-bottom: none;
  font-weight: 700;
  color: var(--text-primary);
}

.trend-table tfoot th {
  text-align: left;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}

@media (max-width: 768px) {
  .trend {
    margin-top: 38px;
  }

  .trend-head {
    margin-bottom: 18px;
  }

  .trend-table th,
  .trend-table td {
    padding: 7px 10px;
  }
}
</style>
