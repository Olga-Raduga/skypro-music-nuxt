<script setup>
import { watch } from 'vue'
import FavoriteButton from './FavoriteButton.vue'
import { usePlayerStore } from '~/stores/player'
import { useAudioPlayer } from '~/composables/useAudioPlayer'

const player = usePlayerStore()

const {
  audioElement,
  progressPercent,
  togglePlay,
  setVolume,
  seekToTime,
  onPlay,
  onPause,
  onEnded,
  onLoadedMetadata,
  onTimeUpdate,
} = useAudioPlayer()




const props = defineProps({
  track: {
    type: Object,
    default: null,
  },
})

watch(
  () => props.track,
  (track) => {
    if (track && !player.currentTrack) {
      player.setCurrentTrack(track)
    }
  },
  { immediate: true },
)
</script>
<template>
  <footer class="bar">
    <div class="bar__content">
      <input
        class="bar__player-progress"
        type="range"
        min="0"
        step="any"
        :max="player.duration || 1"
        :value="player.currentTime"
        :disabled="!player.duration"
        :style="{ '--progress': `${progressPercent}%` }"
        aria-label="Позиция в треке"
        @input="seekToTime(Number($event.target.value))"
      >

    <div class="bar__player-block">

      <div class="bar__player player">
        <div class="player__controls">
        <button 
          type="button" 
          class="player__btn-prev" 
          aria-label="Предыдущий трек"
          :disabled="!player.canGoPrevious"
          @click="player.previousTrack"
        >
          <NuxtImg 
            src="/img/icon/prev.svg" 
            alt=""
            width="15"
            height="14"
            placeholder
          />
        </button>

        <button 
          type="button" 
          class="player__btn-play" 
          :aria-label="player.isPlaying ? 'Пауза' : 'Воспроизвести'"
          @click="togglePlay"
        >
          <NuxtImg
            v-if="!player.isPlaying" 
            src="/img/icon/play.svg" 
            alt=""
            width="22"
            height="20"
            placeholder
          />

          <span 
            v-else 
            class="player__pause-icon"     
            aria-hidden="true"
          >
            <span></span>
            <span></span>
          </span>
        </button>

        <button 
          type="button" 
          class="player__btn-next" 
          aria-label="Следующий трек"
          :disabled="!player.canGoNext"
          @click="player.nextTrack">

          <NuxtImg 
            src="/img/icon/next.svg" 
            alt=""
            width="15"
            height="14"
            placeholder
          />
        </button>

        <button 
          type="button" 
          class="player__btn-repeat"
          :class="{ player__control_active: player.isLoop }"
          :aria-pressed="player.isLoop" 
          aria-label="Повторить трек"
          @click="player.toggleLoop"
        >
          <NuxtImg 
            src="/img/icon/repeat.svg" 
            alt=""
            width="18"
            height="12"
            placeholder
          />
        </button>

        <button 
          type="button" 
          class="player__btn-shuffle"
          :class="{ player__control_active: player.isShuffle }"
          :aria-pressed="player.isShuffle" 
          aria-label="Перемешать"
          @click="player.toggleShuffle"
        >
          <NuxtImg 
            src="/img/icon/shuffle.svg" 
            alt=""
            width="19"
            height="12"
            placeholder
          />
        </button>
      </div>
      
    <div class="player__track-play track-play">
      <div class="track-play__contain">
        
         <div class="track-play__image">
                <NuxtImg 
                  src="/img/icon/note.svg" 
                  alt="music"
                  width="18"
                  height="17"
                  placeholder
                />
          </div>
        <div class="track-play__author">
          <span class="track-play__author-link">
            {{player.currentTrack?.name || props.track?.name || 'Выберите трек' }}
          </span>          
        </div>

        <div class="track-play__album">
          <span class="track-play__album-link">
            {{ player.currentTrack?.author || props.track?.author || '' }}
          </span>          
        </div>
      </div>

            <div class="track-play__like-dis">
              <FavoriteButton
                v-if="player.currentTrack || props.track"
                class="track-play__like"
                :track="player.currentTrack || props.track"
              />
            </div>
    </div>

    <div class="player__volume">
      <NuxtImg
        class="player__volume-icon"
        src="/img/icon/volume.svg"
        alt="Громкость"
        width="18"
        height="18"
        placeholder
      />
  <input
    class="player__volume-range"
    type="range"
    min="0"
    max="1"
    step="0.01"
    :value="player.volume"
    aria-label="Громкость"
    @input="setVolume(Number($event.target.value))"
  >
</div>


      </div>
    </div>

    </div>
    
    <audio
      ref="audioElement"
      :src="player.currentTrack?.track_file || undefined"
      preload="metadata"
      @loadedmetadata="onLoadedMetadata"
      @timeupdate="onTimeUpdate"
      @play="onPlay"
      @pause="onPause"
      @ended="onEnded"
    ></audio>
  </footer>
