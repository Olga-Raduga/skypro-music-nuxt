<script setup>
import { computed, ref } from 'vue'
import Navbar from '~/components/TheNavbar.vue'
import FilterControls from '~/components/FilterControls.vue'
import Playlist from '~/components/TrackPlaylist.vue'
import PlayerBar from '~/components/PlayerBar.vue'

const search = ref('')
const selectedAuthor = ref('')
const selectedYear = ref('')
const selectedGenre = ref('')

const { data: response, pending, error } = await useFetch(
  'https://webdev-music-003b5b991590.herokuapp.com/catalog/track/all/',
)
const tracks = computed(() => {
  return Array.isArray(response.value?.data) ? response.value.data : []
})

function uniqueValues(values) {
  return [...new Set(values.filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'ru'))
}

const authors = computed(() =>
  uniqueValues(tracks.value.map((track) => track.author)),
)
const years = computed(() =>
  [...new Set(
    tracks.value
      .map((track) => String(track.release_date ?? '').slice(0, 4))
      .filter(Boolean),
  )].sort((a, b) => Number(b) - Number(a)),
)
const genres = computed(() =>
  uniqueValues(
    tracks.value.flatMap((track) =>
      Array.isArray(track.genre) ? track.genre : [],
    ),
  ),
)

const visibleTracks = computed(() => {
  const query = search.value.trim().toLocaleLowerCase('ru-RU')

  return tracks.value.filter((track) => {
    const searchableText =
    `${track.name ?? ''} ${track.author ?? ''}`
      .toLocaleLowerCase('ru-RU')

      const year = String(track.release_date ?? '').slice(0, 4)
    const trackGenres = Array.isArray(track.genre) ? track.genre : []
    return (
      searchableText.includes(query) &&
      (!selectedAuthor.value || track.author === selectedAuthor.value) &&
      (!selectedYear.value || year === selectedYear.value) &&
      (!selectedGenre.value || trackGenres.includes(selectedGenre.value))
      )
  })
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
        <FilterControls 
        v-model:search="search"
        v-model:author="selectedAuthor"
        v-model:year="selectedYear"
        v-model:genre="selectedGenre"
        :authors="authors"
        :years="years"
        :genres="genres"
        >
        <template #title>
          <h1 class="centerblock__h2">Треки</h1>
        </template>
        </FilterControls>

        <p v-if="pending" class="playlist__message">
          Загрузка треков…
        </p>
        <p v-else-if="error" class="playlist__message playlist__message_error">
          Не удалось загрузить треки. Проверьте соединение и обновите страницу.
        </p>
        
        <Playlist
          v-else
          id="tracks"
          :tracks="visibleTracks"
        />
      </section>
      <aside id="playlists" class="main__sidebar sidebar">
        <div class="sidebar__personal">
          <button type="button" class="sidebar__icon" aria-label="Выйти">
            <img src="/img/icon/logout.png" alt="Выйти" />
          </button>
        </div>
        <div class="sidebar__list">
          <div
            v-for="image in playlistImages"
            :key="image"
            class="sidebar__item"
          >
            <img class="sidebar__img" :src="image" alt="Обложка плейлиста">
          </div>
        </div>
      </aside>
    </main>
    <PlayerBar :track="tracks[0] ?? null" />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  color: #fff;
  background: #181818;
  font-family: 'Montserrat', sans-serif;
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
  padding: 20px 40px 20px 111px;
}
.centerblock__h2 {
  margin: 0 0 45px;
  align-self: flex-start;
  font-size: 64px;
  font-weight: 400;
  line-height: 72px;
  letter-spacing: -0.8px;
}
.main__sidebar {
  max-width: 418px;
  padding: 20px 90px 20px 78px;
}
.sidebar__personal {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -ms-flex-direction: row;
  flex-direction: row;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  padding: 12px 0 15px 0;
}

.sidebar__personal-name {
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: #ffffff;
  margin-right: 16px;
}

.sidebar__icon {
  width: 43px;
  height: 43px;
  background-color: #313131;
  border-radius: 50%;
  cursor: pointer;
  border: none;
  background-color: transparent;
}

.sidebar__block {
  height: 100%;
  padding: 240px 0 0 0;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: start;
  -ms-flex-pack: start;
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
  background-color: #383838;
}

.container {
  max-width: 1920px;
  height: 100vh;
  margin: 0 auto;
  position: relative;
  background-color: #181818;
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
}
</style>