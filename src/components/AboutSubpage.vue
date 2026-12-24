<template>
  <div class="subpage-wrapper">
    <!-- Hero Banner -->
    <div class="sub-banner">
      <!-- 사진이 닿지 않는 양옆을 채우는 흐린 배경 -->
      <span class="banner-blur" aria-hidden="true"></span>
      <!-- 잘리지 않은 원본 사진 -->
      <span class="banner-photo" aria-hidden="true"></span>

      <div class="container banner-container">
        <span class="banner-subtitle">ABOUT US</span>
        <h1 class="banner-title title-serif">재단소개</h1>
      </div>
    </div>

    <!-- Tab Section -->
    <div class="container sub-content">
      <div class="sub-tabs-wrapper">
        <div class="sub-tabs">
          <button v-for="tab in tabs" :key="tab.id" class="tab-btn" :class="{ active: activeTab === tab.id }"
            @click="setActiveTab(tab.id)">
            {{ tab.name }}
          </button>
        </div>
      </div>
    </div>

    <!-- 3. 연혁 (History)
         기간탭·연표를 화면 끝까지 펼치려고 .container 밖에 둔다.
         100vw로 비집고 나오면 세로 스크롤바 폭만큼 넘쳐 가로 스크롤이 생긴다. -->
    <div v-if="activeTab === 'history'" class="tab-pane reveal active">
      <div class="history-page">
        <!-- 기간 탭 -->
        <div class="era-tabs" role="tablist" aria-label="연혁 기간">
          <button
            v-for="era in eras"
            :key="era.id"
            type="button"
            role="tab"
            class="era-tab"
            :class="{ active: era.id === activeEraId }"
            :aria-selected="era.id === activeEraId"
            @click="setEra(era.id)"
          >
            {{ era.label }}
          </button>

          <!-- 선택된 탭 아래로 미끄러져 가는 선. 탭 수만큼 폭을 나눠 쓴다. -->
          <span
            class="era-tab-indicator"
            :style="{ width: `${100 / eras.length}%`, transform: `translateX(${activeEraIndex * 100}%)` }"
            aria-hidden="true"
          ></span>
        </div>

        <!-- 사진 슬라이더 + 연표 -->
        <div class="era-body">
          <div class="era-photo-col">
            <div v-if="currentPhoto" class="era-slider">
              <div class="era-slide-frame">
                <Transition name="era-fade">
                  <img
                    :key="currentPhoto.src"
                    :src="currentPhoto.src"
                    :alt="currentPhoto.caption"
                    class="era-slide-img"
                  />
                </Transition>

                <template v-if="currentEra.photos.length > 1">
                  <button type="button" class="era-slide-nav prev" @click="goPhoto(-1)" aria-label="이전 사진">
                    <span aria-hidden="true">&#8249;</span>
                  </button>
                  <button type="button" class="era-slide-nav next" @click="goPhoto(1)" aria-label="다음 사진">
                    <span aria-hidden="true">&#8250;</span>
                  </button>

                  <div class="era-slide-dots">
                    <button
                      v-for="(photo, i) in currentEra.photos"
                      :key="photo.src"
                      type="button"
                      class="era-dot"
                      :class="{ active: i === photoIndex }"
                      :aria-label="`${i + 1}번째 사진 보기`"
                      :aria-current="i === photoIndex"
                      @click="selectPhoto(i)"
                    ></button>
                  </div>
                </template>
              </div>
              <p class="era-slide-caption">{{ currentPhoto.caption }}</p>
            </div>

            <!-- 사진이 아직 없는 기간 -->
            <p v-else class="era-photo-empty">이 기간의 사진은 준비 중입니다.</p>
          </div>

          <div class="timeline-rail" ref="railRef">
            <!-- 스크롤을 내린 만큼 세로선이 파랗게 차오른다 -->
            <span class="tl-progress" :style="{ height: `${progressPx}px` }" aria-hidden="true"></span>

            <div
              v-for="(item, i) in eraEntries"
              :key="item.year"
              class="tl-row"
              :class="{ 'is-milestone': item.milestone, 'has-circle': item.circle, 'is-filled': i <= activeIndex }"
            >
              <!-- 세로선 왼쪽: 주요 연도. circle이 있는 연도만 파란 원 안에 넣는다 -->
              <div class="tl-gutter">
                <template v-if="item.milestone">
                  <span v-if="item.circle" class="tl-blob" aria-hidden="true"></span>
                  <span class="tl-big-year title-serif">{{ item.year }}</span>
                  <span v-if="item.note" class="tl-big-note">{{ item.note }}</span>
                </template>
              </div>

              <span class="tl-dot" aria-hidden="true"></span>

              <!-- 세로선 오른쪽: 모든 연도의 내용 -->
              <div class="tl-body">
                <span class="tl-year">{{ item.year }}</span>
                <ul class="tl-events">
                  <li v-for="(ev, j) in item.events" :key="j" class="tl-event">
                    <span class="tl-month">{{ ev.month ? ev.month + '월' : '' }}</span>
                    <span class="tl-event-title">{{ ev.title }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container">

      <!-- Tab Content Area -->
      <div class="tab-view-content">
        <!-- 1. 인사말 -->
        <div v-if="activeTab === 'greetings'" class="tab-pane reveal active">
          <div class="greetings-layout glass-card">
            <div class="greetings-text">
              <span class="greet-badge">GREETINGS</span>
              <h2 class="greet-title title-serif">“신라문화장학재단을 찾아주신 여러분을 환영합니다”</h2>
              <p class="greet-paragraph">
                안녕하십니까. 재단법인 신라문화장학재단 이사장 박준형입니다.
              </p>
              <p class="greet-paragraph">
                저희 재단 홈페이지를 찾아주신 여러분께 깊이 감사드립니다.
              </p>
              <p class="greet-paragraph">
                신라문화장학재단은 경제적 어려움으로 배움의 기회를 충분히 누리지 못하는 학생들에게
                장학금을 지원해 왔습니다. 그동안 재단의 장학생들은 각자의 자리에서 성실히 학업을 이어갔고,
                지금은 우리 사회 곳곳에서 제 몫을 다하고 있습니다.
              </p>
              <p class="greet-paragraph">
                앞으로도 재단은 설립 당시의 뜻을 그대로 이어가겠습니다.
                학생들이 가정 형편 때문에 꿈을 접는 일이 없도록, 그리고 그 꿈이 다시 우리 사회로 돌아올 수 있도록
                변함없이 함께하겠습니다.
              </p>
              <p class="greet-paragraph">
                여러분의 따뜻한 관심과 격려를 부탁드립니다. 감사합니다.
              </p>
              <div class="signature">
                <span class="sig-label">재단법인 신라문화장학재단 이사장</span>
                <span class="sig-name title-serif">박 준 형</span>
              </div>
            </div>
            <div class="greetings-portrait-wrapper">
              <img src="../assets/founder_portrait.jpg" alt="신라문화장학재단 이사장" class="founder-portrait-img" />
            </div>
          </div>
        </div>

        <!-- 2. 설립취지 -->
        <div v-if="activeTab === 'founding'" class="tab-pane reveal active">
          <div class="greetings-layout glass-card">
            <div class="greetings-text">
              <span class="greet-badge">OUR MISSION & MESSAGE</span>
              <h2 class="greet-title title-serif">“꿈을 꾸는 학생들의 모든 순간에 함께하겠습니다”</h2>
              <p class="greet-paragraph">
                인간은 누구나 평등하고 주어진 여건 하에서 자유를 만끽할 수 있도록 세상에 태어났다.
              </p>
              <p class="greet-paragraph">
                또한 교육을 받을 권리가 있고 교육을 받음으로써 사회봉사에 대한 보다 높은 의무가 생긴다.
                이 권리와 의무에는 남녀연령, 빈부 계급 등 그 어떤 신분상의 구애를 받지 않는다.
              </p>
              <p class="greet-paragraph">
                그러나 오늘의 사회현상은 이와 같은 원리가 적용되지 않고 있음이 현실이며 재능 있는 청소년들이
                가정이 어려워 교육을 받는 권리에서 소외되어 불행한 삶을 살게 됨은 안타까운 일이라 할 것이다.
                이는 그 자신의 불행일 뿐 아니라 국가 발전의 귀중한 동량(棟樑)을 잃게 됨이니
                국가사회가 유능한 인재를 뽑아내고 기르고 그들의 재능을 닦고 갈아서 빛나게 하는 것은
                무엇보다도 국가 백년대계(百年大計)를 위하여 우선해야 할 당면과업이라 하겠다.
              </p>
              <p class="greet-paragraph">
                본 장학재단은 경제적 어려움 때문에 보다 높은 교육을 받지 못하고 연구하지 못하는
                재능있는 학생들에게 장학금을 지급함으로써 그들의 교육받을 권리를 보장해주고
                그들이 가지고 있는 재능을 국가사회에 봉사하게 하는 기회를 마련해주고자 하는 목적으로 설립하였다.
              </p>
              <p class="greet-paragraph">
                이로써 국가 백년대계를 위한 동량을 계발하여 조금이나마 국가 발전에 기여하고자
                신라문화장학재단을 설립한다.
              </p>
              <div class="signature">
                <span class="sig-label">재단법인 신라문화장학재단 이사장</span>
                <span class="sig-name title-serif">박 준 형</span>
              </div>
            </div>
            <div class="greetings-portrait-wrapper">
              <img src="../assets/founder_portrait.jpg" alt="신라문화장학재단 이사장" class="founder-portrait-img" />
            </div>
          </div>
        </div>

        <!-- 4. 재단 현황 — 숫자 넉 장을 카드로 보여준다.
             숫자를 고칠 때는 아래 .status-value 안의 글자만 바꾸면 된다.
             예전 자산현황·출연내역 자료(assetBaseDate, assetTotal, assetRows, donorCompanies)와
             .assets-* / .donor-* 스타일은 아직 지우지 않고 아래에 남겨 두었다. -->
        <div v-if="activeTab === 'assets'" class="tab-pane reveal active">
          <div class="status-wrapper glass-card">
            <div class="people-header">
              <span class="people-subtitle">FOUNDATION STATUS</span>
              <h2 class="people-title title-serif">재단 현황</h2>
            </div>

            <ul ref="statusCardsEl" class="status-cards">
              <!-- 1. 수혜인원 — 왼쪽 큰 칸 (두 줄 높이) -->
              <li class="status-card status-card-tall status-card-people">
                <p class="status-label">
                  수혜인원
                  <span class="status-note">(1979. 3.)</span>
                </p>
                <div class="status-figure">
                  <span class="status-blob" aria-hidden="true"></span>
                  <svg class="status-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M32 13 61 25 32 37 3 25 32 13Z" fill="#fff" />
                    <path d="M18 31v10c0 3.3 6.3 6 14 6s14-2.7 14-6V31" />
                    <path d="M55 27v13" />
                    <circle cx="55" cy="44" r="2.8" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <p class="status-value">{{ statusShown.people }}<span class="status-unit">명</span></p>
              </li>

              <!-- 2. 총 지급액 — 가운데 위 칸. 아이콘을 글자 왼쪽에 둔다. -->
              <li class="status-card status-card-wide">
                <div class="status-figure">
                  <span class="status-blob" aria-hidden="true"></span>
                  <svg class="status-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="6" y="20" width="52" height="28" rx="3" fill="#fff" />
                    <circle cx="32" cy="34" r="8" fill="#fff" />
                    <text x="32" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" stroke="none">&#8361;</text>
                    <path d="M15 27v14M49 27v14" />
                  </svg>
                </div>
                <div class="status-text">
                  <p class="status-label">총 지급액</p>
                  <p class="status-value">{{ statusShown.paid }}<span class="status-unit">억</span></p>
                </div>
              </li>

              <!-- 3. 자산현황 — 가운데 아래 칸 -->
              <li class="status-card status-card-wide">
                <div class="status-figure">
                  <span class="status-blob" aria-hidden="true"></span>
                  <svg class="status-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M7 26 32 12l25 14H7Z" fill="#fff" />
                    <path d="M14 30v16M25 30v16M39 30v16M50 30v16" />
                    <path d="M7 46h50" />
                    <path d="M4 53h56" />
                  </svg>
                </div>
                <div class="status-text">
                  <p class="status-label">자산현황</p>
                  <p class="status-value">{{ statusShown.assets }}<span class="status-unit">억</span></p>
                </div>
              </li>

              <!-- 4. 출연재산 — 오른쪽 큰 칸. 누르면 출연 현황이 팝업으로 열린다. -->
              <li class="status-card status-card-tall status-card-dark status-card-clickable">
                <p class="status-label">
                  출연재산
                  <span class="status-note">({{ donorAsOf }} 현재)</span>
                </p>
                <div class="status-figure">
                  <span class="status-blob" aria-hidden="true"></span>
                  <svg class="status-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M32 21c-4.5-8.5-15-8.5-15-2.5 0 3.3 4.5 4.6 15 2.5Z" fill="#fff" />
                    <path d="M32 21c4.5-8.5 15-8.5 15-2.5 0 3.3-4.5 4.6-15 2.5Z" fill="#fff" />
                    <rect x="8" y="21" width="48" height="9" rx="2" fill="#fff" />
                    <path d="M12 30v21a2 2 0 0 0 2 2h36a2 2 0 0 0 2-2V30" />
                    <path d="M32 21v32" />
                  </svg>
                </div>
                <p class="status-value">{{ statusShown.donation }}<span class="status-unit">억</span></p>
                <span class="status-more" aria-hidden="true">출연 현황 &rsaquo;</span>
                <!-- 카드 전체를 덮는 버튼. 생김새는 그대로 두고 누를 수만 있게 한다. -->
                <button
                  type="button"
                  class="status-card-hit"
                  aria-label="출연재산 — 출연 현황 열기"
                  @click="openDonorModal"
                ></button>
              </li>
            </ul>
          </div>
        </div>

        <!-- 6. 함께하는 사람들 (People) -->
        <div v-if="activeTab === 'people'" class="tab-pane reveal active">
          <div class="people-wrapper glass-card">
            <div class="people-header">
              <span class="people-subtitle">BOARD OF DIRECTORS</span>
              <h2 class="people-title title-serif">함께하는 사람들</h2>
              <p class="people-desc">재단의 운영과 장학 사업을 이끌어가는 임원진입니다.</p>
            </div>

            <div class="board-tables">
              <div v-for="group in boardGroups" :key="group.label" class="board-group">
                <div class="board-group-header">
                  <h3 class="board-group-title">{{ group.label }}</h3>
                  <span v-if="group.note" class="board-group-note">{{ group.note }}</span>
                </div>
                <table class="board-table">
                  <thead>
                    <tr>
                      <th scope="col">직위</th>
                      <th scope="col">성명</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(member, idx) in group.members" :key="idx"
                      :class="{ 'is-chair': member.role === '이사장' }">
                      <td class="cell-role">{{ member.role }}</td>
                      <td class="cell-name">{{ member.name }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- 7. 찾아오시는 길 -->
        <div v-if="activeTab === 'contact'" class="tab-pane reveal active">
          <div class="contact-grid">
            <div class="glass-card contact-info-card">
              <div class="contact-detail-item">
                <span class="detail-icon">📍</span>
                <div class="detail-text">
                  <h5>주소</h5>
                  <p>(우)05685 서울특별시 송파구 백제고분로 362, 8층 (석촌동, 신라빌딩)</p>
                </div>
              </div>
              <div class="contact-detail-item">
                <span class="detail-icon">📞</span>
                <div class="detail-text">
                  <h5>대표 전화</h5>
                  <p>02-413-0795</p>
                </div>
              </div>
              <div class="contact-detail-item">
                <span class="detail-icon">✉️</span>
                <div class="detail-text">
                  <h5>이메일</h5>
                  <p>silla_yujin@naver.com</p>
                </div>
              </div>
              <div class="contact-detail-item">
                <span class="detail-icon">🚇</span>
                <div class="detail-text">
                  <h5>대중교통 안내</h5>
                  <p>
                    <span class="subway-badge line-8">8</span><span class="subway-badge line-9">9</span>
                    <span class="subway-text">석촌역 6번 출구에서 55m</span>
                  </p>
                </div>
              </div>
            </div>

            <!-- Map Card -->
            <div class="glass-card map-card">
              <div class="map-placeholder" style="height: 280px; overflow: hidden; border-radius: 6px;">
                <iframe
                  title="신라문화장학재단 위치 지도 (석촌역 6번 출구 55m)"
                  width="100%"
                  height="100%"
                  style="border: 0;"
                  loading="lazy"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=127.09843%2C37.49962%2C127.11043%2C37.50762&amp;layer=mapnik&amp;marker=37.50362%2C127.10443"
                ></iframe>
              </div>
              <div class="map-actions">
                <a
                  href="https://map.kakao.com/link/map/신라문화장학재단(신라빌딩),37.50362,127.10443"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-outline map-btn"
                >
                  <span style="margin-right: 4px;">📍</span> 카카오맵 바로가기
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Back Action -->
      <div class="back-action-row">
        <button class="btn btn-outline back-btn" @click="$emit('back')">
          <span class="back-arrow">←</span> 메인 페이지로 돌아가기
        </button>
      </div>
    </div>

    <!-- 출연재산 팝업 (재단 현황 > 출연재산 카드)
         금액은 아래 donorShares 한 곳에서 고친다.
         전에 넣었던 출연 기업 목록 자료(donorCompanies)와 .donor-card / .donors-grid
         스타일은 아직 지우지 않고 아래에 남겨 두었다. -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="isDonorModalOpen" class="donor-modal-overlay" @click.self="closeDonorModal">
          <div class="donor-modal" role="dialog" aria-modal="true" aria-labelledby="donor-modal-title">
            <button class="donor-modal-close" @click="closeDonorModal" aria-label="닫기">&times;</button>

            <div class="donor-modal-head">
              <span class="people-subtitle">FOUNDING DONORS</span>
              <h3 id="donor-modal-title" class="donor-modal-title title-serif">출연재산</h3>
            </div>

            <div class="donor-modal-body">
              <ul class="share-cards">
                <li
                  v-for="share in donorShares"
                  :key="share.name"
                  class="share-card"
                  :class="{ 'is-open': openShare === share.name }"
                >
                  <p class="share-name">{{ share.name }}</p>
                  <p class="share-amount">{{ share.amount }}<span class="share-won">원</span></p>

                  <!-- 세부 내역이 있는 카드만 누를 수 있다 -->
                  <template v-if="share.details">
                    <!-- 글자 대신 돋보기. 펼쳐 둔 동안에는 동그라미 바탕이 진해진다. -->
                    <span class="share-more" aria-hidden="true">
                      <svg class="share-more-icon" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="10.5" cy="10.5" r="6.5" />
                        <line x1="15.5" y1="15.5" x2="20.5" y2="20.5" />
                      </svg>
                    </span>
                    <button
                      type="button"
                      class="share-hit"
                      :aria-expanded="openShare === share.name"
                      aria-controls="share-detail"
                      :aria-label="`${share.name} 세부 내역 보기`"
                      @click="toggleShare(share.name)"
                    ></button>
                  </template>
                </li>
              </ul>

              <!-- 카드를 누르면 펼쳐지는 세부 내역 -->
              <div v-if="openShareDetails" id="share-detail" class="share-detail">
                <h4 class="share-detail-title">{{ openShare }}</h4>
                <ul class="share-rows">
                  <li v-for="row in openShareDetails" :key="row.name" class="share-row">
                    <span class="share-row-name">{{ row.name }}</span>
                    <span class="share-row-amount">
                      <span class="share-row-won" aria-hidden="true">&#8361;</span>{{ row.amount }}
                    </span>
                  </li>
                </ul>
              </div>

              <!-- 금액의 기준 시점. 카드에 적히는 값과 같은 곳에서 온다. -->
              <p class="donor-asof">{{ donorAsOf }} 현재</p>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Image Modal / Lightbox -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="previewImage" class="image-modal-overlay" @click.self="closeImageModal">
          <div class="image-modal-content">
            <button class="image-modal-close" @click="closeImageModal" aria-label="닫기">
              &times;
            </button>
            <div class="image-modal-body">
              <img :src="previewImage.src" :alt="previewImage.title" class="enlarged-image" />
            </div>
            <div class="image-modal-caption">
              {{ previewImage.title }}
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue';
// 재단사업 표들을 모두 더한 누계. 표를 고치면 재단 현황 카드도 따라 바뀐다.
import { foundationTotalAmountValue, foundationTotalCountValue } from '../data/foundationTotals.ts';
import historyPhoto1 from '../assets/history_photo1.jpg';
import historyPhoto2 from '../assets/history_photo2.jpg';
import news46thPhoto4 from '../assets/news_46th_photo4.jpg';
import news46thPhoto2 from '../assets/news_46th_photo2.jpg';
import news47thPhoto1 from '../assets/news_47th_photo1.jpg';
import news47thPhoto3 from '../assets/news_47th_photo3.jpg';
import newsRuralPhoto1 from '../assets/news_rural_photo1.jpg';
import newsRuralScholarship2026 from '../assets/news_rural_scholarship_2026.jpg';
import logoEmblem from '../assets/logo_emblem.png';
import logoWonil from '../assets/logo_wonil.png';
import logoSillaSG from '../assets/logo_sillasg.png';
import logoSillaEng from '../assets/logo_sillaeng.png';
import logoSillaTextile from '../assets/logo_sillatextile.png';

defineEmits(['back']);

const previewImage = ref<{ src: string; title: string } | null>(null);

const openImageModal = (src: string, title: string) => {
  previewImage.value = { src, title };
  document.body.style.overflow = 'hidden';
};

const closeImageModal = () => {
  previewImage.value = null;
  document.body.style.overflow = '';
};

// 출연재산 금액의 기준 시점. 카드와 팝업이 같은 값을 쓴다.
const donorAsOf = '2026년 10월';

// 재단 현황 > 출연재산 카드를 누르면 열리는 팝업에 들어가는 출연 내역.
// 세 금액을 더하면 카드에 적힌 출연재산 총액(약 458억)이 된다.
// details가 있는 카드는 눌러서 세부 내역을 펼칠 수 있다.
// 관계사 여섯 줄을 더하면 신라그룹 관계사 금액과 맞는다.
const donorShares: { name: string; amount: string; details?: { name: string; amount: string }[] }[] = [
  { name: '박준형 이사장', amount: '8,852,453,560' },
  {
    name: '신라그룹 관계사',
    amount: '36,082,139,584',
    details: [
      { name: '신라교역(주)', amount: '22,931,817,650' },
      { name: '(주)원일특강', amount: '3,420,000,000' },
      { name: '(주)비전힐스', amount: '1,800,000,000' },
      { name: '신라엔지니어링(주)', amount: '720,000,000' },
      { name: '신라에스지(주)', amount: '400,000,000' },
      { name: '기타', amount: '6,810,321,934' }
    ]
  },
  { name: '기타 출연자', amount: '938,624,200' }
];

// 펼쳐 둔 카드 이름. 아무것도 펼치지 않았으면 null.
const openShare = ref<string | null>(null);

const openShareDetails = computed(
  () => donorShares.find((share) => share.name === openShare.value)?.details ?? null
);

const toggleShare = (name: string) => {
  openShare.value = openShare.value === name ? null : name;
};

const isDonorModalOpen = ref(false);

const openDonorModal = () => {
  isDonorModalOpen.value = true;
  document.body.style.overflow = 'hidden';
};

const closeDonorModal = () => {
  isDonorModalOpen.value = false;
  openShare.value = null;
  document.body.style.overflow = '';
};

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key !== 'Escape') return;
  if (previewImage.value) {
    closeImageModal();
  } else if (isDonorModalOpen.value) {
    closeDonorModal();
  }
};

