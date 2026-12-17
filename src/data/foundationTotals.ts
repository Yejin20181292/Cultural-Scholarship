// 재단 전체 누계 — 재단사업 페이지의 표들을 더해 만든 값.
//
// 각 표는 '최신 연도가 맨 위'이고 맨 윗줄에 그 사업의 누계가 적혀 있다.
// 그 맨 윗줄만 모아 더하므로, 표에 새 연도를 넣으면 이 값도 저절로 따라간다.
// 여기에 숫자를 직접 적어 두지 않는 이유다.
//
// 쓰는 곳: 메인 화면 팝업(HomePopup).
// 재단소개 > 재단 현황 카드의 숫자는 지금도 손으로 적은 값(AboutSubpage의 STATUS_TARGETS)이라
// 이 파일과 연결되어 있지 않다. 표를 고치면 그쪽도 함께 확인해야 한다.

import { sillaScholarRows } from './sillaScholarship.ts';
import { vulnerableYouthRows } from './vulnerableYouth.ts';
import { studyGrantRows } from './studyGrant.ts';
import { ruralStudentRows } from './ruralStudents.ts';
import { researchGrantRows } from './researchGrant.ts';

// '2734명', '36,469,347,790' 같은 글자를 숫자로 바꾼다. 빈 칸은 0으로 본다.
const toNumber = (cell: string | undefined): number => {
  const digits = String(cell ?? '').replace(/[^0-9]/g, '');
  return digits ? Number(digits) : 0;
};

// 표마다 누계가 적힌 열 번호가 다르다.
// countCol 이 null 인 표(학술연구지원사업)는 인원 자료가 없어 금액만 더한다.
const SOURCES: { rows: string[][]; countCol: number | null; amountCol: number }[] = [
  { rows: sillaScholarRows, countCol: 3, amountCol: 5 },
  { rows: vulnerableYouthRows, countCol: 2, amountCol: 4 },
  { rows: studyGrantRows, countCol: 2, amountCol: 4 },
  { rows: ruralStudentRows, countCol: 2, amountCol: 4 },
  { rows: researchGrantRows, countCol: null, amountCol: 2 }
];

let countSum = 0;
let amountSum = 0;

for (const { rows, countCol, amountCol } of SOURCES) {
  const latest = rows[0];
  if (!latest) continue;
  if (countCol !== null) countSum += toNumber(latest[countCol]);
  amountSum += toNumber(latest[amountCol]);
}

export const foundationTotalCountValue = countSum;
export const foundationTotalAmountValue = amountSum;

// 화면에 그대로 찍을 수 있도록 천 단위 쉼표를 붙여 둔다.
export const foundationTotalCount = countSum.toLocaleString('ko-KR');
export const foundationTotalAmount = amountSum.toLocaleString('ko-KR');
