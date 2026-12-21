// 재단 행사 사진 목록.
// 재단사업 > 장학사업 / 학술연구지원사업 탭의 사진 슬라이드와
// 메인화면 카드 슬라이드가 모두 이 한 곳을 읽는다.

import news47thCeremony from '../assets/news_47th_ceremony.jpg';
import news46thCeremony from '../assets/news_46th_ceremony.jpg';
import newsRuralScholarship2026 from '../assets/news_rural_scholarship_2026.jpg';
import newsRuralPhoto1 from '../assets/news_rural_photo1.jpg';
import newsRural2026Photo1 from '../assets/news_rural2026_photo1.jpg';
import newsRural2026Photo2 from '../assets/news_rural2026_photo2.jpg';
import news47thPhoto1 from '../assets/news_47th_photo1.jpg';
import news47thPhoto2 from '../assets/news_47th_photo2.jpg';
import news47thPhoto3 from '../assets/news_47th_photo3.jpg';
import news47thPhoto4 from '../assets/news_47th_photo4.jpg';
import news46thPhoto1 from '../assets/news_46th_photo1.jpg';
import news46thPhoto2 from '../assets/news_46th_photo2.jpg';
import news46thPhoto3 from '../assets/news_46th_photo3.jpg';
import news46thPhoto4 from '../assets/news_46th_photo4.jpg';
import historyPhoto1 from '../assets/history_photo1.jpg';
import historyPhoto2 from '../assets/history_photo2.jpg';

export interface GalleryPhoto {
  src: string;
  caption: string;
}

// 재단사업 탭의 사진 슬라이드에 쓰는 여섯 장.
export const grantPhotos: GalleryPhoto[] = [
  { src: news47thCeremony, caption: '제47기 장학증서 수여식 (2025. 8. 30)' },
  { src: news46thCeremony, caption: '제46기 장학증서 수여식 (2024. 8. 31)' },
  { src: newsRuralScholarship2026, caption: '2026년 농촌지역 청소년 장학금 전달식 (2026. 6. 18)' },
  { src: newsRuralPhoto1, caption: '2025년 농촌지역 청소년 장학금 전달식 (2025. 9. 8)' },
  { src: news47thPhoto1, caption: '제47기 신라장학생 오리엔테이션 (2025. 8. 30)' },
  { src: news46thPhoto4, caption: '제46기 신라장학생 오리엔테이션 (2024. 8. 31)' }
];

// 사이트에 있는 행사 사진 전부. 메인화면 카드 슬라이드가 쓴다. 최근 것이 앞이다.
// 소식 카드에 이미 큰 사진으로 올라가는 각 소식의 대표 사진 넉 장은
// 두 번 나오지 않도록 여기에 두지 않는다.
export const eventPhotos: GalleryPhoto[] = [
  { src: newsRural2026Photo1, caption: '2026년 농촌지역 청소년 장학금 전달식 (2026. 6. 18)' },
  { src: newsRural2026Photo2, caption: '2026년 농촌지역 청소년 장학금 전달식 (2026. 6. 18)' },
  { src: newsRuralPhoto1, caption: '2025년 농촌지역 청소년 장학금 전달식 (2025. 9. 8)' },
  { src: news47thPhoto3, caption: '제47기 장학증서 수여 (2025. 8. 30)' },
  { src: news47thPhoto2, caption: '제47기 장학증서 수여식 기념 촬영 (2025. 8. 30)' },
  { src: news47thPhoto1, caption: '제47기 신라장학생 오리엔테이션 (2025. 8. 30)' },
  { src: news47thPhoto4, caption: '제47기 신라장학생 오리엔테이션 조별 활동 (2025. 8. 30)' },
  { src: news46thPhoto2, caption: '제46기 장학증서 수여 (2024. 8. 31)' },
  { src: news46thPhoto3, caption: '제46기 장학증서 수여식 축사 (2024. 8. 31)' },
  { src: news46thPhoto4, caption: '제46기 신라장학생 오리엔테이션 (2024. 8. 31)' },
  { src: news46thPhoto1, caption: '제46기 신라장학생 오리엔테이션 조별 활동 (2024. 8. 31)' },
  { src: historyPhoto1, caption: '제28기 장학증서 수여식 (2005. 5. 20)' },
  { src: historyPhoto2, caption: '제1기 장학증서 수여식 (1979. 3. 17)' }
];
