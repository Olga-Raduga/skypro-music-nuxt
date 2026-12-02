<script setup>
import { computed } from 'vue'
import Navbar from '~/components/TheNavbar.vue'
import Playlist from '~/components/TrackPlaylist.vue'
import PlayerBar from '~/components/PlayerBar.vue'
const { data: response, pending, error } = await useFetch(
  'https://webdev-music-003b5b991590.herokuapp.com/catalog/track/all/',
)
const allTracks = computed(() => {
  return Array.isArray(response.value?.data) ? response.value.data : []
})
const { favoriteIds } = useFavorites()
const favoriteTracks = computed(() => {
  return allTracks.value.filter((track) =>
    favoriteIds.value.includes(String(track._id)),
  )
})
const playlistImages = [
  '/img/playlist01.png',
  '/img/playlist02.png',
  '/img/playlist03.png',
]
</script>
<template>
  <div id="top" class="app-shell">
    <main class="main">
      <Navbar />
      <section class="main__centerblock centerblock">
        <h1 class="centerblock__h2">Мои треки</h1>
        <p v-if="pending" class="playlist__message">
          Загрузка треков…
        </p>
        <p
          v-else-if="error"
          class="playlist__message playlist__message_error"
        >
          Не удалось загрузить треки. Проверьте соединение и обновите страницу.
        </p>
        <Playlist
          v-else
          id="tracks"
          :tracks="favoriteTracks"
        />
      </section>
      <aside id="playlists" class="main__sidebar sidebar">
        <div class="sidebar__personal">
          <button
            type="button"
            class="sidebar__icon"
            aria-label="Выйти"
          >
            <img src="/img/icon/logout.png" alt="">
          </button>
        </div>
        <div class="sidebar__list">
          <div
            v-for="image in playlistImages"
            :key="image"
            class="sidebar__item"
          >
            <img
              class="sidebar__img"
              :src="image"
              alt="Обложка плейлиста"
            >
          </div>
        </div>
      </aside>
    </main>
    <PlayerBar :track="favoriteTracks[0] ?? null" />
  </div>
</template>