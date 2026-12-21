<script setup>
import { computed, watch } from 'vue'
import Playlist from '~/components/TrackPlaylist.vue'
import { usePlayer } from '~/composables/usePlayer'

const route = useRoute()
const { playlist, setPlaylist } = usePlayer()

const { data: response, pending, error } = await useFetch(
  () => `https://webdev-music-003b5b991590.herokuapp.com/catalog/selection/${route.params.id}/`,
)

const {
  data: tracksResponse,
  pending: tracksPending,
  error: tracksError,
} = await useFetch(
  'https://webdev-music-003b5b991590.herokuapp.com/catalog/track/all/',
)

const selection = computed(() => {
  const data = response.value?.data

  return data && typeof data === 'object' ? data : null
})

const selectionName = computed(() => {
  const name = selection.value?.name

  return typeof name === 'string' && name.trim()
    ? name.trim()
    : 'Подборка'
})

const allTracks = computed(() => {
  return Array.isArray(tracksResponse.value?.data)
    ? tracksResponse.value.data
    : []
})

const tracks = computed(() =>{
  const selectionTrackIds = new Set(
    Array.isArray(selection.value?.items)
      ? selection.value.items.map(String)
      : [],
  )

  return allTracks.value.filter((track) =>
    selectionTrackIds.has(String(track._id)),
  )
})

const isPending = computed(() => pending.value || tracksPending.value)
const hasError = computed(() => error.value || tracksError.value)

useHead({
  title: selectionName,
})

watch(
  tracks,
  (nextTracks) => {
    setPlaylist(nextTracks)
  },
  { immediate: true },
)
</script>

<template>
  <section class="main__centerblock centerblock">
    <h1 class="centerblock__h2">
      {{ selectionName }}
    </h1>

    <p 
      v-if="isPending" 
      class="playlist__message"
    >
      Загрузка подборки…
    </p>

    <p 
      v-else-if="hasError" 
      class="playlist__message playlist__message_error"
    >
      Не удалось загрузить подборку. Проверьте соединение и обновите страницу.
    </p>

    <Playlist 
      v-else 
      id="tracks" 
      :tracks="playlist" 
    />
  </section>
</template>