<template>
  <figure class="trend">
    <figcaption class="trend-head">
      <h3 class="trend-title">연도별 지급 현황</h3>
      <p class="trend-desc">
        {{ firstYear }}년 첫 장학생을 선발한 이래 {{ lastYear }}년까지,
        해마다 지급한 장학금과 선발한 인원입니다.
      </p>
    </figcaption>

    <div class="trend-legend" aria-hidden="true">
      <span class="legend-item"><span class="legend-bar"></span>지급액</span>
      <span class="legend-item"><span class="legend-line"></span>선발 인원</span>
    </div>

    <div class="trend-plot" ref="plotEl" @mouseleave="active = null">
      <svg
        class="trend-svg"
        :viewBox="`0 0 ${W} ${H}`"
        preserveAspectRatio="none"
        role="img"
        :aria-label="`${firstYear}년부터 ${lastYear}년까지 해마다 지급한 장학금과 선발 인원을 나타낸 그래프`"
      >
        <!-- 가로 눈금선과 왼쪽(금액) 눈금 -->
        <g class="grid">
          <template v-for="t in amountTicks" :key="`a${t}`">
            <line :x1="PAD.l" :x2="W - PAD.r" :y1="yAmount(t)" :y2="yAmount(t)" />
            <text class="tick tick-left" :x="PAD.l - 10" :y="yAmount(t) + 4">{{ t }}</text>
          </template>
        </g>

        <!-- 오른쪽(인원) 눈금 -->
        <g class="grid-right">
          <text
            v-for="t in countTicks"
            :key="`c${t}`"
            class="tick tick-right"
            :x="W - PAD.r + 10"
            :y="yCount(t) + 4"
          >{{ t }}</text>
        </g>

        <!-- 막대 — 그 해에 지급한 금액 -->
        <g class="bars">
          <rect
            v-for="(p, i) in points"
            :key="`b${p.year}`"
            class="bar"
            :class="{ 'is-active': active === i }"
            :x="barX(i)"
            :y="yAmount(toEok(p.amount))"
            :width="barW"
            :height="Math.max(baseY - yAmount(toEok(p.amount)), 0)"
          />
        </g>

        <!-- 선 — 그 해에 선발한 인원 -->
        <polyline class="line" :points="linePoints" />
        <circle
          v-for="(p, i) in points"
          :key="`d${p.year}`"
          class="dot"
          :class="{ 'is-active': active === i }"
          :cx="barX(i) + barW / 2"
          :cy="yCount(p.count)"
          :r="active === i ? 4.5 : 2.6"
        />

        <!-- 아래 연도 -->
        <g class="years">
          <text
            v-for="i in labelIndexes"
            :key="`y${i}`"
            class="tick"
            :x="barX(i) + barW / 2"
            :y="H - 14"
            text-anchor="middle"
          >{{ points[i].year }}</text>
        </g>

        <!-- 바닥선 -->
        <line class="axis" :x1="PAD.l" :x2="W - PAD.r" :y1="baseY" :y2="baseY" />

        <!-- 마우스를 받는 투명한 칸. 해마다 하나씩 둔다. -->
        <rect
          v-for="(p, i) in points"
          :key="`h${p.year}`"
          class="hit"
          :x="slotX(i)"
          :y="PAD.t"
          :width="slotW"
          :height="baseY - PAD.t"
          @mouseenter="active = i"
        />
      </svg>

      <!-- 짚은 해의 값 -->
      <div v-if="activePoint" class="trend-tip" :style="tipStyle">
        <span class="tip-year">{{ activePoint.year }}년</span>
        <span class="tip-row">지급액 <strong>{{ formatWon(activePoint.amount) }}</strong></span>
        <span class="tip-row">선발 인원 <strong>{{ activePoint.count.toLocaleString('ko-KR') }}명</strong></span>
      </div>
    </div>

    <p class="trend-unit" aria-hidden="true">
      <span>왼쪽 눈금 : 지급액(억원)</span>
      <span>오른쪽 눈금 : 선발 인원(명)</span>
    </p>
  </figure>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { yearlyTrend } from '../data/yearlyTrend.ts';

const points = yearlyTrend;
const firstYear = points[0]?.year ?? 0;
const lastYear = points[points.length - 1]?.year ?? 0;

// 그림 안쪽 좌표. 화면 크기와 상관없이 이 칸 안에서만 그린다.
const W = 1000;
const H = 340;
const PAD = { t: 16, r: 52, b: 40, l: 48 };
const baseY = H - PAD.b;
const plotW = W - PAD.l - PAD.r;

const toEok = (won: number) => won / 100_000_000;

// 눈금을 몇 칸으로 나눌지. 5칸이면 0을 포함해 눈금이 여섯 개다.
const STEPS = 5;

// 가장 큰 값보다 조금 위에서 끝나는, 보기 좋은 눈금 간격을 고른다.
const niceStep = (max: number) => {
  const raw = max / STEPS;
  const unit = Math.pow(10, Math.floor(Math.log10(raw)));
  for (const m of [1, 2, 2.5, 5, 10]) {
    if (unit * m >= raw) return unit * m;
  }
  return unit * 10;
};

