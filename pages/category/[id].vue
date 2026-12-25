<script setup>
import { computed, watch } from 'vue'
import FilterControls from '~/components/FilterControls.vue'
import Playlist from '~/components/TrackPlaylist.vue'
import { useFiltersStore } from '~/stores/filters'
import { usePlayer } from '~/composables/usePlayer'

const route = useRoute()
const { playlist, setPlaylist } = usePlayer()
const filters = useFiltersStore()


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

const allTracks = computed(() => 
    Array.isArray(tracksResponse.value?.data)
    ? tracksResponse.value.data
    : [],
)

const selectionTracks = computed(() =>{
  const selectionTrackIds = new Set(
    Array.isArray(selection.value?.items)
      ? selection.value.items.map(String)
      : [],
  )

  return allTracks.value.filter((track) =>
    selectionTrackIds.has(String(track._id)),
  )
})

function uniqueValues(values) {
  return [...new Set(values.filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'ru'))
}

const authors = computed(() =>
  uniqueValues(selectionTracks.value.map((track) => track.author)),
)

const years = computed(() =>
  [...new Set(
    selectionTracks.value
      .map((track) => String(track.release_date ?? '').slice(0, 4))
      .filter(Boolean),
  )].sort((a, b) => Number(b) - Number(a)),
)

const genres = computed(() =>
  uniqueValues(
    selectionTracks.value.flatMap((track) =>
      Array.isArray(track.genre) ? track.genre : [],
    ),
  ),
)
const isPending = computed(() => pending.value || tracksPending.value)
const hasError = computed(() => error.value || tracksError.value)

useHead({
  title: selectionName,
})

const visibleTracks = computed(() => filters.apply(selectionTracks.value))

watch(
  visibleTracks,
  (nextTracks) => {
    setPlaylist(nextTracks)
  },
  { immediate: true },
)
</script>

<template>
  <section class="main__centerblock centerblock">
    <FilterControls
    :search="filters.search"
    :author="filters.author"
    :year="filters.year"
    :genre="filters.genre"
    :authors="authors"
    :years="years"
    :genres="genres"
    @update:search="filters.setFilter('search', $event)"
    @update:author="filters.setFilter('author', $event)"
    @update:year="filters.setFilter('year', $event)"
    @update:genre="filters.setFilter('genre', $event)"
  >
    <template #title>
    <h1 class="centerblock__h2">
      {{ selectionName }}
    </h1>
    </template>
  </FilterControls>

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