const tabs = [
  { id: 'greetings', name: '이사장 인사말' },
  { id: 'founding', name: '설립취지' },
  { id: 'history', name: '연혁' },
  { id: 'assets', name: '재단 현황' },
  { id: 'people', name: '함께하는 사람들' },
  { id: 'contact', name: '오시는 길' }
];

// logo: 실제 로고 이미지가 있을 때만 지정한다. 없으면 logoText 글자가 파란 사각형에 표시된다.
interface DonorCompany {
  name: string;
  logoText: string;
  category: string;
  desc: string;
  logo?: string;
  site?: string; // 회사 홈페이지. 없으면 바로가기 버튼이 표시되지 않는다.
}

const donorCompanies: DonorCompany[] = [
  {
    name: '박준형 이사장',
    logoText: '이사장',
    category: '주력 출연사',
    desc: '재단 설립을 이끈 발기인으로, 기본재산 증자와 장학 기금 출연을 이어오며 장학 사업의 토대를 마련했습니다.'
  },
  {
    name: '신라교역(주)',
    logoText: '교역',
    logo: logoEmblem,
    site: 'http://www.sla.co.kr',
    category: '원양어업',
    desc: '1967년 설립된 원양어업·수산물 유통 기업으로, 북·남 태평양에서 참치를 어획해 국내외 시장에 공급하고 있습니다.'
  },
  {
    name: '(주)원일특강',
    logoText: '원일',
    logo: logoWonil,
    site: 'https://www.wonilsteel.co.kr',
    category: '특수강·후판',
    desc: '1977년에 설립되어 후판·구조용강판 등 특수강을 가공해 각종 산업에 공급하는 코스닥 상장 기업입니다.'
  },
  {
    name: '신라에스지(주)',
    logoText: '에스지',
    logo: logoSillaSG,
    site: 'https://www.sillasg.co.kr',
    category: '어육소시지·수산물·가공식품·축육·OEM등',
    desc: '1977년에 설립되어 어육소시지·수산물 가공식품 제조와 축육 유통, OEM 생산 등을 주력으로 하는 기업입니다.'
  },
  {
    name: '신라엔지니어링(주)',
    logoText: '엔지',
    logo: logoSillaEng,
    site: 'http://www.sillaeng.co.kr',
    category: '자동차용 외판금형·몰드베이스',
    desc: '1987년에 설립되어 자동차용 외판 금형과 사출 금형용 몰드베이스를 전문으로 제작하는 기업입니다.'
  },
  {
    name: '신라섬유(주)',
    logoText: '섬유',
    logo: logoSillaTextile,
    site: 'http://www.sillatextile.co.kr',
    category: '섬유·부동산·휴대폰',
    desc: '1976년에 섬유사업으로 설립되어 현재는 부동산 임대업과 휴대폰 판매업을 주력으로 하는 코스닥 상장 기업입니다.'
  }
];

