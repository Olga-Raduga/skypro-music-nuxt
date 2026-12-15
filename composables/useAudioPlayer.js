import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue'
import { usePlayerStore } from '~/stores/player'
export const useAudioPlayer = () => {
  const player = usePlayerStore()
  const audioElement = ref(null)
  let animationFrame = 0
  const progressPercent = computed(() => {
    if (!player.duration) return 0
    return Math.min(
      100,
      Math.max(0, (player.currentTime / player.duration) * 100),
    )
  })
  function stopProgressUpdates() {
    if (!animationFrame) return
    cancelAnimationFrame(animationFrame)
    animationFrame = 0
  }
  function updateProgress() {
    const audio = audioElement.value
    if (!audio) return
    player.setCurrentTime(audio.currentTime)
    if (!audio.paused && !audio.ended) {
      animationFrame = requestAnimationFrame(updateProgress)
    }
  }
  function onPlay() {
    player.setIsPlaying(true)
    stopProgressUpdates()
    animationFrame = requestAnimationFrame(updateProgress)
  }
  function onPause() {
    stopProgressUpdates()
    const audio = audioElement.value
    if (audio) {
      player.setCurrentTime(audio.currentTime)
    }
    player.setIsPlaying(false)
  }
  function onEnded() {
    stopProgressUpdates()
    const audio = audioElement.value
    if (audio) {
      audio.currentTime = 0
    }

    player.setCurrentTime(0)

    if (player.isLoop) {
      player.replayCurrent()
      return
    }

    player.setIsPlaying(false)
  }
  
  function onLoadedMetadata() {
    const audio = audioElement.value
    if (audio && Number.isFinite(audio.duration)) {
      player.setDuration(audio.duration)
    }
  }
  function onTimeUpdate() {
    const audio = audioElement.value
    if (audio) {
      player.setCurrentTime(audio.currentTime)
    }
  }
  async function playAudio() {
    const audio = audioElement.value
    if (!audio || !player.currentTrack?.track_file) {
      return
    } 
    try {
      await audio.play()
    } catch (error) {
      if (error?.name === 'AbortError') {
        return
    }

      player.setIsPlaying(false)
      console.error('Не удалось воспроизвести трек', error)
    }
  }
  function togglePlay() {
    const audio = audioElement.value
    if (!audio || !player.currentTrack?.track_file) return
    if (audio.paused) {
      void playAudio()
    } else {
      audio.pause()
    }
  }
  function setVolume(value) {
    const nextVolume = Math.min(1, Math.max(0, Number(value)))
    if (!Number.isFinite(nextVolume)) return
    player.setVolume(nextVolume)
    if (audioElement.value) {
      audioElement.value.volume = nextVolume
    }
  }
  function seekToTime(value) {
    const audio = audioElement.value
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) {
      return
    }
    const time = Math.min(
      audio.duration,
      Math.max(0, Number(value)),
    )
    audio.currentTime = time
    player.setCurrentTime(time)
  }
  watch(
    [
      () => player.currentTrack?.track_file,
      () => player.playRequest,
    ],
    ([trackFile, playRequest], [previousTrackFile, previousPlayRequest]) => {
      const audio = audioElement.value
      if (!audio) return

      const trackChanged = trackFile !== previousTrackFile
      const playRequested = playRequest !== previousPlayRequest

    if (trackChanged) {
      stopProgressUpdates()
      audio.pause()
      audio.currentTime = 0
      player.setIsPlaying(false)
      player.setCurrentTime(0)
      player.setDuration(0)

      if (trackFile) {
        audio.load()
      }
    }

    if (trackFile && playRequested) {
      void playAudio()
    }
  },

    { flush: 'post' },
  )
  onMounted(() => {
    const audio = audioElement.value
    if (!audio) return
    audio.volume = player.volume
    if (player.currentTrack?.track_file) {
      audio.load()
    }
  })
  onBeforeUnmount(() => {
    stopProgressUpdates()
    audioElement.value?.pause()
  })
  return {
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
  }
}