<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '~/stores/favorites'

const props = defineProps({
  track: {
    type: Object,
    required: true,
  },
})

const favoritesStore = useFavoritesStore()

const trackId = computed(() => props.track?._id ?? null)

const isLiked = computed(() => {
  return trackId.value !== null && favoritesStore.isFavorite(trackId.value)
})

function handleClick(event) {
  event.stopPropagation()
  favoritesStore.toggleFavorite(props.track)
}
</script>

<template>
    <button
    type="button"
    class="favorite-button"
    :class="{ 'favorite-button_active': isLiked }"
    :disabled="trackId === null"
    :aria-pressed="isLiked"
    :aria-label="
      isLiked ? 'Убрать из Моих треков' : 'Добавить в Мои треки'
    "
    @click.stop="handleClick"
  >
    <NuxtImg
      v-if="!isLiked"
      src="/img/icon/like.svg"
      alt=""
      width="14"
      height="14"
      placeholder
    />
    <svg
      v-else
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        fill="currentColor"
      />
    </svg>
  </button>
</template>

<style scoped>
.favorite-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border: 0;
  background: transparent;
  color: #a66cff;
  cursor: pointer;
}
.favorite-button img,
.favorite-button svg {
  display: block;
  width: 14px;
  height: 14px;
}
.favorite-button:disabled {
  cursor: default;
  opacity: 0.5;
}
</style>