// 최신 연도부터 위에서 아래로 내려간다. 한 해 안에서도 늦은 달이 위에 온다.
// milestone: true로 두면 세로선 왼쪽에 연도가 크게 나온다.
// note: 그 큰 연도 밑에 붙일 짧은 설명. 없으면 연도만 나온다.
// circle: 거기에 파란 원까지 두르고 싶을 때만 true로 둔다.
interface HistoryEvent {
  // 두 자리 월. 월이 기록되지 않은 항목은 비워 둔다.
  month?: string;
  title: string;
}

interface HistoryEntry {
  year: string;
  events: HistoryEvent[];
  milestone?: boolean;
  note?: string;
  circle?: boolean;
}

const historyData: HistoryEntry[] = [
  {
    year: '2026',
    milestone: true,
    events: [
      { month: '06', title: '농촌지역 중고등학생 장학금 지원' },
      { month: '03', title: '장학금 누적액 400억원' },
      { month: '02', title: '제48기 신라장학생 선발' }
    ]
  },
  {
    year: '2025',
    events: [
      { month: '12', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '12', title: '학업장려 장학금 지원' },
      { month: '09', title: '농촌지역 중고등학생 장학금 지원' },
      { month: '02', title: '제47기 신라장학생 선발' }
    ]
  },
  {
    year: '2024',
    events: [
      { month: '12', title: '학업장려 장학금 지원' },
      { month: '02', title: '제46기 신라장학생 선발' }
    ]
  },
  {
    year: '2023',
    events: [
      { month: '12', title: '학업장려 장학금 지원' },
      { month: '02', title: '제45기 신라장학생 선발' }
    ]
  },
  {
    year: '2022',
    events: [
      { month: '12', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '11', title: '학업장려 장학금 지원' },
      { month: '02', title: '제44기 신라장학생 선발' }
    ]
  },
  {
    year: '2021',
    milestone: true,
    events: [
      { month: '10', title: '학업장려 장학금 지원' },
      { month: '08', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '03', title: '장학금 누적액 300억원' },
      { month: '02', title: '제43기 신라장학생 선발' }
    ]
  },
  {
    year: '2020',
    events: [
      { month: '12', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '10', title: '학업장려 장학금 지원' },
      { month: '02', title: '제42기 신라장학생 선발' }
    ]
  },
  {
    year: '2019',
    events: [
      { month: '12', title: '학업장려 장학금 지원' },
      { month: '07', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '02', title: '제41기 신라장학생 선발' }
    ]
  },
  {
    year: '2018',
    events: [
      { month: '12', title: '학업장려 장학금 지원' },
      { month: '05', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '02', title: '제40기 신라장학생 선발' }
    ]
  },
  {
    year: '2017',
    events: [
      { month: '12', title: '학업장려 장학금 지원' },
      { month: '05', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '02', title: '제39기 신라장학생 선발' }
    ]
  },
  {
    year: '2016',
    events: [
      { month: '09', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '04', title: '학업장려 장학금 지원' },
      { month: '02', title: '제38기 신라장학생 선발' }
    ]
  },
  {
    year: '2015',
    milestone: true,
    events: [
      { month: '06', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '03', title: '장학금 누적액 200억원' },
      { month: '02', title: '제37기 신라장학생 선발' }
    ]
  },
  {
    year: '2014',
    events: [
      { month: '12', title: '학업장려 장학금 지원' },
      { month: '05', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '02', title: '제36기 신라장학생 선발' }
    ]
  },
  {
    year: '2013',
    events: [
      { month: '12', title: '학업장려 장학금 지원' },
      { month: '03', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '02', title: '제35기 신라장학생 선발' }
    ]
  },
  {
    year: '2012',
    events: [
      { month: '07', title: '학업장려 장학금 지원' },
      { month: '03', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '02', title: '제34기 신라장학생 선발' }
    ]
  },
  {
    year: '2011',
    events: [
      { month: '12', title: '학업장려 장학금 지원' },
      { month: '09', title: '사회 취약계층 청소년 장학금 지원' },
      { month: '02', title: '제33기 신라장학생 선발' }
    ]
  },
  { year: '2010', events: [{ month: '02', title: '제32기 신라장학생 선발' }] },
  {
    year: '2005',
    milestone: true,
    events: [{ title: '장학금 누적액 100억원' }]
  },
  { year: '1998', events: [{ title: '장학금 누적액 50억원' }] },
  { year: '1988', events: [{ title: '장학금 누적액 10억원' }] },
  {
    year: '1979',
    milestone: true,
    events: [{ title: '제1기 신라장학생 선발' }]
  }
];

// ----- 연혁: 기간 구분 -----
// 연표가 21개 연도로 길어 세 기간으로 나눠 보여준다.
// 왼쪽 사진 슬라이더와 연표가 선택된 기간을 따라 바뀐다.
interface EraPhoto {
  src: string;
  caption: string;
}

interface Era {
  id: string;
  label: string;
  // 포함 범위. '현재' 쪽은 해가 바뀌어도 걸리도록 넉넉히 둔다.
  from: number;
  to: number;
  photos: EraPhoto[];
}

const eras: Era[] = [
  {
    id: 'now',
    label: '현재~2020',
    from: 2020,
    to: 9999,
    // 연표와 같이 최신순으로 둔다.
    photos: [
      { src: newsRuralScholarship2026, caption: '2026년 농촌지역 청소년 장학금 전달식 (2026. 6. 18)' },
      { src: newsRuralPhoto1, caption: '2025년 농촌지역 청소년 장학금 전달식 (2025. 9. 8)' },
      { src: news47thPhoto3, caption: '제47기 장학증서 수여식 (2025. 8. 30)' },
      { src: news47thPhoto1, caption: '제47기 신라장학생 오리엔테이션 (2025. 8. 30)' },
      { src: news46thPhoto2, caption: '제46기 장학증서 수여식 (2024. 8. 31)' },
      { src: news46thPhoto4, caption: '제46기 신라장학생 오리엔테이션 (2024. 8. 31)' }
    ]
  },
  {
    id: 'early',
    label: '2019~설립',
    from: 0,
    to: 2019,
    photos: [
      { src: historyPhoto1, caption: '제28기 장학증서 수여식 (2005. 5. 20)' },
      { src: historyPhoto2, caption: '제1기 장학증서 수여식 (1979. 3. 17)' }
    ]
  }
];

const activeEraId = ref(eras[0].id);
const photoIndex = ref(0);

const currentEra = computed(() => eras.find(e => e.id === activeEraId.value) ?? eras[0]);
const activeEraIndex = computed(() => Math.max(eras.findIndex(e => e.id === activeEraId.value), 0));
const currentPhoto = computed<EraPhoto | null>(() => currentEra.value.photos[photoIndex.value] ?? null);

const eraEntries = computed(() =>
  historyData.filter(item => {
    const year = Number(item.year);
    return year >= currentEra.value.from && year <= currentEra.value.to;
  })
);

const setEra = (id: string) => {
  if (id === activeEraId.value) return;
  activeEraId.value = id;
  photoIndex.value = 0;
};

const stepPhoto = (delta: number) => {
  const total = currentEra.value.photos.length;
  if (total === 0) return;
  photoIndex.value = (photoIndex.value + delta + total) % total;
};
interface BoardMember {
  role: string;
  name: string;
}

interface BoardGroup {
  label: string;
  note: string;
  members: BoardMember[];
}

const boardGroups: BoardGroup[] = [
  {
    label: '최초 설립시 이사회',
    note: '1978년 재단 설립 당시',
    members: [
      { role: '이사장', name: '박준형' },
      { role: '이사', name: '박성형' },
      { role: '이사', name: '오상락' },
      { role: '이사', name: '유용근' },
      { role: '이사', name: '최종태' },
      { role: '이사', name: '김찬규' },
      { role: '감사', name: '이보갈' },
      { role: '감사', name: '정재현' }
    ]
  },
  {
    label: '2026년 6월 30일',
    note: '',
    members: [
      { role: '이사장', name: '박준형' },
      { role: '이사', name: '최종태' },
      { role: '이사', name: '이명섭' },
      { role: '이사', name: '김석환' },
      { role: '이사', name: '오인영' },
      { role: '이사', name: '김용식' },
      { role: '감사', name: '최문호' },
      { role: '감사', name: '권익환' }
    ]
  }
];


// amount: 실제 금액이 들어가기 전까지는 빈 문자열로 두면 카드에 '—'로 표시된다.
const assetBaseDate = '2025년 12월 31일';
const assetTotal = '500억원';

const assetRows = [
  { type: '예금', amount: '', icon: '🏦' },
  { type: '부동산', amount: '', icon: '🏢' },
  { type: '유가증권', amount: '', icon: '📈' }
];

const getTabFromHash = (): string => {
  const hash = window.location.hash;
  if (hash.startsWith('#about-sub')) {
    const parts = hash.split('/');
    if (parts.length > 1) {
      const tabId = parts[1];
      if (tabs.some(t => t.id === tabId)) {
        return tabId;
      }
    }
  }
  return 'greetings';
};

const activeTab = ref(getTabFromHash());

