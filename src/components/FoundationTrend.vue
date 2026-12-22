<template>
  <figure class="trend">
    <figcaption class="trend-head">
      <h3 class="trend-title">연도별 지급 현황</h3>
      <p class="trend-desc">
        {{ firstYear }}년 첫 장학생을 선발한 이래 {{ lastYear }}년까지 {{ points.length }}개 해 동안,
        해마다 지급한 장학금과 선발한 인원입니다.
      </p>
    </figcaption>

    <!-- 어느 눈금이 어느 자료의 것인지 알려 주는 표시.
         글자 폭을 재지 않아도 가운데에 모이도록 그림 바깥에 HTML 로 둔다.
         왼쪽 눈금은 억원, 오른쪽 눈금은 명 — 단위가 둘을 갈라 준다. -->
    <p class="trend-legend">
      <span class="legend-item"><i class="legend-key"></i>지급액 · 억원</span>
      <span class="legend-item"><i class="legend-key legend-key-b"></i>선발 인원 · 명</span>
    </p>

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
        <!-- 바탕에 옅게 깔리는 학사모. 재단 현황 카드에 쓰는 아이콘과 같은 모양이다.
             맨 앞에 그려야 눈금선과 막대가 그 위에 얹힌다. -->
        <g class="watermark" :transform="g.wmTransform">
          <path class="wm-fill" d="M32 13 61 25 32 37 3 25 32 13Z" />
          <path d="M18 31v10c0 3.3 6.3 6 14 6s14-2.7 14-6V31" />
          <path d="M55 27v13" />
          <circle class="wm-fill" cx="55" cy="44" r="2.8" />
        </g>

        <!-- 눈금선은 한 벌만 긋는다. 두 눈금을 같은 칸 수로 맞춰 두어 줄이 겹친다. -->
        <template v-for="(t, n) in amountTicks" :key="`g${t}`">
          <line class="grid" :x1="g.PAD.l" :x2="g.W - g.PAD.r" :y1="yA(t)" :y2="yA(t)" />
          <text class="tick" :x="g.PAD.l - 9" :y="yA(t) + 4">{{ t }}</text>
          <!-- 바닥은 두 눈금이 함께 쓰는 0 이다. 왼쪽에 한 번만 적는다. -->
          <text v-if="n > 0" class="tick tick-end" :x="g.W - g.PAD.r + 9" :y="yA(t) + 4">
            {{ countTicks[n] }}
          </text>
        </template>

        <path
          v-for="(p, i) in points"
          :key="`b${p.year}`"
          class="bar"
          :class="{ 'is-on': active === i }"
          :d="barPath(g.barX(i), yA(toEok(p.amount)), g.barW, g.base - yA(toEok(p.amount)))"
        />

        <!-- 선이 막대 위를 지나므로 바탕색 테를 한 겹 깔아 또렷하게 띄운다 -->
        <path class="line-halo" :d="linePath" />
        <path class="line" :d="linePath" />
        <circle
          v-if="active !== null"
          class="dot"
          :cx="g.centreX(active)"
          :cy="yB(points[active].count)"
          r="4.5"
        />

        <!-- 가장 큰 해에만 숫자를 적는다. 모든 자리에 적으면 읽히지 않는다.
             해를 짚는 동안에는 말풍선이 그 자리를 대신하므로 비켜 준다. -->
        <template v-if="active === null">
          <text class="peak" :x="g.labelX(peakAmount.i)" :y="yA(toEok(peakAmount.p.amount)) - 9">
            {{ toEok(peakAmount.p.amount).toFixed(1) }}억
          </text>
          <!-- 두 최댓값이 가까운 해라 좁은 화면에서는 글자끼리 붙는다. 그만큼 더 띄운다. -->
          <text class="peak" :x="g.labelX(peakCount.i)" :y="yB(peakCount.p.count) - (g.narrow ? 19 : 11)">
            {{ peakCount.p.count.toLocaleString('ko-KR') }}명
          </text>
        </template>

        <line class="base" :x1="g.PAD.l" :x2="g.W - g.PAD.r" :y1="g.base" :y2="g.base" />

        <line
          v-if="active !== null"
          class="cross"
          :x1="g.centreX(active)"
          :x2="g.centreX(active)"
          :y1="g.top - 6"
          :y2="g.base"
        />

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
          :y="g.top - 6"
          :width="g.slotW"
          :height="g.base - g.top + 6"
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

// 두 눈금을 같은 칸 수로 나눈다. 그래야 눈금선 한 벌로 양쪽을 다 읽을 수 있다.
const STEPS = 5;
const amountStep = niceStep(Math.max(...points.map((p) => toEok(p.amount)), 1), STEPS);
const amountMax = amountStep * STEPS;
const countStep = niceStep(Math.max(...points.map((p) => p.count), 1), STEPS);
const countMax = countStep * STEPS;
const tickList = (step: number) => Array.from({ length: STEPS + 1 }, (_, i) => +(step * i).toFixed(2));
const amountTicks = tickList(amountStep);
const countTicks = tickList(countStep);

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
  const H = narrow ? 320 : W < 900 ? 380 : 420;
  // 위쪽은 최댓값 숫자가 들어갈 자리, 좌우는 눈금 숫자가 들어갈 자리다.
  const PAD = { t: 22, r: narrow ? 30 : 42, b: 26, l: narrow ? 30 : 42 };
  const top = PAD.t;
  const plotH = H - PAD.t - PAD.b;
  const base = top + plotH;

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

  // 바탕 학사모는 64 단위로 그려져 있다. 그림 한가운데에 놓고 높이의 6할쯤으로 키운다.
  const wmScale = (plotH * 0.6) / 64;
  const wmTransform = `translate(${(W / 2).toFixed(1)} ${(top + plotH / 2).toFixed(1)})`
    + ` scale(${wmScale.toFixed(3)}) translate(-32 -32)`;

  return { W, H, PAD, narrow, top, base, plotH, plotW, slotW, barW, slotX, centreX, barX, labelX, yearX, wmTransform };
});

