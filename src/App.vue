<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import Navbar from './components/Navbar.vue';
import HeroSection from './components/HeroSection.vue';
import AboutSection from './components/AboutSection.vue';
import AboutSubpage from './components/AboutSubpage.vue';
import ScholarshipSubpage from './components/ScholarshipSubpage.vue';
import CommunitySubpage from './components/CommunitySubpage.vue';
import ResourcesSubpage from './components/ResourcesSubpage.vue';
import ScholarshipPrograms from './components/ScholarshipPrograms.vue';
import NoticeSection from './components/NoticeSection.vue';
import Footer from './components/Footer.vue';
import AuthModal from './components/AuthModal.vue';
import MyPageModal from './components/MyPageModal.vue';
import HomePopup from './components/HomePopup.vue';
import { isAuthEnabled } from './composables/useAuth';

export type ViewType = 'home' | 'about-sub' | 'scholarship-sub' | 'community-sub' | 'resources-sub';

// 옛 주소를 지금 주소로 바꿔준다.
// #notice-sub/notice → #resources-sub/notice, #notice-sub/detail/3 → #resources-sub/notice/3
// 신라장학생 준수사항이 재단사업에서 재단 알림마당으로 옮겨가기 전 주소: #scholarship-sub/rules → #resources-sub/rules
// 자산현황과 출연내역을 [재단 현황] 한 탭으로 합치기 전 주소: #about-sub/donors → #about-sub/assets
const normalizeLegacyHash = () => {
  const hash = window.location.hash;
  const base = `${window.location.pathname}${window.location.search}`;

  if (hash.startsWith('#scholarship-sub/rules')) {
    window.location.replace(`${base}#resources-sub/rules`);
    return;
  }

  if (hash.startsWith('#about-sub/donors')) {
    window.location.replace(`${base}#about-sub/assets`);
    return;
  }

  if (!hash.startsWith('#notice-sub')) return;
  const detailId = hash.split('/')[2];
  window.location.replace(
    `${base}#resources-sub/notice${detailId ? `/${detailId}` : ''}`
  );
};

const getViewFromHash = (): ViewType => {
  const hash = window.location.hash;
  if (hash.startsWith('#about-sub')) return 'about-sub';
  if (hash.startsWith('#scholarship-sub')) return 'scholarship-sub';
  if (hash.startsWith('#community-sub')) return 'community-sub';
  if (hash.startsWith('#resources-sub') || hash.startsWith('#notice-sub')) return 'resources-sub';
  return 'home';
};

const currentView = ref<ViewType>(getViewFromHash());

const updateViewFromHash = () => {
  currentView.value = getViewFromHash();
};

const navigateTo = (view: ViewType, subTab?: string) => {
  currentView.value = view;
  if (view === 'about-sub') {
    window.location.hash = subTab ? `#about-sub/${subTab}` : '#about-sub/greetings';
  } else if (view === 'scholarship-sub') {
    window.location.hash = subTab ? `#scholarship-sub/${subTab}` : '#scholarship-sub/performance';
  } else if (view === 'community-sub') {
    window.location.hash = subTab ? `#community-sub/${subTab}` : '#community-sub/board';
  } else if (view === 'resources-sub') {
    window.location.hash = subTab ? `#resources-sub/${subTab}` : '#resources-sub/notice';
  } else {
    window.history.pushState("", document.title, window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

onMounted(() => {
  normalizeLegacyHash();
  updateViewFromHash();
  window.addEventListener('hashchange', updateViewFromHash);
});

onUnmounted(() => {
  window.removeEventListener('hashchange', updateViewFromHash);
});
</script>

<template>
  <div class="app-wrapper">
    <Navbar :current-view="currentView" @navigate="navigateTo" />
    <main>
      <template v-if="currentView === 'home'">
        <HomePopup @navigate="navigateTo" />
        <HeroSection @navigate="navigateTo" />
        <AboutSection @read-more="navigateTo('about-sub')" @navigate="navigateTo" />
        <ScholarshipPrograms @navigate="navigateTo" />
        <NoticeSection @navigate="navigateTo" />
      </template>
      <template v-else-if="currentView === 'about-sub'">
        <AboutSubpage @back="navigateTo('home')" />
      </template>
      <template v-else-if="currentView === 'scholarship-sub'">
        <ScholarshipSubpage @back="navigateTo('home')" />
      </template>
      <template v-else-if="currentView === 'community-sub'">
        <CommunitySubpage @back="navigateTo('home')" />
      </template>
      <template v-else-if="currentView === 'resources-sub'">
        <ResourcesSubpage @back="navigateTo('home')" />
      </template>
    </main>
    <Footer @navigate="navigateTo" />

    <!-- Auth & MyPage Modals -->
    <AuthModal v-if="isAuthEnabled" />
    <MyPageModal v-if="isAuthEnabled" />
  </div>
</template>

<style>
.app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex-grow: 1;
}
</style>
