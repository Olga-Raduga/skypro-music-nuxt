import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

function getTrackKey(track) {
  return String(track?._id ?? track?.track_file ?? '')
}

function areSameTracks(firstTracks, secondTracks) {
  if (firstTracks.length !== secondTracks.length) {
    return false
  }

  return firstTracks.every(
    (track, index) =>
      getTrackKey(track) === getTrackKey(secondTracks[index]),
  )
}

function shuffleTracks(tracks) {
  const shuffledTracks = [...tracks]

  for (let index = shuffledTracks.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))

    ;[shuffledTracks[index], shuffledTracks[randomIndex]] = [
      shuffledTracks[randomIndex],
      shuffledTracks[index],
    ]
  }

  return shuffledTracks
}

export const usePlayerStore = defineStore('player', () => {

  const currentTrack = ref(null)
  const playlist = ref([])
  const sourcePlaylist = ref([])
  const currentIndex = ref(-1)

  const isPlaying = ref(false)
  const currentTime = ref(0)
  const duration = ref(0)
  const volume = ref(0.5)
  const playRequest = ref(0)

  const isShuffle = ref(false)
  const isLoop = ref(false)

  const canGoPrevious = computed(() => currentIndex.value > 0)

  const canGoNext = computed(
    () =>
      currentIndex.value >= 0 &&
      currentIndex.value < playlist.value.length - 1,
  )
  
  function setCurrentTrack(track, options = {}) {
    const nextTrack = track ?? null
    const previousKey = getTrackKey(currentTrack.value)
    const nextKey = getTrackKey(nextTrack)
    const sameTrack =
      previousKey !== '' && previousKey === nextKey
      currentTrack.value = nextTrack

      currentIndex.value = playlist.value.findIndex(
      (playlistTrack) => getTrackKey(playlistTrack) === nextKey,
    )

      if (!sameTrack) {
        currentTime.value = 0
        duration.value = 0
        isPlaying.value = false
      }

      if (options.autoplay && nextTrack?.track_file) {
        playRequest.value += 1
      }
  }

  function setPlaylist(tracks) {
    const nextTracks = Array.isArray(tracks) ? [...tracks] : []

    if (areSameTracks(sourcePlaylist.value, nextTracks)) {
      return
    }

    sourcePlaylist.value = nextTracks
    playlist.value = isShuffle.value
      ? shuffleTracks(nextTracks)
      : nextTracks

    const currentKey = getTrackKey(currentTrack.value)
    const nextIndex = playlist.value.findIndex(
      (track) => getTrackKey(track) === currentKey,
    )

    if (nextIndex >= 0) {
      currentIndex.value = nextIndex
      return
    }

    if (!currentTrack.value) {
      setCurrentTrack(playlist.value[0] ?? null)
      return
    }

    currentIndex.value = -1

  }

  function nextTrack() {
    if (!canGoNext.value) {
      return
    }

    setCurrentTrack(playlist.value[currentIndex.value + 1], {
      autoplay: true,
    })
  }

  function previousTrack() {
    if (!canGoPrevious.value) {
      return
    }

    setCurrentTrack(playlist.value[currentIndex.value - 1], {
      autoplay: true,
    })
  }

  function toggleShuffle() {
    isShuffle.value = !isShuffle.value

    const currentKey = getTrackKey(currentTrack.value)

    playlist.value = isShuffle.value
      ? shuffleTracks(sourcePlaylist.value)
      : [...sourcePlaylist.value]

    const nextIndex = playlist.value.findIndex(
      (track) => getTrackKey(track) === currentKey,
    )

    if (nextIndex >= 0) {
      currentIndex.value = nextIndex
      return
    }

    setCurrentTrack(playlist.value[0] ?? null)
  }

  function toggleLoop() {
    isLoop.value = !isLoop.value
  }

  function replayCurrent() {
    if (!currentTrack.value?.track_file) {
      return
    }

    currentTime.value = 0
    playRequest.value += 1
  }

  function setIsPlaying(value) {
    isPlaying.value = Boolean(value)
  }

  function setCurrentTime(value) {
    const time = Number(value)

    if (!Number.isFinite(time)) {
      return
    }
      
    const safeTime = Math.max(0, time)

    currentTime.value = duration.value
      ? Math.min(safeTime, duration.value)
      : safeTime
  }

  function setDuration(value) {
    const seconds = Number(value)

    if (!Number.isFinite(seconds) || seconds < 0) {
      return
    } 
      
    duration.value = seconds
    currentTime.value = Math.min(currentTime.value, seconds)
  }

  function setVolume(value) {
    const nextVolume = Number(value)

    if (!Number.isFinite(nextVolume)) {
      return
    }

    volume.value = Math.min(1, Math.max(0, nextVolume))
  }

  return {
    currentTrack,
    playlist,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    playRequest,
    isShuffle,
    isLoop,
    canGoPrevious,
    canGoNext,
    setCurrentTrack,
    setPlaylist,
    nextTrack,
    previousTrack,
    toggleShuffle,
    toggleLoop,
    replayCurrent,
    setIsPlaying,
    setCurrentTime,
    setDuration,
    setVolume,
  }
})