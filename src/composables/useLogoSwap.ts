import { computed, onMounted, onUnmounted, ref } from 'vue';
import logoKo from '../assets/logo.png';
import logoEn from '../assets/logo_en.png';

/**
 * 헤더·푸터 로고를 한글판 ↔ 영문판으로 번갈아 보여준다.
 *
 * useAuth.ts와 같이 ref를 모듈 최상위에 둬서 전역 싱글턴처럼 쓴다.
 * 어느 컴포넌트에서 불러도 같은 상태를 보므로 헤더와 푸터가 항상 같은 로고를 띄운다.
 * 타이머는 구독자 수를 세어 하나만 돌리고, 마지막 컴포넌트가 사라질 때 정리한다.
 */
const SWAP_INTERVAL_MS = 30000;

const showEnglishLogo = ref(false);

let timer: ReturnType<typeof setInterval> | null = null;
let subscribers = 0;

export function useLogoSwap() {
  onMounted(() => {
    subscribers += 1;
    if (timer === null) {
      timer = setInterval(() => {
        showEnglishLogo.value = !showEnglishLogo.value;
      }, SWAP_INTERVAL_MS);
    }
  });

  onUnmounted(() => {
    subscribers -= 1;
    if (subscribers <= 0 && timer !== null) {
      clearInterval(timer);
      timer = null;
      subscribers = 0;
    }
  });

  return {
    logoKo,
    logoEn,
    showEnglishLogo: computed(() => showEnglishLogo.value),
  };
}