</template>
<style scoped>
.bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  top: auto;
  z-index: 100;
  width: 100%;
  background: rgba(28, 28, 28, 0.5);
}
.bar__content {
  display: flex;
  flex-direction: column;
}
.bar__player-progress {
  --progress: 0%;
  display: block;
  width: 100%;
  height: 5px;
  margin: 0;
  padding: 0;
  appearance: none;
  border: 0;
  background: linear-gradient(
    to right,
    #a66cff 0,
    #a66cff var(--progress),
    #2e2e2e var(--progress),
    #2e2e2e 100%
  );
  cursor: pointer;
}
.bar__player-progress::-webkit-slider-thumb {
  width: 9px;
  height: 9px;
  appearance: none;
  border: 0;
  border-radius: 50%;
  background: #fff;
}
.bar__player-progress::-moz-range-thumb {
  width: 9px;
  height: 9px;
  border: 0;
  border-radius: 50%;
  background: #fff;
}
.player__pause-icon {
  display: flex;
  gap: 4px;
  width: 22px;
  height: 20px;
  align-items: center;
  justify-content: center;
}
.player__pause-icon span {
  width: 4px;
  height: 15px;
  background: #d9d9d9;
}
.player__audio {
  display: none;
}

.bar__player-block {
  height: 73px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0 36px;
}

.bar__player {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
}

.bar__volume-block {
  width: auto;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  padding: 0 92px 0 0;
}
.player__controls {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 23px;
  padding: 0 27px 0 31px;
}
.player__controls button {
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;
}
.player__controls button:disabled {
  cursor: not-allowed;
  opacity: 0.35;
}

.player__control_active {
  border-radius: 50%;
  background: rgba(173, 97, 255, 0.16) !important;
}

.player__control_active img {
  filter: brightness(0) saturate(100%) invert(48%)
    sepia(93%) saturate(1998%) hue-rotate(243deg)
    brightness(101%) contrast(101%);
}


.player__btn-prev,
.player__btn-play,
.player__btn-next,
.player__btn-repeat,
.player__btn-shuffle {
  padding: 5px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}

.player__btn-prev {
  margin-right: 23px;
  background-color: transparent;
  border: none;
}

.player__btn-prev-svg {
  width: 15px;
  height: 14px;
}

.player__btn-play {
  margin-right: 23px;
  background-color: transparent;
  border: none;
}

.player__btn-play-svg {
  width: 22px;
  height: 20px;
  fill: #d9d9d9;
}

.player__btn-next {
  margin-right: 28px;
  fill: #a53939;
  background-color: transparent;
  border: none;
}

.player__btn-next-svg {
  width: 15px;
  height: 14px;
  fill: inherit;
  stroke: #d9d9d9;
}

.player__btn-repeat {
  margin-right: 24px;
  background-color: transparent;
  border: none;
}

.player__btn-repeat-svg {
  width: 18px;
  height: 12px;
  fill: transparent;
  stroke: #696969;
}

.player__btn-shuffle {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  background-color: transparent;
  border: none;
}

.player__btn-shuffle-svg {
  width: 19px;
  height: 12px;
  fill: transparent;
  stroke: #696969;
}

.player__track-play {
  display: flex;
  flex-direction: row;
  align-items: center;
}
.track-play__contain {
  width: auto;
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-areas: "image author" "image album";
  align-items: center;
  column-gap: 12px;
}

.track-play__image {
  width: 51px;
  height: 51px;
  background-color: #313131;
  display: flex;
  align-items: center;
  justify-content: center;
  grid-area: image;
}
.track-play__image img {
  width: 18px;
  height: 17px;
}

.track-play__svg {
  width: 18px;
  height: 17px;
  fill: transparent;
  stroke: #4e4e4e;
}

.track-play__author {
  grid-area: author;
  min-width: 49px;
}

.track-play__author-link {
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: #ffffff;
  white-space: nowrap;
}

.track-play__album {
  grid-area: album;
  min-width: 49px;
}

.track-play__album-link {
  font-style: normal;
  font-weight: 400;
  font-size: 13px;
  line-height: 24px;
  color: #ffffff;
}

.track-play__like-dis {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-left: 26%;
}

.track-play__like,
.track-play__dislike {
  padding: 5px;
}

.track-play__like-svg {
  width: 14px;
  height: 12px;
  fill: transparent;
  stroke: #696969;
}

.track-play__dislike {
  margin-left: 28.5px;
}

.track-play__dislike-svg {
  width: 14.34px;
  height: 13px;
  fill: transparent;
  stroke: #696969;
}
.track-play__like {
  padding: 5px;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
}
.volume__content {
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
  justify-content: end;
}

.volume__image {
  width: 13px;
  height: 18px;
  margin-right: 17px;
}

.volume__svg {
  width: 13px;
  height: 18px;
  fill: transparent;
}
.volume__progress {
  width: 109px;
}

.volume__progress-line {
  width: 109px;
}
.player__volume {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}
.player__volume-icon {
  width: 18px;
  height: 18px;
  object-fit: contain;
}
.player__volume-range {
  width: 85px;
  accent-color: #a66cff;
  cursor: pointer;
}
</style>