<script setup>
import { computed, watch } from 'vue'
import Playlist from '~/components/TrackPlaylist.vue'
import { usePlayer } from '~/composables/usePlayer'
import { useFavorites } from '~/composables/useFavorites'

definePageMeta({ 
  title: 'Избранное',
middleware: 'auth',
})

const { playlist, setPlaylist } = usePlayer()

const { data: response, pending, error } = await useFetch(
  'https://webdev-music-003b5b991590.herokuapp.com/catalog/track/all/',
)
const allTracks = computed(() =>
  Array.isArray(response.value?.data) ? response.value.data : [],
)

const { favoriteIds } = useFavorites()
const favoriteTracks = computed(() =>
  allTracks.value.filter((track) =>
    favoriteIds.value.includes(String(track._id)),
  ),
)

watch(
  favoriteTracks,
  (nextTracks) => {
    setPlaylist(nextTracks)
  },
  { immediate: true },
)
</script>

<template>
  <section class="main__centerblock centerblock">
    <h1 class="centerblock__h2">Избранные треки</h1>
    <p v-if="pending" class="playlist__message">Загрузка треков…</p>
    <p v-else-if="error" class="playlist__message playlist__message_error">
      Не удалось загрузить треки. Проверьте соединение и обновите страницу.
    </p>
    <Playlist 
      v-else 
      id="tracks" 
      :tracks="playlist" 
    />
  </section>
</template>