const yA = (eok: number) => g.value.base - (eok / amountMax) * g.value.plotH;
const yB = (n: number) => g.value.base - (n / countMax) * g.value.plotH;

// 막대는 위쪽 두 귀퉁이만 둥글고 바닥은 각지다. 아주 낮은 막대에서는 둥글기를 줄인다.
const barPath = (x: number, y: number, w: number, h: number) => {
  if (h <= 0.4) return `M${x},${y} h${w} v0.4 h${-w} Z`;
  const r = Math.min(4, w / 2, h);
  return `M${x},${y + h} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${y + h} Z`;
};

// 인원 선을 부드러운 곡선으로 잇는다.
// 그냥 둥글리면 두 해 사이에서 선이 실제 값보다 위아래로 부풀어, 있지도 않은
// 최고치를 그려 낸다. 그래서 '단조(monotone) 3차 곡선' 을 쓴다.
// 기울기를 Fritsch–Carlson 방식으로 눌러 두 점 사이가 두 값의 범위를 벗어나지 않게 한다.
const curvePath = (xs: number[], ys: number[]) => {
  const n = xs.length;
  if (n < 2) return '';

  // 이웃한 두 점을 잇는 기울기
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));

  // 각 점에서의 접선. 방향이 바뀌는 꼭짓점에서는 0 으로 두어 봉우리를 넘지 않게 한다.
  const m: number[] = [d[0]];
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  m.push(d[n - 2]);

  // 접선이 너무 가파르면 구간 밖으로 솟는다. 그만큼 깎아 낸다.
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }

  let out = `M${xs[0].toFixed(1)},${ys[0].toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const h = (xs[i + 1] - xs[i]) / 3;
    out += ` C${(xs[i] + h).toFixed(1)},${(ys[i] + m[i] * h).toFixed(1)}`
      + ` ${(xs[i + 1] - h).toFixed(1)},${(ys[i + 1] - m[i + 1] * h).toFixed(1)}`
      + ` ${xs[i + 1].toFixed(1)},${ys[i + 1].toFixed(1)}`;
  }
  return out;
};

const linePath = computed(() =>
  curvePath(points.map((_, i) => g.value.centreX(i)), points.map((p) => yB(p.count)))
);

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
/* 그래프에만 쓰는 색. 색각 이상이 있어도 두 색이 구분되고, 바탕과의 명도 차이도
   3:1 을 넘기는 짝으로 골랐다(스킬의 검증 도구로 재 보았다).
   막대는 브랜드색(#065b89)과 그보다 밝은 파랑(#3a9bd0)의 가운데 값이다.
   더 밝히면 쨍하고, 더 낮추면 막대가 무겁다. */
.trend {
  --series-amount: #207bad;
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

/* 바탕 학사모 — 자료를 읽는 데 방해가 되지 않을 만큼만 비친다 */
.watermark {
  fill: none;
  stroke: var(--primary-color);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.075;
}

.watermark .wm-fill {
  fill: var(--primary-color);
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

.tick-end {
  text-anchor: start;
}

.year {
  text-anchor: middle;
  transition: fill var(--transition-fast);
}

.year.is-on {
  fill: var(--accent-color);
  font-weight: 600;
}

/* 그림 위에 가운데로 모아 둔 구분 표시 */
.trend-legend {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px 26px;
  margin: 0 0 10px;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.legend-item {
  display: inline-flex;
  align-items: center;
}

/* 작은 네모가 그 눈금이 어느 자료의 것인지 알려 준다 */
.legend-key {
  width: 9px;
  height: 9px;
  border-radius: 2px;
  margin-right: 7px;
  background: var(--series-amount);
}

.legend-key-b {
  background: var(--series-count);
}

.bar {
  fill: var(--series-amount);
  transition: fill var(--transition-fast);
}

/* 막대가 연한 색이라, 나머지를 흐리면 아예 보이지 않는다.
   대신 짚은 해 하나만 진한 브랜드색으로 바꿔 도드라지게 한다. */
.bar.is-on {
  fill: var(--primary-color);
}

.line {
  fill: none;
  stroke: var(--series-count);
  stroke-width: 2;
  stroke-linejoin: round;
  stroke-linecap: round;
}

.line-halo {
  fill: none;
  stroke: var(--white);
  stroke-width: 5;
  stroke-linejoin: round;
  stroke-linecap: round;
  opacity: 0.85;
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
  top: 4px;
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
