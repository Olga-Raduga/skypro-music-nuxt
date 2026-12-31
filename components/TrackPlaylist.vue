<script setup>
import TrackItem from './TrackItem.vue'
defineProps({
  tracks: {
    type: Array,
    default: () => [],
  },
})
</script>
<template>
  <section class="centerblock__content playlist-content">
    <div class="playlist-scroll">
      <div class="content__title playlist-title">
        <div class="playlist-title__col col01">Трек</div>
        <div class="playlist-title__col col02">Исполнитель</div>
        <div class="playlist-title__col col03">Альбом</div>
        <div
          class="playlist-title__col col04"
          aria-label="Добавить в Мои треки"
        ></div>
        <div class="playlist-title__col col05">
          <NuxtImg
            class="playlist-title__duration"
            src="/img/icon/duration.svg"
            alt="Длительность"
            width="16"
            height="16"
            placeholder
          />
        </div>       
      </div>
    </div>
    
    <div class="content__playlist playlist">
      <TrackItem
        v-for="track in tracks"
        :key="track._id || track.author + '-' + track.name"
        :track="track"
      />
      <p v-if="tracks.length === 0" class="playlist__empty">
        Треки не найдены
      </p>
    </div>
  </section>
</template>

<style scoped>
.playlist-content {
  --tracks-grid:
    minmax(160px, 2fr)
    minmax(120px, 1.4fr)
    minmax(110px, 1.3fr)
    32px
    58px;
  min-width: 0;
}
.playlist-content .playlist-scroll {
  width: 100%;
  overflow-x: auto;
}
.playlist-content .playlist-title,
.playlist-content :deep(.playlist__track) {
  display: grid;
  grid-template-columns: var(--tracks-grid);
  align-items: center;
  gap: 12px;
  min-width: 600px;
}
.playlist-title__col {
  min-width: 0;
  color: var(--border-color);
  font-size: 14px;
  letter-spacing: 2px;
  line-height: 24px;
}
.playlist-title__duration {
  display: block;
  width: 16px;
  height: 16px;
  object-fit: contain;
}
.playlist-content :deep(.track__like) {
  justify-self: center;
}
.playlist-content :deep(.track__time) {
  justify-self: end;
}
@media (max-width: 700px) {
  .playlist-content {
    --tracks-grid:
      minmax(150px, 1.8fr)
      minmax(110px, 1.2fr)
      minmax(100px, 1.2fr)
      30px
      52px;
  }
}
</style>