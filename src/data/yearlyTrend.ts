// 연도별 장학금 지급액 · 선발 인원 추이.
// 재단소개 > 재단 현황 탭의 그래프가 쓴다.
//
// foundationTotals.ts 는 각 표의 '맨 윗줄 누계'만 더해 전체 합계를 낸다.
// 여기서는 같은 표들을 연도별로 더한다. 두 값은 서로 맞아야 한다.
// (2026년 12월 기준 40,793,174,843원 / 6,744명으로 일치한다.)
//
// 표에 새 연도를 넣으면 이 그래프도 저절로 따라간다. 숫자를 여기 적어 두지 않는 이유다.

import { sillaScholarRows } from './sillaScholarship.ts';
import { vulnerableYouthRows } from './vulnerableYouth.ts';
import { studyGrantRows } from './studyGrant.ts';
import { ruralStudentRows } from './ruralStudents.ts';
import { researchGrantRows } from './researchGrant.ts';

// '76명', '1,542,719,940' 같은 글자를 숫자로 바꾼다. 빈 칸은 0으로 본다.
const toNumber = (cell: string | undefined): number => {
  const digits = String(cell ?? '').replace(/[^0-9]/g, '');
  return digits ? Number(digits) : 0;
};

// 표마다 열 번호가 다르다. 여기 쓰는 것은 '그 해의 값'이 적힌 칸이다(누계 칸이 아니다).
// countCol 이 null 인 표(학술연구지원사업)는 인원 자료가 없어 금액만 더한다.
const SOURCES: { rows: string[][]; countCol: number | null; amountCol: number }[] = [
  { rows: sillaScholarRows, countCol: 2, amountCol: 4 },
  { rows: vulnerableYouthRows, countCol: 1, amountCol: 3 },
  { rows: studyGrantRows, countCol: 1, amountCol: 3 },
  { rows: ruralStudentRows, countCol: 1, amountCol: 3 },
  { rows: researchGrantRows, countCol: null, amountCol: 1 }
];

export interface YearPoint {
  year: number;
  /** 그 해에 지급한 금액 (원) */
  amount: number;
  /** 그 해에 선발한 인원 (명) */
  count: number;
}

const byYear = new Map<number, YearPoint>();

for (const { rows, countCol, amountCol } of SOURCES) {
  for (const row of rows) {
    const year = toNumber(row[0]);
    if (!year) continue;
    const point = byYear.get(year) ?? { year, amount: 0, count: 0 };
    point.amount += toNumber(row[amountCol]);
    if (countCol !== null) point.count += toNumber(row[countCol]);
    byYear.set(year, point);
  }
}

/** 오래된 해가 앞이다. 자료가 없는 해는 아예 들어 있지 않다. */
export const yearlyTrend: YearPoint[] = [...byYear.values()].sort((a, b) => a.year - b.year);

export const trendAmountTotal = yearlyTrend.reduce((sum, p) => sum + p.amount, 0);
export const trendCountTotal = yearlyTrend.reduce((sum, p) => sum + p.count, 0);
