<script setup>
import { onMounted, watch } from 'vue'
import Playlist from '~/components/TrackPlaylist.vue'
import { usePlayer } from '~/composables/usePlayer'
import { useFavoritesStore } from '~/stores/favorites'

definePageMeta({ 
  title: 'Избранное',
middleware: 'auth',
})

const { playlist, setPlaylist } = usePlayer()
const favoritesStore = useFavoritesStore()

onMounted(() => {
  favoritesStore.loadFavorites()
})

watch(
  () => favoritesStore.favoriteTracks,
  (nextTracks) => {
    setPlaylist(nextTracks)
  },
  { immediate: true },
)
</script>

<template>
  <section class="main__centerblock centerblock">
    <h1 class="centerblock__h2">Избранные треки</h1>

    <p 
      v-if="favoritesStore.isLoading" 
      class="playlist__message"
    >
      Загрузка треков…
    </p>

    <p
      v-else-if="favoritesStore.errorMessage"
      class="playlist__message playlist__message_error"
    >
      {{ favoritesStore.errorMessage }}
    </p>

    <p 
      v-else-if="!playlist.length" 
      class="playlist__message"
    >
      Нет треков :(
    </p>

    <Playlist 
      v-else 
      id="tracks" 
      :tracks="playlist" 
    />
  </section>
</template>