const amountStep = niceStep(Math.max(...points.map((p) => toEok(p.amount)), 1));
const amountMax = amountStep * STEPS;
const countStep = niceStep(Math.max(...points.map((p) => p.count), 1));
const countMax = countStep * STEPS;

const tickList = (step: number) => Array.from({ length: STEPS + 1 }, (_, i) => +(step * i).toFixed(2));
const amountTicks = tickList(amountStep);
const countTicks = tickList(countStep);

const yAmount = (eok: number) => baseY - (eok / amountMax) * (baseY - PAD.t);
const yCount = (n: number) => baseY - (n / countMax) * (baseY - PAD.t);

// 해마다 한 칸씩 나눠 갖고, 막대는 그 칸 가운데에 놓는다.
const slotW = plotW / points.length;
const barW = Math.max(slotW * 0.56, 2);
const slotX = (i: number) => PAD.l + slotW * i;
const barX = (i: number) => slotX(i) + (slotW - barW) / 2;

const linePoints = computed(() =>
  points.map((p, i) => `${(barX(i) + barW / 2).toFixed(1)},${yCount(p.count).toFixed(1)}`).join(' ')
);

// 연도는 다 적으면 겹친다. 5년 단위로만 적되 맨 끝 해는 꼭 넣는다.
const labelIndexes = computed(() => {
  const out: number[] = [];
  points.forEach((p, i) => {
    if (p.year % 5 === 0) out.push(i);
  });
  const last = points.length - 1;
  if (!out.includes(last)) {
    // 맨 끝 글자가 바로 앞 글자와 겹치면 앞의 것을 뺀다.
    if (out.length && last - out[out.length - 1] < 3) out.pop();
    out.push(last);
  }
  return out;
});

const active = ref<number | null>(null);
const activePoint = computed(() => (active.value === null ? null : points[active.value]));

// 말풍선은 그림 위에 백분율로 띄운다. 화면 크기가 달라져도 자리를 지킨다.
const tipStyle = computed(() => {
  if (active.value === null) return {};
  const centre = (barX(active.value) + barW / 2) / W;
  return {
    left: `${(centre * 100).toFixed(2)}%`,
    // 오른쪽 끝에서는 말풍선이 밖으로 나가지 않게 왼쪽으로 붙인다.
    transform: centre > 0.78 ? 'translateX(-100%)' : centre < 0.12 ? 'translateX(0)' : 'translateX(-50%)'
  };
});

const formatWon = (won: number) => `₩${won.toLocaleString('ko-KR')}`;
</script>

<style scoped>
.trend {
  margin: 48px 0 0;
}

.trend-head {
  text-align: center;
  margin-bottom: 8px;
}

.trend-title {
  margin: 0 0 8px;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--secondary-color);
}

.trend-desc {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 300;
  color: var(--text-secondary);
  word-break: keep-all;
}

.trend-legend {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin: 18px 0 10px;
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.legend-bar {
  width: 12px;
  height: 12px;
  border-radius: 2px;
  background: var(--primary-color);
  opacity: 0.75;
}

.legend-line {
  width: 16px;
  height: 0;
  border-top: 2px solid var(--accent-color);
}

.trend-plot {
  position: relative;
}

.trend-svg {
  display: block;
  width: 100%;
  height: 340px;
}

.grid line {
  stroke: rgba(6, 91, 137, 0.1);
  stroke-width: 1;
}

.axis {
  stroke: rgba(6, 91, 137, 0.3);
  stroke-width: 1;
}

.tick {
  font-size: 11px;
  fill: var(--text-muted);
}

.tick-left {
  text-anchor: end;
}

.tick-right {
  text-anchor: start;
}

.bar {
  fill: var(--primary-color);
  opacity: 0.68;
  transition: opacity var(--transition-fast);
}

.bar.is-active {
  opacity: 1;
}

.line {
  fill: none;
  stroke: var(--accent-color);
  stroke-width: 1.8;
  stroke-linejoin: round;
  stroke-linecap: round;
}

.dot {
  fill: var(--accent-color);
  transition: r var(--transition-fast);
}

.hit {
  fill: transparent;
}

/* 짚은 해의 값을 보여 주는 말풍선 */
.trend-tip {
  position: absolute;
  top: 8px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 14px;
  border-radius: 8px;
  background: var(--white);
  border: 1px solid var(--border-color);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.12);
  font-size: 0.84rem;
  color: var(--text-secondary);
  white-space: nowrap;
  pointer-events: none;
}

.tip-year {
  font-weight: 700;
  color: var(--primary-color);
}

.tip-row strong {
  margin-left: 6px;
  font-weight: 700;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

.trend-unit {
  display: flex;
  justify-content: space-between;
  margin: 6px 2px 0;
  font-size: 0.78rem;
  font-weight: 300;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .trend {
    margin-top: 36px;
  }

  .trend-svg {
    height: 260px;
  }

  .trend-unit {
    flex-direction: column;
    gap: 2px;
    align-items: center;
  }
}
</style>
