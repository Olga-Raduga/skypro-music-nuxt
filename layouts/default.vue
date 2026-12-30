<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { useFavoritesStore } from '~/stores/favorites'
import TheNavbar from '~/components/TheNavbar.vue'
import PlayerBar from '~/components/PlayerBar.vue'
import { usePlayer } from '~/composables/usePlayer'

const route = useRoute()
const { currentTrack } = usePlayer()
const { theme } = useTheme()

const auth = useAuthStore()
const favoritesStore = useFavoritesStore()

onMounted(() => {
  favoritesStore.loadFavorites()
})

async function handleLogout() {
  auth.logout()
  favoritesStore.clearFavorites()
  await navigateTo('/login')
}

useHead({
  title: computed(() =>
    route.meta.title
      ? `${route.meta.title} — Skypro.Music`
      : 'Skypro.Music',
  ),
  meta: [
    {
      name: 'description',
      content: 'Музыкальный сервис Skypro.Music — слушай любимые треки онлайн',
    },
  ],
})
</script>

<template>
  <div id="top" class="app-shell">
    <main class="main">
      <TheNavbar />
      <slot />
      <aside class="main__sidebar sidebar">
        <div class="sidebar__personal">
          <ClientOnly>
            <span
              v-if="auth.user?.username"
              class="sidebar__personal-name"
            >
              {{ (auth.user?.username || auth.user?.email || 'Пользователь').replace(/^user_/, '') }}
            </span>
          </ClientOnly>
          
          <button 
            type="button" 
            class="sidebar__icon" 
            aria-label="Выйти"
            @click="handleLogout"
          >
            <NuxtImg 
              :src="theme === 'light' ? '/img/icon/logout-light.svg' : '/img/icon/logout.svg'" 
              alt="Выйти"
              width="40"
              height="40"
              placeholder
            />
          </button>
        </div>
        <div 
          v-if="route.path === '/' || route.path === '/favorites' || route.path.startsWith('/category/')"
          class="sidebar__list"
        >          
            <NuxtLink
              v-for="item in [
                { id: 2, img: '/img/playlist01.png', alt: 'Плейлист дня' },
                { id: 3, img: '/img/playlist02.png', alt: '100 танцевальных хитов' },
                { id: 4, img: '/img/playlist03.png', alt: 'Инди-заряд' },
              ]"
              :key="item.id"
              :to="`/category/${item.id}`"
              class="sidebar__item"
            >
            <NuxtImg 
              class="sidebar__img" 
              :src="item.img"
              :alt="item.alt"
              width="250"
              height="150"
              placeholder
            />
          </NuxtLink>
        </div>
      </aside>
    </main>
    <ClientOnly>
      <PlayerBar :track="currentTrack" />

      <template #fallback>
        <div
          class="player-fallback"
          aria-hidden="true"
        ></div>
      </template>
    </ClientOnly>
    <div
      v-if="favoritesStore.errorMessage"
      class="toast-error"
    >
      {{ favoritesStore.errorMessage }}
    </div>
  </div>
</template>

<style scoped>
:global(:root) {
  --bg-main: #181818;
  --bg-sidebar: #1c1c1c;
  --bg-wrapper: #383838;
  --bg-bar: rgba(28, 28, 28, 0.95);
  --bg-track-icon: #313131;
  --text-main: #ffffff;
  --text-muted: #696969;
  --border-color: #4e4e4e;
  --progress-bg: #2e2e2e;
}
:global(.theme-light) {
  --bg-main: #ffffff;
  --bg-sidebar: #f6f5f3;
  --bg-wrapper: #f6f5f3;
  --bg-bar: rgba(255, 255, 255, 0.95);
  --bg-track-icon: #f6f4f4;
  --text-main: #000000;
  --text-muted: #b1b1b1;
  --border-color: #d9d9d9;
  --progress-bg: #d9d9d9;
}
.app-shell {
  min-height: 100vh;
  color: var(--text-main);
  background: var(--bg-main);
  font-family: 'Montserrat', sans-serif;
  transition: background-color 0.25s ease, color 0.25s ease;
}
.main {
  display: grid;
  grid-template-columns: 244px minmax(0, 1fr) 280px;
  max-width: 1920px;
  min-height: 100vh;
  margin: 0 auto;
  padding-bottom: 78px;
}
.main__centerblock {
   min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  padding: 20px 40px 20px 32px;
}
.centerblock__h2 {
  margin: 0 0 45px;
  align-self: flex-start;
  font-size: 64px;
  font-weight: 400;
  line-height: 72px;
  letter-spacing: -0.8px;
  color: var(--text-main); 
}
.main__sidebar {
  max-width: 418px;
  padding: 20px 90px 20px 78px;
}
.sidebar__personal {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding: 12px 0 15px 0;
}
.sidebar__personal-name {
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: var(--text-main);
  margin-right: 16px;
}
.sidebar__icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  border: none;
  background-color: transparent;
}
.sidebar__block {
  height: 100%;
  padding: 240px 0 0 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}
.sidebar__list {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 240px;
}
.sidebar__item {
  width: 250px;
  height: 150px;
}
.sidebar__item:not(:last-child) {
  margin-bottom: 30px;
}
.sidebar__link {
  width: 100%;
  height: 100%;
}
.sidebar__img {
  width: 100%;
  height: auto;
}
.wrapper {
  width: 100%;
  min-height: 100%;
  overflow: hidden;
  background-color: var(--bg-wrapper);
}
.container {
  max-width: 1920px;
  height: 100vh;
  margin: 0 auto;
  position: relative;
  background-color: var(--bg-main);
}
.player-fallback {
  height: 78px;
}
.toast-error {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  padding: 12px 20px;
  border-radius: 8px;
  background-color: #d93025;
  color: #ffffff;
  font-size: 14px;
}
@media (max-width: 1100px) {
  .main {
    grid-template-columns: 200px minmax(0, 1fr);
  }
  .main__sidebar {
    display: none;
  }
  .main__centerblock {
    padding: 20px 28px;
  }
}
@media (max-width: 720px) {
  .main {
    grid-template-columns: minmax(0, 1fr);
  }
  .main__centerblock {
    padding: 16px;
  }
}
@font-face {
  font-family: 'Montserrat';
  src: url('/fonts/Montserrat-VariableFont_wght.ttf') format('truetype');
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
}
:global(body) {
  margin: 0;
  background-color: var(--bg-main);
  color: var(--text-main);
}
</style>