// ----- 재단 현황 카드의 숫자 -----
// 넷 중 셋은 자료에서 끌어오므로 따로 고칠 것이 없다.
// 자산현황만 근거가 되는 표가 없어 손으로 적는다.
//
//  - 수혜인원  : 재단사업 표 다섯 개의 선발 인원 누계 합
//  - 총 지급액 : 같은 표들의 지급액 누계 합
//  - 출연재산  : 출연재산 팝업에 적힌 세 금액의 합
//
// 금액은 억 단위로 끊어 보여 주고 남는 돈은 버린다(407억 9,317만원 → 407억).
const toEok = (won: number) => Math.floor(won / 100000000);

// '8,852,453,560' 같은 글자를 숫자로 바꾼다
const wonToNumber = (text: string) => Number(text.replace(/[^0-9]/g, '')) || 0;

const donorShareTotal = donorShares.reduce((sum, share) => sum + wonToNumber(share.amount), 0);

const STATUS_TARGETS = {
  people: foundationTotalCountValue,
  paid: toEok(foundationTotalAmountValue),
  // 자산현황은 표가 없어 여기에 직접 적는다
  assets: 590,
  donation: toEok(donorShareTotal)
};
type StatusKey = keyof typeof STATUS_TARGETS;
const STATUS_KEYS = Object.keys(STATUS_TARGETS) as StatusKey[];

// 탭을 열 때 0에서 목표값까지 올라간다.
const COUNT_UP_MS = 1500;
const statusCount = ref<Record<StatusKey, number>>({ people: 0, paid: 0, assets: 0, donation: 0 });
let countUpRaf: number | null = null;

// 천 단위 쉼표를 붙여 보여준다(7511 → 7,511).
const statusShown = computed(() => ({
  people: statusCount.value.people.toLocaleString('ko-KR'),
  paid: statusCount.value.paid.toLocaleString('ko-KR'),
  assets: statusCount.value.assets.toLocaleString('ko-KR'),
  donation: statusCount.value.donation.toLocaleString('ko-KR')
}));

const setStatusTo = (ratio: number) => {
  for (const key of STATUS_KEYS) {
    statusCount.value[key] = Math.round(STATUS_TARGETS[key] * ratio);
  }
};

const stopCountUp = () => {
  if (countUpRaf !== null) {
    cancelAnimationFrame(countUpRaf);
    countUpRaf = null;
  }
};

const startCountUp = () => {
  stopCountUp();
  setStatusTo(0);

  const began = performance.now();
  const step = (now: number) => {
    const t = Math.min((now - began) / COUNT_UP_MS, 1);
    // 처음엔 빠르게 오르다 끝에서 부드럽게 멈춘다
    setStatusTo(1 - Math.pow(1 - t, 3));
    countUpRaf = t < 1 ? requestAnimationFrame(step) : null;
  };
  countUpRaf = requestAnimationFrame(step);
};

// 카드가 화면에 들어오는 순간을 지켜본다.
// 탭을 열자마자가 아니라, 카드 넉 장이 전부 보이는 자리까지 내려왔을 때 세기 시작한다.
const statusCardsEl = ref<HTMLElement | null>(null);
let statusObserver: IntersectionObserver | null = null;

const disarmCountUp = () => {
  statusObserver?.disconnect();
  statusObserver = null;
  stopCountUp();
};

// 숫자를 세기 시작할 때가 됐는가.
//
// 카드 묶음이 화면보다 짧으면(넓은 화면) 넉 장이 모두 들어온 순간을 쓴다.
//
// 좁은 화면에서는 넉 장이 세로로 쌓여 묶음이 화면보다 길어진다(예: 1080px 대 844px).
// 이때 '화면을 위아래로 가득 채운 순간'을 조건으로 걸면 겹치는 비율이 딱 0.78 인
// 한 지점에서만 참이 되는데, IntersectionObserver 는 미리 정해 둔 기준점을
// 지나갈 때만 알려 주므로 그 지점에 기준점이 없으면 조건을 확인할 기회조차 없다.
// 그래서 넉 장을 한눈에 볼 수 없는 경우에는 '묶음이 화면 한가운데를 지나는 동안'으로
// 범위를 넓혀 둔다. 범위로 두면 어느 기준점을 지나든 한 번은 참으로 걸린다.
const isFullyInView = (rect: DOMRectReadOnly | DOMRect) => {
  const viewH = window.innerHeight;
  if (rect.height > viewH) {
    const middle = viewH / 2;
    return rect.top <= middle && rect.bottom >= middle;
  }
  return rect.top >= 0 && rect.bottom <= viewH;
};

const armCountUp = async () => {
  disarmCountUp();

  // 움직임을 줄이도록 설정한 사용자, 그리고 관찰 기능이 없는 브라우저에서는
  // 애니메이션 없이 최종값을 바로 보여준다
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || typeof IntersectionObserver === 'undefined') {
    setStatusTo(1);
    return;
  }

  setStatusTo(0);
  await nextTick();

  const el = statusCardsEl.value;
  if (!el) {
    setStatusTo(1);
    return;
  }

  statusObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => isFullyInView(entry.boundingClientRect))) return;
      // 한 번 돌고 나면 더 지켜보지 않는다
      statusObserver?.disconnect();
      statusObserver = null;
      startCountUp();
    },
    // 카드 묶음이 화면을 가득 채우는 경우도 잡아내려고 촘촘하게 지켜본다
    { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }
  );

  statusObserver.observe(el);
};

const updateTabFromHash = () => {
  activeTab.value = getTabFromHash();
};

const setActiveTab = (tabId: string) => {
  activeTab.value = tabId;
  window.location.hash = `#about-sub/${tabId}`;
};

// ----- 연혁 사진 자동 넘김 -----
// 5초마다 다음 장으로 넘어간다. 연혁 탭이 열려 있고 사진이 두 장 이상일 때만 돈다.
const ERA_AUTO_MS = 5000;
let eraPhotoTimer: ReturnType<typeof setInterval> | null = null;

const stopPhotoAuto = () => {
  if (eraPhotoTimer) {
    clearInterval(eraPhotoTimer);
    eraPhotoTimer = null;
  }
};

const startPhotoAuto = () => {
  stopPhotoAuto();
  if (activeTab.value !== 'history') return;
  if (currentEra.value.photos.length < 2) return;
  // 움직임을 줄여 달라고 설정해 둔 사람에게는 저절로 넘기지 않는다.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  eraPhotoTimer = setInterval(() => stepPhoto(1), ERA_AUTO_MS);
};

// 화살표나 점을 눌러 직접 넘긴 직후에는 타이머를 새로 돌린다.
// 그러지 않으면 누르자마자 또 넘어가 버린다.
const goPhoto = (delta: number) => {
  stepPhoto(delta);
  startPhotoAuto();
};

const selectPhoto = (i: number) => {
  photoIndex.value = i;
  startPhotoAuto();
};

// 다른 창을 보는 동안에는 멈춰 둔다.
const onPhotoVisibilityChange = () => {
  if (document.hidden) {
    stopPhotoAuto();
  } else {
    startPhotoAuto();
  }
};

onMounted(() => {
  updateTabFromHash();
  window.addEventListener('hashchange', updateTabFromHash);
  window.addEventListener('keydown', handleKeyDown);
  if (activeTab.value === 'contact') {
    initKakaoMap();
  }
  if (activeTab.value === 'history') {
    startTimeline();
    startPhotoAuto();
  }
  if (activeTab.value === 'assets') {
    armCountUp();
  }
  document.addEventListener('visibilitychange', onPhotoVisibilityChange);
});

onUnmounted(() => {
  window.removeEventListener('hashchange', updateTabFromHash);
  window.removeEventListener('keydown', handleKeyDown);
  document.removeEventListener('visibilitychange', onPhotoVisibilityChange);
  stopTimeline();
  stopPhotoAuto();
  disarmCountUp();
  isDonorModalOpen.value = false;
  document.body.style.overflow = '';
});

const isMapLoaded = ref(false);

const initKakaoMap = () => {
  renderKakaoMap();
};

const renderKakaoMap = (retryCount = 0) => {
  nextTick(() => {
    const container = document.getElementById('daumRoughmapContainer1784779755354');
    if (!container) return;

    if (container.children.length > 0) {
      isMapLoaded.value = true;
      return;
    }

    if (!(window as any).daum || !(window as any).daum.roughmap || !(window as any).daum.roughmap.Lander) {
      if (retryCount < 20) {
        setTimeout(() => renderKakaoMap(retryCount + 1), 100);
      } else {
        console.error('카카오 지도 객체(daum.roughmap.Lander)를 찾을 수 없습니다.');
      }
      return;
    }

    new (window as any).daum.roughmap.Lander({
      "timestamp": "1784779755354",
      "key": "rbrm7buwqr9",
      "mapWidth": "100%",
      "mapHeight": "280"
    }).render();

    isMapLoaded.value = true;
  });
};

// ----- 연혁: 스크롤에 따라 세로선이 차오르고 점이 채워진다 -----
// 화면 위에서 이 비율만큼 내려온 지점을 지나면 그 연도가 채워진 것으로 본다.
const TIMELINE_TRIGGER = 0.62;
const RAIL_TOP_GAP = 15; // .timeline-rail::before 의 top 값과 같아야 한다
const RAIL_BOTTOM_GAP = 30; // .timeline-rail::before 의 bottom 값과 같아야 한다

const railRef = ref<HTMLElement | null>(null);
const activeIndex = ref(0);
const progressPx = ref(0);
let dotEls: HTMLElement[] = [];
let timelineRaf = 0;

const measureTimeline = () => {
  const rail = railRef.value;
  if (!rail) return;

  const triggerY = window.innerHeight * TIMELINE_TRIGGER;
  const lineStart = rail.getBoundingClientRect().top + RAIL_TOP_GAP;
  const lineLength = Math.max(rail.offsetHeight - RAIL_TOP_GAP - RAIL_BOTTOM_GAP, 0);

  progressPx.value = Math.max(0, Math.min(triggerY - lineStart, lineLength));

  let idx = -1;
  for (let i = 0; i < dotEls.length; i++) {
    if (dotEls[i].getBoundingClientRect().top <= triggerY) idx = i;
  }
  // 1978년(첫 항목)은 스크롤 전에도 채워진 상태로 둔다.
  activeIndex.value = Math.max(idx, 0);
};

const onTimelineScroll = () => {
  if (timelineRaf) return;
  timelineRaf = requestAnimationFrame(() => {
    timelineRaf = 0;
    measureTimeline();
  });
};

const startTimeline = async () => {
  await nextTick();
  const rail = railRef.value;
  if (!rail) return;

  dotEls = Array.from(rail.querySelectorAll<HTMLElement>('.tl-dot'));

  // 움직임을 줄이도록 설정한 사용자에게는 처음부터 전부 채워서 보여준다.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    activeIndex.value = dotEls.length - 1;
    progressPx.value = rail.offsetHeight;
    return;
  }

  measureTimeline();
  window.addEventListener('scroll', onTimelineScroll, { passive: true });
  window.addEventListener('resize', onTimelineScroll);
};

const stopTimeline = () => {
  window.removeEventListener('scroll', onTimelineScroll);
  window.removeEventListener('resize', onTimelineScroll);
  if (timelineRaf) {
    cancelAnimationFrame(timelineRaf);
    timelineRaf = 0;
  }
  dotEls = [];
  activeIndex.value = 0;
  progressPx.value = 0;
};

watch(activeEraId, () => {
  if (activeTab.value !== 'history') return;
  stopTimeline();
  startTimeline();
  startPhotoAuto();
});

watch(activeTab, (newTab) => {
  if (newTab === 'contact') {
    initKakaoMap();
  }

  if (newTab === 'history') {
    startTimeline();
    startPhotoAuto();
  } else {
    stopTimeline();
    stopPhotoAuto();
  }

  if (newTab === 'assets') {
    armCountUp();
  } else {
    disarmCountUp();
    // 다른 탭으로 옮기면 팝업은 닫아 둔다
    if (isDonorModalOpen.value) {
      closeDonorModal();
    }
  }
});
</script>

<style scoped>
.subpage-wrapper {
  padding-bottom: 80px;
}

