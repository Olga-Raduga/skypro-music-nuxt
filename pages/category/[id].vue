<script setup>
import { computed, watchEffect } from 'vue'
import Playlist from '~/components/TrackPlaylist.vue'
import { usePlayer } from '~/composables/usePlayer'

const route = useRoute()
const player = usePlayer()

definePageMeta({ title: 'Подборка' })

const { data: response, pending, error } = await useFetch(
  () => `https://webdev-music-003b5b991590.herokuapp.com/catalog/selection/${route.params.id}/`,
)

const tracks = computed(() =>
  Array.isArray(response.value?.data) ? response.value.data : [],
)

watchEffect(() => {
  player.setTrack(tracks.value[0] ?? null)
})
</script>

<template>
  <section class="main__centerblock centerblock">
    <h1 class="centerblock__h2">Подборка {{ route.params.id }}</h1>
    <p v-if="pending" class="playlist__message">Загрузка подборки…</p>
    <p v-else-if="error" class="playlist__message playlist__message_error">
      Не удалось загрузить подборку. Проверьте соединение и обновите страницу.
    </p>
    <Playlist v-else id="tracks" :tracks="tracks" />
  </section>
</template>