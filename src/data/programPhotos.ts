// 재단사업 사진 목록.
// 재단사업 > 장학사업 / 학술연구지원사업 탭의 사진 슬라이드와
// 메인화면 소식 슬라이드 뒤쪽 카드가 모두 이 한 곳을 읽는다.

import news47thCeremony from '../assets/news_47th_ceremony.jpg';
import news46thCeremony from '../assets/news_46th_ceremony.jpg';
import newsRuralScholarship2026 from '../assets/news_rural_scholarship_2026.jpg';
import newsRuralPhoto1 from '../assets/news_rural_photo1.jpg';
import news47thPhoto1 from '../assets/news_47th_photo1.jpg';
import news46thPhoto4 from '../assets/news_46th_photo4.jpg';

export interface GalleryPhoto {
  src: string;
  caption: string;
}

export const grantPhotos: GalleryPhoto[] = [
  { src: news47thCeremony, caption: '제47기 장학증서 수여식 (2025. 8. 30)' },
  { src: news46thCeremony, caption: '제46기 장학증서 수여식 (2024. 8. 31)' },
  { src: newsRuralScholarship2026, caption: '2026년 농촌지역 청소년 장학금 전달식 (2026. 6. 18)' },
  { src: newsRuralPhoto1, caption: '2025년 농촌지역 청소년 장학금 전달식 (2025. 9. 8)' },
  { src: news47thPhoto1, caption: '제47기 신라장학생 오리엔테이션 (2025. 8. 30)' },
  { src: news46thPhoto4, caption: '제46기 신라장학생 오리엔테이션 (2024. 8. 31)' }
];