/* Banner */
.sub-banner {
  position: relative;
  /* 사진은 .banner-photo가 그린다. 여기는 사진이 닿지 않는 가장자리의 바탕색. */
  background: #0a121c;
  /* 설명문이 한 줄이든 두 줄이든 다섯 페이지 배너 높이가 같도록 고정한다. */
  min-height: 420px;
  display: flex;
  align-items: center;
  /* 고정 메뉴바에 가려지는 위쪽을 뺀, 실제로 보이는 영역의 가운데에 글자를 놓는다. */
  padding: calc(60px + var(--header-height)) 0 60px;
  text-align: center;
  border-bottom: 1px solid var(--border-color);
  overflow: hidden;
}

/* 사진을 확대해 흐리게 깐 배경. 사진 양옆 빈자리를 메운다.
   inset을 음수로 줘서 흐려진 가장자리가 배너 안으로 비치지 않게 한다. */
.banner-blur {
  position: absolute;
  inset: -50px;
  background: url('../assets/news_47th_photo3.jpg') center / cover no-repeat;
  filter: blur(34px) brightness(0.5);
  z-index: 0;
}

/* 사진. 아래쪽(증서를 건네는 손)이 더 보이도록 위로 올려 잘랐다.
   aspect-ratio = 사진 가로세로비(1280/853) × 배율(1.7). 이 값 덕분에 요소 폭이
   화면에 실제로 보이는 사진 폭과 정확히 같아져, 양옆 끝에서 바로 흐려질 수 있다. */
.banner-photo {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  height: 100%;
  aspect-ratio: 2.551;
  background: url('../assets/news_47th_photo3.jpg') center 8% / auto 170% no-repeat;
  /* 좌우 끝을 서서히 지워 흐린 배경과 이어 붙인다. 경계선이 보이지 않는다. */
  -webkit-mask-image: linear-gradient(to right,
      transparent 0%, #000 11%, #000 89%, transparent 100%);
  mask-image: linear-gradient(to right,
      transparent 0%, #000 11%, #000 89%, transparent 100%);
  z-index: 1;
}

.sub-banner::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  /* 가로 방향: 경계는 .banner-photo의 마스크가 지우므로, 여기서는 양 끝만 가볍게 눌러준다.
     세로 방향: 현수막이 밝아 글자가 묻히므로 가운데·위쪽을 조금 더 어둡게 덮는다. */
  background:
    linear-gradient(to right,
      rgba(0, 0, 0, 0.5) 0%,
      rgba(0, 0, 0, 0.1) 18%,
      rgba(0, 0, 0, 0) 30%,
      rgba(0, 0, 0, 0) 70%,
      rgba(0, 0, 0, 0.1) 82%,
      rgba(0, 0, 0, 0.5) 100%),
    linear-gradient(to top,
      rgba(0, 0, 0, 0.75) 0%,
      rgba(0, 0, 0, 0.55) 50%,
      rgba(0, 0, 0, 0.35) 100%);
  z-index: 2;
}

.banner-container {
  position: relative;
  z-index: 3;
}

.banner-subtitle {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  margin-bottom: 12px;
  display: block;
}

.banner-title {
  font-size: 3rem;
  font-weight: 500;
  color: #ffffff;
  margin-bottom: 16px;
}

.banner-desc {
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
  font-weight: 300;
}

/* Tabs */
.sub-content {
  margin-top: 50px;
}

.sub-tabs-wrapper {
  margin-bottom: 50px;
  display: flex;
  justify-content: center;
}

.sub-tabs {
  display: flex;
  background: var(--bg-card);
  padding: 6px;
  border-radius: 30px;
  border: 1px solid var(--border-color);
  gap: 4px;
}

.tab-btn {
  padding: 12px 24px;
  border-radius: 25px;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: all var(--transition-normal);
}

.tab-btn:hover {
  color: var(--primary-color);
  background: rgba(6, 91, 137, 0.05);
}

.tab-btn.active {
  color: #ffffff;
  background: var(--primary-color);
  box-shadow: 0 4px 12px var(--primary-glow);
}

/* Pane Animation */
.tab-pane {
  display: none;
}

.tab-pane.active {
  display: block;
}

/* 1. Greetings */
.greetings-layout {
  display: grid;
  /* 사진은 320px에서 더 커지지 않으므로 남는 폭은 글 쪽에 준다.
     제목 한 줄이 잘리지 않을 만큼 글 영역을 넓히려는 것이다. */
  grid-template-columns: 1.4fr 0.6fr;
  gap: 40px;
  align-items: center;
}

.greetings-text {
  text-align: left;
}

.greet-badge {
  display: inline-block;
  color: var(--primary-color);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  margin-bottom: 16px;
}

.greet-title {
  font-size: 1.7rem;
  font-weight: 600;
  color: var(--primary-color);
  margin-bottom: 24px;
  line-height: 1.4;
  /* 폭이 모자랄 때도 '습니/다'처럼 낱말 중간에서 끊기지 않게 한다 */
  word-break: keep-all;
}

.greet-paragraph {
  color: var(--text-secondary);
  font-size: 1.05rem;
  line-height: 1.7;
  margin-bottom: 16px;
  font-weight: 300;
}

.signature {
  margin-top: 35px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-end;
  border-top: 1px solid var(--border-color);
  padding-top: 20px;
}

.sig-label {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.sig-name {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.2em;
}

.greetings-portrait-wrapper {
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 10px 30px rgba(6, 91, 137, 0.04);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 320px;
  margin: 0 auto;
}

.founder-portrait-img {
  width: 100%;
  height: auto;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  transition: transform var(--transition-normal), box-shadow var(--transition-normal);
}

.founder-portrait-img:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px var(--primary-glow);
}

/* 2. History Timeline (연혁) */

/* 연혁 화면은 기간탭·연표를 화면 끝까지 펼친다.
   템플릿에서 .container 바깥에 두었으므로 그냥 100%면 화면 폭이 된다. */
.history-page {
  /* 화면 위에 붙는 것들의 기준값. 기간 탭과 사진이 서로 겹치지 않도록 한곳에 모아 둔다.
     --era-tabs-top: 스크롤 뒤 줄어든 고정 헤더(70px) + 그 아래 테두리(1px)
     --era-tabs-height: 기간 탭 한 줄의 높이 */
  --era-tabs-top: 71px;
  --era-tabs-height: 68px;
  width: 100%;
  margin-bottom: 40px;
  text-align: left;
}

/* ‹ › 글자는 글꼴 기준선 때문에 상자 한가운데보다 약 0.15em 아래에 그려진다.
   그대로 두면 마우스를 올렸을 때 생기는 원이 화살표보다 위로 쏠려 보여 글자를 올려 맞춘다. */
.era-slide-nav > span {
  display: block;
  transform: translateY(-0.15em);
}

/* ----- 기간 탭 ----- */
.era-tabs {
  /* 연표를 읽으며 내려가는 동안 화면 위에 붙어 따라온다 */
  position: sticky;
  top: var(--era-tabs-top);
  z-index: 20;
  display: grid;
  /* 탭 수가 몇 개든 가로를 똑같이 나눠 갖는다.
     밑줄(.era-tab-indicator)은 absolute라 칸을 차지하지 않는다. */
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  /* 밑줄이 화면 왼쪽 끝에서 오른쪽 끝까지 이어지도록 좌우를 들이지 않는다 */
  margin: 0;
  /* 붙어 있는 동안 연표가 비쳐 보이지 않도록 헤더와 같은 반투명 바탕을 깐다 */
  background: rgba(248, 250, 252, 0.96);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-color);
}

/* 탭을 누르면 이 선이 그 자리로 미끄러져 간다 */
.era-tab-indicator {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 3px;
  background: var(--primary-color);
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 움직임을 줄이도록 설정한 사용자에게는 바로 옮긴다 */
@media (prefers-reduced-motion: reduce) {
  .era-tab-indicator {
    transition: none;
  }
}

.era-tab {
  padding: 22px 10px;
  border: 0;
  border-bottom: 3px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font-family: 'SUIT Variable', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.era-tab:hover {
  color: var(--primary-color);
}

.era-tab.active {
  color: var(--primary-color);
  font-weight: 700;
}

/* ----- 사진 슬라이더 + 연표 -----
   흰 띠는 화면 끝까지 가되, 안쪽 내용은 사이트 본문 폭(1200px - 좌우 24px)에 맞춰 가운데 정렬한다. */
.era-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 60px;
  align-items: start;
  background: #fff;
  padding: 70px max(24px, calc(50% - var(--max-width) / 2 + 24px)) 80px;
}

/* 연표를 내리는 동안 사진이 따라 내려오며 왼쪽을 채운다.
   위에 붙어 있는 기간 탭 아래로 24px 띄워, 사진 윗부분이 탭에 가리지 않게 한다. */
.era-photo-col {
  position: sticky;
  top: calc(var(--era-tabs-top) + var(--era-tabs-height) + 24px);
}

.era-slide-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  overflow: hidden;
  background: #e9eef3;
}

.era-slide-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.era-slide-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: #fff;
  font-size: 1.7rem;
  line-height: 1;
  cursor: pointer;
  /* 배경 없이 사진 위에 바로 얹히므로, 글자 테두리를 따라 그림자를 세 겹 둘러
     밝은 사진에서도 윤곽이 또렷하게 남게 한다. */
  text-shadow:
    0 0 2px rgba(0, 0, 0, 0.95),
    0 1px 4px rgba(0, 0, 0, 0.8),
    0 0 12px rgba(0, 0, 0, 0.55);
  transition: opacity var(--transition-fast);
  opacity: 0.95;
}

.era-slide-nav:hover {
  opacity: 1;
}

.era-slide-nav.prev {
  left: 10px;
}

.era-slide-nav.next {
  right: 10px;
}

.era-slide-dots {
  position: absolute;
  z-index: 1;
  left: 0;
  right: 0;
  bottom: 12px;
  display: flex;
  justify-content: center;
  gap: 8px;
}

.era-dot {
  width: 9px;
  height: 9px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  transition: background var(--transition-fast);
}

.era-dot.active {
  background: #fff;
}

.era-slide-caption {
  margin: 14px 0 0;
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-align: center;
  word-break: keep-all;
}

.era-photo-empty {
  margin: 0;
  padding: 70px 20px;
  border: 1px dashed var(--border-color);
  border-radius: 8px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 0.92rem;
}

/* 배너 사진·제목·슬라이더 사진이 바뀔 때의 페이드 */
.era-fade-enter-active,
.era-fade-leave-active {
  transition: opacity 0.35s ease;
}

.era-fade-enter-from,
.era-fade-leave-to {
  opacity: 0;
}

/* 세로선 한 줄을 따라 내려가는 연표.
   선 왼쪽은 주요 연도(큰 원), 오른쪽은 모든 연도의 내용이 들어간다. */
.timeline-rail {
  position: relative;
  padding-bottom: 20px;
}

/* 연표를 관통하는 세로선. 왼쪽 칸(tl-gutter) 바로 오른쪽에 선다. */
.timeline-rail::before {
  content: '';
  position: absolute;
  left: 180px;
  /* 첫 점의 테두리 안에서 시작해야 점 위로 선이 비어져 나오지 않는다 */
  top: 15px;
  bottom: 30px;
  width: 2px;
  background: var(--border-color);
}

.tl-row {
  position: relative;
  /* 뒤쪽 점 무늬보다 위에 둬서 글자가 묻히지 않게 한다. */
  z-index: 1;
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  column-gap: 30px;
  align-items: start;
  padding-bottom: 46px;
}

.tl-row:last-of-type {
  padding-bottom: 0;
}

