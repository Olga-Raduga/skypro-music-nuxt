import { defineStore } from 'pinia'
import { ref } from 'vue'
export const usePlayerStore = defineStore('player', () => {

  const currentTrack = ref(null)
  const isPlaying = ref(false)
  const currentTime = ref(0)
  const duration = ref(0)
  const volume = ref(0.5)
  
  function setCurrentTrack(track) {
    currentTrack.value = track ?? null
    currentTime.value = 0
    duration.value = 0
    isPlaying.value = false
  }
  function setIsPlaying(value) {
    isPlaying.value = Boolean(value)
  }
  function setCurrentTime(value) {
    const time = Number(value)
    if (!Number.isFinite(time)) return
    const safeTime = Math.max(0, time)
    currentTime.value = duration.value
      ? Math.min(safeTime, duration.value)
      : safeTime
  }
  function setDuration(value) {
    const seconds = Number(value)
    if (!Number.isFinite(seconds) || seconds < 0) return
    duration.value = seconds
    currentTime.value = Math.min(currentTime.value, seconds)
  }
  function setVolume(value) {
    const nextVolume = Number(value)
    if (!Number.isFinite(nextVolume)) return
    volume.value = Math.min(1, Math.max(0, nextVolume))
  }
  return {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    setCurrentTrack,
    setIsPlaying,
    setCurrentTime,
    setDuration,
    setVolume,
  }
})