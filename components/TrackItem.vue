<script setup>
import { computed } from 'vue'
import FavoriteButton from './FavoriteButton.vue'
import { usePlayerStore } from '~/stores/player'

const player = usePlayerStore()
function selectTrack() {
  player.setCurrentTrack(props.track, { autoplay: true })
}

const props = defineProps({
track: {
type: Object,
required: true,
},
})

const formattedDuration = computed(() => {
  const seconds = Number(props.track.duration_in_seconds)

  if (!Number.isFinite(seconds)) return ''

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = String(seconds % 60).padStart(2, '0')

  return `${minutes}:${remainingSeconds}`
})
</script>

<template>
  <article class="playlist__item">
    <div class="playlist__track track">
      <div class="track__title">
        <button
          type="button"
          class="track__title track__title-button"
          @click="selectTrack"
        >
          <NuxtImg
            class="track__title-image"
            src="/img/icon/note.svg"
            alt=""
            width="30"
            height="30"
            placeholder
          />
          <span class="track__title-link">
            {{ props.track.name }}
          </span>
        </button>
      </div>
      <div class="track__author">
        <span class="track__author-link">
          {{ props.track.author }}
        </span>
      </div>
      <div class="track__album">
        {{ props.track.album || '—' }}
      </div>
      <FavoriteButton
        class="track__like"
        :track="props.track"
      />

      <div class="track__time">
        <span class="track__time-text">
          {{ formattedDuration }}
        </span>
      </div>
    </div>
  </article>
</template>
<style scoped>
.playlist__item {
  width: 100%;
  min-width: 0;
  margin-bottom: 12px;
}

.playlist__track {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1.45fr) minmax(0, 1fr) minmax(100px, 0.85fr);
  gap: 12px;
  align-items: center;
  width: 100%;
  min-width: 620px;
}
.track__title {
  display: flex;
  align-items: center;
  width: auto;
  min-width: 0;
}

.track__title-image {
  flex: 0 0 30px;
  width: 30px;
  height: 30px;
  margin-right: 12px;
  background: var(--bg-track-icon);
  object-fit: contain;
  padding: 16px;
}

.track__title-svg {
  width: 18px;
  height: 17px;
  fill: transparent;
  stroke: var(--border-color);
}

.track__title-link {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--text-main);
}

.track__title-span {
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: var(--border-color);
}

.track__author {
   display: block;
  width: auto;
  min-width: 0;
  overflow: hidden;
}

.track__author-link {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.track__album {
  width: 245px;
}

.track__album-link {
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: var(--text-muted);
}

.track__time-svg {
  width: 14px;
  height: 12px;
  margin-right: 17px;
  fill: transparent;
  stroke: var(--text-muted);
}
.track__date {
  min-width: 0;
  color: var(--text-muted);
  white-space: nowrap;
}
.track__time {
  min-width: auto;
  display: flex;
  text-align: right;
  white-space: nowrap;
}
.track__time-text {
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  text-align: right;
  color: var(--text-muted);
}
.track__title-button {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
</style>