/* 스크롤을 내린 만큼 차오르는 파란 선. 회색 세로선 위에 겹쳐 그린다. */
.tl-progress {
  position: absolute;
  left: 180px;
  top: 15px;
  width: 2px;
  background: var(--primary-color, #065b89);
  z-index: 1;
  /* 스크롤 위치를 곧바로 따라가지 않고 한 박자 늦게 따라붙어, 천천히 칠해지는 느낌을 준다. */
  transition: height 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

/* ----- 세로선 위의 점 ----- */
.tl-dot {
  position: absolute;
  left: 181px;
  top: 7px;
  width: 13px;
  height: 13px;
  transform: translateX(-50%);
  border: 2px solid var(--primary-color, #065b89);
  border-radius: 50%;
  background: #ffffff;
  z-index: 2;
  transition: background-color 0.55s ease, transform 0.55s ease;
}

.tl-row.is-milestone .tl-dot {
  width: 17px;
  height: 17px;
  top: 14px;
}

/* 기준선을 지난 연도의 점이 파랗게 채워진다. */
.tl-row.is-filled .tl-dot {
  background: var(--primary-color, #065b89);
  transform: translateX(-50%) scale(1.15);
}

/* ----- 세로선 왼쪽: 주요 연도 ----- */
.tl-gutter {
  position: relative;
  min-height: 1px;
  text-align: right;
  padding-right: 4px;
}

.tl-blob {
  position: absolute;
  top: 50%;
  right: -18px;
  width: 170px;
  height: 170px;
  transform: translateY(-50%);
  border-radius: 50%;
  background: var(--primary-color, #065b89);
  z-index: 0;
}

/* 원이 없으면 글자가 세로선의 점에 바로 붙으므로 오른쪽 여백을 더 준다. */
.tl-row.is-milestone:not(.has-circle) .tl-gutter {
  padding-right: 24px;
}

/* 원이 없는 주요 연도는 파란 글씨로만 강조한다. */
.tl-big-year {
  position: relative;
  z-index: 1;
  display: block;
  /* 템플릿에 붙은 .title-serif(Cinzel)보다 이 scoped 규칙이 우선한다. */
  font-family: 'SUIT Variable', sans-serif;
  font-size: 2.3rem;
  font-weight: 700;
  line-height: 1.1;
  color: var(--primary-color, #065b89);
  padding-top: 2px;
}

.tl-big-note {
  position: relative;
  z-index: 1;
  display: block;
  margin-top: 4px;
  font-size: 0.82rem;
  font-weight: 400;
  color: var(--text-secondary);
}

/* 파란 원을 두른 연도만 글씨를 흰색으로 뒤집는다. */
.tl-row.has-circle .tl-big-year {
  color: #ffffff;
}

.tl-row.has-circle .tl-big-note {
  color: rgba(255, 255, 255, 0.85);
}

/* ----- 세로선 오른쪽: 내용 ----- */
.tl-body {
  padding-top: 0;
}

.tl-year {
  display: block;
  font-family: 'SUIT Variable', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.2;
  color: var(--text-primary);
  margin-bottom: 7px;
}

.tl-row.is-milestone .tl-year {
  font-size: 1.3rem;
  color: var(--primary-color, #065b89);
}

/* 한 해 안의 항목들. 월을 고정 폭으로 둬서 제목 시작점이 세로로 맞는다. */
.tl-events {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tl-event {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr);
  column-gap: 10px;
  align-items: baseline;
}

.tl-month {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--primary-color, #065b89);
  opacity: 0.75;
  white-space: nowrap;
}

.tl-event-title {
  font-size: 0.95rem;
  font-weight: 400;
  line-height: 1.6;
  color: var(--text-secondary);
}

@media (max-width: 992px) {
  /* 좁아지면 사진을 연표 위로 올려 한 줄로 쌓는다. 따라 내려오는 효과도 푼다. */
  .era-body {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
    padding-top: 48px;
    padding-bottom: 56px;
  }

  .era-photo-col {
    position: static;
    max-width: 560px;
    width: 100%;
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  .era-tab {
    padding: 16px 6px;
    font-size: 0.88rem;
  }

  /* 점은 조금만 키우고, 보이지 않는 덮개로 누르는 넓이를 36px 로 넓힌다.
     칸 사이를 22px 로 벌려 옆 점의 덮개와 겹치지 않게 한다.
     사진 상자가 넘치는 부분을 잘라내므로 덮개는 위쪽으로 더 넓힌다. */
  .era-slide-dots {
    gap: 22px;
  }

  .era-dot {
    position: relative;
    width: 12px;
    height: 12px;
  }

  .era-dot::after {
    content: '';
    position: absolute;
    inset: -16px -11px -8px;
  }

  .era-body {
    padding-left: 18px;
    padding-right: 18px;
  }

  .timeline-rail::before,
  .tl-progress {
    left: 7px;
  }

  .tl-row {
    grid-template-columns: 1fr;
    column-gap: 0;
    padding-left: 32px;
    padding-bottom: 34px;
  }

  .tl-dot,
  .tl-row.is-milestone .tl-dot {
    left: 8px;
    top: 6px;
  }

  /* 좁은 화면에서는 큰 원을 접고 오른쪽 내용만 남긴다. */
  .tl-gutter {
    display: none;
  }

  .tl-row.is-milestone .tl-year {
    font-size: 1.2rem;
  }

  .tl-event {
    grid-template-columns: 34px minmax(0, 1fr);
    column-gap: 8px;
  }
}

/* 2. Mission & Vision */
.mission-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.mission-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.card-icon {
  font-size: 2.2rem;
  margin-bottom: 20px;
}

.card-title {
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--primary-color);
  margin-bottom: 16px;
}

.card-desc {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.6;
  font-weight: 300;
}

/* 2. Performance (사업실적) */
.performance-simple-wrapper {
  display: flex;
  justify-content: center;
  margin: 10px 0 40px;
}

.perf-main-card {
  width: 100%;
  max-width: 800px;
  padding: 45px 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* Intro Banner */
.perf-intro-banner {
  background: rgba(6, 91, 137, 0.04);
  border: 1px solid rgba(6, 91, 137, 0.15);
  border-radius: 12px;
  padding: 22px 30px;
  margin-bottom: 35px;
  width: 100%;
}

.perf-intro-text {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--primary-color, #065b89);
  line-height: 1.6;
  word-break: keep-all;
}

/* Photos Grid */
.perf-photos-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  width: 100%;
  margin-bottom: 35px;
}

.perf-photo-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #ffffff;
  border: 1px solid var(--border-color, #e2e8f0);
  border-radius: 10px;
  padding: 12px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
  transition: transform var(--transition-normal), box-shadow var(--transition-normal);
}

.perf-photo-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(6, 91, 137, 0.12);
}

.photo-img-wrapper {
  width: 100%;
  height: 240px;
  overflow: hidden;
  border-radius: 6px;
  background: #f1f5f9;
}

.perf-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.perf-photo-card:hover .perf-photo-img {
  transform: scale(1.03);
}

.photo-caption {
  margin-top: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-secondary, #475569);
}

.perf-section-divider {
  width: 100%;
  height: 1px;
  background: var(--border-color, #e2e8f0);
  margin-bottom: 35px;
}

.perf-summary-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex-wrap: wrap;
}

.perf-summary-title u {
  text-underline-offset: 6px;
  text-decoration-thickness: 2px;
}

.perf-summary-title .year-range {
  font-size: 1.55rem;
  font-weight: 500;
  color: var(--text-primary);
}

.perf-simple-table-wrapper {
  width: 100%;
  overflow-x: auto;
}

.perf-simple-table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #d1d5db;
  background: #ffffff;
}

.perf-simple-table th,
.perf-simple-table td {
  border: 1px solid #d1d5db;
  padding: 16px 24px;
}

.perf-simple-table th {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
  background-color: #ffffff;
  border-bottom: 2px solid var(--primary-color, #065b89);
}

.col-type {
  width: 42%;
  text-align: center;
}

.col-amount {
  width: 58%;
  text-align: center;
}

.cell-type {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text-primary);
  text-align: center;
  letter-spacing: 0.08em;
}

.cell-amount {
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--text-primary);
  text-align: right;
  padding-right: 36px;
  font-family: 'Inter', -apple-system, sans-serif;
}

.row-total .cell-type {
  font-weight: 700;
}

.row-total .cell-amount {
  font-weight: 700;
  color: var(--text-primary);
}

/* 3. Contact / Location */
/* ===== 4. 함께하는 사람들 ===== */
.people-wrapper {
  padding: 50px;
}

.people-header {
  text-align: center;
  margin-bottom: 40px;
}

.people-subtitle {
  display: block;
  font-size: 0.82rem;
  letter-spacing: 2px;
  color: var(--primary-color);
  font-weight: 600;
  margin-bottom: 10px;
}

.people-title {
  font-size: 2rem;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.people-desc {
  font-size: 1rem;
  color: var(--text-secondary);
  font-weight: 300;
}

/* 자산현황 — 총액 강조 블록 */
.assets-total {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 40px 24px;
  margin-bottom: 28px;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  background: rgba(6, 91, 137, 0.04);
}

.assets-total-label {
  font-size: 0.95rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  color: var(--text-secondary);
}

.assets-total-value {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1.1;
  color: var(--primary-color, #065b89);
}

.board-group-header {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding-bottom: 12px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--border-color);
}

.board-group-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-primary);
}

.board-group-note {
  font-size: 0.84rem;
  color: var(--text-secondary);
  font-weight: 300;
}

.board-tables {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px;
  align-items: start;
}

.board-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}

.board-table th,
.board-table td {
  border: 1px solid var(--border-color);
  padding: 11px 14px;
  text-align: center;
}

.board-table th {
  background: rgba(6, 91, 137, 0.07);
  color: var(--primary-color);
  font-weight: 600;
  letter-spacing: 1px;
}

.board-table td {
  color: var(--text-secondary);
  font-weight: 300;
  background: rgba(255, 255, 255, 0.5);
}

.board-table tr.is-chair td {
  background: rgba(6, 91, 137, 0.04);
  color: var(--text-primary);
  font-weight: 500;
}

.board-table .cell-name {
  letter-spacing: 2px;
}


@media (max-width: 768px) {
  .people-wrapper {
    padding: 30px 20px;
  }

  .people-title {
    font-size: 1.6rem;
  }

  .board-tables {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 30px;
}

.contact-info-card {
  display: flex;
  flex-direction: column;
  gap: 30px;
  text-align: left;
}

.contact-detail-item {
  display: flex;
  gap: 20px;
}

.detail-icon {
  font-size: 1.8rem;
  line-height: 1.2;
}

.detail-text h5 {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--primary-color);
  margin-bottom: 6px;
}

.detail-text p {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.6;
  font-weight: 300;
}

.subway-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  margin-right: 4px;
  vertical-align: middle;
  line-height: 1;
  font-family: sans-serif;
}

.subway-badge.line-8 {
  background-color: #e6186c;
}

.subway-badge.line-9 {
  background-color: #bda03f;
}

.subway-text {
  vertical-align: middle;
  font-weight: 300;
  margin-left: 2px;
}

.map-card {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.map-placeholder {
  height: 280px;
  background: #f1f5f9;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  position: relative;
  overflow: hidden;
}

/* Fake Stylized Map Graphic */
.map-inner {
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 40% 60%, transparent 10%, #e2e8f0 10%),
    radial-gradient(circle at 80% 20%, transparent 15%, #cbd5e1 15%),
    linear-gradient(45deg, #e2e8f0 25%, #f1f5f9 25%, #f1f5f9 50%, #e2e8f0 50%, #e2e8f0 75%, #f1f5f9 75%);
  background-size: 40px 40px, 60px 60px, 10px 10px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.map-marker {
  font-size: 2.5rem;
  animation: bounce 2s infinite alternate;
}

.map-tooltip {
  position: absolute;
  top: 190px;
  background: #0f172a;
  color: #ffffff;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 600;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
}

.map-actions {
  display: flex;
  gap: 12px;
}

.map-btn {
  flex: 1;
  font-size: 0.85rem;
  padding: 10px;
}

/* Animations */
@keyframes bounce {
  0% {
    transform: translateY(0);
  }

  100% {
    transform: translateY(-10px);
  }
}

/* Back Button Row */
.back-action-row {
  margin-top: 60px;
  display: flex;
  justify-content: center;
}

.back-btn {
  padding: 14px 32px;
  font-weight: 500;
  font-size: 1rem;
}

.back-arrow {
  margin-right: 8px;
  transition: transform var(--transition-fast);
  display: inline-block;
}

.perf-photo-card {
  cursor: pointer;
}

.photo-img-wrapper {
  position: relative;
}

.photo-zoom-badge {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(12, 21, 36, 0.45);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  opacity: 0;
  transition: opacity var(--transition-normal);
  font-size: 0.88rem;
  font-weight: 600;
  border-radius: 6px;
}

.perf-photo-card:hover .photo-zoom-badge {
  opacity: 1;
}

/* Image Modal / Lightbox */
.image-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(12, 21, 36, 0.88);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.image-modal-content {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(15, 23, 42, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 14px;
  padding: 20px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}

.image-modal-close {
  position: absolute;
  top: -16px;
  right: -16px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ffffff;
  color: #0f172a;
  border: none;
  font-size: 1.8rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  transition: transform var(--transition-fast), background var(--transition-fast), color var(--transition-fast);
  z-index: 2010;
}

.image-modal-close:hover {
  transform: scale(1.1);
  background: var(--primary-color);
  color: #ffffff;
}

.image-modal-body {
  max-width: 100%;
  max-height: calc(85vh - 60px);
  overflow: hidden;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.enlarged-image {
  max-width: 100%;
  max-height: calc(85vh - 60px);
  object-fit: contain;
  border-radius: 6px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

.image-modal-caption {
  margin-top: 14px;
  color: rgba(255, 255, 255, 0.92);
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

/* Modal Fade Animation */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
  transform: scale(0.96);
}

/* Responsive */
@media (max-width: 992px) {

  .greetings-layout,
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .perf-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .category-grid {
    grid-template-columns: 1fr;
  }

  .greetings-image-placeholder {
    height: 300px;
  }
}

@media (max-width: 768px) {
  .banner-title {
    font-size: 2.2rem;
  }

  .sub-tabs {
    flex-wrap: wrap;
    justify-content: center;
    border-radius: 12px;
  }

  .tab-btn {
    padding: 8px 16px;
    font-size: 0.85rem;
  }

  .perf-main-card {
    padding: 28px 18px;
  }

  .perf-intro-banner {
    padding: 16px 20px;
  }

  .perf-intro-text {
    font-size: 1.05rem;
  }

  .perf-photos-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .photo-img-wrapper {
    height: 200px;
  }

  .mission-grid {
    grid-template-columns: 1fr;
    flex-direction: column;
    align-items: center;
  }

  .donors-wrapper {
    padding: 30px 20px;
  }

  .donors-stats-grid {
    grid-template-columns: 1fr;
  }

  .donors-grid {
    grid-template-columns: 1fr;
  }

  .assets-total {
    padding: 28px 16px;
  }

  .assets-total-value {
    font-size: 2.2rem;
  }
}

/* Donors Tab Styles */
.donors-wrapper {
  max-width: 1000px;
  margin: 0 auto 40px;
  padding: 45px 50px;
  text-align: left;
}

/* ----- 재단 현황 탭 — 숫자 카드 ----- */
/* 48년치 그래프가 들어가서 1000px 로는 해마다의 막대가 너무 촘촘하다.
   테두리(1200px) 안쪽을 끝까지 쓰고, 화면에 여유가 더 있으면 밖으로도 조금 나간다. */
.status-wrapper {
  max-width: 1152px;
  margin: 0 auto;
  padding: 45px 50px;
}

@media (min-width: 1500px) {
  .status-wrapper {
    max-width: none;
    margin-left: -60px;
    margin-right: -60px;
  }
}

@media (min-width: 1700px) {
  .status-wrapper {
    margin-left: -120px;
    margin-right: -120px;
  }
}

/* 넉 장을 벤토 상자처럼 짠다.
   왼쪽(수혜인원)과 오른쪽(출연재산)이 두 줄 높이를 쓰고,
   가운데 칸에 총 지급액과 자산현황이 위아래로 들어간다.
   자리를 적어 주지 않으면 셋째 장이 둘째 줄이 아니라 셋째 칸으로 가 버리므로
   네 장 모두 어느 칸·어느 줄인지 못박아 둔다.
   줄 높이에 최저선을 두어 넉 장을 한꺼번에 늘인다.
   190 + 20(사이 간격) + 190 = 400 이 되어 양옆 큰 칸이 400px 높이가 된다. */
.status-cards {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.18fr) minmax(0, 1fr);
  grid-template-rows: repeat(2, minmax(190px, 1fr));
  gap: 20px;
}

.status-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 26px 18px 42px;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  background: var(--white);
  text-align: center;
  transition: transform var(--transition-normal), box-shadow var(--transition-normal),
    border-color var(--transition-normal);
}

.status-cards > :nth-child(1) {
  grid-column: 1;
  grid-row: 1 / span 2;
}

.status-cards > :nth-child(2) {
  grid-column: 2;
  grid-row: 1;
}

.status-cards > :nth-child(3) {
  grid-column: 2;
  grid-row: 2;
}

.status-cards > :nth-child(4) {
  grid-column: 3;
  grid-row: 1 / span 2;
}

/* 두 줄 높이를 쓰는 큰 칸 */
.status-card-tall {
  justify-content: center;
  gap: 2px;
}

/* 가운데 작은 칸 — 아이콘이 글자 왼쪽에 서고, 둘을 묶어 카드 한가운데에 놓는다 */
.status-card-wide {
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 18px 24px;
  text-align: left;
}

.status-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}

.status-card:hover {
  transform: translateY(-5px);
  border-color: var(--border-color-hover);
  box-shadow: 0 12px 28px rgba(6, 91, 137, 0.12);
}

.status-label {
  margin: 0;
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--secondary-color);
  word-break: keep-all;
}

/* 큰 칸의 제목. 바탕 없이 글자만 가운데로 세운다 */
.status-card-tall .status-label {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  color: var(--primary-color);
}

.status-card-wide .status-label {
  font-size: 0.95rem;
}

/* 기준 시점처럼 제목에 딸린 작은 글씨 */
.status-note {
  display: block;
  margin-top: 2px;
  font-size: 0.78rem;
  font-weight: 400;
  color: var(--text-muted);
}

/* 아이콘 자리. 주황 동그라미를 아이콘 뒤 왼쪽 위에 겹쳐 둔다. */
.status-figure {
  position: relative;
  width: 104px;
  height: 100px;
  margin: 16px 0 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 가운데 두 칸의 아이콘. 위아래 여백 없이 글자 옆에 선다.
   자리의 크기를 눈에 보이는 덩어리(동그라미 + 아이콘)에 딱 맞춰 둔다.
   헐렁하게 두면 동그라미가 왼쪽 위로 삐져나온 만큼 아이콘이 위로 올라가 보인다. */
.status-card-wide .status-figure {
  width: 112px;
  height: 112px;
  margin: 0;
  flex-shrink: 0;
}

.status-card-wide .status-icon {
  width: 100px;
  height: 100px;
}

.status-card-wide .status-blob {
  left: 4px;
  top: 4px;
  width: 76px;
  height: 76px;
}

.status-blob {
  position: absolute;
  left: 6px;
  top: 4px;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: #f5a93f;
  opacity: 0.85;
}

.status-icon {
  position: relative;
  width: 76px;
  height: 76px;
  color: var(--primary-color);
}

/* 수혜인원 칸의 학사모는 가운데 두 칸(총 지급액·자산현황)과 같은 치수로 둔다.
   자리·동그라미 위치까지 그 두 칸과 똑같이 맞춰야 셋이 한 벌로 보인다. */
.status-card-people .status-figure {
  width: 112px;
  height: 112px;
}

.status-card-people .status-icon {
  width: 100px;
  height: 100px;
}

.status-card-people .status-blob {
  left: 4px;
  top: 4px;
  width: 76px;
  height: 76px;
}

.status-value {
  margin: 0;
  font-family: 'SUIT Variable', var(--font-body);
  font-size: 2.1rem;
  font-weight: 800;
  line-height: 1.2;
  color: var(--accent-color);
  font-variant-numeric: tabular-nums;
}

/* 큰 칸이 자리가 넉넉하니 숫자도 그만큼 키운다 */
.status-card-tall .status-value {
  font-size: 2.7rem;
}

.status-card-wide .status-value {
  font-size: 2.25rem;
}

.status-unit {
  margin-left: 2px;
  font-size: 1.25rem;
  font-weight: 700;
}

.status-card-tall .status-unit {
  font-size: 1.45rem;
}

.status-card-wide .status-unit {
  font-size: 1.3rem;
}

/* 누를 수 있는 카드 — 카드 전체를 덮는 투명 버튼 */
.status-card-hit {
  position: absolute;
  inset: 0;
  border: 0;
  border-radius: 10px;
  background: none;
  padding: 0;
  cursor: pointer;
}

.status-card-hit:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 3px;
}

.status-more {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 16px;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--secondary-color);
  transition: color var(--transition-fast);
}

.status-card-clickable:hover .status-more {
  color: var(--primary-color);
}

/* ----- 출연재산 — 짙은 바탕의 큰 칸 ----- */
.status-card-dark {
  --dark-card-bg: #0d2b45;
  /* 아래쪽은 알약 모양 안내가 앉을 자리다. 가운데 정렬된 숫자가 거기까지 내려오지 않게 한다.
     알약을 16px 올린 만큼 이 자리도 함께 넓혀 둔다. */
  padding-bottom: 88px;
  border-color: rgba(255, 255, 255, 0.1);
  background: linear-gradient(160deg, #123a5c 0%, var(--dark-card-bg) 60%);
  overflow: hidden;
}

/* 오른쪽 아래에 옅게 번지는 빛. 장식일 뿐이라 글자를 가리지 않는다. */
.status-card-dark::after {
  content: '';
  position: absolute;
  /* 모서리 밖으로 나가는 정도도 함께 키워야 번짐이 그대로 커 보인다 */
  right: -74px;
  bottom: -74px;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  /* 중간 단계를 하나 더 두어 더 멀리까지 서서히 풀리게 한다 */
  background: radial-gradient(
    circle,
    rgba(245, 196, 81, 0.22) 0%,
    rgba(245, 196, 81, 0.12) 40%,
    rgba(245, 196, 81, 0) 78%
  );
  pointer-events: none;
}

.status-card-dark .status-label {
  color: #f7d58a;
}

.status-card-dark .status-note {
  color: rgba(255, 255, 255, 0.62);
}

.status-card-dark .status-value {
  color: var(--white);
}

/* 아이콘은 금빛 선 그림으로. 흰색으로 칠해 둔 면은 카드 바탕색으로 되돌려
   선만 남긴다(속성으로 준 fill 이라 CSS 가 이긴다). */
.status-card-dark .status-icon {
  color: #f5c451;
}

.status-card-dark .status-icon [fill='#fff'] {
  fill: var(--dark-card-bg);
}

.status-card-dark .status-blob {
  background: rgba(245, 196, 81, 0.22);
  opacity: 1;
}

/* 안내 글은 테두리를 두른 알약 모양으로 */
.status-card-dark .status-more {
  /* 카드 아래 모서리에 너무 붙지 않게 한 칸 띄워 올린다 */
  bottom: 32px;
  left: 50%;
  right: auto;
  transform: translateX(-50%);
  width: fit-content;
  padding: 7px 18px;
  border: 1px solid rgba(245, 196, 81, 0.5);
  border-radius: 999px;
  color: #f7d58a;
  white-space: nowrap;
  transition: background var(--transition-fast), color var(--transition-fast),
    border-color var(--transition-fast);
}

.status-card-dark:hover .status-more {
  background: #f5c451;
  border-color: #f5c451;
  color: var(--accent-color);
}

.status-card-dark:hover {
  border-color: rgba(245, 196, 81, 0.45);
  box-shadow: 0 14px 30px rgba(13, 43, 69, 0.3);
}

.status-card-dark .status-card-hit {
  border-radius: 16px;
}

.status-card-dark .status-card-hit:focus-visible {
  outline-color: #f5c451;
}

/* ----- 수혜인원 — 왼쪽 큰 칸. 왼쪽 모서리에 주황 띠를 두른다. ----- */
.status-card-people::before {
  content: '';
  position: absolute;
  left: 0;
  top: 18px;
  bottom: 18px;
  width: 4px;
  border-radius: 0 4px 4px 0;
  background: #f5a93f;
}

/* ----- 출연 기업 팝업 ----- */
.donor-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(12, 21, 36, 0.6);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.donor-modal {
  position: relative;
  width: min(880px, 100%);
  max-height: 86vh;
  display: flex;
  flex-direction: column;
  /* 아래 여백을 위와 같게 둬서 카드가 팝업 바닥에 붙어 보이지 않게 한다 */
  padding: 36px;
  border-radius: 16px;
  background: var(--bg-color);
  box-shadow: 0 25px 60px -12px rgba(0, 0, 0, 0.45);
}

.donor-modal-head {
  text-align: center;
  margin-bottom: 26px;
}

.donor-modal-title {
  font-size: 1.8rem;
  color: var(--text-primary);
  margin: 0 0 10px;
}

/* 출연 내역 카드 석 장 */
.share-cards {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.share-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  /* 아래 여백은 돋보기 아이콘 자리까지 포함한다. 팝업 제목 위 공간과 비슷한 높이로 둔다.
     석 장 모두 같아야 금액 높이가 맞는다. */
  padding: 30px 18px 64px;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  background: var(--white);
  text-align: center;
}

.share-name {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--secondary-color);
  word-break: keep-all;
}

.share-amount {
  margin: 0;
  font-family: 'SUIT Variable', var(--font-body);
  font-size: 1.45rem;
  font-weight: 800;
  line-height: 1.3;
  color: var(--accent-color);
  font-variant-numeric: tabular-nums;
  /* 금액이 길어 좁은 화면에서는 줄이 바뀌어도 되게 둔다 */
  word-break: keep-all;
}

.share-won {
  margin-left: 2px;
  font-size: 1rem;
  font-weight: 700;
}

/* 누를 수 있는 카드 — 카드 전체를 덮는 투명 버튼 */
.share-hit {
  position: absolute;
  inset: 0;
  border: 0;
  border-radius: 12px;
  background: none;
  padding: 0;
  cursor: pointer;
}

.share-hit:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 3px;
}

/* 돋보기를 연한 동그라미 바탕 위에 올려, 글자가 없어도 누를 자리임을 알린다 */
.share-more {
  position: absolute;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(6, 91, 137, 0.08);
  color: var(--primary-color);
  transition: background var(--transition-fast), color var(--transition-fast);
}

.share-more-icon {
  width: 18px;
  height: 18px;
}

/* 펼쳐 둔 동안에는 바탕을 진하게 채워 지금 열려 있는 카드임을 알린다 */
.share-card.is-open .share-more {
  background: var(--primary-color);
  color: var(--white);
}

/* 투명 버튼이 돋보기보다 앞에 있어 형제 선택자로는 닿지 않는다. 카드째로 집는다. */
.share-card:not(.is-open):has(.share-hit:hover) .share-more {
  background: rgba(6, 91, 137, 0.16);
}

.share-card.is-open {
  border-color: var(--primary-color);
  box-shadow: 0 6px 18px rgba(6, 91, 137, 0.12);
}

/* 펼쳐지는 세부 내역 */
.share-detail {
  margin-top: 18px;
  padding: 22px 26px;
  border-radius: 12px;
  background: rgba(6, 91, 137, 0.05);
}

.share-detail-title {
  margin: 0 0 14px;
  font-size: 1rem;
  font-weight: 700;
  color: var(--primary-color);
}

.share-rows {
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: 8px;
}

.share-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 18px;
}

.share-row + .share-row {
  border-top: 1px solid var(--border-color);
}

.share-row-name {
  font-size: 0.95rem;
  color: var(--text-secondary);
  word-break: keep-all;
}

.share-row-amount {
  font-family: 'SUIT Variable', var(--font-body);
  font-size: 1rem;
  font-weight: 700;
  color: var(--accent-color);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.share-row-won {
  margin-right: 6px;
  font-weight: 400;
  color: var(--text-muted);
}

/* 내용이 많아지면 팝업 안에서만 스크롤된다 */
.donor-modal-body {
  overflow-y: auto;
  padding-right: 4px;
}

/* 금액이 언제 기준인지 알리는 맨 아랫줄 */
.donor-asof {
  margin: 20px 0 0;
  text-align: right;
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--text-muted);
}

.donor-modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 38px;
  height: 38px;
  border: 1px solid var(--border-color);
  border-radius: 50%;
  background: var(--white);
  color: var(--text-secondary);
  font-size: 1.6rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background var(--transition-fast), color var(--transition-fast), transform var(--transition-fast);
}

.donor-modal-close:hover {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: var(--white);
  transform: scale(1.06);
}

@media (max-width: 768px) {
  .donor-modal {
    padding: 30px 18px;
    max-height: 90vh;
  }

  .donor-modal-title {
    font-size: 1.45rem;
  }

  .donors-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .share-cards {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .share-card {
    padding: 20px 16px 52px;
    gap: 10px;
  }

  .share-amount {
    font-size: 1.3rem;
  }

  .share-detail {
    padding: 16px 14px;
  }

  .share-row {
    padding: 11px 14px;
    gap: 10px;
  }

  .share-row-name {
    font-size: 0.88rem;
  }

  .share-row-amount {
    font-size: 0.92rem;
  }
}

/* 자리가 좁아지면 벤토를 푼다.
   두 칸으로 줄여 큰 칸 둘을 위아래로 놓고, 더 좁으면 한 줄에 한 장씩 세운다. */
@media (max-width: 1000px) {
  .status-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: none;
  }

  /* 못박아 둔 자리를 풀어 순서대로 다시 흐르게 한다 */
  .status-cards > :nth-child(1),
  .status-cards > :nth-child(2),
  .status-cards > :nth-child(3),
  .status-cards > :nth-child(4) {
    grid-column: auto;
    grid-row: auto;
  }

  .status-card-tall .status-value {
    font-size: 2.3rem;
  }

  /* 벤토가 풀리면 수혜인원 칸이 더 이상 큰 칸이 아니므로
     학사모를 기본 치수로 되돌려 출연재산 칸과 같게 맞춘다 */
  .status-card-people .status-figure {
    width: 104px;
    height: 100px;
  }

  .status-card-people .status-icon {
    width: 76px;
    height: 76px;
  }

  .status-card-people .status-blob {
    left: 6px;
    top: 4px;
    width: 58px;
    height: 58px;
  }

  /* 넉 장이 모두 같은 크기가 되므로, 옆으로 눕혔던 두 장도 다시 세운다 */
  .status-card-wide {
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0;
    padding: 26px 18px 42px;
    text-align: center;
  }

  .status-card-wide .status-figure {
    width: 92px;
    height: 88px;
    margin: 12px 0 10px;
  }

  .status-card-wide .status-icon {
    width: 66px;
    height: 66px;
  }

  .status-card-wide .status-blob {
    left: 6px;
    top: 4px;
    width: 50px;
    height: 50px;
  }

  .status-text {
    align-items: center;
  }

  /* 세운 뒤에는 제목이 위, 숫자가 아래여야 한다 */
  .status-card-wide .status-figure {
    order: 2;
  }

  .status-card-wide .status-text {
    display: contents;
  }

  .status-card-wide .status-label {
    order: 1;
    font-size: 1.02rem;
  }

  .status-card-wide .status-value {
    order: 3;
    font-size: 2.3rem;
  }

  .status-card-wide .status-unit {
    font-size: 1.45rem;
  }
}

@media (max-width: 768px) {
  .status-wrapper {
    padding: 32px 20px;
  }

  .status-cards {
    gap: 14px;
  }

  .status-figure {
    width: 92px;
    height: 88px;
    margin: 12px 0 10px;
  }

  .status-icon {
    width: 66px;
    height: 66px;
  }

  .status-blob {
    width: 50px;
    height: 50px;
  }

  /* 좁은 화면에서는 넉 장이 같은 크기 타일이 되므로 학사모도 다시 같은 치수로 */
  .status-card-people .status-figure {
    width: 92px;
    height: 88px;
  }

  .status-card-people .status-icon {
    width: 66px;
    height: 66px;
  }

  .status-card-people .status-blob {
    left: 6px;
    top: 4px;
    width: 50px;
    height: 50px;
  }

  .status-label {
    font-size: 0.95rem;
  }

  .status-value,
  .status-card-tall .status-value {
    font-size: 1.75rem;
  }

  .status-unit,
  .status-card-tall .status-unit {
    font-size: 1.05rem;
  }

  .status-card-wide {
    padding: 16px 18px;
    gap: 12px;
  }
}

@media (max-width: 430px) {
  .status-cards {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* 재단 현황 탭 — 내용을 다시 짜는 동안 보여 줄 안내(지금은 쓰지 않는다) */
.assets-empty {
  padding: 80px 0;
  color: var(--text-muted);
  font-size: 0.95rem;
  text-align: center;
}

/* 재단 현황 탭 — 자산현황 카드를 아래 출연내역 카드와 같은 폭으로 맞춘다. */
.assets-wrapper {
  max-width: 1000px;
  margin: 0 auto;
}

.assets-wrapper + .donors-wrapper {
  margin-top: 35px;
}

.donors-header {
  text-align: center;
  margin-bottom: 40px;
}

.donors-subtitle {
  color: var(--primary-color);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  margin-bottom: 10px;
  display: block;
}

.donors-title {
  font-size: 2.2rem;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.donors-desc {
  color: var(--text-secondary);
  font-size: 1rem;
  font-weight: 300;
}

.donors-stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.donor-stat-card {
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 4px 14px rgba(6, 91, 137, 0.04);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.donor-stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(6, 91, 137, 0.1);
}

.stat-icon {
  font-size: 2rem;
  background: rgba(6, 91, 137, 0.08);
  width: 48px;
  height: 48px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-num {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--primary-color);
}

.stat-label {
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: 400;
}

.donors-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 40px;
}

.donor-card {
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast), border-color var(--transition-fast);
}

.donor-card:hover {
  transform: translateY(-4px);
  border-color: var(--primary-color);
  box-shadow: 0 10px 28px rgba(6, 91, 137, 0.12);
}

.donor-card-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

/* 카드 하단 홈페이지 바로가기 (기존 "출연 기간" 자리) */
.donor-footer-meta {
  display: flex;
  justify-content: flex-end;
  padding-top: 12px;
  border-top: 1px dashed rgba(6, 91, 137, 0.15);
}

.donor-site-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border: 1px solid var(--border-color-hover);
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 500;
  white-space: nowrap;
  color: var(--primary-color);
  background: rgba(255, 255, 255, 0.7);
  transition: background var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);
}

.donor-site-link:hover {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: var(--white);
}

.donor-avatar-box {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-color), #097ab7);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 10px rgba(6, 91, 137, 0.2);
  overflow: hidden;
}

/* 로고 이미지는 자체 배경과 형태가 있으므로 파란 사각형을 걷어낸다. */
.donor-avatar-box.has-logo {
  background: none;
  box-shadow: none;
}

.donor-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.donor-title-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.donor-name {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.donor-category-badge {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--primary-color);
  background: rgba(6, 91, 137, 0.08);
  padding: 2px 8px;
  border-radius: 12px;
  display: inline-block;
  width: fit-content;
}

.donor-desc {
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.65;
  font-weight: 300;
  margin-bottom: 16px;
  flex-grow: 1;
}

.donors-footer-banner {
  background: linear-gradient(135deg, rgba(6, 91, 137, 0.06), rgba(6, 91, 137, 0.02));
  border: 1px solid rgba(6, 91, 137, 0.15);
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.banner-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.banner-text {
  font-size: 0.93rem;
  color: var(--text-primary);
  line-height: 1.6;
  margin: 0;
}
</style>
